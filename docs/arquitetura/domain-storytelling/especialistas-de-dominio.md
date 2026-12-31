# Especialistas de domínio e entrevistas com usuários potenciais

[Histórias editáveis no Egon](README.md) · [Primeira rodada](../../planejamento/fase5/descoberta.md) · [Cenário de negócio, equipe e investidores](../../requisitos/cenario-e-entrevistas.md) · [Jornadas](../../requisitos/levantamento-de-requisitos.md)

**Exercício fictício de descoberta.** As pessoas, situações e falas das duas rodadas foram criadas com apoio de IA. Não houve entrevistas com participantes reais. Especialista aqui é quem conhece a tarefa no dia a dia. As cinco pessoas usariam o produto com o mesmo tipo de conta. Idades e ocupações dão contexto aos relatos, sem predizer habilidade, necessidade de assistência ou disposição a pagar.

## Quem conhece cada parte do trabalho

| Retorno | Especialista e contexto | Objeto que permite conferir a história | Diagrama e arquivo editável | Jornada |
|---|---|---|---|---|
| [E1](#e1) | Lia, 43 anos, produtora de aulas | Gravação da aula e roteiro com a hora da demonstração | [HD-01](README.md#hd-01) · [Egon](01-aula.egn) | [J-01](../../requisitos/levantamento-de-requisitos.md#j-01) |
| [E2](#e2) | Caio, 68 anos, analista de movimento | Clipe numerado e relatório de passada | [HD-02](README.md#hd-02) · [Egon](02-lance.egn) | [J-02](../../requisitos/levantamento-de-requisitos.md#j-02) |
| [E3](#e3) | Bia, 19 anos, revisora de capturas de celular | Gravação de tela e planilha por instante | [HD-03](README.md#hd-03) · [Egon](03-celular.egn) | [J-03](../../requisitos/levantamento-de-requisitos.md#j-03) |
| [E4](#e4) | Rui, 32 anos, produtor em campo | Dois cartões com arquivos chamados `amostra.mp4` | [HD-04](README.md#hd-04) · [Egon](04-retomada.egn) | [J-04](../../requisitos/levantamento-de-requisitos.md#j-04) |
| [E5](#e5) | Nara, 56 anos, editora em plantão | Pauta restrita, dois pedidos e uma estação compartilhada | [HD-05](README.md#hd-05) · [Egon](05-plantao.egn) | [J-05](../../requisitos/levantamento-de-requisitos.md#j-05) |

## Roteiro da segunda rodada

Começar pelo episódio da primeira conversa. Pedir que a pessoa reconstrua uma decisão com os objetos que tinha à mão. Introduzir uma exceção por vez e ouvir como ela reconheceria um erro. Só então apresentar alternativas de interface. Em cada retorno, a leitura de produto e o teste sugerido ficam fora das falas. As escolhas do produto estão no [refinamento](../../requisitos/fase5/refinamento.md). Os limites e as opções de implementação seguem o [roadmap](../../planejamento/fase5/roadmap.md).

## E1

### Lia e a demonstração de quinze segundos

*Na [primeira conversa](../../planejamento/fase5/descoberta.md#e1), você queria folhear a aula. O que precisava entregar no fim do dia?*

Lia — Uma folha com quatro imagens do professor montando o circuito. A aula tinha duas horas. Eu sabia o assunto, mas o relógio do roteiro marcava o começo da aula presencial. A gravação começou depois. Minha primeira tarefa era achar a bancada.

*Como perceberia que a amostra foi insuficiente?*

Lia — Se já aparecesse o circuito pronto, eu voltaria alguns segundos no vídeo. Para localizar a bancada posso pular bastante coisa. Para mostrar a ligação dos fios, preciso das duas mãos na ordem certa.

*Imagine que o trecho pese bem pouco, mas o sistema precise ler o vídeo inteiro. O que faria?*

Lia — Na escola eu tenho rede. No trem, se eu achar que vou mandar quinze segundos e o pacote acabar, perdi o resto do dia. Quero saber o tamanho da ida e o da volta.

*Você terminou o envio, a análise já está pronta, mas precisa sair para outra aula. O que procuraria ao voltar?*

Lia — Um horário. Se a aula acaba às seis, “por pouco tempo” não me ajuda. E eu ainda não sei se dei a ordem para fazer as imagens.

*Como decidiria se vale o risco de não caber?*

Lia — Para ver o assunto geral, tento com menos fotos. Se já achei o trecho, prefiro tentar com tudo e saber que pode não sair arquivo. Não entendo por que eu teria que pagar antes de saber o tamanho.

*Quando precisaria de uma segunda extração?*

Lia — Depois de ver a primeira. Se eu puder fazer isso hoje, ótimo. Uma semana depois, provavelmente já montei o material. A escola continua com o vídeo.

**Leitura de produto.** Distinguir arquivo de entrada, previsão do ZIP e tamanho verificado. P-02 permite concluir uma seleção pendente. P-03 exige que Lia confirme o risco de uma previsão incerta. Nenhuma dessas ações autoriza outro pedido com o original. F3 só ganha valor se a segunda tarefa ocorrer a tempo. O relato tampouco sustenta guarda permanente em F5.

**Contraprova.** Mostrar uma captura a cada três segundos de uma demonstração com um detalhe visível por um segundo entre capturas. Se o objetivo for localizar toda troca de slide, o produto atual pode não atender. Registrar o motivo antes de propor detecção de cenas.

## E2

### Caio compara a foto do relatório com a prova do movimento

*Na [primeira conversa](../../planejamento/fase5/descoberta.md#e2), você recebeu uma imagem da pista vazia. Como percebeu o engano?*

Caio — A câmera já estava ligada quando o corredor entrou. Eu marquei o contato do pé no meio de dois segundos de vídeo. O arquivo baixado tinha uma imagem só, como pedi. A pista estava vazia porque a ferramenta começou pelo começo.

*Se a tela dissesse “uma imagem”, isso resolveria?*

Caio — Não. Onde fica a marca? No meio ou no início? Para o relatório eu quero o meio. Para conferir a largada eu quero a primeira.

*E se uma câmera emprestada registrar menos imagens por segundo?*

Caio — Já me entregaram uma sequência com sessenta arquivos que mostravam a mesma passada aos pulos. Se a câmera só fez quinze, preciso saber antes de configurar. Eu revisaria o alcance do laudo.

*O que faria com duas imagens visualmente iguais?*

Caio — Se foram registradas em instantes diferentes, a imobilidade é um resultado. Se vim buscar o mesmo quadro duas vezes, uma cópia basta. Mostrem o que aconteceu.

*Quando você abandona o controle deslizante?*

Caio — Quando tenho que repetir o trecho com exatidão no relatório. Uso o teclado para entrar e conferir os valores. Uma posição quase no meio não é uma instrução que eu consiga passar para outra pessoa.

**Leitura de produto.** Em 2 s a 12 FPS constantes, o centro aponta para o quadro 12 e `1/3` aponta para o quadro 0. A igualdade na contagem não prova a escolha certa. P-01 preserva dois quadros diferentes com os mesmos pixels. P-06 mantém a sequência em ordem ao classificar pelo nome.

**Contraprova.** Pedir a imagem do contato em um lance propositalmente fora do centro. O modo central não escolhe o melhor quadro sozinho. Verificar se Caio ajusta o trecho e explica o instante sem ajuda.

## E3

### Bia procura a linha que ficou sem imagem

*Você disse na [primeira conversa](../../planejamento/fase5/descoberta.md#e3) que precisa de uma imagem por linha. Pode mostrar como usa a planilha?*

Bia — Na primeira linha está “abrir o menu”. Na segunda, “menu ainda fechado”. Se a gravação só mudou depois, preciso demonstrar que a tela continuava parada. Na terceira eu anoto quando a resposta apareceu.

*Se o primeiro quadro ocupar duas linhas, o que precisa estar duplicado?*

Bia — A referência na planilha. Eu posso colar o mesmo nome de arquivo nas duas linhas. O problema é saber quais são as duas.

*Suponha quatro medições e um ZIP com duas imagens. A mensagem “duas capturas puladas” explica o suficiente?*

Bia — Para entender que o ZIP não veio quebrado, sim. Agora, se a primeira se repetiu três vezes, o segundo arquivo é a quarta linha. Se cada uma durou duas, o segundo é a terceira. Pelo total, as duas histórias cabem.

*O que aconteceria se a ferramenta buscasse o quadro diferente seguinte?*

Bia — Eu acabaria dizendo que o menu abriu antes de o celular ter mostrado. O meu relatório vira outra história.

*O que precisaria ver depois de baixar?*

Bia — O tempo que pedi, o quadro que estava na tela e qual arquivo usar. A gravação nem precisa estar ali. Se ninguém me pedir para conferir, eu nem abro essa parte.

**Leitura de produto.** P-01 resolve o aviso obrigatório em F2. O contraexemplo de Bia mostra por que o total sozinho não permite reconciliar uma planilha. F4 pode ligar cada instante ao arquivo já salvo. Não alterar o formato do ZIP para resolver esse caso.

**Contraprova.** Preparar dois vídeos de 2 s com quatro quadros A, B, C, D. Marcar os inícios em 0 s, 1,2 s, 1,5 s e 1,8 s no primeiro, e em 0 s, 0,8 s, 1 s e 1,8 s no segundo. A 2/s, as sequências são A, A, A, C e A, A, C, C. Ambas geram dois arquivos e duas omissões. Pedir qual PNG corresponde à terceira linha. A primeira remete ao PNG 1 e a segunda ao PNG 2. Testar primeiro com o aviso e depois com um desenho do mapa, sem sugerir a resposta.

## E4

### Rui volta da estrada com o mesmo nome em dois cartões

*Na [primeira conversa](../../planejamento/fase5/descoberta.md#e4), a barra chegou a 100%. O que você fez em seguida?*

Rui — Fechei o notebook para descer do ônibus. Na redação, entrei na conta e não sabia o que procurar. O cartão que estava comigo também tinha um `amostra.mp4`, mas era de outro jogo.

*Onde estava a dúvida?*

Rui — Se faltou mandar um pedaço, eu separo o cartão certo. Se já está na fila, eu quero o número para avisar a edição. Se falta escolher o trecho, nem adianta perguntar à edição se recebeu.

*E se a rede cair depois de você confirmar o corte?*

Rui — Vou procurar o que já mandei antes de tentar outra vez. Se vocês guardaram o número, me devolvam o mesmo. Eu não pedi duas vezes.

*Agora a edição quer um corte diferente. Como sua intenção mudou?*

Rui — Guardo a primeira versão. A edição pode querer comparar. Outro corte merece outro número. Se já subi o jogo todo, por que gastar o pacote de novo?

*Se o prazo para usar esse vídeo acabasse em um minuto, você esperaria o primeiro resultado?*

Rui — O segundo corte veio do rádio, já sei os tempos. Eu faria agora. Se o prazo já passou, prefiro esperar o Wi-Fi. O que não pode acontecer é sumir o pedido que já fiz.

**Leitura de produto.** O caso crítico fica em F1. Reconciliar a referência antes de sugerir retransmissão. Em F2, distinguir bytes faltantes, análise, configuração e pedido. Em F3, se houver autorização, outro pedido já pode ser útil após o primeiro aceite, mesmo com o primeiro ainda processando.

**Contraprova.** Perder a resposta a um aceite registrado pouco antes do vencimento. Voltar logo depois e procurar pelo nome errado. O protocolo aceito continua recuperável pela conta. O prazo não se renova. Uma nova intenção depois do vencimento exige o arquivo de novo.

## E5

### Nara encerra a sessão antes de receber o resultado

*Você comentou na [primeira conversa](../../planejamento/fase5/descoberta.md#e5) que o nome do vídeo entrega a pauta. Quem mais vê a estação?*

Nara — O próximo turno entra com outra conta. Às vezes a gente divide a tela numa reunião. Se aparecer o assunto no aviso do e-mail, não adianta ter fechado a página.

*O que bastaria para saber o que fazer?*

Nara — Número, tipo de problema e um lembrete para abrir a minha lista. Posso resolver lá. Não preciso receber a reportagem anexada.

*Voltou ao trabalho e encontrou dois itens sem botão de download. Como distinguiria os casos?*

Nara — Um fechou ontem e eu perdi o prazo. O outro parou com erro. Quero saber o horário do primeiro e o que ajustar no segundo. Se disser só “indisponível”, vou procurar a equipe de suporte.

*E se o arquivo que você escolher de novo for mais curto?*

Nara — Já aconteceu. A edição tirou a vinheta. Eu posso aproveitar a frequência, mas o corte antigo pode passar do fim. Prefiro corrigir antes de deixar a máquina trabalhando outra vez.

*Usaria uma biblioteca de originais?*

Nara — Uma vinheta que repetimos todo mês, talvez. Uma entrevista sob embargo, não. Mesmo para a vinheta eu preciso saber quanto espaço ocupa e como tirar de lá. E o arquivo que baixei nesta máquina ainda é minha responsabilidade.

**Leitura de produto.** O aviso se aplica à falha definitiva após o aceite. P-04 recupera parâmetros e exige validar o novo original. Logout protege a sessão, sem apagar arquivos já baixados. Em F5, guardar uma vinheta seria uma escolha independente por original.

**Contraprova.** Simular o turno seguinte com outra conta e uma resposta antiga em trânsito. Se o nome da pauta aparecer por um instante, a jornada falha. Voltar à primeira conta e verificar se a pessoa distingue prazo de download, histórico e o que de fato foi salvo no computador.

## Termos e processos que as falas ajudam a distinguir

| Expressão do trabalho | Interpretações em disputa | Como conferir |
|---|---|---|
| “Cabe?” | Tamanho do original, previsão de saída, tamanho final, eventual cota | Pedir à pessoa que identifique a transferência e o download antes de escolher o trecho. |
| “Uma foto” | Centro ou único instante periódico | Comparar a marca visível no quadro, além do número de PNGs. |
| “Duplicada” | Mesmo quadro por mais de um instante ou quadros distintos de aparência igual | Confrontar instantes e identidades na faixa escolhida. |
| “Enviei” | Bytes transferidos, seleção ainda pendente ou pedido aceito | Conferir referência, estado e existência de protocolo. |
| “Tentar de novo” | Recuperar resposta, retomar o mesmo trabalho ou pedir outro corte | Conferir intenção, titular e quantidade de protocolos. |
| “Sumiu” | Consulta indisponível, falha, fim da vigência ou descarte do histórico | Perguntar pelo último evento confirmado e pelo prazo exibido. |

Usar o [glossário](../../../ddd/glossario.md) para nomear esses conceitos. Consultar o [levantamento](../../requisitos/levantamento-de-requisitos.md) para percorrer as jornadas e o [roteiro de pesquisa](../../planejamento/fase5/descoberta.md#como-substituir-as-simulações-por-evidência) para confrontá-las com pessoas reais.
