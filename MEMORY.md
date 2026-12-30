# Project Memory -- postech-sw-arch-hackathon

<!-- last-consolidated: 2026-12-30 -->

## Recent decisions

- 2026-12-30 - O Hackathon FIAP X é a fase 5. Os documentos públicos estão em [Requisitos](docs/requisitos/README.md). O enunciado está em Markdown. PDFs, apostilas, fichamentos de aula e o ZIP do protótipo ficam fora do repositório público.
- 2026-12-27 - Preservar as [funções do protótipo](docs/requisitos/fase5/gap-analysis-fase-5.md#o-que-já-existe-e-o-que-fica-para-depois) e aceitar uma [taxa de extração por envio](docs/requisitos/fase5/especificacao-funcional.md#rn-004--regra-de-amostragem), inclusive frações como `1/3`.
- 2026-12-26 - Validar a especificação funcional antes de definir a arquitetura e planejar a implementação.

## Discovered conventions

- 2026-12-30 - Toda mudança na `main` exige pull request, inclusive documentação e configurações. Nunca fazer push direto. Resolver os comentários de revisão, verificar os testes aplicáveis e aguardar autorização para o squash merge.

## Gotchas

- 2026-12-30 - A [apresentação](docs/requisitos/fase5/desafio-tech-fase-5.md#apresentação) tem limite de 10 minutos. Os [entregáveis](docs/requisitos/fase5/desafio-tech-fase-5.md#entregáveis) incluem o script de criação do banco ou dos demais recursos.
- 2026-12-27 - A [revisão funcional](docs/requisitos/fase5/revisao-funcional.md) trata os 240 PNGs por pedido, nove algarismos por termo da taxa e 60 s sem avanço como hipóteses para ensaios.

## Tech debt / TODO

- 2026-12-30 - Validar o [quadro de decisões](docs/requisitos/fase5/especificacao-funcional.md#decisões-para-validar-antes-do-planejamento) antes de fechar o escopo.

## Review lessons

- 2026-12-27 - Distinguir nova solicitação de repetição e testar o retorno tardio de uma tentativa substituída. No [teste de concorrência](docs/requisitos/fase5/cenarios-de-aceite.md#ca-09--processar-em-paralelo-sem-misturar-vídeos), conferir origem e instante de cada imagem. A contagem sozinha pode ocultar trocas.
