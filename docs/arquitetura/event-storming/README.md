# Event Storming · Da escolha ao descarte

[Arquitetura](../README.md) · [Entrevistas simuladas](../../planejamento/fase5/descoberta.md) · [Casos de uso](../../planejamento/fase5/casos-de-uso.md)

Quadro proposto para oficina. Nenhum encontro com usuários é presumido. Usar as cinco histórias de uso e a rodada fictícia de investimento para iniciar, pedir contraexemplos reais e registrar divergências por regra. O objeto em discussão é o compromisso assumido pela FIAP X ao aceitar o envio.

## Material da oficina

| Percurso | O que acompanhar |
|---|---|
| [Workshop simulado em dez passos](workshop-event-storming.md) | Das perguntas dos usuários e investidores aos comandos, políticas, agregados e limites dos serviços. Inclui a [legenda dos cartões](workshop-event-storming.md#legenda). |
| [Fluxo 1 · Ciclo do pedido](fluxo-1-ciclo-pedido.md) | Quando nasce o pedido, como a escolha muda a amostra e quando o ZIP fica disponível. |
| [Fluxo 2 · Recuperação e descarte](fluxo-2-recuperacao-e-descarte.md) | Resposta perdida, duas execuções concorrentes, notificação de falha, prazos e destino do original. |

As [histórias de domínio](../domain-storytelling/README.md), as [jornadas](../../requisitos/levantamento-de-requisitos.md) e o [cenário de investimento](../../requisitos/cenario-e-entrevistas.md) dão contexto aos cartões. Os fluxos descrevem o produto pretendido em F1 e F2. As alternativas de F3 a F5 aparecem separadas como exercícios de extensão.

## Oficina de 75 minutos

| Tempo | Atividade | Saída que permite avançar |
|---|---|---|
| 0 a 10 min | Facilitador lê HD-01 e HD-04. Representante do usuário narra como reconheceria que pode fechar a página. | Vocabulário comum e dois pontos de vista sobre “enviado” |
| 10 a 25 min | Participantes escrevem fatos no passado individualmente. Ordenar dois vídeos homônimos em pistas paralelas. | Linha temporal com ponto de aceite e desfechos |
| 25 a 40 min | Acrescentar comandos, responsáveis, sistemas externos e dados que cada pessoa consulta. | Corte entre prévia, pedido, processamento e aviso |
| 40 a 55 min | Derrubar a conexão, trocar o titular, atrasar um extrator e tornar o SMTP indisponível. | Políticas de exceção e responsáveis pela recuperação |
| 55 a 65 min | Trocar a taxa, recuperar o mesmo pedido e testar o relógio. | Invariantes, contexto dono de cada transição e lacunas |
| 65 a 75 min | Votar pelo risco, atribuir experimento e relator. O opositor descreve o caso que invalida a decisão. | Registro com hipótese, evidência esperada, decisão, data e aprovador |

## Leitura do quadro

Azul indica comando, laranja indica fato, roxo indica política e verde indica consulta. Os rótulos preservam o significado sem depender das cores. Fatos do domínio não exigem, por si, uma publicação AMQP.

```mermaid
flowchart TB
    C1["Comando · transferir original"] --> Ev1["Fato · original recebido"]
    Ev1 --> P1["Política · inspecionar sem aceitar"]
    P1 --> Ev2["Fato · seleção avaliada"]
    Ev2 --> V1["Consulta · prévia e impedimentos"]
    V1 --> C2["Comando · confirmar seleção"]
    C2 --> Ev3["Fato · pedido aceito"]
    Ev3 --> P2["Política · respeitar a vez da conta"]
    P2 --> C3["Comando · extrair imagens"]
    C3 --> Ev4["Fato · tentativa iniciada"]
    Ev4 --> Ev5["Fato · ZIP verificado"]
    Ev5 --> Ev6["Fato · pedido concluído"]
    Ev4 --> P3["Política · recuperar ou encerrar"]
    P3 -->|"Outra tentativa"| P2
    P3 --> Ev7["Fato · pedido falhou"]
    Ev7 --> C4["Comando · enviar aviso"]
    C4 --> Ev8["Fato · canal confirmou o aviso"]
    Ev6 --> V2["Consulta · meus pedidos"]
    Ev7 --> V2
    Ev8 --> V2
    classDef cmd fill:#dbeafe,color:#15264c,stroke:#2651a8
    classDef fato fill:#ffedd5,color:#542408,stroke:#ba5318
    classDef politica fill:#f3e8ff,color:#42125b,stroke:#7e22ce
    classDef vista fill:#dcfce7,color:#103c25,stroke:#15803d
    class C1,C2,C3,C4 cmd
    class Ev1,Ev2,Ev3,Ev4,Ev5,Ev6,Ev7,Ev8 fato
    class P1,P2,P3 politica
    class V1,V2 vista
```

## Fluxos de processo

| Ator e entrada | Comando | Fato e fronteira | Política e visão para a pessoa |
|---|---|---|---|
| Pessoa sem sessão, UC-01 | Entrar com senha | Sessão estabelecida em Identidade e sessão local no BFF | Abrir só o histórico da conta. Credencial inválida não cria sessão. |
| Produtora, UC-02 a UC-04 | Selecionar, ajustar, comparar | Rascunho alterado localmente | Atualizar contagem. A visita aos planos não transmite o arquivo. |
| Titular, UC-05 | Transferir original | Parte recebida em Pedidos | Exibir bytes confirmados. Aos 100% ainda pode faltar o aceite. |
| Relógio, UC-06 | Encerrar transferência ociosa | Envio abandonado | Retomar antes de cinco minutos ou iniciar outra sessão de transferência sem confundir referência com protocolo. |
| Analisador, UC-02 e UC-03 | Inspecionar envio | Análise concluída ou envio recusado | Se mudou a decisão, voltar à escolha. Recusa anterior ao aceite não gera e-mail. |
| Titular, UC-05 e UC-06 | Confirmar seleção | `PedidoAceitoEvent` em Pedidos | Consultar por referência se a resposta sumir. Repetição divergente gera conflito. |
| Agendador, UC-07 | Reservar vaga | Vaga reservada | Emitir `ExtrairImagens`. A fila não consome tentativas. |
| Executor, UC-07 | Iniciar e avançar | Tentativa iniciada, avanço observado | Reaprender a etapa por ID e versão. Só há avanço com trabalho efetivo. |
| Supervisor, UC-07 | Substituir tentativa sem progresso | Geração invalidada | Outra vaga ou falha definitiva. Resultado atrasado não muda a tela. |
| Executor, UC-07 e UC-09 | Propor publicação | `PedidoConcluidoEvent` em Pedidos | Ir a 100% e habilitar acesso ao ZIP privado. |
| Pedidos, UC-10 | Encerrar com erro definitivo | `PedidoFalhouEvent` e obrigação de avisar | Mostrar causa e como corrigir. A falha não depende da disponibilidade do SMTP. |
| Avisos, UC-10 | Enviar ao canal | `AvisoConfirmadoEvent` em Avisos | Registrar a confirmação em Pedidos e manter a falha original. |
| Titular, UC-08 e UC-09 | Consultar e baixar | Leitura autorizada | Sem transição de processamento. Novo download não renova a validade. |
| Relógio, UC-11 | Vencer e descartar | Vigência encerrada e remoção verificada | Bloquear no prazo mesmo se a tarefa de remoção atrasar. |

## Pontos de tensão para testar

- HD-01 e HD-02 demandam poucos PNGs numa aula e todos os quadros num lance. O controle precisa lidar com extremos sem prometer detecção de cenas.
- HD-03 distingue repetir um quadro de fotografar duas posições de uma cena imóvel. Pedir que a pessoa compare o resultado previsto nos dois vídeos de mesma média.
- HD-04 opõe o desejo de tentar novamente ao risco de duplicar o pedido. Usar dois cartões diferentes para referência e protocolo e encenar a resposta perdida.
- HD-05 pede repetir o corte da tentativa anterior. Reusar a configuração e pedir nova seleção preserva a política de descarte.
- HD-06 pergunta se o serviço suporta o pico com custo previsível por ZIP correto. Comparar a rodada íntegra e a interrompida em um relatório sem dados pessoais.

As [decisões P-01 a P-06](../../requisitos/fase5/refinamento.md) orientam a primeira rodada de testes. Registrar evidências contrárias e reabrir a regra e o caso de aceite quando uma resposta mudar o desenho.
