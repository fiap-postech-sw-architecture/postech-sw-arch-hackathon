# FIAP X — Hackathon da fase 5

Sistema de processamento de vídeos do Hackathon da FIAP Pós Tech em Arquitetura de Software, turma 15SOAT.

O usuário envia um vídeo, escolhe a taxa de extração e acompanha o processamento na sua conta. Quando o vídeo fica pronto, pode baixar um ZIP com as imagens. Se ocorrer uma falha, o sistema deve avisá-lo. O desafio é processar vários vídeos em paralelo sem perder pedidos nem misturar os resultados.

**Status** · A [especificação funcional v0.3](docs/requisitos/fase5/especificacao-funcional.md) está em validação. A arquitetura e a implementação ficam para a próxima etapa.

## Documentação da fase 5

| Documento | Conteúdo |
|---|---|
| [Requisitos e entregáveis](docs/requisitos/README.md) | Índice dos documentos e referências ao enunciado da FIAP |
| [Enunciado](docs/requisitos/fase5/desafio-tech-fase-5.md) | Desafio, projeto-base, requisitos e apresentação de até 10 minutos |
| [Análise de lacunas](docs/requisitos/fase5/gap-analysis-fase-5.md) | O que o protótipo já faz e o que precisa mudar |
| [Especificação funcional](docs/requisitos/fase5/especificacao-funcional.md) | Fluxo do usuário, requisitos, regras de negócio e decisões em aberto |
| [Cenários de aceite](docs/requisitos/fase5/cenarios-de-aceite.md) | Como verificar o resultado de cada pedido, inclusive em caso de falha |
| [Revisão funcional](docs/requisitos/fase5/revisao-funcional.md) | Correções da versão 0.3 e propostas que ainda dependem de validação |

A [taxa de extração](docs/requisitos/fase5/especificacao-funcional.md#rn-004--regra-de-amostragem) é configurável por envio. Por exemplo, `1/3` extrai uma imagem a cada três segundos. A taxa padrão de uma imagem por segundo, os limites e a retenção dos arquivos estão no [quadro de decisões](docs/requisitos/fase5/especificacao-funcional.md#decisões-para-validar-antes-do-planejamento).

## Contribuição

Toda alteração na `main` passa por pull request com revisão e squash merge. Não faça push direto na `main`.
