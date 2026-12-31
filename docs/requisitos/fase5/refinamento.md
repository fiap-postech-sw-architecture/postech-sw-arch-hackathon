# Refinamento funcional para o planejamento

[Índice da fase](../../planejamento/fase5/README.md) · [Design vigente](design-funcional.md) · [Casos de uso](../../planejamento/fase5/casos-de-uso.md) · [Mídia](../../planejamento/fase5/midia.md)

**P-01 a P-06 aprovadas em 31/12/2026.** O [exemplo de captura](../../prototipos/fiap-x.html#variavel) e o [estudo de FPS variável](../../prototipos/quadros-variaveis.html) ilustram P-01. Aplicar as seis decisões onde couber em [F1 e F2](../../planejamento/fase5/roadmap.md). A aprovação de escopo não comprova a capacidade.

## Ordem de leitura

O enunciado fixa o mínimo da FIAP. A [especificação consolidada](especificacao-funcional.md) e os [cenários de aceite](cenarios-de-aceite.md) incorporam as mudanças da v0.3. Uma entrevista fictícia serve para levantar hipóteses e contraexemplos. O [cenário do piloto](../cenario-e-entrevistas.md) não cria obrigações comerciais.

| O que vale para planejar | Onde a v0.3 precisa ser lida com o design |
|---|---|
| Original inteiro até 5 GB decimais, 2 h e Full HD inclusive vertical. Um ZIP de até 4 GB decimais. Sete extensões. | RN-001/002, CA-03/04/19. Retirar os tetos de 100 MiB, 120 s e 240 imagens. O ensaio de capacidade continua pendente. |
| Trecho com fim exclusivo, modo central distinto de taxa periódica e frequência racional até o FPS real em fonte constante. | RN-003/004, CA-05/11/18/20. Uma seleção diferente conflita na mesma referência. |
| O botão exige campos válidos e previsão dentro do plano quando conhecida. Um erro corrigido não remove outro impedimento. | Usar valores sem arredondar. O limite final inclui cabeçalhos, índices e fechamento do ZIP. |
| Retomada em vez de abandono automático por desconexão, acompanhamento por ID, etapa e medida real. | RN-006/008, CA-03/09/10/13/16. Separar fim dos bytes de aceite e de conclusão. |
| Comparação gratuita com os planos futuros, sem contratação e sem perder a seleção. | RF-015 e CA-21 estão no design. “Em breve” não coleta dados nem muda limites. |

## P-01

**Aprovada em 31/12/2026 · Salvar cada quadro de origem uma única vez.** RF-003/005/007, RN-004, CA-05/18, UC-03, UC-07 e UC-08. A frequência define os instantes que serão examinados. Quando o mesmo quadro continua em exibição, guardar a primeira captura e pular as seguintes desse quadro. Manter os próximos instantes no horário solicitado. Jamais antecipar o quadro seguinte para compensar uma omissão. Quadros diferentes com a mesma aparência são preservados.

Na prévia e no detalhe do pedido, inclusive após a conclusão, mostrar o número de PNGs. Se houver omissões, informar quantas capturas foram puladas e por quê. Esse aviso dispensa confirmação. Recalcular ao mudar arquivo, trecho ou frequência. A estimativa, a numeração e o total do ZIP usam apenas as imagens mantidas. Se faltar informação para identificar o quadro com segurança, solicitar análise antes de fechar a prévia. Uma falha de leitura não é uma repetição.

Para fonte variável, propor como teto a quantidade de quadros com tempo de exibição positivo no trecho dividida pela duração do trecho. Mesmo abaixo desse teto, vários instantes podem selecionar o mesmo quadro. Não rotular o máximo como “Todos os quadros” sem provar a cobertura de cada um.

Na [comparação](../../prototipos/quadros-variaveis.html), os dois vídeos têm 4 quadros em 2 s. Confira o [segundo vídeo no fluxo de extração](../../prototipos/fiap-x.html#variavel).

| Frequência | Instantes no vídeo variável | Quadros encontrados | PNGs no ZIP | Aviso |
|---|---|---|---|---|
| 1 por segundo | 0 e 1 s | A, A | A | 1 captura pulada |
| 2 por segundo | 0, 0,5, 1 e 1,5 s | A, A, A, C | A, C | 2 capturas puladas |
| 1 a cada 2 s | 0 s | A | A | Nenhum |
| Centro | 1 s | A | A | Nenhum |

## P-02

**Dar prazo para confirmar o original já analisado.** RF-002/004/014, RN-008, CA-16/20/21, UC-02, UC-05 e UC-06. O titular dispõe de 24 h desde o término da análise remota para continuar o mesmo envio em “Meus pedidos” ou descartá-lo. Exibir o vencimento com fuso. Aos 23 h 59 min 59 s aceitar a confirmação válida. A partir de 24 h impedir o primeiro aceite. Descartar os bytes em até 1 h após vencer ou desistir. Resolver confirmação e coleta sob a mesma trava, preservando um aceite anterior. Sair limpa o navegador. Nova sessão da mesma conta recupera a pendência sem renovar o prazo.

Uma interrupção durante uma aula ultrapassa facilmente a alternativa de meia hora. A escolha de um dia evita o reenvio nessa volta, ao custo de [mais disco](../../operacao/README.md). Os 5 min sem novos bytes valem para transferências incompletas. O [reuso para outro pedido](../../planejamento/fase5/roadmap.md#f3) é opcional.

## P-03

**Distinguir estimativa indisponível de excesso conhecido.** RF-002/003/006/015, CA-19/21, UC-03. Sem dados suficientes para validar a fonte, pedir autorização para analisar o original. Com fonte e seleção validadas mas previsão incerta, mostrar “Ainda não sabemos se o ZIP caberá em 4 GB. Se ultrapassar, a extração terminará sem arquivo.” Exigir confirmação explícita. Se mudar arquivo, intervalo, modo ou taxa, invalidar o aceite do risco e reavaliar. Se a previsão conhecida exceder o teto, manter o bloqueio sem opção de ignorar. Sem previsão não exibir upgrade. Testar desconhecido, igualdade e excesso na mesma escolha. O tamanho real decide publicação.

## P-04

**Ajustar após falha ou vencimento do ZIP sem prometer retenção do original.** RF-004/010/014, CA-12/15/16, UC-09 e UC-10. Recuperar trecho, modo e taxa. Na aplicação pedir que a pessoa selecione novamente o arquivo e validar tudo contra a nova mídia. Emitir outra referência ao iniciar o novo envio e outro protocolo somente no novo aceite. Demonstrar após excluir o original. O exemplo FX-0102 recupera um item de catálogo, conveniência restrita ao protótipo.

## P-05

**Limitar análise sem resposta.** RF-003/004/014, CA-16/20, UC-02 e UC-06. Contar 2 h desde a finalização durável do original, incluindo fila e inspeção. Aos 1 h 59 min 59 s uma análise válida pode concluir. Ao completar 2 h, reconciliar a referência sob trava. Se ainda estiver analisando, encerrar sem pedido nem aviso e orientar outro envio. Rejeitar resultado tardio, limpar em até 1 h e preservar qualquer pedido já aceito. O limite evita a retenção indefinida. Medir a espera real para avaliar a janela. A duração máxima do vídeo é outra regra.

## P-06

**Manter ordenação e compatibilidade em arquivos com muitas entradas.** RF-006/008, RN-005, CA-06/19, UC-07 e UC-09. Usar o maior valor entre quatro e a quantidade de algarismos da contagem de PNGs após as omissões. Larguras mistas prejudicam a ordenação por nome. Um ZIP com 10.000 imagens começa em `frame_00001.png`. Testar fronteiras de 9.999/10.000 e 65.535/65.536. Exigir ZIP64 quando necessário e abrir nos descompactadores escolhidos para a avaliação. O [ensaio em memória](../../planejamento/fase5/midia.md#prova-local-de-duas-decisões) confirma que a quantidade pode exigir ZIP64 mesmo em arquivos pequenos. Testar com consumidores que esperam quatro dígitos.

## Como mudar uma decisão

Reproduzir o caso com dados sintéticos. Registrar usuário afetado, regra atual, observação, hipótese, opção preferida, custo e teste que refutaria a mudança. Produto decide o comportamento e engenharia identifica a fronteira responsável. Alterar no mesmo PR o design ou a regra de origem, o exemplo de aceite, o caso de uso, a API afetada, a interface e a matriz. Marcar uma decisão substituída com a revisão correspondente. O enunciado e a análise do ZIP da FIAP permanecem históricos.

Conferir o aviso de P-01 e priorizar P-03 em sessão com o protótipo, P-02 e P-05 com quem opera o armazenamento, P-04 e P-06 com usuários do ZIP. Verificar navegação sem mouse, campos alternativos a arrastar, descrição dos erros e anúncio de status sem roubar foco. Usar os [critérios WCAG 2.2](https://www.w3.org/TR/WCAG22/) como referência de teste, sem presumir conformidade.
