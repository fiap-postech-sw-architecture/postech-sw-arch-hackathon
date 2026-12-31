# O que as cinco fases mudam no FIAPX Frames

> [Início](../../../README.md) · [Planejamento](README.md) · [Enunciado](../../requisitos/fase5/desafio-tech-fase-5.md)

O que acontece se a fila ficar indisponível entre o aceite e a publicação da mensagem? A proposta grava o pedido e a intenção de processá-lo na mesma transação. Assim, a equipe consegue localizar o pedido aceito, reenviar o trabalho quando a fila voltar e conferir se o resultado ficou disponível para a pessoa certa. Este é um caso em que as cinco fases contribuem para a mesma decisão.

As tabelas propõem decisões e ensaios. Para conferir os resultados na aplicação, usar os [cenários de aceite](../../requisitos/fase5/cenarios-de-aceite.md) com as [mudanças do design](../../requisitos/fase5/design-funcional.md#mudanças-na-v03). O [protótipo](../../prototipos/fiap-x.html) permite revisar a interação. Os ensaios de infraestrutura dependem da implementação.

## Fase 1 · Conhecer o problema e justificar escolhas

Na oficina, a equipe simulou entrevistas e reconstituiu o ciclo de uma ordem de serviço. Aqui, o caso revelador é alguém que fecha a aba logo após enviar o vídeo. A pergunta “meu pedido foi recebido?” separa transferência, aceite e processamento.

| Disciplina e aulas | Decisão para o Hackathon | Como conferir |
|---|---|---|
| Domain-Driven Design 01–09 · domínio, histórias, descoberta, contextos, padrões táticos, Event Storming, requisitos e refinamento | Registrar as [entrevistas simuladas](descoberta.md) como hipóteses. Distinguir “envio” de “pedido aceito” no glossário, nas histórias, nos [casos de uso](casos-de-uso.md) e nos eventos. Usar os critérios de entrada e de conclusão da aula 09 em cada entrega. | Encerrar o navegador aos 100% de envio, perder a resposta de confirmação e recuperar o pedido pela referência. A equipe deve conseguir prever quando existe ID de pedido e quantos pedidos aparecem. CA-11 e CA-20. |
| Arquiteturas de Software 01–05 · estilos, C4, requisitos, RFC, ADR e dívida técnica | Registrar na proposta integrada (RFC) por que a API e os processos de extração têm ritmos diferentes. Para cada decisão importante, documentar alternativa, custo, motivo para rever e risco residual. | Variar a capacidade de extração e comparar a resposta da API, a vazão e a fila. Um gargalo persistente deve gerar uma ação com responsável e critério de encerramento. CA-17. |
| Documentação de Arquitetura de Soluções 01–06 · visão geral, detalhe, C4, requisitos, decisões e aprovação | Oferecer uma entrada única para a visão de negócio e o desenho técnico. O documento de aprovação da solução (DAS) separa proposta, risco aceito e decisão pendente. | Seguir “preservar pedidos em pico” do requisito ao diagrama de sequência, à gravação do aceite e ao teste de recuperação. Identificar o que ainda não foi provado. |
| LeetCode 01–04 · algoritmos, complexidade e estruturas de dados | Percorrer os instantes de captura em ordem e confrontá-los com os tempos de apresentação dos quadros. Evitar carregar o vídeo inteiro na memória ou voltar ao início para cada PNG. | Comparar o [algoritmo de mídia](midia.md) com uma seleção manual em clipes curtos. Conferir 5, 8, 11 e 14 s no trecho de 5 a 15 s a `1/3`. Medir tempo, memória e espaço temporário em dois vídeos de 2 h. |
| Qualidade de Software 01–05 · TDD, testes unitários, integração e ponta a ponta | Começar pela falha que se quer evitar. Testar a contagem de imagens isoladamente, a persistência com serviços reais e o fluxo no navegador. As bibliotecas usadas em aula são substituíveis. | Usar instantes conhecidos, abrir o ZIP e conferir as marcas visuais em cada imagem. Trocar um PNG por outro de origem diferente e verificar se o teste acusa a troca mesmo com a contagem correta. CA-05, CA-06 e CA-09. |
| Desenvolvimento Seguro 01–06 · ameaças, injeção, dependências, análise estática, OWASP e nuvem | Tratar nome, metadados e conteúdo da mídia como entradas externas. Isolar o decodificador, limitar seus recursos e separar as permissões de leitura, escrita e download. | Ensaiar arquivo truncado e extensão incompatível. Conferir que a falha preserva o isolamento e omite dados pessoais dos logs. Inventariar bibliotecas e binários da imagem. CA-04 e CA-08. |

Precedentes da P1 em `postech-sw-arch-p1`, revisão `a98ec2e`. Ver `docs/arquitetura/domain-storytelling/`, `docs/arquitetura/event-storming/`, `docs/entrega/documento-aprovacao-solucao.md`, `docs/qualidade/estrategia-testes.md` e ADRs 003, 011 e 012.

## Fase 2 · Reproduzir o ambiente e isolar a regra

| Disciplina e aulas | Decisão para o Hackathon | Como conferir |
|---|---|---|
| Clean Architecture 01–08 · dependências, entidades, casos de uso, adaptadores, componentes e detalhes externos | A regra de amostragem recebe tempos e uma fração exata. Leitura do vídeo, persistência, fila e compactação ficam atrás das interfaces necessárias aos casos de uso. | Rodar os exemplos de amostragem sem rede, banco ou decodificador. Repetir com mídia real. Bloquear dependências indevidas entre camadas na integração contínua. |
| Dockerização 01–06 · imagens, execução, orquestração, diagnóstico, segurança e ECS | Empacotar PyAV e FFmpeg no serviço de Extração. Manter a API independente desse ambiente. Subir o conjunto com Compose e verificar a saúde dos processos. | Em uma máquina sem o decodificador instalado, subir o ambiente e gerar o primeiro ZIP. Reiniciar um processo e verificar o que persiste e o que precisa de limpeza. |
| DevOps 01–04 · CI/CD, GitHub, testes automatizados e qualidade | Exigir PR para toda alteração da `main`. Associar o requisito à revisão, aos testes e ao resultado do deploy. | Introduzir uma falha em branch de teste e comprovar bloqueio. Na revisão corrigida, demonstrar o fluxo implantado. RNF-003 a RNF-005. |
| GitHub Actions 01–05 · workflows, executores, imagens e registros | Publicar uma imagem identificável e promover a mesma imagem validada. Separar as permissões de teste das de publicação. | Comparar a identidade da imagem testada com a implantada e executar a reversão para a revisão anterior. Não exigir executor próprio sem necessidade de acesso privado. |
| Kubernetes 01–08 · API, pods, serviços, réplicas, volumes, probes e HPA | Dimensionar API e processamento separadamente. O teste de escala depende de capacidade útil e do tempo de espera na fila. Medir antes de escolher a política automática. | No cluster de teste com kind, manter a carga constante e variar os consumidores. Medir também CPU, disco, memória, erros e impacto sobre o banco. CA-09 prova simultaneidade. CA-17 mede ganho de vazão. |
| Kubernetes II 01–09 · tarefas periódicas, registros, Helm, EKS, migração, escala, entrega e segurança | Tornar a limpeza periódica segura para repetição e concorrência. Comparar operação local e em cluster antes de exigir um pacote Helm ou um cluster gerenciado para a demonstração. | Executar a limpeza duas vezes, inclusive com um pedido ativo e outro expirado. Reiniciar durante o descarte e conferir o resultado. CA-15 e CA-16. |
| OpenTelemetry 01–05 · instrumentação, Collector, traces, métricas, logs e cardinalidade | Correlacionar aceite, publicação, consumo e desfecho. Reservar identificadores de alta cardinalidade para registros adequados à investigação, fora dos rótulos de métricas. | Localizar em qual etapa um pedido parou. Comparar séries de métricas antes e depois de dezenas de pedidos distintos. Procurar nomes de arquivo e links sensíveis na telemetria. |
| Terraform 01–09 · provedores, estado, comandos, entradas, saídas, módulos, expressões, EKS e automação | Automatizar a criação dos recursos escolhidos. Para a futura nuvem gerenciada, proteger o estado do Terraform e revisar a prévia de mudanças. No local, preservar um caminho de inicialização simples. | Partir de recursos vazios, criar o banco e os demais recursos por script, reaplicar e conferir estabilidade. Desmontar somente o ambiente de teste e conferir resíduos e custo. |

Precedentes da P2 em `postech-sw-arch-p2`, revisão `a17b7b8`. Ver ADRs 015–020 e 022–025, a matriz de evidências em `docs/entrega/fase2/entrega-fase-2.md` §6 e o registro de dívida técnica em `docs/tech-debt/README.md`. O ADR 022 já tratava a janela entre salvar um estado e comunicar o fato por meio de uma outbox transacional.

## Fase 3 · Proteger o acesso e encontrar a causa de uma falha

| Disciplina e aulas | Decisão para o Hackathon | Como conferir |
|---|---|---|
| API Gateway 01–06 · políticas, Azure API Management, Kong, rotas e consumidores | Aplicar no Kong a política de rotas e limites de borda. Concentrar a sessão web no backend da interface (BFF), com OpenID Connect e Keycloak. Em Pedidos, autorizar a operação sobre o recurso de cada titular. Uma segunda camada de gestão de APIs pode esperar até existirem outros consumidores ou políticas distintas. | Conhecendo o ID do pedido de A, B tenta listar, consultar e baixar o ZIP. Verificar também o botão Voltar após a troca de conta. CA-08, CA-20 e CA-21. |
| Monitoramento e Acesso 01–03 · Zabbix, Prometheus e Grafana | Priorizar sinais que expliquem o que o usuário percebe. Ao lado do uso de CPU, mostrar pedidos aceitos, espera na fila, duração e desfechos. | Parar o consumo mantendo a API saudável. Confirmar que o painel indica o acúmulo e que o alerta desaparece depois da recuperação. |
| Monitoramento e Acesso Avançado 01–12 · APM, Datadog, New Relic, alertas, painéis e mapa de serviços | Aproveitar o método de investigação com a telemetria já escolhida. Separar atraso de inspeção, espera por vaga, extração lenta e atraso do canal de aviso. | Induzir atraso em apenas uma dependência. Outra pessoa deve identificar essa dependência pelo painel e pelos traces, mostrar um caso saudável e explicar a diferença. |
| Desenvolvimento Serverless 01–06 · migração, custo, Fargate, balanceamento, autenticação e Lambda | Comparar o custo por pedido concluído e a capacidade de interromper e recuperar tarefas longas. Começar com processos de mídia em contêineres. Só introduzir funções sob demanda para trabalho curto com vantagem demonstrada. | Medir CPU, memória, tempo, armazenamento, transferências e ociosidade com carga curta e longa. Usar o mesmo lote e incluir novas tentativas na conta. |

Precedentes da P3 em `postech-sw-arch-p3`, revisão `f3b3cff`. Ver ADRs 026–033, `docs/observabilidade/dashboards-grafana.md` e `docs/entrega/fase3/feedback-professor.md`. Os módulos de autenticação, cluster e banco tinham repositórios próprios. O Hackathon pode testar isolamento de implantação e acesso sem repetir essa divisão de repositórios.

## Fase 4 · Distribuir o trabalho com responsabilidade explícita

| Disciplina e aulas | Decisão para o Hackathon | Como conferir |
|---|---|---|
| Data Engineering 01–07 · SGBDs, documentos, chave-valor, colunas, grafos, serviço gerenciado e dados por serviço | Guardar estado transacional em PostgreSQL com escrita restrita ao serviço responsável. Manter mídia em armazenamento privado de objetos compatível com S3. Adiar cache até conhecer a consulta lenta e a tolerância a dados desatualizados. | Recuperar o histórico após reinício. Medir a consulta por titular e data com dados representativos. Verificar que a expiração impede novo download mesmo se um estado antigo ainda estiver na tela. CA-07 e CA-15. |
| Banco de Dados em Grafos 01–05 · modelagem, Neo4j, Cypher, ingestão e análise | O histórico pede uma busca por titular, pedido e resultado. Usar relações convencionais para rastrear tentativas. Reservar uma base de grafos para um problema futuro que exija percursos entre muitas entidades. | Percorrer do pedido à tentativa vencedora e ao objeto publicado. Para justificar um novo banco, exigir uma consulta real difícil de atender com o modelo atual. |
| Estrutura de Microsserviços I 01–05 · decomposição, comunicação, BFF, APIs e consultas | Pedidos responde pelo aceite e histórico. Extração processa mídia. Avisos acompanha a comunicação da falha. Manter a consulta disponível mesmo quando os outros serviços estiverem parados. | Parar Avisos e, separadamente, Extração. Consultar os pedidos em cada caso. Retomar o consumo e reconciliar os 20 pedidos de cada rodada de pico. CA-10 e CA-14. |
| Estrutura de Microsserviços II 01–06 · lógica de negócio, testes, implantação e instrumentação | Verificar contratos de HTTP e de mensagens, incluindo evolução de versão. Testar com RabbitMQ e PostgreSQL reais antes de promover a imagem. | Entregar uma mensagem válida duas vezes e uma inválida uma vez. Conferir o efeito da primeira, o isolamento da inválida e o consumo da mensagem válida seguinte. Distinguir erro da mensagem de falha do vídeo. |
| SAGA Pattern 01–05 · orquestração, coreografia, falta de isolamento e compensações | Usar transações locais e mensagens persistidas na outbox. Pedidos só aceita o resultado da tentativa vigente. Limpar saídas órfãs. Uma falha de e-mail não justifica desfazer o processamento nem exige uma saga distribuída. | Derrubar o publicador após o commit. Depois, atrasar o primeiro resultado até a tentativa seguinte terminar. Verificar um único desfecho, nenhum ZIP parcial e descarte do objeto perdedor. CA-06, CA-11 e CA-13. |

Precedentes da P4 em `postech-sw-arch-p4-platform`, revisão `3226294`. Ver RFC-004, ADRs 034–039 e 041–043, `docs/operacao/runbook-saga.md` e `docs/entrega/fase4/entrega-fase-4.md` §§6, 11–13. As memórias de Billing e Execução registram regressões de tratamento de mensagens inválidas ao atualizar a biblioteca cliente. Repetir o teste de fila de mensagens mortas (DLQ) a cada atualização é mais útil que perpetuar a versão antiga.

## Fase 5 · Decidir com a equipe e com quem envia o vídeo

| Disciplina e aulas | Decisão para o Hackathon | Como conferir |
|---|---|---|
| Privacidade de Dados e LGPD 01–07 · finalidade, acesso, governança, IA, responsabilidades e desenvolvimento | Inventariar original, temporários, ZIP, registros e avisos. Para cada item, indicar uso, responsável, permissão, prazo e descarte. Usar vídeos sintéticos em testes. Excluir análise de rostos e treinamento de modelos do fluxo. | Revogar o acesso no vencimento, exercitar limpeza após falha e abandono e procurar nomes de arquivo e links de acesso no Mailpit, nos logs e nos traces. Conferir os prazos propostos em RN-008 com relógio controlado. CA-08, CA-12, CA-15 e CA-16. |
| Estratégia de Comunicação e Negociação em Projetos de TI 01–05 · negociação, conflitos, comunicação, feedback e apresentação | Tratar a tensão entre “quero mais imagens” e “o ZIP precisa caber”. Mostrar consequências em quantidade e tamanho. Pedir à pessoa que explique o resultado esperado antes de confirmar. | Demonstrar 1 e `1/3` imagem por segundo no mesmo vídeo de 2 h. Pedir que a pessoa volte dos planos sem perder a escolha. Registrar dúvidas e revisar hipótese, tela e critério de aceite em conjunto. CA-19 atualizado e CA-21. |
| Gestão de Times de Alto Desempenho 01–04 · liderança, competências, auto-organização e aprendizado contínuo | Formar duplas por risco e alternar quem executa e quem interpreta o ensaio. Na revisão, verificar o produto. Na retrospectiva, identificar uma mudança no modo de trabalhar. | Outra pessoa deve reproduzir a recuperação de um pedido e encontrar a evidência sem ajuda do autor. Se não conseguir, revisar o procedimento e repetir com outro clipe. |

A [definição funcional](../../requisitos/fase5/especificacao-funcional.md#rn-008--disponibilidade-e-descarte) propõe prazos para ensaio. A disciplina de privacidade orienta como justificar e testar a política. A adequação desses prazos em produção exige avaliação própria. As [entregas testáveis](../../requisitos/fase5/design-funcional.md#entregas-testáveis) permitem organizar o trabalho em incrementos observáveis.

## Quatro lições da avaliação anterior

A equipe registrou o retorno da fase 3 e a resposta da fase 4 na seção 13 da entrega. Para o Hackathon, estas são as evidências a preparar.

| Lição anterior | Adaptação ao FIAPX Frames | Evidência a produzir |
|---|---|---|
| Validar antes de executar trabalho caro | Recusar taxa malformada antes de solicitar inspeção adicional. Verificar o limite contra a fonte real antes do aceite. | Teste de entrada inválida sem disparo de processamento e teste de divergência entre cliente e servidor. |
| Proteger a `main` | Incluir código, documentação, infraestrutura e ajustes de automação no fluxo de PR. | Proteção consultável e vínculo do commit implantado ao PR e aos resultados dos testes. |
| Versionar painéis de negócio | Guardar o JSON do painel com objetivo, consulta, unidade e interpretação de cada indicador. | Conferência automática de consistência e captura durante o pico com uma interrupção. |
| Facilitar a leitura da banca | Concentrar no [índice](README.md) os acessos ao desenho, às sequências, ao modelo de dados e às decisões. | Uma segunda pessoa localiza o caso de falha, segue a evidência e apresenta documentação, arquitetura e aplicação em até dez minutos. |

Os desafios anteriores tiveram obrigações próprias. Para a fase 5, o [enunciado](../../requisitos/fase5/desafio-tech-fase-5.md#entregáveis) pede documentação da arquitetura, script de criação de banco ou recursos, link do código e apresentação. A lista de ferramentas é uma recomendação. Os ensaios, as metas de qualidade e a organização da equipe fazem parte da proposta.

## Cobertura e limites do acervo

| Fase | Disciplinas com série local | Aulas numeradas | Referência adicional |
|---|---:|---:|---|
| 1 | 6 | 35 | Enunciado e entrega da oficina |
| 2 | 8 | 54 | Abertura, desafio, oito fichamentos e entrega |
| 3 | 4 | 27 | Abertura, desafio, quatro fichamentos, entrega e avaliação |
| 4 | 5 | 28 | Abertura, desafio, cinco fichamentos e entrega |
| 5 | 3 | 16 | Abertura, desafio, três fichamentos, engenharia reversa e design |
| Total | 26 | 160 | Aberturas e desafios fora da contagem |

A conferência agrupou as transcrições locais por fase, disciplina e número. Para cada aula, verificou sequência, presença do original e termos do tema no texto. A comparação de conteúdo por hash encontrou 160 transcrições distintas. Os 20 fichamentos das fases 2 a 5 reúnem 125 resumos, um por aula. O inventário de estudo preserva a referência individual. Aqui, os intervalos identificam as aulas usadas em cada síntese. Os números das decisões anteriores são próprios dos respectivos repositórios.

- Fase 1. O acervo consultado não tem uma abertura separada. A série de Arquiteturas de Software traz identificação de outra turma. Foi usada como referência conceitual.
- Fase 3. A abertura menciona Documentação de Arquitetura de Soluções. Só a série da fase 1 aparece no acervo. Foi contada uma vez.
- Fase 4. A abertura anuncia Resiliência em Microsserviços, sem série própria no acervo consultado. A aula 02 de Estrutura de Microsserviços I, os ADRs 036 e 038 e a RFC-004 sustentam as propostas de recuperação. Uma nova série justificaria reabrir as decisões de timeout, retentativa e isolamento.

O inventário descreve os materiais disponíveis localmente. O conteúdo do portal pode ter mudado.

> [Início](../../../README.md) · [Planejamento](README.md)
