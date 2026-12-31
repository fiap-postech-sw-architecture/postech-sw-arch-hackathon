# ADR-044 · Fronteira dos serviços e linguagem

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

No projeto-base uma única chamada Go recebia, extraía, montava o ZIP e respondia. A colisão de nomes e o bloqueio vêm do desenho dessa operação. A FIAP X precisa de uma resposta rápida mesmo com os decodificadores ocupados.

## Proposta

Manter Pedidos, Extração e Avisos como unidades de implantação. Três imagens próprias, mais a web e os componentes de plataforma. Processos de agendamento e transferência usam a imagem de Pedidos com perfis diferentes. O [mapa de contextos](../../mapa-contextos.md) define a propriedade dos dados. Um único PR pode alterar os dois lados de um contrato. A promoção de uma imagem deve funcionar sem atualizar todas as outras.

| Candidato | Vantagem | Custo decisivo |
|---|---|---|
| Python e FastAPI, mídia em processo isolado com bibliotecas nativas | Reaproveita a experiência de domínio, testes e migrações. Permite calcular a amostra temporal em frações exatas. | Limitar memória e cópias de quadros. Async sozinho não escala a codificação. |
| Go na API e Python no worker | Pode reduzir custo de streaming concorrente e aproveita a linguagem do original | Dois conjuntos de bibliotecas e esteiras. O original oferece pouco código seguro a reaproveitar. |
| Kotlin e Spring Boot na API, worker especializado | Tipagem, transações e ecossistema de mensageria | Acrescenta JVM e custo de integração com o desenho exercitado pela equipe, sem comparação local de benefício. |
| TypeScript ponta a ponta com Node e FFmpeg | Ferramentas comuns no cliente e servidor | Isolar o event loop e provar aritmética racional, controle de processos e equivalência das interfaces de mídia. |

Na web, manter o HTML aprovado como referência. React e TypeScript permitem componentes com estado separado por referência e por ID de pedido. Comparar renderização no servidor se o custo de estado no cliente superar a utilidade nos testes de upload, navegação e atualizações concorrentes.

## Critério de reversão

Medir memória por upload, latência p95 da consulta com transferências longas, CPU por quadro e tempo entre bibliotecas nativas e adaptação. Se só o tráfego de bytes saturar a API, isolar as réplicas de transferência. Comparar um adaptador em Go com o mesmo lote antes de migrar domínio. Se o gargalo estiver no codec, mudar a linguagem da API não é um experimento útil.
