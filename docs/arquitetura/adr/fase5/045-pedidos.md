# ADR-045 · Pedidos como autoridade do aceite

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

Duas abas podem repetir a mesma referência em paralelo e trocar o nome do vídeo. Comparar nome ou hora permite colisão. Uma fila isolada não responde se a conta já possui um pedido.

## Proposta

Manter em PostgreSQL o vínculo único por conta e referência. A raiz `Pedido` nasce em `Recebido`, congela seleção, política e versão do algoritmo, controla a posse e termina uma vez. Conservar o digest do original e a seleção para repetição até o fim do histórico. Um download expirado não inicia execução. A custódia de `Envio` passa a `Pedido` no commit de aceite.

A [tabela de transições](../../modelo-dominio.md#tabela-de-transições-e-guardas) e o [contrato HTTP](../../../api/README.md) integram esta decisão. Usar repositórios por raiz e unidade de trabalho. Adotar CQRS leve, separando comandos e consultas no código, com projeção da lista na mesma base.

## Alternativas e consequências

- Listar chaves de bucket reproduz a lacuna ER-09. Uma chave não prova autorização nem intenção.
- Event sourcing permitiria reprodução temporal, mas exigiria tratar projeções atrasadas, reconstrução e minimização de dados em eventos. Aqui o histórico é curto.
- Redis acrescentaria outra política de durabilidade e consistência de autorização. Avaliar cache só para leituras críticas medidas, particionado por conta e versão.

Com a base fora, comunicar incerteza ou recusa. Se CA-10 reprovar por contenção, medir duração de locks, revisar índices e dividir agendadores antes de particionar por conta. Rejeitar o desenho se duas confirmações equivalentes produzirem IDs distintos ou se a coleta vencer um aceite válido.
