# FIAPX Frames · Planejamento da fase 5

[Início](../../../README.md) · [Enunciado da FIAP](../../requisitos/fase5/desafio-tech-fase-5.md) · [Protótipo aprovado](../../prototipos/fiap-x.html) · [Estudo de FPS variável](../../prototipos/quadros-variaveis.html)

**Recomendação para a PytStop** · Um repositório, três serviços e uma regra de negócio que organiza o desenho. Só entregar um protocolo quando a conta, a seleção e o original completo puderem ser recuperados após uma queda. O banco mantém o compromisso. A fila distribui o trabalho. A publicação do ZIP cabe apenas à execução autorizada.

A interface web em React e TypeScript fala com Pedidos, em Python e FastAPI. Extração usa processos isolados com PyAV e FFmpeg. Avisos trata falhas por e-mail. PostgreSQL, RabbitMQ, objetos privados compatíveis com S3 e Keycloak sustentam o fluxo. Desenvolver com Compose e demonstrar CI/CD em Kubernetes local. A [comparação de alternativas](../../arquitetura/README.md) explica por que a proposta muda se o custo operacional pesar mais que a escala independente.

## Por onde começar

| Para decidir | Leitura sugerida |
|---|---|
| O que aprovar primeiro | [Documento de aprovação, riscos e limites](aprovacao.md) e [uma decisão de produto e cinco questões em aberto](../../requisitos/fase5/refinamento.md) |
| O que uma pessoa espera | [Cinco entrevistas simuladas, histórias visuais e jornada](descoberta.md), [11 casos de uso](casos-de-uso.md) e [design da interface](../../requisitos/fase5/design-funcional.md) |
| O que as aulas mudaram | [Matriz de 26 disciplinas em cinco fases](curso.md) e [análise do projeto-base](../../requisitos/fase5/gap-analysis-fase-5.md) |
| Como o domínio funciona | [Vocabulário](../../../ddd/glossario.md), [Event Storming](../../arquitetura/event-storming/README.md), [contextos](../../arquitetura/mapa-contextos.md) e [modelo ER](../../arquitetura/modelo-dominio.md) |
| Como a aplicação se comporta | [C4](../../arquitetura/c4/README.md), [RFC-005 e sequências](../../arquitetura/rfc/fase5/rfc-005-frames.md), [decisões 044 a 050](../../arquitetura/README.md#registro-das-decisões) |
| O que implementar nas fronteiras | [API e exemplos](../../api/README.md), [OpenAPI 3.1](../../api/openapi.yaml), [fila e API privada](../../api/mensageria.md), [algoritmo de mídia e ZIP64](midia.md) |
| Como comprovar qualidade | [Rastreabilidade dos 21 cenários](../../qualidade/estrategia-testes.md), [segurança e privacidade](../../seguranca/README.md) e [escala, painéis e recuperação](../../operacao/README.md) |
| Quem faz o quê e em que ordem | [Entregas 0 a 5, papéis e critérios](plano.md) e [ambientes, CI/CD e roteiro de 9 min 30 s](entrega.md) |

## Primeira revisão de produto

1. Conferir a decisão P-01 no [estudo de FPS variável](../../prototipos/quadros-variaveis.html) e na [extração de exemplo](../../prototipos/fiap-x.html#variavel). A 1 imagem/s, o vídeo variável gera um PNG e informa uma captura pulada. O primeiro corte da implementação continua usando MP4 com taxa constante.
2. Imaginar que já houve transferência para análise, mas a pessoa ainda não confirmou a extração. Decidir quando a cópia expira e o que acontece se a previsão não puder ser calculada. Essas regras afetam a primeira entrega.
3. Perder a resposta no momento do aceite. A equipe deve conseguir localizar a referência, explicar por que um segundo clique não duplica o pedido e demonstrar o que acontece se a mesma conta pedir intencionalmente outro ZIP.

## Evidência atual

O [PR 3](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-hackathon/pull/3) registra a demonstração da entrega 0. As entrevistas são fictícias. Os [ensaios de tempo e ZIP](midia.md#prova-local-de-duas-decisões) usam dados sintéticos. O contrato e os modelos de painéis podem ser revisados antes da implementação. Os documentos descrevem a proposta da fase de planejamento. Autenticação, extração real, implantação, capacidade de duas horas e recuperação sob pico ainda exigem evidência executada na aplicação.
