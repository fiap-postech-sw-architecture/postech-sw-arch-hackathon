# Linguagem ubíqua do FIAPX Frames

[Planejamento](../docs/planejamento/fase5/README.md) · [Contextos](../docs/arquitetura/mapa-contextos.md) · [Histórias](../docs/planejamento/fase5/descoberta.md)

Vocabulário proposto para conversas, interface, contratos e código. Termos de negócio em português. Identificadores sem acentos. Um termo novo entra aqui com exemplo e cenário antes de chegar ao código. Os nomes em inglês identificam padrões técnicos, como `Repository` ou `Port`.

| Termo | Identificador proposto | Significado e teste de fronteira |
|---|---|---|
| Conta | `Conta` | Vínculo entre emissor e sujeito autenticado. Dois cadastros que compartilham um e-mail não passam a compartilhar pedidos. |
| Titular da conta | `Titular` | Pessoa autorizada a operar uma conta. Uma pessoa filmada pode ser titular de dados pessoais sem ter conta. |
| Sessão | `Sessao` | Acesso revogável no navegador. Encerrar sessão não cancela trabalho aceito. |
| Rascunho | `Rascunho` | Arquivo e escolhas locais da aba. Comparar planos preserva esses valores e trocar de conta os elimina. A limpeza da tela mantém o envio pendente no servidor para o titular. |
| Aguardando configuração | `AguardandoEscolha` | Envio já analisado no servidor que ainda depende da pessoa. Aparece em “Meus pedidos” com o vencimento. O titular pode continuar sem transmitir os bytes outra vez. Não entra nos totais de pedidos. |
| Referência de envio | `ReferenciaEnvio` | Intenção recuperável na conta, antes de existir pedido. Reenviar deliberadamente requer outra referência. |
| Envio | `Envio` | Transferência de um original. Pode terminar recusada, abandonada ou usada por um pedido. Uma referência pode ter transferências concorrentes. |
| Parte | `Parte` | Faixa de bytes com número, tamanho e integridade conferida. Repeti-la não duplica o progresso. |
| Original | `Original` | Versão imutável de todos os bytes do vídeo. Um trecho de 15 s não reduz o tamanho de entrada. |
| Análise | `Analise` | Evidência da faixa escolhida, dimensões, base de tempo, duração e integridade do original. Pode corrigir uma prévia local. |
| Trecho | `Trecho` | Intervalo de apresentação fechado no início e aberto no fim. De 5 até 15 s exclui 15. |
| Quadro de origem | `QuadroFonte` | Unidade de apresentação identificável da faixa. Dois quadros visualmente iguais podem ter índices distintos. |
| FPS da fonte | `FrequenciaFonte` | Cadência da mídia. Para fonte variável, consultar os instantes em vez de inferir disponibilidade da média. |
| Taxa de captura | `TaxaCaptura` | Fração positiva de imagens por segundo. `2/6` e `1/3` são a mesma taxa. |
| Modo | `ModoCaptura` | `Centro` ou `Periodico`. Em 2 s, centro escolhe 1 s e periódico a `1/3` escolhe 0 s. |
| Seleção | `Selecao` | Trecho, modo e taxa efetiva quando periódica. A frequência define os instantes a consultar. |
| Amostra | `Amostra` | Sequência ordenada de instantes e quadros de origem. Salvar um PNG por quadro de origem na ordem da primeira captura. |
| Captura pulada | `omitidas` | Instante que seleciona um quadro já incluído na amostra. Contar essas ocorrências e avisar a pessoa. Quadros diferentes com pixels idênticos continuam distintos. |
| Plano | `Plano` | Conjunto de limites aplicável na confirmação. Só Essencial está disponível. |
| Previsão | `PrevisaoZip` | Aproximação distinguível de bytes verificados. Uma previsão ausente não significa zero. |
| Aceite | `Aceite` | Commit recuperável que vincula conta, original, referência e seleção a um pedido. Difere do aceite de uma história pela equipe. |
| Pedido | `Pedido` | Solicitação aceita identificada por protocolo. Antes do aceite há apenas envio. |
| Protocolo | `PedidoId` | Identificador do pedido, independente do nome do arquivo. Conhecê-lo não autoriza acesso. |
| Fila | `Fila` | Espera por capacidade. Faz parte da apresentação do estado recebido ou da retomada em processamento. |
| Reserva | `Reserva` | Direito temporário de iniciar trabalho em uma vaga. Expirar sem começar não gasta tentativa. |
| Tentativa | `Tentativa` | Trabalho iniciado que conta para o orçamento de recuperação. Há até três no ensaio. |
| Execução | `Execucao` | Posse vigente do trabalho sob uma geração. Uma execução antiga nunca publica pelo sucessor. |
| Avanço | `Avanco` | Progresso verificável de uma etapa. Sinal de vida sem trabalho não renova o prazo. |
| Desfecho | `Desfecho` | Conclusão ou falha definitiva. Depois dele o processamento não reabre. |
| Resultado | `Resultado` | ZIP único, privado, verificado e publicado. Um arquivo temporário ainda não é resultado. |
| Vigência | `Vigencia` | Intervalo em que novo download é autorizado. Um pedido pode estar concluído com ZIP expirado. |
| Histórico | `Historico` | Visão individual de pedidos aceitos. A tela pode combinar envios em curso sem contá-los como aceitos. |
| Aviso de falha | `AvisoDeFalha` | Comunicação lógica por pedido falho. Confirmação do canal não prova leitura. |
| Descarte | `Descarte` | Remoção das cópias e vínculos no prazo. Ocultar o link é apenas controle de acesso. |

## Estados do vocabulário

- `StatusEnvio` distingue `Transferindo`, `Analisando`, `AguardandoEscolha`, `Vinculado`, `Recusado` e `Abandonado`. “Sem confirmação” é conhecimento incompleto do cliente, resolvido por consulta.
- `StatusPedido` assume `Recebido`, `Processando`, `Concluido` ou `Falhou`. “Preparando ZIP” é etapa de processamento. “Expirado” qualifica a vigência.
- `StatusAviso` assume `Pendente`, `Confirmado` ou `Expirado`. Depois da retenção não há consulta ao aviso.
- `InspecionarEnvio` e `ExtrairImagens` são comandos. `PedidoAceitoEvent`, `PedidoConcluidoEvent`, `PedidoFalhouEvent` e `AvisoConfirmadoEvent` registram fatos. A [oficina de eventos](../docs/arquitetura/event-storming/README.md) explica os emissores e consumidores.
