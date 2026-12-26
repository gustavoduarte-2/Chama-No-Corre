# Requisitos

## Problema
Lojas com delivery nem sempre têm entregador próprio. O sistema conecta a loja a motoboys parceiros: ela coloca saldo, chama a corrida e acompanha até a entrega.

## Atores
- **Loja:** cadastra-se, adiciona saldo, pede e cancela entregas.
- **Motoboy parceiro:** cadastra-se, aceita corridas, coleta e entrega.

## Requisitos funcionais
| Código | Requisito |
|---|---|
| RF01 | Cadastrar loja e motoboy com e-mail e senha |
| RF02 | Entrar e sair da conta |
| RF03 | Adicionar saldo à carteira da loja (simulado) |
| RF04 | Mostrar o preço da entrega antes de pedir |
| RF05 | Pedir entrega informando cliente, endereço e itens |
| RF06 | Listar corridas abertas para o motoboy |
| RF07 | Aceitar, devolver, coletar e concluir corrida |
| RF08 | Cancelar entrega e estornar o valor |
| RF09 | Acompanhar o status da entrega sem recarregar a página |
| RF10 | Mostrar extrato da loja e ganhos do motoboy |

## Requisitos não funcionais
| Código | Requisito |
|---|---|
| RNF01 | Rodar só com Python 3, sem instalar bibliotecas |
| RNF02 | Funcionar em computador e celular (layout adaptável) |
| RNF03 | Guardar senhas apenas como hash com sal (PBKDF2) |
| RNF04 | Usar consultas parametrizadas (contra SQL injection) |
| RNF05 | Escapar todo texto digitado antes de mostrar na tela |
| RNF06 | Aceitar conexões apenas do próprio computador |

## Regras de negócio
| Código | Regra |
|---|---|
| RN01 | A loja só pede entrega com saldo suficiente |
| RN02 | Preço = R$ 6,00 + R$ 1,80 por km, com mínimo de R$ 8,00 |
| RN03 | O motoboy recebe 85% do valor da entrega |
| RN04 | Cada corrida é aceita por um único motoboy |
| RN05 | Um motoboy tem no máximo uma corrida em andamento |
| RN06 | A loja cancela (com estorno) só antes da coleta |
| RN07 | A entrega só é concluída com o código de 4 dígitos que a loja passa ao cliente |
| RN08 | Após 5 códigos errados, a loja precisa gerar outro |
| RN09 | Recargas vão de R$ 10,00 a R$ 1.000,00 |
| RN10 | O motoboy só vê nome e endereço do cliente depois de aceitar |

## Casos de uso principais

### UC01: Pedir entrega
1. A loja escolhe o bairro e vê o preço.
2. Informa cliente, endereço e itens e confirma.
3. O sistema confere o saldo, registra a entrega, desconta o valor e gera o código.

**Alternativa:** sem saldo suficiente, nada é gravado.

### UC02: Fazer uma corrida
1. O motoboy vê as corridas abertas e aceita uma.
2. Vai à loja e marca que pegou o pedido.
3. Leva ao cliente, digita o código e confirma.

**Alternativas:** outro motoboy aceitou antes; o motoboy desiste antes da coleta e a corrida volta para a fila; código errado.
