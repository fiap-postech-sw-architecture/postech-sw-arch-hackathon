# API do navegador · FIAPX Frames

[Planejamento](../planejamento/fase5/README.md) · [OpenAPI 3.1](openapi.yaml) · [Mensageria e API privada](mensageria.md) · [RFC-005](../arquitetura/rfc/fase5/rfc-005-frames.md) · [Segurança](../seguranca/README.md)

Contrato proposto para a aplicação. O [refinamento](../requisitos/fase5/refinamento.md) registra a situação de P-01 a P-06 e o [roadmap](../planejamento/fase5/roadmap.md) delimita as entregas. O [protótipo local](../prototipos/fiap-x.html) simula o fluxo. A API ainda precisa ser implementada e ensaiada. Os caminhos abaixo são relativos a `/api/v1`, na mesma origem HTTPS da interface. Os exemplos usam um clipe sintético e identificadores fictícios.

A resposta mais importante é a da consulta por referência. Se a comunicação cair após o envio, o titular precisa saber se já tem um pedido. Receber todos os bytes, enfileirar a análise e registrar o aceite são compromissos diferentes.

## Sessão e acesso aos recursos

1. Em uma navegação para `GET /auth/entrar`, o backend da interface (BFF) cria uma transação curta, gera `state`, `nonce` e o verificador PKCE, guarda-os no servidor e vincula o navegador por `__Host-fiapx-login`. Responde 302 para a autorização no Keycloak, com fluxo de código, desafio S256 e endereço de retorno previamente cadastrado. Usuário e senha são informados ao provedor.
2. Em `GET /auth/retorno`, validar correlação, uso único e emissor esperado. Trocar o código no servidor usando o verificador. Verificar assinatura, emissor, audiência, expiração e `nonce` do token de identidade. Traduzir emissor e sujeito para a conta. Em sucesso, descartar o cookie temporário, criar uma sessão nova e responder 303 para `/`. Em erro, destruir a transação e nunca ecoar parâmetros do provedor. Omitir a consulta do callback dos logs e usar `Referrer-Policy: no-referrer`.
3. Os dois cookies são opacos, com `Secure`, `HttpOnly`, `SameSite=Lax`, `Path=/` e sem `Domain`. O cookie de sessão é `__Host-fiapx`. O armazenamento de sessão é compartilhado pelas réplicas. Tokens do provedor permanecem no BFF. A declaração `apiKey` no OpenAPI descreve o transporte por cookie ou cabeçalho. Não há chave de API distribuída à pessoa.
4. `GET /sessao` devolve plano, expiração e, no cabeçalho `X-CSRF-Token`, o valor vinculado à sessão. Guardá-lo em memória e incluí-lo em POST, PUT e DELETE, inclusive nos uploads binários. Verificar a origem exata e o token antes de ler os bytes. Uma sessão ausente ou revogada retorna 401. Falha na proteção contra requisições forjadas retorna 403.
5. Em `DELETE /sessao`, revogar primeiro a sessão local e expirar o cookie. Depois do 204, a interface navega ao logout HTTPS pré-configurado no Keycloak com identificador público do cliente e destino de retorno fixo cadastrado, sem tokens na URL. Se o provedor estiver indisponível, a revogação local permanece. Exigir autenticação nova após a saída com `prompt=login` no próximo fluxo. Invalidar requisições pendentes, rascunhos locais e respostas da sessão anterior em todas as abas. A saída não descarta o envio pendente no servidor. Revalidar a sessão ao voltar pelo histórico. O processamento já aceito continua.

O Kong publica somente as rotas externas. O BFF filtra consulta, contagem, vínculo, transferência e download pelo titular da sessão. Um ID de outra conta e um ID inexistente devolvem o mesmo 404 sem metadados. Não aceitar um titular enviado pelo navegador. Aplicar `Cache-Control: private, no-store` às respostas e excluir arquivos, cookies, parâmetros de login, tokens e dados da conta da telemetria. O nome original aparece como texto apenas ao titular. Nunca usá-lo em um caminho ou cabeçalho de download.

Referências para a implementação de [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html), [proteções do fluxo de autorização](https://www.rfc-editor.org/rfc/rfc9700.html), [endpoints do Keycloak](https://www.keycloak.org/securing-apps/oidc-layers) e [gestão de sessão](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

## Uma transferência, duas formas de confirmar

### Abrir e transmitir

`POST /envios` cria um candidato. Omitir a referência em uma nova intenção deliberada. Se a resposta de abertura se perder, consultar `GET /envios` antes de tentar outra abertura. Nenhum byte é transferido antes de mostrar a referência. Pedido e protocolo ainda não existem.

```json
{"nome_original":"amostra.mp4","bytes":65536}
```

Resposta 201, com `Location` para a consulta desse envio.

```json
{
  "envio_id": "52ac4681-e826-4caf-a9c4-87247fd651a1",
  "referencia": "6a017859-0991-4970-98f2-f934a0d21688",
  "nome_original": "amostra.mp4",
  "estado": "Transferindo",
  "versao": 1,
  "bytes": 65536,
  "bytes_confirmados": 0,
  "partes_confirmadas": [],
  "vence_em": "2026-12-30T18:05:00Z"
}
```

`PUT /envios/{envio_id}/partes/{numero}` recebe bytes puros em `application/octet-stream`. A parte 1 começa no byte zero. O deslocamento da parte `n` é `(n − 1) × 8.388.608`. Validar o intervalo pelo total declarado e pelos bytes realmente recebidos. Toda parte tem 8 MiB, exceto a última, que pode ser menor. São no máximo 597 partes para o Essencial. Neste exemplo, uma única parte de 65.536 bytes recebe a resposta 200 abaixo.

```json
{"numero":1,"bytes_confirmados":65536,"versao":2,"vence_em":"2026-12-30T18:05:12Z"}
```

Serializar a gravação da mesma posição. Repetir bytes idênticos confirma o estado sem duplicar o avanço. Bytes diferentes na mesma posição retornam 409 `ParteDivergente` e preservam o conteúdo confirmado. Nunca sobrescrever uma parte adotada por uma operação concorrente. Durante uma parte lenta, bytes inéditos renovam a janela de inatividade. Somar a parte a `bytes_confirmados` só após persistência verificada. Reconciliar uma escrita incerta antes de somá-la.

### Conferir o arquivo local sem reenviar os trechos já recebidos

Antes de retomar após uma nova seleção local e sempre antes de finalizar, consultar `GET /envios/{envio_id}`. Se já houve fechamento, acompanhar o estado. Se há partes confirmadas, enviar `POST /envios/{envio_id}/verificacoes` com `versao` e o vetor `partes`. Para cada número confirmado, em ordem crescente, incluir `numero` e `sha256` calculado sobre os bytes da parte no arquivo selecionado. Calcular em blocos de uma parte, mantendo apenas os resumos em memória enquanto necessário. Omitir este corpo dos registros de rede, erros e traces.

No servidor, comparar o conjunto completo e os resumos de cada posição com os já apurados no recebimento. Nenhuma informação de integridade fornecida pelo cliente substitui a leitura do original completo na análise. Em divergência de versão, retornar 409 `VersaoObsoleta` e reler o envio. Em diferença de conteúdo, retornar 409 `ArquivoDivergente` e pedir o arquivo correto, sem revelar valores ou posições divergentes.

O 204 registra só a conferência para a sessão, o envio e a versão, sem devolver ou persistir os valores recebidos. Enviar apenas as posições faltantes. Cada parte nova avança a versão e exige outra conferência antes do fechamento. A finalização verifica sob exclusão mútua se a versão conferida continua atual e se contém todas as posições. Impedir gravações depois de reservar o fechamento. Se a conexão cair durante essa operação, reconciliar o objeto antes de liberar nova escrita. Uma parte concorrente nunca pode entrar depois da conferência e ser aceita sem nova verificação.

Exemplo com duas abas. A confere a parte 1 na versão 2. B confirma a parte 2 na versão 3. Uma tentativa de finalizar a versão 2 retorna 409. A consulta a versão 3, confere ambas as partes com o arquivo local e só então pede o fechamento. Se já houver pedido vinculado, consultar o protocolo antes de qualquer transferência.

### Quando o cliente já consegue propor a seleção

`POST /envios/{envio_id}/finalizacao` recebe a escolha autorizada ao clicar em “Extrair imagens”. A largura, a altura e a duração indicam o original completo. Tempos de vídeo são strings de segundos inteiros ou frações, com início inclusivo e fim exclusivo. A taxa é uma string inteira ou fracionária, até nove algarismos por termo antes da redução. A interface converte o campo vazio em omissão da taxa no modo periódico. `Centro` exige a ausência do campo.

```json
{
  "acao": "Extrair",
  "versao": 2,
  "fonte_local": {"duracao":"3","largura":320,"altura":180,"cadencia":"Constante","fps":"30"},
  "selecao": {"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"},
  "quantidade_local": 3,
  "omitidas_locais": 0,
  "previsao_local_bytes": 51000
}
```

Só responder 202 depois de fechar o original inteiro e gravar a intenção de inspeção. `Location` aponta para `GET /envios/{envio_id}`. O processamento da análise independe da aba. A análise usa a versão privada do arquivo. Os valores locais servem para detectar divergência. Repetir a mesma finalização retorna 200 com o estado atual, sem agendar nova inspeção.

Enviar em `quantidade_local` os PNGs previstos e em `omitidas_locais` as capturas puladas pelo critério de P-01. Se o navegador não conseguir determinar os quadros de origem, solicitar análise remota antes de propor uma contagem.

Com a seleção compatível e autorizada, a aplicação confirma após a análise sem outro clique. Se mudarem a faixa de tempo, as dimensões, a cadência, a validade da taxa, qualquer das duas contagens ou a elegibilidade pelo tamanho, exigir revisão. Atualizar o valor de uma estimativa dentro do limite não altera por si só a seleção. A previsão é sempre aproximada. Em uma recusa assíncrona, a consulta mostra `Recusado` com motivo e ação. Em dúvida, consultar a referência.

### Quando faltam dados ou a escolha muda

Se a pessoa autorizou apenas análise remota, concluir as partes com `{"acao":"Analisar","versao":2}`. Obter `AguardandoEscolha`, os dados da fonte, a revisão e o prazo pelo mesmo `GET /envios/{envio_id}`. Uma incompatibilidade corrigível mantém o envio aberto. Para recalcular, fazer `PUT /envios/{envio_id}/selecao` com a revisão atual. O pedido ainda não existe.

**Teto desconhecido em fonte variável.** Para um envio em `AguardandoEscolha`, usar `GET /envios/{envio_id}/limite?inicio=0&fim=6%2F5`. Consultar apenas o índice da análise para esse trecho. Se apenas A ocupa os primeiros 1,2 s, a resposta traz `{"inicio":"0","fim":"6/5","revisao":1,"taxa_maxima":"5/6"}`. A consulta não grava seleção, não altera revisão, não renova prazo nem confirma pedido. Recalcular o teto quando o trecho mudar. Ignorar respostas de outra sessão, envio, trecho ou revisão. Manter a taxa incompatível visível e pedir ajuste. Só enviar `PUT` com uma seleção efetivamente escolhida.

Exemplo de alteração intencional da seleção em uma fonte de 3 s.

```json
{"revisao":1,"selecao":{"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"}}
```

Exemplo de 200. A análise terminou em `2026-12-30T18:00:16Z`. A janela de escolha de 24 h termina no mesmo horário do dia seguinte. `versao` ordena atualizações deste envio. `revisao` identifica a combinação de análise e seleção sujeita a confirmação.

```json
{
  "envio_id": "52ac4681-e826-4caf-a9c4-87247fd651a1",
  "referencia": "6a017859-0991-4970-98f2-f934a0d21688",
  "nome_original": "amostra.mp4",
  "estado": "AguardandoEscolha",
  "versao": 5,
  "bytes": 65536,
  "bytes_confirmados": 65536,
  "fonte": {"duracao":"3","largura":320,"altura":180,"cadencia":"Constante","fps":"30"},
  "revisao": 2,
  "vence_em": "2026-12-31T18:00:16Z",
  "previa": {
    "selecao": {"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"},
    "taxa_maxima": "30",
    "quantidade": 3,
    "omitidas": 0,
    "previsao": {"base":"Amostras","bytes":51000,"amostras":3},
    "situacao": "Compativel",
    "alertas": []
  }
}
```

Uma repetição da última alteração, com a revisão de origem e a mesma seleção, pode devolver a prévia já calculada. Uma revisão antiga com seleção incompatível gera 409 `RevisaoObsoleta`. Recarregar a prévia antes de pedir confirmação.

| Condição | Resposta esperada |
|---|---|
| Mesmo quadro em vários instantes, P-01 | Informar o teto do trecho, a quantidade de PNGs e quantas capturas foram puladas. Conservar a taxa e dispensar confirmação extra. |
| Sem previsão confiável, P-03 | Devolver `{"base":"Incerta"}`. Exigir `PrevisaoIncerta`. Não sugerir upgrade por falta de dados. |
| Capturas puladas e previsão incerta | Exibir os dois avisos. Exigir somente `PrevisaoIncerta`. Alterar arquivo, análise ou seleção invalida essa autorização. |
| Previsão acima de 4.000.000.000 bytes | Mostrar `AcimaDoLimite`. Nenhuma confirmação autoriza o excesso. `GET /planos` compara o Essencial com Pro e Max, sem cobrança, novo envio ou mudança de plano. |

**Um PNG por quadro de origem.** Para cada instante, consultar o [índice temporal](../planejamento/fase5/midia.md#um-png-por-quadro-de-origem) da faixa analisada. Se o ordinal de apresentação já apareceu nesta seleção, pular a captura sem buscar um quadro substituto. Quadros diferentes com pixels idênticos produzem arquivos separados. O número de instantes solicitados é `quantidade + omitidas`. Calcular a previsão do ZIP com `quantidade`, amostrando no máximo cinco dos quadros que serão salvos. Quando `omitidas > 0`, mostrar o motivo e os dois totais na prévia e em Meus pedidos.

**Teste de P-01.** No [exemplo de FPS variável](../prototipos/quadros-variaveis.html), em `[0,2)`, a taxa `1` escolhe A e A. Salvar A e informar “1 imagem no ZIP. Pulamos 1 captura porque era o mesmo quadro.” A taxa `2` escolhe A, A, A e C. Salvar A e C na ordem original. A prévia abaixo mostra esse segundo caso.

```json
{
  "selecao": {"inicio":"0","fim":"2","modo":"Periodico","taxa":"2"},
  "taxa_maxima": "2",
  "quantidade": 2,
  "omitidas": 2,
  "previsao": {"base":"Amostras","bytes":34000,"amostras":2},
  "situacao": "Compativel",
  "alertas": []
}
```

A revisão fica `RequerConfirmacao` apenas quando a previsão é incerta. Em `POST /pedidos`, `confirmacoes` deve corresponder exatamente a `alertas` da revisão vigente. O exemplo retoma o clipe inicial de 3 s, com previsão conhecida e sem alerta.

```json
{
  "envio_id":"52ac4681-e826-4caf-a9c4-87247fd651a1",
  "referencia":"6a017859-0991-4970-98f2-f934a0d21688",
  "revisao":2,
  "selecao":{"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"},
  "confirmacoes":[]
}
```

Resposta 201 com `Location` para o pedido, somente após a [gravação durável](../arquitetura/modelo-dominio.md#aceite-e-repetição-concorrente).

```json
{
  "pedido_id":"698c9e9c-f6a0-4151-860b-6e36d91a722f",
  "referencia":"6a017859-0991-4970-98f2-f934a0d21688",
  "nome_original":"amostra.mp4",
  "versao":1,
  "estado":"Recebido",
  "etapa":"Fila",
  "aceito_em":"2026-12-30T18:00:20Z",
  "selecao":{"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"},
  "quantidade_prevista":3,
  "omitidas":0
}
```

## Recuperar antes de repetir

Ao retomar na mesma conta, chamar `GET /referencias/{referencia}`. A consulta usa a base de escrita e precede qualquer retransmissão. Exemplo de 200 após perder a resposta de aceite.

```json
{
  "referencia":"6a017859-0991-4970-98f2-f934a0d21688",
  "envios":["52ac4681-e826-4caf-a9c4-87247fd651a1"],
  "pedido_id":"698c9e9c-f6a0-4151-860b-6e36d91a722f"
}
```

- Com `pedido_id`, consultar o pedido, inclusive depois de expirar o ZIP. Sem ele, consultar o estado dos candidatos da mesma conta. A ausência momentânea do protocolo não prova recusa.
- Se o titular saiu enquanto ainda enviava partes, pedir o mesmo arquivo, conferir o prefixo e solicitar novamente os ajustes locais ainda não transmitidos. Rever a seleção antes da finalização. Se já houver prévia persistida, recuperar a revisão da conta.
- Antes do aceite, `DELETE /envios/{envio_id}` abandona somente aquele candidato. Se o aceite vencer a corrida, retornar 409 e recuperar o pedido. Não há cancelamento de pedido aceito nesta proposta.
- Para transmitir outra cópia da mesma intenção, usar `POST /envios` com a referência existente da conta. Atribuir outro `envio_id` e isolar partes e origem. Dois candidatos equivalentes convergem para o mesmo pedido. O primeiro aceite gera 201. A confirmação equivalente recupera o estado atual com 200, inclusive se o pedido já terminou. Não prolongar a retenção.
- Comparar bytes, intervalo, modo e taxa reduzida. Trocar apenas o nome ou normalizar `2/6` para `1/3` preserva identidade. Mudar de centro para periódico ou alterar os bytes gera 409 `ReferenciaDivergente`. Na confirmação automática, a consulta do candidato divergente mostra `Recusado` com esse código. O vencedor permanece consultável.
- A referência é emitida pelo servidor, vinculada à conta e precisa de registro ativo para autorizar nova cópia. O vínculo com um pedido sobrevive enquanto houver histórico, mesmo após o descarte do vídeo. Ao expirar o histórico, invalidar todos os candidatos da referência, inclusive os abertos minutos antes do expurgo. Depois da retenção, uma repetição antiga não cria trabalho. Oferecer nova intenção somente por ação explícita. Enquanto houver dúvida de aceite, alertar sobre possível duplicação.

| Relógio de produto | Marco inicial | Efeito no contrato |
|---|---|---|
| Transferência | Abertura ou último avanço em bytes | Após 5 min sem bytes novos, abandonar o envio. Consultar, verificar ou repetir uma parte confirmada não renova a janela. |
| Análise pendente, P-05 | Fechamento durável do original em `Analisando` | Ao completar 2 h, bloquear parecer tardio e reconciliar. Se ainda estiver em `Analisando`, encerrar o candidato e orientar novo envio, sem e-mail. |
| Escolha, P-02 | Análise concluída em `AguardandoEscolha` | Confirmar antes de completar 24 h. Editar, consultar planos ou entrar de novo não prorroga `vence_em`. O aceite encerra a janela. Se ela vencer, consultar a referência antes de iniciar outro envio. |
| ZIP e histórico | Conclusão ou falha definitiva | ZIP disponível por 24 h após sucesso. Histórico e proteção de repetição por sete dias após desfecho. |

Os horários são calculados no serviço. Os prazos de sessão são independentes e seguem o [ciclo de sessão](../seguranca/README.md#identidade-e-ciclo-de-sessão). Ao expirar a sessão, autenticar novamente e reconciliar na mesma conta. Os prazos de descarte físico seguem [RN-008](../requisitos/fase5/especificacao-funcional.md#rn-008--disponibilidade-e-descarte).

## Meus pedidos e download

- `GET /envios` lista a atividade anterior ao aceite. No estado `AguardandoEscolha`, mostrar “Aguardando configuração”, a referência e o vencimento no horário local, sem protocolo. “Continuar” consulta `GET /referencias/{referencia}` e, se ainda pendente, recupera a revisão atual em `GET /envios/{envio_id}`, sem reenviar o original. “Descartar” usa `DELETE /envios/{envio_id}`. Se outra aba já confirmou, abrir o pedido vencedor.
- Em `GET /pedidos?limite=3`, os itens são os três aceites mais recentes. Em `GET /pedidos?filtro=Concluido`, incluir também ZIPs expirados. Usar o cursor opaco da resposta com o mesmo filtro e titular. Ordenar pedidos por aceite decrescente e, em empate, ID decrescente. Totais incluem toda a conta, sem contar envios não aceitos. Uma falha de consulta não esvazia a lista.
- `GET /pedidos/{pedido_id}` traz a etapa e, quando mensurável, seu percentual. Consultar a cada 2 s durante atividade visível, pausar em aba oculta e atualizar ao voltar. Descartar respostas de sessão antiga ou versão inferior. Não reativar um link após o prazo por uma resposta atrasada. Em `Falhou`, exibir orientação e aviso `Pendente` ou `Confirmado`. Em P-04, “Ajustar extração” recupera trecho, modo e taxa. Pedir nova seleção do arquivo, revalidar os parâmetros e abrir `POST /envios` sem referência para obter uma nova. O protocolo só nasce no novo aceite.
- Preservar `quantidade_prevista` e `omitidas` da prévia aceita ao longo do pedido. No sucesso, `resultado.quantidade` e `resultado.omitidas` precisam coincidir com esses valores, inclusive ao reabrir o histórico. Conferir os ordinais de origem e os totais no serviço antes da publicação. Uma captura pulada por P-01 não é uma falha de leitura.
- `GET /pedidos/{pedido_id}/zip` valida a sessão, o titular e a vigência a cada abertura. O corpo da resposta 200 é o ZIP inteiro. Um pedido de faixa como `Range: bytes=0-1023` gera 206 e `Content-Range: bytes 0-1023/50320` para o exemplo abaixo. A faixa pertence ao ZIP já verificado. Rejeitar pedidos malformados ou múltiplas faixas com 400. Para faixa insatisfazível autorizada, responder 416 com `Content-Range: bytes */50320`. A outra conta recebe 404 sem tamanho. Em 410, retirar o link, preservando o desfecho.
- O arquivo contém somente os PNGs na raiz. A [regra de mídia P-06](../planejamento/fase5/midia.md#uma-saída-privada-por-tentativa) amplia a largura uniforme da numeração e prevê ZIP64 quando necessário. O total inclui o diretório central e continua limitado a 4.000.000.000 bytes.

Exemplo de consulta de um pedido concluído. A prévia estimava 51.000 bytes. O tamanho real que acompanha o resultado é 50.320.

```json
{
  "pedido_id":"698c9e9c-f6a0-4151-860b-6e36d91a722f",
  "referencia":"6a017859-0991-4970-98f2-f934a0d21688",
  "nome_original":"amostra.mp4",
  "versao":7,
  "estado":"Concluido",
  "etapa":"Encerrado",
  "percentual_etapa":100,
  "aceito_em":"2026-12-30T18:00:20Z",
  "encerrado_em":"2026-12-30T18:00:29Z",
  "historico_ate":"2027-01-06T18:00:29Z",
  "selecao":{"inicio":"0","fim":"3","modo":"Periodico","taxa":"1"},
  "quantidade_prevista":3,
  "omitidas":0,
  "resultado":{
    "quantidade":3,
    "omitidas":0,
    "bytes":50320,
    "nome_zip":"frames-698c9e9c-f6a0-4151-860b-6e36d91a722f.zip",
    "vigencia":"Vigente",
    "vence_em":"2026-12-31T18:00:29Z",
    "download":"/api/v1/pedidos/698c9e9c-f6a0-4151-860b-6e36d91a722f/zip"
  }
}
```

## Erros e compatibilidade

Os erros HTTP usam `application/problem+json`. Um pedido que efetivamente falhou continua consultável com 200 e estado `Falhou`. A mensagem desse pedido e a resposta a uma solicitação HTTP inválida têm ciclos de vida diferentes.

```json
{
  "status":422,
  "codigo":"TaxaAcimaDaFonte",
  "title":"A taxa supera o limite do vídeo.",
  "campos":[{"campo":"selecao.taxa","motivo":"Escolha no máximo 15 imagens por segundo."}]
}
```

| HTTP | Ação do navegador |
|---|---|
| 400, 413, 415, 422 | Corrigir sintaxe, tamanho, tipo de corpo ou conteúdo. Indicar todos os campos inválidos. Um excesso previsto gera 422 se alguém tentar forçar o aceite. |
| 401, 403, 404 | Reautenticar, restabelecer a proteção da sessão ou indicar recurso não encontrado. Nunca trocar automaticamente de conta. |
| 409, 410 | Resolver conteúdo, estado ou revisão em conflito pela referência. Se venceu o prazo de operação, explicar o que ainda pode ser consultado. |
| 429 | Recusa explícita por capacidade nesta operação. Respeitar `Retry-After` quando presente. A recusa de um dos 20 envios válidos de CA-10 reprova o ensaio. |
| 503, timeout ou perda de resposta | Reconciliar o que foi gravado. Repetir com espera crescente limitada e dispersão. Nunca criar outra intenção automaticamente. |

Na v1, rejeitar campos desconhecidos em comandos e aceitar adições opcionais em respostas. Mudanças incompatíveis recebem nova versão com coexistência, migração e retirada da anterior após drenar as sessões e os envios ativos. Em CI, validar exemplos contra os schemas, conferir origem e sessão nas mutações, repetir o ensaio de duas abas e exercitar [CA-08 a CA-16 e CA-20](../requisitos/fase5/cenarios-de-aceite.md) com o BFF e os serviços reais. Os critérios completos estão na [estratégia de testes](../qualidade/estrategia-testes.md).
