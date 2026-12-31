# Catálogo de requisitos e fronteiras

[Levantamento](levantamento-de-requisitos.md) · [PRD](prd.md) · [Matriz](matriz-rastreabilidade.md) · [Glossário](glossario.md)

Este catálogo organiza os requisitos como na fase 1. O texto completo e a origem de cada critério ficam na [especificação funcional consolidada](fase5/especificacao-funcional.md). Os IDs pertencem ao FIAPX Frames. O [enunciado da FIAP](fase5/desafio-tech-fase-5.md) e a [engenharia reversa do projeto-base](fase5/gap-analysis-fase-5.md) permitem distinguir exigência, compatibilidade e decisão de produto.

## Requisitos funcionais e regras

| Pergunta | Requisitos | Regras | Casos de uso |
|---|---|---|---|
| Quem pode acessar os dados? | RF-001, RF-009 | RN-003, RN-008 | UC-01, UC-06, UC-08, UC-09 |
| Qual original posso enviar e o que receberei? | RF-002, RF-003, RF-005, RF-006 | RN-001, RN-002, RN-004, RN-005 | UC-02, UC-03, UC-07 |
| Como saber se a solicitação foi aceita e se pode ser repetida? | RF-004, RF-012, RF-013 | RN-003, RN-006 | UC-05, UC-06, UC-07 |
| Onde acompanhar, corrigir e recuperar o resultado? | RF-007, RF-008, RF-010, RF-011, RF-014 | RN-005 a RN-008 | UC-08 a UC-11 |
| Como entender o limite sem contratar um plano? | RF-015 | RN-002 | UC-04 |

Conferir [estados e direitos](fase5/especificacao-funcional.md#estados-e-direitos-do-titular), [casos de uso completos](../planejamento/fase5/casos-de-uso.md) e [decisões com exemplos de fronteira](fase5/refinamento.md).

## Requisitos não funcionais

Verificar persistência, escala, GitHub, testes e CI/CD em [RNF-001 a RNF-005](fase5/especificacao-funcional.md#condições-técnicas-da-fiap). Nenhum ensaio de interface substitui a evidência de banco, fila, processamento de mídia ou implantação. Usar a [estratégia de testes](../qualidade/estrategia-testes.md) para reproduzir os casos.

## Inventário de endpoints da API proposta

Caminhos relativos ao prefixo `/api/v1`. O [contrato OpenAPI](../api/openapi.yaml) define verbos, esquemas, autorização e erros. Os [exemplos](../api/README.md) mostram a ordem das chamadas.

| Fronteira | Operações | Casos |
|---|---|---|
| Sessão | `GET /auth/entrar`, `GET /auth/retorno`, `GET` e `DELETE /sessao` | UC-01 |
| Comparação | `GET /planos` | UC-04 |
| Intenções e pendências | `POST` e `GET /envios`, `GET` e `DELETE /envios/{envio_id}` | UC-02, UC-05, UC-06, UC-08, UC-11 |
| Bytes e análise | Sob `/envios/{envio_id}`, `PUT /partes/{numero}`, `POST /verificacoes`, `POST /finalizacao`, `GET /limite` e `PUT /selecao` | UC-02, UC-03, UC-05, UC-06 |
| Aceite e reconciliação | `GET /referencias/{referencia}` e `POST /pedidos` | UC-05 e UC-06 |
| Consulta e resultado | `GET /pedidos`, `GET /pedidos/{pedido_id}` e `GET /pedidos/{pedido_id}/zip` | UC-08, UC-09, UC-10 |

O processamento, o aviso e a limpeza de UC-07, UC-10 e UC-11 não dependem de novo comando do navegador. Ver [contratos internos](../api/mensageria.md). Investidores, suporte e pessoas filmadas não recebem acesso privilegiado à API.

## Premissas e limites

Contas previamente criadas e mídias sintéticas autorizadas. A [sequência de fases](../planejamento/fase5/roadmap.md) separa o perfil de laboratório de F1, a cobertura obrigatória de F2 e as hipóteses de F3 a F5. As operações de reuso, mapa e biblioteca não fazem parte do contrato atual.
