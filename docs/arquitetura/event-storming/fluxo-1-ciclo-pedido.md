# Fluxo 1 · Ciclo do pedido de extração

[Event Storming](README.md) · [Legenda dos cartões](workshop-event-storming.md#legenda) · [Fluxo 2 · Recuperação e descarte](fluxo-2-recuperacao-e-descarte.md)

## Atores e situação

Na [rodada fictícia da Escola Travessia](../../requisitos/cenario-e-entrevistas.md#j-06), Joana opera a aplicação como titular de uma conta comum. Ela entrega dois clipes curtos homônimos, sai e volta para conferir as marcas de cada arquivo. A prova de F1 usa o MP4 inteiro a 1 imagem/s. Em F2, Lia, Caio e Bia investigam as escolhas de captura com outros vídeos. Identidade autentica, Pedidos responde pelo aceite e pelo ZIP, Extração inspeciona o vídeo e produz os PNGs.

Usar a [legenda](workshop-event-storming.md#legenda) para distinguir o comando do fato. A intenção “extrair imagens” pode existir enquanto o serviço ainda inspeciona o vídeo. O fato `PedidoAceitoEvent` só existe quando a gravação durável do pedido foi concluída.

## Máquina de estados

```mermaid
stateDiagram-v2
    [*] --> Transferindo: referência criada
    Transferindo --> Analisando: original fechado
    Transferindo --> Abandonado: inatividade ou desistência
    Transferindo --> Recusado: entrada inválida
    Analisando --> AguardandoEscolha: parecer vigente
    Analisando --> Recusado: incompatibilidade definitiva
    Analisando --> Abandonado: desistência ou fim do prazo
    AguardandoEscolha --> AguardandoEscolha: seleção revista
    AguardandoEscolha --> Abandonado: descarte ou fim do prazo
    AguardandoEscolha --> Recusado: candidato conflitante
    AguardandoEscolha --> Vinculado: aceite único
    Vinculado --> [*]
    Recusado --> [*]
    Abandonado --> [*]
```

`Vinculado` encerra o ciclo do `Envio`. A mesma transação cria o `Pedido` em `Recebido`. Se o titular já autorizou a seleção, `AguardandoEscolha` pode ser transitório. Uma cópia excedente equivalente fica `Abandonado` e o titular recupera o protocolo vencedor.

```mermaid
stateDiagram-v2
    [*] --> Recebido: PedidoAceitoEvent
    Recebido --> Processando: primeira tentativa iniciada
    Recebido --> Falhou: impedimento definitivo comprovado
    Processando --> Processando: retomada do mesmo pedido
    Processando --> Concluido: PedidoConcluidoEvent
    Processando --> Falhou: PedidoFalhouEvent
    Concluido --> [*]
    Falhou --> [*]
```

A lista pode mostrar “Na fila” durante a espera por uma vaga e “Preparando ZIP” enquanto a execução trabalha. O horário de validade governa novas aberturas do arquivo concluído. A expiração preserva o desfecho.

## Percurso narrativo

### 1. Autenticar e reconhecer a conta

[UC-01](../../planejamento/fase5/casos-de-uso.md#uc-01) · Joana entra com usuário e senha. A consulta da sessão mostra o plano Essencial. A consulta do histórico contém apenas os pedidos dessa conta. Uma falha de consulta precisa ficar visível para que Joana não confunda indisponibilidade com lista vazia.

### 2. Selecionar, estimar e ajustar

[UC-02](../../planejamento/fase5/casos-de-uso.md#uc-02), [UC-03](../../planejamento/fase5/casos-de-uso.md#uc-03) e [UC-04](../../planejamento/fase5/casos-de-uso.md#uc-04) · Em F1, o perfil curto informa as restrições antes do envio. Em F2, a pessoa escolhe vídeo inteiro ou trecho. A prévia separa o tamanho do original, a contagem de arquivos e o tamanho estimado do ZIP.

| Prova de F2 | Ação | O que confere a escolha |
|---|---|---|
| [HD-01 · Lia](../domain-storytelling/README.md#hd-01) | Mudar uma aula de 2 h de `1` para `1/3`. Abrir planos e voltar. | Com cadência constante compatível, 7.200 instantes passam a 2.400. A estimativa da demonstração cai de 10,8 para 3,6 GB. O vídeo de entrada continua inteiro. |
| [HD-02 · Caio](../domain-storytelling/README.md#hd-02) | Usar o centro e depois `1/3` em 2 s a 12 FPS. Tentar digitar 15 imagens/s. | O centro escolhe 1 s. A taxa periódica escolhe 0 s. Recusar 15, inclusive via teclado, sem alterar a frequência silenciosamente. |
| [HD-03 · Bia](../domain-storytelling/README.md#hd-03) | Em 2 s, usar 2 imagens/s com quadros começando em 0, 1,2, 1,5 e 1,8 s. | Os instantes 0, 0,5, 1 e 1,5 s selecionam A, A, A e C. Prever dois PNGs e avisar de duas capturas puladas, sem pedir confirmação das omissões. |

Acima de 4.000.000.000 bytes previstos, desabilitar “Extrair imagens”, oferecer ajuste e permitir comparar planos. Voltar de “Em breve” preserva o rascunho e o plano. No limite exato, remover o impedimento de tamanho. A previsão incerta segue outro caminho, descrito a seguir.

### 3. Receber o arquivo e confrontar a prévia

[UC-05](../../planejamento/fase5/casos-de-uso.md#uc-05) · Para cada intenção, Joana recebe uma referência antes da transferência. Pedidos registra bytes verificados e fecha o original completo. A resposta de finalização informa que haverá análise. A inspeção precisa produzir o parecer da versão certa dentro da janela de P-05.

| Fato ou consulta | Política de decisão |
|---|---|
| O navegador não conhece os dados necessários | Explicar que a análise remota transfere o original inteiro e pedir autorização. Análise isolada não cria pedido. |
| A análise confirmou a seleção já autorizada | Se não houver divergência que requeira revisão nem alerta pendente, efetivar o aceite sem outro clique. |
| A análise mudou o teto, as contagens ou a elegibilidade | Voltar à seleção vigente, explicar a mudança e validar novamente. Permitir “Continuar” ou “Descartar” no envio pendente. |
| Fonte e seleção válidas, previsão incerta | Explicar o risco de terminar sem ZIP. Exigir confirmação explícita da revisão atual. Não oferecer upgrade pela incerteza. |
| Arquivo definitivamente incompatível antes do aceite | Recusar e orientar correção. Sem protocolo, e-mail ou pedido falho. |

### 4. Assumir a custódia do original

[UC-06](../../planejamento/fase5/casos-de-uso.md#uc-06) · Pedidos verifica titular, versão, prazo e seleção. Registra o vínculo do original, o pedido e o trabalho recuperável na mesma transação. O protocolo identifica a obrigação do serviço. Um nome de arquivo idêntico com outra referência cria uma intenção independente. Se a resposta se perder, seguir o [fluxo de recuperação](fluxo-2-recuperacao-e-descarte.md).

### 5. Extrair e publicar

[UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · O agendador reserva capacidade por conta. Extração inicia a tentativa vigente e lê apenas a versão atribuída. Encerrar e conferir o ZIP exige verificar integridade, bytes, ordem, quantidade e omissões contra o plano aceito. Somente Pedidos libera o resultado. O primeiro ZIP preparado pelo executor ainda é um temporário privado.

- Em 3 s a 30 FPS e 1 imagem/s, conferir as marcas dos quadros 0, 30 e 60.
- Para Bia, esperar `frame_0001.png` e `frame_0002.png` com A e C. Manter distintos dois quadros visualmente iguais de ordinais diferentes.
- Usar largura uniforme pelo maior entre quatro e os dígitos da quantidade final de PNGs. Testar a passagem de 9.999 para 10.000 e um ZIP com 65.536 entradas. Usar ZIP64 quando necessário. O limite inclui o índice final.

### 6. Encontrar e baixar o resultado

[UC-08](../../planejamento/fase5/casos-de-uso.md#uc-08) e [UC-09](../../planejamento/fase5/casos-de-uso.md#uc-09) · Joana volta à conta. Mesmo que o segundo arquivo tenha terminado primeiro, a lista é ordenada pelo aceite. Abrir “Ver status” pelo protocolo correto. Os dois ZIPs apresentam nomes distintos e marcas das respectivas origens. Apenas no resultado publicado aparecem 100% do processamento e o download. Cada nova abertura verifica conta e vigência.

## Sequência de eventos

```mermaid
sequenceDiagram
    actor T as Titular
    participant P as Pedidos
    participant E as Extração
    participant O as Armazenamento privado
    T->>P: Abrir envio
    P-->>T: Referência da conta
    T->>P: Transferir partes e finalizar
    P->>O: Fechar versão do original
    O-->>P: Versão imutável
    P-->>T: Analisando
    P-)E: InspecionarEnvio
    E->>P: Solicitar posse da análise
    P-->>E: Versão atribuída e prazo
    E->>O: Ler a versão para inspeção
    E->>P: Devolver parecer vigente
    opt Análise isolada ou revisão necessária
        P-->>T: Aguardando configuração e prazo
        T->>P: Confirmar revisão e risco se aplicável
    end
    P->>P: Vincular envio e registrar PedidoAceitoEvent
    T->>P: Consultar referência
    P-->>T: Protocolo recuperável
    P->>P: Reservar vaga quando disponível
    P-)E: ExtrairImagens
    E->>P: Adquirir execução vigente
    P-->>E: Plano, versão e destino da tentativa
    E->>O: Ler versão e gravar ZIP temporário
    E->>P: Propor resultado com manifesto
    P->>P: Conferir e registrar PedidoConcluidoEvent
    T->>P: Consultar status e pedir ZIP
    P->>O: Acessar resultado autorizado
    P-->>T: ZIP íntegro da conta
```

As setas assíncronas representam comandos via fila. A consulta da referência pode acontecer depois da conclusão. O desenho mostra uma ordem possível, sem exigir a presença do titular para iniciar o processamento. Os detalhes de aquisição e validação constam da [API interna](../../api/mensageria.md) e da [API pública](../../api/README.md).

## Como conferir

Relacionar os cartões aos cenários CA-01 a CA-09, CA-11 e CA-18 a CA-21 dos [critérios de aceite](../../requisitos/fase5/cenarios-de-aceite.md). Para o ensaio de Joana, separar duas provas. Os registros de execução devem mostrar sobreposição. A abertura de cada ZIP deve confirmar origem, ordem e privacidade. Obter dois arquivos, isoladamente, não prova nenhum dos dois pontos.
