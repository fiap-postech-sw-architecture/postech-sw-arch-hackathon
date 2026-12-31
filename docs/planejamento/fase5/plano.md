# Plano de execução por entregas verificáveis

[Planejamento](README.md) · [Histórias](descoberta.md) · [Casos de uso](casos-de-uso.md) · [Matriz de testes](../../qualidade/estrategia-testes.md) · [CI/CD e apresentação](entrega.md)

A prioridade é demonstrar cedo uma pessoa entrando, enviando um vídeo sintético curto, saindo e voltando para conferir as três imagens corretas. O risco que pode mudar todo o cronograma é a diferença entre exibir um ZIP ilustrativo e produzir dois ZIPs reais, recuperáveis e privados. Investigar isso na primeira rodada.

## Como trabalhar

Usar descoberta e entrega em paralelo. Manter uma fila de hipóteses e outra de histórias prontas. Refinar com exemplos antes de estimar. Trabalhar em ciclos curtos com um objetivo demonstrável, revisão da demonstração e retrospectiva. Usar um quadro com colunas A esclarecer, Pronto, Fazendo, Em revisão, Em ensaio e Comprovado. Um teste reprovado devolve o cartão ao responsável com a entrada que reproduz o problema.

Para uma equipe de cinco pessoas, começar com dois pares e uma pessoa integrando, revisando e conduzindo as entrevistas. Limitar a dois cartões simultâneos em desenvolvimento e dois em revisão. Rodar papéis a cada corte, sem depender da presença de uma pessoa específica. Com menos participantes, reduzir o trabalho simultâneo. Cada frente precisa de titular e substituto capazes de reproduzir sua demonstração.

| Frente | Responde por | Contraparte de revisão | Exercício de formação |
|---|---|---|---|
| Produto e experiência | Descoberta, acessibilidade, seleção, conta e estados visíveis | Alguém de qualidade | Reproduzir a queda do envio sem auxílio da API |
| Pedidos | Aceite, identidade, persistência, concorrência e política de retenção | Alguém de mídia | Simular corrida entre publicação e retomada |
| Mídia | Inspeção, fidelidade temporal, recursos e integridade do arquivo | Alguém de Pedidos | Sustentar o oráculo com vídeo de taxa variável |
| Plataforma e Avisos | Contratos AMQP, entrega de aviso, cluster, telemetria e recuperação | Alguém de segurança | Reconstituir despacho sem reenviar um e-mail vencido |
| Qualidade e facilitação | Matriz de evidências, automação, risco, revisão das propostas e demonstração | Produto e equipe inteira | Repetir a implantação a partir de máquina limpa |

A equipe escolhe pessoas e disponibilidade no início do ciclo. Produto responde pelo recorte funcional, o responsável técnico pela compatibilidade das interfaces e o revisor pelo aceite da evidência. As funções da tabela são uma distribuição inicial. Não pressupõem entrevistas realizadas ou atribuições individuais aceitas.

## Refinamento e qualidade

- **Entrada, Definition of Ready.** Exigir um episódio e um resultado para o usuário, RF/RN/CA, fora de escopo, exemplo válido e inválido, risco de privacidade, dependência disponível, estimativa da dupla, forma de medir e decisão sobre hipóteses que mudem o aceite. Um cartão que depende de decisão ainda pode virar um experimento isolado, com limite de esforço e pergunta explícita.
- **Execução.** Example Mapping com regra, exemplos e pergunta aberta. Escrever primeiro o teste vermelho, implementar o menor caminho suficiente e refatorar com a suíte verde. Usar BDD para acordos com produto e TDD para cálculo, transições e adaptadores. Testes de domínio não dependem de fila ou relógio real.
- **Saída, Definition of Done.** Revisor diferente do autor reproduz os exemplos pelo contrato e pela interface aplicável. Testes e cobertura passam. Atualizar decisão, documentação, contrato, telemetria e procedimento de reversão no PR. Registrar revisão, ambiente, evidência sanitizada e resultado. Exigir PR sem pendências e autorização para merge. Marcar comprovado após repetir o ensaio na versão entregue.
- **Mudança.** Ao descobrir uma restrição, registrar o contraexemplo e a gravidade. Se afeta o usuário, voltar ao [refinamento funcional](../../requisitos/fase5/refinamento.md). Se muda arquitetura, substituir o ADR com justificativa. Não fechar a história enquanto houver contradição entre regra, protótipo, contrato e teste.

## Carteira de trabalho

Aplicar os [critérios de entrada e saída](../../requisitos/dor-dod.md) a cada [história de produto](../../requisitos/prd.md). Usar o [refinamento técnico](../../requisitos/refinamento-tecnico.md) para preparar os ensaios.

A divisão em grupos mantém as [entregas 0 a 5](../../requisitos/fase5/design-funcional.md#entregas-testáveis). Cada linha é uma unidade de planejamento a subdividir em PRs revisáveis. Os tamanhos P, M e G indicam incerteza relativa. P tem exemplo e contrato definidos, M cruza duas fronteiras e G exige experimento ou divisão antes de começar. Não expressam datas. Os prefixos E0 a E5 identificam as entregas. A prova de um componente permite integrar o cartão seguinte. Somente a verificação da jornada completa encerra o cenário.

**Ordem para execução.** A numeração preserva a origem de cada cartão. O sufixo “a” antecipa a parte necessária ao MVP. O sufixo “b” completa a mesma entrega. Planejar a proteção e a limpeza junto com o primeiro upload em E1.4 e comprová-las em E5.2a.

| Marco | Cartões a concluir | Condição de passagem |
|---|---|---|
| Preparação | E0.1 e E0.2 | Roteiro do protótipo revisado, escolhas registradas e plano detalhado aprovado antes de iniciar a aplicação |
| [F1](roadmap.md#f1) | E1.1 a E1.4, E4.1a, E4.2, E4.3, E4.4a, E5.2a | Perfil curto com os cinco essenciais, prazos, testes e CI/CD. Repetir o pico com aviso |
| [F2](roadmap.md#f2) | E2.1, E2.2, E3.1, E4.1b, E4.4b, E5.1, E5.2b, E5.3 | Regressão de F1, 21 cenários, cinco RNFs e material de banca |
| [Opções](roadmap.md#como-escolher-os-opcionais) | UC-12, UC-13, UC-14, uma decisão por vez | Cada opção tem condição de entrada, prova e recuo. Parar com a última revisão comprovada |

| ID e porte | Trabalho e responsável inicial | Depende de | Prova para aceitar |
|---|---|---|---|
| E0.1 · P | Produto conduz as cinco jornadas e registra divergências | HTML aprovado | Repetir o roteiro do design, teclado e tela estreita, sem envio real |
| E0.2 · M | Produto e mídia conferem P-01 a P-06 aprovadas contra a especificação e os exemplos | E0.1 | Caderno de decisão com alternativa, exemplo e responsável. Sem converter fala fictícia em aceite real |
| E1.1 · M | Plataforma cria esqueleto, imagens, migrações, objetos, broker e automação mínima | Contratos iniciais | Subir do zero, reaplicar, recusar acesso público e reproduzir o teste em CI |
| E1.2 · M | Pedidos e experiência ligam duas contas, sessão e histórico | E1.1 | Testar componentes de CA-01 e CA-08 com dados sintéticos. Trocar conta e provar isolamento de listagem |
| E1.3 · G | Mídia prova o MP4 curto, leitura por versão, falha tardia e ZIP | E1.1 | Testar o componente de mídia de CA-02/05/06 com marcação 0, 30 e 60. Injetar PNG ausente. Confrontar bytes antes da publicação |
| E1.4 · G | Pedidos integra upload, análise, aceite transacional, consumidor, histórico e download | E1.2, E1.3 e decisões P-02/03/05 | Ponta a ponta de CA-01/02/05/06/07/08 no perfil curto. Parar a fila entre análise e despacho, recuperar após retorno. Um único resultado privado |
| E2.1 · M | Mídia e produto modelam tempo racional, centro, VFR e teto | E1.3 e P-01 aprovada | CA-05/18. Conferir marcas, capturas puladas, aviso e fim exclusivo com oráculo independente |
| E2.2 · M | Experiência liga seleção, previsão e correção de divergências | E1.4, E2.1, P-02/03/05 | CA-11/18/19. Sugerir redução com excesso. Preservar taxa e revalidar origem |
| E3.1 · P | Produto liga planos e rascunho à sessão real | E2.2 | RF-015 e CA-21. Dois caminhos de comparação, nenhuma cobrança, sem disparar transferência |
| E4.1a · M | Pedidos reconcilia a referência e protege a cópia, inclusive durante abandono e confirmação incerta | E1.4 | Perder a resposta após o aceite, recuperar o mesmo protocolo. Vencer transferência incompleta, análise e escolha em relógio controlado. CA-03/11/16/20 no perfil curto |
| E4.1b · G | Pedidos e experiência integram retomada por partes e tela de envios pendentes | E4.1a e E2.2 | CA-03/11/16/20 completos. Retomar aos 4 min 59 s. Voltar em outra sessão da mesma conta antes das 24 h. Descartar sem pedido |
| E4.2 · G | Plataforma e mídia validam vagas, gerações, silêncio útil e retomada | E1.4 | Etapas de processamento de CA-09/10/13. Observar sobreposição, 20 aceites, consumidor tardio e três tentativas |
| E4.3 · M | Avisos integra inbox, caixa de teste e reenvio de falha | E1.4 | Etapas de aviso de CA-12/14. Derrubar canal, restaurar, vencer histórico e provar ausência de envio indevido |
| E4.4a · M | Experiência apresenta estado por protocolo e permite consultar após reabrir a sessão | E4.1a, E4.2 e E4.3 | Distinguir envio de pedido, provar 20 resultados recuperados e depois 19 ZIPs e um aviso na rodada mista. Cobrir troca de conta, erro e validade |
| E4.4b · M | Experiência integra progresso por etapa, três últimos, filtros e ajustes | E4.4a, E4.1b, E2.2 e P-04 | Fechar CA-07/09/10/12/13/14/20, inclusive resposta tardia e ajuste com nova referência |
| E5.1 · G | Mídia mede recursos, sete formatos, ZIP64 e duas entradas longas | E2.2, E4.2 e P-06 | CA-04/05/19. Duas fontes de 2 h em paralelo a `1/3`, 2.400 PNGs por ZIP. Medir excesso na última escrita |
| E5.2a · M | Plataforma implanta retenção e fecha a validação de F1 | E4.4a e E1.1 | CA-15/16 no perfil curto, proteção e limpeza desde o primeiro arquivo. Repetir migração e implantação, provar bloqueio de CI/CD e jornada de sucesso e falha |
| E5.2b · G | Plataforma testa escala, descarte sob carga, restauração e privacidade | E5.2a, E4.4b e E5.1 | CA-15/16/17. Comparar duas e quatro réplicas, relógios de 24 h e sete dias e recuperação de cópia |
| E5.3 · M | Integração fecha prova do Hackathon | E3.1, E5.1 e E5.2b | Evidências dos 21 casos, script em ambiente vazio, CD, apresentação de até 10 min e ligações sem credenciais |

## Sequência e custo do atraso

Tratar E1.1, E1.3, E1.4, E4.2 e E5.1 como provável caminho de maior risco. Executar um ensaio exploratório de duração e tamanho já em E1.3. Se o risco se confirmar, ajustar a política antes de prometer duas horas. E1.2 pode avançar em paralelo com E1.3. Após E1.4, o par de plataforma pode exercitar recuperação enquanto produto termina os controles. A demonstração de cada entrega inclui regressão dos cortes anteriores. Adiar primeiro telemetria opcional e automação de ambiente pago. Preservar as exigências da FIAP e negociar com produto qualquer redução das decisões aprovadas.

Para estimar o calendário, obter horas disponíveis por pessoa, marcos e ausências. Em E1 medir tempo de ciclo por cartão e horas de integração. Planejar o ciclo seguinte pela menor entre capacidade disponível e vazão observada. Reservar inicialmente um quinto da capacidade para integração, estabilização e ensaio. Após duas rodadas revisar a reserva, o gargalo e o escopo com base nas observações. Estimar cenários provável e conservador pelo tempo mediano e percentil 85 apenas com amostra suficiente. Expor a incerteza até lá.

## Como decidir em equipe

| Momento | Conversa e saída |
|---|---|
| Início do ciclo | Objetivo para o usuário, lacuna prioritária, par responsável, contraexemplo e disponibilidade. Conferir se a pessoa de apoio sabe reproduzir o último ensaio. |
| Diário, até 15 min | Mostrar entrega mais próxima de terminar. Identificar dependência, impacto e quem a remove. Registrar decisões assíncronas com contexto e prazo. |
| Revisão | Uma pessoa fora da dupla opera o fluxo. Produto observa e descreve a consequência. Engenharia registra o dado que confirma ou contraria a hipótese. |
| Retrospectiva | Comparar tempo em revisão, cartões reabertos, falhas escapadas e trabalho bloqueado. Escolher uma melhoria, um responsável e uma data para medir. Evitar ranking de pessoas. |

Exemplo de negociação. Produto quer uma aula completa em 2 h e operação exige uso previsível de disco. O objetivo comum é obter amostra útil sem perder pedidos. A zona de acordo combina trecho, frequência, única saída limitada e informação prévia. Se a prova de capacidade falhar, a alternativa ao acordo é demonstrar apenas o perfil medido e manter a capacidade longa como pendência explícita sujeita a nova decisão. A redução silenciosa da frequência não faz parte da negociação.

Na revisão, trocar a acusação “o processamento é lento” pelo episódio observado, impacto e pedido concreto. Por exemplo, “ao desligar o extrator, o histórico ficou sem atualização. Não consegui saber se o pedido estava seguro. Vamos repetir a rodada com o tempo de espera visível e rastrear a concessão?”. Levar à liderança a decisão e o custo, à equipe o traço e a reprodução e ao usuário o efeito visível e a alternativa.
