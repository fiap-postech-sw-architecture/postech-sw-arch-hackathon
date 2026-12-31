# FIAPX Frames · Cenários de aceite da especificação funcional

> [Requisitos](../README.md) · [Especificação funcional](especificacao-funcional.md) · [Evidências do protótipo](gap-analysis-fase-5.md)

> [Fases do produto](../../planejamento/fase5/roadmap.md) · [Design da extração](design-funcional.md) · [Situação das decisões P-01 a P-06](refinamento.md)

Consolidação de 31/12/2026. Os cenários incorporam as [mudanças de design](design-funcional.md#mudanças-na-v03) e as [decisões aprovadas P-01 a P-06](refinamento.md). Descrevem resultados esperados, ainda sem demonstração na aplicação. Salvo indicação em contrário, usar o vídeo inteiro e a taxa de uma imagem por segundo. Os códigos RF, RN e RNF remetem à especificação.

## Dados de referência

Usar duas contas de teste, A e B, com caixas de e-mail distintas. Usar vídeos sintéticos sem dados pessoais. Para distinguir os conteúdos, preparar dois clipes de três segundos, com taxa constante de 30 quadros por segundo e o mesmo nome `amostra.mp4`. No clipe A, cada segundo tem uma cor dominante, na ordem vermelho, verde, azul. No clipe B, a sequência é azul, verde, vermelho. Incluir em cada segundo uma marca legível e exclusiva com a origem e o índice temporal, por exemplo `A-0` e `B-0`. Comparar a cor dominante e a marca de cada PNG com a sequência esperada. O tamanho do ZIP e o nome dos arquivos, isoladamente, não demonstram a origem das imagens.

Para cada verificação, registrar a entrada sintética, a conta de teste, a referência do envio e o resultado observado. Se houver aceite, incluir o identificador e os instantes de aceite e desfecho. Omitir credenciais, endereços pessoais e links privados. Registrar os intervalos de extração quando o caso envolver concorrência. As referências são rótulos sintéticos, sem nomes reais de usuários. Usar horários com fuso explícito. O relatório deve vincular a evidência ao caso e à revisão da aplicação.

## Acesso, envio e resultado

### CA-01 · Entrar, sair e começar sem histórico

**RF-001, RF-007, RF-009.** Sem sessão, tentar enviar, consultar e baixar. Repetir com senha inválida. Nenhuma operação expõe dados ou gera pedido. Entrar com a conta A recém-criada e verificar a indicação de lista vazia. Sair e repetir as operações com a sessão encerrada. Uma nova autenticação é necessária.

### CA-02 · Completar o fluxo pelo navegador

**RF-002, RF-004, RF-005, RF-006, RF-007, RF-008, RN-005.** Enviar o clipe A e conferir o identificador. Manter a página aberta. Conferir a etapa real de cada atualização e o percentual quando mensurável. Distinguir 100% dos bytes transferidos de 100% do processamento. O segundo exige publicação verificada. Ao concluir, a tela deve informar o sucesso, mostrar a contagem de três imagens, oferecer o download do ZIP e atualizar a lista sem recarregamento manual.

Baixar pelo link da mensagem. Fechar a página e abrir de novo. Conferir se o histórico carrega automaticamente e mostra nome do ZIP, tamanho, horário de conclusão e prazo. Baixar outra vez pela lista. Os dois downloads contêm o mesmo resultado e o histórico conserva um único pedido.

Abrir o ZIP, conferir sua integridade e decodificar todos os arquivos. Na raiz devem existir somente `frame_0001.png`, `frame_0002.png` e `frame_0003.png`. As cores seguem a ordem vermelho, verde e azul, com as marcas A-0, A-1 e A-2. Não há áudio, vídeo, pastas ou imagens de outro envio.

### CA-03 · Recusar antes do aceite

**RF-002, RF-003, RN-002, RN-008.** Tentar envio sem arquivo, com zero bytes, dois arquivos, extensão fora da lista e tamanho de 5.000.000.001 bytes. Conferir a mensagem de recusa e a ausência de protocolo, pedido, ZIP e aviso de falha.

Interromper outra transferência antes da última parte. Manter a possibilidade de retomar com a mesma conta, referência e arquivo. Conferir as partes recebidas e transferir só o que falta. Uma troca de bytes de parte já confirmada não pode sobrescrevê-la nem validar o arquivo incorreto. Ao completar a operação válida, exigir um único pedido. Testar o prazo em CA-16.

### CA-04 · Distinguir extensão, conteúdo e limites

**RF-003, RF-005, RF-006, RF-010, RN-001, RN-002.** Concluir um envio e conferir o ZIP por par de contêiner e codec de RN-001, cobrindo as sete extensões. Repetir também com `.MP4` em maiúsculas. A lista anunciada, o filtro do servidor e a mensagem de recusa devem ser compatíveis. Validar separadamente cada limite, mantendo os demais abaixo do máximo.

| Entrada | Resultado esperado |
|---|---|
| Vídeo válido de 5.000.000.000 bytes | Aceite e conclusão com ZIP dentro do plano. Um byte a mais é o caso CA-03. Repetir os dois tamanhos escolhendo só um trecho de 15 s. |
| Vídeos de 7.200 s e 7.200,1 s com 30 FPS constantes | A `1/3` e com saída dentro do plano, o primeiro gera 2.400 PNGs. Recusar o segundo antes do aceite, inclusive na seleção de um trecho de 15 s. |
| 1.920 × 1.080 e 1.080 × 1.920 | Ambos concluem, preservando a orientação. |
| Clipe de 1.920 × 1.080 com rotação de 90° indicada nos metadados e uma seta de referência | Com pixels quadrados, a imagem mede 1.080 × 1.920. A seta aponta para o mesmo lado que na reprodução orientada. |
| Clipe de 720 × 576 com pixels de proporção 16:15 | O PNG mede 720 × 540 pixels e mantém a proporção visível de 4:3. |
| Clipe de 1.920 × 1.080 com pixels de proporção 4:3 | O PNG mede 1.920 × 810 pixels. A correção respeita os limites da matriz. |
| 1.922 × 1.080 e 1.920 × 1.082 | Recusar ambos antes do aceite por ultrapassarem um dos lados permitidos. |
| Arquivo de áudio, texto com extensão `.mp4` ou conteúdo incompatível com o contêiner declarado | Se a análise detectar o problema, recusar antes do aceite, sem pedido nem e-mail. Reservar CA-12 para corrupção descoberta após o aceite. |
| Vídeo com capa anexada e duas faixas de vídeo decodificáveis de cores distintas | As imagens correspondem à primeira faixa de vídeo reproduzível, sem capturar a capa. |
| Faixa de vídeo de 3 s e áudio de 5 s | O ZIP contém três PNGs. A duração do áudio não cria imagens adicionais. |

### CA-05 · Amostrar pelo tempo de reprodução

**RF-005, RF-006, RN-004.** Usar entradas com duração conhecida, marcas de cor nas viradas de segundo e uma imagem exibível em cada instante de amostragem. Verificar os PNGs de cada linha, inclusive a última imagem.

| Duração reproduzível | Instantes em segundos | Imagens |
|---|---|---:|
| 0,4 s | 0 | 1 |
| 1 s | 0 | 1 |
| 3 s | 0, 1, 2 | 3 |
| 3,2 s | 0, 1, 2, 3 | 4 |
| 30 s a 30 quadros por segundo | 0 a 29 | 30 |

Em um clipe de três segundos com taxa constante de 30 quadros por segundo, numerar os quadros a partir de zero. Marcar os quadros 0, 30 e 60 com símbolos próprios e os demais com um símbolo distinto. Exigir os três símbolos esperados na ordem. O teste detecta uma captura feita no meio do segundo mesmo quando a cor dominante está correta.

Em um clipe de três segundos com taxa variável, exibir A, B, C e D a partir de 0 s, 0,80 s, 1,04 s e 2,04 s respectivamente. Cada imagem permanece até o início da próxima e D termina em 3 s. A amostra nos instantes 0, 1 e 2 precisa ser A, B e C. Escolher o quadro mais próximo daria resultados errados. Usar também uma cena parada de três segundos com três quadros de origem distintos, visualmente idênticos. Conferir três PNGs e ausência do aviso.

Para [P-01](refinamento.md#p-01), repetir com A, B, C e D iniciando em 0, 1,2, 1,5 e 1,8 s e término em 2 s. A 1/s, exigir apenas A. A 2/s, exigir A e C em `frame_0001.png` e `frame_0002.png`. Conferir na prévia e em “Ver status” o aviso de uma e duas capturas puladas, respectivamente. Não pedir confirmação, inserir B para completar a quantidade ou reiniciar a grade após uma omissão. Conferir que o aviso desaparece ao selecionar o centro ou abrir outro pedido sem omissões.

### CA-06 · Impedir publicação parcial

**RF-006, RF-008, RF-010, RN-005.** Durante a compactação, tentar baixar o resultado. Em rodadas separadas, simular uma imagem ausente, nome repetido, arquivo extra, PNG ilegível, ZIP truncado ou falha no fechamento. Incluir um caso em que a quantidade total está correta, mas um nome repetido substitui outro. Em nenhum caso pode aparecer um resultado parcial como concluído ou baixável. Após a recuperação, conferir o ZIP inteiro contra a entrada original da rodada, incluindo ordem, marcas e contagem conforme CA-02. Se as tentativas se esgotarem, conferir falha definitiva e ausência de download.

Para [P-06](refinamento.md#p-06), gerar arquivos com 9.999, 10.000, 65.535 e 65.536 PNGs válidos dentro do limite em bytes. Conferir a largura constante em cada ZIP, a ordenação textual, a numeração contínua, os CRCs e o uso de ZIP64 quando exigido. Com 10.000 instantes e uma captura pulada, o último nome é `frame_9999.png`. Sem omissão, o primeiro nome é `frame_00001.png`. Extrair os arquivos em um cliente independente e registrar sua versão.

## Histórico, titularidade e concorrência

### CA-07 · Recuperar o histórico

**RF-007, RNF-001.** Manter na conta A um pedido recebido, um em processamento, um concluído e um falho. Controlar os momentos da consulta para observar os estados. Atualizar a lista e entrar de novo após um reinício. Conferir identificadores, nomes, horários, ordenação e desfechos. Com os quatro estados ainda presentes e o único resultado vigente, o total de ZIPs deve ser um. Conferir os três aceites mais recentes na tela inicial e os filtros de andamento, conclusão e falha em “Meus pedidos”. Abrir “Ver status” em dois pedidos alternadamente. Nenhum retorno tardio pode sobrescrever os dados de outro pedido ou regredir o estado exibido. Distinguir contagem prevista de quantidade real. Tornar a consulta indisponível. A tela oferece nova tentativa, sem indicar histórico vazio.

### CA-08 · Impedir acesso cruzado

**RF-001, RF-007, RF-008, RF-009.** Com B autenticado, consultar a lista e tentar abrir o pedido e o link de download de A. Conferir que a lista e o total de ZIPs vigentes de B excluem os de A. Repetir sem sessão e após sair de A. B não deve distinguir um pedido alheio de um inexistente. Nenhum fluxo dá acesso aos originais ou temporários. Com A autenticado, baixar o ZIP normalmente. Encerrar a sessão de A durante outro processamento e verificar que ele se completa sem exigir a página aberta.

### CA-09 · Processar em paralelo sem misturar vídeos

**RF-002, RF-005, RF-007, RF-008, RF-009, RF-010, RF-012, RNF-002.** Enviar os dois clipes de referência no mesmo segundo, um por conta. Repetir com ambos na conta A. Se os clipes forem rápidos demais para observar a sobreposição, usar versões mais longas com a mesma sequência de cores repetida, marcas exclusivas por vídeo e segundo e início sincronizado.

O instante de início da segunda extração precisa preceder o fim da primeira e vice-versa. Dois envios aceitos juntos ou dois pedidos marcados como “Processando” não provam isso. Exigir dois identificadores, dois downloads distinguíveis, imagens com todas as marcas na ordem do vídeo de origem e acesso restrito ao titular. Uma falha em um deles não pode invalidar o outro.

Na mesma sessão de A, iniciar dois envios homônimos usando os clipes de três segundos. Usar `1` no primeiro e `1/3` no segundo. Fazer o segundo terminar antes do primeiro. Sem recarregar, conferir mensagens e links associados ao ID correto, três PNGs no primeiro, um no segundo e dois ZIPs vigentes em uma conta inicialmente vazia. Em rodada separada, provocar a falha de um pedido. O outro conserva a mensagem, o link, a contagem e o conteúdo.

Manter duas extrações ativas na conta A e iniciar um terceiro pedido da mesma conta. Com o limite de ensaio de duas vagas, verificar espera sem percentual fictício e sem consumir tentativa. Liberar uma vaga e comprovar o início do terceiro processamento.

### CA-10 · Reconciliar envios sob pico

**RF-004, RF-013, RNF-001.** O perfil de ensaio interno usa 20 clipes MP4/H.264 válidos, de 320 × 180 pixels, três segundos, 30 quadros por segundo e até 1 MiB cada, com marcas visuais distintas. Iniciar quatro envios simultâneos, dois por conta, nos instantes 0, 2, 4, 6 e 8 s da janela de dez segundos. Registrar horários de início e aceite separadamente.

Fazer uma rodada sem interrupção. Repetir com o mesmo conjunto e novas referências. Após os quatro primeiros aceites, interromper o processamento por dez segundos, mantendo o recebimento disponível. Confirmar que havia trabalho pendente ou em execução no momento da interrupção. Nas duas rodadas, aplicar as três verificações abaixo.

1. Registrar as 20 intenções de envio antes do teste. Exigir 20 aceites distintos. Uma recusa por sobrecarga dentro desse perfil reprova a rodada.
2. Conferir que cada intenção corresponde a um único pedido e que cada pedido conserva o titular esperado. Recuperar pelo histórico qualquer confirmação perdida.
3. Em até cinco minutos após o fechamento da janela de dez segundos ou a restauração do serviço, o que ocorrer por último, exigir 20 conclusões válidas, nenhum pedido pendente e nenhuma falha. Conferir os 20 ZIPs e suas marcas visuais.

Em uma rodada adicional sem interrupção, substituir um dos 20 vídeos por um arquivo de extensão permitida e conteúdo inválido, detectável apenas no processamento. Exigir 20 aceites, 19 conclusões íntegras e uma falha associada à entrada inválida, no mesmo prazo. Verificar um aviso lógico para a falha. Se a análise detectar o problema antes do aceite, verificar a recusa em CA-04 e usar outro clipe com corrupção tardia nesta rodada. Se a inspeção completa já detectar toda corrupção disponível, injetar uma falha definitiva de leitura só no extrator do ambiente de teste, em um dos 20 pedidos válidos após seu aceite. Registrar a injeção e o identificador. Conservar o mesmo prazo, os 20 aceites, 19 ZIPs e um aviso. Esta variante comprova recuperação e aviso, sem alegar detecção de mídia corrompida. O conjunto dos IDs aceitos deve ser exatamente a união dos concluídos e dos falhos, sem interseção. Comparar IDs, titulares e conteúdo evita que uma duplicação esconda uma perda.

Fora do perfil de ensaio, simular falta de capacidade para receber outro vídeo. Se o serviço confirmar a recusa, mostrar “Recusado”. Se a resposta se perder, mostrar “Sem confirmação” e permitir consulta pela referência. Em ambos os casos, oferecer repetição segura e preservar todos os pedidos já aceitos. O teste não estabelece a capacidade máxima do serviço.

### CA-11 · Repetir sem duplicar

**RF-004, RF-009, RF-013, RN-003.** Iniciar dois envios de mesmo nome na conta A e anotar as referências distintas. Interromper a resposta de um deles depois do aceite e fechar a página. Voltar à mesma conta no mesmo navegador e reencontrar o pedido afetado pela referência, sem dispor do ID retornado. Repetir a mesma operação duas vezes, inclusive simultaneamente. Esperar um único identificador, uma linha no histórico e um ZIP para a referência repetida, sem alterar o pedido homônimo. Repetir com a mesma referência e bytes diferentes. Informar conflito e manter o primeiro pedido intacto. Iniciar um novo envio intencional com os mesmos bytes. Esperar um pedido adicional com referência própria. Reutilizar a referência em outra conta não pode revelar nem alterar o pedido anterior.

Em outra rodada, iniciar duas transferências com a mesma conta e referência. Reter a primeira após o último byte, antes de registrar o pedido, e deixar a segunda disputar o primeiro aceite. Liberar as duas. Para bytes, trechos e modos iguais com taxas equivalentes, exigir um só pedido e o mesmo ID em ambas. Repetir alterando um elemento de cada vez. Trocar os bytes, a taxa, o trecho e, por fim, o modo. No vídeo de 2 s, a imagem central e `1/3` devem conflitar mesmo produzindo uma imagem cada. Em cada disputa, uma operação registra o pedido e a outra informa conflito. O arquivo final e a taxa correspondem integralmente à vencedora.

Durante os sete dias de histórico, repetir a operação após a remoção do vídeo original e depois da expiração do ZIP. Com os mesmos bytes e a mesma seleção, o identificador e a validade original não mudam e um ZIP vencido continua indisponível. Com bytes diferentes, a referência gera conflito nos dois momentos. Nenhuma repetição reinicia a extração.

**Fronteira comum com CA-16.** Abrir outra cópia da mesma referência um minuto antes do fim do histórico de sete dias. Reter a confirmação e a análise até o vencimento, em execuções separadas. Após o expurgo, liberar a operação atrasada. Nenhum pedido, novo aviso ou ZIP pode surgir. Conferir o descarte das cópias sem uso em até 1 h. Testar também a confirmação equivalente antes do prazo, que recupera o ID original.

## Falhas e ciclo de vida

### CA-12 · Informar uma falha definitiva

**RF-003, RF-007, RF-010, RF-011, RN-007.** Usar um arquivo compatível cuja corrupção seja descoberta apenas durante a extração após o aceite. Se a inspeção impedir esse cenário, aplicar a variante de falha injetada de CA-10, identificando a origem do erro. Em uma rodada, manter a tela aberta e conferir se o erro substitui a indicação de espera sem atualização manual. Em outra, fechar a tela após o aceite. Para cada pedido, conferir na caixa de teste de A um aviso com o identificador e a orientação de correção. B não recebe mensagem. Ao retornar, A vê “Falhou”, uma causa compreensível e a opção de fazer novo envio. Nenhum ZIP, nome de arquivo no e-mail, conteúdo do vídeo, caminho local ou diagnóstico bruto é exposto. Para [P-04](refinamento.md#p-04), aguardar a remoção do original, clicar em “Ajustar extração” e recuperar trecho, modo e taxa. A aplicação pede a seleção do arquivo. Usar primeiro um vídeo incompatível com o trecho ou a taxa e exigir correção. Corrigir a seleção. O novo envio ganha outra referência e só recebe um novo identificador no aceite. O registro anterior permanece falho, sem novo aviso pela correção.

### CA-13 · Recuperar trabalho interrompido

**RF-010, RF-011, RF-012, RF-013, RN-006, RNF-001.** Interromper um processamento após extrair parte das imagens e, em outra rodada, após montar o ZIP antes de confirmar o sucesso. Deixar o segundo vídeo concluir. Restaurar o processamento do primeiro. Esperar um único resultado íntegro por ID, sem nova transferência, duplicação ou aviso prematuro.

Com o serviço disponível, simular 59 segundos sem avanço e, depois, completar 60. A primeira tentativa só é substituída ao completar o prazo. Manter a segunda em curso e entregar um sucesso tardio da primeira. Em rodada independente, entregar uma falha tardia. Nenhum deles altera o estado, libera um ZIP ou gera aviso. Confirmar que a segunda tentativa decide o resultado. Repetir com leitura avançando e amostragem esparsa, sem novos PNGs nesse período. O trabalho ativo continua.

Em outra rodada, provocar uma falha transitória que persista nas três tentativas e reiniciar o serviço entre a segunda e a terceira. Somente o pedido afetado termina em “Falhou”, sem download e com um único aviso lógico. O outro resultado continua íntegro. Simular uma falha tardia do pedido concluído e um sucesso tardio do pedido falho. Nenhum desfecho, arquivo ou aviso deve mudar. Em outro ensaio, interromper o processamento após o aceite e antes de qualquer trabalho no pedido, inclusive leitura e validação. Ao restaurar o serviço, conferir que a espera preservou as três tentativas.

### CA-14 · Recuperar o canal de aviso

**RF-011, RN-007, RNF-001.** Interromper o serviço após registrar a falha definitiva e antes do primeiro envio do aviso. Retomar com o canal de e-mail indisponível. A consulta continua mostrando “Falhou”. O titular vê o aviso pendente. Restaurar o canal antes do fim da retenção e confirmar o envio do mesmo aviso, sem reprocessar o vídeo ou criar outro pedido. Em outro ensaio, restaurar o canal só depois do vencimento do histórico. Não enviar o aviso expirado. Conferir ausência de aviso de erro para sucesso, tentativa recuperada e recusa anterior ao aceite.

### CA-15 · Expirar o download sem mudar o desfecho

**RF-007, RF-008, RF-014, RN-008.** Usar relógio controlado. Antes de completar 24 horas da conclusão, interromper um download, retomá-lo por novo download e comparar o resultado. Simular indisponibilidade temporária e verificar que o pedido continua concluído e o total de ZIPs vigentes não diminui. No instante de 24 horas, bloquear novos downloads, inclusive por link antigo. O histórico mostra “Concluído” e “Expirado”. A lista retira o link e desconta um ZIP do total do titular. Verificar remoção do ZIP em até uma hora após o vencimento. Em “Nova extração”, recuperar apenas os parâmetros. Aplicar P-04 como em CA-12, com nova escolha de arquivo e referência própria. Preservar o pedido concluído e o ZIP expirado sem reativar o download.

### CA-16 · Conferir descarte e preservação

**RF-004, RF-014, RN-003, RN-008.** Verificar remoção dos originais e temporários em até uma hora depois de sucesso, falha definitiva, recusa ou abandono da transferência. Confirmar que o vídeo ainda necessário para retomada sobrevive à limpeza. Sete dias após cada desfecho, verificar que o histórico, o vínculo de repetição e os avisos ainda pendentes daquele pedido saíram de uso. Uma solicitação mais recente segue disponível.

Repetir o envio de CA-11 durante o trabalho e após a remoção do original. Incluir uma repetição conflitante. Em até uma hora após cada tentativa, conferir a limpeza das cópias excedentes, sem renovar os prazos do pedido nem eliminar o original ainda necessário.

Controlar o relógio do servidor. Usar execuções independentes para cada lado das fronteiras abaixo. Verificar remoção de resíduos em até uma hora após cada encerramento sem aceite.

| Fase do envio | Ensaio | Resultado |
|---|---|---|
| Transferência | Entregar bytes inéditos a cada 4 min dentro da mesma parte. Depois simular perda de rede ou fechar a aba. | O avanço mantém o envio. Retomar aos 4 min 59 s sem avanço. Aos 5 min, encerrar. Repetir o prefixo confirmado não renova o relógio. |
| Desistência | Abandonar explicitamente durante a transferência. | Encerrar no ato. Uma resposta atrasada não reabre o envio. |
| Análise · [P-05](refinamento.md#p-05) | Após a finalização durável do original, concluir a análise em 1 h 59 min 59 s. Repetir com 2 h completas sem parecer. | Na primeira rodada, seguir para a escolha se necessária. Na segunda, encerrar sem pedido nem aviso, descartar retorno tardio e reconciliar pela referência. |
| Escolha · [P-02](refinamento.md#p-02) | Após o fim da análise que exige confirmação, voltar em 23 h 59 min 59 s e confirmar. Repetir ao completar 24 h. | Na primeira rodada, aceitar a seleção válida. Na segunda, bloquear o aceite e orientar novo envio. Editar ou visitar planos não prorroga a janela. |

Disputar confirmação e limpeza na mesma versão. Um aceite já efetivado mantém o original protegido e recuperável pelo titular, inclusive se o processamento durar mais que a janela de escolha. Uma expiração anterior ao aceite não gera protocolo nem e-mail.

### CA-17 · Demonstrar capacidade de escala

**RNF-002.** Comparar duas e quatro réplicas de extração em um ambiente identificado. Usar pelo menos duas contas com trabalho suficiente para ocupar as quatro vagas mesmo com o limite de duas por conta. Usar o mesmo conjunto de clipes, taxas e ordem, com trabalho suficiente para manter ambas ocupadas. Preparar o lote antes de iniciar a medição, para que a velocidade do envio não determine o resultado. Rodar três vezes em cada capacidade, sem aproveitar resultados anteriores.

Medir do início da primeira extração à disponibilidade do último ZIP íntegro. Registrar recursos, tempo, número de resultados e ZIPs íntegros por minuto em cada rodada. Comparar as medianas. A maior capacidade deve aumentar a vazão mantendo as garantias de CA-08 a CA-10. Se o ganho não aparecer, registrar o limite observado, sem alegar ganho medido. Este é um ensaio interno. O PDF exige uma arquitetura que permita escala e não especifica um ganho numérico.

### CA-18 · Configurar a taxa de extração por vídeo

**RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RN-003, RN-004.** Preparar um clipe de 10 s a 30 quadros por segundo com cada quadro numerado a partir de zero. Selecionar `1/3` e conferir que a tela indica uma imagem a cada três segundos. Fazer um segundo envio do mesmo clipe sem preencher a taxa. Consultar os dois pedidos após fechar e reabrir a página.

- O primeiro pedido mantém `1/3`. Os quatro PNGs correspondem aos quadros 0, 90, 180 e 270. Interromper e retomar o processamento deve produzir a mesma sequência, sem reiniciar a contagem dentro de cada trecho.
- O segundo pedido usa `1` e contém dez imagens. Em ambos, conferir a taxa no histórico, a contagem e a numeração contínua dos arquivos no ZIP.
- Em clipe de 20 s a 30 FPS, escolher de 5 s até 15 s a `1/3`. Conferir 5, 8, 11 e 14 s, incluindo o início e excluindo o fim. No mesmo trecho, `1` termina em 14 s. A captura central usa 10 s. No vídeo de 2 s, o centro usa 1 s e `1/3` usa 0 s.
- Tentar trecho vazio, invertido e com fim além da duração. Tentar 16 imagens/s em 15 FPS e 30 em `30000/1001` FPS. Verificar o máximo exato, inclusive ao trocar de arquivo. A análise do servidor deve detectar uma escolha inválida mesmo se a tela for contornada.
- No clipe variável de 2 s de CA-05, alternar de 1/s para 2/s e depois para `1/2`. Com a previsão ilustrativa de 1,5 MB por PNG, mostrar respectivamente 1,5 MB, 3 MB e 1,5 MB. O último caso usa o início e não exibe aviso.
- Na mesma fonte variável, recortar os primeiros 1,2 s. Só A tem tempo positivo nesse trecho. O teto é `5/6` de imagem/s. Sem FPS informado, consultar o teto sem modificar seleção, revisão ou prazo. Manter `1` visível como incompatível. Exigir uma escolha, aceitar `5/6` e obter A uma vez. Voltar ao vídeo inteiro e ignorar a resposta atrasada do trecho.
- Repetir com as durações e taxas da tabela de RN-004. Conferir todos os instantes, inclusive quando a duração coincide com o próximo instante de captura ou é menor que o intervalo.
- Com os mesmos bytes e a mesma referência do primeiro pedido, `2/6` recupera aquele pedido. A taxa `1/2` gera conflito e deixa o primeiro intacto. Para mudar a taxa, iniciar outro envio.
- Em um clipe de 3 s a 30 quadros por segundo, com taxa `7/3`, exigir os quadros 0, 12, 25, 38, 51, 64 e 77. Essa fração testa instantes que não coincidem com a troca de quadro.
- Tentar `0`, `-1`, `0/3`, `1/0`, `1/-3`, `1/`, `abc`, `1000000000`, `1/1000000000` e `1000000000/1000000000`. Pedir correção antes do aceite, sem criar pedido nem substituir o valor inválido pelo padrão. Já `999999999/999999999` equivale a `1` e passa no limite de nove algarismos por termo.

<a id="ca-19--respeitar-o-limite-proposto-de-imagens"></a>

### CA-19 · Respeitar o limite do ZIP

**RF-002, RF-003, RF-005, RF-006, RF-010, RF-011, RN-002, RN-004, RN-005.** Mostrar limites antes da transferência. Verificar separadamente a previsão e o arquivo efetivamente gerado. Usar o Essencial, em bytes decimais, e uma seleção válida salvo na prova de erros simultâneos.

| Situação | Resultado esperado |
|---|---|
| 120 s a 30 FPS, taxas `2` e `241/120`. Outro vídeo de 15 s a 60 FPS na taxa máxima | Aceitar 240, 241 e 900 PNGs, respectivamente, quando os ZIPs couberem. |
| Estimativa da demonstração de 1,5 MB por PNG e 2.667 instantes com uma ou nenhuma omissão | Com 2.666 PNGs, permitir 3.999 MB. Com 2.667 PNGs, bloquear 4.000,5 MB. |
| Previsões controladas de 3.999.999.999, 4.000.000.000 e 4.000.000.001 bytes | Só a última excede o limite. Desabilitar a extração, sugerir ajuste e exibir o convite de planos somente no excesso. Não permitir ignorar o bloqueio. |
| Trecho e taxa inválidos | Corrigir apenas um mantém o botão desabilitado. Recalcular na correção de ambos. |
| Previsão dentro do plano e ZIP real de 4.000.000.000 bytes | Conferir todos os PNGs e o índice final antes de publicar e liberar o download. |
| Previsão dentro do plano e ZIP real com um byte a mais | Incluir excesso só no fechamento do índice. Exigir falha definitiva, orientação para ajuste, um aviso lógico e nenhum download parcial, truncamento ou segundo volume. |

Para [P-03](refinamento.md#p-03), primeiro omitir os dados necessários para validar a fonte. Pedir autorização para analisar o original. Só com a fonte e a seleção validadas, simular uma previsão incerta. Explicar o risco de terminar sem arquivo, ocultar o convite de upgrade e exigir confirmação explícita. Alterar a seleção e tentar usar a confirmação anterior. A revisão antiga não autoriza a nova escolha. Se P-01 também ocorrer, informar as omissões sem exigir um segundo consentimento. A confirmação da incerteza não dispensa a verificação do limite real.

Processar em paralelo dois originais distintos de 2 h em Full HD a 60 FPS constantes, cada um a `1/3`, com ZIPs dentro do limite. Exigir 2.400 PNGs corretos por ZIP, conferir as marcas de origem e medir tempo, memória e pico de espaço. Verificar [P-06](refinamento.md#p-06) também com o conjunto de CA-06. Preservar o limite em bytes independentemente da largura dos nomes ou do uso de ZIP64.

### CA-20 · Recuperar um envio após mudança de sessão

**RF-001, RF-004, RF-007, RF-009, RN-003.** Na conta A, interromper a comunicação após transferir o vídeo. Simular uma rodada em que o aceite ocorreu e outra em que a operação ficou incompleta. A tela com resposta incerta deve oferecer a consulta pela referência e a repetição segura. Selecionar **novo envio**, conferir o alerta de que o pedido anterior pode ter sido aceito e desistir antes de confirmar. O envio deliberado com outra referência é verificado em CA-11.

Iniciar uma consulta da referência em A e atrasar a resposta. Sair de A e entrar em B no mesmo navegador. Só então liberar a resposta da consulta de A. Não exibir a B referência, nome, aviso, link ou item de histórico de A. Voltar à conta A. Na primeira rodada, a consulta recupera o ID sem novo envio. Na segunda, interromper antes da finalização e retomar na mesma referência dentro da janela válida. Escolher o mesmo arquivo e informar outra vez os parâmetros que só estavam no navegador. Testar com `1/3` e exigir revisão explícita, sem substituir pela taxa padrão. Em cada rodada, verificar um único pedido de A por referência original. Uma recusa expressa de CA-03 não deve aparecer como confirmação incerta.

Com o vídeo já analisado e ainda aguardando escolha, sair de A e entrar em B. B não pode listar, continuar ou abandonar o envio de A. Autenticar A novamente dentro do prazo de P-02 e usar “Continuar” em “Meus pedidos”. Exigir o mesmo envio sem nova transferência e um único protocolo após o aceite. Repetir com `1/3` salvo no servidor. Consultar o teto de outro trecho e fechar a aba antes de enviar a alteração. Ao voltar, recuperar a seleção periódica anterior e a mesma revisão. A conta B não pode consultar o teto do envio de A. Em outra rodada, descartar o envio pendente de A. Confirmar que “Continuar” deixa de estar disponível, sem gerar pedido, e conferir a limpeza de CA-16. Se a análise vencer conforme P-05, a consulta identifica o encerramento e nenhum protocolo aparece.

### CA-21 · Voltar sem perder a seleção

**RF-015.** Conferir o plano atual, os três preços e os limites da [comparação de planos](design-funcional.md#planos-e-limites). Usar o cabeçalho e, quando a previsão exceder 4 GB, o convite no resumo. Testar Pro e Max, a página “Em breve” e os dois caminhos de retorno, pelo navegador e pelos links internos. Na mesma sessão, preservar arquivo, trecho, modo, taxa, previsão e avisos. Ao reduzir a previsão até o limite, retirar o convite. Testar mouse e teclado, tela estreita e temas claro e escuro. Conferir as identidades FIAPX Frames e PytStop conforme o protótipo.

Verificar que a navegação não envia arquivos, cria pedidos, altera limites, modifica trabalhos nem contrata planos. Ao trocar a conta, limpar a seleção local. Voltar pelo navegador não revela dados anteriores. Se a janela de P-02 vencer durante a comparação, informar o vencimento ao retornar.

## Entrega

As evidências abaixo são futuras. Nenhuma publicação, implantação ou aprovação de entrega é presumida.

| Origem | Verificação da banca |
|---|---|
| RNF-003, PDF pp. 3–4 | Os links do GitHub abrem os projetos na revisão usada na demonstração. |
| RNF-004, PDF p. 3 | Os resultados dos testes permitem ligar os critérios funcionais à revisão avaliada e distinguir casos executados dos pendentes. |
| RNF-005, PDF p. 3 | A automação de CI/CD demonstra uma execução bem-sucedida e o bloqueio da entrega quando os testes falham. |
| PDF p. 2, desafio | Relacionar desenho de arquitetura, microsserviços, mensageria e qualidade de software a evidências da solução ou justificar a alternativa escolhida. |
| PDF p. 4, documentação e recursos | A documentação explica a arquitetura escolhida e a operação do sistema. O script de criação do banco ou de outros recursos funciona em ambiente limpo. |
| PDF p. 4, apresentação | Vídeo de no máximo 10 minutos apresenta documentação, arquitetura e projeto funcionando. O conjunto de evidências escritas cobre os casos que não couberem no vídeo. |
