"""Erros de regra de negócio. O servidor transforma cada um em uma resposta HTTP."""


class Erro(Exception):
    status = 400


class NaoAutenticado(Erro):
    status = 401


class NaoPermitido(Erro):
    status = 403


class NaoEncontrado(Erro):
    status = 404


class Conflito(Erro):
    status = 409
