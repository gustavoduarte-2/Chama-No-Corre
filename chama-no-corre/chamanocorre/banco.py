"""Conexão, transações, criação do banco e dados de exemplo (todos fictícios)."""
import sqlite3
import secrets
from contextlib import contextmanager
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CAMINHO_PADRAO = RAIZ / "chama-no-corre.db"

# Cidade fictícia de Vila Aurora: (nome, x, y) em metros.
BAIRROS = [
    ("Centro", 5000, 3500),
    ("Boa Vista", 3000, 3000),
    ("Nova Esperança", 7500, 3000),
    ("Jardim das Acácias", 2000, 1500),
    ("Alto da Serra", 8500, 1000),
    ("Vila do Porto", 8500, 5500),
    ("Santa Clara", 4500, 6000),
    ("Parque das Palmeiras", 1500, 5500),
]


def conectar(caminho=CAMINHO_PADRAO):
    con = sqlite3.connect(caminho, timeout=10, isolation_level=None)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    return con


@contextmanager
def transacao(con):
    """Tudo ou nada. IMMEDIATE trava a escrita antes de conferir as regras."""
    con.execute("BEGIN IMMEDIATE")
    try:
        yield con
    except BaseException:
        con.execute("ROLLBACK")
        raise
    con.execute("COMMIT")


def criar(caminho=CAMINHO_PADRAO, com_exemplos=True):
    con = conectar(caminho)
    try:
        con.executescript((RAIZ / "sql" / "schema.sql").read_text(encoding="utf-8"))
        with transacao(con):
            con.executemany(
                "INSERT OR IGNORE INTO bairro (nome, x_m, y_m) VALUES (?, ?, ?)", BAIRROS
            )
        if com_exemplos and not con.execute("SELECT 1 FROM conta LIMIT 1").fetchone():
            _dados_de_exemplo(con)
    finally:
        con.close()


def _dados_de_exemplo(con):
    from . import carteira, contas, entregas

    def bairro(nome):
        return con.execute("SELECT id FROM bairro WHERE nome = ?", (nome,)).fetchone()["id"]

    # As contas de exemplo recebem senha aleatória: entra-se pelo botão de demonstração.
    loja = contas.cadastrar_loja(
        con, email="loja@exemplo.invalid", senha=secrets.token_urlsafe(16),
        nome="Cantina da Praça (fictícia)", telefone="(00) 0000-0000",
        endereco="Praça Central, 10", bairro_id=bairro("Centro"),
    )
    outra = contas.cadastrar_loja(
        con, email="doces@exemplo.invalid", senha=secrets.token_urlsafe(16),
        nome="Doceria Aurora (fictícia)", telefone="(00) 0000-0001",
        endereco="Rua das Flores, 200", bairro_id=bairro("Boa Vista"),
    )
    rafa = contas.cadastrar_motoboy(
        con, email="moto@exemplo.invalid", senha=secrets.token_urlsafe(16),
        nome="Rafa (exemplo)", telefone="(00) 0000-0002", placa="ABC1D23",
        bairro_id=bairro("Nova Esperança"),
    )
    carteira.recarregar(con, loja, 8000)
    carteira.recarregar(con, outra, 5000)

    feita = entregas.pedir(con, loja, bairro("Santa Clara"), "Cliente exemplo 1",
                           "Rua do Sol, 45", "2 marmitas e 1 suco")
    entregas.aceitar(con, rafa, feita)
    entregas.coletar(con, rafa, feita)
    codigo = con.execute("SELECT codigo FROM entrega WHERE id = ?", (feita,)).fetchone()["codigo"]
    entregas.concluir(con, rafa, feita, codigo)

    entregas.pedir(con, outra, bairro("Jardim das Acácias"), "Cliente exemplo 2",
                   "Alameda Verde, 8", "1 bolo de cenoura")
