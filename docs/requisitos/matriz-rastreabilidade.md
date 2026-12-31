# Rastreabilidade dos requisitos

[Enunciado](fase5/desafio-tech-fase-5.md) · [Requisitos](requisitos.md) · [PRD](prd.md) · [Cenários](fase5/cenarios-de-aceite.md) · [Matriz por cenário](../qualidade/estrategia-testes.md#matriz-por-cenário)

## Matriz

A [especificação](fase5/especificacao-funcional.md#requisitos-funcionais) identifica a origem de cada requisito, inclusive os achados da [engenharia reversa](fase5/gap-analysis-fase-5.md). Os códigos [E1 a E13 e I-01 a I-02](cenario-e-entrevistas.md) indicam a perspectiva fictícia usada para questionar a regra. Aqui se indica a história principal de cada requisito, os fatos ou consultas da [oficina](../arquitetura/event-storming/README.md) e o número da [decisão de arquitetura](../arquitetura/README.md#registro-das-decisões) proposta. A última coluna cobre todos os cenários relacionados. A matriz inversa de qualidade associa cada cenário a **todos** os casos de uso envolvidos.

| Requisito | Perspectiva | História e caso principais | Regras relevantes | Observação e ADR | Critérios |
|---|---|---|---|---|---|
| RF-001 · Autenticação | E5, I-01 | [US-001](prd.md#us-001) · [UC-01](../planejamento/fase5/casos-de-uso.md#uc-01) | RN-003 | Sessão encerrada · 048 | CA-01, CA-08, CA-20 |
| RF-002 · Enviar arquivo | E1, E4 | [US-002](prd.md#us-002) · [UC-02](../planejamento/fase5/casos-de-uso.md#uc-02) | RN-001, RN-002 | Original completo · 045 | CA-02, CA-03, CA-09, CA-18, CA-19 |
| RF-003 · Validar fonte e seleção | E2, E11 | [US-002](prd.md#us-002) · [UC-02](../planejamento/fase5/casos-de-uso.md#uc-02) | RN-001, RN-002, RN-004 | Análise concluída ou recusa · 046 | CA-03, CA-04, CA-12, CA-18, CA-19 |
| RF-004 · Protocolo | E4, E8 | [US-005](prd.md#us-005) · [UC-05](../planejamento/fase5/casos-de-uso.md#uc-05) | RN-003 | Pedido aceito · 045 | CA-02, CA-10, CA-11, CA-16, CA-18, CA-20 |
| RF-005 · Extrair | E2, E3, E11 | [US-003](prd.md#us-003) · [UC-03](../planejamento/fase5/casos-de-uso.md#uc-03) | RN-004 | Quadro escolhido ou captura pulada · 046 | CA-02, CA-04, CA-05, CA-09, CA-18, CA-19 |
| RF-006 · Publicar ZIP | E3, E5 | [US-007](prd.md#us-007) · [UC-07](../planejamento/fase5/casos-de-uso.md#uc-07) | RN-002, RN-005 | Resultado íntegro publicado · 046 | CA-02, CA-04, CA-05, CA-06, CA-18, CA-19 |
| RF-007 · Listar e acompanhar | E4, E5, E12 | [US-008](prd.md#us-008) · [UC-08](../planejamento/fase5/casos-de-uso.md#uc-08) | RN-006, RN-008 | Estado por pedido · 045 | CA-01, CA-02, CA-07, CA-08, CA-09, CA-12, CA-15, CA-18, CA-20 |
| RF-008 · Baixar ZIP | E2, I-01 | [US-009](prd.md#us-009) · [UC-09](../planejamento/fase5/casos-de-uso.md#uc-09) | RN-005, RN-008 | Download autorizado · 048 | CA-02, CA-06, CA-08, CA-09, CA-15 |
| RF-009 · Isolar titulares | E10, E13, I-01 | [US-001](prd.md#us-001) · [UC-01](../planejamento/fase5/casos-de-uso.md#uc-01) | RN-003 | Acesso cruzado bloqueado · 048 | CA-01, CA-08, CA-09, CA-11, CA-20 |
| RF-010 · Explicar falha | E5, E8 | [US-010](prd.md#us-010) · [UC-10](../planejamento/fase5/casos-de-uso.md#uc-10) | RN-006 | Falha definitiva registrada · 045 | CA-04, CA-06, CA-09, CA-12, CA-13, CA-19 |
| RF-011 · Notificar | E5, I-01 | [US-010](prd.md#us-010) · [UC-10](../planejamento/fase5/casos-de-uso.md#uc-10) | RN-007 | Aviso pendente ou confirmado · 047 | CA-12, CA-13, CA-14, CA-19 |
| RF-012 · Paralelismo | E5, I-01 | [US-007](prd.md#us-007) · [UC-07](../planejamento/fase5/casos-de-uso.md#uc-07) | RN-006 | Extrações sobrepostas · 044 | CA-09, CA-13 |
| RF-013 · Não perder pedidos | E4, E7, E9, I-02 | [US-006](prd.md#us-006) · [UC-06](../planejamento/fase5/casos-de-uso.md#uc-06) | RN-003, RN-006 | Retomada do pedido válido · 049 | CA-10, CA-11, CA-13 |
| RF-014 · Retenção | E1, E10, E13 | [US-011](prd.md#us-011) · [UC-11](../planejamento/fase5/casos-de-uso.md#uc-11) | RN-008 | Acesso expirado, descarte verificado · 045 | CA-15, CA-16 |
| RF-015 · Comparar planos | E1, E6, I-02 | [US-004](prd.md#us-004) · [UC-04](../planejamento/fase5/casos-de-uso.md#uc-04) | RN-002 | Rascunho preservado · 044 | CA-21 |

## Jornadas e responsabilidade

| Roteiro | Cenário que muda o desenho | Decisões que a equipe precisa provar |
|---|---|---|
| [J-01](levantamento-de-requisitos.md#j-01) · [HD-01](../arquitetura/domain-storytelling/README.md#hd-01) | Lia volta a uma aula e a estimativa excede o plano | P-02, P-03, P-05. Experiência e Pedidos testam espera, autorização e bloqueio |
| [J-02](levantamento-de-requisitos.md#j-02) · [HD-02](../arquitetura/domain-storytelling/README.md#hd-02) | Caio recebe uma única imagem que pode ser do centro ou do início | RN-003, RN-004, P-06. Mídia compara o instante do quadro e o nome no ZIP |
| [J-03](levantamento-de-requisitos.md#j-03) · [HD-03](../arquitetura/domain-storytelling/README.md#hd-03) | Bia compara instantes e arquivos | P-01. Experiência e Mídia conferem o ordinal e o aviso nos dois extremos do controle |
| [J-04](levantamento-de-requisitos.md#j-04) · [HD-04](../arquitetura/domain-storytelling/README.md#hd-04) | Rui perde a resposta do aceite | P-02, P-05, RN-003. Pedidos distingue um envio parcial de um já aceito |
| [J-05](levantamento-de-requisitos.md#j-05) · [HD-05](../arquitetura/domain-storytelling/README.md#hd-05) | Nara encontra falha no fim do turno | P-04, RN-007 e RN-008. Avisos e Pedidos conservam o desfecho anterior |
| [J-06](cenario-e-entrevistas.md#j-06) · [HD-06](../arquitetura/domain-storytelling/README.md#hd-06) | Joana opera a conta e Miguel avalia um relatório | CA-08, CA-09, CA-10, CA-17. Operação e qualidade confrontam conteúdo, recuperação e capacidade |

## Requisitos não funcionais

| Exigência da FIAP | Evidência a produzir | Cartões e ADRs |
|---|---|---|
| RNF-001 · Persistência | CA-07, CA-10, CA-13, CA-14, CA-16. Recuperar pedido e aviso após reinício | E1.4, E4.2, E4.3, E5.2a · 045, 047 e 049 |
| RNF-002 · Escala | CA-09 e CA-17. Provar simultaneidade e medir ganho com duas e quatro réplicas separadamente | E4.2, E5.2b · 044, 046 e 050 |
| RNF-003 · GitHub | Revisão demonstrada e histórico de PRs vinculados à entrega | E1.1 e E5.3 · [entrega](../planejamento/fase5/entrega.md#conferência-de-entrega) |
| RNF-004 · Qualidade | Reproduzir CA-01 a CA-21 com fontes sintéticas, falhas e contraprovas | Todos os cartões · [estratégia](../qualidade/estrategia-testes.md) |
| RNF-005 · CI/CD | Bloqueio por falha, implantação limpa, nova execução segura e revisão identificada | E1.1, E5.2a e E5.3 · 050 |

## Verificações de integridade

1. Percorrer os 15 RF e as oito RN até um exemplo, conferir cada CA no sentido inverso e revisar os cinco RNF com a [lista da entrega](fase5/cenarios-de-aceite.md#entrega).
2. Para cada história, abrir o caso de mesmo número e confrontar o resultado positivo e o de exceção. Um RF pode atender várias histórias. Guardar as evidências na revisão que efetivamente passou.
3. Registrar como execução de interface somente o que o [relatório de jornadas](../../tests/e2e_ui/jornadas.md) observou. As provas da aplicação continuam pendentes.
4. Manter [US-012 a US-014](prd.md#histórias-opcionais) e [UC-12 a UC-14](../planejamento/fase5/casos-de-uso.md#opcionais) separados. F3 investiga novo uso do original (RF-004 e RF-014), F4 trata a origem das capturas (RF-005 e RF-007) e F5 trata a guarda (RF-009 e RF-014). Ao aprovar execução, acrescentar requisitos e testes próprios, preservando os 21 critérios do núcleo.
