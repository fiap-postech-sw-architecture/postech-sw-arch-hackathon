# Casos de uso do FIAPX Frames

[Planejamento](README.md) · [Entrevistas simuladas](descoberta.md) · [Requisitos](../../requisitos/fase5/especificacao-funcional.md#requisitos-funcionais) · [Design funcional](../../requisitos/fase5/design-funcional.md) · [Cenários de aceite](../../requisitos/fase5/cenarios-de-aceite.md)

O objetivo do titular é baixar as imagens correspondentes à seleção feita em um vídeo seu. O aceite é o ponto a partir do qual o serviço tem de recuperar o trabalho sozinho. Antes dele, a referência permite descobrir o que ocorreu com o envio. Depois dele, o pedido tem identificador e desfecho próprio.

O [design mais recente](../../requisitos/fase5/design-funcional.md#mudanças-na-v03) prevalece sobre os valores antigos da v0.3. CA-19 atualizado, CA-21 e RF-015 estão em [Planos e limites](../../requisitos/fase5/design-funcional.md#planos-e-limites). P-01 foi aprovada. P-02 a P-04 remetem às [propostas das entrevistas](descoberta.md#decisões-a-validar). P-05 e P-06 são propostas técnicas do [refinamento](../../requisitos/fase5/refinamento.md). Os exemplos em Gherkin são critérios de planejamento. A execução na aplicação depende das entregas indicadas.

| Caso | Objetivo | Primeiro ensaio proposto |
|---|---|---|
| [UC-01](#uc-01) | Entrar e sair da conta | Entrega 1, duas contas no mesmo navegador |
| [UC-02](#uc-02) | Selecionar e analisar o original | Entrega 1, MP4 curto. Entregas 2 e 5 ampliam a análise |
| [UC-03](#uc-03) | Ajustar trecho e frequência | Entrega 2, vídeo numerado |
| [UC-04](#uc-04) | Comparar planos e voltar | Entrega 3, rascunho real |
| [UC-05](#uc-05) | Enviar e confirmar o pedido | Entrega 1, primeiro aceite. Entrega 4, pico |
| [UC-06](#uc-06) | Recuperar envio ou confirmação | Entrega 4, queda antes e depois do aceite |
| [UC-07](#uc-07) | Processar e publicar o ZIP | Entrega 1, clipe A. Entregas 2, 4 e 5 ampliam a cobertura |
| [UC-08](#uc-08) | Consultar histórico e status | Entrega 1, recarregamento. Entrega 4, respostas fora de ordem |
| [UC-09](#uc-09) | Baixar o resultado | Entrega 1, primeiro ZIP. Entrega 5, expiração |
| [UC-10](#uc-10) | Receber aviso e corrigir falha | Entrega 4, canal de aviso indisponível |
| [UC-11](#uc-11) | Expirar resultados e descartar dados | Entrega 4, abandono. Entrega 5, prazos completos |

Os perfis de [E1 a E5](descoberta.md#método) têm os mesmos direitos. Toda ação protegida exige sessão válida e vínculo com a conta. UC-07 e UC-11 documentam processos automáticos que o titular precisa poder verificar. Os ensaios usam os [clipes e contas A e B](../../requisitos/fase5/cenarios-de-aceite.md#dados-de-referência), relógio controlado nos limites de tempo e uma caixa de teste para cada conta.

## UC-01

### Entrar e sair da conta

RF-001, RF-007, RF-009 · CA-01, CA-08, CA-20

**Ator e início.** Pessoa com conta previamente criada e e-mail associado abre a aplicação em um navegador sem sessão ou decide sair de uma sessão ativa.

1. A pessoa informa usuário e senha. O serviço valida as credenciais.
2. A aplicação identifica o plano e busca os dados da própria conta em UC-08.
3. Ao sair, encerra a sessão e limpa seleção, vínculos com os arquivos no formulário, referências visíveis, histórico em tela e links.
4. Para voltar, a pessoa se autentica. A consulta recupera seus pedidos e permite reconciliar envios pendentes.

Credencial inválida mantém o acesso bloqueado. Uma sessão encerrada não autoriza novas operações. Respostas tardias da sessão antiga são descartadas. O navegador não deve restaurar dados privados pelo botão Voltar.

Resultado esperado · A sessão ativa só dá acesso aos dados da própria conta. Encerrar a sessão preserva os pedidos já aceitos. O sistema não controla arquivos que o titular já salvou em disco.

```gherkin
Cenário: Resposta de uma conta chega depois da troca
  Dado que A consultou uma referência e a resposta está em trânsito
  Quando A sai, B entra no mesmo navegador e a resposta chega
  Então a tela de B não revela dados de A nem altera seus totais
  E A pode recuperar seu pedido ao entrar novamente
```

## UC-02

### Selecionar e analisar o original

RF-002, RF-003, RF-009 · RN-001, RN-002, RN-008 · CA-03, CA-04, CA-16, CA-19 atualizado

**Ator e início.** O titular inicia uma nova extração ou decide ajustar uma anterior. Ainda não existe pedido para essa seleção.

1. A tela apresenta extensões, limites e o fato de que o arquivo inteiro será transferido mesmo ao escolher um trecho. O titular seleciona um vídeo local.
2. A tela verifica quantidade, tamanho e extensão. Exibe duração, dimensões e FPS quando conhecidos. O vídeo inteiro fica selecionado.
3. Se a leitura local for insuficiente, a tela pede permissão para analisar no servidor. Se o titular aceitar, usa a transferência de UC-05, passos 1 e 2, e aguarda a análise. Se recusar, pode voltar e escolher outro arquivo.
4. A análise usa a primeira faixa de vídeo reproduzível, ignora capas e duração extra de áudio e preserva o tempo exato. O titular revisa a seleção em UC-03 antes da confirmação. A transferência já concluída serve ao mesmo envio.

Arquivo ausente, vazio, múltiplo ou incompatível impede o aceite. Conferir MP4, AVI, MOV, MKV, WMV, FLV e WebM sem distinção de caixa, com os [pares de homologação](../../requisitos/fase5/especificacao-funcional.md#rn-001--entrada-e-compatibilidade). Um arquivo renomeado pode passar pela extensão e falhar na análise. Se a incompatibilidade surgir apenas após o aceite, aplicar UC-10.

O Essencial prevê até 5.000.000.000 bytes e 7.200 s no original. A matriz decodificada admite até 1.920 pixels no lado maior e 1.080 no menor. Aplicar cada teto separadamente antes de qualquer ajuste de apresentação.

Resultado esperado · Seleção disponível para revisão ou recusa explicada, sem pedido. P-02 propõe mostrar o vencimento da cópia completa aguardando a escolha, 30 min após terminar a análise. Esse prazo é absoluto. Ao vencer, pedir novo envio e aplicar UC-11. P-05 trata outra situação. Se a análise ainda não terminou em 2 h, encerrar o envio, orientar novo envio e aplicar a limpeza sem gerar aviso de falha.

```gherkin
Cenário: Trecho curto de uma entrada fora do limite
  Dado um original de 7.200,1 s dentro dos limites de bytes e dimensões
  Quando a análise identifica sua duração antes do aceite
  Então o sistema recusa o original mesmo para um trecho de 15 s
  E não emite identificador de pedido nem aviso de falha
```

## UC-03

### Ajustar trecho e frequência

RF-002, RF-003, RF-005, RF-006 · RN-002, RN-004, RN-005 · CA-05, CA-18, CA-19 atualizado

**Ator e início.** O titular tem um vídeo selecionado e quer prever o que receberá. A seleção pode ser revista após a análise do servidor.

1. Definir início inclusivo e fim exclusivo dentro do vídeo. O intervalo precisa ter duração positiva. Oferecer marcadores e campos editáveis. Preservar a duração real de um clipe com menos de um segundo.
2. Escolher uma imagem no centro ou uma taxa periódica positiva. Na opção periódica, aceitar inteiro ou fração com até nove algarismos por termo antes de simplificar. O padrão de 1 imagem/s, inclusive no campo vazio, depende de compatibilidade com a fonte. O modo central é explícito.
3. Limitar o controle ao FPS exato para fonte constante. Revalidar também a digitação e a troca de arquivo. Uma escolha de máximo acompanha a nova fonte. Uma taxa explícita incompatível exige correção.
4. Exibir frequência por extenso, primeiro instante, quantidade e estimativa de tamanho. Mostrar como a estimativa foi calculada. Em um trecho de duração `D`, a taxa `p/q` prevê `⌈D × p/q⌉` instantes desde o início do trecho. O modo central prevê um.
5. Liberar a ação com todos os campos válidos e a previsão até 4.000.000.000 bytes. Se ultrapassar, explicar a restrição e oferecer ajuste e UC-04. Nenhuma sugestão muda a escolha sem ação do titular.

Uma taxa de 16 imagens/s em 15 FPS, ou de 30 em `30000/1001` FPS, impede a confirmação. Mostrar o motivo junto ao campo. Se houver mais de um erro, corrigir apenas um mantém o botão desabilitado. A comparação de tamanho usa o valor anterior ao arredondamento. Uma simulação de 1,5 MB por imagem permite 2.666 e bloqueia 2.667 imagens.

Regras de prévia e confirmação.

- P-01 aprovada · Em fonte com FPS variável, propor como teto a razão entre os quadros exibidos por tempo positivo no trecho e a duração dele. Ao encontrar outra ocorrência do mesmo quadro, pular a captura sem deslocar a grade. Exibir a contagem de PNGs mantidos e calcular a previsão com ela. Quando houver capturas puladas, exibir o total e o motivo sem pedir confirmação.
- P-03 · Se o servidor já validou os metadados, mas o tamanho é incerto, explicar que o ZIP poderá exceder o limite e pedir confirmação do risco. Não apresentar a incerteza como zero nem sugerir upgrade sem previsão de excesso. Se faltarem metadados essenciais, voltar a UC-02.
- Uma nova análise ou alteração da escolha exige reavaliar os avisos e obter novamente as confirmações pertinentes. O aviso de incerteza não permite ignorar um excesso conhecido.

Resultado esperado · O titular tem uma seleção válida para enviar ou sabe por que precisa alterá-la. A previsão não garante a publicação. UC-07 verifica o tamanho real.

```gherkin
Cenário: Duas seleções geram um PNG em momentos diferentes
  Dado um vídeo de 2 s com quadros numerados a 12 FPS constantes
  Quando comparo uma captura central com a taxa de 1/3 no vídeo inteiro
  Então a central usa o quadro 12 em 1 s
  E a periódica usa o quadro 0 em 0 s

Cenário: Um mesmo quadro cobre dois instantes em P-01
  Dado um vídeo de 2 s com inícios de quadro em 0 s, 1,2 s, 1,5 s e 1,8 s
  Quando escolho uma imagem por segundo no vídeo inteiro
  Então vejo um PNG previsto e um aviso de uma captura pulada
  E posso extrair sem confirmar o aviso
  E o ZIP contém apenas o primeiro quadro
  E o detalhe do pedido conserva o aviso depois da conclusão
```

## UC-04

### Comparar planos e voltar

RF-015 · CA-21

**Ator e início.** O titular consulta o plano atual pelo cabeçalho ou, quando o ZIP previsto supera o limite, pelo convite no resumo.

1. Exibir o Essencial gratuito como plano atual e comparar mensalidade, duração, tamanho do original, ZIP e disponibilidade dos três planos.
2. Ao escolher Pro ou Max, mostrar “Em breve” e o nome correspondente. Informar o caráter ilustrativo dos valores.
3. Voltar pelos controles da página ou do navegador. Manter arquivo, trecho, modo, taxa, previsão e mensagens na mesma aba e sessão, respeitando o vencimento da cópia de análise.

Encerrar ou trocar a conta remove o rascunho. Se a janela de P-02 vencer enquanto a pessoa compara planos, explicar o vencimento ao voltar. Não renovar o prazo por navegação.

Resultado esperado · Sem contratação, cobrança, solicitação de contato, alteração de capacidade, pedido ou transferência adicional. Os trabalhos em andamento continuam.

```gherkin
Cenário: Escolha no limite exato
  Dado um rascunho válido com previsão de 4.000.000.000 bytes no Essencial
  Quando consulto o Max pelo cabeçalho e volto usando o teclado
  Então a extração permanece disponível e o convite não aparece
  E meu plano, a seleção e a previsão permanecem os mesmos
```

## UC-05

### Enviar e confirmar o pedido

RF-002, RF-003, RF-004, RF-009, RF-013 · RN-001, RN-002, RN-003, RN-006 · CA-02, CA-03, CA-10, CA-11, CA-18, CA-19 atualizado

**Ator e início.** O titular autoriza uma análise remota ou aciona “Extrair imagens” para uma seleção válida. Cada intenção deliberada tem sua própria referência.

1. Antes de transferir, exibir uma referência recuperável na mesma conta. Mostrar a atividade em “Meus pedidos” como envio em curso. Usar a referência existente em uma retomada.
2. Transferir o original e informar o percentual de bytes confirmados. Se já foi analisado no servidor e a cópia ainda vale, evitar nova transferência. Uma análise solicitada separadamente retorna a UC-02. A chegada do último byte ainda não comprova o aceite.
3. O servidor valida o original e a escolha. Se houver divergência com a tela, pedir correção antes do aceite. Exigir seleção confirmada e tratar os avisos de UC-03.
4. Registrar de modo recuperável o titular, a referência, o original completo e a seleção efetiva, com identificador único. Só então confirmar o pedido, inicialmente “Recebido”. Aguardar capacidade não impede consultar o identificador.
5. Permitir outro envio sem aguardar a extração anterior. UC-07 pode concluir antes mesmo de o titular consultar o status.

Com recusa explícita, explicar a correção e preservar outros pedidos, sem criar histórico de pedido aceito ou aviso para a recusa. Sem resposta conclusiva, aplicar UC-06. Fora do pico de referência, uma recusa por falta de capacidade precisa ser explícita. Dentro dele, perder ou recusar um dos 20 envios válidos reprova o ensaio.

Resultado esperado · Um pedido recuperável por referência aceita. A confirmação e o desfecho são independentes.

```gherkin
Cenário: Pico durante uma pausa no processamento
  Dado o perfil de 20 envios válidos de CA-10 com quatro partidas a cada 2 s
  Quando o processamento para por 10 s após os quatro primeiros aceites
  E o recebimento continua disponível
  Então cada uma das 20 referências corresponde a um único pedido distinto
  E os 20 ZIPs íntegros devem estar disponíveis até 5 min após o último marco
  E o último marco é o mais tardio entre o fim da janela de 10 s e a recuperação
```

## UC-06

### Recuperar envio ou confirmação

RF-004, RF-009, RF-013 · RN-003, RN-006, RN-008 · CA-03, CA-10, CA-11, CA-16, CA-20

**Ator e início.** A conexão caiu, a aba fechou ou a resposta se perdeu. O titular recupera a referência na mesma conta e no mesmo navegador.

1. Consultar primeiro a referência. Se já houve aceite, recuperar o identificador sem retransmitir o vídeo.
2. Se a transferência estiver incompleta e a janela ainda aberta, confirmar o mesmo arquivo e continuar dos bytes reconhecidos. Cinco minutos consecutivos sem novos bytes ou desistência explícita encerram a janela. Uma desconexão por si só permite retomada.
3. Com o original completo, reconciliar uma confirmação ainda incerta ou voltar à seleção pendente dentro de P-02. Repetir a confirmação com a mesma referência quando aplicável. A ausência momentânea de pedido não prova recusa.
4. Na mesma conta e referência, comparar bytes do original, intervalo, modo e taxa efetiva. Frações equivalentes convergem para o mesmo identificador. Confirmações concorrentes incompatíveis preservam o primeiro aceite e informam conflito à outra parte.

Arquivo com os mesmos bytes e outro nome é equivalente. Alterar trecho ou modo pode manter a quantidade e ainda criar conflito. A proteção contra repetição vale durante o histórico, inclusive após remover o original ou expirar o ZIP. Consultas de outra conta não revelam a existência do pedido.

Se a transferência foi abandonada, oferecer reinício seguro. Se o titular preferir uma nova referência durante uma confirmação incerta, alertar que o pedido anterior pode existir e permitir desistir antes de criar outra intenção.

Resultado esperado · Toda retomada do mesmo envio converge para um pedido ou para uma explicação do impedimento. Só o titular decide fazer outro pedido.

```gherkin
Cenário: Confirmações concorrentes da mesma intenção
  Dado que A selecionou um vídeo de 2 s inteiro em modo periódico
  Quando duas confirmações com os mesmos bytes e referência usam 1/3 e 2/6
  Então ambas recuperam o mesmo identificador
  E repetir com modo central produz conflito mesmo que a contagem seja igual
```

## UC-07

### Processar e publicar o ZIP

RF-005, RF-006, RF-010, RF-012, RF-013 · RN-001, RN-002, RN-004, RN-005, RN-006 · RNF-001, RNF-002 · CA-02, CA-04, CA-05, CA-06, CA-09, CA-10, CA-13, CA-17, CA-18, CA-19 atualizado

**Ator e início.** O serviço de processamento atende um pedido aceito, mesmo que o titular tenha encerrado a sessão.

1. Aguardar capacidade em “Recebido”. Ao iniciar trabalho efetivo, registrar a tentativa e indicar “Processando”. Ensaiar duas extrações simultâneas por conta. O terceiro pedido aguarda vaga. A fila não consome tentativa.
2. Localizar o quadro em exibição em cada instante da seleção confirmada, sempre em relação ao começo do trecho. Corrigir orientação e proporção conforme RN-004. Gravar só a primeira captura de cada quadro em ordem. Se a mesma execução pausar, preservar a grade e o último quadro gravado. Em nova tentativa, recomeçar no início do trecho sem herdar o último quadro da tentativa anterior. Uma falha de leitura invalida a amostra.
3. Montar um único ZIP privado. Conferir integridade, índice final, total de bytes, quantidade, sequência, nomes únicos e legibilidade dos PNGs na raiz. Excluir originais, áudio, diretórios, imagens externas e diagnósticos.
4. Somente a tentativa vigente pode publicar o conjunto íntegro e registrar “Concluído”. Informar 100% do processamento, contagem real, prazo e link. Acompanhar em UC-08 e baixar em UC-09.

Se o ZIP real, incluindo o índice, superar 4.000.000.000 bytes, interromper assim que o excesso for certo. Registrar falha em UC-10. Nunca truncar o trecho, alterar a taxa ou publicar parte do resultado. O [processamento de mídia](midia.md) detalha a proposta P-06 para muitos arquivos, com numeração uniforme além de quatro dígitos e ZIP64 quando necessário.

Se houver interrupção transitória, retomar o mesmo pedido com o original preservado. Ensaiar até três tentativas totais e considerar travamento após 60 s sem avanço efetivo com o serviço disponível. Leitura, validação e compactação podem progredir sem novo PNG. A espera por disponibilidade não conta. Nenhuma conclusão ou falha tardia de tentativa substituída muda o pedido, o ZIP ou o aviso.

Resultado esperado · Um desfecho por pedido. Para comprovar concorrência, registrar intervalos de extração sobrepostos e verificar a origem de cada imagem, inclusive para vídeos homônimos. Medir ganho de vazão separadamente em CA-17.

```gherkin
Cenário: A tentativa anterior termina depois da substituição
  Dado que a segunda tentativa já extrai o trecho de 5 s até 15 s a 1/3
  Quando chega uma conclusão tardia da primeira tentativa
  Então o pedido continua processando sem link nem aviso
  E ao concluir a segunda tentativa o ZIP contém imagens de 5, 8, 11 e 14 s
  E em uma fonte de 30 FPS constantes as marcas são 150, 240, 330 e 420
```

## UC-08

### Consultar histórico e status

RF-007, RF-009, RF-010, RF-014 · RN-003, RN-006, RN-007, RN-008 · RNF-001 · CA-01, CA-02, CA-07, CA-08, CA-09, CA-12, CA-15, CA-18, CA-20

**Ator e início.** Ao entrar, voltar à aba ou abrir “Meus pedidos”, o titular quer saber qual pedido avançou e quais ZIPs pode baixar.

1. Carregar os pedidos da conta em ordem de aceite mais recente. Mostrar os três últimos na tela inicial. Diferenciar envios sem aceite, identificados pela referência, dos pedidos registrados.
2. Mostrar totais em andamento e ZIPs vigentes. Filtrar por andamento, conclusão ou falha. Incluir expirados entre os concluídos, fora do total de ZIPs vigentes.
3. Em “Ver status”, associar identificador, referência, nome original como texto, horários, intervalo, modo, frequência quando aplicável, etapa e contagem ao pedido escolhido. Indicar se os números são previstos ou apurados. Em caso de capturas puladas, explicar o motivo e a quantidade, inclusive após a conclusão.
4. Atualizar por pedido, permitir atualização manual e preservar os demais itens ao abrir ou fechar o status. Percentuais precisam indicar a etapa medida. Na fila, mostrar a espera. Se o desfecho já existir na primeira consulta, exibi-lo imediatamente.
5. Oferecer o download e o prazo para um sucesso vigente. Em falha, mostrar motivo, ação corretiva e situação do aviso.

Falha temporária de consulta oferece nova tentativa. Lista vazia exige uma consulta bem-sucedida. Uma resposta atrasada não pode ressuscitar etapa anterior nem reabrir resultado vencido. Cada atualização pertence à sessão que a solicitou.

Resultado esperado · O titular reconhece o resultado certo mesmo após recarregar a tela, reiniciar o serviço ou receber respostas fora de ordem.

```gherkin
Cenário: Dois arquivos homônimos terminam em ordem inversa
  Dado que A enviou dois clipes de 3 s chamados amostra.mp4 a 1 e 1/3
  Quando o segundo termina primeiro e o primeiro conclui em seguida
  Então a linha do segundo indica 1 PNG e a do primeiro indica 3 PNGs
  E cada link continua vinculado ao pedido que produziu suas imagens
```

## UC-09

### Baixar o resultado

RF-006, RF-008, RF-009, RF-014 · RN-005, RN-008 · CA-02, CA-06, CA-08, CA-09, CA-15

**Ator e início.** O titular abre a confirmação de sucesso ou o histórico de um pedido concluído.

1. Conferir nome do ZIP, quantidade, tamanho real, hora da conclusão e limite de download. O nome distingue pedidos homônimos.
2. A cada tentativa, o serviço verifica sessão, titularidade, publicação e prazo. Em caso de sucesso, entrega o ZIP daquele pedido.
3. Se a conexão cair, permitir iniciar outro download dentro da validade. Uma consulta ou outro download não dispara extração nem estende o prazo.

Antes da publicação, nenhum link libera um arquivo em construção. Indisponibilidade temporária informa como tentar novamente e conserva o resultado e a contagem. Para quem consulta, um pedido alheio e um inexistente produzem respostas indistinguíveis. Após o vencimento, o titular vê a expiração em UC-11.

Resultado esperado · O titular pode baixar novamente o mesmo resultado íntegro durante as 24 h a partir da conclusão.

```gherkin
Cenário: Link copiado para outra sessão
  Dado que o clipe A foi concluído e seu ZIP está disponível
  Quando B abre o link da conta A e depois o de um pedido inexistente
  Então B não consegue distinguir os dois casos nem obter nenhum arquivo
  E A continua podendo baixar o ZIP com as marcas A-0, A-1 e A-2
```

## UC-10

### Receber aviso e corrigir falha

RF-002, RF-004, RF-010, RF-011 · RN-003, RN-006, RN-007, RN-008 · RNF-001 · CA-04, CA-06, CA-12, CA-13, CA-14, CA-19 atualizado

**Atores e início.** O serviço identifica falha definitiva após o aceite ou esgota as tentativas do pedido. O titular consulta a falha e o canal de e-mail recebe o aviso.

1. Registrar “Falhou”, a causa compreensível e a orientação de correção. Retirar qualquer acesso a resultados incompletos. Preservar um único aviso lógico para o pedido.
2. Enviar ao e-mail associado à conta o identificador, a categoria da falha e a orientação para consultar o histórico após autenticação. Omitir nome do vídeo, conteúdo, anexos, credenciais, links públicos, caminhos e mensagens internas.
3. Exibir aviso pendente ou envio confirmado pelo canal. O histórico continua consultável independentemente da entrega do aviso.
4. Em “Ajustar extração”, a proposta P-04 recupera os parâmetros e solicita nova escolha do arquivo. Revalidar o trecho e a frequência contra a fonte escolhida. Um novo envio usa outra referência e recebe outro ID se aceito. O registro anterior continua falho.

Canal indisponível mantém o aviso pendente até recuperação ou fim do histórico. Repetir o envio do aviso não reprocessa o vídeo. A confirmação do canal não comprova leitura. Recusa antes do aceite, recuperação transitória, visita aos planos e sucesso não geram esse aviso.

Resultado esperado · O titular entende como corrigir o problema mesmo após fechar a página. A entrega de e-mail pode ocorrer depois do desfecho.

```gherkin
Cenário: Estimativa abaixo do limite e índice final acima dele
  Dado que o pedido foi aceito e a previsão cabia no Essencial
  E o canal de aviso está indisponível
  Quando o ZIP final soma 4.000.000.001 bytes
  Então a tela registra falha sem download e orienta reduzir a taxa ou o trecho
  E ao retornar o canal antes de 7 dias o mesmo aviso pendente é enviado
  E a extração original não é repetida
```

## UC-11

### Expirar resultados e descartar dados

RF-011, RF-014 · RN-003, RN-007, RN-008 · CA-14, CA-15, CA-16, CA-20

**Ator e início.** O serviço aplica os prazos de retenção. O titular pode consultar a consequência enquanto o pedido fizer parte do histórico.

1. Identificar o marco de tempo adequado a cada objeto. Distinguir cópias descartáveis do original ainda necessário por um pedido em fila, em processamento ou em recuperação.
2. No vencimento de cada direito, bloquear a operação correspondente mesmo que a remoção física esteja atrasada.
3. Retirar os arquivos vencidos e verificar se a remoção ocorreu. Repetir falhas de limpeza sem prolongar o acesso nem remover objetos vigentes.

| Objeto | Marco que inicia a contagem | Resultado esperado |
|---|---|---|
| Transferência incompleta | Desistência expressa ou 5 min desde o último byte novo | Encerrar a retomada e limpar os resíduos em até 1 h |
| Análise incompleta, proposta P-05 | Início da janela de análise | Após 2 h sem conclusão, encerrar sem aceite e limpar a cópia em até 1 h |
| Cópia completa em espera, proposta P-02 | Fim da análise sem confirmação do titular | Após 30 min encerrar a janela e remover a cópia em até 1 h depois |
| Cópia recusada, repetida ou conflitante | Encerramento daquela operação | Limpar em até 1 h sem renovar prazos do pedido ou excluir o original em uso |
| Original aceito e temporários | Conclusão ou falha definitiva | Remover em até 1 h |
| ZIP publicado | Conclusão | Bloquear novos downloads ao completar 24 h e remover em até 1 h depois |
| Histórico, vínculos de repetição e avisos pendentes | Conclusão ou falha definitiva | Aos 7 dias retirar o registro da consulta, descartar vínculos, cessar avisos e orientar novo envio |

Resultado esperado · Expirar o ZIP preserva o desfecho. O histórico continua mostrando “Concluído · Expirado” até vencer o prazo próprio. O descarte do original não deve impedir recuperar o identificador de um pedido aceito durante a retenção.

```gherkin
Cenário: Prazos independentes de um pedido concluído
  Dado que A concluiu um pedido e B ainda aguarda processamento
  Quando se completam 24 h da conclusão de A
  Então A vê o sucesso com download expirado e um ZIP vigente a menos
  E o link antigo de A não inicia outro download
  E o original de B permanece recuperável
  E aos 7 dias da conclusão de A o pedido de A sai do histórico
```

## Pontos de revisão antes da implementação

O [protótipo](../../prototipos/fiap-x.html) usa vídeos fictícios, tempo simulado e miniaturas. A passagem para a aplicação pede quatro verificações visíveis além do catálogo de cenários.

| Diferença | Como provar a decisão |
|---|---|
| “Baixar vídeo” abre o catálogo de demonstração | No seletor real, testar se “Selecionar vídeo” comunica melhor que o arquivo sai do dispositivo. Nenhuma transferência antes da ação do titular |
| O exemplo inicial abre com `1/3` escolhido e o editor aceita segundos inteiros | Na aplicação, conferir o padrão de 1 imagem/s quando compatível, a captura central em vídeo de 0,4 s e o fim exato de clipes fracionários |
| O relógio local simula status, tamanho final e recuperação | Confrontar referências, registros de aceite, bytes e marcas dos PNGs com os casos acima. O histórico deve sobreviver à perda da sessão do navegador |
| O exemplo de falha FX-0102 recupera o vídeo do catálogo | Para P-04, usar um original já descartado e conferir que apenas os parâmetros são reaproveitados |

A cada mudança em uma proposta, revisar os casos que a citam, a regra funcional de origem, o cenário correspondente e os pontos de tela atingidos. A [entrega acadêmica](../../requisitos/fase5/cenarios-de-aceite.md#entrega) exige ainda versionamento, testes e CI/CD (RNF-003, RNF-004 e RNF-005), com evidências próprias do projeto.
