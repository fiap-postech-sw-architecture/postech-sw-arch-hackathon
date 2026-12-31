# RFC-005 · De um envio a um ZIP privado

[Índice das decisões](../../README.md) · [Plano da fase](../../../planejamento/fase5/README.md) · [Desenhos C4](../../c4/README.md)

Proposta para revisão técnica e de produto. A referência de escopo é o [design aprovado para planejamento](../../../requisitos/fase5/design-funcional.md), complementado pelas regras da [especificação](../../../requisitos/fase5/especificacao-funcional.md) que ele preserva. Esta RFC descreve o alvo. A aplicação ainda é uma demonstração HTML.

## O compromisso com quem envia

A pessoa deve conseguir fechar o navegador depois de receber um protocolo, voltar no dia seguinte dentro da validade e baixar o ZIP certo. Se o protocolo sumir da tela, a referência deve recuperá-lo. Se um servidor cair, o próximo precisa saber qual vídeo ler, quais instantes capturar e se ainda tem autorização para publicar. Essas três perguntas determinam as fronteiras da solução.

Proponho **um repositório com três serviços implantáveis de forma independente**. Pedidos recebe e protege o trabalho. Extração consome CPU para analisar e transformar. Avisos comunica falhas mesmo com o navegador fechado. O provedor de identidade fica fora do domínio de vídeo. O dado volumoso circula em armazenamento privado. Mensagens transportam identificadores, nunca vídeos.

| Restrição | Resposta do desenho | Evidência que pode refutá-la |
|---|---|---|
| Mesmo nome, mesmo segundo, contas diferentes | ID opaco por envio, ID por pedido e caminho por execução, autorização pelo dono | Troca de uma única marca entre ZIPs em CA-08/09 |
| Milhares de imagens podem caber em um arquivo curto | Linha de tempo racional, geração incremental e contabilização do ZIP completo | Primeira divergência de quadro ou arquivo acima de 4.000.000.000 bytes em CA-05/19 |
| Pico durante uma queda do processamento | Transação de aceite independente dos extratores, outbox e recuperação por varredura | Falta de um dos 20 aceites ou de um desfecho no prazo de CA-10 |
| Um extrator isolado pode voltar depois da substituição | Versão monotônica da execução e destino privado exclusivo | Publicação ou aviso de uma tentativa antiga em CA-13 |
| Técnica não pode inviabilizar a apresentação | Compose para desenvolver. CI publica em cluster kind limpo e roda a jornada sintética | Revisor não consegue repetir instalação e teste a partir de uma revisão |

## Da seleção ao aceite

1. O navegador usa o arquivo local para prévia e um Web Worker para metadados e cálculos. Dados insuficientes exigem permissão antes do envio para análise. O comando explícito de extrair já autoriza transferir o arquivo inteiro. Abrir planos ou mover o controle de frequência não inicia upload. A seleção local permanece na memória da aba.
2. Pedidos cria um envio recuperável por conta e referência. O cliente transmite partes de 8 MiB pela borda autenticada. O adaptador de transferência encaminha o fluxo ao armazenamento, com buffers limitados e sem montar o arquivo na API. Sessões concorrentes usam chaves diferentes, inclusive com a mesma referência. Leitura da lista não disputa o pool de conexões reservado para tráfego de arquivos.
3. Antes de finalizar, o navegador envia os resumos das partes do arquivo selecionado ao [contrato de verificação](../../../api/README.md). O servidor confere a revisão do envio e a correspondência das partes sem devolver os resumos. Nova parte ou troca de arquivo exige nova conferência. Concluídas as partes, Pedidos registra a versão imutável e agenda inspeção via outbox. Uma fila e capacidade próprias impedem que dois filmes longos suspendam novos aceites. O analisador verifica o conteúdo, calcula o resumo dos bytes e descreve a faixa e a linha de tempo. Há uma [RFC de mídia](../../../planejamento/fase5/midia.md) para a escolha do quadro, capturas puladas e ZIP. Uma inspeção preliminar não garante que o último bloco decodifica.
4. O servidor recalcula a seleção. Se houver divergência material, necessidade de autorização ou limite excedido, o titular vê a explicação antes de prosseguir. Uma seleção autorizada e compatível segue sem um segundo clique. Se faltava a escolha, o envio aguarda no estado de prévia. O servidor não converte um upload incompleto em pedido.
5. Pedidos confirma a posse da versão, a validade da análise e a seleção definitiva numa transação curta. Grava pedido, vínculo único de repetição, proteção do original contra limpeza e trabalho pendente. Só depois do commit devolve o protocolo. Não há chamada ao broker ou ao objeto dentro dessa transação. A [regra de concorrência](../../modelo-dominio.md) resolve a disputa com o descarte.
6. Se o objeto foi escrito mas a transação falhou, a referência ainda aponta para o envio. A retomada confirma tamanho, versão e integridade ou refaz a parte incerta. Uma coleta posterior remove cópias órfãs. Após o commit, a perda de uma resposta HTTP ou da fila não autoriza criar novo pedido.

```mermaid
sequenceDiagram
    actor U as Titular
    participant B as Navegador
    participant P as Pedidos
    participant D as PostgreSQL
    participant S as Objetos privados
    participant Q as RabbitMQ
    participant M as Extração
    U->>B: Selecionar trecho e autorizar envio
    B->>P: POST /envios
    P-->>B: 201 com envio e referência
    loop Partes ainda não confirmadas
        B->>P: Parte autenticada
        P->>S: UploadPart
        S-->>P: Confirmação
        P->>D: Registrar avanço e confirmar parte durável
        P-->>B: Bytes confirmados
    end
    B->>P: POST /envios/{id}/verificacoes
    P-->>B: 204 para a versão conferida
    B->>P: POST /envios/{id}/finalizacao
    P->>S: Completar e verificar a versão
    P->>D: Versão e outbox de inspeção
    P-->>B: 202 com local de consulta do envio
    P->>Q: InspecionarEnvio
    Q->>M: ID do envio
    M->>P: Obter tarefa e versão autorizada
    M->>S: Ler versão
    M->>P: Registrar análise
    alt Falta autorização ou houve divergência
        B->>P: GET /envios/{id}
        P-->>B: Prévia para revisão
        B->>P: PUT /envios/{id}/selecao
        P-->>B: Revisão e alertas
        B->>P: POST /pedidos com revisão confirmada
        P->>D: Commit de pedido, vínculo e trabalho
        P-->>B: 201 no primeiro aceite ou 200 na repetição
    else Escolha compatível já autorizada
        P->>D: Commit de pedido, vínculo e trabalho
        B->>P: GET /envios/{id}
        P-->>B: 200 com vínculo e protocolo
    end
    opt Resposta perdida
        B->>P: GET /referencias/{referencia}
        P-->>B: O mesmo protocolo após o aceite
    end
```

## Do aceite à publicação

Pedidos agenda os elegíveis com justiça por conta. Cada uma ocupa no máximo dois lugares, com possibilidade de testar menos vagas físicas globalmente. Dentro de cada conta, o trabalho mais antigo elegível sai primeiro. Selecionar a conta atendida há mais tempo, com desempate por ID. A transação trava a linha de capacidade da conta, reserva uma das duas vagas por prazo curto e grava na outbox o comando de extração. Uma reserva expirada pode ser refeita com outra geração. Esperar uma vaga ou a entrega da mensagem não consome tentativa.

O consumidor livre solicita o início a Pedidos. A posse exige reserva vigente, geração correta, identidade do serviço e capacidade de iniciar a leitura. A transação grava execução, contador e limite de silêncio. A [guarda de vigência](../../modelo-dominio.md#exclusão-mútua-e-publicação) vale a cada operação, inclusive entre varreduras. A partir daí o consumidor confirma ao broker e trabalha. Com isso um vídeo longo não depende de uma mensagem sem confirmação por horas. Há um custo explícito. O banco deve encontrar todo trabalho sem dono e o supervisor deve deixar de aceitar novas mensagens enquanto estiver ocupado. Uma reserva recebida duas vezes concede execução a um único consumidor. Se a resposta se perder, o mesmo consumidor consulta a concessão pelo seu identificador de aquisição. Uma entrega diferente não recebe a credencial da primeira.

```mermaid
sequenceDiagram
    participant P as Pedidos
    participant Q as RabbitMQ
    participant M as Extração
    participant S as Objetos privados
    participant A as Avisos
    P->>Q: ExtrairImagens com reserva
    Q->>M: Entregar
    M->>P: Iniciar enquanto a reserva é válida
    P-->>M: Execução e destino exclusivos
    M-->>Q: ACK após início persistido
    M->>S: Ler o original imutável
    loop Avanço comprovado
        M->>P: Etapa, sequência e unidades
    end
    alt ZIP completo
        M->>S: Concluir versão privada e verificar
        M->>P: Propor publicação com manifesto
        P->>S: Conferir versão, tamanho e integridade
        P->>P: Comparar execução e publicar a referência
    else Falha definitiva
        M->>P: Categoria segura da falha
        P->>P: Gravar falha e outbox juntas
        P->>Q: PedidoFalhou
        Q->>A: Evento por ID
        A->>A: Gravar aviso único antes de confirmar
        A->>P: Solicitar destino vigente
        A->>A: Enviar ao canal de teste
        A->>P: Confirmar envio do aviso
    end
```

A preparação do ZIP ocorre em área privada, com nomes gerados pelo sistema. A permissão de escrita daquela execução não permite substituir um objeto publicado. Um manifesto interno identifica versão, bytes, digest, quantidade de PNGs, capturas omitidas (`omitidas`), seleção e verificação dos PNGs. Não entra no ZIP. Pedidos confere os dados contra o plano e o armazenamento antes do commit condicional. Publicar consiste em registrar o ponteiro de leitura autorizado. Nenhum bucket é aberto e não há cópia de 4 GB no caminho crítico da publicação.

A interface busca o estado por versão, a cada 2 s enquanto houver atividade visível, com espera progressiva em falha, pausa em aba oculta e atualização ao retornar. Encerrar sessão invalida as requisições e o cache local. O download passa por autorização a cada abertura, inclusive nova faixa de bytes. Colocar proxy de arquivos em réplicas separadas do mesmo serviço se os testes mostrarem disputa com o controle. Trocar polling por SSE só se a medição justificar o custo de reconexão e distribuição de eventos.

## Recuperação sob falha

```mermaid
sequenceDiagram
    participant X as Extrator A
    participant P as Pedidos
    participant R as Reconciliador
    participant Y as Extrator B
    X->>P: Iniciar execução 1
    X->>P: Avanço real
    Note over X,P: Perda de comunicação
    R->>P: 59 segundos úteis sem avanço
    P-->>R: Manter execução 1
    R->>P: 60 segundos úteis sem avanço
    P->>P: Invalidar execução 1 e liberar vaga
    P-->>Y: Nova reserva via fila
    Y->>P: Iniciar execução 2
    X->>P: Conclusão ou falha tardia
    P-->>X: Execução substituída
    Y->>P: Propor ZIP verificado
    P->>P: Concluir uma única vez
```

Medir o silêncio em tempo de serviço observável. A cada amostra persistir incremento de tempo saudável, limitado ao intervalo de sondagem. Uma lacuna de monitorização congela a contagem. A retomada exige reconciliação com o executor. Se todo o serviço ficou fora, preservar o orçamento das tentativas ainda não iniciadas e retomar a execução interrompida com geração nova, sem cobrar a indisponibilidade coletiva. Se o serviço está saudável e um consumidor some, o silêncio individual consome o prazo. Aos 60 s úteis a posse já expirou, independentemente da varredura. Sinais de vida vazios não zeram o relógio. Progresso contém avanço em bytes, quadros efetivamente lidos, PNGs, validação ou compactação. Um reinício não zera os contadores.

| Janela de falha | Estado durável | Recuperação esperada |
|---|---|---|
| Recebeu parte e perdeu confirmação | Manifesto de partes ou gravação ainda incerta | Consultar partes, revalidar bytes e repetir só a incerta |
| Finalizou objeto e caiu antes de registrar versão | Chave exclusiva do envio e sessão de upload | Conciliar versão antes de concluir de novo ou limpar |
| Aceitou e o broker parou | Trabalho pendente em PostgreSQL | Retomar publicação confirmada, sem pedir vídeo |
| Broker confirmou e o publicador caiu antes de marcar | Outbox ainda pendente | Republicar com mesmo ID, deduplicar no consumidor |
| Gravou início e morreu antes ou depois do ACK | Execução com prazo | Reentrega consulta a posse, varredura reassume após silêncio real |
| ZIP privado pronto, resposta final perdida | Ponteiro já gravado ou somente objeto de tentativa | Consultar desfecho, repetir mesma confirmação ou coletar órfão |
| Última tentativa falhou e e-mail parou | Falha com aviso pendente | Avisos tenta novamente até expirar o histórico |
| SMTP aceitou e perdeu-se a resposta | Aviso com confirmação incerta | Reconciliar pelo identificador quando possível. Pode haver repetição física |
| Restauração de backup | Cópias possivelmente defasadas | Suspender saída externa, reaplicar expurgos e verificar objetos antes de liberar acesso |

## Limites desta garantia

A promessa de sobrevivência ao pico depende do aceite durável e da capacidade de armazenar o original. Uma indisponibilidade geral da base impede confirmar um novo pedido. A interface distingue uma recusa explícita de um resultado incerto. Perda simultânea de todas as cópias de dados exige um plano de continuidade com risco residual, fora do que um cluster local pode provar. Ver [capacidade e operação](../../../operacao/README.md) e [roteiro dos ensaios](../../../qualidade/estrategia-testes.md).

A separação entre confirmação pelo broker e processamento pelo consumidor segue o [guia do RabbitMQ](https://www.rabbitmq.com/docs/confirms). A publicação repetível segue o [padrão transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).
