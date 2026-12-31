# ADR-049 · Despacho que pode ser reconstruído

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

Confirmar uma mensagem e aceitar o pedido são atos diferentes. Pode haver duplicação, atraso e retorno fora de ordem. O aceite precisa sobreviver à queda temporária da fila.

## Proposta

RabbitMQ com comandos por fila, outbox transacional, confirmação explícita e reconciliação por estado. O consumidor de mídia confirma após assumir posse durável. O consumidor de falha confirma após persistir o aviso. Ver [matriz de falhas](../../rfc/fase5/rfc-005-frames.md#recuperação-sob-falha) e [contratos](../../../api/mensageria.md). Não manter transação aberta entre serviços.

## Alternativas e consequências

| Alternativa | Quando seria melhor | Decisão no recorte atual |
|---|---|---|
| Só PostgreSQL e consumidores com locks curtos | Operação enxuta e um único time | Reserva caso o custo do broker impeça o primeiro fluxo |
| Kafka | Várias projeções independentes e reprodução de histórico em grande volume | Particionamento e retenção acrescentariam esforço frente a tarefas com dono único |
| SQS | Operação centrada na AWS | Comparar quando houver conta, custos e política de visibilidade aprovados |
| Saga com compensação de negócio | Reserva financeira ou transação reversível em serviço autônomo | O ZIP privado pode ser descartado. Não há pagamento a compensar. |

As [filas de quorum](https://www.rabbitmq.com/docs/quorum-queues) ajudam na falha de minoria. Testar queda do publicador, falta de binding, reentrega e reconstrução de uma fila vazia. Se as transições internas dominarem o custo de vídeos curtos, medir e agrupar avanços antes de mudar de broker.
