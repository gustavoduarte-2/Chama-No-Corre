from .erros import Erro


def texto(valor, campo, minimo=2, maximo=80):
    if not isinstance(valor, str):
        raise Erro(f"Preencha o campo {campo}.")
    valor = " ".join(valor.split())
    if len(valor) < minimo:
        raise Erro(f"Preencha o campo {campo}.")
    if len(valor) > maximo:
        raise Erro(f"O campo {campo} aceita no máximo {maximo} caracteres.")
    return valor


def inteiro(valor, campo):
    if isinstance(valor, bool) or not isinstance(valor, int) or not 0 < valor < 10**9:
        raise Erro(f"Valor inválido em {campo}.")
    return valor


def bairro(con, bairro_id):
    linha = con.execute(
        "SELECT * FROM bairro WHERE id = ?", (inteiro(bairro_id, "bairro"),)
    ).fetchone()
    if not linha:
        raise Erro("Escolha um bairro da lista.")
    return linha
