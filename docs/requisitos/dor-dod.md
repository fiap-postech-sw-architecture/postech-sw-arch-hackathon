# Definition of Ready e Definition of Done do FIAPX Frames

[Requisitos](README.md) · [PRD](prd.md) · [Refinamento técnico](refinamento-tecnico.md) · [Carteira de trabalho](../planejamento/fase5/plano.md#carteira-de-trabalho) · [Qualidade](../qualidade/estrategia-testes.md)

**Situação atual.** O protótipo e o corte funcional foram aprovados. O [plano detalhado](../planejamento/fase5/aprovacao.md) aguarda revisão. As listas abaixo são modelos para os cartões e para as revisões de entrega. Nenhuma história de aplicação foi declarada concluída a partir da simulação.

## 1. Definition of Ready (DoR)

A dupla responsável e a pessoa que revisará o resultado verificam estas condições no cartão antes de iniciar o trabalho.

- [ ] Identificar a [jornada](levantamento-de-requisitos.md), a história, o caso de uso, as regras e os cenários afetados. Distinguir a obrigação da FIAP, a escolha de produto e a hipótese.
- [ ] Delimitar o que entra nesta fase e o que ficará para outra. Registrar a decisão de produto necessária para a parte em questão.
- [ ] Descrever pelo menos um exemplo válido e uma exceção reproduzível, com o estado inicial, a ação, o resultado esperado e o efeito proibido.
- [ ] Disponibilizar dados sintéticos e uma referência independente para conferir o resultado. Prever segunda conta, relógio controlado ou interrupção reproduzível quando o caso exigir.
- [ ] Conferir os contextos envolvidos, a versão dos contratos, as dependências dos cartões e os riscos de isolamento, capacidade e descarte.
- [ ] Nomear responsável, substituto e revisor. A dupla confirma a estimativa, divide o cartão se necessário e identifica a evidência que levará à demonstração.

Se faltar uma decisão que altere o resultado esperado, manter o cartão em “A esclarecer”. Uma dúvida técnica pode virar um experimento com pergunta, prazo e critério explícitos. Registrar a conclusão e rever a prontidão da história.

## 2. Definition of Done (DoD)

Aplicar à parte da história comprometida para a fase. Uma prova de F1 pode encerrar um cartão do MVP enquanto a história completa segue aberta para F2.

- [ ] O resultado, o caminho de falha e os efeitos proibidos têm testes e foram verificados no contrato e na interface aplicáveis. Os demais casos da mesma jornada continuam passando.
- [ ] O desenho de domínio, o glossário, os contratos e as instruções de operação acompanham o comportamento entregue. A mudança pode ser rastreada até o cartão, o PR e a decisão que a motivou.
- [ ] Executar as verificações pertinentes da [estratégia de testes](../qualidade/estrategia-testes.md#critérios-de-aprovação-da-entrega). Aplicar a meta interna de 95% de linhas em cada serviço e no frontend separadamente. O enunciado não especifica percentual.
- [ ] Verificar os controles de segurança e privacidade, a atualização de dependências afetadas e o procedimento de recuperação ou reversão. Retirar segredos e dados de usuários dos artefatos públicos.
- [ ] Revisor diferente do autor reproduz os casos, resolve as pendências da revisão e confere as guardas do PR. Mudança na `main` só por PR com autorização para merge.
- [ ] Reexecutar os ensaios aplicáveis na revisão entregue. Registrar SHA, ambiente, entrada, procedimento, resultado esperado, resultado observado e link de evidência. Um teste ausente, instável ou inconclusivo não comprova o cartão.

O aceite de um pedido corresponde ao registro do compromisso com o titular. A aprovação de uma história significa que a equipe demonstrou o comportamento previsto. Um protocolo emitido durante a demonstração não encerra a história por si só.

## 3. Conferência por história

Cada linha acrescenta uma condição de entrada e uma prova específica aos critérios gerais. Consultar o [PRD](prd.md) pelos exemplos e a [matriz](matriz-rastreabilidade.md) pelos requisitos. Os casos de aceite indicados aqui destacam uma fronteira de risco por história.

| História e fase | DoR específico | DoD específico |
|---|---|---|
| [US-001](prd.md#us-001) · F1 | Duas contas de teste, sessão revogável e resposta atrasada reproduzível. | CA-01, CA-08 e CA-20. A conta B não recupera tela, nome ou resultado de A após a saída. |
| [US-002](prd.md#us-002) · F1 e F2 | Clipe curto numerado e arquivo falso. Para F2, separar os sete pares de RN-001 e entradas nos limites. | CA-03 e CA-04. Validar conteúdo e dimensões, distinguir autorização para análise de aceite e recusar um byte de excesso. |
| [US-003](prd.md#us-003) · F2 | Quadros com marcas conhecidas, trecho de fronteira, estimativa incerta e previsão acima de 4 GB. | CA-05, CA-18 e CA-19. Conferir início, centro, frações, máximo do trecho, pulos e confirmação invalidada por mudança. |
| [US-004](prd.md#us-004) · F2 | Valores ilustrativos e rascunho válido, incerto e acima do limite. | CA-21. Voltar por teclado e pelo navegador, preservando seleção e plano, sem cobrança nem envio. |
| [US-005](prd.md#us-005) · F1 e F2 | Referência, ponto de aceite e entradas equivalentes ou conflitantes definidos. | CA-10 e CA-11. Uma intenção aceita gera um protocolo. As 20 intenções válidas do pico geram 20 protocolos. |
| [US-006](prd.md#us-006) · F1 e F2 | Controlar o instante da queda antes e depois do aceite e os três prazos do envio. | CA-11, CA-16 e CA-20. Recuperar resposta em F1. Em F2, continuar a parte faltante, descartar uma escolha pendente e impedir aceite tardio. |
| [US-007](prd.md#us-007) · F1 e F2 | Clipes homônimos com marcas distinguíveis, falha injetável e verificador de ZIP independente. | CA-06, CA-09, CA-13 e CA-17. Conferir sobreposição, execução válida e conteúdo de cada PNG. Reprovar saída parcial ou trocada. |
| [US-008](prd.md#us-008) · F1 e F2 | Pedidos em estados diferentes e consultas fora de ordem. Para F2, incluir análise aguardando configuração. | CA-07 e CA-20. Lista persiste após reinício, totais por conta e detalhes por protocolo. O envio sem aceite não conta como pedido. |
| [US-009](prd.md#us-009) · F1 e F2 | ZIP fechado, duas contas e controle do instante de conclusão. | CA-08 e CA-15. Baixar de novo dentro da vigência. Negar acesso alheio e nova abertura no instante do vencimento. |
| [US-010](prd.md#us-010) · F1 e F2 | Falha definitiva distinta de interrupção recuperável, caixa de teste e arquivo substituto mais curto. | CA-12 e CA-14. Um aviso lógico por falha. Em F2, exigir que o trecho seja corrigido antes de outro aceite. |
| [US-011](prd.md#us-011) · F1 e F2 | Originais aguardando retomada, resíduos, resultados e histórico com idades distintas. | CA-15 e CA-16. Verificar separadamente bloqueio lógico e remoção física. Proteger o processamento em andamento. |
| [US-012](prd.md#us-012) · F3 opcional | Comprovar F2, estimar custo, definir permissão separada antes do envio e reserva por intenção. | Testar segundo aceite às 23 h 59 min e resposta perdida. Recuperar o protocolo após vencer, sem autorizar novo uso. Repetir CA-10. |
| [US-013](prd.md#us-013) · F4 opcional | Comparar as duas sequências da [entrevista E3](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e3) e definir a consulta paginada por titular. | Terceira linha aponta ao PNG certo. Testar mudança de página, ausência de mapa, conta alheia e expurgo do histórico sem alterar o ZIP. |
| [US-014](prd.md#us-014) · F5 opcional | Gestão segura de F3, custos e regras de encerramento de conta, reserva e recuperação aprovados. | Disputar a última reserva, liberar cota uma única vez, retirar o acesso e comprovar descarte após o último uso protegido. Restaurar sem reativar exclusões. |

## 4. Conferência por entregável

O [enunciado](fase5/desafio-tech-fase-5.md#entregáveis) orienta a entrega. Os modelos de descoberta e os relatórios de teste ajudam a sustentar as escolhas da equipe. Evitar apresentar um artefato interno como exigência adicional da FIAP.

| Entregável | Antes de começar | Evidência de conclusão |
|---|---|---|
| Descoberta e levantamento | Separar texto da FIAP, comportamento do original, decisões e hipóteses fictícias. | Conferir as seis jornadas, os seis pares Egon e SVG, as perguntas de contestação, os casos de uso e a ligação das histórias às decisões. Identificar a pesquisa ainda necessária. |
| Arquitetura | Definir limites do problema e alternativas. Mapear titularidade do dado e o momento do aceite. | Conferir [contextos](../arquitetura/mapa-contextos.md), [Event Storming](../arquitetura/event-storming/README.md), modelo, diagramas e decisões com o contrato implementado. Explicar recuperação e descarte. |
| Aplicação e repositório | Revisar o plano, os critérios da fase e o ambiente reproduzível. | Rodar o fluxo com arquivo real sintético, ZIP validado e aviso de falha. Identificar repositório, PR e revisão da demonstração. Abrir o link com o acesso da banca. |
| Script de criação do banco e recursos | Listar dependências, permissões e ambiente vazio de teste. | Criar do zero, interromper uma inicialização, concluir e reaplicar sem perder dados ou duplicar recursos. Repetir a jornada com outra pessoa. |
| Testes e CI/CD | Fixar entradas, ambiente, artefatos, critérios de aprovação e saída segura em caso de falha. | Mostrar promoção bloqueada por falha e outra bem-sucedida. Vincular a execução, a revisão e os artefatos efetivamente implantados. |
| Capacidade e segurança | Definir carga, orçamentos de recursos, limites de operação e duas contas de ensaio. | Reconciliar cada protocolo, documentar limites medidos, verificar isolamento, limpeza, restauração e resultados das verificações de segurança. |
| Vídeo e documentação final | Ter versão reproduzível, evidências sanitizadas e [roteiro da banca](../planejamento/fase5/entrega.md#roteiro-da-banca). | Cronometrar até 10 minutos. Mostrar documentação, arquitetura e aplicação em funcionamento na mesma revisão. Verificar links e excluir dados sensíveis, materiais didáticos e pacotes originais. |

## 5. Decisão por fase

- **F1.** Encerrar o MVP com os cinco requisitos funcionais essenciais, execução em paralelo, recuperação, aviso, descarte, testes e CI/CD no perfil curto. A primeira prova do ZIP cobre só parte desse compromisso.
- **F2.** Repetir F1 e demonstrar os 21 cenários, os cinco requisitos técnicos e o perfil longo. Guardar o SHA da versão pronta para entrega, com as evidências e o vídeo correspondentes.
- **F3 a F5.** Aplicar as [condições de entrada dos opcionais](../planejamento/fase5/roadmap.md#como-escolher-os-opcionais). Reservar tempo para repetir a regressão e atualizar a apresentação. Se faltar tempo ou surgir regressão, preservar direitos já concedidos e usar a última revisão comprovada.

Ao registrar o resultado, usar “pendente”, “aprovado”, “reprovado” ou “inconclusivo”. Descrever a lacuna e o próximo ensaio quando a prova ficar incompleta.
