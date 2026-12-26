-- Chama no Corre: valores em centavos e distâncias em metros (inteiros, sem erro de arredondamento).

CREATE TABLE IF NOT EXISTS bairro (
    id    INTEGER PRIMARY KEY,
    nome  TEXT    NOT NULL UNIQUE,
    x_m   INTEGER NOT NULL,   -- posição no mapa fictício
    y_m   INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS conta (
    id          INTEGER PRIMARY KEY,
    tipo        TEXT NOT NULL CHECK (tipo IN ('loja', 'motoboy')),
    email       TEXT NOT NULL UNIQUE,
    senha_hash  BLOB NOT NULL,
    sal         BLOB NOT NULL,
    criada_em   TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE IF NOT EXISTS loja (
    conta_id   INTEGER PRIMARY KEY REFERENCES conta(id),
    nome       TEXT    NOT NULL,
    telefone   TEXT    NOT NULL,
    endereco   TEXT    NOT NULL,
    bairro_id  INTEGER NOT NULL REFERENCES bairro(id)
);

CREATE TABLE IF NOT EXISTS motoboy (
    conta_id   INTEGER PRIMARY KEY REFERENCES conta(id),
    nome       TEXT    NOT NULL,
    telefone   TEXT    NOT NULL,
    placa      TEXT    NOT NULL,
    bairro_id  INTEGER NOT NULL REFERENCES bairro(id)
);

CREATE TABLE IF NOT EXISTS sessao (
    token_hash  TEXT PRIMARY KEY,
    conta_id    INTEGER NOT NULL REFERENCES conta(id),
    criada_em   TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE IF NOT EXISTS entrega (
    id                INTEGER PRIMARY KEY,
    loja_id           INTEGER NOT NULL REFERENCES loja(conta_id),
    motoboy_id        INTEGER REFERENCES motoboy(conta_id),
    bairro_id         INTEGER NOT NULL REFERENCES bairro(id),
    cliente           TEXT    NOT NULL,
    endereco          TEXT    NOT NULL,
    itens             TEXT    NOT NULL,
    distancia_m       INTEGER NOT NULL CHECK (distancia_m > 0),
    valor_centavos    INTEGER NOT NULL CHECK (valor_centavos > 0),
    repasse_centavos  INTEGER NOT NULL CHECK (repasse_centavos >= 0),
    codigo            TEXT    NOT NULL,
    tentativas        INTEGER NOT NULL DEFAULT 0,
    status            TEXT    NOT NULL DEFAULT 'aberta'
                      CHECK (status IN ('aberta', 'aceita', 'coletada', 'entregue', 'cancelada')),
    criada_em         TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    aceita_em         TEXT,
    coletada_em       TEXT,
    entregue_em       TEXT,
    cancelada_em      TEXT
);

-- Regra garantida pelo próprio banco: um motoboy não tem duas corridas em andamento.
CREATE UNIQUE INDEX IF NOT EXISTS uma_corrida_por_motoboy
    ON entrega (motoboy_id) WHERE status IN ('aceita', 'coletada');

-- O saldo não é uma coluna: é a soma dos movimentos.
CREATE TABLE IF NOT EXISTS movimento (
    id              INTEGER PRIMARY KEY,
    loja_id         INTEGER NOT NULL REFERENCES loja(conta_id),
    entrega_id      INTEGER REFERENCES entrega(id),
    tipo            TEXT    NOT NULL CHECK (tipo IN ('recarga', 'entrega', 'estorno')),
    valor_centavos  INTEGER NOT NULL,
    criado_em       TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);
