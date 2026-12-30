<p align="center">
  <img src="chama-no-corre/docs/capa.png" alt="Chama no Corre" width="100%">
</p>

# Chama no Corre

**Entregas para delivery: a loja que tem um pedido pronto chama um motoboy parceiro que está perto.**

A loja coloca saldo, vê o preço da entrega antes de pedir e acompanha a corrida. O motoboy vê quanto vai receber antes de aceitar. O pedido só é concluído com um código de 4 dígitos que a loja passa ao cliente.

Projeto de estudo em análise de sistemas. Lojas, pessoas, contas e pagamentos são fictícios. **Não há pagamento real.**

## O que tem neste repositório

Todos os arquivos ficam na pasta [`chama-no-corre`](chama-no-corre). São duas partes, que **ainda não estão ligadas uma à outra**:

| | Protótipo da interface nova | Aplicação com back-end |
|---|---|---|
| Onde está | `prototipo/index.html` | `app.py` e as pastas `chamanocorre/`, `sql/`, `web/` |
| O que é | Protótipo navegável do visual e da experiência | Sistema funcionando, com contas e banco de dados |
| Interface | A atual (cereja, fonte Geist) | A anterior (laranja, fonte Urbanist) |
| Dados | De exemplo, na memória da página. Somem ao recarregar | Gravados em um banco SQLite no seu computador |
| Lugares | Bairros reais do centro de São Paulo, lojas fictícias | Cidade fictícia de Vila Aurora |
| Mapa | Mapa de ruas (Leaflet e Esri) | Desenho em SVG |

As principais regras de preço, corrida e entrega são as mesmas nas duas.

## Protótipo: telas

> As imagens foram geradas sem acesso à internet. Por isso o mapa aparece sem as ruas e os cartões de categoria mostram o ícone no lugar da foto. Com internet, o protótipo carrega as ruas e as fotos.

### Página inicial

![Página inicial com busca de lojas e mapa](chama-no-corre/docs/prototipo-inicio.png)

![Categorias: comida pronta, mercado, farmácia, flores e presentes e adega](chama-no-corre/docs/prototipo-categorias.png)

![Como funciona, em três momentos](chama-no-corre/docs/prototipo-como-funciona.png)

![Calculadora de preço entre dois bairros](chama-no-corre/docs/prototipo-preco.png)

### Painel da loja

| Nova entrega, com o preço antes de pedir | Confirmação antes de chamar o motoboy |
|---|---|
| ![Nova entrega](chama-no-corre/docs/prototipo-nova-entrega.png) | ![Confirmação](chama-no-corre/docs/prototipo-confirmacao.png) |

| Pedido em andamento e código do cliente | Histórico com busca, filtros e ordenação |
|---|---|
| ![Painel da loja](chama-no-corre/docs/prototipo-painel.png) | ![Entregas](chama-no-corre/docs/prototipo-entregas.png) |

### Motoboy, no celular

| Corridas abertas | Detalhe antes de aceitar | Código na porta |
|---|---|---|
| <img src="chama-no-corre/docs/prototipo-moto-corridas.png" width="260" alt="Corridas abertas"> | <img src="chama-no-corre/docs/prototipo-moto-detalhe.png" width="260" alt="Detalhe da corrida"> | <img src="chama-no-corre/docs/prototipo-moto-codigo.png" width="260" alt="Teclado do código"> |

## Protótipo: funcionalidades

- **Página inicial:** busca de lojas por nome ou comida, filtro por categoria, preço estimado até o seu bairro, mapa, calculadora de preço e perguntas frequentes.
- **Loja:** nova entrega com prévia do preço, código do cliente, cancelamento com devolução do saldo, recarga simulada, histórico e extrato.
- **Motoboy:** corridas ordenadas por proximidade ou valor, aceitar, desistir, coletar, concluir com o código e ver os ganhos.
- **Cuidado nas ações:** chamar, cancelar, aceitar, concluir e outras ações importantes pedem confirmação.
- **Design system:** botão, campo, seletor e pop-up próprios, com ícones de traço fino desenhados para o projeto. O guia fica em `prototipo/index.html#/estilo`.

No protótipo não há login de verdade, e o andamento do pedido é simulado. A linha no mapa liga os dois pontos em linha reta, não é uma rota.

## Como abrir o protótipo

Abra o arquivo `chama-no-corre/prototipo/index.html` no navegador. Não precisa instalar nada. O mapa e as fotos precisam de internet.

Para alterar o protótipo, edite os arquivos em `prototipo/fonte/` e gere o HTML de novo (precisa de Node e Python):

```bash
cd chama-no-corre/prototipo/fonte
npm install leaflet@1.9.4 geist
python build.py
```

## Aplicação com back-end: telas

![Tela inicial da aplicação](chama-no-corre/docs/app-inicio.png)

| Painel da loja | Painel do motoboy |
|---|---|
| ![Painel da loja](chama-no-corre/docs/app-loja.png) | ![Painel do motoboy](chama-no-corre/docs/app-motoboy.png) |

## Como executar a aplicação

Precisa apenas do Python 3.9 ou mais novo, sem instalar bibliotecas.

```bash
cd chama-no-corre
python app.py
```

O navegador abre em `http://127.0.0.1:8000`. No Linux ou macOS o comando pode ser `python3`. Se a porta estiver ocupada, use `python app.py --porta 8001`.

Para ver os dois lados ao mesmo tempo, clique em **Testar como loja** em uma aba e em **Testar como motoboy** em outra. Peça uma entrega na primeira e aceite na segunda.

Para recomeçar do zero, pare o programa e apague o arquivo `chama-no-corre.db`.

## Regras de negócio

| Regra | Como funciona |
|---|---|
| Preço | R$ 6,00 de saída mais R$ 1,80 por km, com mínimo de R$ 8,00 |
| Repasse | O motoboy recebe 85% do valor |
| Corrida | Uma por vez para cada motoboy |
| Cancelamento | Antes da coleta, com o valor devolvido |
| Entrega | Só é concluída com o código de 4 dígitos. Após 5 erros, a loja gera outro |
| Recarga | De R$ 10,00 a R$ 1.000,00, simulada |

## Tecnologias

- **Protótipo:** HTML, CSS e JavaScript puro, Leaflet 1.9.4, mapa da Esri, fonte Geist.
- **Aplicação:** Python (biblioteca padrão), SQLite, HTML, CSS e JavaScript sem frameworks.

## Segurança na aplicação

- Senhas guardadas só como hash PBKDF2 com sal.
- Consultas SQL parametrizadas.
- Texto digitado é escapado antes de aparecer na tela.
- O servidor aceita conexões apenas do próprio computador.
- O motoboy só vê o nome e o endereço do cliente depois de aceitar.

## Testes

```bash
cd chama-no-corre
python -m unittest
```

São 21 testes das regras de negócio e da API da aplicação. O protótipo não tem testes automatizados.

## Documentação da aplicação

- [Requisitos, regras de negócio e casos de uso](chama-no-corre/docs/requisitos.md)
- [Modelo de dados e ciclo de vida da entrega](chama-no-corre/docs/modelo-de-dados.md)

## Organização

```text
# dentro da pasta chama-no-corre/
prototipo/index.html       protótipo pronto para abrir
prototipo/fonte/           código do protótipo
app.py                     inicia a aplicação
chamanocorre/banco.py      conexão, transações e dados de exemplo
chamanocorre/contas.py     cadastro, login e sessões
chamanocorre/carteira.py   saldo e extrato
chamanocorre/entregas.py   regras da corrida
chamanocorre/precos.py     distância e preço
chamanocorre/servidor.py   servidor HTTP e API
sql/schema.sql             tabelas
web/                       interface da aplicação
tests/                     testes automatizados
docs/                      imagens e documentação
```

## Próximos passos

- Levar a interface do protótipo para a aplicação.
- Publicar com HTTPS, limite de tentativas de login, expiração de sessão e um servidor de produção.
- Pagamento por um provedor, GPS e notificações.

## Créditos

- Fotos do [Unsplash](https://unsplash.com/license): Ambitious Studio | Rick Barrett, Pille R. Priske, David Trinks, Cindy Chan e brandy turner.
- Mapa: © Esri, HERE, Garmin, © colaboradores do OpenStreetMap.
- [Leaflet](https://leafletjs.com) (BSD-2-Clause).
- Fontes Geist e Urbanist (SIL Open Font License). Licenças em `prototipo/LICENCAS.txt` e `web/fontes/OFL.txt`.
