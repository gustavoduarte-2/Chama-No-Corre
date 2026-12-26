"""Saldo da loja. O pagamento é SIMULADO: nenhum dinheiro de verdade é movimentado."""
from . import validar
from .banco import transacao
from .erros import Erro

RECARGA_MINIMA = 1_000     # R$ 10,00
RECARGA_MAXIMA = 100_000   # R$ 1.000,00


def saldo(con, loja_id):
    return con.execute(
        "SELECT COALESCE(SUM(valor_centavos), 0) AS total FROM movimento WHERE loja_id = ?",
        (loja_id,),
    ).fetchone()["total"]


def recarregar(con, loja_id, valor_centavos):
    valor = validar.inteiro(valor_centavos, "valor")
    if not RECARGA_MINIMA <= valor <= RECARGA_MAXIMA:
        raise Erro("A recarga vai de R$ 10,00 a R$ 1.000,00.")
    with transacao(con):
        con.execute(
            "INSERT INTO movimento (loja_id, tipo, valor_centavos) VALUES (?, 'recarga', ?)",
            (loja_id, valor),
        )
    return saldo(con, loja_id)


def extrato(con, loja_id, limite=15):
    return [dict(l) for l in con.execute(
        "SELECT tipo, valor_centavos, entrega_id, criado_em FROM movimento "
        "WHERE loja_id = ? ORDER BY id DESC LIMIT ?", (loja_id, limite))]
