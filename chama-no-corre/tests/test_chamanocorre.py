import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

from chamanocorre import banco, carteira, contas, entregas, precos
from chamanocorre.erros import Conflito, Erro, NaoAutenticado, NaoEncontrado
from chamanocorre.servidor import criar_servidor


class Base(unittest.TestCase):
    def setUp(self):
        self.pasta = tempfile.TemporaryDirectory()
        self.caminho = Path(self.pasta.name) / "teste.db"
        banco.criar(self.caminho, com_exemplos=False)
        self.con = banco.conectar(self.caminho)
        self.centro = self.bairro("Centro")
        self.porto = self.bairro("Vila do Porto")
        self.loja = contas.cadastrar_loja(self.con, "loja@teste.invalid", "segredo1", "Loja Teste",
                                          "0000-0000", "Rua A, 1", self.centro)
        self.moto = self.novo_motoboy("m1@teste.invalid")

    def tearDown(self):
        self.con.close()
        self.pasta.cleanup()

    def bairro(self, nome):
        return self.con.execute("SELECT id FROM bairro WHERE nome = ?", (nome,)).fetchone()["id"]

    def novo_motoboy(self, email):
        return contas.cadastrar_motoboy(self.con, email, "segredo1", "Moto Teste",
                                        "0000-0000", "ABC1D23", self.centro)

    def pedir(self):
        return entregas.pedir(self.con, self.loja, self.porto, "Cliente", "Rua B, 2", "1 lanche")

    def ver(self, entrega_id):
        return self.con.execute("SELECT * FROM entrega WHERE id = ?", (entrega_id,)).fetchone()

    def saldo(self):
        return carteira.saldo(self.con, self.loja)


class Regras(Base):
    def test_senha_nao_fica_no_banco(self):
        conta = self.con.execute("SELECT * FROM conta WHERE id = ?", (self.loja,)).fetchone()
        self.assertNotIn(b"segredo1", bytes(conta["senha_hash"]))

    def test_login_com_senha_errada(self):
        with self.assertRaises(NaoAutenticado):
            contas.entrar(self.con, "loja@teste.invalid", "errada")

    def test_email_repetido_nao_cria_loja(self):
        with self.assertRaises(Conflito):
            self.novo_motoboy("loja@teste.invalid")

    def test_preco_por_distancia(self):
        carteira.recarregar(self.con, self.loja, 5000)
        preco = entregas.orcamento(self.con, self.loja, self.porto)
        self.assertEqual((preco["distancia_m"], preco["valor_centavos"]), (5500, 1590))
        self.assertEqual(preco["repasse_centavos"], 1351)

    def test_preco_minimo(self):
        ponto = {"x_m": 0, "y_m": 0}
        self.assertEqual(precos.calcular(ponto, ponto)["valor_centavos"], precos.MINIMO)

    def test_sem_saldo_nada_e_gravado(self):
        with self.assertRaises(Erro):
            self.pedir()
        self.assertEqual(self.con.execute("SELECT COUNT(*) FROM entrega").fetchone()[0], 0)

    def test_recarga_fora_do_limite(self):
        for valor in (0, -5000, 999, 100_001, 10.5, "50", True):
            with self.subTest(valor=valor), self.assertRaises(Erro):
                carteira.recarregar(self.con, self.loja, valor)
        self.assertEqual(self.saldo(), 0)

    def test_pedido_desconta_e_cancelamento_devolve(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        self.assertEqual(self.saldo(), 5000 - 1590)
        entregas.cancelar(self.con, self.loja, entrega)
        self.assertEqual(self.saldo(), 5000)
        with self.assertRaises(Conflito):
            entregas.cancelar(self.con, self.loja, entrega)
        self.assertEqual(self.saldo(), 5000)

    def test_outra_loja_nao_cancela(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        with self.assertRaises(NaoEncontrado):
            entregas.cancelar(self.con, self.loja + 999, entrega)

    def test_so_um_motoboy_fica_com_a_corrida(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        outro = self.novo_motoboy("m2@teste.invalid")
        entregas.aceitar(self.con, self.moto, entrega)
        with self.assertRaises(Conflito):
            entregas.aceitar(self.con, outro, entrega)
        self.assertEqual(self.ver(entrega)["motoboy_id"], self.moto)

    def test_uma_corrida_por_vez(self):
        carteira.recarregar(self.con, self.loja, 5000)
        primeira, segunda = self.pedir(), self.pedir()
        entregas.aceitar(self.con, self.moto, primeira)
        with self.assertRaises(Conflito):
            entregas.aceitar(self.con, self.moto, segunda)
        self.assertEqual(self.ver(segunda)["status"], "aberta")

    def test_devolver_volta_para_a_fila(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        entregas.aceitar(self.con, self.moto, entrega)
        entregas.devolver(self.con, self.moto, entrega)
        self.assertEqual(self.ver(entrega)["status"], "aberta")

    def test_nao_cancela_depois_da_coleta(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        entregas.aceitar(self.con, self.moto, entrega)
        entregas.coletar(self.con, self.moto, entrega)
        with self.assertRaises(Conflito):
            entregas.cancelar(self.con, self.loja, entrega)

    def test_so_conclui_com_o_codigo(self):
        carteira.recarregar(self.con, self.loja, 5000)
        entrega = self.pedir()
        entregas.aceitar(self.con, self.moto, entrega)
        entregas.coletar(self.con, self.moto, entrega)
        errado = "0000" if self.ver(entrega)["codigo"] != "0000" else "1111"
        for _ in range(entregas.MAXIMO_TENTATIVAS):
            with self.assertRaises(Erro):
                entregas.concluir(self.con, self.moto, entrega, errado)
        with self.assertRaises(Conflito):  # bloqueado, mesmo com o código certo
            entregas.concluir(self.con, self.moto, entrega, self.ver(entrega)["codigo"])
        entregas.novo_codigo(self.con, self.loja, entrega)
        entregas.concluir(self.con, self.moto, entrega, self.ver(entrega)["codigo"])
        self.assertEqual(self.ver(entrega)["status"], "entregue")
        self.assertEqual(entregas.painel_do_motoboy(self.con, self.moto)["ganhos_centavos"], 1351)

    def test_motoboy_nao_ve_codigo_nem_endereco_antes_de_aceitar(self):
        carteira.recarregar(self.con, self.loja, 5000)
        self.pedir()
        aberta = entregas.painel_do_motoboy(self.con, self.moto)["abertas"][0]
        for campo in ("codigo", "cliente", "endereco"):
            self.assertNotIn(campo, aberta)


class Api(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pasta = tempfile.TemporaryDirectory()
        cls.servidor = criar_servidor(0, Path(cls.pasta.name) / "api.db")
        cls.base = f"http://127.0.0.1:{cls.servidor.server_port}"
        threading.Thread(target=cls.servidor.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.servidor.shutdown()
        cls.servidor.server_close()
        cls.pasta.cleanup()

    def chamar(self, caminho, dados=None, token="", cabecalhos=None):
        pedido = urllib.request.Request(
            self.base + caminho,
            data=None if dados is None else json.dumps(dados).encode(),
            headers={"Authorization": f"Bearer {token}", **(cabecalhos or {})},
        )
        try:
            with urllib.request.urlopen(pedido) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.read()

    def demo(self, tipo):
        return json.loads(self.chamar("/api/demo", {"tipo": tipo})[1])["token"]

    def test_tela_e_arquivos(self):
        for caminho in ("/", "/app.js", "/mapa.js", "/estilo.css", "/logo.svg", "/icone.svg"):
            self.assertEqual(self.chamar(caminho)[0], 200, caminho)

    def test_nao_serve_arquivos_de_fora(self):
        for caminho in ("/../app.py", "/%2e%2e/app.py", "/chama-no-corre.db"):
            self.assertEqual(self.chamar(caminho)[0], 404, caminho)

    def test_recusa_outro_endereco(self):
        self.assertEqual(self.chamar("/", cabecalhos={"Host": "site.invalid"})[0], 403)

    def test_area_protegida(self):
        self.assertEqual(self.chamar("/api/loja")[0], 401)
        self.assertEqual(self.chamar("/api/loja", token=self.demo("motoboy"))[0], 403)

    def test_painel_da_loja(self):
        status, corpo = self.chamar("/api/loja", token=self.demo("loja"))
        self.assertEqual(status, 200)
        self.assertIn("saldo_centavos", json.loads(corpo))

    def test_pedido_invalido(self):
        self.assertEqual(self.chamar("/api/loja/entregas", [1, 2], self.demo("loja"))[0], 400)


if __name__ == "__main__":
    unittest.main()
