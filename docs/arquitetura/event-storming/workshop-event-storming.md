# Workshop de Event Storming · Quando o FIAPX Frames assume o pedido?

[Quadro da oficina](README.md) · [Fluxo 1](fluxo-1-ciclo-pedido.md) · [Fluxo 2](fluxo-2-recuperacao-e-descarte.md) · [Mapa de contextos](../mapa-contextos.md)

Simulação de levantamento. Participantes, diálogos e incidentes são fictícios. O [enunciado](../../requisitos/fase5/desafio-tech-fase-5.md) menciona investidores interessados em enviar um vídeo e baixar o ZIP. A equipe criou o [cenário e as entrevistas](../../requisitos/cenario-e-entrevistas.md) para ensaiar a conversa sobre o piloto. Nenhum resultado de teste ou intenção real de investir decorre desta oficina.

## Participantes

Eva, fundadora, conduz a demonstração. Cora registra no quadro aquilo que uma pessoa conseguiria verificar por teclado, pela tela ou pelo resultado baixado. A cada rodada, outra pessoa tenta derrubar a interpretação do grupo.

| Participantes do exercício | O que trazem para a mesa |
|---|---|
| Lia, Caio e Bia | Aula de duas horas, lance de dois segundos e vídeo de celular com instantes irregulares. Conferir o que o ZIP deveria conter. |
| Rui e Nara | Rede interrompida, arquivos homônimos e computador compartilhado. Reconhecer a conta e o pedido corretos. |
| Joana, investidora-anjo | Fazer pessoalmente duas extrações e reconhecer uma falha com a aba fechada. Usa uma conta comum de teste. |
| Miguel, investidor do fundo semente | Distinguir despesa por tentativa do custo de entregar um ZIP útil, inclusive sob pico. |
| Helena, compradora de uma escola | Verificar se quem prepara as aulas consegue concluir a tarefa sem depender de um técnico. |
| Ivo, Davi, Cris e Sol | Conferir seleção temporal, recuperação, orientação de suporte e descarte dos arquivos. |
| Tomás, instrutor gravado | Identificar o impacto da retenção para quem aparece no vídeo mesmo sem conta. |

A fala sobre custos orienta uma decisão externa de piloto. Nenhum participante ganha acesso aos vídeos de outro por comprar, investir, operar ou prestar suporte.

## Método

A oficina segue os dez passos progressivos da [fase 1](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p1/blob/a98ec2e7cb2785e98c42de381d4400a7ca4faf6a/docs/arquitetura/event-storming/workshop-event-storming.md), baseados em Event Storming de Alberto Brandolini. Os cartões descrevem fatos do negócio antes de escolher contratos. Para repetir a dinâmica, usar o [roteiro de 75 minutos](README.md#oficina-de-75-minutos) e as [seis histórias editáveis](../domain-storytelling/README.md).

### Legenda

| Cor | Cartão | Pergunta de identificação |
|---|---|---|
| Laranja | Fato ou evento | O que aconteceu, em palavras que a pessoa reconhece? |
| Azul | Comando | O que alguém pediu para fazer? |
| Amarelo claro | Ator | Quem tem essa intenção? |
| Amarelo | Agregado | Quem pode aceitar ou rejeitar a mudança? |
| Verde | Modelo de leitura | Que informação falta para decidir? |
| Lilás | Política | Ao ocorrer esse fato, o que fazer automaticamente? |
| Vermelho | Ponto de atenção | Em que situação a regra pode falhar? |
| Rosa | Sistema externo | Quem está além da fronteira de decisão? |

## Passo 1. Brainstorming de eventos

Eva interrompe a demonstração quando o envio atinge 100%. Rui considera que já pode fechar a aba. Joana procura o protocolo. Davi interrompe a rede antes de a tela receber uma resposta. O grupo escreve cartões independentes e só depois discute a ordem.

| Autor do cartão | Fatos registrados |
|---|---|
| Rui | A última parte chegou. A conexão caiu. A referência foi recuperada. |
| Joana | O pedido apareceu na conta. Outro vídeo começou a ser processado. |
| Lia | O ZIP previsto excedeu o limite. A taxa foi reduzida pela titular. |
| Caio e Ivo | O centro foi selecionado. O primeiro quadro apareceu no outro pedido. |
| Bia | O mesmo quadro cobriu dois instantes. Uma captura foi pulada. |
| Nara e Sol | A sessão foi encerrada. A outra conta entrou. A autorização para baixar venceu. |
| Davi | A tentativa parou de avançar. A posse foi substituída. Chegou um resultado atrasado. |
| Cris | O pedido falhou. O canal de e-mail confirmou o envio mais tarde. |
| Miguel e Helena | Houve nova tentativa. A professora conseguiu usar o ZIP. |

Cora separa “a professora conseguiu usar o ZIP” para observar numa tarefa de validação. Um download completo, sozinho, não prova que as imagens serviram à aula. A queda da conexão explica o que Rui sabe. O estado do pedido precisa ser consultado.

## Passo 2. Linha do tempo

Dois arquivos chamados `amostra.mp4` ocupam pistas diferentes. A pessoa esconde um dos cartões e pede a outra que explique qual promessa permanece de pé. No exemplo, B é aceito depois de A e termina antes.

```mermaid
flowchart TB
    subgraph AA["Pedido A · resposta perdida"]
        direction LR
        A1["Original recebido"] --> A2["Pedido A aceito"] --> A3["Tentativa substituída"] --> A4["ZIP A concluído"]
    end
    subgraph BB["Pedido B · outra referência"]
        direction LR
        B1["Original recebido"] --> B2["Pedido B aceito"] --> B3["Falha definitiva"] --> B4["Aviso confirmado"]
    end
    A2 -. "antes de" .-> B2
    B3 -. "antes de" .-> A4
    classDef fato fill:#ffedd5,color:#542408,stroke:#ba5318
    class A1,A2,A3,A4,B1,B2,B3,B4 fato
```

Se B for recusado durante a análise, retirar da pista o aceite, a falha do pedido e o aviso. Se a fila parar após o aceite, preservar o protocolo e recolocar apenas o trabalho que falta.

## Passo 3. Pontos de atenção

Ler cada linha junto da respectiva [jornada](../../requisitos/levantamento-de-requisitos.md) e dos [cenários de aceite](../../requisitos/fase5/cenarios-de-aceite.md). Os cartões vermelhos marcam riscos a exercitar, inclusive quando a regra de produto já foi aprovada.

| Cartão | Pergunta de contestação | Decisão e teste de fronteira |
|---|---|---|
| H-01 · J-01, Lia | Se o tamanho continua desconhecido, preciso comprar um plano? Posso voltar amanhã? | P-02 e P-03. Com fonte e seleção validadas, explicar o risco e pedir confirmação sem convite comercial. Retomar antes de 24 h desde a análise. CA-16, CA-19, CA-21. |
| H-02 · J-02, Caio | Dois pedidos de uma foto geram a mesma imagem? | Em 2 s a 12 FPS, centro dá quadro 12. Periódico a `1/3` dá quadro 0. Limitar a taxa à fonte. CA-05, CA-18. |
| H-03 · J-03, Bia | Duas imagens iguais provam que perdi um instante? | P-01. Distinguir o mesmo quadro de dois quadros distintos visualmente iguais. Alertar sobre omissões. Verificar marca e ordem em CA-05. |
| H-04 · J-04, Rui | Falta resposta. Devo mandar tudo de novo? | Consultar a referência na conta. P-05 limita a análise antes do aceite. Um compromisso já firmado permanece. CA-11, CA-16, CA-20. |
| H-05 · J-05, Nara | A próxima pessoa pode abrir meu resultado? A falha apagou meu corte? | Bloquear a conta alheia. P-04 preserva parâmetros para outro envio. Separar vencimento, falha e indisponibilidade. CA-08, CA-12, CA-14, CA-15. |
| H-06 · Operação | Uma execução antiga termina primeiro. Vale o arquivo dela? | Só a execução vigente pode propor resultado válido. P-06 disciplina nomes e ZIP64. CA-06, CA-09, CA-10, CA-13, CA-19. |
| H-07 · [J-06](../../requisitos/cenario-e-entrevistas.md#j-06), Joana e Miguel | O pico aumentou o custo. Fizemos mais entregas ou mais tentativas? | Usar a mesma carga e reconciliar protocolos, saídas úteis e retenção. Comparar CA-10 e CA-17. Testar economia de reenvio apenas na opção F3. |

## Passo 4. Eventos pivotais

| Fato | Antes | Depois |
|---|---|---|
| Original fechado de forma durável | Transferência pode ser retomada com verificação das partes | Inspeção tem prazo próprio. Ainda pode haver recusa. |
| Análise encerrada com escolha pendente | Serviço inspeciona o original | Titular pode continuar ou descartar a cópia. Ainda não há protocolo. |
| `PedidoAceitoEvent` | A referência identifica a intenção | O serviço deve levar o pedido a um único desfecho, mesmo se o navegador sair. |
| `PedidoConcluidoEvent` | O arquivo temporário não pode ser baixado | O titular pode baixar o resultado verificado enquanto vigente. |
| `PedidoFalhouEvent` | Pode restar recuperação automática | O titular recebe orientação. Existe uma obrigação de aviso. |
| `AvisoConfirmadoEvent` | Aviso pendente | O canal confirmou o envio. A leitura pela pessoa permanece desconhecida. |

## Passo 5. Comandos

O grupo volta na linha do tempo e pergunta o que levou a cada fato. “Consultar meus pedidos” lê informações. “Confirmar a seleção” pode criar o compromisso.

```mermaid
flowchart TB
    A("Ator · titular") --> C["Comando · enviar original"]
    C --> E["Fato · original fechado"]
    E --> P["Política · pedir inspeção"]
    P --> I["Comando · InspecionarEnvio"]
    I --> V["Consulta · prévia corrigida"]
    V --> H{"H-01 · previsão do ZIP?"}
    H -->|"Incerta"| R["Comando · confirmar risco da revisão"]
    H -->|"Dentro do limite"| S["Comando · confirmar seleção"]
    H -->|"Acima do limite"| X["Comando · ajustar seleção"]
    X --> V
    R --> S
    S --> G["Agregados · Envio e Pedido"]
    G --> F["Fato · PedidoAceitoEvent"]
    classDef ator fill:#fefce8,color:#422006,stroke:#a16207
    classDef cmd fill:#dbeafe,color:#15264c,stroke:#2651a8
    classDef fato fill:#ffedd5,color:#542408,stroke:#ba5318
    classDef pol fill:#f3e8ff,color:#42125b,stroke:#7e22ce
    classDef vista fill:#dcfce7,color:#103c25,stroke:#15803d
    classDef risco fill:#fee2e2,color:#7f1d1d,stroke:#b91c1c
    classDef agregado fill:#fde68a,color:#422006,stroke:#a16207
    class A ator
    class C,I,R,S,X cmd
    class E,F fato
    class P pol
    class V vista
    class H risco
    class G agregado
```

Este recorte acompanha uma revisão solicitada ao titular, com arquivo e trecho válidos. Se a seleção já tiver sido autorizada e continuar válida sem divergência nem alerta pendente, o fluxo pode aceitar sem nova interação. O agendador reserva a vaga antes de emitir `ExtrairImagens`. A conclusão depende da conferência em Pedidos.

## Passo 6. Políticas

| Quando | Resposta automática | Efeito proibido |
|---|---|---|
| A seleção muda | Recalcular teto, amostra, capturas puladas e previsão. Invalidar a autorização anterior do risco. | Aumentar o prazo de escolha ou abaixar a taxa por conta própria |
| A confirmação se perde | Reconciliar pela conta e referência | Criar outra intenção sem decisão da pessoa |
| O pedido aguarda vaga | Preservar o original e a posição de trabalho recuperável | Gastar tentativa antes de iniciar |
| A execução para de avançar | Invalidar a posse vencida. Retomar se houver saldo ou registrar falha definitiva. | Publicar pela execução anterior |
| A falha é definitiva | Registrar a obrigação de aviso com a falha. Repetir o contato enquanto vigente. | Reprocessar o vídeo para repetir o e-mail |
| Vence o direito de baixar | Bloquear nova abertura e programar descarte | Trocar uma conclusão por falha |

## Passo 7. Modelos de leitura

| Leitura | Informação decisiva | Próxima ação |
|---|---|---|
| Prévia | Tamanho do original, duração, trecho, modo, teto, instantes, PNGs, omissões e estimativa ou incerteza | Ajustar, comparar planos ou confirmar |
| Envios pendentes | Referência, atividade, revisão e vencimento da escolha | Continuar ou descartar. Não somar aos pedidos aceitos. |
| Meus pedidos | Protocolo, referência, ordem de aceite, situação, totais e validade | Distinguir homônimos e abrir o pedido correto |
| Ver status | Etapa, progresso mensurável, contagem, falha, orientação, situação do aviso ou prazo | Baixar, ajustar ou voltar mais tarde |

Cris tenta orientar Rui com apenas o nome do arquivo e falha no exemplo homônimo. Rui consulta a referência na própria sessão, identifica o protocolo e volta a acompanhar o pedido. Ninguém precisa abrir o original em nome dele.

## Passo 8. Sistemas externos

```mermaid
flowchart LR
    U["Titular"] --> I["Identidade"]
    I -->|"Emissor e sujeito"| P["Pedidos"]
    P -->|"Versões privadas"| O["Armazenamento"]
    P -->|"Comandos"| E["Extração"]
    E -->|"Acesso limitado à execução"| O
    E -->|"Parecer e manifesto"| P
    P -->|"Falha definitiva"| A["Avisos"]
    A -->|"Confirmação"| P
    A -->|"Entrega enquanto vigente"| M["Canal de e-mail"]
    classDef fora fill:#fce7f3,color:#831843,stroke:#be185d
    classDef ator fill:#fefce8,color:#422006,stroke:#a16207
    class I,O,M fora
    class U ator
```

Identidade fornece o vínculo da conta. Armazenamento e canal guardam bytes ou aceitam entregas, sem decidir o estado de um pedido. O broker transporta os comandos `InspecionarEnvio` e `ExtrairImagens` e o fato `PedidoFalhou`. Aceite e conclusão são fatos locais. A confirmação do aviso retorna por HTTP interno durável. Os [contratos de mensageria](../../api/mensageria.md) detalham as rotas e os reconhecimentos.

## Passo 9. Agregados

| Raiz | Decisão indivisível | Disputa encenada |
|---|---|---|
| `Envio` | Registrar partes, fechar o original, avaliar parecer e revisão | Confirmação e descarte simultâneos disputam a mesma custódia |
| `Pedido` | Aceitar uma vez, controlar tentativa, autorizar publicação ou falha | Duas cópias equivalentes da mesma intenção disputam o protocolo |
| `AvisoDeFalha` | Manter a identidade do aviso, controlar tentativa e expiração | Reentrega do evento ocorre enquanto o canal confirma |

No aceite, `Envio` e `Pedido` transferem a custódia na mesma transação de Pedidos. A exceção evita que a limpeza elimine um original prometido. Em Extração, `Amostra` é um valor calculado. Conferir os [invariantes e as transições](../modelo-dominio.md) antes de dividir responsabilidades.

## Passo 10. Contextos delimitados

O grupo testa o [mapa de contextos](../mapa-contextos.md) com quatro perguntas. Se o e-mail parar, Avisos retenta sem alterar um ZIP. Se a cadência variar, Extração calcula os quadros da seleção. Se a sessão mudar, Identidade autentica de novo e Pedidos aplica o isolamento. Se dois resultados disputarem a publicação, só Pedidos pode reconhecer o vencedor. A divisão em três serviços e um provedor externo segue uma [proposta arquitetural](../README.md) sujeita a revisão.

## Resultado do workshop

- Joana ensaia F1 com dois clipes homônimos na própria conta e confere o conteúdo dos dois ZIPs. Repetir com outra conta para demonstrar isolamento. Numa rodada separada, uma falha após o aceite deve gerar aviso mesmo com a tela fechada. Ver [fluxo 1](fluxo-1-ciclo-pedido.md) e [fluxo 2](fluxo-2-recuperacao-e-descarte.md).
- Em F2, Helena pede a Lia que explique a diferença entre bytes enviados e recebidos, a Caio que identifique o instante e a Bia que confira as omissões. Cora registra qualquer intervenção necessária, inclusive ao usar teclado.
- Davi leva a Miguel o [relatório agregado do ensaio](../../requisitos/cenario-e-entrevistas.md#j-06). Comparar recursos por ZIP correto antes e depois da interrupção. Uma rodada sem entrega útil tem custo unitário indefinido. A conversa não exige painel de investidores.

As [regras P-01 a P-06](../../requisitos/fase5/refinamento.md) estão aprovadas. O [roadmap](../../planejamento/fase5/roadmap.md) separa o escopo obrigatório das opções de reuso, mapa e biblioteca. As [entrevistas simuladas](../domain-storytelling/especialistas-de-dominio.md) sugerem perguntas para validação com pessoas. O exercício não altera o compromisso acadêmico.
