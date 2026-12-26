"""Servidor HTTP só com a biblioteca padrão: entrega as telas e a API em JSON."""
import json
import re
import sys
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from . import banco, carteira, contas, entregas
from .erros import Erro, NaoEncontrado, NaoPermitido

WEB = banco.RAIZ / "web"
TIPOS = {".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
         ".js": "text/javascript; charset=utf-8", ".woff2": "font/woff2",
         ".svg": "image/svg+xml"}
# Lista fechada de arquivos públicos: o caminho pedido nunca é usado para abrir arquivos.
ARQUIVOS = {"/" + p.relative_to(WEB).as_posix(): p for p in WEB.rglob("*") if p.suffix in TIPOS}
ARQUIVOS["/"] = WEB / "index.html"

ROTAS = []


def rota(metodo, padrao, tipo=None):
    def registrar(funcao):
        ROTAS.append((metodo, re.compile(padrao), tipo, funcao))
        return funcao
    return registrar


@rota("GET", r"/api/bairros")
def _bairros(con, **_):
    return [dict(l) for l in con.execute("SELECT * FROM bairro ORDER BY nome")]


@rota("POST", r"/api/lojas")
def _nova_loja(con, dados, **_):
    conta = contas.cadastrar_loja(con, *(dados.get(c) for c in
            ("email", "senha", "nome", "telefone", "endereco", "bairro_id")))
    return {"token": contas.abrir_sessao(con, conta), "tipo": "loja"}


@rota("POST", r"/api/motoboys")
def _novo_motoboy(con, dados, **_):
    conta = contas.cadastrar_motoboy(con, *(dados.get(c) for c in
            ("email", "senha", "nome", "telefone", "placa", "bairro_id")))
    return {"token": contas.abrir_sessao(con, conta), "tipo": "motoboy"}


@rota("POST", r"/api/entrar")
def _entrar(con, dados, **_):
    token, tipo = contas.entrar(con, dados.get("email"), dados.get("senha"))
    return {"token": token, "tipo": tipo}


@rota("POST", r"/api/demo")
def _demo(con, dados, **_):
    tipo = "motoboy" if dados.get("tipo") == "motoboy" else "loja"
    email = "moto@exemplo.invalid" if tipo == "motoboy" else "loja@exemplo.invalid"
    conta = con.execute("SELECT id FROM conta WHERE email = ?", (email,)).fetchone()
    if not conta:
        raise NaoEncontrado("Os dados de exemplo não foram criados.")
    return {"token": contas.abrir_sessao(con, conta["id"]), "tipo": tipo}


@rota("POST", r"/api/sair")
def _sair(con, token, **_):
    contas.sair(con, token)
    return {}


@rota("GET", r"/api/loja", "loja")
def _painel_loja(con, conta, **_):
    loja = dict(con.execute(
        "SELECT l.nome, l.endereco, b.nome AS bairro, b.x_m, b.y_m FROM loja l "
        "JOIN bairro b ON b.id = l.bairro_id WHERE l.conta_id = ?", (conta,)).fetchone())
    return {
        "loja": loja,
        "saldo_centavos": carteira.saldo(con, conta),
        "entregas": entregas.da_loja(con, conta),
        "extrato": carteira.extrato(con, conta),
        "motoboys": con.execute("SELECT COUNT(*) FROM motoboy").fetchone()[0],
    }


@rota("POST", r"/api/loja/recargas", "loja")
def _recarga(con, conta, dados, **_):
    return {"saldo_centavos": carteira.recarregar(con, conta, dados.get("valor_centavos"))}


@rota("POST", r"/api/loja/orcamento", "loja")
def _orcamento(con, conta, dados, **_):
    return entregas.orcamento(con, conta, dados.get("bairro_id"))


@rota("POST", r"/api/loja/entregas", "loja")
def _pedir(con, conta, dados, **_):
    return {"id": entregas.pedir(con, conta, *(dados.get(c) for c in
            ("bairro_id", "cliente", "endereco", "itens")))}


@rota("POST", r"/api/loja/entregas/(\d{1,9})/(cancelar|novo-codigo)", "loja")
def _acao_loja(con, conta, partes, **_):
    acao = {"cancelar": entregas.cancelar, "novo-codigo": entregas.novo_codigo}[partes[1]]
    acao(con, conta, int(partes[0]))
    return {}


@rota("GET", r"/api/motoboy", "motoboy")
def _painel_motoboy(con, conta, **_):
    eu = con.execute("SELECT nome, placa FROM motoboy WHERE conta_id = ?", (conta,)).fetchone()
    return {"eu": dict(eu), **entregas.painel_do_motoboy(con, conta)}


@rota("POST", r"/api/motoboy/entregas/(\d{1,9})/(aceitar|devolver|coletar|concluir)", "motoboy")
def _acao_motoboy(con, conta, partes, dados, **_):
    entrega_id, acao = int(partes[0]), partes[1]
    if acao == "concluir":
        entregas.concluir(con, conta, entrega_id, dados.get("codigo"))
    else:
        getattr(entregas, acao)(con, conta, entrega_id)
    return {}


class Atendente(BaseHTTPRequestHandler):
    caminho_banco = banco.CAMINHO_PADRAO

    def do_GET(self):
        self._atender("GET")

    def do_POST(self):
        self._atender("POST")

    def _atender(self, metodo):
        caminho = self.path.split("?")[0]
        # Só aceita pedidos endereçados a este computador (evita "DNS rebinding").
        if self.headers.get("Host", "").rsplit(":", 1)[0] not in ("127.0.0.1", "localhost"):
            return self._json(403, {"erro": "Endereço não permitido."})
        if metodo == "GET" and caminho in ARQUIVOS:
            arquivo = ARQUIVOS[caminho]
            return self._responder(200, TIPOS[arquivo.suffix], arquivo.read_bytes())
        for m, padrao, tipo, funcao in ROTAS:
            achou = padrao.fullmatch(caminho)
            if m == metodo and achou:
                return self._chamar(funcao, tipo, achou.groups())
        self._json(404, {"erro": "Não encontrado."})

    def _chamar(self, funcao, tipo, partes):
        con = banco.conectar(self.caminho_banco)
        try:
            token = self.headers.get("Authorization", "").removeprefix("Bearer ")
            conta = None
            if tipo:
                quem = contas.quem_e(con, token)
                if quem["tipo"] != tipo:
                    raise NaoPermitido("Essa área é de outro tipo de conta.")
                conta = quem["id"]
            resposta = funcao(con=con, conta=conta, token=token, partes=partes, dados=self._ler())
            self._json(200, resposta)
        except Erro as erro:
            self._json(erro.status, {"erro": str(erro)})
        except Exception:
            traceback.print_exc(file=sys.stderr)
            self._json(500, {"erro": "Algo deu errado no servidor."})
        finally:
            con.close()

    def _ler(self):
        try:
            tamanho = int(self.headers.get("Content-Length") or 0)
            if not 0 <= tamanho <= 10_000:
                raise ValueError
            dados = json.loads(self.rfile.read(tamanho) or b"{}")
            if not isinstance(dados, dict):
                raise ValueError
        except ValueError:
            raise Erro("Pedido inválido.") from None
        return dados

    def _json(self, status, corpo):
        self._responder(status, "application/json; charset=utf-8",
                        json.dumps(corpo, ensure_ascii=False).encode())

    def _responder(self, status, tipo, corpo):
        self.send_response(status)
        self.send_header("Content-Type", tipo)
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; img-src 'self' data:")
        self.end_headers()
        self.wfile.write(corpo)

    def log_message(self, *_):
        pass  # terminal limpo


def criar_servidor(porta, caminho_banco=banco.CAMINHO_PADRAO):
    banco.criar(caminho_banco)
    atendente = type("Atendente", (Atendente,), {"caminho_banco": caminho_banco})
    return ThreadingHTTPServer(("127.0.0.1", porta), atendente)
