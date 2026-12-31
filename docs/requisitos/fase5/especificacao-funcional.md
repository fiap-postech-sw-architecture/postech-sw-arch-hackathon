# FIAPX Frames · Especificação funcional da Fase 5

> [Início](../../../README.md) · [Requisitos](../README.md) · [Engenharia reversa](gap-analysis-fase-5.md) · [Cenários de aceite](cenarios-de-aceite.md)

> [Fases do produto](../../planejamento/fase5/roadmap.md) · [Design da extração](design-funcional.md) · [Situação das decisões P-01 a P-06](refinamento.md)

Consolidação de 31/12/2026. A [revisão da v0.3](revisao-funcional.md) documenta a origem das escolhas. Esta versão incorpora as [mudanças de design](design-funcional.md#mudanças-na-v03) e as [decisões aprovadas P-01 a P-06](refinamento.md). Os antigos limites de 100 MiB, 120 s e 240 imagens foram substituídos. Os ensaios de capacidade ainda precisam ser executados.

## O que o usuário deve conseguir fazer

Uma pessoa entra no FIAPX Frames e escolhe um vídeo. Pode usar o vídeo inteiro ou delimitar um trecho, pedir a imagem central ou definir uma frequência. A tela antecipa a quantidade de imagens e, quando possível, o tamanho do ZIP. A análise no servidor pode exigir o envio do original antes da confirmação. Após receber o identificador, pode sair. Ao voltar, encontra seus envios, inclusive os que ainda estão em andamento ou falharam. Quando um pedido termina com sucesso, pode baixar um ZIP com as imagens extraídas daquele vídeo. Se o processamento falhar, encontra o motivo no histórico e pode acompanhar o envio do aviso.

Nas duas fases obrigatórias, a interface web em português recebe um arquivo por envio. Permite vários envios simultâneos, inclusive da mesma conta. Após o aceite, o usuário não precisa deixar a página aberta nem consultar uma ferramenta técnica para recuperar o resultado.

Para revisar o escopo em uma leitura curta, comece pelo [quadro de decisões](#decisões-para-validar-antes-do-planejamento). Cada linha remete às regras detalhadas ou às funcionalidades adiadas.

### Como interpretar as decisões

- **FIAP** indica o objetivo expresso no [enunciado](desafio-tech-fase-5.md). A página 2 descreve o produto e as páginas 3 e 4 delimitam requisitos e entrega.
- **ER** identifica um comportamento observado na [análise do protótipo](gap-analysis-fase-5.md#o-que-o-protótipo-oferece). Manter uma característica do protótipo é uma escolha de compatibilidade.
- **Decisão de produto** identifica uma escolha confirmada no levantamento. Manter as funções do protótipo e aceitar uma taxa configurável por envio, inclusive fracionária, são decisões de 27/12/2026. O PDF não especifica uma taxa e o protótipo usa `fps=1` fixo.
- **Derivado** indica uma condição necessária para tornar o fluxo demonstrável ou coerente. **Proposta** indica uma escolha sujeita a validação. As decisões registradas em P-01 a P-06 e o corte F1 e F2 já foram aprovados. A origem de cada regra e sua demonstração na aplicação são questões distintas.
- O FIAPX Frames é um produto diferente do PytStop. Os identificadores recomeçam em 001. RF designa requisito funcional, RN uma regra de negócio, RNF uma condição técnica e CA um cenário verificável.

### Vocabulário e fronteiras

| Termo | Significado para o usuário |
|---|---|
| Titular | Pessoa autenticada que enviou o vídeo. Só ela consulta a solicitação e baixa seu resultado. |
| Envio | Tentativa de transferir um único vídeo. Pode ser recusada antes de gerar uma solicitação. |
| Solicitação | Pedido aceito, com identificador próprio, titular, vídeo recebido e estado recuperável. Uma tentativa interna de processamento não cria outro pedido. |
| Quadro | Uma imagem identificada pela posição em ordem de apresentação na faixa de vídeo. O ZIP inclui uma vez cada quadro selecionado. |
| Resultado | ZIP íntegro e privado de uma única solicitação concluída. O prazo de download é independente do estado do processamento. |
| Aviso de falha | Comunicação ao titular de que o pedido não pôde ser concluído. É independente da mensagem que a tela exibe e do próprio desfecho. |

## Prioridades

1. **Preservar a utilidade do produto.** O titular envia o vídeo, obtém as imagens certas e pode voltar para baixá-las. A integridade do ZIP e a privacidade fazem parte do aceite.
2. **Atender às exigências da nova versão.** Demonstrar processamento simultâneo, preservação sob pico, acesso por usuário e senha, histórico individual e notificação de falha. Todas fazem parte do escopo essencial.
3. **Preservar a compatibilidade.** Verificar as [sete extensões do protótipo](#rn-001--entrada-e-compatibilidade) e repetir o fluxo pelo navegador. Usar MP4 na demonstração é uma opção de apresentação. Qualquer redução da lista exige uma decisão de escopo.

## Requisitos funcionais

A coluna de aceite resume o comportamento proposto. Os [cenários](cenarios-de-aceite.md) detalham as entradas e as evidências. O núcleo reúne as capacidades exigidas e suas condições de funcionamento. As escolhas de experiência e de limites podem mudar sem remover essas capacidades.

| ID | Capacidade e critério de aceite | Origem | Cenários |
|---|---|---|---|
| RF-001 | Entrar com usuário e senha e encerrar a sessão. Credencial inválida mantém o acesso bloqueado. Sair impede novas operações protegidas e preserva pedidos já recebidos. | FIAP p. 3, ER-10. Saída derivada. | CA-01, CA-08, CA-20 |
| RF-002 | Enviar um arquivo por solicitação. Mostrar limites e formatos antes da transferência. Permitir selecionar trecho, modo e frequência, conferir a previsão e acompanhar ou retomar o envio. Aceitar outro vídeo na mesma tela enquanto os anteriores processam. | FIAP p. 2, ER-01, ER-02. Interface preservada. Taxa por decisão de produto. | CA-02, CA-03, CA-09, CA-18, CA-19 |
| RF-003 | Recusar envio ausente, vazio, incompleto, com mais de um arquivo ou fora dos limites verificáveis no recebimento. Impedir o aceite com trecho inválido, taxa incompatível com a fonte ou previsão acima do limite. Explicar como corrigir. Um conteúdo inválido descoberto depois do aceite segue RF-010. | Derivado de ER-02, ER-03 e ER-12. | CA-03, CA-04, CA-12, CA-18, CA-19 |
| RF-004 | Confirmar o recebimento com identificador recuperável assim que o pedido estiver registrado, sem esperar pela extração. Distinguir recusa de confirmação incerta. Recuperar o mesmo pedido pela referência mesmo após perda da resposta ou repetição simultânea. | Derivado da FIAP p. 3 e ER-04. | CA-02, CA-10, CA-11, CA-16, CA-18, CA-20 |
| RF-005 | Extrair a imagem central ou amostrar em ordem de reprodução no trecho e na taxa inteira ou fracionária escolhidos, conforme RN-004. Salvar cada quadro de origem uma só vez e informar as capturas puladas. Manter a taxa nas retomadas. Não incluir áudio ou o vídeo original. | FIAP p. 2 e ER-06. Taxa configurável por decisão de produto. | CA-02, CA-04, CA-05, CA-09, CA-18, CA-19 |
| RF-006 | Gerar um único ZIP por solicitação bem-sucedida. Publicar somente o conjunto completo de PNGs legíveis e numerados. Exibir a quantidade real. | FIAP p. 2, ER-06 a ER-08. | CA-02, CA-04, CA-05, CA-06, CA-18, CA-19 |
| RF-007 | Listar os pedidos do titular, por aceite mais recente, com identificador, referência, nome original como texto, trecho, modo, taxa quando periódica, horário, etapa e progresso mensurável. Mostrar o total de ZIPs vigentes e, no detalhe do pedido, avisar se houve capturas puladas. Carregar ao entrar, atualizar por pedido ao mudar de estado e permitir atualização manual. Distinguir lista vazia de erro de consulta. | FIAP p. 3, ER-01 e ER-09. Campos e ordenação propostos. | CA-01, CA-02, CA-07, CA-08, CA-09, CA-12, CA-15, CA-18, CA-20 |
| RF-008 | Disponibilizar o ZIP concluído para download repetido pelo titular enquanto vigente. Confirmar o sucesso na tela com a quantidade de imagens e o link de download. No histórico, mostrar também nome do ZIP, tamanho, data de conclusão e prazo. Informar indisponibilidade sem devolver conteúdo parcial. | FIAP p. 2, ER-07 a ER-10. | CA-02, CA-06, CA-08, CA-09, CA-15 |
| RF-009 | Restringir envio, consulta e download à identidade autorizada. Uma conta não vê dados, referências ou respostas de outra, mesmo com link direto ou mudança de sessão no mesmo navegador. Não revelar a existência de pedido alheio. | Derivado da FIAP p. 3, ER-05 e ER-10. | CA-01, CA-08, CA-09, CA-11, CA-20 |
| RF-010 | Registrar falha definitiva com motivo compreensível e ação sugerida. Preservar o registro caso o usuário decida enviar outro vídeo. Nenhum resultado parcial conta como sucesso. | Derivado da FIAP p. 3, ER-08 e ER-12. | CA-04, CA-06, CA-09, CA-12, CA-13, CA-19 |
| RF-011 | Avisar o titular sobre falha definitiva depois do aceite, inclusive com a página fechada. Permitir consultar a falha mesmo quando o canal de aviso estiver indisponível. | FIAP p. 3, ER-12. Canal proposto em RN-007. | CA-12, CA-13, CA-14, CA-19 |
| RF-012 | Processar pelo menos dois vídeos com extrações sobrepostas no tempo, da mesma conta ou de contas diferentes. Cada pedido conserva suas imagens e seu próprio desfecho. | FIAP p. 3, ER-05. | CA-09, CA-13 |
| RF-013 | Preservar cada solicitação aceita sob qualquer carga. Recuperar o processamento sem pedir o original novamente. No pico de referência de CA-10, aceitar todos os envios válidos. Em caso de sobrecarga, nunca descartar silenciosamente um envio nem simular um aceite. | FIAP p. 3, ER-04 e ER-11. | CA-10, CA-11, CA-13 |
| RF-014 | Informar a validade do resultado, retirar downloads vencidos e descartar arquivos sem apagar prematuramente o histórico. | Proposta derivada de ER-11 e da necessidade de limitar a retenção dos arquivos pessoais ([RN-008](#rn-008--disponibilidade-e-descarte)). | CA-15, CA-16 |
| RF-015 | Identificar o plano atual, comparar limites e preços e voltar à seleção preservada. No resumo do ZIP, oferecer planos maiores só se a previsão exceder o limite. Pro e Max levam a “Em breve”. | Decisão de produto no [design dos planos](design-funcional.md#planos-e-limites). | CA-21 |

## Estados e direitos do titular

O aceite ocorre quando o serviço já consegue recuperar, após reinício, o vídeo completo, a conta, a seleção, a referência do envio e o pedido. A confirmação pode se perder no caminho até o navegador. O estado que a tela mostra para a transferência e o estado de uma solicitação aceita têm significados diferentes.

| Situação da transferência | O que o titular pode fazer |
|---|---|
| Enviando | Acompanhar o percentual de bytes confirmados. Se a conexão cair, retomar a transferência conforme RN-008. A marca de 100% do envio ainda não indica aceite. |
| Analisando | Aguardar o exame do original completo. O prazo de P-05 se aplica antes do aceite. |
| Aguardando configuração | Em “Meus pedidos”, usar “Continuar” antes do vencimento de P-02 para revisar a seleção no mesmo envio ou descartar a cópia pendente. O protocolo do pedido ainda não existe. |
| Abandonado | Iniciar outro envio se o anterior foi descartado por desistência ou vencimento. |
| Recusado | Corrigir a entrada ou tentar mais tarde. O serviço confirmou que não registrou o pedido. Não há item de histórico nem aviso por e-mail. |
| Sem confirmação | Consultar a referência ou repetir a mesma operação. Se escolher **novo envio**, avisar que o anterior ainda pode ter sido aceito. |

Um pedido aceito segue os estados abaixo. A consulta recupera o estado atual mesmo que o titular não tenha visto a confirmação inicial.

```mermaid
stateDiagram-v2
    [*] --> Recebido: envio aceito
    state "Concluído" as Concluido
    Recebido --> Processando: início do trabalho
    Recebido --> Falhou: falha definitiva antes da extração
    Processando --> Processando: retomada do mesmo pedido
    Processando --> Concluido: ZIP completo e disponível
    Processando --> Falhou: falha definitiva
    Concluido --> [*]
    Falhou --> [*]
```

| Estado do pedido | O que a pessoa pode fazer | Garantia |
|---|---|---|
| Recebido | Consultar o protocolo, enviar outro vídeo ou sair. | Existe exatamente um registro com o vídeo recuperável. O ZIP ainda não está disponível. |
| Processando | Atualizar a lista ou sair. | Uma nova tentativa interna mantém a identidade do pedido. Nenhum arquivo intermediário fica acessível. |
| Concluído | Baixar enquanto vigente ou consultar a indicação de expiração. | A conclusão exige ZIP íntegro. Depois dela, expiração ou indisponibilidade transitória do download não reescrevem o desfecho. |
| Falhou | Ver o motivo e a orientação. Enviar novamente por escolha própria. | Não há ZIP disponível. O titular vê se o aviso está pendente ou se o canal confirmou o envio. |

Com a tela aberta e a sessão ativa, atualizar cada pedido pelo identificador, mesmo para arquivos de nomes iguais. Na página inicial, exibir os três pedidos mais recentes. Em “Meus pedidos”, separar os envios sem aceite e filtrar os pedidos por andamento, conclusão ou falha. A fila mostra espera. Em “Ver status”, exibir a etapa real e o percentual apenas quando mensurável. Reservar 100% do processamento para o ZIP verificado e publicado. Ao terminar, destacar o sucesso com contagem e download, ou a falha com motivo e orientação. Preservar os outros resultados quando chegarem respostas fora de ordem. Um pedido rápido pode aparecer já concluído, sem simulação de progresso.

Encerrar ou trocar a sessão limpa a seleção local e os dados da conta anterior da tela. O titular que voltar a se autenticar pode consultar os envios ainda válidos no servidor. Respostas tardias dessa sessão não podem reaparecer para a próxima conta. A saída após o aceite não cancela trabalho. O titular reencontra o pedido ao entrar novamente.

O total de ZIPs vigentes conta somente pedidos concluídos do titular, dentro do prazo de download. Uma indisponibilidade temporária não altera a contagem. No vencimento, retirar o link e descontar o ZIP, mantendo o estado “Concluído” no histórico.

## Regras de negócio propostas

### RN-001 · Entrada e compatibilidade

O [perfil provisório de F1](../../planejamento/fase5/roadmap.md#f1) delimita exclusivamente o ensaio intermediário. A cobertura integral abaixo é obrigatória em F2.

Manter a lista de extensões da referência, sem distinguir maiúsculas e minúsculas. O formulário e a mensagem de validação devem anunciar a mesma lista. O arquivo precisa corresponder ao formato declarado, conter vídeo decodificável e produzir imagens. Uma extensão permitida em um arquivo de texto não o torna válido.

Para homologação, exigir ao menos um exemplo reproduzível por combinação abaixo. Esses pares são propostas de cobertura. O ZIP da FIAP não traz exemplos que comprovem os codecs. Outros codecs podem ser aceitos quando decodificáveis, sem promessa de suporte universal.

| Contêiner | MP4 | AVI | MOV | MKV | WMV | FLV | WebM |
|---|---|---|---|---|---|---|---|
| Vídeo de referência | H.264 | MPEG-4 Parte 2 | H.264 | H.264 | WMV2 | FLV1 | VP9 |

Se um par falhar, registrar a incompatibilidade e corrigir ou propor uma alternativa testável para a mesma extensão. Recusar arquivos só com áudio. Para vídeos com várias faixas de imagem, usar a primeira faixa de vídeo reproduzível, ignorando capas anexadas.

<a id="rn-002--limites-do-primeiro-recorte"></a>

### RN-002 · Limites do Essencial

Os limites do [plano Essencial](design-funcional.md#planos-e-limites) são metas de produto a comprovar nos ensaios. Exibi-los antes do envio. Usar GB decimais e comparar bytes antes de arredondar para exibição. Um trecho menor reduz a amostra, mas o envio inclui o original inteiro.

| Momento | Limite inclusivo ou verificação | Se exceder ou falhar |
|---|---|---|
| Entrada | Um arquivo não vazio com extensão permitida e até 5.000.000.000 bytes. | Recusar antes do aceite e indicar como corrigir. |
| Análise da fonte | Até 7.200 s na faixa escolhida em RN-001. Matriz de até 1.920 pixels no lado maior e 1.080 no menor, inclusive vertical. Desconsiderar capas e duração do áudio. | Recusar incompatibilidade detectada antes do aceite. Uma falha descoberta só depois do aceite segue RF-010 e RF-011. |
| Seleção e previsão | Validar trecho, modo e frequência conforme RN-004. Estimar o tamanho a partir dos PNGs mantidos e da estrutura do ZIP. | Desabilitar “Extrair imagens” enquanto houver erro ou previsão acima de 4.000.000.000 bytes. Sugerir trecho menor ou frequência inferior sem alterar a escolha automaticamente. |
| Publicação | Um único ZIP completo de até 4.000.000.000 bytes, incluindo cabeçalhos e índice final. | Interromper assim que o excesso for certo. Registrar falha, avisar o titular e orientar ajuste. Não truncar, reduzir a taxa nem entregar em volumes. |

Se os dados locais forem insuficientes, pedir autorização para analisar o arquivo no servidor. Essa autorização permite examinar o vídeo, sem criar um pedido. Revalidar a escolha no servidor antes do aceite. Se a análise alterar a compatibilidade, os dados relevantes da fonte ou as contagens, mostrar a diferença e exigir revisão da seleção.

[P-03](refinamento.md#p-03) trata o caso em que a fonte e a seleção são válidas, mas o tamanho é incerto. Exibir o risco de terminar sem arquivo e exigir confirmação explícita vinculada ao envio, à análise e à seleção vigentes. Uma mudança invalida a confirmação. Não oferecer upgrade por falta de estimativa nem permitir que a confirmação ignore um excesso conhecido. A quantidade de PNGs, sozinha, não limita a saída.

### RN-003 · Identidade e repetição

A tela apresenta uma referência antes da transferência e permite recuperá-la na mesma conta e no mesmo navegador após fechar a página. Ela identifica a intenção de envio. O identificador do pedido só existe depois do aceite.

- **Ainda sem confirmação.** Ao retornar, consultar a referência. Se ainda for necessário transferir o vídeo, oferecer a repetição com o mesmo arquivo, seleção e referência. A ausência momentânea de pedido não descarta um aceite em curso.
- **Volta após sair.** Limpar o rascunho local. Para envio parcial, selecionar o arquivo outra vez, verificar as partes e reinformar quaisquer parâmetros ainda não enviados. Pedir revisão explícita, sem presumir a taxa padrão. Se já houver uma seleção remota persistida, recuperar a revisão autorizada para conferência.
- **Primeiro aceite.** Para a mesma conta e referência, somente uma operação pode registrar o pedido. Duas transmissões equivalentes, mesmo simultâneas, convergem para o mesmo identificador. Em caso de conteúdo ou seleção diferentes, prevalece o primeiro aceite e a outra operação informa conflito.
- **Equivalência.** Comparar os bytes do vídeo, o início e o fim do trecho, o modo e a taxa efetiva quando periódica. Uma imagem central e uma única captura periódica representam escolhas diferentes. O nome não altera a equivalência. Taxas `1/3` e `2/6` são iguais, assim como o padrão omitido e `1`. Consultar um pedido já aceito dispensa nova transferência.
- **Novo envio.** Uma ação deliberada de enviar novamente usa outra referência e pode gerar outro pedido, mesmo com os mesmos bytes. A mesma referência em contas distintas não cria vínculo entre elas.

A repetição segura vale enquanto houver histórico, inclusive após o descarte do vídeo e o vencimento do ZIP. Não estender prazos, recriar um resultado ou reabrir um pedido encerrado. Ao expirar o histórico, invalidar inclusive cópias pendentes da referência. Após o descarte, orientar um novo envio com outra referência.

### RN-004 · Regra de amostragem

A seleção inicial cobre o vídeo inteiro. Oferecer marcadores e campos editáveis para escolher o trecho. Validar `0 ≤ início < fim ≤ duração` com precisão da faixa. Incluir o início e excluir o fim. A primeira posição do controle seleciona o instante `(início + fim) / 2`. As demais posições representam taxas periódicas.

**Decisão de produto.** Cada envio permite escolher a taxa em **imagens por segundo**. Aceitar um inteiro positivo ou uma fração `p/q` com numerador e denominador inteiros positivos. A taxa `1/3` significa uma imagem a cada três segundos. A taxa `2/3` distribui duas imagens uniformemente a cada três segundos.

**Entrada proposta.** Em modo periódico, usar `1` quando o campo ficar vazio, se a fonte permitir. Se o padrão exceder o limite, solicitar uma escolha compatível. Para cada inteiro informado, inclusive os dois termos de uma fração, aceitar de um a nove algarismos decimais e valor maior que zero. Verificar o comprimento antes de simplificar. O formato fracionário usa uma única barra, sem sinais ou separadores decimais. Mostrar no formulário o intervalo correspondente à escolha, por exemplo “1 imagem a cada 3 segundos”. Se o valor informado for inválido, pedir correção antes do aceite. Registrar a taxa no pedido e exibi-la no histórico. Um novo envio pode usar outra taxa sem afetar os anteriores.

**Teto do controle.** Para FPS constante, comparar a frequência com a taxa exata da fonte. Para FPS variável, usar como teto de ensaio a quantidade de quadros com exibição positiva no trecho dividida pela duração desse trecho. A média do vídeo inteiro não basta. Validar também a digitação e recalcular a cada mudança de vídeo ou trecho. Usar “Todos os quadros” apenas quando a seleção efetivamente cobrir cada quadro. Caso contrário, indicar “Máximo do trecho”.

**Contagem de instantes e arquivos.** Para o trecho de duração `D`, examinar os instantes `início + k × q / p` para cada inteiro `k` a partir de zero, enquanto o instante for menor que o fim. Para um inteiro, usar `q = 1`. Calcular `⌈D × p / q⌉` com a fração exata. Esse é o número de instantes. Subtrair as capturas puladas para obter o total de PNGs. O modo central usa apenas o meio do trecho. Aplicar os [limites vigentes](design-funcional.md#planos-e-limites). A tabela abaixo considera início zero e quadros de origem distintos em todos os instantes.

| Duração | Imagens por segundo | Instantes de captura (s) | PNGs |
|---|---|---|---:|
| 10 s | `1/3` | 0 · 3 · 6 · 9 | 4 |
| 9 s | `1/3` | 0 · 3 · 6 | 3 |
| 2 s | `1/3` | 0 | 1 |
| 4 s | `2/3` | 0 · 1,5 · 3 | 3 |
| 3,2 s | `1` | 0 · 1 · 2 · 3 | 4 |
| 2 s | `2` | 0 · 0,5 · 1 · 1,5 | 4 |

Em cada instante, escolher o quadro em exibição. Se um quadro novo começar exatamente nesse instante, usar o novo. Não antecipar o quadro seguinte por proximidade. Pela [decisão P-01](refinamento.md#p-01), se o mesmo quadro de origem cobrir vários instantes, salvar uma vez e pular as capturas adicionais sem deslocar as seguintes. Somente a identidade comprovada do quadro na faixa selecionada autoriza a omissão. Preservar quadros distintos mesmo com pixels idênticos. Uma falha de leitura que impeça completar a amostra invalida o resultado.

Se houver capturas puladas, mostrar a quantidade e o motivo na prévia e nos detalhes do pedido até o resultado. Dispensar confirmação para esse aviso. Calcular a estimativa do ZIP pelo total de PNGs após as omissões. Recalcular quando mudar a seleção.

Aplicar a orientação de exibição. Para pixels não quadrados, gerar o maior PNG de pixels quadrados que preserve a proporção visível e caiba nas dimensões orientadas, sem ampliar nenhum lado. Arredondar a dimensão ajustada ao pixel mais próximo. O limite de entrada de RN-002 vale antes dessa correção.

### RN-005 · Integridade e publicação

Cada ZIP contém somente os PNGs do pedido em sua raiz, numerados de 1 até o total de arquivos, sem saltos, nomes repetidos ou imagens de outro pedido. A ordem é identificável pelo nome. Quadros distintos podem ter aparência idêntica em cenas paradas. A contagem mostrada coincide com a quantidade de arquivos íntegros e com a amostra esperada.

[P-06](refinamento.md#p-06) define a largura uniforme de cada número como o maior valor entre quatro e a quantidade de algarismos do total de PNGs após as omissões. Com 9.999 arquivos, começar por `frame_0001.png`. Com 10.000, começar por `frame_00001.png`. Usar ZIP64 quando o gravador exigir, inclusive pela quantidade de entradas. A mesma regra de tamanho máximo vale para todo o arquivo.

O nome do arquivo para download deve distinguir solicitações, mesmo com vídeos homônimos. O sistema só oferece o arquivo após o fechamento e a verificação do conjunto completo. Se o download cair, a pessoa pode iniciá-lo outra vez dentro da validade, sem processar de novo.

### RN-006 · Falhas e recuperação

| Situação | Comportamento proposto |
|---|---|
| Transferência interrompida antes de completar o envio | Retomar com a mesma conta, referência e arquivo durante a janela de RN-008. Conferir as partes existentes antes de continuar. Não gerar protocolo antecipado. |
| Resposta perdida após aceite | Consultar o histórico ou repetir a operação. Manter um único pedido. |
| Conteúdo inválido ou limite excedido descoberto só após o aceite | Registrar falha definitiva. Indicar como corrigir ou converter o vídeo, sem expor caminhos, comandos ou saída técnica. |
| Interrupção transitória ou tentativa travada | Retomar automaticamente no mesmo pedido. Conservar o original e ocultar resultados parciais. |
| Espera por capacidade ou serviço interrompido | Conservar o pedido. O tempo de espera não consome tentativas. Só retomar quando for possível iniciar o trabalho. |
| Falhas transitórias repetidas | Propor até três tentativas no total, incluindo a primeira. Esgotada a última, registrar falha definitiva e orientar novo envio. |
| Consulta ou download temporariamente indisponível | Informar indisponibilidade e permitir tentar novamente. Não apresentar lista vazia nem converter uma conclusão em falha. |

[P-04](refinamento.md#p-04) permite recuperar os parâmetros em “Ajustar extração” após falha ou “Nova extração” depois do vencimento do ZIP. Solicitar nova seleção do arquivo e validar trecho, modo e taxa contra a nova fonte. Gerar outra referência ao iniciar o envio e outro identificador só se houver novo aceite. Preservar o desfecho, a validade original e a situação do aviso do pedido anterior.

Contar cada tentativa do pedido uma única vez quando começar o trabalho efetivo após o aceite, inclusive se esse trabalho começar pela leitura ou validação. A análise anterior ao aceite não consome tentativa. Reiniciar o serviço não zera a contagem. Para o ensaio, considerar travada uma tentativa após 60 segundos consecutivos sem avanço com o serviço disponível. Leitura de novos trechos, avanço da validação, extração ou compactação contam como progresso. A falta de um novo PNG, isoladamente, não caracteriza travamento. Medir esse intervalo antes de adotá-lo em produção.

Só a tentativa vigente pode publicar o resultado ou determinar o desfecho. Ignorar conclusões e falhas tardias de tentativas substituídas, mesmo enquanto a substituta ainda trabalha. Elas não podem mudar o estado, o ZIP ou o aviso. Após a recuperação do serviço, todo pedido aceito deve chegar a um desfecho único.

### RN-007 · Notificação

Usar e-mail vinculado à conta para a falha definitiva. A mensagem identifica o pedido, explica a categoria do problema e orienta consultar o histórico após autenticação. Omitir anexos, nome do vídeo, conteúdo, credenciais e links públicos. Na demonstração, uma caixa de teste controlada permite verificar a entrega sem usar dados reais.

Registrar um aviso lógico por pedido falho. Uma interrupção entre o registro da falha e a primeira tentativa de envio não pode perder o aviso. Tentativas recuperadas, recusas e sucessos não geram esse aviso. Se o canal ficar indisponível, conservar o aviso pendente e reenviá-lo após recuperação enquanto o histórico estiver vigente, sem reprocessar o vídeo. Desistir do envio após a expiração do histórico. Distinguir aviso pendente de envio confirmado pelo canal. Não prometer leitura pelo destinatário ou entrega física exatamente uma vez.

### RN-008 · Disponibilidade e descarte

O enunciado não fixa retenção. Calcular os vencimentos pelo relógio do servidor. Antes do aceite, distinguir os três prazos abaixo. Fechar a aba ou perder a sessão não equivale à desistência explícita. Após o aceite, não aplicar ao pedido nenhum desses prazos, mesmo em fila.

| Envio em aberto | Marco e consequência |
|---|---|
| Transferência incompleta | Abandonar após cinco minutos consecutivos sem bytes novos ou por desistência explícita. Repetir bytes já recebidos não prorroga o prazo. |
| Análise em curso · [P-05](refinamento.md#p-05) | Contar 2 h desde a finalização durável do original, inclusive em espera pela análise. Sem parecer ao vencer, encerrar o envio, rejeitar resposta tardia e consultar a referência antes de orientar novo envio. |
| Escolha pendente · [P-02](refinamento.md#p-02) | Contar 24 h desde o fim da análise que exige confirmação. Mostrar o vencimento. Reabrir a seleção, editar ou consultar planos não renova o prazo. Ao vencer, impedir novo aceite do envio. |

Na disputa entre confirmação e vencimento, registrar um único resultado. Se o aceite ocorreu a tempo, proteger o original. Se a janela venceu sem aceite, encerrar o envio sem criar pedido nem aviso de falha. Aplicar a limpeza de resíduos a partir do encerramento.

| Objeto | Regra proposta |
|---|---|
| Original e imagens intermediárias | Preservar o original enquanto houver possibilidade de retomada. Remover originais e temporários em até uma hora após o desfecho. Limpar resíduos de envio abandonado, recusado, repetido ou conflitante em até uma hora após o encerramento daquela transferência ou tentativa. O descarte da cópia recebida não remove um original ainda necessário nem renova os prazos do pedido. |
| ZIP | Permitir download por 24 horas a partir da conclusão. No instante de vencimento, bloquear novos downloads e exibir “Expirado”. Remover o arquivo em até uma hora depois. |
| Histórico | Manter dados mínimos do pedido e proteção contra repetição até sete dias após o desfecho. Depois, retirar o registro da consulta e descartar os vínculos de repetição e eventuais avisos pendentes. O histórico fica disponível desde o aceite. A contagem dos sete dias começa no desfecho. |

## Condições técnicas da FIAP

| ID | Condição do PDF, p. 3 | Evidência esperada |
|---|---|---|
| RNF-001 | Persistência de dados | Após reinício, recuperar titular, estado e vídeos em andamento, resultados vigentes e falhas. CA-07, CA-10, CA-13 e CA-14. |
| RNF-002 | Possibilidade de escala | Explicar como a arquitetura permite ampliar a capacidade sem perder ou misturar pedidos. A sobreposição em CA-09 comprova concorrência. CA-17 propõe medir o ganho de vazão. |
| RNF-003 | Versionamento no GitHub | Identificar os repositórios e a revisão que corresponde à demonstração. |
| RNF-004 | Testes que sustentam a qualidade | Relacionar testes repetíveis a estes requisitos, incluindo casos negativos e recuperação. |
| RNF-005 | CI/CD da aplicação | Apresentar evidência de integração e entrega ou implantação da revisão demonstrada, incluindo o bloqueio quando uma verificação falha. |

A página 2 menciona desenho de arquitetura, microsserviços, qualidade e mensageria. Explicar na entrega como cada conceito foi aplicado ou justificar a opção adotada. A lista de tecnologias das páginas 3 e 4 é recomendada. A [arquitetura proposta](../../arquitetura/README.md) detalha como cumprir essas condições. A [conferência da entrega](cenarios-de-aceite.md#entrega) mantém as obrigações acadêmicas separadas do fluxo do usuário.

<a id="decisões-para-validar-antes-do-planejamento"></a>

## Decisões de escopo e premissas dos ensaios

| Tema | Recomendação | Por que vale manter ou adiar |
|---|---|---|
| Acesso e experiência | Contas previamente criadas, com usuário, senha e e-mail. Uma tela web para enviar, consultar e baixar. | Preserva a demonstração do protótipo e permite verificar isolamento com duas contas. Adiar cadastro público, papéis administrativos e recuperação de senha. |
| Formatos e limites | Validar as sete extensões e o perfil do Essencial, inclusive vertical, nos ensaios de RN-001 e RN-002. | O MVP começa com MP4/H.264 curto. A segunda fase obrigatória amplia os pares de homologação e comprova a capacidade com originais longos. |
| Extração | Trecho, centro, taxa racional, limite pela fonte e aviso de capturas puladas. Verificar estimativa, tamanho real e ordenação em RN-002, RN-004 e RN-005. | Evita repetir o mesmo quadro ou prometer um arquivo que excede o limite. |
| Confiabilidade | Repetir com a mesma referência sem duplicar o pedido. Ensaiar três tentativas, 60 s sem avanço e pico de 20 envios em dez segundos (RN-003, RN-006, CA-10 e CA-13). | Uma espera longa, uma resposta perdida e um novo envio intencional são situações diferentes. Ignorar essa distinção produz duplicação ou perda. |
| Aviso e retenção | Avisar por e-mail em falha definitiva. Remover originais em até uma hora após o desfecho. Oferecer o ZIP por 24 horas e manter o histórico por sete dias (RN-007 e RN-008). | E-mail permite sair da aplicação. Prazos visíveis evitam prometer guarda permanente. Preservar a confirmação de sucesso na tela. Adiar o envio de confirmação por e-mail e os canais adicionais. |
| Alterações no pedido | Mostrar o progresso por etapa. Ao ajustar uma falha, recuperar a configuração e validar outro envio. | A retomada técnica mantém o pedido. Uma nova extração intencional recebe outra referência. Consultar o [roadmap](../../planejamento/fase5/roadmap.md) para o reuso opcional do original. |

Ao mudar uma decisão, atualizar a regra e o caso de aceite correspondente. Os cenários descrevem resultados esperados, ainda sem execução.
