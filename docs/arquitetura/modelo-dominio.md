# Modelo de domínio e persistência

[Arquitetura](README.md) · [Glossário](../../ddd/glossario.md) · [Eventos](event-storming/README.md) · [Contratos](../api/README.md)

## Donos dos invariantes

| Raiz | Objetos internos e decisões | Operações que não podem depender do adaptador |
|---|---|---|
| `Envio` | `Parte`, `Original`, `Analise`. Uma versão final e revisão de seleção por envio | Registrar parte idempotente, concluir transferência, descartar uma análise obsoleta, avaliar o prazo da escolha |
| `Pedido` | `Selecao`, `Plano` congelado, `Tentativa`, `Execucao`, `Resultado` | Aceitar uma vez, iniciar só com vaga, avançar sem regressão, substituir posse, publicar ou falhar uma vez |
| `AvisoDeFalha` | Prazo, identificador lógico, estado de entrega e próxima tentativa | Enviar apenas para falha vigente, manter identidade em retentativa, não confirmar após vencimento |
| `Amostra` | Objeto de valor calculado em Extração com `Trecho` e `TaxaCaptura` | Determinar cada índice por tempo de apresentação. Não precisa de agregado persistido próprio. |

A política de capacidade pertence a Pedidos. Uma linha de controle por conta serializa a distribuição de vagas. A restrição física complementa a regra do domínio. Como exceção localizada ao padrão de uma raiz por commit, o aceite transfere a custódia de `Envio` para `Pedido` na mesma base e transação. Separá-los agora abriria uma janela para o coletor apagar um original já prometido.

## Modelo lógico

```mermaid
erDiagram
    CONTA ||--o{ ENVIO : inicia
    CONTA ||--o{ SESSAO : abre
    ENVIO ||--o{ PARTE : confirma
    ENVIO ||--o| PEDIDO : origina
    CONTA ||--o{ PEDIDO : possui
    PEDIDO ||--o{ EXECUCAO : tenta
    PEDIDO ||--o| RESULTADO : publica
    PEDIDO ||--o| VAGA : reserva
    CONTA ||--o{ VAGA : controla
    PEDIDO ||--o{ OUTBOX : comunica
    AVISO ||--o{ ENTREGA : tenta
    CONTA {
        uuid id PK
        text emissor
        text sujeito
    }
    ENVIO {
        uuid id PK
        uuid conta_id FK
        uuid referencia
        text versao_objeto
        text estado
        bigint revisao
    }
    PARTE {
        uuid envio_id PK,FK
        int numero PK
        bigint bytes
        text digest
    }
    PEDIDO {
        uuid id PK
        uuid conta_id FK
        uuid envio_id FK
        uuid referencia
        text estado
        bigint versao
        bigint geracao
        int tentativas
        bigint quantidade_prevista
        bigint omitidas
    }
    EXECUCAO {
        uuid pedido_id PK,FK
        bigint geracao PK
        int tentativa
        bigint sequencia
    }
    VAGA {
        uuid conta_id PK,FK
        int numero PK
        uuid pedido_id UK
    }
    RESULTADO {
        uuid pedido_id PK,FK
        text versao_objeto
        bigint bytes
        bigint quantidade
        bigint omitidas
        timestamptz vence_em
    }
    AVISO {
        uuid id PK
        uuid pedido_id UK
        text estado
        timestamptz vence_em
    }
```

Diagrama seletivo. As tabelas de Avisos vivem noutra base e mantêm `pedido_id` como referência lógica, sem FK entre serviços. Há outbox também para comandos de envio e confirmação de aviso. Ela admite diferentes tipos de origem sem FK polimórfica. Identidade administra suas próprias tabelas. Um mesmo servidor PostgreSQL no laboratório pode hospedar bases com papéis separados.

| Estrutura | Campos complementares e garantias para a migração |
|---|---|
| Contas e sessões | `unique(emissor,sujeito)`. Identificador de sessão aleatório guardado como digest, emissão, expiração e revogação. Contato associado à conta de teste sob controle de acesso. |
| Envios e partes | Chave de objeto exclusiva, versão, upload multipart, bytes declarados e confirmados, digest de conteúdo, progresso real, validade, plano de análise e revisão. Índice de inatividade por estado. `unique(id,conta_id,referencia)` dá suporte à FK do pedido e permite mais de um candidato por referência. |
| Pedidos | `unique(conta_id,referencia)`, `unique(envio_id)` e `unique(id,conta_id)` para a FK das vagas. FK composta do envio com conta e referência para impedir mistura. Nome original protegido, versão do algoritmo, plano congelado, valores racionais canônicos, quantidade prevista de PNGs, total de capturas puladas (`omitidas ≥ 0`), digest e prazos. Índice `(conta_id,aceito_em DESC,id DESC)` para cursor estável. |
| Vagas e execuções | Chave `(conta_id,numero)` com número 1 ou 2, FK composta para o dono, pedido único, reserva por geração e validade. `unique(pedido_id,geracao)` na execução. Tentativas entre 0 e 3. Apenas uma geração possui o trabalho. |
| Resultados | Exatamente uma linha por conclusão, chave e versão privadas, digest, quantidade positiva, `omitidas ≥ 0`, `1 ≤ bytes ≤ 4000000000`. Antes da publicação, conferir os ordinais selecionados e ambas as contagens contra a análise do pedido. Índice de expiração. No descarte, remover ponteiro e digest da saída e conservar metadados do histórico até o sétimo dia. |
| Trabalho e outbox | ID de mensagem, tipo e versão, agregado, criação, próxima ação, posse temporária e confirmação. Índice parcial por próxima ação pendente. `unique(agregado_id,tipo,geracao)` para cada intenção de despacho. Uma retransmissão preserva o ID. |
| Avisos | `unique(pedido_id)`, inbox por consumidor e ID, entrega, próxima ação, prazo, confirmação e outbox de retorno. A tela de Pedidos mantém o estado projetado do aviso sem consultar a outra base. |
| Coleta | Tarefa por chave, versão e prazo, incluindo sessões multipart incompletas. Registrar tentativas de exclusão e comprovação. Nunca registrar caminho original do usuário como chave. |

Usar `timestamptz` em UTC para fatos e prazos. A API converte para representação com fuso. Tempo do vídeo usa numerador e denominador inteiros, ambos em representação decimal exata. Persistir frações reduzidas, denominador positivo e modo explícito. Fazer os produtos em precisão arbitrária para evitar estouro. Campos que representam bytes ou contagens usam `bigint`.

## Recepção lenta e confirmação de partes

Separar o contador exibido de partes duráveis do relógio de inatividade. Durante a leitura em fluxo, o receptor registra a maior posição inédita por parte e o instante daquele avanço sob a geração atual. Coalescer atualizações frequentes, persistir imediatamente a primeira após ociosidade e arbitrar encerramento e progresso sob a mesma trava. Só uma parte conferida no armazenamento entra no total de bytes confirmados. Repetir o mesmo prefixo ou mandar sinais de vida não renova a janela. Ao retomar, retransmitir do início uma parte ainda não confirmada. Testar CA-16 com avanços aos 4 e 8 min dentro da mesma parte de 8 MiB. Ajustar timeouts de leitura e buffering na borda para preservar essa regra.

## Aceite e repetição concorrente

1. Antes da transação, verificar a versão protegida no armazenamento, tamanho, digest recalculado a partir dos bytes originais e análise correspondente. ETag multipart não substitui digest do conteúdo. Um novo nome não altera a identidade. Não confiar no hash enviado pelo navegador.
2. Em uma transação PostgreSQL, serializar por conta e referência antes de travar a linha do envio, revalidar titular, estado, prazo no relógio da base e revisão. A coleta só marca para exclusão depois de obter a mesma trava. Uma versão marcada não pode ser adotada. Fechar a corrida entre verificação externa e transferência de custódia.
3. Tentar `INSERT ... ON CONFLICT (conta_id, referencia) DO NOTHING RETURNING id`. A operação vencedora grava o pedido, marca o envio vinculado e grava trabalho durável. Registrar o aceite como fato local. A outbox AMQP recebe `ExtrairImagens` quando o agendador reserva a vaga. Um rollback não emite mensagem.
4. Sem linha inserida, ler o vencedor numa nova instrução em `READ COMMITTED`. Comparar digest + comprimento, início, fim, modo e taxa reduzida. Reaplicar a política congelada do vencedor. Mesmo conteúdo devolve o pedido, inclusive após excluir o original. Divergência devolve conflito. A consulta simples da referência não exige reenviar os bytes. Limpar somente a cópia excedente.
5. Ao vencer o histórico, a referência antiga perde utilidade. A interface pede nova intenção. Para não recriar uma solicitação a partir de uma repetição atrasada, emitir referências opacas, exigir vínculo ativo no servidor para abrir outra cópia e exigir candidato válido para primeiro aceite. Abertura de cópia, aceite e expurgo usam a mesma trava transacional por conta e referência, seguida das linhas de envio em ordem de ID. Revalidar existência e vigência sob a trava, inclusive se o coletor atrasou. Invalidar todos os candidatos do vínculo antes de remover a chave única. Encaminhar cópias sem uso à limpeza. Uma análise tardia não pode restabelecer a vigência. Nunca ressuscitar sessões vencidas. A consulta de um vínculo existente tem precedência sobre o vencimento de criação.

## Tabela de transições e guardas

Cada comando valida a origem antes de mutar, aplica a alteração completa e registra eventos no mesmo commit. A ausência de uma linha nesta tabela implica recusa de transição. Repetir o mesmo resultado confirmado devolve o estado gravado sem efeito adicional.

| Origem | Estímulo e guarda | Destino | Efeito autorizado |
|---|---|---|---|
| Sem envio | Registrar candidato válido | Transferindo | Reservar chave e referência |
| Transferindo | Byte inédito da geração vigente, antes do vencimento | Transferindo | Renovar inatividade sem alterar o total confirmado |
| Transferindo | Nova parte verificada sob posse válida | Transferindo | Somar os bytes confirmados uma vez por parte |
| Transferindo | Todas as partes e versão completa | Analisando | Solicitar inspeção |
| Transferindo | Desistência ou 5 min sem bytes novos | Abandonado | Abortar, coletar e oferecer reinício |
| Transferindo, Analisando ou AguardandoEscolha | Entrada definitivamente inválida ou candidato conflitante | Recusado | Explicar e coletar a cópia sem aviso |
| Analisando | Parecer da geração vigente antes do prazo | AguardandoEscolha | Aceitar imediatamente se já autorizado e sem mudança, senão mostrar pendência |
| AguardandoEscolha | Correção de parâmetro ou alerta sem resposta | AguardandoEscolha | Renovar revisão da seleção, sem prorrogar a janela |
| Analisando ou AguardandoEscolha | Desistência ou fim da janela aplicável, após reconciliação | Abandonado | Invalidar a geração e coletar somente a cópia sem uso |
| AguardandoEscolha | Confirmação válida, revisão vigente e primeira inserção | Vinculado e pedido Recebido | Adotar o original e agendar |
| AguardandoEscolha | Mesmo vínculo e conteúdo equivalente | Encerrar cópia como Abandonado | Retornar ID existente e coletar apenas a cópia |
| Recebido ou Processando | Reserva válida, executor pronto e orçamento disponível | Processando | Iniciar tentativa ou retomar geração sem gastar vaga dupla |
| Processando | Sequência crescente, geração válida e avanço real | Processando | Atualizar etapa e relógio |
| Processando | Interrupção recuperável e saldo | Processando | Invalidar posse, recolocar na fila, liberar vaga |
| Recebido ou Processando | Falha irrecuperável comprovada ou tentativas esgotadas | Falhou | Liberar vaga, registrar causa e aviso pendente |
| Processando | Geração válida e ZIP verificado | Concluído | Publicar ponteiro e liberar vaga |
| Aviso ausente | Falha vigente confirmada | Pendente | Deduplicar e agendar contato |
| Pendente | Canal indisponível e prazo vigente | Pendente | Repetir com espera limitada |
| Pendente | Aceite do canal dentro do prazo | Confirmado | Emitir confirmação por ID |
| Pendente | Fim do histórico | Expirado | Suprimir envio e descartar dados |

Segundo o [refinamento](../requisitos/fase5/refinamento.md), P-05 limita a análise a 2 h desde o fechamento durável, inclusive a espera na fila. A espera não consome tentativa de extração. P-02 dá 24 h a partir da análise concluída para confirmar uma escolha pendente, inclusive após correção de taxa. Para registrar o parecer ou confirmar a escolha, reler o estado sob trava e exigir `agora < vence_em` no relógio da base. Na expiração, reconciliar o envio e a referência antes de encerrar. Se a base estiver indisponível, adiar o descarte. Nenhum desses prazos cancela um pedido aceito.

Se o [roadmap](../planejamento/fase5/roadmap.md) avançar para reuso, preservar `unique(envio_id)`. Cada nova intenção terá envio e referência próprios, vinculados à versão imutável do mesmo titular. Antes de liberar essa opção, a coleta deverá conferir todos os vínculos sob trava. O contrato atual permite retomar o mesmo envio.

## Exclusão mútua e publicação

Usar sempre a mesma ordem de trava para capacidade, pedido e execução. O supervisor não mantém transação aberta enquanto lê vídeo. A reserva trava primeiro a conta selecionada, confere as duas vagas e a geração, e grava o comando com prazo. Usar `SKIP LOCKED` apenas para partição de trabalho entre agentes. A [documentação do PostgreSQL](https://www.postgresql.org/docs/current/sql-select.html) ressalta a visão inconsistente que ele produz para leituras gerais.

A posse expira ao completar 60 s úteis sem avanço. Toda operação de avanço, publicação ou falha recalcula a vigência sob trava, inclusive entre duas passagens do supervisor. Ao atingir o limite, invalidar a geração e aplicar a política de retomada antes de considerar o retorno. Uma varredura a cada 10 s pode atrasar o início físico da próxima execução, jamais o fim da autorização anterior. O trecho abaixo ilustra a guarda de publicação após verificar o objeto imutável. A atualização, a inserção de resultado, a liberação da vaga e o evento ficam na mesma transação. A invalidação e a falha disputam a mesma linha. A posse é invalidada incrementando `geracao` no banco, inclusive antes de entregar a substituição.

```sql
UPDATE pedidos
   SET estado = 'Concluido', versao = versao + 1, encerrado_em = clock_timestamp()
 WHERE id = :pedido_id
   AND estado = 'Processando'
   AND geracao = :geracao
   AND execucao_id = :execucao_id
   AND versao = :versao_lida
RETURNING id, encerrado_em;
```

Com zero linhas, reler. Um avanço concorrente da mesma execução permite reavaliar com a nova versão. Posse invalidada só admite descarte do temporário. Um sucesso já gravado com o mesmo manifesto recebe confirmação idempotente. A conta nunca obtém acesso a objetos pela existência física de uma chave. Uma indisponibilidade posterior do download não altera o desfecho.
