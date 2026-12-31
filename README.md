# <img src="docs/prototipos/fiapx-frames.svg" width="36" alt=""> FIAPX Frames — Hackathon da fase 5

FIAPX Frames é a solução da equipe PytStop para o desafio de processamento de vídeos da empresa FIAP X no Hackathon da FIAP Pós Tech em Arquitetura de Software, turma 15SOAT.

O usuário envia um vídeo, escolhe o trecho e a taxa de extração e acompanha o processamento na sua conta. Quando o vídeo fica pronto, pode baixar um ZIP com as imagens. Se ocorrer uma falha, o sistema deve avisá-lo. O desafio é processar vários vídeos em paralelo sem perder pedidos nem misturar os resultados.

**Status** · O protótipo da entrega 0 foi aprovado. A [proposta de arquitetura e planejamento](docs/planejamento/fase5/README.md) está em revisão. A implementação da aplicação é a etapa seguinte.

Comece pela [decisão de arquitetura](docs/arquitetura/README.md) ou compare [duas fontes com o mesmo FPS médio](docs/prototipos/quadros-variaveis.html). No [exemplo de FPS variável](docs/prototipos/fiap-x.html#variavel), dois instantes usam o mesmo quadro. A prévia informa uma captura pulada e o ZIP contém um PNG.

Abra o [protótipo interativo](docs/prototipos/fiap-x.html) no navegador a partir da cópia local. Em **Baixar vídeo**, escolha um dos 21 exemplos. Clique em **Extrair imagens** e acompanhe a evolução em **Meus pedidos**. A demonstração gera um ZIP de miniaturas ilustradas. O [roteiro de validação](docs/requisitos/fase5/design-funcional.md#teste-local-da-interface) inclui fila, retomada, falha e expiração.

## Documentação da fase 5

| Documento | Conteúdo |
|---|---|
| [Planejamento da fase 5](docs/planejamento/fase5/README.md) | Entrevistas simuladas, domínio, C4, decisões, API, testes, operação e plano de entrega |
| [Requisitos e entregáveis](docs/requisitos/README.md) | Índice dos documentos e referências ao enunciado da FIAP |
| [Design e entregas](docs/requisitos/fase5/design-funcional.md) | Fluxo de extração, comparação de planos e testes por entrega |
| [Enunciado](docs/requisitos/fase5/desafio-tech-fase-5.md) | Desafio, projeto-base, requisitos e apresentação de até 10 minutos |
| [Análise de lacunas](docs/requisitos/fase5/gap-analysis-fase-5.md) | O que o protótipo já faz e o que precisa mudar |
| [Especificação funcional](docs/requisitos/fase5/especificacao-funcional.md) | Fluxo do usuário, requisitos, regras de negócio e decisões em aberto |
| [Cenários de aceite](docs/requisitos/fase5/cenarios-de-aceite.md) | Como verificar o resultado de cada pedido, inclusive em caso de falha |
| [Revisão funcional](docs/requisitos/fase5/revisao-funcional.md) | Correções da versão 0.3 e propostas que ainda dependem de validação |

A [taxa de extração](docs/requisitos/fase5/design-funcional.md#como-escolher-as-imagens) é configurável por envio. Por exemplo, `1/3` extrai uma imagem a cada três segundos a partir do início do trecho. Consulte os [limites propostos para o Hackathon](docs/requisitos/fase5/design-funcional.md#planos-e-limites).

## Contribuição

Toda alteração na `main` passa por pull request com revisão e squash merge. Não faça push direto na `main`.
