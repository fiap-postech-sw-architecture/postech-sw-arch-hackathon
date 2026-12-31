# Descoberta de produto do FIAPX Frames

[Planejamento](README.md) · [Casos de uso](casos-de-uso.md) · [Protótipo local](../../prototipos/fiap-x.html)

**As entrevistas são simulações escritas com apoio de IA.** As pessoas, falas e situações são fictícias. As conversas ajudam a encontrar perguntas e montar testes. Não houve coleta com participantes, validação de mercado ou medição de satisfação.

Esta página conserva a primeira conversa com cinco usuários potenciais. Na segunda rodada, [os mesmos perfis examinam exceções](../../arquitetura/domain-storytelling/especialistas-de-dominio.md). O [cenário de investimento](../../requisitos/cenario-e-entrevistas.md) inclui os outros atores. O [levantamento](../../requisitos/levantamento-de-requisitos.md) reúne as jornadas e os critérios para confrontar essas hipóteses.

## Hipótese de produto

Quem recebe um vídeo longo para selecionar imagens quer escolher a frequência e o intervalo, saber se o resultado cabe no plano e voltar na hora de baixar. A confiança depende de conseguir responder a três perguntas.

1. O arquivo chegou e o serviço aceitou meu pedido?
2. As imagens correspondem aos instantes que escolhi no vídeo certo?
3. Quem pode baixar esse ZIP e até quando?

O [enunciado](../../requisitos/fase5/desafio-tech-fase-5.md) define a entrega de imagens em ZIP, a concorrência, a preservação dos pedidos, o acesso por conta, o histórico e o aviso de erro. A [análise do projeto-base](../../requisitos/fase5/gap-analysis-fase-5.md) documenta a frequência fixa (ER-06), o risco de colisão (ER-05) e a listagem global de arquivos (ER-09). O [design funcional](../../requisitos/fase5/design-funcional.md) acrescenta escolhas de produto. Nenhuma fala abaixo altera essas fontes.

## Método

A fase 1 usou [entrevistas simuladas e Domain Storytelling](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p1/tree/a98ec2e7cb2785e98c42de381d4400a7ca4faf6a/docs/arquitetura/domain-storytelling) para ligar conhecimento tácito, atividades, objetos de trabalho e regras. Aqui cada entrevista parte de um episódio. A pergunta seguinte busca uma exceção capaz de mudar a solução. A história de domínio (HD) descreve o fluxo pretendido. A hipótese pode cair no primeiro teste real. Nos diagramas, os atores aparecem em caixas arredondadas. As demais caixas são objetos de trabalho. Os números indicam a ordem das atividades, inclusive quando um objeto volta às mãos do mesmo ator.

Cada perfil de E1 a E5 representa um titular com sua própria conta individual. A idade e o tipo de trabalho não conferem permissões diferentes. Um responsável por produto conduz a conversa e outro registra termos, hesitações e decisões. No teste com pessoas, mostrar a interface só depois de ouvir como elas resolvem a tarefa hoje.

| Conversa | Tarefa e objeto principal | História | Casos de uso |
|---|---|---|---|
| [E1](#e1) · Produção de aulas | Escolher imagens de uma gravação longa | [HD-01](../../arquitetura/domain-storytelling/README.md#hd-01) | [UC-02](casos-de-uso.md#uc-02), [UC-03](casos-de-uso.md#uc-03), [UC-04](casos-de-uso.md#uc-04), [UC-05](casos-de-uso.md#uc-05), [UC-06](casos-de-uso.md#uc-06) |
| [E2](#e2) · Análise de movimento | Examinar um lance curto | [HD-02](../../arquitetura/domain-storytelling/README.md#hd-02) | [UC-03](casos-de-uso.md#uc-03), [UC-07](casos-de-uso.md#uc-07), [UC-09](casos-de-uso.md#uc-09) |
| [E3](#e3) · Revisão de gravações de celular | Conferir instantes em vídeo com FPS variável | [HD-03](../../arquitetura/domain-storytelling/README.md#hd-03) | [UC-02](casos-de-uso.md#uc-02), [UC-03](casos-de-uso.md#uc-03), [UC-07](casos-de-uso.md#uc-07), [UC-08](casos-de-uso.md#uc-08) |
| [E4](#e4) · Produção externa | Recuperar uma transferência ou uma confirmação | [HD-04](../../arquitetura/domain-storytelling/README.md#hd-04) | [UC-05](casos-de-uso.md#uc-05), [UC-06](casos-de-uso.md#uc-06), [UC-08](casos-de-uso.md#uc-08) |
| [E5](#e5) · Edição em estação compartilhada | Reconhecer o resultado, corrigir falha e sair | [HD-05](../../arquitetura/domain-storytelling/README.md#hd-05) | [UC-01](casos-de-uso.md#uc-01), [UC-07](casos-de-uso.md#uc-07), [UC-08](casos-de-uso.md#uc-08), [UC-09](casos-de-uso.md#uc-09), [UC-10](casos-de-uso.md#uc-10), [UC-11](casos-de-uso.md#uc-11) |

## E1

### Lia, 43 anos, produtora de aulas · “Queria folhear a aula”

*Como você escolheu as imagens da última gravação?*

“Ela tinha duas horas. Eu arrastava o cursor, tirava uma captura e voltava porque já tinha pulado o slide. No fim eu tinha um monte de capturas da mesma tela.”

*O que faria com uma pasta de 7.200 imagens?*

“Nem abriria todas. Queria folhear a aula e depois olhar com calma os quinze segundos da demonstração. Se faltar espaço, eu prefiro espaçar as fotos. Preciso ver antes quanto vou baixar.”

*E se a melhor opção fosse um plano maior?*

“Eu olharia o preço, mas tenho que terminar isso hoje. Quando eu voltar, quero encontrar o mesmo trecho. Se tiver de enviar o vídeo todo para tirar quinze segundos, me avisa antes. Eu faço de casa.”

HD-01 · Lia seleciona a gravação. O FIAPX Frames mostra a duração e separa o tamanho do original da previsão do ZIP. Lia experimenta uma imagem por segundo, consulta os planos e volta. Escolhe uma imagem a cada três segundos e confirma o vídeo inteiro. Para examinar só a demonstração, faz outro pedido com o trecho.

```mermaid
flowchart LR
    L("Lia") -->|"1. escolhe"| V["Gravação de 2 h"]
    L -->|"2. pede 1 imagem por segundo"| F("FIAPX Frames")
    F -->|"3. estima"| Z["ZIP de 10,8 GB"]
    L -->|"4. consulta e volta"| P["Comparação de planos"]
    L -->|"5. escolhe 1 imagem a cada 3 s"| F
    F -->|"6. recalcula"| R["2.400 PNGs, cerca de 3,6 GB"]
```

Os valores da história usam os 1,5 MB por PNG da demonstração.

**Teste que pode contrariar a hipótese.** Uma troca de slide visível por 1 s entre duas capturas pode passar despercebida. Pedir a Lia que explique a diferença entre amostrar por tempo e localizar cada mudança de slide. Se ela precisar da segunda tarefa, registrar uma necessidade distinta. Não prometer detecção de cenas no controle de frequência.

## E2

### Caio, 68 anos, analista de movimento · “Uma foto de qual momento?”

*Em que momento uma imagem por segundo deixou de servir?*

“Na hora em que o pé toca o chão. Pedi uma foto e veio a primeira do clipe. Ela mostrava a pista vazia. O contato estava no meio.”

*Se você souber onde está o lance, o que guardaria?*

“Uma do meio para mandar no relatório. Para comparar a passada, eu quero todas as imagens de um trecho curto. Se a câmera gravou quinze por segundo, não me adianta uma pasta dizendo que tem sessenta por segundo.”

*Você descartaria duas imagens iguais?*

“Se são dois momentos gravados, não. A pausa também faz parte do movimento. Tenho que conseguir voltar ao instante certo.”

HD-02 · Caio abre um clipe de 2 s e pede uma captura no centro. O sistema aponta 1 s. Em outro pedido, escolhe uma captura a cada 3 s e recebe o instante 0 s. Para analisar a sequência, seleciona 15 s a 60 FPS e confere 900 arquivos em ordem.

```mermaid
flowchart LR
    C("Caio") -->|"1. seleciona"| V["Clipe de 2 s a 12 FPS"]
    C -->|"2. escolhe o centro"| F("FIAPX Frames")
    F -->|"3. aponta o instante de 1 s"| M["Quadro 12"]
    C -->|"4. pede uma imagem a cada 3 s"| F
    F -->|"5. aponta o instante de 0 s"| I["Quadro 0"]
```

O teste precisa verificar a marca do quadro. Apenas contar os PNGs aprovaria os dois pedidos de uma imagem mesmo com o instante trocado.

## E3

### Bia, 19 anos, revisora de capturas de celular · “Não conserta o relógio por mim”

*Como você confere uma gravação da tela?*

“Tenho uma anotação por segundo. Comparo a tela com o que anotei. Às vezes a tela fica parada, depois muda bem rápido.”

*O que faria se a primeira e a segunda imagem viessem iguais?*

“Eu ia achar que o aplicativo travou. Se o celular gravou um quadro que durou mais de um segundo, quero saber. Preciso de duas posições na sequência para continuar batendo com a planilha.”

*E se a ferramenta escolhesse a próxima imagem diferente?*

“Aí eu ia comparar a linha de um segundo com uma coisa que ainda não aconteceu. Para uma apresentação eu pediria menos imagens. Para a planilha, preciso manter os tempos.”

HD-03 · Bia autoriza a análise do vídeo. O sistema informa que o primeiro quadro cobre duas posições e prevê um único PNG. Bia mantém a taxa e vê no detalhe do pedido que uma captura foi pulada. Ao conferir a planilha, precisa considerar essa diferença.

```mermaid
flowchart LR
    B("Bia") -->|"1. consulta"| P["Planilha por segundo"]
    B -->|"2. autoriza análise"| F("FIAPX Frames")
    F -->|"3. informa"| A["Duas posições, um quadro de origem"]
    B -->|"4. solicita a extração"| F
    F -->|"5. informa uma captura pulada"| Z["ZIP com um PNG"]
```

A [decisão P-01](../../requisitos/fase5/refinamento.md#p-01) preserva a escolha dos instantes, mas deixa uma necessidade de Bia em aberto. O número do arquivo já não identifica a linha da planilha quando há omissões. Observar se o aviso basta ou se há necessidade de consultar os instantes pulados. Duas imagens visualmente iguais de quadros distintos continuam no ZIP.

## E4

### Rui, 32 anos, produtor em campo · “Chegou a cem e sumiu”

*O que aconteceu quando o sinal caiu?*

“Estava no ônibus. A barra chegou a cem. Fechei a tampa, abri de novo e fiquei sem saber se tinha ido. Mandei de novo. Depois apareceram duas pastas.”

*Como você reconhece um envio?*

“Pelo nome, até trocar o cartão da câmera. Os dois chamavam amostra.mp4. Acabei abrindo os dois.”

*E quando você quer mesmo mandar de novo?*

“Quando mudo o corte. Se eu apertei duas vezes porque travou, quero saber o que aconteceu com a primeira. Se eu pedi outro corte, quero os dois.”

HD-04 · Rui inicia o envio. O sistema fornece uma referência. A conexão cai após o último byte. Rui entra novamente, consulta a referência e recupera o pedido aceito. Ao mudar o trecho em F2, inicia outro envio deliberadamente.

```mermaid
flowchart LR
    R("Rui") -->|"1. inicia envio"| F("FIAPX Frames")
    F -->|"2. fornece"| E["Referência do envio"]
    R -->|"3. transfere"| V["Vídeo e seleção"]
    F -->|"4. registra antes da queda"| P["Pedido aceito"]
    R -->|"5. consulta ao voltar"| E
    F -->|"6. recupera na mesma conta"| P
```

O caso alternativo mantém a mesma referência se ainda faltarem bytes e a janela de retomada estiver aberta. Uma repetição de rede e um novo pedido deliberado precisam de ações distintas na tela.

## E5

### Nara, 56 anos, editora em plantão · “O computador fica, eu saio”

*Como você entrega o posto ao próximo turno?*

“Eu saio da conta. Volto no dia seguinte. Não posso deixar a janela aberta para ver se acabou.”

*O que gostaria de receber fora da aplicação?*

“Se não deu certo, me avisa. Já veio um e-mail com o nome inteiro de um arquivo que entregava a pauta. Quero só um número e uma orientação para entrar de novo.”

*E se você voltar depois do prazo?*

“Se foi concluído, me mostra que terminou e que o prazo passou. Se falhou, diz o que dá para mudar. Eu tenho o vídeo original comigo.”

*Como você tentaria outra vez?*

“Eu usaria o mesmo corte. Se for preciso escolher o vídeo de novo, tudo bem. Só não quero refazer as contas de cabeça.”

HD-05 · Nara dispara duas extrações e encerra a sessão. Uma conclui e a outra falha. O serviço envia um aviso da falha. O próximo turno usa outra conta e só vê os próprios pedidos. Nara retorna, baixa o ZIP vigente, abre a falha e inicia uma nova seleção com os parâmetros anteriores. Ao expirar a janela de download, a conclusão permanece no histórico.

```mermaid
flowchart LR
    N("Nara") -->|"1. solicita duas extrações"| F("FIAPX Frames")
    N -->|"2. encerra"| S["Sessão no computador compartilhado"]
    F -->|"3. publica o primeiro resultado"| Z["ZIP privado"]
    F -->|"4. comunica a segunda falha"| A["Aviso sem nome do vídeo"]
    N -->|"5. volta à conta e baixa"| Z
    N -->|"6. recupera para novo envio"| C["Trecho e frequência"]
```

## Jornada e mapa de empatia

Leitura hipotética das falas. Os comportamentos indicam o que observar no teste. Os receios são inferências a confirmar com a pessoa.

| Momento | O que a pessoa diz ou vê | Comportamento a observar | Receio inferido | Resposta da interface e critério |
|---|---|---|---|---|
| Seleção | “São quinze segundos” | Compara 15 s com o tamanho do arquivo | Gastar o pacote de dados | Avisar que o original inteiro será transferido antes de iniciar a análise. CA-03 e CA-19 |
| Escolha | “Uma foto” | Alterna entre centro e frequência | Perder o lance | Mostrar o primeiro instante e a contagem. CA-05 e CA-18 |
| Orçamento | Dois valores arredondados parecem iguais | Tenta entender por que o botão bloqueou | Pagar ou perder ajustes | Expor a previsão com precisão suficiente e oferecer ajuste. CA-19 e CA-21 |
| Envio | “Cem por cento” | Fecha a tela, volta e tenta reenviar | Duplicar trabalho | Exibir referência até receber o identificador. CA-11 e CA-20 |
| Espera | Nomes iguais e conclusão fora de ordem | Abre os detalhes de cada pedido | Baixar o material errado | Vincular status, contagem e link ao identificador. CA-07 e CA-09 |
| Desfecho | “Concluído · Expirado” ou “Falhou” | Decide entre baixar, corrigir e enviar de novo | Perder o resultado ou expor a pauta | Exibir prazo, causa e ação cabível. CA-08, CA-12, CA-14 e CA-15 |

## O que mudou com a segunda conversa

| Retorno e jornada | Dúvida que a primeira conversa deixou | Consequência para o desenho |
|---|---|---|
| [E1](../../arquitetura/domain-storytelling/especialistas-de-dominio.md#e1) · [J-01](../../requisitos/levantamento-de-requisitos.md#j-01) | Voltar à seleção ou pedir outro corte depois de ver o primeiro ZIP? | Separar a janela para confirmar o mesmo envio da permissão opcional de reuso em F3. A amostra pode perder uma troca rápida de slide. |
| [E2](../../arquitetura/domain-storytelling/especialistas-de-dominio.md#e2) · [J-02](../../requisitos/levantamento-de-requisitos.md#j-02) | Uma imagem resolve se o contato do pé não estiver exatamente no centro? | Dar controle do trecho e mostrar o instante escolhido. Conferir por teclado e comparar marcas no vídeo. |
| [E3](../../arquitetura/domain-storytelling/especialistas-de-dominio.md#e3) · [J-03](../../requisitos/levantamento-de-requisitos.md#j-03) | Duas omissões dizem quais linhas da planilha usam o mesmo PNG? | A, A, A, C e A, A, C, C têm totais iguais. O aviso é obrigatório. Avaliar o mapa opcional de F4 pela terceira linha. |
| [E4](../../arquitetura/domain-storytelling/especialistas-de-dominio.md#e4) · [J-04](../../requisitos/levantamento-de-requisitos.md#j-04) | A rede voltou depois de vencer o prazo. O pedido chegou? | Primeiro recuperar o que foi aceito. Se o prazo encerrou o envio sem aceite, solicitar o arquivo novamente. Em F3, avaliar o prazo de reuso separadamente do protocolo já emitido. |
| [E5](../../arquitetura/domain-storytelling/especialistas-de-dominio.md#e5) · [J-05](../../requisitos/levantamento-de-requisitos.md#j-05) | Recuperar as escolhas serve quando o novo vídeo já vem editado? | Revalidar o trecho e a frequência. A eventual adesão à biblioteca de F5 seria por original. Uma vinheta recorrente e uma entrevista restrita têm necessidades diferentes. |

<a id="decisões-a-validar"></a>

## Decisões e hipóteses a testar

As [regras P-01 a P-06](../../requisitos/fase5/refinamento.md) foram aprovadas em 31/12/2026. A aprovação é uma decisão de produto. A utilidade para pessoas reais e a capacidade da aplicação ainda precisam de evidência. P-05 e P-06 vieram do refinamento técnico. Os testes seguem o [design](../../requisitos/fase5/design-funcional.md), os [cenários de aceite](../../requisitos/fase5/cenarios-de-aceite.md) e a ordem do [roadmap](roadmap.md).

| Decisão | Regra que afeta a tarefa | O que observar |
|---|---|---|
| P-01 · Amostragem variável | Manter um PNG por quadro de origem selecionado. Avisar quantas capturas foram puladas na prévia e no pedido, sem confirmação. | Se Bia atribui o total menor a uma falha. Se distingue pixels iguais de um mesmo quadro repetido. |
| P-02 · Análise sem pedido | Quando a análise no servidor exigir uma escolha, permitir “Continuar” ou “Descartar” por 24 h desde o fim da análise. Mostrar o vencimento. | Se Lia encontra o envio em “Aguardando configuração”, distingue a falta de protocolo e reconhece que consultar planos não prorroga o prazo. |
| P-03 · Previsão incerta | Com fonte e seleção válidas, pedir confirmação explícita do risco de não gerar o ZIP. Uma mudança invalida essa confirmação. Excesso conhecido bloqueia. | Se Lia sabe explicar o risco e percebe que o plano permanece o mesmo. |
| P-04 · Ajuste após falha ou expiração | Recuperar parâmetros, solicitar o arquivo novamente e revalidar a escolha. Novo protocolo só com novo aceite. | Se Nara entende por que um corte longo demais precisa de ajuste e consegue reencontrar o histórico anterior. |
| P-05 · Análise em curso | Encerrar após 2 h desde a finalização durável do original sem parecer, incluindo a espera pela análise. Sem pedido ou aviso de falha. | Se Rui diferencia o fim da análise sem sucesso de um pedido aceito que ainda está em fila. |
| P-06 · Ordenação | Numerar sem saltos, com largura uniforme de pelo menos quatro algarismos, a partir do total de PNGs. Usar ZIP64 se necessário. | Se Caio confere a sequência por nome em pastas com 9.999 e 10.000 arquivos e consegue abrir o ZIP de teste com 65.536 entradas. |

## Como substituir as simulações por evidência

1. Convidar pessoas que já extraem imagens com diferentes tipos de câmera, conexão e estação de trabalho. Variar idade, experiência com vídeo e uso de tecnologias assistivas de forma independente. Começar por uma sessão por perfil e buscar deliberadamente um caso que contradiga cada hipótese. O exercício é qualitativo.
2. Pedir autorização para a sessão, explicar a finalidade, permitir interrupção e oferecer participação sem gravação. Usar contas de teste, vídeos sintéticos e códigos de sessão. Evitar registrar nomes, contatos, credenciais, imagens pessoais ou links privados.
3. Pedir que a pessoa descreva um episódio recente, o resultado esperado e como o conferiu. Não apresentar soluções nessa etapa. Depois, pedir que pense em voz alta e realizar as tarefas da tabela, sem sugerir botões.
4. Testar a seleção e os planos no HTML. Usar cartões de cenário para telas ausentes. Registrar à parte o que depender da aplicação com servidor. Repetir com teclado, tela estreita e temas claro e escuro. Alternar a ordem dos casos para evitar que a primeira tentativa ensine a resposta.
5. Para cada tarefa, anotar versão, código da sessão, resposta prevista pela pessoa, ação, resultado, intervenção, erro e trecho de fala autorizado. Pedir que explique o resultado com as próprias palavras. Descartar notas identificáveis ao terminar a síntese.
6. Produto e engenharia confrontam cada achado com a regra e o teste. Qualquer exposição entre contas, ação financeira involuntária, pedido duplicado ou conclusão incorreta impede aprovar o fluxo. Uma ambiguidade que faça a pessoa escolher o instante errado exige ajuste e nova rodada. Registrar também explicações alternativas e resultados que contrariem a hipótese.

| Tarefa sem roteiro de cliques | Meio necessário | Evidência de compreensão |
|---|---|---|
| Tirar uma imagem do meio de “Farol da ilha.mp4” e depois uma do início | Protótipo | Distingue 1 s de 0 s antes de baixar |
| Fazer “Voo sobre a serra.mp4” caber no Essencial, consultar o Max e voltar | Protótipo | Explica os 2.400 PNGs a `1/3` se escolher essa taxa, reconhece outras combinações válidas e identifica que seu plano continua gratuito |
| Prever o resultado de uma gravação irregular | [Exemplo do protótipo](../../prototipos/fiap-x.html#variavel) e cartão P-01 com marcas em 0 s, 1,2 s, 1,5 s e 1,8 s | Identifica a repetição, explica o aviso e prevê um PNG a 1/s e dois PNGs a 2/s |
| Voltar com a escolha pendente há 23 h 59 min e, em outro caso sem aceite, há 24 h | Cartão P-02 e aplicação em F2 | Continua o primeiro envio sem transferir outra vez. Explica por que o segundo precisa de novo envio |
| Decidir o que fazer sem previsão de tamanho e com previsão acima do limite | Cartão P-03 e aplicação em F2 | Distingue confirmação do risco de um impedimento que exige ajuste |
| Achar um envio depois de uma queda e explicar o que fazer com uma falha | Aplicação em F1 e cartão P-04 para os ajustes de F2 | Recupera um único protocolo quando houve aceite. Ao corrigir uma falha, espera outro protocolo |
| Consultar um vídeo ainda em análise e outro já aceito depois de duas horas | Cartão P-05 e relógio de teste | Reconhece que o primeiro envio sem parecer se encerrou e que o segundo conserva o pedido |
| Tentar consultar o ZIP em outra conta e, depois, voltar à conta original com o prazo vencido | Aplicação em F1 e F2 | A segunda conta não vê dados da primeira. O titular reconhece o sucesso e a expiração |
| Ordenar imagens pelo nome e abrir um arquivo com mais de 65.535 entradas | ZIPs de controle de P-06 | Confere primeiro, último e transição de 9.999 para 10.000 sem lacuna nem troca de ordem |

Ao mudar uma decisão, guardar a justificativa e o caso que a motivou, atualizar a regra vigente, seus [casos de uso](casos-de-uso.md), o cenário de aceite e a tela afetada na mesma revisão. Manter o enunciado original e as evidências da engenharia reversa intactos.
