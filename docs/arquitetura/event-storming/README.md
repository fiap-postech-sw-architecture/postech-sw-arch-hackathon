# Event Storming · Da escolha ao descarte

[Arquitetura](../README.md) · [Entrevistas simuladas](../../planejamento/fase5/descoberta.md) · [Casos de uso](../../planejamento/fase5/casos-de-uso.md)

Quadro proposto para oficina. Nenhum encontro com usuários é presumido. Usar as cinco histórias fictícias para iniciar, pedir contraexemplos reais e registrar divergências por regra. O objeto em discussão é o compromisso assumido pela FIAP X ao aceitar o envio.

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
    C1["Comando · transferir original"] --> E1["Fato · original recebido"]
    E1 --> P1["Política · inspecionar sem aceitar"]
    P1 --> E2["Fato · seleção avaliada"]
    E2 --> V1["Consulta · prévia e impedimentos"]
    V1 --> C2["Comando · confirmar seleção"]
    C2 --> E3["Fato · pedido aceito"]
    E3 --> P2["Política · respeitar a vez da conta"]
    P2 --> C3["Comando · extrair imagens"]
    C3 --> E4["Fato · tentativa iniciada"]
    E4 --> E5["Fato · ZIP verificado"]
    E5 --> E6["Fato · pedido concluído"]
    E4 --> P3["Política · recuperar ou encerrar"]
    P3 -->|"Outra tentativa"| P2
    P3 --> E7["Fato · pedido falhou"]
    E7 --> C4["Comando · enviar aviso"]
    C4 --> E8["Fato · canal confirmou o aviso"]
    E6 --> V2["Consulta · meus pedidos"]
    E7 --> V2
    E8 --> V2
    classDef cmd fill:#dbeafe,color:#15264c,stroke:#2651a8
    classDef fato fill:#ffedd5,color:#542408,stroke:#ba5318
    classDef politica fill:#f3e8ff,color:#42125b,stroke:#7e22ce
    classDef vista fill:#dcfce7,color:#103c25,stroke:#15803d
    class C1,C2,C3,C4 cmd
    class E1,E2,E3,E4,E5,E6,E7,E8 fato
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

## Pontos de tensão para a equipe decidir

- HD-01 e HD-02 demandam poucos PNGs numa aula e todos os quadros num lance. O controle precisa lidar com extremos sem prometer detecção de cenas.
- HD-03 distingue repetir um quadro de fotografar duas posições de uma cena imóvel. Pedir que a pessoa compare o resultado previsto nos dois vídeos de mesma média.
- HD-04 opõe o desejo de tentar novamente ao risco de duplicar o pedido. Usar dois cartões diferentes para referência e protocolo e encenar a resposta perdida.
- HD-05 pede repetir o corte da tentativa anterior. Reusar a configuração e pedir nova seleção preserva a política de descarte.

Registrar as respostas no [quadro de decisões de produto](../../requisitos/fase5/refinamento.md). Reabrir a regra e o caso de aceite quando uma resposta mudar o desenho.
