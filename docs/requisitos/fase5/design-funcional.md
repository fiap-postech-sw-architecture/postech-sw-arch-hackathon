# FIAPX Frames · Design da extração de imagens

> [Início](../../../README.md) · [Requisitos](../README.md) · [Protótipo interativo](../../prototipos/fiap-x.html) · [Cenários de aceite](cenarios-de-aceite.md)

31/12/2026 · Desenho funcional para validação. A pessoa escolhe uma parte do vídeo ou o vídeo inteiro, ajusta a frequência e vê quanto pode ocupar o ZIP antes de enviar. Se precisar de mais espaço, pode comparar os planos e voltar sem perder a escolha.

A [especificação consolidada](especificacao-funcional.md) incorpora a [tabela de mudanças](#mudanças-na-v03) e as [decisões P-01 a P-06](refinamento.md) aprovadas. Os limites e os planos são decisões de produto para o Hackathon. O [enunciado da FIAP](desafio-tech-fase-5.md) exige processamento simultâneo, preservação dos pedidos, acesso por conta, histórico e aviso de erro. Os dez minutos se aplicam à apresentação da equipe.

## Teste local da interface

Abra [fiap-x.html](../../prototipos/fiap-x.html) no navegador a partir da cópia local. O GitHub exibe o código. A tela começa na conta de demonstração do plano Essencial. “Baixar vídeo” abre 21 exemplos fictícios pesquisáveis. Na aplicação, o seletor dará acesso ao arquivo da pessoa. A frequência de captura é editável. O FPS vem do vídeo.

O pedido avança sozinho em cerca de 14 s quando há vaga. Fechar a janela de status não interrompe o trabalho. Os pedidos permanecem ao recarregar a mesma aba se o navegador permitir armazenamento de sessão. Não há autenticação real, envio de arquivo, processamento de vídeo, e-mail ou cobrança. “Baixar ZIP” cria localmente um ZIP de miniaturas ilustrativas com o número do quadro de origem em cada PNG. A previsão usa 1,5 MB por imagem para representar o vídeo em resolução normal. O arquivo de demonstração tem outro tamanho.

| Experimente | Resultado visível |
|---|---|
| Abra “Voo sobre a serra.mp4” com o vídeo inteiro e `1/3`. | 2.400 PNGs e cerca de 3,6 GB. “Plano atual · Essencial” abre a comparação. O convite para ampliar limites fica oculto. |
| Selecione “1 por segundo”. | 7.200 PNGs e cerca de 10,8 GB. “Extrair imagens” fica desabilitado. Surgem “Precisa de limites maiores?” e a sugestão de usar `1/3`. Nenhum pedido é criado. |
| Compare Pro e Max, clique nos dois planos e volte. Aceite a sugestão. | “Em breve” identifica cada plano. Ao voltar, a escolha foi mantida. Após reduzir a frequência, o convite desaparece e o botão de extração volta a funcionar. |
| Selecione “Trecho de 15 s” e “Máx. 60/s”. Depois abra “Baixar vídeo” e selecione “Barcos na enseada.mov”. | O primeiro trecho gera 900 imagens. A segunda fonte dura 15 s e tem 15 FPS. “Todos os quadros” passa a 225 PNGs. Digitar `16` impede o envio. |
| Escolha “Pinheiros no outono.mp4”, use 1 imagem/s e clique em “Extrair imagens”. Feche o status e volte por “Meus pedidos”. | “Ver status” acompanha envio, confirmação, fila, extração e preparação do ZIP. Ao concluir, “Baixar ZIP” entrega três PNGs com marcas 0, 30 e 60. |
| Abra [Celular na praça.mp4](../../prototipos/fiap-x.html#variavel) a 1 imagem/s. Repita a 2 imagens/s. | A prévia e o status mostram 1 PNG e uma captura pulada, depois 2 PNGs e duas puladas. O primeiro ZIP traz o quadro 0. O segundo traz os quadros 0 e 2. No centro, o aviso some. |
| Inicie três pedidos em sequência. Escolha “Metrô de madrugada.mp4” em um deles. | O envio desse vídeo se reconecta sozinho. Com duas extrações simultâneas, o terceiro pedido espera na fila. O progresso de cada pedido continua ao consultar outro. |
| Filtre as falhas e abra o pedido FX-0102. Clique em “Ajustar extração”. | O formulário recupera o vídeo, o trecho e a taxa do pedido original. Reduzir a taxa e reenviar cria outro ID. A falha original continua no histórico. |
| Abra os pedidos FX-0103 e FX-0101. | O primeiro oferece o ZIP por 24 h após a conclusão. O segundo mostra “Concluído · Expirado” sem download. |

A referência visual é a [PosTech da FIAP](https://postech.fiap.com.br/), consultada em 30/12/2026. A interface usa o magenta `#ED145B`, fundos escuros e cinzas azulados. Prioriza Gotham HTF e Roboto quando disponíveis no dispositivo e funciona sem carregar fontes externas. O botão de tema alterna entre claro e escuro.

## Entregas testáveis

O [roadmap](../../planejamento/fase5/roadmap.md) define a ordem das fases. Os números E0 a E5 identificam grupos técnicos. F1 traz de E4 a recuperação, o pico e o aviso e de E5 a proteção dos dados desde o primeiro pedido. F2 completa os controles, a retomada e a capacidade. A entrega 0 permite revisar o fluxo agora. Nas seguintes, cada demonstração usa a aplicação e dados sintéticos verificáveis. A equipe mantém os testes anteriores a cada entrega e registra revisão, entrada, resultado observado e evidência. Os [clipes A e B](cenarios-de-aceite.md#dados-de-referência) identificam a origem de cada imagem.

| Entrega | O que a pessoa já consegue fazer | Como demonstrar e decidir se passou |
|---|---|---|
| **0 · Protótipo local** | Escolher exemplos, ajustar a extração, comparar planos, acompanhar pedidos e baixar miniaturas. | Repetir a tabela acima, inclusive com teclado e tela estreita. A navegação entre planos não dispara transferência. |
| **1 · Primeiro ZIP real** | Entrar, enviar um MP4 curto na taxa de 1 imagem/s e baixar o ZIP pelo histórico. | Numere os quadros do clipe A de 3 s a 30 FPS conforme o [CA-05](cenarios-de-aceite.md#ca-05--amostrar-pelo-tempo-de-reprodução). Confira o ID e as marcas dos quadros 0, 30 e 60 nos três PNGs. Reabrir a página recupera o pedido. A conta B não consegue listar nem baixar o resultado. Um arquivo inválido falha sem link. CA-01, CA-02, CA-06 a CA-08. |
| **2 · Trecho, frequência e previsão** | Ver os dados do próprio vídeo e ajustar a captura antes de confirmar. | Em um vídeo numerado, escolher de 5 s até 15 s a `1/3`. Tela, histórico e ZIP indicam quatro imagens nos instantes 5, 8, 11 e 14 s. Conferir 900 quadros distintos em 15 s a 60 FPS. Validar os casos de taxa e repetição abaixo. CA-05, CA-11 e CA-18. |
| **3 · Planos na aplicação** | Comparar pelo plano no cabeçalho ou pelo convite no resumo quando a estimativa exceder o limite. Voltar ao rascunho real. | Executar CA-21 com os dois planos, inclusive com a estimativa em excesso. Nenhuma nova transferência, contratação ou mudança de limite. |
| **4 · Envio e processamento recuperáveis** | Retomar transferência, acompanhar pedidos simultâneos e receber aviso de falha definitiva. | Interromper o envio na metade e depois derrubar o processamento de um pedido já aceito. Conferir um ID e um único desfecho por referência. Testar a fila, o isolamento entre contas e os 20 envios de CA-10. CA-09 a CA-14, CA-16 e CA-20. |
| **5 · Vídeos longos e limites reais** | Processar até 2 h nas condições do Essencial e baixar o resultado completo dentro da validade. | Rodar dois vídeos distintos de 2 h em paralelo a `1/3`, com saída que caiba no limite. Conferir 2.400 imagens por ZIP, marcas, tempos e pico de espaço. Testar os limites exatos, o excesso, os sete formatos, a expiração e a escala. CA-03, CA-04, CA-15, CA-17 e CA-19 atualizado. |

Antes de anunciar suporte a 2 h, registrar os resultados da entrega 5. Antes da apresentação, conferir [arquitetura, scripts, testes, CI/CD e vídeo](cenarios-de-aceite.md#entrega). O protótipo não comprova capacidade de processamento.

## Como escolher as imagens

1. Selecionar o arquivo. Mostrar tamanho, duração, dimensões e FPS quando conhecidos. A seleção inicial cobre o vídeo inteiro. O padrão proposto para um novo pedido continua em 1 imagem/s quando compatível. A demonstração abre com `1/3` já escolhido. Se os dados locais forem insuficientes, pedir autorização para analisar o arquivo no servidor, aproveitar a transferência e aguardar a confirmação da seleção antes de criar o pedido.
2. Marcar o trecho. Dois marcadores e campos de tempo editáveis definem o intervalo. Exigir `0 ≤ início < fim ≤ duração`. O início entra, o fim fica de fora. Preservar a duração exata, inclusive em vídeos com menos de 1 s. O protótipo permite ajustar segundos inteiros. Recortar a extração mantém o envio do arquivo original inteiro.
3. Ajustar a frequência. A primeira posição seleciona uma única imagem no meio do trecho. As demais oferecem taxas periódicas e o campo aceita inteiros ou frações positivas. Para taxa constante, o máximo é o FPS exato da fonte. Um vídeo de 15 FPS aceita 15 e recusa 16 tanto na tela quanto no servidor. Testar também 12, 24, 30, 60 e `30000/1001` FPS, sem arredondar este último para 30. Se o próprio padrão exceder a fonte, pedir uma escolha compatível.
4. Conferir a previsão. Atualizar quantidade, tamanho estimado e aviso a cada mudança. Explicar a base do cálculo. Na aplicação, usar amostras do próprio vídeo quando disponíveis e indicar quando faltarem dados para estimar. No protótipo, desabilitar “Extrair imagens” enquanto o trecho ou a frequência forem inválidos ou a previsão superar os 4 GB do Essencial. Explicar o motivo e oferecer ajuste sem mudar a seleção automaticamente. Reativar o botão assim que todas as condições forem atendidas, inclusive no limite exato.
5. Confirmar. Revalidar o arquivo e a escolha no servidor. Se a análise mudar o que a tela permitia, explicar a divergência e pedir correção antes do aceite. Gravar intervalo, modo e taxa efetiva no histórico. Na mesma conta e referência, comparar também os bytes do original. Frações equivalentes, como `2/6` e `1/3`, recuperam o mesmo pedido. Mudar o intervalo ou alternar entre centro e taxa periódica gera conflito, mesmo se a contagem for igual.

Para taxa `p/q` e duração do trecho `D`, capturar em `início + k × q/p` para inteiros `k ≥ 0` enquanto o instante for menor que o fim. Calcular `⌈D × p/q⌉` instantes com a fração exata. Escolher o quadro em exibição no instante. Em um vídeo de 2 s, “1 no meio” captura em 1 s e `1/3` captura em 0 s.

**Capturas puladas · [P-01 aprovada](refinamento.md#p-01).** Em um vídeo com FPS variável, a média não revela os quadros disponíveis em cada trecho. Quando dois ou mais instantes apontam ao mesmo quadro de origem, gravar apenas o primeiro. Preservar quadros distintos mesmo que pareçam idênticos. O aviso em “Seu ZIP” e “Ver status” informa o motivo e o número de capturas puladas, sem pedir confirmação. Ocultar o aviso se nenhuma captura foi pulada. Estimar o tamanho com o número de PNGs que serão gravados. No [estudo interativo](../../prototipos/quadros-variaveis.html), compare os dois vídeos a 1 imagem/s. O de taxa constante gera dois arquivos e o de taxa variável gera um.

## Planos e limites

| Plano | Mensalidade | Duração do original | Arquivo original | ZIP único | Disponibilidade |
|---|---:|---:|---:|---:|---|
| Essencial | Gratuito | 2 h | 5 GB | 4 GB | Meta de ensaio do Hackathon |
| Pro | R$ 29,90 | 6 h | 15 GB | 12 GB | Em breve, valores ilustrativos |
| Max | R$ 59,90 | 12 h | 30 GB | 24 GB | Em breve, valores ilustrativos |

**RF-015 · Consultar planos.** Manter o plano atual identificado no cabeçalho e permitir consultar os planos por ali. Mostrar “Precisa de limites maiores?” e “Comparar Pro e Max” no resumo somente quando a estimativa ultrapassar o limite do plano atual. Exibir mensalidade, duração máxima, limites de entrada e saída e disponibilidade de cada plano. Identificar o Essencial como gratuito. Os preços de Pro e Max são exemplos para a demonstração. “Conhecer o Pro” e “Conhecer o Max” levam a “Em breve” com o nome do plano e opções de voltar à seleção ou comparar novamente. Não solicitar contato, cobrar, reservar vaga, alterar a conta ou ampliar a capacidade.

**CA-21 · Voltar sem perder a seleção.** Conferir os três preços da tabela. Testar estimativas abaixo, iguais e acima de 4 GB. O convite só aparece no último caso e desaparece ao reduzir a previsão. Na mesma aba e sessão, testar as duas entradas da comparação e os dois planos com mouse e teclado. Voltar pelo navegador e pelos links internos. Conferir arquivo, trecho, modo, taxa, previsão e aviso. A navegação não cria pedido, não envia arquivo e não modifica trabalhos em andamento. Encerrar ou trocar a conta limpa o rascunho. O botão Voltar não pode revelar dados do titular anterior.

**CA-19 atualizado · Tamanho real.** Usar GB decimais. Validar cada limite isoladamente. Manter Full HD, até 1.920 pixels no lado maior e 1.080 no menor, inclusive vertical. Preservar os [sete formatos da RN-001](especificacao-funcional.md#rn-001--entrada-e-compatibilidade).

| Verificação | Resultado esperado |
|---|---|
| Original com 5.000.000.000 bytes ou 7.200 s | Aceitar no limite. Um byte ou 0,1 s a mais impede o aceite, mesmo para trecho de 15 s. |
| 240, 241 ou 900 imagens válidas | Aceitar as três contagens se o ZIP couber. Retirar o antigo teto por quantidade. |
| Previsão de 3.999 MB e de 4.000,5 MB no protótipo | A 1,5 MB por PNG, permitir 2.666 imagens e bloquear 2.667. Comparar antes do arredondamento. Com trecho ou taxa inválidos, manter o bloqueio até corrigir todos os campos. |
| Estimativa dentro do limite, ZIP com 4.000.000.000 bytes | Publicar o ZIP íntegro, inclusive com o índice final conferido. |
| Estimativa abaixo do limite, ZIP com 4.000.000.001 bytes | Interromper assim que o excesso for certo. Registrar falha, orientar ajuste e avisar o titular. Nenhum download parcial ou segundo volume. |

Para vídeo de cadência variável, recalcular o teto a cada trecho pela quantidade de quadros com tempo positivo de exibição dentro do trecho dividida por sua duração. Se só um quadro ocupar os primeiros 1,2 s, nesse recorte o máximo periódico é `5/6` de imagem/s. Enquanto o teto estiver pendente, preservar a escolha e aguardar. Se a taxa anterior exceder o máximo, manter o valor visível no campo para correção e bloquear a extração. A [consulta do teto](../../api/README.md#quando-faltam-dados-ou-a-escolha-muda) não autoriza trocar para o modo central.

## Da análise até a confirmação

| Condição na aplicação | Comportamento visível |
|---|---|
| Falta informação da fonte | Oferecer “Analisar vídeo” com autorização para transferência. Contar 2 h desde o fechamento durável, inclusive fila. Ao vencer sem análise, reconciliar a referência antes de pedir novo envio. |
| Análise exige escolha | Em “Meus pedidos”, exibir “Aguardando configuração” separado dos pedidos, com referência e data de vencimento com fuso. “Continuar” reabre o envio e “Descartar” encerra a espera. Sem protocolo, totais de pedidos ou e-mail. A mesma conta pode voltar antes de 24 h após análise. |
| Seleção válida, previsão incerta | Avisar “Ainda não sabemos se o ZIP caberá em 4 GB. Se ultrapassar, a extração terminará sem arquivo.” Exigir confirmação explícita antes de liberar a extração. Uma alteração da seleção exige nova verificação. Sem convite de upgrade. |
| Previsão conhecida acima do limite | Bloquear na tela e no servidor, oferecer ajuste e comparação de planos. A confirmação de risco não libera o excesso. |
| Falha ou ZIP vencido | “Ajustar extração” ou “Nova extração” recupera os parâmetros. Solicitar nova escolha do arquivo e revalidar tudo. Manter o pedido anterior. A recuperação do próprio vídeo FX-0102 é exclusiva do catálogo de demonstração. |

Contar após omissões e numerar cada PNG com largura uniforme de pelo menos quatro algarismos. Usar ZIP64 quando necessário. Os [casos de uso](../../planejamento/fase5/casos-de-uso.md) distinguem essa entrega obrigatória das opções de reuso e guarda.

## Envio, fila e resultado

“Extrair imagens” abre o status do novo envio e o adiciona a “Meus pedidos”. Exibir os três últimos na tela inicial. Manter no histórico filtros de andamento, conclusão e falha. “Ver status” mostra a etapa, o vídeo, o trecho, a taxa e a contagem do pedido selecionado. A tela avança conforme os eventos do serviço e preserva os demais pedidos. Na demonstração local, o relógio do navegador substitui esses eventos.

- Enviando. O percentual mede os bytes confirmados. Após queda de conexão ou fechamento da página, permitir retomar o mesmo arquivo na mesma conta e referência. Testar retomada aos 4 min 59 s. Cinco minutos sem novos bytes encerram a janela. A desistência explícita do envio a encerra imediatamente. Em ambos os casos, permitir reinício seguro e limpar resíduos em até uma hora após o abandono, conforme RN-008. Aos 100% do envio, aguardar confirmação. Se a resposta se perder, consultar a referência antes de repetir.
- Recebido. Mostrar o identificador somente após o aceite. Ensaiar até dois trabalhos em processamento por conta. Com dois ativos, o terceiro fica na fila, sem consumir tentativa. Testar duas contas e respostas fora de ordem.
- Processando. Indicar a etapa real e o percentual quando mensurável. Simular interrupção, retomar no mesmo pedido e ignorar o retorno da tentativa substituída. Ensaiar três tentativas totais e 60 s sem avanço efetivo, conforme RN-006. Espera por capacidade e indisponibilidade do serviço não contam como travamento.
- Concluído. Só mostrar 100% do processamento após conferir e publicar o ZIP. Exibir contagem real, tamanho, link por 24 h e histórico do titular por sete dias após o desfecho.
- Falhou. Mostrar motivo e como corrigir. Após o aceite, cada falha definitiva gera um aviso lógico por e-mail. Recusas, interrupções recuperadas e visitas aos planos não geram aviso.

## Mudanças na v0.3

| Regras e cenários anteriores | Critério que passa a valer neste design |
|---|---|
| RF-002, RF-003, RF-005, RF-007, RN-003, RN-004, CA-05, CA-11, CA-18 e CA-20 | Trecho, centro e frequência fazem parte da seleção e da repetição. Revalidar os dados da fonte. Aplicar P-01 ao calcular a quantidade de PNGs e informar omissões. |
| RF-006, RN-002, RN-004, RN-005, CA-03, CA-04 e CA-19 | Substituir 100 MiB, 120 s e 240 PNGs pelos limites do Essencial. Recusar antes do aceite os excessos de entrada detectados na análise. Falhas definitivas descobertas após o aceite continuam sob RF-010 e RF-011. |
| RF-004, RF-007, RF-012, RF-013, RN-006, RN-008, CA-03, CA-09, CA-10, CA-13 e CA-16 | Incluir retomada, fila e progresso. Uma desconexão deixa de causar abandono imediato. |
| RF-015 e CA-21 | Acrescentar comparação de planos e retorno ao rascunho. |
