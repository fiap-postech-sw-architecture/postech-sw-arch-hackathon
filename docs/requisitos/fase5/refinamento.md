# Refinamento funcional para o planejamento

[Índice da fase](../../planejamento/fase5/README.md) · [Design vigente](design-funcional.md) · [Casos de uso](../../planejamento/fase5/casos-de-uso.md) · [Mídia](../../planejamento/fase5/midia.md)

Esta é uma proposta de adendo à especificação, para decidir antes de alterar o comportamento aprovado. A [interface principal](../../prototipos/fiap-x.html) continua reproduzindo o design da entrega 0. O [estudo interativo de FPS variável](../../prototipos/quadros-variaveis.html) permite comparar as opções de P-01 sem interferir na demonstração.

## Ordem de leitura

O enunciado fixa o mínimo da FIAP. O design prevalece nas linhas da [tabela de mudanças](design-funcional.md#mudanças-na-v03). Os demais cenários e regras da v0.3 continuam como base de validação. As propostas P-01 a P-06 abaixo ainda dependem de aceite da equipe. Uma entrevista simulada indica uma hipótese, sem alterar a prioridade do enunciado.

| O que vale para planejar | Onde a v0.3 precisa ser lida com o design |
|---|---|
| Original inteiro até 5 GB decimais, 2 h e Full HD inclusive vertical. Um ZIP de até 4 GB decimais. Sete extensões. | RN-001/002, CA-03/04/19. Retirar os tetos de 100 MiB, 120 s e 240 imagens. O ensaio de capacidade continua pendente. |
| Trecho com fim exclusivo, modo central distinto de taxa periódica e frequência racional até o FPS real em fonte constante. | RN-003/004, CA-05/11/18/20. Uma seleção diferente conflita na mesma referência. |
| O botão exige campos válidos e previsão dentro do plano quando conhecida. Um erro corrigido não remove outro impedimento. | Usar valores sem arredondar. O limite final inclui cabeçalhos, índices e fechamento do ZIP. |
| Retomada em vez de abandono automático por desconexão, acompanhamento por ID, etapa e medida real. | RN-006/008, CA-03/09/10/13/16. Separar fim dos bytes de aceite e de conclusão. |
| Comparação gratuita com os planos futuros, sem contratação e sem perder a seleção. | RF-015 e CA-21 estão no design. “Em breve” não coleta dados nem muda limites. |

## P-01

**Manter o tempo solicitado com confirmação do reuso em mídia variável.** RF-003/005, RN-004, CA-05/18, UC-03 e UC-07. Contar os quadros de origem que aparecem no trecho e limitar a frequência periódica à razão entre essa quantidade e a duração. Uma taxa inferior ao teto pode pedir o mesmo quadro duas vezes. Antecipar a contagem de reusos e sugerir a maior taxa menor disponível no controle que elimine colisões, ou o centro. Só manter a grade original depois de ação explícita vinculada a original, análise e seleção. Uma mudança invalida a confirmação.

Prova proposta. Na [comparação de duas linhas do tempo](../../prototipos/quadros-variaveis.html), selecionar 1/s. O vídeo regular mostra A e C. O irregular mostra A e A. Manter confirma a repetição. Alterar para 2/s exige nova decisão, pois o irregular produz A, A, A e C. A opção de 1 a cada 2 s usa A no início. O centro usa C e A respectivamente. Não rotular uma seleção como “Todos os quadros” sem verificar cobertura um a um. Alternativa a discutir se a repetição for inaceitável para os usuários especialistas é bloquear taxas com reuso.

## P-02

**Dar prazo para confirmar o original já analisado.** RF-002/004/014, RN-008, CA-16/21, UC-02 e UC-05. A regra de cinco minutos cobre transferências incompletas. Propor 30 min após análise completa enquanto se aguarda escolha ou correção. Exibir a hora de vencimento. Aos 29 min 59 s aceitar confirmação válida. A partir de 30 min impedir aceite e remover a cópia em até uma hora após o vencimento. Abrir planos não renova o prazo. A confirmação e a coleta disputam a mesma versão. Medir abandono e custo antes de ampliar a janela.

## P-03

**Distinguir estimativa indisponível de excesso conhecido.** RF-002/003/006/015, CA-19/21, UC-03. Sem dados suficientes para validar a fonte, pedir autorização para analisar o original. Com fonte e seleção validadas mas previsão incerta, mostrar “Ainda não sabemos se o ZIP caberá em 4 GB. Se ultrapassar, a extração terminará sem arquivo.” Propor liberação apenas após confirmação explícita. Se a previsão conhecida exceder o teto, manter o bloqueio sem opção de ignorar. Sem previsão não exibir upgrade. Testar desconhecido, igualdade e excesso na mesma escolha. O tamanho real decide publicação.

## P-04

**Ajustar uma falha sem prometer retenção do original.** RF-004/010/014, CA-12/16, UC-10. Recuperar trecho, modo e taxa. Na aplicação pedir que a pessoa selecione novamente o arquivo e validar tudo contra a nova mídia. Emitir outra referência ao iniciar o novo envio e outro protocolo somente no novo aceite. Demonstrar após excluir o original. O exemplo FX-0102 recupera um item de catálogo, conveniência restrita ao protótipo.

## P-05

**Limitar análise sem resposta.** RF-003/004/014, CA-16/20, UC-02 e UC-06. A espera entre o final da transferência e a análise concluída está descoberta. Propor prazo absoluto de 2 h desde a finalização durável do original para obter o parecer, independente da duração do vídeo. Ao completar o prazo sem análise, encerrar a prévia e orientar nova transferência após reconciliação. Sem pedido nem aviso de falha. Rejeitar retorno tardio e coletar em até 1 h. Não aplicar a pedido aceito. Testar instantes imediatamente antes e depois do limite e revisar o valor com dados de fila. A alternativa é conservar o original até decisão explícita do usuário, com custo de retenção indefinida.

## P-06

**Manter ordenação e compatibilidade em arquivos com muitas entradas.** RF-006/008, RN-005, CA-06/19, UC-07 e UC-09. A largura proposta é o maior entre quatro e a quantidade de algarismos da contagem total. Um ZIP com 10.000 imagens começa em `frame_00001.png`. Testar fronteiras de 9.999/10.000 e 65.535/65.536. Exigir ZIP64 quando necessário e abrir nos descompactadores escolhidos para a avaliação. O [ensaio em memória](../../planejamento/fase5/midia.md#prova-local-de-duas-decisões) confirma que a quantidade pode exigir ZIP64 mesmo em arquivos pequenos. Validar com os consumidores que esperam quatro dígitos antes de fixar o contrato.

## Como mudar uma decisão

Reproduzir o caso com dados sintéticos. Registrar usuário afetado, regra atual, observação, hipótese, opção preferida, custo e teste que refutaria a mudança. Produto decide o comportamento e engenharia identifica a fronteira responsável. Alterar no mesmo PR o design ou a regra de origem, o exemplo de aceite, o caso de uso, a API afetada, a interface e a matriz. Marcar uma decisão substituída com a revisão correspondente. O enunciado e a análise do ZIP da FIAP permanecem históricos.

Priorizar P-01 e P-03 em sessão com o protótipo, P-02 e P-05 com quem opera o armazenamento, P-04 e P-06 com usuários do ZIP. Verificar navegação sem mouse, campos alternativos a arrastar, descrição dos erros e anúncio de status sem roubar foco. Usar os [critérios WCAG 2.2](https://www.w3.org/TR/WCAG22/) como referência de teste, sem presumir conformidade.
