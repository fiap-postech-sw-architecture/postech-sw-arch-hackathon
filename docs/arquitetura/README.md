# Arquitetura proposta · FIAPX Frames

[Início](../../README.md) · [Índice da fase 5](../planejamento/fase5/README.md) · [Enunciado](../requisitos/fase5/desafio-tech-fase-5.md)

**Decisão para revisão** · Separar o aceite do processamento. Usar três serviços no mesmo repositório. O serviço de Pedidos é o único que pode publicar um ZIP. A Extração escala pelo trabalho acumulado. Avisos pode atrasar sem bloquear a conclusão de outro vídeo. Mostrar a solução no cluster local e deixar a contratação de nuvem para depois do ensaio de capacidade.

| Se a dúvida for… | Começar por… |
|---|---|
| Quais episódios motivaram as regras? | [Cenário e investidores](../requisitos/cenario-e-entrevistas.md), [seis histórias editáveis no Egon](domain-storytelling/README.md) e [oficina de Event Storming](event-storming/workshop-event-storming.md) |
| Como prever as fases opcionais? | [Limites do núcleo, dados necessários e extensões sob demanda](../planejamento/fase5/roadmap.md#como-preparar-o-design) |
| Quem chama quem e onde os dados passam? | [C4 de contexto, contêineres, componentes e implantação](c4/README.md) |
| Como um pedido sobrevive a uma queda? | [RFC-005, sequências de sucesso e recuperação](rfc/fase5/rfc-005-frames.md) |
| Qual linguagem a equipe usa? | [Glossário](../../ddd/glossario.md), [Event Storming](event-storming/README.md) e [contextos](mapa-contextos.md) |
| Como impedir dois resultados ou uma troca de dono? | [Agregados, modelo ER, transições e guardas](modelo-dominio.md) |
| Quais interfaces implementar? | [HTTP e OpenAPI](../api/README.md), [mensageria e rotas internas](../api/mensageria.md) |
| Qual imagem escolher de um vídeo com FPS variável? | [Algoritmo e ensaios](../planejamento/fase5/midia.md) |
| O que protege o usuário? | [Modelo de ameaças e privacidade](../seguranca/README.md) |
| Como provar escala e entregar? | [Capacidade e operação](../operacao/README.md), [testes](../qualidade/estrategia-testes.md) e [implantação](../planejamento/fase5/entrega.md) |

## Alternativas de arquitetura

A mesma pergunta orienta as opções. Se quatro pessoas confirmarem ao mesmo tempo, a fila parar e uma delas fechar a página, onde ficam os compromissos e qual parte cresce quando o serviço volta? Todas as alternativas precisam entregar PNGs exatos, isolamento por titular, persistência e um ZIP verificável. Uma que falhe nesses itens é descartada antes de pontuar.

| Opção elegível | Recuperação 30% | Escala independente 25% | Esforço e operação 20% | Demonstração local 15% | Portabilidade 10% | Nota / 5 |
|---|---:|---:|---:|---:|---:|---:|
| A · Aplicação modular, executor separado, fila PostgreSQL | 4 | 3 | 5 | 5 | 5 | 4,20 |
| B · Pedidos, Extração e Avisos com fila e objetos | 5 | 5 | 3 | 4 | 4 | 4,35 |
| C · API gerenciada, SQS, Step Functions, ECS/Fargate e S3 | 5 | 5 | 3 | 2 | 2 | 3,85 |

Notas de julgamento técnico, de 1 a 5, maiores são melhores. A soma é a nota de cada coluna multiplicada por seu peso. A dá menos trabalho e permite execução paralela, porém disputa a base entre despacho e consulta, e junta a recuperação de e-mail ao serviço principal. B isola os destinos, exige contratos e gestão do broker. C reduz infraestrutura operada pela equipe em nuvem e traz custos de rede, permissões, emulação local e diagnóstico de orquestração. B ganha por margem pequena. Transferindo 10 pontos de peso de escala para esforço, A ganha por 0,25. Se a equipe não demonstrar o fluxo vertical e o desligamento da fila na primeira entrega, reavaliar A antes de criar outros serviços. Manter os limites de domínio e o aceite durável em qualquer opção.

A composição local de B reutiliza conhecimento do PytStop. A [decisão da fase 4](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p4-platform/blob/entrega-fase-4/docs/arquitetura/adr/fase4/034-decomposicao-em-microsservicos.md) respondia à exigência de repositórios independentes. A FIAP permite um ou mais projetos no Hackathon. A opção por um monorepo reduz a coordenação entre mudanças de contrato sem fundir os processos.

## Stack recomendada

| Função | Primeira escolha | Decisão de versão ou substituição |
|---|---|---|
| Web | React, TypeScript em modo estrito, Vite, CSS com os tokens do protótipo, TanStack Query | Web Worker para metadados. Experimentar [Mediabunny](https://mediabunny.dev/guide/reading-media-files) com fallback à análise autorizada. Testes de componente e Playwright. |
| Pedidos | Python 3.14, FastAPI, Pydantic, SQLAlchemy 2, Alembic, psycopg, PostgreSQL, aio-pika | Validar drivers e dependências em imagem fixada. Transações curtas, pool separado para consultas. |
| Extração | Python, ffprobe, PyAV sobre FFmpeg, `fractions` e `zipfile` | Fixar build de codecs por digest e testar amd64/arm64. Usar outra linha suportada de Python no worker se faltar compatibilidade. |
| Avisos | Python, consumidor AMQP, PostgreSQL próprio e SMTP com Mailpit em teste | Adaptar provedor de entrega sem alterar o evento. Resolver destinatário na hora do envio. |
| Identidade e borda | Keycloak, OIDC com Authorization Code e PKCE, BFF e Kong | Mesma origem da aplicação. Comparar provedor gerenciado se houver produção. |
| Mensagens e arquivos | RabbitMQ, armazenamento privado compatível com S3 | SeaweedFS no laboratório, S3 no alvo AWS. Testar paridade de multipart, versões, intervalos e descarte antes de fixar. |
| Provisionamento | Docker Compose, Kubernetes em kind, Kustomize e GitHub Actions com GHCR | Terraform apenas para o ambiente gerenciado autorizado. Sem depender de conta paga para corrigir ou apresentar. |
| Evidências | pytest, Testcontainers, Playwright, k6, OpenTelemetry, Prometheus, Grafana | Adicionar Loki e Jaeger no perfil de diagnóstico. Validar coleta sem conteúdo pessoal. |

## Registro das decisões

Numeração após a RFC-004 e o ADR-043 da fase 4 para facilitar referências da equipe. O produto e os requisitos têm identidade própria. Status de todos os registros abaixo é **proposto** até a [revisão da solução](../planejamento/fase5/aprovacao.md).

| Registro | Questão e teste decisivo |
|---|---|
| [044 · Serviços e stack](adr/fase5/044-servicos.md) | Vale trocar de linguagem ou dividir mais? Comparar o caminho do primeiro ZIP. |
| [045 · Pedidos](adr/fase5/045-pedidos.md) | Quando o pedido existe? Perder a resposta de dois envios concorrentes. |
| [046 · Extração](adr/fase5/046-extracao.md) | Por que processar fora da API? Testar dois vídeos e invalidar um resultado tardio. |
| [047 · Avisos](adr/fase5/047-avisos.md) | Quem confirma contato? Interromper o SMTP e recuperar o aviso. |
| [048 · Identidade e acesso](adr/fase5/048-identidade.md) | Por que uma conta não pode baixar por URL alheia? Repetir com troca de sessão. |
| [049 · Mensageria](adr/fase5/049-mensageria.md) | O que acontece se o broker perder uma rota? Reproduzir perda de ACK e reentrega. |
| [050 · Operação e dados](adr/fase5/050-plataforma.md) | Qual infraestrutura serve ao laboratório e à produção? Medir vazão, custo e recuperação. |
