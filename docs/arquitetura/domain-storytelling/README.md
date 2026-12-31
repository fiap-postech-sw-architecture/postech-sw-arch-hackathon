# Domain Storytelling do FIAPX Frames

[Arquitetura](../README.md) · [Entrevistas com os usuários](especialistas-de-dominio.md) · [Jornadas](../../requisitos/levantamento-de-requisitos.md) · [Mapa de contextos](../mapa-contextos.md)

As cinco primeiras histórias mostram as decisões que uma pessoa precisa tomar antes de confiar no ZIP. A sexta acompanha uma demonstração para investidores. São episódios fictícios, escritos com apoio de IA a partir das [conversas iniciais](../../planejamento/fase5/descoberta.md), da [segunda rodada](especialistas-de-dominio.md) e do [cenário de negócio](../../requisitos/cenario-e-entrevistas.md). As situações servem para revisar requisitos. A validação com participantes e os ensaios da aplicação ainda estão pendentes.

## Diagramas

| História | Atores | Pergunta para a revisão | Imagem | Fonte editável |
|---|---|---|---|---|
| [HD-01](#hd-01) | Lia e FIAPX Frames | Como manter duas horas de aula e reduzir o ZIP? | [SVG](01-aula.svg) | [Egon](01-aula.egn) |
| [HD-02](#hd-02) | Caio e FIAPX Frames | Qual imagem veio quando o ZIP contém um único PNG? | [SVG](02-lance.svg) | [Egon](02-lance.egn) |
| [HD-03](#hd-03) | Bia e FIAPX Frames | Por que a planilha tem mais linhas que o ZIP tem imagens? | [SVG](03-celular.svg) | [Egon](03-celular.egn) |
| [HD-04](#hd-04) | Rui e FIAPX Frames | Como confirmar o aceite depois de perder a conexão? | [SVG](04-retomada.svg) | [Egon](04-retomada.egn) |
| [HD-05](#hd-05) | Nara e FIAPX Frames | O que fica disponível depois da troca de turno? | [SVG](05-plantao.svg) | [Egon](05-plantao.egn) |
| [HD-06](#hd-06) | Eva, Joana, Davi, Miguel e FIAPX Frames | O que sustenta a decisão de testar um piloto? | [SVG](06-rodada.svg) | [Egon](06-rodada.egn) |

Leia na ordem dos números. Cada seta numerada sai do ator que praticou a ação e chega ao objeto de trabalho. Na HD-06, o trecho seguinte, sem número, indica quem recebe o objeto ou participa da revisão. Os perfis explicam as tarefas. Todos que usam o produto entram com uma conta individual.

## HD-01

### Lia ajusta a frequência de uma aula inteira

[Entrevista E1](especialistas-de-dominio.md#e1) · [Jornada J-01](../../requisitos/levantamento-de-requisitos.md#j-01) · [UC-02](../../planejamento/fase5/casos-de-uso.md#uc-02) · [UC-03](../../planejamento/fase5/casos-de-uso.md#uc-03) · [UC-04](../../planejamento/fase5/casos-de-uso.md#uc-04) · [UC-05](../../planejamento/fase5/casos-de-uso.md#uc-05) · [UC-06](../../planejamento/fase5/casos-de-uso.md#uc-06)

1. Lia seleciona a gravação de duas horas. O tamanho do original indica quanto vai transferir.
2. Experimenta uma imagem por segundo.
3. O FIAPX Frames estima 7.200 PNGs e um ZIP de 10,8 GB. A previsão excede os 4 GB do Essencial e bloqueia a extração.
4. Lia consulta os planos e retorna à seleção. Continua no Essencial.
5. Muda para uma imagem a cada três segundos (`1/3`).
6. A previsão cai para 2.400 PNGs e 3,6 GB.
7. Lia confirma a extração do vídeo inteiro. Se tiver saído após a análise, pode retomar a seleção pendente na mesma conta antes de completar 24 h.

Pedidos e Extração distinguem previsão e tamanho final. A conta usa os 1,5 MB por PNG do exemplo. Uma previsão incerta exige a [confirmação de risco](../../requisitos/fase5/refinamento.md#p-03). Se o ZIP real passar de 4 GB, o serviço não o publica. No ensaio, pedir a Lia que explique por que ainda pode perder um slide visível por um segundo.

![Lia compara duas frequências e mantém a aula de duas horas no Essencial.](01-aula.svg)

## HD-02

### Caio distingue o centro do primeiro instante

[Entrevista E2](especialistas-de-dominio.md#e2) · [Jornada J-02](../../requisitos/levantamento-de-requisitos.md#j-02) · [UC-03](../../planejamento/fase5/casos-de-uso.md#uc-03) · [UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · [UC-09](../../planejamento/fase5/casos-de-uso.md#uc-09)

1. Caio seleciona um clipe de dois segundos a 12 FPS constantes.
2. Escolhe a captura central.
3. O FIAPX Frames encontra o quadro 12 em 1 s.
4. Em outro pedido, Caio escolhe uma imagem a cada três segundos.
5. A grade começa em 0 s. Só o quadro 0 entra no ZIP.
6. Para comparar a passada completa, Caio usa outra gravação a 60 FPS constantes e pede 60 imagens/s de um trecho de 15 s.
7. Com o ZIP dentro do limite, o serviço entrega 900 PNGs em ordem.

Pedidos valida a frequência para a fonte selecionada. Extração escolhe os quadros. Tentar 60 imagens/s no primeiro clipe deve impedir a confirmação. Conferir as marcas dos quadros 12 e 0 detecta um erro que passaria por um teste de contagem.

![Caio recebe um arquivo em cada um dos dois primeiros pedidos, com marcas de tempo distintas.](02-lance.svg)

## HD-03

### Bia concilia o ZIP com a planilha

[Entrevista E3](especialistas-de-dominio.md#e3) · [Jornada J-03](../../requisitos/levantamento-de-requisitos.md#j-03) · [UC-02](../../planejamento/fase5/casos-de-uso.md#uc-02) · [UC-03](../../planejamento/fase5/casos-de-uso.md#uc-03) · [UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · [UC-08](../../planejamento/fase5/casos-de-uso.md#uc-08)

1. Bia consulta a planilha com uma linha por segundo.
2. Autoriza a análise do vídeo de celular de dois segundos.
3. O FIAPX Frames identifica o mesmo quadro de origem em 0 s e 1 s.
4. A prévia indica um PNG e uma captura pulada.
5. Bia confirma uma imagem por segundo.
6. O detalhe do pedido registra a omissão.
7. Bia confere o único PNG e encontra a mesma imagem para as duas linhas.

Em [P-01](../../requisitos/fase5/refinamento.md#p-01), Extração preserva quadros distintos mesmo que os pixels coincidam. Pedidos informa quantas capturas foram puladas. No [exemplo variável](../../prototipos/fiap-x.html#variavel), testar também duas imagens/s. Os quadros 0, 0, 0 e 2 produzem dois PNGs e duas omissões. O mapa completo de instantes permanece opcional em F4.

![O primeiro quadro do vídeo de Bia cobre dois instantes e produz um único PNG.](03-celular.svg)

## HD-04

### Rui recupera a confirmação depois de uma queda

[Entrevista E4](especialistas-de-dominio.md#e4) · [Jornada J-04](../../requisitos/levantamento-de-requisitos.md#j-04) · [UC-05](../../planejamento/fase5/casos-de-uso.md#uc-05) · [UC-06](../../planejamento/fase5/casos-de-uso.md#uc-06) · [UC-08](../../planejamento/fase5/casos-de-uso.md#uc-08)

1. Rui inicia o envio de `amostra.mp4`.
2. O FIAPX Frames fornece uma referência de envio.
3. Rui transfere o original inteiro.
4. O serviço registra o aceite. A resposta se perde na queda da conexão.
5. Rui volta à mesma conta e consulta a referência.
6. O serviço localiza o pedido aceito e devolve o mesmo protocolo.
7. Para outro corte, Rui inicia de propósito um novo envio.

Pedidos diferencia os dois compromissos. Com a análise pronta e o aceite pendente, Rui tem [24 h para concluir o mesmo envio](../../requisitos/fase5/refinamento.md#p-02). Se o aceite já ocorreu, o pedido segue no histórico. Testar com dois originais de nome idêntico e referências diferentes. O reuso do original para outro pedido fica em F3, opcional.

![Rui encontra um único protocolo depois da queda e inicia outro envio apenas quando decide mudar o corte.](04-retomada.svg)

## HD-05

### Nara troca de turno com dois pedidos em andamento

[Entrevista E5](especialistas-de-dominio.md#e5) · [Jornada J-05](../../requisitos/levantamento-de-requisitos.md#j-05) · [UC-01](../../planejamento/fase5/casos-de-uso.md#uc-01) · [UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · [UC-08](../../planejamento/fase5/casos-de-uso.md#uc-08) · [UC-09](../../planejamento/fase5/casos-de-uso.md#uc-09) · [UC-10](../../planejamento/fase5/casos-de-uso.md#uc-10) · [UC-11](../../planejamento/fase5/casos-de-uso.md#uc-11)

1. Nara confirma dois pedidos na estação compartilhada.
2. Encerra a sessão antes de entregar o computador.
3. O FIAPX Frames publica o ZIP privado do primeiro pedido.
4. O segundo falha definitivamente e Nara recebe um aviso com o protocolo, sem o nome do vídeo.
5. Nara volta à própria conta e baixa o primeiro ZIP dentro da validade.
6. Recupera o trecho e a frequência do pedido que falhou.
7. Seleciona novamente o original para validar os ajustes e iniciar outro envio. Se usar uma edição mais curta, precisa corrigir qualquer trecho que passe do novo fim.

Identidade e Pedidos protegem o histórico. Avisos comunica a falha. Trocar de conta enquanto há uma resposta antiga em trânsito e conferir se nenhum dado de Nara aparece. Depois de 24 h da conclusão, o primeiro pedido segue concluído, com download expirado, até o fim do histórico de sete dias. A [correção da falha](../../requisitos/fase5/refinamento.md#p-04) preserva o registro do segundo pedido.

![Nara encontra o ZIP de um pedido e recupera os ajustes do outro, que falhou.](05-plantao.svg)

## HD-06

### Joana e Miguel avaliam um piloto

[Entrevistas com os investidores](../../requisitos/cenario-e-entrevistas.md#investidores) · [Jornada J-06](../../requisitos/cenario-e-entrevistas.md#j-06) · [UC-05](../../planejamento/fase5/casos-de-uso.md#uc-05) · [UC-07](../../planejamento/fase5/casos-de-uso.md#uc-07) · [UC-09](../../planejamento/fase5/casos-de-uso.md#uc-09)

1. Eva, fundadora da FIAP X, demonstra o processamento concorrente a Joana, investidora-anjo e operadora.
2. Joana envia dois clipes sintéticos de mesmo nome na própria conta.
3. O FIAPX Frames entrega dois ZIPs privados a Joana. Ela compara as marcas com cada clipe de origem.
4. Davi, responsável pela operação, entrega a Miguel, do fundo semente, um relatório agregado de pico, recuperação e custo.
5. Miguel revisa o relatório com Joana.
6. Joana comunica a Eva a decisão de avançar ou adiar o piloto.

Pedidos e Extração permitem verificar a separação dos resultados. A equipe precisa ainda observar dois processamentos simultâneos e ensaiar a recuperação. Se houver perda de pedido ou troca de material entre contas, a demonstração falha. O relatório não contém vídeos nem dados pessoais. O parecer é externo à aplicação e não cria painel de investidores, papel de acesso ou obrigação de aporte.

![Eva apresenta a demonstração e Joana devolve um parecer após conferir os ZIPs e discutir o relatório com Miguel.](06-rodada.svg)

## Abrir, revisar e atualizar

1. Para ler, abra o SVG. Para editar, salve o arquivo `.egn` do mesmo nome, em JSON. Abra [Egon](https://egon.io/app) e escolha **Import file**.
2. Use **Replay** para percorrer as atividades. Peça a quem conhece a tarefa que descreva cada ação, o objeto envolvido e a primeira situação em que a sequência deixaria de funcionar.
3. Para uma alteração aceita, exporte **EGN** e **SVG** com fundo branco. Preserve os nomes, o título, a descrição acessível e a numeração. Confira os textos, os destinos das setas e o contraste no SVG. Atualize o relato, a jornada e o caso de uso afetado.
4. Registre separadamente as hipóteses discutidas, as decisões de produto e as evidências observadas na aplicação.

**Verificação dos arquivos.** Os seis arquivos editáveis foram importados no Egon 3.2.1 com a rede bloqueada após carregar o editor. As histórias HD-01 a HD-05 têm sete atividades cada. A HD-06 tem seis atividades e seis ligações de continuação. Os SVGs vieram da exportação do editor, com ajustes locais de título, descrição, contraste e posição de rótulos para leitura no repositório. A fonte de edição permanece no `.egn`.
