"""Ciclo de vida da entrega: aberta -> aceita -> coletada -> entregue (ou cancelada)."""
import secrets
import sqlite3

from . import carteira, precos, validar
from .banco import transacao
from .erros import Conflito, Erro, NaoEncontrado

MAXIMO_TENTATIVAS = 5

_CONSULTA = """
SELECT e.*, l.nome AS loja_nome, l.endereco AS loja_endereco, l.telefone AS loja_telefone,
       bl.nome AS origem_nome, bl.x_m AS origem_x, bl.y_m AS origem_y,
       bd.nome AS destino_nome, bd.x_m AS destino_x, bd.y_m AS destino_y,
       m.nome AS motoboy_nome, m.placa AS motoboy_placa,
       bm.x_m AS motoboy_x, bm.y_m AS motoboy_y
  FROM entrega e
  JOIN loja l    ON l.conta_id = e.loja_id
  JOIN bairro bl ON bl.id = l.bairro_id
  JOIN bairro bd ON bd.id = e.bairro_id
  LEFT JOIN motoboy m ON m.conta_id = e.motoboy_id
  LEFT JOIN bairro bm ON bm.id = m.bairro_id
"""


def _novo_codigo():
    return f"{secrets.randbelow(10_000):04d}"


def _origem_da_loja(con, loja_id):
    return con.execute(
        "SELECT b.* FROM loja l JOIN bairro b ON b.id = l.bairro_id WHERE l.conta_id = ?",
        (loja_id,),
    ).fetchone()


def orcamento(con, loja_id, bairro_id):
    destino = validar.bairro(con, bairro_id)
    return precos.calcular(_origem_da_loja(con, loja_id), destino)


def pedir(con, loja_id, bairro_id, cliente, endereco, itens):
    cliente = validar.texto(cliente, "nome do cliente")
    endereco = validar.texto(endereco, "endereço de entrega", 5, 120)
    itens = validar.texto(itens, "pedido", 2, 160)
    with transacao(con):
        preco = orcamento(con, loja_id, bairro_id)
        if carteira.saldo(con, loja_id) < preco["valor_centavos"]:
            raise Erro("Saldo insuficiente. Adicione saldo para chamar o motoboy.")
        entrega_id = con.execute(
            "INSERT INTO entrega (loja_id, bairro_id, cliente, endereco, itens, distancia_m, "
            "valor_centavos, repasse_centavos, codigo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (loja_id, bairro_id, cliente, endereco, itens, preco["distancia_m"],
             preco["valor_centavos"], preco["repasse_centavos"], _novo_codigo()),
        ).lastrowid
        con.execute(
            "INSERT INTO movimento (loja_id, entrega_id, tipo, valor_centavos) VALUES (?, ?, 'entrega', ?)",
            (loja_id, entrega_id, -preco["valor_centavos"]),
        )
    return entrega_id


def cancelar(con, loja_id, entrega_id):
    """A loja cancela antes da coleta e recebe o valor de volta."""
    with transacao(con):
        e = con.execute("SELECT * FROM entrega WHERE id = ? AND loja_id = ?",
                        (entrega_id, loja_id)).fetchone()
        if not e:
            raise NaoEncontrado("Entrega não encontrada.")
        if e["status"] not in ("aberta", "aceita"):
            raise Conflito("Só dá para cancelar antes de o motoboy coletar o pedido.")
        con.execute("UPDATE entrega SET status = 'cancelada', "
                    "cancelada_em = datetime('now', 'localtime') WHERE id = ?", (entrega_id,))
        con.execute(
            "INSERT INTO movimento (loja_id, entrega_id, tipo, valor_centavos) VALUES (?, ?, 'estorno', ?)",
            (loja_id, entrega_id, e["valor_centavos"]),
        )


def novo_codigo(con, loja_id, entrega_id):
    """Depois de muitas tentativas erradas, a loja gera outro código."""
    mudou = con.execute(
        "UPDATE entrega SET codigo = ?, tentativas = 0 "
        "WHERE id = ? AND loja_id = ? AND status = 'coletada'",
        (_novo_codigo(), entrega_id, loja_id),
    ).rowcount
    if not mudou:
        raise Conflito("Só é possível trocar o código de uma entrega em rota.")


def aceitar(con, motoboy_id, entrega_id):
    """O WHERE status = 'aberta' garante que só o primeiro motoboy fica com a corrida."""
    try:
        with transacao(con):
            mudou = con.execute(
                "UPDATE entrega SET status = 'aceita', motoboy_id = ?, "
                "aceita_em = datetime('now', 'localtime') WHERE id = ? AND status = 'aberta'",
                (motoboy_id, entrega_id),
            ).rowcount
    except sqlite3.IntegrityError:
        raise Conflito("Termine a corrida atual antes de aceitar outra.") from None
    if not mudou:
        raise Conflito("Essa corrida não está mais disponível.")


def devolver(con, motoboy_id, entrega_id):
    """O motoboy desiste antes da coleta e a corrida volta para a fila."""
    mudou = con.execute(
        "UPDATE entrega SET status = 'aberta', motoboy_id = NULL, aceita_em = NULL "
        "WHERE id = ? AND motoboy_id = ? AND status = 'aceita'",
        (entrega_id, motoboy_id),
    ).rowcount
    if not mudou:
        raise Conflito("Essa corrida não pode mais ser devolvida.")


def coletar(con, motoboy_id, entrega_id):
    mudou = con.execute(
        "UPDATE entrega SET status = 'coletada', coletada_em = datetime('now', 'localtime') "
        "WHERE id = ? AND motoboy_id = ? AND status = 'aceita'",
        (entrega_id, motoboy_id),
    ).rowcount
    if not mudou:
        raise Conflito("Essa corrida não está aguardando coleta.")


def concluir(con, motoboy_id, entrega_id, codigo):
    """Só conclui com o código de 4 dígitos que a loja passa ao cliente."""
    erro = None
    with transacao(con):
        e = con.execute(
            "SELECT * FROM entrega WHERE id = ? AND motoboy_id = ? AND status = 'coletada'",
            (entrega_id, motoboy_id),
        ).fetchone()
        if not e:
            raise Conflito("Essa corrida não está em rota.")
        if e["tentativas"] >= MAXIMO_TENTATIVAS:
            raise Conflito("Muitas tentativas. Peça para a loja gerar um novo código.")
        if not isinstance(codigo, str) or codigo.strip() != e["codigo"]:
            con.execute("UPDATE entrega SET tentativas = tentativas + 1 WHERE id = ?", (entrega_id,))
            erro = Erro("Código incorreto. Confira com o cliente.")
        else:
            con.execute("UPDATE entrega SET status = 'entregue', "
                        "entregue_em = datetime('now', 'localtime') WHERE id = ?", (entrega_id,))
    if erro:  # fora da transação, para a tentativa errada ficar gravada
        raise erro


def da_loja(con, loja_id, limite=20):
    linhas = con.execute(_CONSULTA + " WHERE e.loja_id = ? ORDER BY e.id DESC LIMIT ?",
                         (loja_id, limite))
    return [dict(l) for l in linhas]


def _para_motoboy(linha):
    """O motoboy nunca recebe o código. O endereço do cliente só aparece depois do aceite."""
    e = dict(linha)
    del e["codigo"], e["tentativas"]  # tentativas fora: errar o código não redesenha a tela
    if e["status"] == "aberta":
        del e["cliente"], e["endereco"]
    return e


def painel_do_motoboy(con, motoboy_id):
    atual = con.execute(
        _CONSULTA + " WHERE e.motoboy_id = ? AND e.status IN ('aceita', 'coletada')",
        (motoboy_id,),
    ).fetchone()
    abertas = [] if atual else con.execute(
        _CONSULTA + " WHERE e.status = 'aberta' ORDER BY e.id").fetchall()
    feitas = con.execute(
        _CONSULTA + " WHERE e.motoboy_id = ? AND e.status = 'entregue' ORDER BY e.entregue_em DESC",
        (motoboy_id,),
    ).fetchall()
    return {
        "atual": _para_motoboy(atual) if atual else None,
        "abertas": [_para_motoboy(l) for l in abertas],
        "feitas": [_para_motoboy(l) for l in feitas[:10]],
        "total_corridas": len(feitas),
        "ganhos_centavos": sum(l["repasse_centavos"] for l in feitas),
    }
