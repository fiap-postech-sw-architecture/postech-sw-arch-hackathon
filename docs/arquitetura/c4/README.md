# C4 · FIAPX Frames

[Arquitetura](../README.md) · [Sequências](../rfc/fase5/rfc-005-frames.md) · [Dados](../modelo-dominio.md)

Os desenhos descrevem a proposta. As setas nomeiam a interação e apontam para o serviço chamado ou o destino da informação. Cada quadro refina uma pergunta do anterior.

## Nível 1 · Quem usa o produto

```mermaid
flowchart LR
    T["Titular da conta"] -->|"Escolhe vídeo e trecho, acompanha e baixa"| F["FIAPX Frames"]
    F -->|"Login e encerramento de sessão"| I["Provedor de identidade"]
    F -->|"Aviso de falha definitiva"| E["Serviço de e-mail"]
    E -->|"Orientação sem anexo"| T
    O["Equipe de operação"] -->|"Observa e recupera trabalho"| F
```

Somente o titular acessa o conteúdo do pedido. A operação consulta sinais técnicos e executa procedimentos auditados. Fora da fronteira estão o provedor de identidade e o canal de e-mail. Nenhum plano pago aciona um provedor de cobrança.

## Nível 2 · O que roda separadamente

```mermaid
flowchart TB
    U["Navegador · React e TypeScript"] -->|"HTTPS, cookie e CSRF"| G["Borda · Kong"]
    G -->|"API e streaming"| P["Pedidos · FastAPI e BFF"]
    U -->|"Login redirecionado"| I["Keycloak"]
    P -->|"OIDC"| I
    subgraph Controle
        P --> D[("PostgreSQL de Pedidos")]
        R["Agendador, outbox e coleta de Pedidos"] --> D
    end
    R -->|"Comandos e eventos"| Q["RabbitMQ"]
    Q -->|"Inspeção e extração"| X["Extração · Python, PyAV e FFmpeg"]
    X -->|"Concessão, avanço e resultado"| P
    Q -->|"Falha"| A["Avisos · Python"]
    A -->|"Entrega e repetição"| N[("PostgreSQL de Avisos")]
    A -->|"Destino e confirmação"| P
    A -->|"SMTP"| S["Mailpit ou provedor"]
    P -->|"Partes e download autorizado"| B[("Objetos privados · S3")]
    X -->|"Ler versão e gravar ZIP privado"| B
    R -->|"Coletar por versão"| B
```

BFF é o backend da interface web. Serve a API do navegador e guarda a sessão. O frontend compilado pode ser servido na mesma origem por um servidor estático. Os endpoints internos ficam fora das rotas públicas. Extração tem grupos de processos distintos para inspeção e conversão, com a mesma imagem e filas separadas. Agendador, publicador e coletor são processos do serviço Pedidos. Apenas esse serviço escreve suas tabelas. Telemetria sai por OTLP para o coletor da plataforma, omitido deste quadro.

## Nível 3 · Quem decide e quem executa

```mermaid
flowchart LR
    subgraph Pedidos
        H["Rotas HTTP públicas e internas"] --> C["Casos de uso e controle de acesso"]
        C --> E["Envio e Pedido"]
        C --> U["UnitOfWork e portas"]
        W["Relógio e reconciliação"] --> C
        J["Consultas do titular"] --> V["Read model SQL"]
        H --> J
        U --> AD["Adaptadores de objetos, SQL e outbox"]
    end
    subgraph Extracao["Extração"]
        K["Consumidor"] --> L["Supervisor da tarefa"]
        L --> M["Inspeção e plano temporal"]
        L --> Z["Codificação PNG e ZIP"]
        L --> Y["Validação do resultado"]
    end
    L -->|"Contrato interno"| H
    subgraph Avisos
        F["Consumidor de falha"] --> B["Inbox e AvisoDeFalha"]
        B --> T["Tentativas e confirmação"]
        T --> SMTP["Adaptador SMTP"]
    end
    T -->|"Vigência e destino"| H
```

O diagrama mostra o fluxo em execução. No código, os adaptadores implementam portas definidas pela aplicação. O domínio desconhece HTTP, SQL, AMQP e arquivos. No caminho de consulta, autenticar e determinar o titular no servidor antes de entrar no read model. Testar que o filtro faz parte da consulta, inclusive nas contagens.

## Implantação e zonas de confiança

```mermaid
flowchart TB
    B["Internet ou navegador de teste"] --> K["Ingress TLS · aplicação e identidade"]
    subgraph Cluster["Cluster de demonstração ou ambiente gerenciado"]
        K --> API["Web e Pedidos · réplicas sem sessão local"]
        K --> ID["Identidade"]
        API --> DB["Dados de controle"]
        BG["Processos internos"] --> DB
        BG --> MQ["Broker privado"]
        MQ --> PRE["Análise · capacidade reservada"]
        MQ --> EXT["Extração · grupo de CPU escalável"]
        MQ --> AV["Avisos · rede de e-mail"]
        AV --> DBA["Dados de avisos"]
        PRE --> API
        EXT --> API
        AV --> API
    end
    API --> ST["Armazenamento privado"]
    EXT --> ST
    PRE --> ST
    BG --> ST
    AV --> MAIL["SMTP autorizado"]
```

Em kind, uma falha do host pode parar todo o ambiente. Para produção, distribuir componentes duráveis em domínios de falha independentes, mover bancos e objetos para serviços persistentes e isolar CPU de vídeo dos pods de controle. O desenho lógico mantém os mesmos contratos. Identidade tem banco próprio. A [operação](../../operacao/README.md) detalha como medir capacidade e recuperar o serviço.
