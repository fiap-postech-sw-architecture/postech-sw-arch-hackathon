# Operação do FIAPX Frames

[Arquitetura](../arquitetura/README.md) · [Fluxo e recuperação](../arquitetura/rfc/fase5/rfc-005-frames.md) · [Mídia](../planejamento/fase5/midia.md) · [Cenários de aceite](../requisitos/fase5/cenarios-de-aceite.md)

Proposta de operação para RF-004, RF-006 a RF-014, RNF-001, RNF-002 e RNF-004. A meta é demonstrar que, diante de um pico ou da queda de um extrator, cada protocolo aceito chega a um único desfecho, com o conteúdo e o titular corretos. Os valores de capacidade e serviço abaixo são hipóteses de ensaio. A aplicação e a infraestrutura ainda precisam produzir evidências.

## Capacidade por etapa

No laboratório, usar Compose e o perfil local de objetos compatível com S3. Homologar o SeaweedFS com leituras por versão imutável, multipart, interrupção e remoção antes de adotá-lo. Em CI, usar kind para testes de contratos, sondas, isolamento e falha de processo. A perda do host e as garantias entre zonas exigem um ensaio separado.

### Quanto trabalho cabe

Medir inspeção e extração em grupos separados. No primeiro ensaio, reservar uma execução por pod, com CPU e memória limitadas. Cada amostra registra tempo ocupado, CPU consumida, pico de memória, bytes de rede, disco e etapa. Agrupar por codec, faixa de resolução, duração e quantidade de PNGs. Recalibrar após trocar a imagem de mídia ou o tipo de máquina. Não estimar custo apenas pelo tamanho de entrada. Uma fonte curta com saída densa pode custar mais que uma longa.

| Pergunta | Estimativa para confrontar com a medição |
|---|---|
| Quantos pods no regime estável? | Para classe `i`, medir chegadas `λᵢ` por segundo e tempo médio de serviço `Sᵢ` em segundos de ocupação por solicitação, incluindo retrabalho. Com meta inicial de ocupação de 70%, usar `ceil(Σ(λᵢ × Sᵢ) / 0,70)`. Computar separadamente para análise e extração. |
| Quanto demora para esvaziar? | Para estoque de `W` segundos de trabalho e `c` vagas efetivas, a aproximação fluida é `W / (c − Σ(λᵢ × Sᵢ))` segundos. Denominador não positivo implica fila instável. Verificar também o maior trabalho indivisível e as cotas por conta. |
| O cluster sustenta o número? | Calcular os limites inteiros de CPU, memória, disco efêmero e conexões por pod com a folga do controle já descontada. Usar o menor deles e confirmar agendamento por nó. Medir rede e IOPS saturadas antes de elevar o teto. |
| Quanto custa um mês? | Somar horas por tipo de nó × tarifa, GB-mês de objetos × tarifa, operações por classe × custo unitário, saída faturável em GB × tarifa e custos de banco, broker, entrada, telemetria e backup. Registrar região, moeda, data, unidades e impostos da cotação. Dividir o total por ZIPs íntegros para obter custo médio com falhas incluídas. |

Exemplo aritmético. Se 2 pedidos/min ocuparem um extrator por 42 s em média, a carga será de 1,4 vagas. Com 2 vagas, 120 s de trabalho acumulado levariam cerca de 200 s para desaparecer. Com 3 vagas, seriam 75 s, desde que três pedidos possam avançar ao mesmo tempo. Uma única conta com duas vagas ocupadas não ganha capacidade com o terceiro pod.

Para dimensionar armazenamento, somar `bytes × horas de permanência` de originais, cópias temporárias, saídas, índices, versões e partes não removidas e dividir pelas horas do mês. Converter para a unidade do fornecedor. Como exemplo, com 100 pedidos/dia, cada original de 2 GB mantido por 3 h e cada ZIP de 1 GB por 24 h, a ocupação média seria `100 × (2 × 3 + 1 × 24) / 24 = 125 GB` antes de versões e resíduos. Com 1,5 download completo por ZIP, seriam 150 GB/dia de tráfego ao titular. Medir à parte as leituras de inspeção, extração, verificação e tráfego entre zonas. Uploads e downloads do titular atravessam a borda autenticada. A Extração acessa os objetos diretamente na rede privada.

Dimensionar à parte as cópias de [P-02](../requisitos/fase5/refinamento.md#p-02). Com 100 originais adicionais de 2 GB por dia aguardando confirmação até expirar, 24 h de espera ocupam em média 200 GB, ante 4,17 GB em 30 min. O cálculo isola apenas a espera. Medir abandonos, tempo real até a confirmação e atraso de limpeza antes de ajustar o orçamento.

No laboratório, reservar os bytes declarados na abertura do envio em uma só transação com os controles de capacidade global e por conta. Conferir o volume recebido, reservar margem para saídas e temporários e liberar espaço ocupado só após confirmar a remoção. Se faltar espaço, recusar novas aberturas com 429 e proteger os pedidos aceitos. Ensaiar duas aberturas concorrentes disputando a última reserva. Dimensionar o perfil de CA-10 para admitir os 20 envios. As duas vagas por conta limitam extrações simultâneas. As cotas comerciais pertencem ao [roadmap](../planejamento/fase5/roadmap.md).

### Escala e drenagem

Pedidos mede a carga no PostgreSQL. Uma mensagem confirmada no início do processamento deixa a fila do RabbitMQ sem liberar a vaga. Um comando aguardando publicação na outbox pode não ter chegado ao broker. Consultar somente a fila omite ambos.

1. Em cada grupo, somar em `W` os segundos restantes de execuções ativas e o custo dos trabalhos que já podem iniciar, incluindo reservas ainda sem consumidor. Deduplicar por trabalho e geração. Estimar pelo tempo observado de cada etapa e pelo avanço efetivo, com piso positivo para etapa incompleta. Medir à parte o atraso dos pedidos bloqueados pela cota individual.
2. Sejam `A` as execuções ativas e `L` os trabalhos adicionais realmente iniciáveis em paralelo. Contar no máximo duas vagas por conta na extração, descontando as ocupadas. Para horizonte inicial `H = 120 s`, exportar `min((A+L) × H, max(A × H, W))` como série única por grupo em `fiapx_carga_hpa_seconds`. A métrica protege o trabalho ativo e evita requisitar dezenas de pods para um único filme. Exemplo com `A=2`, `L=4` e `W=360` pede 3 pods. Com `A=1`, `L=0` e `W=7200`, pede 1 antes do piso.
3. Expor a série agregada pelo adaptador de métricas do Kubernetes com escopo de ambiente, namespace e grupo. No HPA `autoscaling/v2`, usar [métrica externa com `AverageValue`](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/) de 120 por pod. O alvo bruto é o teto da série dividida por 120. Começar a produção com pelo menos duas réplicas por grupo e máximo calculado pelo orçamento. Medir tempo até pod pronto e fila antes e depois. Não devolver zero se a coleta falhar.
4. Na API, começar por CPU a 65% do pedido de recurso e acompanhar o p95 de status. Experimentar uma segunda métrica de latência do processamento local por pod quando houver amostra suficiente. Excluir transferências e separar tempo gasto no banco ou em dependências. O [HPA usa a maior recomendação](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/). Se a leitura do banco for o limite, mais réplicas podem piorar o serviço. Restringir a soma dos pools de conexões e reservar capacidade de consulta.
5. Para trabalhos longos, começar com `behavior.scaleDown.selectPolicy: Disabled`. A redução planejada usa um grupo substituto menor já pronto. Encerrar novas concessões no antigo, cancelar o consumo, aguardar zero trabalhos ativos e reservas conciliadas e só então remover o HPA e o grupo antigo. Orçar a sobreposição. O mesmo processo vale para trocar a imagem. A sonda de prontidão retira tráfego HTTP, mas é preciso cancelar também o consumidor AMQP. [Ciclo de vida do pod](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) e [orçamentos de interrupção](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) ajudam na manutenção. A queda inesperada continua exigindo recuperação pela geração vigente.

## Indicadores e objetivos de serviço

A fase 4 separou painéis de negócio e plataforma na ADR-043 de `postech-sw-arch-p4-platform`. O diagnóstico aqui começa pelo pedido do titular e acompanha as etapas em vez de presumir sucesso a partir de CPU baixa.

O [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/) recebe OTLP da borda e dos serviços. Exportar métricas para Prometheus e provisionar Grafana. Ativar Loki e Jaeger no perfil de diagnóstico. Gravar contexto de rastreamento filtrado na outbox e propagar `traceparent` pelos cabeçalhos HTTP e AMQP internos. Associar consumo e novas execuções ao contexto de publicação por [vínculos entre spans](https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/). Evitar um span por quadro. No ensaio sintético, capturar todas as etapas e registrar a cadeia de uma retomada. Em produção, limitar amostragem e retenção e acompanhar descartes do coletor.

Usar nos traces a rota parametrizada, nome do serviço, etapa, geração, categoria do erro e duração. Logs estruturados usam `trace_id` e `span_id` para a busca interna com acesso restrito. Impedir que nome de arquivo, e-mail, mídia, URL de objeto, token, endereço IP, parâmetros de consulta ou diagnóstico bruto cheguem aos exportadores. Manter etiquetas de métricas em conjuntos fechados, sem identificadores de usuário, pedido, execução ou rastreamento. [Práticas de nomenclatura do Prometheus](https://prometheus.io/docs/practices/naming/).

| Indicador | Objetivo proposto | Fonte e interpretação |
|---|---|---|
| Aceites e desfechos | Zero perdas, duplicações, publicação parcial ou vazamento entre contas | Conciliar por ID antes do descarte. A cada instante, os aceitos do grupo observado são a união disjunta de recebidos, em processamento, concluídos e falhos. Conferir também titular, objeto e marcas. |
| Disponibilidade do controle | 99,5% em 28 dias | Na borda, dividir operações válidas sem erro técnico por todas as elegíveis. Incluir 5xx, timeout e recusa por saturação. Excluir corpo de arquivo, requisições inválidas e violações de cota do cliente. Com 10.000 operações o orçamento é de 50 erros. |
| Consulta de status | p95 até 500 ms em janelas de 5 min com ao menos 100 consultas | Histograma do pedido HTTP na borda com limite de balde em 0,5 s. Medir também falhas. Com poucos casos, relatar amostras e sondas sintéticas separadas. Sem tráfego, sem conclusão. |
| Avisos de falha | Pelo menos 99% confirmados pelo canal em até 5 min da falha | Usar falhas com instante de desfecho em `[agora − 24 h − 5 min, agora − 5 min)`. Assim cada falha teve cinco minutos de observação. Incluir no denominador as pendentes e as ausentes. Usar a primeira confirmação e contar cada pedido uma vez. |
| Limpeza | Zero acessos novos após 24 h de conclusão e zero arquivos mantidos além do prazo de remoção | Verificar a autorização com relógio controlado e confrontar o inventário de versões e partes com o registro do coletor. O histórico vence sete dias após o desfecho. |

Cada linha define uma métrica de serviço (SLI) e seu objetivo (SLO) para ensaio. Medir a disponibilidade em uma série agregada com retenção suficiente para os 28 dias. Para sondar a ausência de telemetria, publicar a hora de cada coleta bem-sucedida e verificar, por serviço esperado, `time() - max(fiapx_coleta_timestamp_seconds{servico="pedidos"}) > 120` ou `absent_over_time(fiapx_coleta_timestamp_seconds{servico="pedidos"}[2m])`. Uma sonda fora do cluster precisa detectar também a queda da própria borda. Se a telemetria faltar, classificar o intervalo como incerto e investigar antes de declarar o objetivo atingido. Ao esgotar o orçamento, priorizar correção e suspender mudanças que aumentem o risco. Perda de pedido e acesso indevido requerem ação imediata mesmo com orçamento disponível.

## Painéis propostos

Os três arquivos seguem o [modelo JSON clássico do Grafana](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/view-dashboard-json-model/). Cada painel inclui a consulta PromQL, a unidade e o que verificar. Os modelos usam a fonte `fiapx-prometheus`, exclusiva do ambiente. As séries representam contratos a instrumentar. A existência do arquivo não demonstra que o painel foi alimentado.

| Arquivo e painel | Pergunta | Leitura |
|---|---|---|
| [Pedidos](fiapx-negocio-pedidos.json) · 1 | Quantos pedidos chegaram? | Protocolos distintos nas últimas 24 h pelo instante do aceite. |
| Pedidos · 2 | Quantos terminaram? | Desfechos nas últimas 24 h, inclusive de pedidos aceitos antes da janela. Não dividir pelo painel 1 para calcular sucesso. |
| Pedidos · 3 | Onde estão os ativos? | Estado atual. Se “Recebido” crescer, consultar espera elegível e cota por conta. |
| Pedidos · 4 | O que impediu o aceite? | Envios recusados por categoria. Contar uma vez por transferência encerrada. Separar arquivo inválido de saturação. |
| [Resultados](fiapx-negocio-resultados.json) · 1 | Quantas imagens foram entregues no produto? | PNGs publicados em 24 h. A métrica não comprova que o titular baixou o arquivo. |
| Resultados · 2 | Quanto espaço custam os resultados? | Bytes publicados em 24 h. Comparar com ocupação e transferência medidas no armazenamento. |
| Resultados · 3 | O que gerou falhas? | Desfechos falhos por categoria. Excesso recorrente de ZIP pede revisão da previsão. |
| Resultados · 4 | O aviso chega ao canal a tempo? | Fração da coorte madura de 24 h. Exibir “Sem dados” com denominador zero. |
| [Operação](fiapx-operacao.json) · 1 | A borda sustenta as consultas e os comandos? | Proporção de erros em 5 min. Comparar com a janela de 28 dias. |
| Operação · 2 | O usuário espera para consultar o estado? | p95 de status, com amostra mínima. Decompor no trace em borda, autenticação, aplicação e banco. |
| Operação · 3 | Quanto serviço ainda falta? | Segundos por grupo e fase, com pendentes elegíveis e ativos separados. Comparar a previsão com o tempo efetivo. |
| Operação · 4 | Há trabalho elegível esquecido? | Maior espera por grupo. Medir separadamente a espera total para descobrir inanição por conta. |
| Operação · 5 | O publicador parou? | Idade máxima desde que o registro da outbox ficou pronto. |
| Operação · 6 | Uma tentativa está travada? | Maior silêncio útil persistido por Pedidos. A ausência de PNGs com leitura em avanço não gera silêncio. |
| Operação · 7 | Há mensagem incompatível? | Volume por fila de quarentena. Relacionar com mudança de versão. |
| Operação · 8 | O descarte passou do prazo? | Maior atraso da remoção por tipo de objeto. Conferir versões exclusivas e envios abandonados. |

Pedidos calcula os indicadores de negócio em leitura agregada, com um único exportador ativo por ambiente, a cada minuto. Para avisos, usa a projeção de confirmação em Pedidos e confere a defasagem com Avisos. Se faltar a projeção por falha do canal de retorno, manter a falha no denominador e sinalizar a incerteza. Usar registros agregados de recusa para que o descarte de um envio não apague a contagem. Para as filas, consultar o estado persistido a cada 15 s em lote, sem bloquear o fluxo de aceite. Ao falhar, omitir a série de valor e publicar a idade da última coleta válida. Inicializar rótulos previstos com zero somente após consulta bem-sucedida.

As consultas de contadores na borda aplicam `rate` antes de somar réplicas. Os indicadores de estoque e janelas de negócio usam gauges, sem somar leituras duplicadas. [O Prometheus interpola percentis e extrapola aumentos de contadores](https://prometheus.io/docs/prometheus/latest/querying/functions/). O ensaio de 20 envios usa registros exatos dos pedidos.

Na CI, verificar o JSON, provisionar os três modelos na versão fixada de Grafana e consultar a API de Prometheus com cada expressão, tanto com carga quanto sem dados. Reproduzir também reinício de contador, relógio de expiração, ausência de uma série e indisponibilidade do exportador. Comparar com a coorte sintética do banco. Testar regras e janelas com [`promtool test rules`](https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/). Registrar gráfico antes, durante e após a falha, com horário UTC e versão. No material público, usar somente dados sintéticos.

## Alertas e resposta

Limiar inicial para calibrar em ensaio. Configurar [duração mínima da condição](https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/) e notificação por serviço e gravidade. Deduplicar a mesma causa. Severidade 1 exige plantonista imediato. Severidade 2 exige investigação no turno. Registrar início, impacto, comandos auditados, mitigação e prova da recuperação.

| Alerta | Condição | Ação e critério de encerramento |
|---|---|---|
| 1 · Perda ou acesso cruzado | Uma divergência de titular, objeto publicado inválido ou protocolo aceito ausente | Suspender downloads afetados e publicação, preservar evidências mínimas, acionar segurança e reconciliar o conjunto de IDs. Retomar após CA-06 e CA-08/09 na revisão corrigida e conferência de todos os afetados. |
| 1 · Controle indisponível | Três sondas externas consecutivas sem sucesso em intervalos de 30 s, ou mais de 2% de erros por 5 min com ao menos 100 operações | Verificar Kong, Keycloak, API, pools, réplica síncrona e objetos. Se coincidir com implantação, retornar à imagem compatível. Consultar as referências incertas antes de repetir. Encerrar com sondas verdes e leituras consistentes. |
| 2 · Status lento | Painel Operação 2 acima de 0,5 s por 10 min | Comparar com CPU, espera de conexão, índices e bytes da borda. Separar réplicas de transferência se disputarem o controle. Repetir a mesma carga e observar duas janelas dentro da meta. |
| 2 · Fila, publicação ou inspeção | Espera elegível acima de 120 s por 5 min ou outbox acima de 60 s por 2 min | Verificar consumidores prontos, justiça por conta e limite de execução. Se a outbox crescer, conferir disco, memória, quorum, rota e confirmações do broker. Restabelecer publicação com o mesmo ID. Exigir queda da espera e nenhum aceite órfão. |
| 2 · Extrator ou reconciliador parado | Silêncio útil de pelo menos 60 s persistindo mais de dois ciclos de coleta de métricas de 15 s | Inspecionar a contagem durável e a sonda de disponibilidade. Recuperar o reconciliador. Conferir que só uma geração pode publicar e que a espera coletiva não consumiu tentativas. Validar CA-13. |
| 2 · Mensagem em quarentena | Uma mensagem por mais de 1 min | Executar a reentrega controlada abaixo. Elevar à severidade 1 se houver risco de perda de aceite ou falha sistêmica. |
| 2 · Aviso sem confirmação | Qualquer falha com aviso pendente ou ausente há mais de 5 min | Verificar outbox, inbox, resposta SMTP e atraso do retorno. Conciliar confirmação incerta antes de enviar de novo. Encerrar com a projeção consistente, teste CA-14 e ausência de envio vencido. |
| 1 · Expurgo ou mídia | Remoção atrasada, nova leitura após o vencimento ou erro de integridade de versão em uso | Bloquear acesso indevido. Conferir relógio, posse e versão. Reprocessar a limpeza só de partes e objetos sem vínculo ativo. Para original em uso, suspender o descarte desse objeto e testar recuperação. Encerrar com inventário reconciliado e CA-15/16. |
| 2 · Telemetria ausente | Sem leitura válida por mais de 2 min ou série de saúde ausente | Comparar sondas externas e estado durável, recuperar o coletor sem interromper os pedidos. Não reduzir réplicas por falta de dados. Conferir dois ciclos completos dos painéis. |

### Reentrega controlada

1. Isolar uma mensagem da quarentena e registrar tipo, versão, ID técnico e motivo. Comparar com a outbox e a concessão atual. Evitar [ciclos automáticos entre filas](https://www.rabbitmq.com/docs/dlx).
2. Corrigir o contrato ou o consumidor e validar uma mensagem sintética antes da retomada. Seguir as [regras de recuperação](../api/mensageria.md#publicar-e-recuperar) e a varredura de 10 s proposta para o reconciliador. Para inspeção ou extração, encerrar a ocorrência sem reentrega de um comando já concluído ou substituído. Para `PedidoFalhou`, confirmar que a falha segue registrada, o histórico está vigente e a obrigação de aviso não foi satisfeita. O término do pedido é o que dá origem ao aviso.
3. Para mensagem atual ainda devida, republicar pela origem com o mesmo identificador e confirmação do broker. Se a reserva de extração venceu, deixar o agendador emitir outra geração e descartar o comando antigo. Aviso com aceite SMTP incerto exige consulta ao provedor quando disponível. Uma nova entrega física é possível.
4. Liberar primeiro um caso. Conferir inbox, concessão, titular, estado, ZIP ou aviso antes de ampliar o lote. Só remover a ocorrência de quarentena após comprovar o encaminhamento ou justificar o descarte. Interromper a rodada se crescerem duplicatas ou erros. A operação não zera as três tentativas nem renova a retenção.

## Continuidade e recuperação

O objetivo de ponto de recuperação (RPO) limita a janela tolerada de perda de dados. O tempo de recuperação (RTO) mede da interrupção à disponibilidade verificada. As metas a seguir separam o aceite em operação normal de uma recuperação excepcional.

| Cenário | Meta a testar | Premissas |
|---|---|---|
| Um nó fora em produção | RPO zero para protocolos aceitos e respectivos originais ainda necessários. RTO de controle até 15 min. | PostgreSQL com confirmação síncrona durável em outra zona, objetos redundantes, isolamento do antigo primário e capacidade de promover uma cópia atualizada. |
| Falha lógica com objetos disponíveis | Recuperar registros até 5 min antes do evento. Restaurar o controle em até 1 h. | Backup de base, sequência de WAL íntegra e registro de expurgos recuperável. Medir o intervalo desde o último ponto restaurável e o tempo real de restauração. |
| Perda de região | Risco residual sem RPO ou RTO garantidos para a aplicação. | O recorte inicial não mantém outra região operacional. [Replicação de objetos entre regiões](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html) é assíncrona. Uma evolução exige compatibilizar atraso do banco, das mídias, das chaves e dos expurgos. |

Para tolerar a perda de um nó, propor primário e dois candidatos a réplica em zonas independentes, `synchronous_commit=on` e `synchronous_standby_names` com quórum de pelo menos uma confirmação remota por commit. Verificar a posição durável do WAL, bloquear o antigo primário e promover somente a réplica com todos os commits confirmados. Sem cópia segura, interromper novos aceites e tratar respostas ambíguas por referência. Repetir para os dados críticos de identidade e avisos. [Replicação síncrona no PostgreSQL](https://www.postgresql.org/docs/current/warm-standby.html).

Usar [filas de quorum com três membros](https://www.rabbitmq.com/docs/quorum-queues) e distribuição por zona. O publicador exige confirmação e trata mensagens sem rota. Pedidos reconcilia trabalho pendente mesmo se a fila precisar ser reconstruída. Uma classe como [S3 Standard](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html) distribui dados dentro da região. Confirmar a versão recuperável do original antes do aceite. Um backup de metadados sem o objeto não reconstitui o vídeo.

### Roteiro de restauração

1. Automatizar backup de base diário e [arquivamento contínuo de WAL](https://www.postgresql.org/docs/current/continuous-archiving.html) em destino cifrado com acesso separado. Medir a idade do último ponto recuperável em cada base, inclusive com tráfego baixo. Alertar antes dos 5 min, por exemplo aos 3 min. Incluir configurações, migrações e meio de recuperar as chaves sob autorização. Definir validade de backups e exclusão segura com o responsável pela privacidade. Não levar vídeos a cópias de longo prazo por conveniência.
2. No incidente, demarcar a última escrita considerada segura e a hora da detecção. Conter novas gravações, concessões, downloads, expurgos e envio de e-mail. Isolar a restauração da produção e desativar saídas externas. Se for perda de um nó com cópia síncrona íntegra, priorizar a promoção controlada em vez de voltar no tempo.
3. Restaurar as bases, reaplicar WAL até o ponto escolhido e validar esquema e chaves. Recuperar o registro de exclusões posterior ao ponto restaurado a partir de uma trilha protegida separada. Bloquear reexposição quando a trilha estiver incompleta. Reaplicar descartes com o relógio atual, sem renovar validade ou reviver avisos expirados.
4. Conciliar protocolos, versões e integridade de originais em uso e de ZIPs vigentes. Impedir publicação por executores anteriores ao incidente. Cruzar pendências de Pedidos, inbox de Avisos e confirmações do canal. Recriar apenas tarefas ainda devidas. Se faltar objeto ou confirmação essencial, manter o caso indisponível, dimensionar o impacto e escalar. Não registrar sucesso fictício ou exigir novo envio para disfarçar perda.
5. Reabrir primeiro para contas sintéticas. Validar histórico, proibição de acesso cruzado, expiração, repetição por referência, retomada e unicidade dos avisos. Liberar tráfego gradualmente, reativar coleta e expurgos e só então o canal externo conciliado. Medir RPO e RTO observados. Repetir em ambiente isolado antes da apresentação e após mudança na estratégia de persistência.

## Provas para a banca

| Prova | Como produzir evidência repetível |
|---|---|
| [CA-10](../requisitos/fase5/cenarios-de-aceite.md#ca-10--reconciliar-envios-sob-pico) | Registrar 20 intenções. Iniciar quatro MP4 de até 1 MiB por vez, dois por conta, em 0, 2, 4, 6 e 8 s. Exigir 20 aceites e 20 ZIPs válidos. Repetir parando a conversão por 10 s após quatro aceites, sem parar inspeção. Prazo de 5 min a partir do último entre fim da janela e restauração. Terceira rodada com uma falha de conteúdo detectável só na extração exige 19 ZIPs e um aviso lógico. Conferir a partição de IDs, as marcas e a titularidade em cada rodada. |
| [CA-13](../requisitos/fase5/cenarios-de-aceite.md#ca-13--recuperar-trabalho-interrompido) | Interromper durante a extração e após fechar o ZIP privado. Medir 59 e 60 s úteis sem avanço. Rejeitar proposta e falha da geração anterior antes e depois do novo desfecho. Separar nova leitura sem PNG, queda coletiva e três tentativas transitórias esgotadas com reinício. |
| [CA-17](../requisitos/fase5/cenarios-de-aceite.md#ca-17--demonstrar-capacidade-de-escala) | Fixar capacidade em 2 e 4 extratores com pelo menos duas contas, sem HPA no ensaio comparativo. Confirmar sobreposição real nas duas configurações. Repetir três vezes cada perfil com lote pré-carregado, referências novas e mesma ordem. Medir `60 × ZIPs íntegros / segundos` da primeira extração à última publicação. A mediana deve crescer com isolamento e correção preservados. Em rodada distinta, habilitar HPA e registrar carga, recomendação, pods prontos, espera e drenagem. |
| [Entrega 5](../requisitos/fase5/design-funcional.md#entregas-testáveis) | Executar dois vídeos marcados de 2 h a `1/3` com sobreposição demonstrável e saídas dentro da cota. Verificar as 2.400 imagens de cada um, o custo, o pico de espaço e a expiração. Publicar os limites medidos e as condições que ainda não foram comprovadas. |

Seguir a [estratégia de testes](../qualidade/estrategia-testes.md). Para cada ensaio, guardar SHA da aplicação e dos manifestos, perfil das máquinas, recursos, configuração, dados de entrada sintéticos, relógios UTC, série bruta de medições, resultado esperado, observado, responsável e link do PR. Interrupções induzidas ocorrem em ambiente de teste isolado. Na demonstração de até dez minutos, mostrar uma passagem do painel de negócio para a execução atrasada e o ZIP correto após a retomada. Vincular os ensaios longos ao relatório.
