# FIAPX Frames · Cenários de aceite da especificação funcional

> [Requisitos](../README.md) · [Especificação funcional](especificacao-funcional.md) · [Evidências do protótipo](gap-analysis-fase-5.md)

> Atualização de 30/12/2026. Para trecho, frequência, limites, retomada, progresso e planos, prevalece o [design funcional](design-funcional.md#mudanças-na-v03). Os valores de 100 MiB, 120 s e 240 PNGs são hipóteses anteriores.

Estes cenários descrevem a versão 0.3 e ainda não foram executados na aplicação. Salvo indicação em contrário, usar a taxa padrão de uma imagem por segundo. Os volumes, tempos, formatos e prazos de exemplo são referências propostas para validação. Os códigos RF, RN e RNF remetem à especificação.

## Dados de referência

Usar duas contas de teste, A e B, com caixas de e-mail distintas. Usar vídeos sintéticos sem dados pessoais. Para distinguir os conteúdos, preparar dois clipes de três segundos, com taxa constante de 30 quadros por segundo e o mesmo nome `amostra.mp4`. No clipe A, cada segundo tem uma cor dominante, na ordem vermelho, verde, azul. No clipe B, a sequência é azul, verde, vermelho. Incluir em cada segundo uma marca legível e exclusiva com a origem e o índice temporal, por exemplo `A-0` e `B-0`. Comparar a cor dominante e a marca de cada PNG com a sequência esperada. O tamanho do ZIP e o nome dos arquivos, isoladamente, não demonstram a origem das imagens.

Para cada verificação, registrar a entrada sintética, a conta de teste, a referência do envio e o resultado observado. Se houver aceite, incluir o identificador e os instantes de aceite e desfecho. Omitir credenciais, endereços pessoais e links privados. Registrar os intervalos de extração quando o caso envolver concorrência. As referências são rótulos sintéticos, sem nomes reais de usuários. Usar horários com fuso explícito. O relatório deve vincular a evidência ao caso e à revisão da aplicação.

## Acesso, envio e resultado

### CA-01 · Entrar, sair e começar sem histórico

**RF-001, RF-007, RF-009.** Sem sessão, tentar enviar, consultar e baixar. Repetir com senha inválida. Nenhuma operação expõe dados ou gera pedido. Entrar com a conta A recém-criada e verificar a indicação de lista vazia. Sair e repetir as operações com a sessão encerrada. Uma nova autenticação é necessária.

### CA-02 · Completar o fluxo pelo navegador

**RF-002, RF-004, RF-005, RF-006, RF-007, RF-008.** Enviar o clipe A e conferir o identificador. Manter a página aberta. Se a extração estiver em andamento, conferir a indicação de processamento. Ao concluir, a tela deve informar o sucesso, mostrar a contagem de três imagens, oferecer o download do ZIP e atualizar a lista sem recarregamento manual.

Baixar pelo link da mensagem. Fechar a página e abrir de novo. Conferir se o histórico carrega automaticamente e mostra nome do ZIP, tamanho, horário de conclusão e prazo. Baixar outra vez pela lista. Os dois downloads contêm o mesmo resultado e o histórico conserva um único pedido.

Abrir o ZIP, conferir sua integridade e decodificar todos os arquivos. Na raiz devem existir somente `frame_0001.png`, `frame_0002.png` e `frame_0003.png`. As cores seguem a ordem vermelho, verde e azul, com as marcas A-0, A-1 e A-2. Não há áudio, vídeo, pastas ou imagens de outro envio.

### CA-03 · Recusar antes do aceite

**RF-002, RF-003.** Tentar envio sem arquivo, com zero bytes, dois arquivos, extensão fora da lista e tamanho de 104.857.601 bytes. Interromper outra transferência antes do último trecho. Em cada caso, conferir ausência de confirmação de aceite, pedido no histórico, ZIP e aviso de falha posterior. Onde houver conexão, a resposta explica o motivo. Ao retomar a conexão, repetir o envio completo sem duplicar a solicitação.

### CA-04 · Distinguir extensão, conteúdo e limites

**RF-003, RF-005, RF-006, RF-010, RN-001, RN-002.** Concluir um envio e conferir o ZIP por par de contêiner e codec de RN-001, cobrindo as sete extensões. Repetir também com `.MP4` em maiúsculas. A lista anunciada, o filtro do servidor e a mensagem de recusa devem ser compatíveis. Validar separadamente cada limite, mantendo os demais abaixo do máximo.

| Entrada | Resultado esperado |
|---|---|
| Vídeo válido de 104.857.600 bytes | Aceite e conclusão. Um byte a mais é o caso CA-03. |
| Vídeo de 120 s e vídeo de 120,1 s | No padrão, o primeiro gera 120 imagens. O segundo falha na verificação de duração após o aceite. |
| 1.920 × 1.080 e 1.080 × 1.920 | Ambos concluem, preservando a orientação. |
| Clipe de 1.920 × 1.080 com rotação de 90° indicada nos metadados e uma seta de referência | Com pixels quadrados, a imagem mede 1.080 × 1.920. A seta aponta para o mesmo lado que na reprodução orientada. |
| Clipe de 720 × 576 com pixels de proporção 16:15 | O PNG mede 720 × 540 pixels e mantém a proporção visível de 4:3. |
| Clipe de 1.920 × 1.080 com pixels de proporção 4:3 | O PNG mede 1.920 × 810 pixels. A correção respeita os limites da matriz. |
| 1.922 × 1.080 e 1.920 × 1.082 | Ambos falham por ultrapassar um dos lados permitidos. |
| Arquivo de áudio, texto com extensão `.mp4` ou conteúdo incompatível com o contêiner declarado | Com extensão permitida e transferência completa, falha de conteúdo conforme CA-12. Não há ZIP. |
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

## Histórico, titularidade e concorrência

### CA-07 · Recuperar o histórico

**RF-007, RNF-001.** Manter na conta A um pedido recebido, um em processamento, um concluído e um falho. Controlar os momentos da consulta para observar os estados. Atualizar a lista e entrar de novo após um reinício. Conferir identificadores, nomes, horários, ordenação e desfechos. Com os quatro estados ainda presentes e o único resultado vigente, o total de ZIPs deve ser um. Pendências podem avançar, mas nenhum registro desaparece ou retorna a uma etapa anterior. Tornar a consulta indisponível. A tela oferece nova tentativa, sem indicar histórico vazio.

### CA-08 · Impedir acesso cruzado

**RF-001, RF-007, RF-008, RF-009.** Com B autenticado, consultar a lista e tentar abrir o pedido e o link de download de A. Conferir que a lista e o total de ZIPs vigentes de B excluem os de A. Repetir sem sessão e após sair de A. B não deve distinguir um pedido alheio de um inexistente. Nenhum fluxo dá acesso aos originais ou temporários. Com A autenticado, baixar o ZIP normalmente. Encerrar a sessão de A durante outro processamento e verificar que ele se completa sem exigir a página aberta.

### CA-09 · Processar em paralelo sem misturar vídeos

**RF-002, RF-005, RF-007, RF-008, RF-009, RF-010, RF-012, RNF-002.** Enviar os dois clipes de referência no mesmo segundo, um por conta. Repetir com ambos na conta A. Se os clipes forem rápidos demais para observar a sobreposição, usar versões mais longas com a mesma sequência de cores repetida, marcas exclusivas por vídeo e segundo e início sincronizado.

O instante de início da segunda extração precisa preceder o fim da primeira e vice-versa. Dois envios aceitos juntos ou dois pedidos marcados como “Processando” não provam isso. Exigir dois identificadores, dois downloads distinguíveis, imagens com todas as marcas na ordem do vídeo de origem e acesso restrito ao titular. Uma falha em um deles não pode invalidar o outro.

Na mesma sessão de A, iniciar dois envios homônimos usando os clipes de três segundos. Usar `1` no primeiro e `1/3` no segundo. Fazer o segundo terminar antes do primeiro. Sem recarregar, conferir mensagens e links associados ao ID correto, três PNGs no primeiro, um no segundo e dois ZIPs vigentes em uma conta inicialmente vazia. Em rodada separada, provocar a falha de um pedido. O outro conserva a mensagem, o link, a contagem e o conteúdo.

### CA-10 · Reconciliar envios sob pico

**RF-004, RF-013, RNF-001.** O perfil de ensaio interno usa 20 clipes MP4/H.264 válidos, de 320 × 180 pixels, três segundos, 30 quadros por segundo e até 1 MiB cada, com marcas visuais distintas. Iniciar quatro envios simultâneos, dois por conta, nos instantes 0, 2, 4, 6 e 8 s da janela de dez segundos. Registrar horários de início e aceite separadamente.

Fazer uma rodada sem interrupção. Repetir com o mesmo conjunto e novas referências. Após os quatro primeiros aceites, interromper o processamento por dez segundos, mantendo o recebimento disponível. Confirmar que havia trabalho pendente ou em execução no momento da interrupção. Nas duas rodadas, aplicar as três verificações abaixo.

1. Registrar as 20 intenções de envio antes do teste. Exigir 20 aceites distintos. Uma recusa por sobrecarga dentro desse perfil reprova a rodada.
2. Conferir que cada intenção corresponde a um único pedido e que cada pedido conserva o titular esperado. Recuperar pelo histórico qualquer confirmação perdida.
3. Em até cinco minutos após o fechamento da janela de dez segundos ou a restauração do serviço, o que ocorrer por último, exigir 20 conclusões válidas, nenhum pedido pendente e nenhuma falha. Conferir os 20 ZIPs e suas marcas visuais.

Em uma rodada adicional sem interrupção, substituir um dos 20 vídeos por um arquivo de extensão permitida e conteúdo inválido, detectável apenas no processamento. Exigir 20 aceites, 19 conclusões íntegras e uma falha associada à entrada inválida, no mesmo prazo. O conjunto dos IDs aceitos deve ser exatamente a união dos concluídos e dos falhos, sem interseção. Comparar IDs, titulares e conteúdo evita que uma duplicação esconda uma perda.

Fora do perfil de ensaio, simular falta de capacidade para receber outro vídeo. Se o serviço confirmar a recusa, mostrar “Recusado”. Se a resposta se perder, mostrar “Sem confirmação” e permitir consulta pela referência. Em ambos os casos, oferecer repetição segura e preservar todos os pedidos já aceitos. O teste não estabelece a capacidade máxima do serviço.

### CA-11 · Repetir sem duplicar

**RF-004, RF-009, RF-013, RN-003.** Iniciar dois envios de mesmo nome na conta A e anotar as referências distintas. Interromper a resposta de um deles depois do aceite e fechar a página. Voltar à mesma conta no mesmo navegador e reencontrar o pedido afetado pela referência, sem dispor do ID retornado. Repetir a mesma operação duas vezes, inclusive simultaneamente. Esperar um único identificador, uma linha no histórico e um ZIP para a referência repetida, sem alterar o pedido homônimo. Repetir com a mesma referência e bytes diferentes. Informar conflito e manter o primeiro pedido intacto. Iniciar um novo envio intencional com os mesmos bytes. Esperar um pedido adicional com referência própria. Reutilizar a referência em outra conta não pode revelar nem alterar o pedido anterior.

Em outra rodada, iniciar duas transferências com a mesma conta e referência. Reter a primeira após o último byte, antes de registrar o pedido, e deixar a segunda disputar o primeiro aceite. Liberar as duas. Para bytes iguais e taxas equivalentes, exigir um só pedido e o mesmo ID em ambas. Repetir com bytes diferentes e, depois, com taxas diferentes. Em cada disputa, uma operação registra o pedido e a outra informa conflito. O arquivo final e a taxa correspondem integralmente à vencedora.

Durante os sete dias de histórico, repetir a operação após a remoção do vídeo original e depois da expiração do ZIP. Com os mesmos bytes e a mesma taxa, o identificador e a validade original não mudam e um ZIP vencido continua indisponível. Com bytes diferentes, a referência gera conflito nos dois momentos. Nenhuma repetição reinicia a extração.

## Falhas e ciclo de vida

### CA-12 · Informar uma falha definitiva

**RF-003, RF-007, RF-010, RF-011.** Aceitar um arquivo com extensão permitida e conteúdo corrompido. Em uma rodada, manter a tela aberta e conferir se o erro substitui a indicação de espera sem atualização manual. Em outra, fechar a tela após o aceite. Para cada pedido, conferir na caixa de teste de A um aviso com o identificador e a orientação de correção. B não recebe mensagem. Ao retornar, A vê “Falhou”, uma causa compreensível e a opção de fazer novo envio. Nenhum ZIP, nome de arquivo no e-mail, conteúdo do vídeo, caminho local ou diagnóstico bruto é exposto. O envio corrigido ganha novo identificador e preserva o registro anterior.

### CA-13 · Recuperar trabalho interrompido

**RF-010, RF-011, RF-012, RF-013, RN-006, RNF-001.** Interromper um processamento após extrair parte das imagens e, em outra rodada, após montar o ZIP antes de confirmar o sucesso. Deixar o segundo vídeo concluir. Restaurar o processamento do primeiro. Esperar um único resultado íntegro por ID, sem nova transferência, duplicação ou aviso prematuro.

Com o serviço disponível, simular 59 segundos sem avanço e, depois, completar 60. A primeira tentativa só é substituída ao completar o prazo. Manter a segunda em curso e entregar um sucesso tardio da primeira. Em rodada independente, entregar uma falha tardia. Nenhum deles altera o estado, libera um ZIP ou gera aviso. Confirmar que a segunda tentativa decide o resultado. Repetir com leitura avançando e amostragem esparsa, sem novos PNGs nesse período. O trabalho ativo continua.

Em outra rodada, provocar uma falha transitória que persista nas três tentativas e reiniciar o serviço entre a segunda e a terceira. Somente o pedido afetado termina em “Falhou”, sem download e com um único aviso lógico. O outro resultado continua íntegro. Simular uma falha tardia do pedido concluído e um sucesso tardio do pedido falho. Nenhum desfecho, arquivo ou aviso deve mudar. Em outro ensaio, interromper o processamento após o aceite e antes de qualquer trabalho no pedido, inclusive leitura e validação. Ao restaurar o serviço, conferir que a espera preservou as três tentativas.

### CA-14 · Recuperar o canal de aviso

**RF-011, RN-007, RNF-001.** Interromper o serviço após registrar a falha definitiva e antes do primeiro envio do aviso. Retomar com o canal de e-mail indisponível. A consulta continua mostrando “Falhou”. O titular vê o aviso pendente. Restaurar o canal antes do fim da retenção e confirmar o envio do mesmo aviso, sem reprocessar o vídeo ou criar outro pedido. Em outro ensaio, restaurar o canal só depois do vencimento do histórico. Não enviar o aviso expirado. Conferir ausência de aviso de erro para sucesso, tentativa recuperada e recusa anterior ao aceite.

### CA-15 · Expirar o download sem mudar o desfecho

**RF-007, RF-008, RF-014, RN-008.** Usar relógio controlado. Antes de completar 24 horas da conclusão, interromper um download, retomá-lo por novo download e comparar o resultado. Simular indisponibilidade temporária e verificar que o pedido continua concluído e o total de ZIPs vigentes não diminui. No instante de 24 horas, bloquear novos downloads, inclusive por link antigo. O histórico mostra “Concluído” e “Expirado”. A lista retira o link e desconta um ZIP do total do titular. Verificar remoção do ZIP em até uma hora após o vencimento.

### CA-16 · Conferir descarte e preservação

**RF-004, RF-014, RN-003, RN-008.** Verificar remoção dos originais e temporários em até uma hora depois de sucesso, falha definitiva, recusa ou abandono da transferência. Confirmar que o vídeo ainda necessário para retomada sobrevive à limpeza. Sete dias após cada desfecho, verificar que o histórico, o vínculo de repetição e os avisos ainda pendentes daquele pedido saíram de uso. Uma solicitação mais recente segue disponível.

Repetir o envio de CA-11 durante o trabalho e após a remoção do original. Incluir uma repetição conflitante. Em até uma hora após cada tentativa, conferir a limpeza das cópias excedentes, sem renovar os prazos do pedido nem eliminar o original ainda necessário.

Manter uma transferência lenta ativa, entregando novos bytes a cada quatro minutos. A limpeza não pode interrompê-la. Em outra transferência incompleta, simular cinco minutos contínuos sem novos bytes. Contar o prazo de limpeza a partir do quinto minuto. Repetir com encerramento explícito pelo cliente e contar a partir da desconexão.

### CA-17 · Demonstrar capacidade de escala

**RNF-002.** Comparar duas capacidades de processamento em um ambiente identificado. Usar o mesmo conjunto de clipes, taxas e ordem, com trabalho suficiente para manter ambas ocupadas. Preparar o lote antes de iniciar a medição, para que a velocidade do envio não determine o resultado. Rodar três vezes em cada capacidade, sem aproveitar resultados anteriores.

Medir do início da primeira extração à disponibilidade do último ZIP íntegro. Registrar recursos, tempo, número de resultados e ZIPs íntegros por minuto em cada rodada. Comparar as medianas. A maior capacidade deve aumentar a vazão mantendo as garantias de CA-08 a CA-10. Se o ganho não aparecer, registrar o limite observado, sem alegar ganho medido. Este é um ensaio interno. O PDF exige uma arquitetura que permita escala e não especifica um ganho numérico.

### CA-18 · Configurar a taxa de extração por vídeo

**RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RN-003, RN-004.** Preparar um clipe de 10 s a 30 quadros por segundo com cada quadro numerado a partir de zero. Selecionar `1/3` e conferir que a tela indica uma imagem a cada três segundos. Fazer um segundo envio do mesmo clipe sem preencher a taxa. Consultar os dois pedidos após fechar e reabrir a página.

- O primeiro pedido mantém `1/3`. Os quatro PNGs correspondem aos quadros 0, 90, 180 e 270. Interromper e retomar o processamento deve produzir a mesma sequência, sem reiniciar a contagem dentro de cada trecho.
- O segundo pedido usa `1` e contém dez imagens. Em ambos, conferir a taxa no histórico, a contagem e a numeração contínua dos arquivos no ZIP.
- No clipe variável de 2 s de CA-05, alternar de 1/s para 2/s e depois para `1/2`. Com a previsão ilustrativa de 1,5 MB por PNG, mostrar respectivamente 1,5 MB, 3 MB e 1,5 MB. O último caso usa o início e não exibe aviso.
- Repetir com as durações e taxas da tabela de RN-004. Conferir todos os instantes, inclusive quando a duração coincide com o próximo instante de captura ou é menor que o intervalo.
- Com os mesmos bytes e a mesma referência do primeiro pedido, `2/6` recupera aquele pedido. A taxa `1/2` gera conflito e deixa o primeiro intacto. Para mudar a taxa, iniciar outro envio.
- Em um clipe de 3 s a 30 quadros por segundo, com taxa `7/3`, exigir os quadros 0, 12, 25, 38, 51, 64 e 77. Essa fração testa instantes que não coincidem com a troca de quadro.
- Tentar `0`, `-1`, `0/3`, `1/0`, `1/-3`, `1/`, `abc`, `1000000000`, `1/1000000000` e `1000000000/1000000000`. Pedir correção antes do aceite, sem criar pedido nem substituir o valor inválido pelo padrão. Já `999999999/999999999` equivale a `1` e passa no limite de nove algarismos por termo.

### CA-19 · Respeitar o limite proposto de imagens

**RF-002, RF-003, RF-005, RF-006, RF-010, RF-011, RN-002, RN-004.** Conferir se os limites aparecem antes da transferência. Usar vídeos legíveis com 30 quadros por segundo. Cada linha representa um novo envio.

| Duração | Taxa | Resultado esperado |
|---|---|---|
| 120 s | `1/3` | 40 imagens. |
| 120 s | `2` | 240 imagens, inclusive a última em 119,5 s. |
| 120 s | `241/120` | 241 imagens previstas. Falha por excesso após o aceite. |
| 60 s | `4` | 240 imagens, inclusive a última em 59,75 s. |
| 60,1 s | `4` | 241 imagens previstas. Falha por excesso após o aceite. |

Para cada excesso, conferir identificação do pedido, orientação para reduzir taxa ou duração, aviso de erro e ausência de download. Não aceitar um resultado truncado como sucesso. Para validar a viabilidade do teto, medir tempo e volume gerados por dois pedidos simultâneos com 240 imagens de 1.920 × 1.080. Incluir conteúdo visual variado.

### CA-20 · Recuperar um envio após mudança de sessão

**RF-001, RF-004, RF-007, RF-009, RN-003.** Na conta A, interromper a comunicação após transferir o vídeo. Simular uma rodada em que o aceite ocorreu e outra em que a operação ficou incompleta. A tela com resposta incerta deve oferecer a consulta pela referência e a repetição segura. Selecionar **novo envio**, conferir o alerta de que o pedido anterior pode ter sido aceito e desistir antes de confirmar. O envio deliberado com outra referência é verificado em CA-11.

Iniciar uma consulta da referência em A e atrasar a resposta. Sair de A e entrar em B no mesmo navegador. Só então liberar a resposta da consulta de A. Não exibir a B referência, nome, aviso, link ou item de histórico de A. Voltar à conta A. Na primeira rodada, a consulta recupera o ID sem novo envio. Na segunda, repetir a operação com o mesmo arquivo, a mesma taxa e a mesma referência. Em cada rodada, verificar um único pedido de A por referência original. Uma recusa expressa de CA-03 não deve aparecer como confirmação incerta.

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
