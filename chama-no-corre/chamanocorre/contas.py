"""Cadastro, login e sessões. A senha nunca é gravada: só o hash com sal."""
import hashlib
import re
import secrets
import sqlite3

from . import validar
from .banco import transacao
from .erros import Conflito, Erro, NaoAutenticado

ITERACOES = 200_000


def _hash_senha(senha, sal):
    return hashlib.pbkdf2_hmac("sha256", senha.encode(), sal, ITERACOES)


def _hash_token(token):
    return hashlib.sha256(token.encode()).hexdigest()


def _criar_conta(con, tipo, email, senha):
    email = validar.texto(email, "e-mail", 5, 120).lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        raise Erro("E-mail inválido.")
    if not isinstance(senha, str) or not 6 <= len(senha) <= 100:
        raise Erro("A senha precisa ter pelo menos 6 caracteres.")
    sal = secrets.token_bytes(16)
    try:
        return con.execute(
            "INSERT INTO conta (tipo, email, senha_hash, sal) VALUES (?, ?, ?, ?)",
            (tipo, email, _hash_senha(senha, sal), sal),
        ).lastrowid
    except sqlite3.IntegrityError:
        raise Conflito("Já existe uma conta com esse e-mail.") from None


def cadastrar_loja(con, email, senha, nome, telefone, endereco, bairro_id):
    with transacao(con):
        nome = validar.texto(nome, "nome da loja")
        telefone = validar.texto(telefone, "telefone", 8, 20)
        endereco = validar.texto(endereco, "endereço", 5, 120)
        bairro = validar.bairro(con, bairro_id)
        conta_id = _criar_conta(con, "loja", email, senha)
        con.execute(
            "INSERT INTO loja (conta_id, nome, telefone, endereco, bairro_id) VALUES (?, ?, ?, ?, ?)",
            (conta_id, nome, telefone, endereco, bairro["id"]),
        )
    return conta_id


def cadastrar_motoboy(con, email, senha, nome, telefone, placa, bairro_id):
    with transacao(con):
        nome = validar.texto(nome, "nome")
        telefone = validar.texto(telefone, "telefone", 8, 20)
        placa = validar.texto(placa, "placa", 7, 8).upper().replace("-", "")
        if not re.fullmatch(r"[A-Z]{3}\d[A-Z0-9]\d{2}", placa):
            raise Erro("Placa inválida. Exemplos: ABC1D23 ou ABC-1234.")
        bairro = validar.bairro(con, bairro_id)
        conta_id = _criar_conta(con, "motoboy", email, senha)
        con.execute(
            "INSERT INTO motoboy (conta_id, nome, telefone, placa, bairro_id) VALUES (?, ?, ?, ?, ?)",
            (conta_id, nome, telefone, placa, bairro["id"]),
        )
    return conta_id


def abrir_sessao(con, conta_id):
    token = secrets.token_urlsafe(32)
    con.execute("INSERT INTO sessao (token_hash, conta_id) VALUES (?, ?)",
                (_hash_token(token), conta_id))
    return token


def entrar(con, email, senha):
    if not isinstance(email, str) or not isinstance(senha, str) or len(senha) > 100:
        raise NaoAutenticado("E-mail ou senha incorretos.")
    conta = con.execute("SELECT * FROM conta WHERE email = ?", (email.strip().lower(),)).fetchone()
    sal = conta["sal"] if conta else b"0" * 16
    certo = secrets.compare_digest(_hash_senha(senha, sal), conta["senha_hash"] if conta else b"")
    if not conta or not certo:
        raise NaoAutenticado("E-mail ou senha incorretos.")
    return abrir_sessao(con, conta["id"]), conta["tipo"]


def quem_e(con, token):
    conta = con.execute(
        "SELECT c.id, c.tipo FROM sessao s JOIN conta c ON c.id = s.conta_id WHERE s.token_hash = ?",
        (_hash_token(token or ""),),
    ).fetchone()
    if not conta:
        raise NaoAutenticado("Entre na sua conta para continuar.")
    return conta


def sair(con, token):
    con.execute("DELETE FROM sessao WHERE token_hash = ?", (_hash_token(token or ""),))
