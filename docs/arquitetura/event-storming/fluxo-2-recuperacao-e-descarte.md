# Fluxo 2 · Recuperação, aviso de falha e descarte

[Event Storming](README.md) · [Legenda dos cartões](workshop-event-storming.md#legenda) · [Fluxo 1 · Ciclo do pedido](fluxo-1-ciclo-pedido.md) · [Operação](../../operacao/README.md)

## Atores e situação

[Rui](../domain-storytelling/README.md#hd-04) perde a resposta do último envio. [Nara](../domain-storytelling/README.md#hd-05) usa a mesma estação que o turno seguinte. No exercício fictício, Davi interrompe um executor e o canal de e-mail em rodadas distintas. Cris orienta a recuperação pelo histórico da própria conta. Sol e Tomás perguntam qual cópia do vídeo ainda existe e quem pode acessá-la.

O grupo encena três perguntas em sequência. Houve aceite? Quem pode determinar o desfecho agora? Que direito permanece depois dele? Trocar a resposta da primeira muda o restante do fluxo.

## Percurso narrativo

### 1. Recuperar o envio ou o protocolo

[UC-05](../../planejamento/fase5/casos-de-uso.md#uc-05) e [UC-06](../../planejamento/fase5/casos-de-uso.md#uc-06) · Rui reabre a página na própria conta. A tela consulta a referência antes de transmitir qualquer parte de novo. Se a consulta estiver indisponível, manter a incerteza visível. Uma nova intenção deliberada pode coexistir com um aceite anterior.

| Cartão consultado | Ação permitida | Efeito a vigiar |
|---|---|---|
| Parte incompleta | Retomar a mesma transferência com os bytes do arquivo correto e verificar partes existentes | Repetir prefixos não conta como progresso. Uma parte sem confirmação deve ser retransmitida por inteiro. |
| Original fechado, inspeção em curso | Acompanhar a análise | A espera na fila de inspeção entra nas 2 h de P-05. Não consome tentativa de extração. |
| “Aguardando configuração” | Continuar a seleção ou descartar a cópia na mesma conta | Preservar a revisão e o vencimento de P-02. Este envio não entra nos totais de pedidos. |
| Mesmo aceite encontrado | Abrir o protocolo vencedor | Duas cópias equivalentes, inclusive taxas `1/3` e `2/6`, convergem. Conteúdo ou seleção divergentes geram conflito. |
| Envio encerrado sem pedido | Explicar recusa ou abandono e orientar outro envio | Reconciliar primeiro. Não aparecerá aviso de falha de processamento. |

**Contraprova.** Uma aba confirma em 23 h 59 min 59 s após o fim da análise. A outra pede descarte ao completar 24 h. Se o aceite já foi gravado, retornar o pedido vencedor e preservar o original. Na repetição sem aceite anterior, bloquear a confirmação a partir do vencimento. Sob indisponibilidade da base, aguardar reconciliação antes de limpar a cópia.

### 2. Substituir uma tentativa sem perder o pedido

[UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · Davi interrompe a primeira execução depois de alguns PNGs. O titular continua vendo o mesmo protocolo. A geração identifica quem ainda tem autorização para alterar o pedido.

```mermaid
flowchart TB
    A["Fato · tentativa iniciada"] --> B{"H-06 · posse e avanço?"}
    B -->|"Posse vigente"| C["Comando · propor resultado"]
    C --> D["Política · validar posse e ZIP completo"]
    D -->|"Aprovado"| E["Fato · PedidoConcluidoEvent"]
    D -->|"Erro definitivo vigente"| F["Fato · PedidoFalhouEvent"]
    B -->|"Sem avanço até o prazo"| G["Fato · posse invalidada"]
    G --> R["Política · verificar tentativas restantes"]
    R -->|"Há saldo"| T["Comando · reservar nova vaga"]
    T -->|"Nova execução iniciada"| A
    R -->|"Saldo esgotado"| F
    D -->|"Posse já substituída"| S["Política · descartar temporário antigo"]
    F --> V["Consulta · motivo e aviso pendente"]
    E --> Z["Consulta · ZIP e vigência"]
    classDef cmd fill:#dbeafe,color:#15264c,stroke:#2651a8
    classDef fato fill:#ffedd5,color:#542408,stroke:#ba5318
    classDef pol fill:#f3e8ff,color:#42125b,stroke:#7e22ce
    classDef vista fill:#dcfce7,color:#103c25,stroke:#15803d
    classDef risco fill:#fee2e2,color:#7f1d1d,stroke:#b91c1c
    class C,T cmd
    class A,E,F,G fato
    class D,R,S pol
    class V,Z vista
    class B risco
```

Para o ensaio, simular 59 s e depois 60 s consecutivos sem avanço com o serviço disponível. Na marca de 60 s, a geração antiga perde o direito de publicar ou falhar, inclusive entre inspeções do supervisor. Leitura, validação ou compactação com trabalho efetivo contam como avanço mesmo sem produzir novos PNGs.

Iniciar até três tentativas no total, preservando o contador após reinício. Fila, reserva sem início e duplicação de mensagem não consomem tentativas. Na falha recuperável, liberar a vaga anterior, preservar o original e retomar o mesmo pedido. Um defeito definitivo comprovado encerra o pedido sem exigir três tentativas. Enviar sucesso e falha antigos enquanto a substituta ainda trabalha. Ambos devem deixar o pedido e o aviso intactos.

### 3. Preservar a falha e recuperar o aviso

[UC-08](../../planejamento/fase5/casos-de-uso.md#uc-08) e [UC-10](../../planejamento/fase5/casos-de-uso.md#uc-10) · Um dos vídeos de Nara contém corrupção detectada durante a extração. Pedidos registra a falha definitiva e a obrigação de aviso no mesmo compromisso durável. Não publicar arquivo parcial. O outro vídeo continua normalmente.

```mermaid
sequenceDiagram
    actor N as Nara
    participant P as Pedidos
    participant A as Avisos
    participant M as Canal de e-mail
    P->>P: Registrar PedidoFalhouEvent e obrigação
    P-)A: pedido.falhou.v1
    A->>A: Gravar aviso lógico antes do ACK
    A->>P: Resolver destino vigente
    A->>M: Entregar aviso
    M-->>A: Canal indisponível
    N->>P: Consultar o pedido
    P-->>N: Falhou, motivo e aviso pendente
    alt Canal recuperado durante a retenção
        A->>P: Revalidar destino e prazo
        A->>M: Tentar de novo com o mesmo ID lógico
        M-->>A: Envio aceito
        A->>A: Registrar AvisoConfirmadoEvent
        A->>P: Confirmar aviso por HTTP interno
        N->>P: Consultar a situação do aviso
        P-->>N: Falhou, aviso confirmado
    else Histórico expirado
        A->>A: Encerrar entrega e descartar os dados
    end
```

O aviso informa protocolo, categoria segura e orientação para entrar no histórico. Omitir nome do vídeo, imagens, links públicos e dados técnicos. O provedor pode aceitar a mensagem e perder a resposta. Uma obrigação lógica por pedido não garante entrega física única nem leitura. O exercício usa uma caixa de teste, sem destinatários reais.

```mermaid
stateDiagram-v2
    [*] --> Pendente: falha vigente registrada
    Pendente --> Pendente: canal indisponível
    Pendente --> Confirmado: canal aceitou dentro do prazo
    Pendente --> Expirado: fim do histórico
    Confirmado --> [*]
    Expirado --> [*]
```

### 4. Trocar de sessão e iniciar uma nova intenção

[UC-01](../../planejamento/fase5/casos-de-uso.md#uc-01), [UC-09](../../planejamento/fase5/casos-de-uso.md#uc-09) e [UC-10](../../planejamento/fase5/casos-de-uso.md#uc-10) · Nara sai. Limpar da interface o rascunho, as referências da conta e o acesso local à prévia. Preservar o arquivo no dispositivo. Uma resposta atrasada da primeira sessão não pode preencher a tela da próxima pessoa. Negar acesso ao protocolo e ao ZIP alheios, inclusive por link direto. A nova sessão da mesma titular reencontra os pedidos e os envios pendentes ainda válidos.

Em F2, “Ajustar extração” na falha ou “Nova extração” no ZIP vencido recupera trecho, modo e taxa. Nara seleciona o arquivo novamente. Uma fonte de 15 FPS não aceita a escolha anterior de 60 imagens/s. Pedir correção, validar os parâmetros e criar nova referência no envio. Somente um novo aceite dá outro protocolo. P-04 preserva o desfecho e o aviso anteriores.

### 5. Encerrar o direito e comprovar a remoção

[UC-11](../../planejamento/fase5/casos-de-uso.md#uc-11) · O relógio do servidor governa a vigência. Conferir o instante imediatamente anterior e o instante exato de cada vencimento. A tarefa de limpeza pode rodar depois do corte de acesso. Em F1 e F2, comprovar cada remoção no armazenamento, inclusive versões e resíduos de transferências.

| Objeto | Marco do relógio | Ao vencer | Evidência |
|---|---|---|---|
| Transferência incompleta | 5 min sem byte inédito | Abandonar e limpar resíduos em até 1 h | Parte avançando aos 4 e 8 min sobrevive. Repetir os mesmos bytes não prorroga. |
| Análise | 2 h após fechamento durável | Encerrar sem aceite após reconciliação e limpar em até 1 h | Parecer tardio não reabre o envio. |
| Escolha pendente | 24 h após a análise | Impedir novo aceite, reconciliar e limpar cópia sem uso em até 1 h | Visitar planos, editar e autenticar outra vez não renovam a janela. |
| Original e temporários | Até 1 h após o desfecho ou encerramento da cópia excedente | Verificar a remoção de cada versão sem uso | O coletor não elimina um original de pedido ainda em curso. |
| Resultado | 24 h após conclusão | Bloquear nova leitura, retirar link e descontar o ZIP. Remover em até 1 h. | Preservar “Concluído · Expirado”. Uma indisponibilidade transitória antes do prazo preserva o total. |
| Histórico | 7 dias após o desfecho | Retirar da consulta e eliminar vínculos de repetição e avisos remanescentes | Restaurar o canal depois do prazo não deve disparar mensagem. |

## Alternativas após F2

Exercícios condicionais do [roadmap](../../planejamento/fase5/roadmap.md). Nenhum acrescenta uma autorização implícita de guarda aos fluxos anteriores.

| Opção | Fato que justificaria a extensão | Contraexemplo a testar |
|---|---|---|
| [F3 · Reuso](../../planejamento/fase5/roadmap.md#f3) | O titular autorizou novos usos e obteve o primeiro aceite. Uma referência nova pode apontar à mesma versão privada até 24 h desde a primeira análise. | Revogar ou vencer durante outra confirmação. Bloquear novos usos, recuperar o protocolo de um aceite já gravado e proteger cada pedido aceito. |
| [F4 · Mapa](../../planejamento/fase5/roadmap.md#f4) | Bia precisa identificar quais instantes remetem ao mesmo PNG. | Vencer o ZIP e consultar o índice sem conservar o original. Eliminar o mapa ao fim do histórico. |
| [F5 · Biblioteca](../../planejamento/fase5/roadmap.md#f5) | A pessoa escolheu guardar um original sob cota própria, independentemente do histórico dos pedidos. | Uma exclusão disputa com nova extração. Bloquear novos acessos, liberar cota uma vez e remover bytes após o último uso protegido. A restauração não reativa a autorização revogada. |

## Como conferir

Os [cenários de aceite](../../requisitos/fase5/cenarios-de-aceite.md) separam as provas. CA-08, CA-11 e CA-20 cobrem identidade e repetição. CA-09, CA-10 e CA-13 conferem concorrência e recuperação. CA-12 e CA-14 distinguem a falha do aviso. CA-15 e CA-16 verificam os relógios. No [ensaio de capacidade](../../qualidade/estrategia-testes.md), comparar as marcas e os protocolos além dos totais. Uma saída duplicada e outra ausente podem conservar a soma.
