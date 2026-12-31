# Levantamento de requisitos do FIAPX Frames

[Requisitos](README.md) · [Cenário e entrevistas](cenario-e-entrevistas.md) · [PRD](prd.md) · [Casos de uso](../planejamento/fase5/casos-de-uso.md) · [Roadmap](../planejamento/fase5/roadmap.md)

A FIAP X já mostrou que consegue extrair imagens. Falta demonstrar que uma pessoa consegue pedir as imagens certas, sair e voltar para baixar o próprio ZIP, inclusive sob carga. O [enunciado](fase5/desafio-tech-fase-5.md) define essa necessidade. A [engenharia reversa](fase5/gap-analysis-fase-5.md) registra o comportamento do projeto-base. As [decisões de produto](fase5/refinamento.md) estabelecem as regras usadas nos ensaios.

**Estudo fictício.** A Escola Travessia, seus profissionais, os investidores e as conversas são recursos narrativos. As emoções, dificuldades e respostas nas jornadas são hipóteses de pesquisa. As provas abaixo são critérios para testar. O protótipo usa um catálogo e miniaturas, sem envio real.

## 1. Análise de riscos

Aplicação dos quatro riscos de produto de Marty Cagan, seguindo o [levantamento da fase 1](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p1/blob/a98ec2e7cb2785e98c42de381d4400a7ca4faf6a/docs/requisitos/levantamento-de-requisitos.md).

| Risco | Hipótese que pode cair | Prova necessária | Consequência se falhar |
|---|---|---|---|
| Valor | Amostrar por tempo ajuda Lia a encontrar a demonstração e Bia a documentar uma tela. | Usar uma ação de 1 s entre duas capturas e duas gravações com totais de omissão iguais. Pedir que encontrem o momento certo. | Explicitar a limitação da amostragem. Considerar o mapa se a lacuna estiver na correspondência com a planilha. |
| Usabilidade | A pessoa entende a taxa, o instante inicial, o limite e a diferença entre envio e pedido. | Solicitar uma foto central e outra do início. Interromper a rede no último byte. Observar a decisão sem sugerir botões. | Corrigir a etapa que provoca erro e repetir com outra pessoa, inclusive por teclado e em tela estreita. |
| Viabilidade técnica | Dois processamentos longos convivem com a recuperação do serviço sem perda, troca ou publicação parcial. | Medir os ensaios longos de F2 e repetir o pico de F1. Conferir conta, protocolo, marcas internas e disco usado. | Suspender opcionais. Corrigir e repetir os ensaios antes de prometer o perfil longo. |
| Viabilidade do negócio | A capacidade do Essencial sustenta as esperas, o processamento e o download. | Comparar recursos por ZIP correto em rodadas normal e interrompida. Medir o custo dos abandonos. Testar compreensão dos planos sem venda. | Rever o custo e a retenção com produto. Adiar biblioteca e compromisso comercial. |

No quadro, as posições expressam uma avaliação qualitativa para ordenar a investigação. Não são probabilidades calculadas. A recuperação tem prova prioritária por ser requisito da FIAP. O valor e o custo ainda precisam de observação externa ou medição.

```mermaid
quadrantChart
    title Prioridades da investigação
    x-axis Menor dúvida --> Maior dúvida
    y-axis Menor impacto --> Maior impacto
    quadrant-1 Ensaiar primeiro
    quadrant-2 Proteger na entrega
    quadrant-3 Acompanhar
    quadrant-4 Explorar depois
    Técnica: [0.33, 0.85]
    Negócio: [0.76, 0.84]
    Valor: [0.62, 0.65]
    Usabilidade: [0.26, 0.63]
```

## 2. Upstream e downstream

Na descoberta, ligar o episódio à pergunta que poderia refutar a solução. No desenvolvimento, guardar uma prova reproduzível para a revisão demonstrada. Uma falha no ensaio pode exigir mudar o produto ou corrigir a implementação. O plano detalhado aguarda revisão.

```mermaid
flowchart LR
    subgraph U["Upstream · preparação"]
      A["Enunciado e projeto-base"] --> B["Entrevistas e histórias"]
      B --> C["Jornadas e exceções"]
      C --> D["Regras, casos e aceite"]
      D --> E["Refinamento e aprovação"]
    end
    subgraph T["Downstream · execução prevista"]
      F["Implementar por fase"] --> G["Revisar e testar"]
      G --> H["Demonstrar e registrar"]
      G -->|"defeito"| F
    end
    E -->|"história pronta"| F
    H -->|"hipótese refutada"| C
```

Uma escolha aprovada pode ainda depender de pesquisa. Por exemplo, o aviso de capturas puladas é obrigatório em F2. A necessidade de um mapa por instante continua em avaliação para F4.

## 3. Personas e partes interessadas

Os cinco perfis operam uma conta individual. O local de trabalho, a conexão e a tarefa explicam as dificuldades propostas. Idade não altera a interface ou as permissões.

| Jornada | Pessoa e contexto de uso | Resultado que importa |
|---|---|---|
| [J-01](#j-01) | Lia, 43 anos, produz aulas e alterna entre a rede da escola e dados móveis. | Localizar a demonstração numa aula de 2 h e escolher quantas imagens baixar. |
| [J-02](#j-02) | Caio, 68 anos, registra a passada de um atleta e usa teclado para repetir valores. | Distinguir uma captura no centro da primeira captura periódica e justificar a sequência. |
| [J-03](#j-03) | Bia, 19 anos, compara uma gravação de celular com uma planilha. | Manter a correspondência temporal mesmo quando uma tela permanece parada. |
| [J-04](#j-04) | Rui, 32 anos, cobre eventos, troca cartões de câmera e perde conexão em trânsito. | Descobrir se houve aceite e terminar a tarefa sem duplicação. |
| [J-05](#j-05) | Nara, 56 anos, trabalha por turnos em uma estação compartilhada. | Encerrar a sessão, identificar falhas e corrigir outra extração sem expor uma pauta. |
| [J-06](cenario-e-entrevistas.md#j-06) | Joana e Miguel, investidores fictícios, avaliam a segunda demonstração com Eva. | Joana opera uma conta comum. Miguel avalia o custo por resultado correto com dados agregados. |

A [rodada com os demais atores](cenario-e-entrevistas.md#quem-compra-quem-opera-e-quem-é-afetado) inclui quem compra (E6), decide o produto (E7), presta suporte (E8), mantém o serviço (E9), cuida da privacidade (E10), verifica mídia (E11), testa acessibilidade (E12) e aparece na gravação (E13). Não criar perfis administrativos ou acesso de investidor aos pedidos.

## 4. Problema e jornada atual

No cenário da escola, cada pessoa tenta resolver uma parte do fechamento da aula. A sequência mostra episódios de pessoas diferentes ao longo do dia. Não há troca de contas ou de vídeos pela aplicação. As notas de 1 a 5 nos dois diagramas de jornada são ilustrações de atrito percebido, de muita dificuldade a tarefa fluida. Nenhuma nota veio de medição com usuários.

```mermaid
journey
    title Antes do FIAPX Frames
    section Escolha
      Procurar a bancada arrastando o vídeo: 2: Lia
      Abrir uma foto e encontrar a pista vazia: 1: Caio
    section Conferência
      Alinhar nomes de arquivos com a planilha: 2: Bia
    section Envio
      Repetir o envio sem saber se chegou: 1: Rui
    section Plantão
      Entregar a estação sem saber o resultado: 2: Nara
```

### Pontos de dor e objetivos

| Cartão da [oficina de eventos](../arquitetura/event-storming/workshop-event-storming.md#passo-3-pontos-de-atenção) | Antes | Depois pretendido | Como reconhecer um erro |
|---|---|---|---|
| H-01 | Uma seleção curta parece um envio pequeno. | Separar tamanho de entrada, custo previsto de saída e validade da seleção. | A pessoa acha que enviou só os 15 s ou que precisa pagar para corrigir. |
| H-02 | Uma foto pode representar o instante errado. | Exibir o instante e validar o máximo do trecho. | O PNG tem a marca errada mesmo com a contagem esperada. |
| H-03 | Linhas e nomes deixam de coincidir. | Informar as omissões e preservar os tempos escolhidos. | Um quadro futuro aparece para preencher uma posição repetida. |
| H-04 | A barra cheia induz reenvio. | Recuperar o protocolo ou o envio em aberto pela mesma conta. | Há dois pedidos para uma intenção ou um aceite perdido. |
| H-05 | Falha e fim do prazo parecem o mesmo bloqueio. | Mostrar causa, prazo e ação disponível no histórico privado. | O erro some, a conta seguinte vê dados ou o prazo é renovado indevidamente. |
| H-06 | Uma execução antiga pode terminar após a recuperação. | Só o trabalho vigente produz o resultado ou determina a falha. | O ZIP muda depois de publicado ou surge aviso para um sucesso. |
| H-07 | A quantidade de execuções parece indicar entregas. | Medir custos e resultados únicos por intenção aceita. | Repetições, ZIPs incompletos ou entregas trocadas contam como sucesso. |

## 5. Objetivos da solução

1. **Confiança no pedido.** Em F1, provar um único protocolo recuperável por intenção aceita, inclusive após interrupção. Reconciliar os 20 aceites de cada rodada de CA-10, com 19 ZIPs úteis e uma falha avisada na rodada com defeito.
2. **Confiança nas imagens.** Em F2, conferir instante, ordem e integridade por arquivo. Demonstrar os dois vídeos de 2 h a `1/3` com 2.400 PNGs cada em fonte constante e dentro do limite de saída.
3. **Confiança no acesso.** Desde F1, testar duas contas na mesma estação, link alheio e resposta atrasada. Uma única exposição reprova a tarefa. Confirmar o vencimento sem apagar o desfecho antes da hora.

O [PRD](prd.md) distribui a entrega em histórias. Os [cenários de aceite](fase5/cenarios-de-aceite.md) estabelecem os resultados verificáveis da aplicação. Eles não comprovam sozinhos que uma pessoa compreendeu a interface.

## 6. Jornadas da solução

```mermaid
journey
    title Experiência pretendida na escola
    section Escolha
      Ajustar a frequência e prever o ZIP: 4: Lia
      Conferir o instante da captura central: 5: Caio
    section Conferência
      Ver omissões e ainda ter de conferir a planilha: 3: Bia
    section Envio
      Localizar o protocolo após uma queda: 4: Rui
    section Plantão
      Encerrar a sessão e voltar ao histórico: 4: Nara
      Ajustar a falha com o arquivo em mãos: 3: Nara
```

Cada ficha parte de um objeto concreto. A coluna de dúvida indica o que ouvir sem sugerir a resposta. Os IDs US e UC ligam a jornada ao [PRD](prd.md) e aos [casos de uso](../planejamento/fase5/casos-de-uso.md). A jornada dos investidores está na [segunda demonstração da FIAP X](cenario-e-entrevistas.md#j-06), com o [diagrama HD-06](../arquitetura/domain-storytelling/README.md#hd-06).

## J-01

### Lia encontra a demonstração e controla o tamanho do ZIP

[Entrevista E1](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e1) · [HD-01](../arquitetura/domain-storytelling/README.md#hd-01) · H-01 · US-002, US-003, US-004, US-005, US-006 · UC-02 a UC-06

| Etapa | Ação de Lia | Dúvida e emoção possíveis | Resposta esperada do sistema |
|---|---|---|---|
| 1. Preparar | Seleciona o vídeo de 2 h na escola. | “Envio quanto?” Cautela com a rede. | Mostrar entrada inteira, duração, dimensões e taxa. Pedir autorização se precisar transferir só para analisar. |
| 2. Comparar | Tenta 1/s, abre os planos e volta. | “Preciso pagar?” Receio de perder o trabalho. | No exemplo, prever 10,8 GB, bloquear a extração e oferecer ajuste. Preservar o rascunho ao voltar. Nenhuma cobrança. |
| 3. Corrigir | Escolhe `1/3` para o vídeo inteiro. | “O que posso deixar de ver?” Curiosidade. | Mostrar uma imagem a cada 3 s e 2.400 PNGs. Com os dados ilustrativos, cerca de 3,6 GB. Retirar o convite de upgrade. |
| 4. Retomar | Com o original já analisado e a escolha pendente, sai e volta à mesma conta. | “Ainda posso confirmar?” Pressa. | Mostrar “Aguardando configuração”, vencimento, “Continuar” e “Descartar” sem somar pedido. Reabrir sem retransmitir antes do prazo de 24 h desde a análise. |
| 5. Conferir | Confirma, baixa o ZIP vigente e localiza a bancada. | “Posso pedir só a ligação dos fios?” Alívio ou frustração. | Um novo corte usa nova intenção. Em F2, selecionar de novo o original para outra extração. |

**Prova e exceção.** F2 · CA-03, CA-04, CA-16, CA-19, CA-21. Se o tamanho for incerto mesmo com fonte e seleção válidas, pedir confirmação do risco para essa escolha. Ao editar, invalidá-la. Se a previsão exceder 4 GB, desabilitar “Extrair imagens”. Conferir o limite em bytes inclusive no fechamento do ZIP. Uma mudança que dure apenas 1 s entre capturas pode passar despercebida.

**Extensão opcional.** F3 · US-012, UC-12. Com autorização prévia e separada, pedir outro trecho a partir do primeiro aceite, até o vencimento de 24 h desde a primeira análise. Medir quanto reenvio foi evitado e quanto espaço adicional foi usado.

## J-02

### Caio diferencia a imagem do meio de uma série periódica

[Entrevista E2](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e2) · [HD-02](../arquitetura/domain-storytelling/README.md#hd-02) · H-02 · US-003, US-007, US-009 · UC-03, UC-07, UC-09

| Etapa | Ação de Caio | Dúvida e emoção possíveis | Resposta esperada do sistema |
|---|---|---|---|
| 1. Definir | Abre o clipe numerado de 2 s a 12 FPS. | “Uma imagem de onde?” Desconfiança. | Oferecer controle e campos para selecionar a faixa de tempo. |
| 2. Comparar | Pede o centro e, em outro envio, `1/3`. | “Os totais iguais significam a mesma foto?” Atenção. | Mostrar 1 s e 0 s, respectivamente. No ZIP de cada pedido, conferir quadro 12 e quadro 0. |
| 3. Trocar | Escolhe outra fonte de 15 FPS e tenta 16/s. | “Posso obter mais detalhe?” Dúvida. | Recalcular o máximo e bloquear o valor incompatível, inclusive digitado. A validação no servidor acompanha a da tela. |
| 4. Inspecionar | Em fonte constante de 60 FPS, seleciona 15 s ao máximo e ordena por nome. | “Faltou a pausa?” Confiança se puder conferir. | Com saída dentro do limite, verificar 900 PNGs em ordem. Preservar quadros distintos de aparência igual. |

**Prova e exceção.** F2 · CA-05, CA-06, CA-18. Selecionar 5 s até 15 s a `1/3` e esperar 5, 8, 11 e 14 s. Um arquivo na posição de 15 s ou uma taxa arredondada acima da fonte reprova a seleção. Repetir por teclado. Em 10.000 PNGs, a primeira imagem deve se chamar `frame_00001.png`.

## J-03

### Bia concilia capturas e linhas de uma planilha

[Entrevista E3](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e3) · [HD-03](../arquitetura/domain-storytelling/README.md#hd-03) · H-03 · US-002, US-003, US-007, US-008 · UC-02, UC-03, UC-07, UC-08

| Etapa | Ação de Bia | Dúvida e emoção possíveis | Resposta esperada do sistema |
|---|---|---|---|
| 1. Preparar | Abre o [clipe de cadência variável](../prototipos/fiap-x.html#variavel) e consulta a planilha. | “Quantos tempos tenho?” Expectativa. | Calcular a disponibilidade no trecho. No exemplo de 2 s há quatro quadros exibidos, com durações diferentes. |
| 2. Prever | Seleciona 1/s e depois 2/s. | “Travou?” Estranhamento. | Em 1/s, dois instantes escolhem A e há um PNG. Em 2/s, quatro instantes escolhem A, A, A, C e há dois PNGs. |
| 3. Solicitar | Mantém 2/s e consulta o pedido. | “Por que há menos arquivos?” Cautela. | Informar duas capturas puladas na prévia e no pedido sem confirmação adicional por esse motivo. Numerar A e C em sequência. |
| 4. Conferir | Tenta associar a terceira linha ao PNG correto. | “Qual linha repetiu?” Incerteza. | O total de F2 informa o motivo da diferença. Para localizar cada omissão, Bia ainda pode precisar consultar a fonte. |

**Prova e exceção.** F2 · CA-05, CA-06, CA-18. Conferir qual quadro estava em exibição. Antecipar o quadro B para compensar uma repetição reprova a amostra. Uma leitura que falhou não justifica rotular uma captura como repetida.

**Extensão opcional.** F4 · US-013, UC-13. Comparar com a sequência A, A, C, C. O terceiro instante muda do arquivo 1 para o 2 sem alterar os totais. Pedir que a pessoa o identifique no mapa, se disponível, mesmo após expirar o download e antes de vencer o histórico.

## J-04

### Rui recupera a confirmação em outra rede

[Entrevista E4](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e4) · [HD-04](../arquitetura/domain-storytelling/README.md#hd-04) · H-04 · US-005, US-006, US-008 · UC-05, UC-06, UC-08

| Etapa | Ação de Rui | Dúvida e emoção possíveis | Resposta esperada do sistema |
|---|---|---|---|
| 1. Enviar | Escolhe o arquivo de um cartão e inicia a transferência. | “Qual dos dois vídeos?” Atenção. | Mostrar referência antes da transferência. Dois originais com nome igual podem ter bytes distintos. |
| 2. Perder o sinal | Fecha a aba logo após o último byte. | “Chegou?” Ansiedade. | Não inventar protocolo. Conservar o vínculo pela conta e o aceite, se já registrado. |
| 3. Voltar | Entra na mesma conta e consulta a atividade. | “Preciso mandar de novo?” Hesitação. | Reconciliar a referência. Mostrar o pedido já aceito ou a etapa real anterior ao aceite. Evitar retransmissão desnecessária. |
| 4. Separar as intenções | Repete a confirmação e depois decide enviar outro corte. | “Qual versão vai ficar?” Alívio se ambas forem identificáveis. | A repetição equivalente devolve o mesmo protocolo. Outro corte deliberado abre nova referência e só ganha protocolo após novo aceite. |

**Prova e exceção.** F1 · CA-10, CA-11, CA-20 para pedido aceito. F2 · CA-03, CA-11, CA-16, CA-20 para retomada de partes e escolha pendente. Em transferência incompleta, cinco minutos sem bytes novos encerram o envio. Com o original completo, a análise tem até 2 h, incluindo a fila. Quando a escolha estiver pendente, aplica-se a janela de 24 h desde a análise. Nenhum desses prazos encerra trabalho já aceito. Testar a resposta perdida nos dois lados do vencimento.

## J-05

### Nara muda de turno com duas extrações em andamento

[Entrevista E5](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e5) · [HD-05](../arquitetura/domain-storytelling/README.md#hd-05) · H-05, H-06 · US-001, US-007 a US-011 · UC-01, UC-07 a UC-11

| Etapa | Ação de Nara | Dúvida e emoção possíveis | Resposta esperada do sistema |
|---|---|---|---|
| 1. Sair | Confirma dois pedidos e entrega a estação. | “Vão ver a pauta?” Preocupação. | Encerrar a sessão, limpar a tela e ignorar respostas atrasadas. Preservar os dois pedidos na conta correta. |
| 2. Receber aviso | Fora da aplicação, recebe aviso de uma falha definitiva. | “É o vídeo da abertura ou o da entrevista?” Pressa. | Indicar protocolo, categoria e orientação para entrar. Omitir nome e material da pauta. Recuperar o aviso se o canal cair. |
| 3. Voltar | Entra novamente, consulta os dois itens e abre o concluído. | “Ainda dá tempo?” Alívio se o prazo estiver visível. | Permitir baixar novamente até 24 h desde a conclusão. No vencimento, mostrar “Concluído” e “Expirado”. |
| 4. Corrigir | Abre “Ajustar extração” na falha e seleciona um vídeo já editado. | “O corte cabe?” Cautela. | Recuperar parâmetros, bloquear trecho maior que o novo vídeo e exigir correção. Manter o pedido anterior intacto. |
| 5. Encerrar | Revê o resultado e encerra a sessão. | “O que ficou na máquina?” Responsabilidade. | Manter o histórico até sete dias do desfecho e impedir acesso de terceiros. Um ZIP já salvo no disco local fica sob responsabilidade de quem o baixou. |

**Prova e exceção.** F1 · CA-01, CA-07 a CA-10, CA-12 a CA-16 e CA-20. Repetir com respostas em ordem inversa e com a conta seguinte tentando abrir o link. Em F2, verificar que a correção recebe outro protocolo somente após novo aceite. Uma consulta temporariamente indisponível não equivale a uma lista vazia.

**Extensão opcional.** F5 · US-014, UC-14. Contrastar o uso recorrente de uma vinheta com o sigilo de uma entrevista. Guardar cada original exige adesão própria. Testar a disputa pela última vaga na cota e a exclusão de um original com trabalho aceito ainda em curso.

## 7. Dos relatos à verificação

| Pergunta | Onde aprofundar |
|---|---|
| Quais são as obrigações e as escolhas de produto? | [Especificação com 15 RF, 8 RN e 5 RNF](fase5/especificacao-funcional.md) e [glossário](../../ddd/glossario.md) |
| Como a equipe sabe que uma história está pronta? | [Refinamento técnico](refinamento-tecnico.md), [critérios de entrada e conclusão](dor-dod.md) e [matriz de rastreabilidade](matriz-rastreabilidade.md) |
| Como repetir a prova com dados controlados? | [21 cenários de aceite](fase5/cenarios-de-aceite.md), [estratégia de testes](../qualidade/estrategia-testes.md) e [jornadas de interface](../../tests/e2e_ui/jornadas.md) |
| Como descobrir se a hipótese está errada? | [Roteiro de pesquisa com pessoas](../planejamento/fase5/descoberta.md#como-substituir-as-simulações-por-evidência) e [perguntas para os demais atores](cenario-e-entrevistas.md#como-confrontar-as-hipóteses) |

Referência de método · CAGAN, Marty. *Inspired: How to Create Tech Products Customers Love*. 2ª ed. Wiley, 2017.
