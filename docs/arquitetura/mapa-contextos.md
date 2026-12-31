# Mapa de contextos e fronteiras de mudança

[Arquitetura](README.md) · [Linguagem ubíqua](../../ddd/glossario.md) · [Modelo tático](modelo-dominio.md)

Nas [histórias de domínio](../planejamento/fase5/descoberta.md), “vídeo enviado” pode significar transferência completa, pedido aceito ou resultado pronto. O projeto-base comprimia esses momentos numa única chamada. O modelo distingue os três compromissos.

| Contexto delimitado | Tipo e dono | Vocabulário próprio | O que deixa de fora |
|---|---|---|---|
| Pedidos | Principal. Serviço Pedidos | Envio, referência, aceite, seleção, plano contratado, vaga, tentativa, desfecho, resultado, histórico | Qual codec abrir, como o usuário prova identidade, entrega SMTP |
| Extração | Principal. Serviço Extração | Faixa, base de tempo, quadro de origem, amostra, PNG, manifesto de integridade | Titular, planos comerciais, e-mail, histórico, autorização de publicação |
| Avisos | Suporte. Serviço Avisos | Aviso de falha, canal, tentativa de entrega, confirmação | Decidir a falha, acessar vídeo, renovar a validade |
| Identidade | Genérico. Provedor externo | Conta, credencial e sessão de identidade | Pedidos, contagem de ZIPs, regra de negócio |

O catálogo estático de planos é política de Pedidos. A partir da contratação real, a equipe terá de analisar preço, direito de uso, inadimplência e concessão antes de decidir por outro contexto. A infraestrutura de objetos, o agendador e a interface não viram contextos por terem processos próprios.

```mermaid
flowchart TB
    I["Identidade · fornecedor"] -->|"OIDC · tradução na borda"| P["Pedidos · cliente de identidade"]
    P -->|"Contrato publicado · pedido e prazo"| E["Extração · cliente do protocolo"]
    E -->|"Análise e manifesto · tradução"| P
    P -->|"PedidoFalhou v1"| A["Avisos · cliente do evento"]
    A -->|"Confirmação por ID"| P
    SMTP["Canal SMTP"] -->|"Resposta traduzida"| A
```

| Relação | Direção da dependência e defesa |
|---|---|
| Identidade e Pedidos | O provedor é upstream. O adaptador anticorrupção traduz `iss` e `sub` na conta local. O caso de uso recebe o titular autenticado. Tokens e nomes do provedor ficam na borda. |
| Pedidos e Extração | O protocolo de trabalho é um serviço aberto interno, com linguagem publicada por Pedidos. Extração traduz a seleção para seu plano temporal. No retorno, Pedidos é cliente do contrato de análise e valida o manifesto. A equipe negocia as duas mudanças em conjunto. As duas direções de dados não criam dependência circular de módulos. |
| Pedidos e Avisos | Pedidos publica o fato da falha. Avisos controla a sua entrega. O retorno atualiza a projeção de aviso por pedido, sem poder modificar o desfecho. O contato é resolvido sob autorização somente no momento de enviar. |
| Avisos e SMTP | Adaptador próprio traduz aceitação do canal, indisponibilidade e resposta incerta. A mensagem usa categoria segura e protocolo. |

## Onde aplicar padrões

1. Cada serviço mantém `dominio/`, `aplicacao/`, `interfaces/` e `infraestrutura/`. A aplicação orquestra casos de uso e depende de portas. Entidades puras decidem transições. Mapeamento SQLAlchemy, AMQP, S3, relógio, FFmpeg e SMTP ficam fora do domínio.
2. Pedidos tem `PedidoRepository`, `EnvioRepository` e consultas próprias da lista com titular obrigatório. A aplicação compõe `UnitOfWork`, `OriginalPort`, `RelogioPort` e `PublicacaoPort`. A lista consulta a mesma base com projeção específica. Não há réplica de leitura no caminho da confirmação incerta.
3. Em Extração, `Amostrador` é função pura sobre tempos racionais. `DecodificadorPort` e `GravadorZipPort` separam a regra temporal das bibliotecas nativas. O supervisor tem credencial de transporte. O subprocesso decodificador trabalha sem rede.
4. Em Avisos, `AvisoDeFalha` decide se pode tentar e confirmar. `CanalPort` permite Mailpit no laboratório e um provedor externo depois. Um relógio controlável prova as bordas de retenção.
5. O monorepo compartilha contratos de fio, infraestrutura de testes e material operacional. Nenhum serviço importa entidade, sessão SQL ou DTO interno de outro. O teste de arquitetura bloqueia dependência do domínio para frameworks, acesso direto à base vizinha e chamadas entre adaptadores que contornem o caso de uso.

## Ensaiar a fronteira

O produtor envia uma versão anterior de uma mensagem enquanto o consumidor novo roda. Campos adicionais compatíveis não alteram a seleção. Versão principal desconhecida vai para quarentena antes de adquirir trabalho. Mudança incompatível ganha rota nova, leitor duplo temporário, telemetria de consumo e remoção após drenar mensagens antigas. Um contrato falho impede promoção da imagem. A separação só vale o seu custo se for possível atualizar o decodificador, parar o SMTP ou escalar a API sem reconstruir o domínio dos demais.
