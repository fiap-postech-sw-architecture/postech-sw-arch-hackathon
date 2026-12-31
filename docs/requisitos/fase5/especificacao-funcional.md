# FIAPX Frames · Especificação funcional da Fase 5

> [Início](../../../README.md) · [Requisitos](../README.md) · [Engenharia reversa](gap-analysis-fase-5.md) · [Cenários de aceite](cenarios-de-aceite.md)

> Atualização de 31/12/2026. [P-01](refinamento.md#p-01) define a amostragem sem repetir o mesmo quadro de origem. Para trecho, frequência, limites, retomada, progresso e planos, prevalece o [design funcional](design-funcional.md#mudanças-na-v03). Os valores de 100 MiB, 120 s e 240 PNGs são hipóteses anteriores.

**Versão 0.3 · 27/12/2026 · Em validação funcional.** A [revisão do escopo](revisao-funcional.md) registra as correções e as alternativas consideradas. O [planejamento da fase](../../planejamento/fase5/README.md) propõe a arquitetura e a divisão do trabalho a partir do design. O [refinamento funcional](refinamento.md) distingue novas hipóteses das regras já aprovadas.

## O que o usuário deve conseguir fazer

Uma pessoa entra no FIAPX Frames, escolhe quantas imagens por segundo deseja extrair e envia um vídeo. Após receber o identificador, pode sair. Ao voltar, encontra seus envios, inclusive os que ainda estão em andamento ou falharam. Quando um pedido termina com sucesso, pode baixar um ZIP com as imagens extraídas daquele vídeo. Se o processamento falhar, encontra o motivo no histórico e pode acompanhar o envio do aviso.

O primeiro recorte mantém uma tela web simples em português e um arquivo por envio. Permite vários envios simultâneos, inclusive da mesma conta. Após o aceite, o usuário não precisa deixar a página aberta nem consultar uma ferramenta técnica para recuperar o resultado.

Para revisar o escopo em uma leitura curta, comece pelo [quadro de decisões](#decisões-para-validar-antes-do-planejamento). Cada linha remete às regras detalhadas ou às funcionalidades adiadas.

### Como interpretar as decisões

- **FIAP** indica o objetivo expresso no [enunciado](desafio-tech-fase-5.md). A página 2 descreve o produto e as páginas 3 e 4 delimitam requisitos e entrega.
- **ER** identifica um comportamento observado na [análise do protótipo](gap-analysis-fase-5.md#o-que-o-protótipo-oferece). Manter uma característica do protótipo é uma escolha de compatibilidade.
- **Decisão de produto** identifica uma escolha confirmada no levantamento. Manter as funções do protótipo e aceitar uma taxa configurável por envio, inclusive fracionária, são decisões de 27/12/2026. O PDF não especifica uma taxa e o protótipo usa `fps=1` fixo.
- **Derivado** indica uma condição necessária para tornar o fluxo demonstrável ou coerente. **Proposta** indica uma escolha sujeita a validação. Nos itens de origem mista, os detalhes de aceite que excedem o texto do PDF são propostas para validação pela equipe.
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
| RF-002 | Enviar um arquivo por solicitação. Mostrar os formatos e limites antes da transferência, permitir a escolha da taxa e indicar o andamento de cada envio. Aceitar outro vídeo na mesma tela enquanto os anteriores processam. | FIAP p. 2, ER-01, ER-02. Interface preservada. Taxa por decisão de produto. | CA-02, CA-03, CA-09, CA-18, CA-19 |
| RF-003 | Recusar envio ausente, vazio, incompleto, com mais de um arquivo ou fora dos limites verificáveis no recebimento. Recusar taxas inválidas antes do aceite e explicar como corrigi-las. Um conteúdo inválido descoberto depois do aceite segue RF-010. | Derivado de ER-02, ER-03 e ER-12. | CA-03, CA-04, CA-12, CA-18, CA-19 |
| RF-004 | Confirmar o recebimento com identificador recuperável assim que o pedido estiver registrado, sem esperar pela extração. Distinguir recusa de confirmação incerta. Recuperar o mesmo pedido pela referência mesmo após perda da resposta ou repetição simultânea. | Derivado da FIAP p. 3 e ER-04. | CA-02, CA-10, CA-11, CA-16, CA-18, CA-20 |
| RF-005 | Extrair imagens em ordem de reprodução na taxa inteira ou fracionária escolhida para o vídeo, conforme RN-004. Salvar cada quadro de origem uma só vez e informar as capturas puladas. Manter a taxa nas retomadas. Não incluir áudio ou o vídeo original. | FIAP p. 2 e ER-06. Taxa configurável por decisão de produto. | CA-02, CA-04, CA-05, CA-09, CA-18, CA-19 |
| RF-006 | Gerar um único ZIP por solicitação bem-sucedida. Publicar somente o conjunto completo de PNGs legíveis e numerados. Exibir a quantidade real. | FIAP p. 2, ER-06 a ER-08. | CA-02, CA-04, CA-05, CA-06, CA-18, CA-19 |
| RF-007 | Listar os pedidos do titular, por aceite mais recente, com identificador, referência, nome original como texto, taxa, horário e estado. Mostrar o total de ZIPs vigentes e, no detalhe do pedido, avisar se houve capturas puladas. Carregar ao entrar, atualizar por pedido ao mudar de estado e permitir atualização manual. Distinguir lista vazia de erro de consulta. | FIAP p. 3, ER-01 e ER-09. Campos e ordenação propostos. | CA-01, CA-02, CA-07, CA-08, CA-09, CA-12, CA-15, CA-18, CA-20 |
| RF-008 | Disponibilizar o ZIP concluído para download repetido pelo titular enquanto vigente. Confirmar o sucesso na tela com a quantidade de imagens e o link de download. No histórico, mostrar também nome do ZIP, tamanho, data de conclusão e prazo. Informar indisponibilidade sem devolver conteúdo parcial. | FIAP p. 2, ER-07 a ER-10. | CA-02, CA-06, CA-08, CA-09, CA-15 |
| RF-009 | Restringir envio, consulta e download à identidade autorizada. Uma conta não vê dados, referências ou respostas de outra, mesmo com link direto ou mudança de sessão no mesmo navegador. Não revelar a existência de pedido alheio. | Derivado da FIAP p. 3, ER-05 e ER-10. | CA-01, CA-08, CA-09, CA-11, CA-20 |
| RF-010 | Registrar falha definitiva com motivo compreensível e ação sugerida. Preservar o registro caso o usuário decida enviar outro vídeo. Nenhum resultado parcial conta como sucesso. | Derivado da FIAP p. 3, ER-08 e ER-12. | CA-04, CA-06, CA-09, CA-12, CA-13, CA-19 |
| RF-011 | Avisar o titular sobre falha definitiva depois do aceite, inclusive com a página fechada. Permitir consultar a falha mesmo quando o canal de aviso estiver indisponível. | FIAP p. 3, ER-12. Canal proposto em RN-007. | CA-12, CA-13, CA-14, CA-19 |
| RF-012 | Processar pelo menos dois vídeos com extrações sobrepostas no tempo, da mesma conta ou de contas diferentes. Cada pedido conserva suas imagens e seu próprio desfecho. | FIAP p. 3, ER-05. | CA-09, CA-13 |
| RF-013 | Preservar cada solicitação aceita sob qualquer carga. Recuperar o processamento sem pedir o original novamente. No pico de referência de CA-10, aceitar todos os envios válidos. Em caso de sobrecarga, nunca descartar silenciosamente um envio nem simular um aceite. | FIAP p. 3, ER-04 e ER-11. | CA-10, CA-11, CA-13 |
| RF-014 | Informar a validade do resultado, retirar downloads vencidos e descartar arquivos sem apagar prematuramente o histórico. | Proposta derivada de ER-11 e da necessidade de limitar a retenção dos arquivos pessoais ([RN-008](#rn-008--disponibilidade-e-descarte)). | CA-15, CA-16 |

## Estados e direitos do titular

O aceite ocorre quando o serviço já consegue recuperar, após reinício, o vídeo completo, a conta, a taxa, a referência do envio e o pedido. A confirmação pode se perder no caminho até o navegador. O estado que a tela mostra para a transferência e o estado de uma solicitação aceita têm significados diferentes.

| Situação da transferência | O que o titular pode fazer |
|---|---|
| Enviando | Aguardar a confirmação. O fim da transmissão dos bytes, por si só, não confirma o aceite. |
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

Com a tela aberta e a sessão ativa, atualizar cada pedido pelo identificador, mesmo para arquivos de nomes iguais. Mostrar “Processando” enquanto houver trabalho em andamento. Ao terminar, destacar o sucesso com contagem e download, ou a falha com motivo e orientação. Preservar os outros resultados quando chegarem respostas fora de ordem. Um pedido rápido pode aparecer já concluído, sem simulação de progresso.

Encerrar ou trocar a sessão retira os dados da conta anterior da tela. Respostas tardias dessa sessão não podem reaparecer para a próxima conta. A saída após o aceite não cancela trabalho. O titular reencontra o pedido ao entrar novamente.

O total de ZIPs vigentes conta somente pedidos concluídos do titular, dentro do prazo de download. Uma indisponibilidade temporária não altera a contagem. No vencimento, retirar o link e descontar o ZIP, mantendo o estado “Concluído” no histórico.

## Regras de negócio propostas

### RN-001 · Entrada e compatibilidade

Manter a lista de extensões da referência, sem distinguir maiúsculas e minúsculas. O formulário e a mensagem de validação devem anunciar a mesma lista. O arquivo precisa corresponder ao formato declarado, conter vídeo decodificável e produzir imagens. Uma extensão permitida em um arquivo de texto não o torna válido.

Para homologação, exigir ao menos um exemplo reproduzível por combinação abaixo. Esses pares são propostas de cobertura. O ZIP da FIAP não traz exemplos que comprovem os codecs. Outros codecs podem ser aceitos quando decodificáveis, sem promessa de suporte universal.

| Contêiner | MP4 | AVI | MOV | MKV | WMV | FLV | WebM |
|---|---|---|---|---|---|---|---|
| Vídeo de referência | H.264 | MPEG-4 Parte 2 | H.264 | H.264 | WMV2 | FLV1 | VP9 |

Se um par falhar, registrar a incompatibilidade e corrigir ou propor uma alternativa testável para a mesma extensão. Recusar arquivos só com áudio. Para vídeos com várias faixas de imagem, usar a primeira faixa de vídeo reproduzível, ignorando capas anexadas.

### RN-002 · Limites do primeiro recorte

Os limites abaixo são **hipóteses de ensaio**. A FIAP não fornece valores numéricos para as entradas. Exibir os limites ao titular antes de iniciar o envio.

| Momento | Regra proposta | Resultado se exceder |
|---|---|---|
| Antes do aceite | Um arquivo não vazio, extensão permitida e até 100 MiB (104.857.600 bytes). Taxa válida conforme RN-004. | Recusar o envio e explicar a correção. |
| Após o aceite, na leitura do vídeo | Até 120 s de vídeo. A matriz decodificada pode ter até 1.920 pixels no lado maior e 1.080 no menor. Aceitar vídeo vertical. | Registrar falha de conteúdo e indicar o limite atingido. |
| Após o aceite, ao determinar a duração | Até 240 PNGs por pedido, calculados conforme RN-004. | Interromper ao identificar o excesso. Informar a contagem prevista quando conhecida e sugerir reduzir a taxa ou a duração. |

Aplicar duração e dimensões à faixa escolhida em RN-001. Áudio mais longo e capas não contam. Aplicar RF-010 e RF-011 às falhas definitivas após o aceite. Nunca reduzir a taxa, encurtar o vídeo ou publicar só as primeiras 240 imagens para caber no limite.

O teto proposto acomoda 120 s a 2 imagens por segundo e 60 s a 4. A taxa pode ser maior em clipes mais curtos. A quantidade de imagens não assegura um tamanho de ZIP. Medir o volume e o tempo com pelo menos dois vídeos simultâneos no limite antes de fixar esse valor.

### RN-003 · Identidade e repetição

A tela apresenta uma referência antes da transferência e permite recuperá-la na mesma conta e no mesmo navegador após fechar a página. Ela identifica a intenção de envio. O identificador do pedido só existe depois do aceite.

- **Ainda sem confirmação.** Ao retornar, consultar a referência. Se ainda for necessário transferir o vídeo, oferecer a repetição com o mesmo arquivo, taxa e referência. A ausência momentânea de pedido não descarta um aceite em curso.
- **Primeiro aceite.** Para a mesma conta e referência, somente uma operação pode registrar o pedido. Duas transmissões equivalentes, mesmo simultâneas, convergem para o mesmo identificador. Em caso de conteúdo ou taxa distintos, prevalece o primeiro aceite e a outra operação informa conflito.
- **Equivalência.** Comparar os bytes do vídeo e a taxa efetiva. O nome não altera a equivalência. Taxas `1/3` e `2/6` são iguais, assim como o padrão omitido e `1`. Consultar um pedido já aceito dispensa nova transferência.
- **Novo envio.** Uma ação deliberada de enviar novamente usa outra referência e pode gerar outro pedido, mesmo com os mesmos bytes. A mesma referência em contas distintas não cria vínculo entre elas.

A repetição segura vale enquanto houver histórico, inclusive após o descarte do vídeo e o vencimento do ZIP. Não estender prazos, recriar um resultado ou reabrir um pedido encerrado. Após o descarte do histórico, orientar um novo envio.

### RN-004 · Regra de amostragem

**Decisão de produto.** Cada envio permite escolher a taxa em **imagens por segundo**. Aceitar um inteiro positivo ou uma fração `p/q` com numerador e denominador inteiros positivos. A taxa `1/3` significa uma imagem a cada três segundos. A taxa `2/3` distribui duas imagens uniformemente a cada três segundos.

**Entrada proposta.** Usar `1` quando o campo ficar vazio. Para cada inteiro informado, inclusive os dois termos de uma fração, aceitar de um a nove algarismos decimais e valor maior que zero. Verificar o comprimento antes de simplificar. O formato fracionário usa uma única barra, sem sinais ou separadores decimais. Mostrar no formulário o intervalo correspondente à escolha, por exemplo “1 imagem a cada 3 segundos”. Se o valor informado for inválido, pedir correção antes do aceite. Registrar a taxa no pedido e exibi-la no histórico. Um novo envio pode usar outra taxa sem afetar os anteriores.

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

Cada ZIP contém somente os PNGs do pedido em sua raiz, de `frame_0001.png` até o número final, sem saltos, nomes repetidos ou imagens de outro pedido. A ordem é identificável pelo nome. Quadros distintos podem ter aparência idêntica em cenas paradas. A contagem mostrada coincide com a quantidade de arquivos íntegros e com a amostra esperada.

O nome do arquivo para download deve distinguir solicitações, mesmo com vídeos homônimos. O sistema só oferece o arquivo após o fechamento e a verificação do conjunto completo. Se o download cair, a pessoa pode iniciá-lo outra vez dentro da validade, sem processar de novo.

### RN-006 · Falhas e recuperação

| Situação | Comportamento proposto |
|---|---|
| Transferência interrompida antes de completar o envio | Não confirmar recebimento. Permitir repetir a tentativa com a mesma referência. Limpar resíduos. |
| Resposta perdida após aceite | Consultar o histórico ou repetir a operação. Manter um único pedido. |
| Arquivo sem vídeo, corrompido, incompatível ou além dos limites de processamento | Registrar falha definitiva. Indicar como corrigir ou converter o vídeo, sem expor caminhos, comandos ou saída técnica. |
| Interrupção transitória ou tentativa travada | Retomar automaticamente no mesmo pedido. Conservar o original e ocultar resultados parciais. |
| Espera por capacidade ou serviço interrompido | Conservar o pedido. O tempo de espera não consome tentativas. Só retomar quando for possível iniciar o trabalho. |
| Falhas transitórias repetidas | Propor até três tentativas no total, incluindo a primeira. Esgotada a última, registrar falha definitiva e orientar novo envio. |
| Consulta ou download temporariamente indisponível | Informar indisponibilidade e permitir tentar novamente. Não apresentar lista vazia nem converter uma conclusão em falha. |

Contar cada tentativa uma única vez quando começar o trabalho efetivo, inclusive se esse trabalho começar pela leitura ou validação. Reiniciar o serviço não zera a contagem. Para o ensaio, considerar travada uma tentativa após 60 segundos consecutivos sem avanço com o serviço disponível. Leitura de novos trechos, avanço da validação, extração ou compactação contam como progresso. A falta de um novo PNG, isoladamente, não caracteriza travamento. Medir esse intervalo antes de adotá-lo em produção.

Só a tentativa vigente pode publicar o resultado ou determinar o desfecho. Ignorar conclusões e falhas tardias de tentativas substituídas, mesmo enquanto a substituta ainda trabalha. Elas não podem mudar o estado, o ZIP ou o aviso. Após a recuperação do serviço, todo pedido aceito deve chegar a um desfecho único.

### RN-007 · Notificação

Usar e-mail vinculado à conta para a falha definitiva. A mensagem identifica o pedido, explica a categoria do problema e orienta consultar o histórico após autenticação. Omitir anexos, nome do vídeo, conteúdo, credenciais e links públicos. Na demonstração, uma caixa de teste controlada permite verificar a entrega sem usar dados reais.

Registrar um aviso lógico por pedido falho. Uma interrupção entre o registro da falha e a primeira tentativa de envio não pode perder o aviso. Tentativas recuperadas, recusas e sucessos não geram esse aviso. Se o canal ficar indisponível, conservar o aviso pendente e reenviá-lo após recuperação enquanto o histórico estiver vigente, sem reprocessar o vídeo. Desistir do envio após a expiração do histórico. Distinguir aviso pendente de envio confirmado pelo canal. Não prometer leitura pelo destinatário ou entrega física exatamente uma vez.

### RN-008 · Disponibilidade e descarte

Prazos internos sugeridos para a demonstração, sujeitos à validação. O enunciado não fixa retenção. Considerar abandonada a transferência incompleta quando o cliente a encerra ou após cinco minutos consecutivos sem receber novos bytes. A espera por processamento de um vídeo já recebido não conta como abandono.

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

A página 2 menciona desenho de arquitetura, microsserviços, qualidade e mensageria. Explicar na entrega como cada conceito foi aplicado ou justificar a opção adotada. A lista de tecnologias das páginas 3 e 4 é recomendada. A decisão sobre como cumprir essas condições virá após o recorte funcional. A [conferência da entrega](cenarios-de-aceite.md#entrega) mantém as obrigações acadêmicas separadas do fluxo do usuário.

## Decisões para validar antes do planejamento

| Tema | Recomendação | Por que vale manter ou adiar |
|---|---|---|
| Acesso e experiência | Contas previamente criadas, com usuário, senha e e-mail. Uma tela web para enviar, consultar e baixar. | Preserva a demonstração do protótipo e permite verificar isolamento com duas contas. Adiar cadastro público, papéis administrativos e recuperação de senha. |
| Formatos e limites | Preservar as sete extensões. Validar os pares de teste e os limites propostos de 100 MiB, 120 s e 1.920 × 1.080, inclusive em orientação vertical (RN-001 e RN-002). | Confirmar compatibilidade por amostra. Usar MP4/H.264 na apresentação não restringe o produto a esse par. |
| Extração | Taxa configurável por vídeo confirmada, inclusive frações. Validar início em 0 s, padrão `1`, nove algarismos por termo e até 240 imagens por ZIP (RN-002, RN-004 e RN-005). | A taxa determina o volume de imagens. Adiar galeria, edição e modo de captura de todos os quadros da fonte. |
| Confiabilidade | Repetir com a mesma referência sem duplicar o pedido. Ensaiar três tentativas, 60 s sem avanço e pico de 20 envios em dez segundos (RN-003, RN-006, CA-10 e CA-13). | Uma espera longa, uma resposta perdida e um novo envio intencional são situações diferentes. Ignorar essa distinção produz duplicação ou perda. |
| Aviso e retenção | Avisar por e-mail em falha definitiva. Remover originais em até uma hora após o desfecho. Oferecer o ZIP por 24 horas e manter o histórico por sete dias (RN-007 e RN-008). | E-mail permite sair da aplicação. Prazos visíveis evitam prometer guarda permanente. Preservar a confirmação de sucesso na tela. Adiar o envio de confirmação por e-mail e os canais adicionais. |
| Alterações no pedido | Permitir um novo envio após falha e manter a indicação de processamento. Adiar cancelamento, reprocessamento sem novo envio, seleção de vários arquivos de uma vez e progresso percentual. | Essas funções criam novos estados e regras de recuperação sem resolver lacuna expressa do enunciado. |

Para fechar a preparação, registrar as decisões validadas pela equipe junto dos respectivos critérios de aceite. Em caso de mudança, atualizar a regra e o caso correspondente antes de planejar. Os cenários descrevem resultados esperados, ainda sem execução.
