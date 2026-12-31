# Documento de aprovação da solução · FIAPX Frames

[Índice](README.md) · [Arquitetura](../../arquitetura/README.md) · [Plano](plano.md)

**Estado** · Proposta para avaliação. O protótipo da entrega 0 foi integrado pelo [PR 3](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-hackathon/pull/3). O aceite dessa interface iniciou o planejamento. As decisões técnicas, novas hipóteses, orçamento e homologação operacional têm registros próprios abaixo.

## Decisão solicitada

A FIAP X quer transformar o experimento de gerar imagens num serviço acessível por conta, capaz de absorver picos. A equipe PytStop propõe começar com uma jornada curta em ambiente local e provar recuperação antes de ampliar o perfil de carga. A unidade de sucesso é um pedido com um único desfecho correto para o titular, inclusive quando a conexão cai.

Recomenda-se autorizar a entrega 1 quando as decisões que afetam o primeiro caminho estiverem registradas. Não incluir cobrança, cadastro público, análise de conteúdo, edição ou armazenamento permanente. A alternativa de menor custo de coordenação é uma aplicação modular com fila em PostgreSQL.

## O que revisar

| Responsável pela decisão | Pergunta | Evidência disponível | Estado |
|---|---|---|---|
| Produto | Salvar um PNG por quadro de origem e informar as capturas puladas | [Comparação interativa](../../prototipos/quadros-variaveis.html), P-01 | Aprovada em 31/12/2026 |
| Produto e operação | Quais prazos, incerteza e reenvio são aceitáveis? | [P-02 a P-06](../../requisitos/fase5/refinamento.md), riscos de custo e privacidade | Em avaliação |
| Arquitetura | O custo de três serviços se justifica pela recuperação e escala? | [Comparação](../../arquitetura/README.md#alternativas-de-arquitetura), C4, sequências, modelo ER e sete ADRs | Proposto |
| Engenharia | A fronteira de aceite é implementável sem perda? | [Contrato HTTP](../../api/README.md), [mensagens](../../api/mensageria.md) e [modelo de dados](../../arquitetura/modelo-dominio.md) | Contratos de projeto |
| Segurança e privacidade | Sessão, mídia, expurgo e backup permitem a demonstração com dados sintéticos? | [Ameaças, políticas e controles](../../seguranca/README.md) | Validação em ambiente pendente |
| Plataforma e qualidade | A solução é testável, observável e reversível? | [Operação](../../operacao/README.md), [testes](../../qualidade/estrategia-testes.md) e [instalação planejada](entrega.md) | Ensaios pendentes |
| Equipe e patrocinador | Há capacidade para 2 h e orçamento para contratar nuvem? | Tempo, custos e limites a medir nas entregas 1, 4 e 5 | Sem autorização de gasto |

## Riscos que mudam o plano

Avaliação qualitativa inicial. Atribuir responsáveis individuais no início do ciclo. As decisões de segurança de pessoas, isolamento de contas e integridade do resultado são bloqueantes independentemente da probabilidade estimada.

| Risco | Probabilidade e impacto | Sinal de decisão | Dono e resposta |
|---|---|---|---|
| R1 · ZIP ou versão acessível à conta errada | Média e crítico | Qualquer leitura cruzada ou metadado alheio | Segurança bloqueia promoção, revoga acessos e reconcilia versões |
| R2 · Commit sem possibilidade de retomar | Média e crítico | Protocolo sem original ou trabalho recuperável | Pedidos corrige adoção e coleta antes de avançar |
| R3 · Média de FPS esconde instantes repetidos | Alta e alto | Divergência entre prévia, PTS e quadro gravado | Mídia confere o aviso, os ordinais e as quantidades no pedido e no ZIP |
| R4 · Espaço ou tempo inviável em 2 h | Alta e alto | Cota local ou prazo do ensaio extrapolado | Plataforma mede por etapa e revê capacidade e perfil com produto |
| R5 · Fila e stack local consomem a entrega | Média e alto | Falta de fluxo vertical repetível em E1 | Arquitetura compara opção A e prioriza os requisitos obrigatórios |
| R6 · Atividade antiga vence corrida de publicação | Média e crítico | Manifesto obsoleto altera resultado após 60 s úteis | Pedidos testa guardas no banco e impede publicação |
| R7 · Notificação falha ou se repete | Média e médio | Aviso sem confirmação, duplicata ou mensagem vencida | Avisos reconcilia pelo ID e revê contrato do canal |
| R8 · Prova incompleta para a banca | Média e alto | Revisor não encontra uma evidência em um minuto | Integração atualiza índice e refaz ensaio cronometrado |

## Débito aceito apenas para o laboratório

| Escolha temporária | Limite e condição de saída |
|---|---|
| Aplicação local e cluster de um host | Plataforma exercita restauração e redundância em ambiente representativo antes de alegar tolerância a zona. |
| Login com contas provisionadas e Mailpit | Produto e segurança validam ciclo da conta e entrega real antes de admitir público externo. |
| Dimensionamento estimado | Mídia e operação substituem hipóteses por medições repetidas em E5. |
| Cobrança indisponível | Produto não ativa planos sem política, capacidade, contrato e nova análise de escopo. |

## Registro da revisão

Conduzir a sessão com produto, segurança, arquitetura, operação e uma pessoa fora da implementação. Para cada item, registrar data, papel, versão, alternativa escolhida, justificativa, ressalva, condição de revisão e responsável. Fazer uma leitura adversarial da perda de confirmação de aceite e outra da colisão de quadros. Registrar a decisão como aprovada, rejeitada ou devolvida para experimento. Não presumir consenso por silêncio.

A aprovação do desenho permite preparar a primeira fatia. O aceite da aplicação depende dos testes do corte. A publicação em produção dependeria de outra decisão com orçamento, base jurídica, contrato de serviço e prova de restauração.
