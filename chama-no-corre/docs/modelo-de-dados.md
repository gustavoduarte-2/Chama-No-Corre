# Modelo de dados

```mermaid
erDiagram
    CONTA ||--o| LOJA : "é"
    CONTA ||--o| MOTOBOY : "é"
    CONTA ||--o{ SESSAO : abre
    BAIRRO ||--o{ LOJA : "fica em"
    BAIRRO ||--o{ MOTOBOY : "parte de"
    BAIRRO ||--o{ ENTREGA : "vai para"
    LOJA ||--o{ ENTREGA : pede
    MOTOBOY |o--o{ ENTREGA : faz
    LOJA ||--o{ MOVIMENTO : tem
    ENTREGA |o--o{ MOVIMENTO : gera

    CONTA { int id PK
            text tipo
            text email UK
            blob senha_hash
            blob sal }
    LOJA { int conta_id PK, FK
           text nome
           text endereco
           int bairro_id FK }
    MOTOBOY { int conta_id PK, FK
              text nome
              text placa
              int bairro_id FK }
    BAIRRO { int id PK
             text nome UK
             int x_m
             int y_m }
    ENTREGA { int id PK
              int loja_id FK
              int motoboy_id FK
              int bairro_id FK
              int valor_centavos
              int repasse_centavos
              text codigo
              text status }
    MOVIMENTO { int id PK
                int loja_id FK
                int entrega_id FK
                text tipo
                int valor_centavos }
    SESSAO { text token_hash PK
             int conta_id FK }
```

## Ciclo de vida da entrega

```mermaid
stateDiagram-v2
    [*] --> aberta : loja pede
    aberta --> aceita : motoboy aceita
    aceita --> aberta : motoboy desiste
    aceita --> coletada : pegou o pedido
    coletada --> entregue : código correto
    aberta --> cancelada : loja cancela
    aceita --> cancelada : loja cancela
    entregue --> [*]
    cancelada --> [*]
```

## Decisões
- **Saldo não é coluna.** É a soma da tabela `movimento`, que também serve de extrato.
- **Dinheiro em centavos** (inteiros) evita erro de arredondamento.
- **Uma corrida por motoboy** é garantida por um índice único parcial no próprio banco.
- **Distância** é a soma do trecho horizontal e do vertical, como em ruas em grade.
