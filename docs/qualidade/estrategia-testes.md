# Estratégia de testes e rastreabilidade do FIAPX Frames

[Planejamento](../planejamento/fase5/README.md) · [Casos de uso](../planejamento/fase5/casos-de-uso.md) · [Cenários de aceite](../requisitos/fase5/cenarios-de-aceite.md) · [RFC-005](../arquitetura/rfc/fase5/rfc-005-frames.md)

**Estado do plano.** Os resultados abaixo são critérios para aprovar futuras entregas. O [HTML de demonstração](../prototipos/fiap-x.html) exercita a interação com dados fictícios. Os [ensaios isolados de mídia](../planejamento/fase5/midia.md) verificam decisões específicas. Ambos deixam em aberto as garantias do sistema implantado.

Para aceitar um resultado, é preciso provar de quem é o pedido, qual instante originou cada imagem, o que sobreviveu à falha e durante quanto tempo o download ficou disponível. Um HTTP 200, a contagem de arquivos ou uma foto da tela, isoladamente, podem esconder um ZIP trocado.

## Referências e critérios vigentes

A [estratégia da fase 1](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p1/blob/a98ec2e7cb2785e98c42de381d4400a7ca4faf6a/docs/qualidade/estrategia-testes.md) parte de TDD e pirâmide de testes. O [ADR-041 da fase 4](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p4-platform/blob/entrega-fase-4/docs/arquitetura/adr/fase4/041-estrategia-de-testes-e-qualidade.md) acrescenta contratos de mensagens, isolamento de integrações e BDD por componente e ponta a ponta. A fase 5 acrescenta uma referência independente do conteúdo de cada imagem.

A [especificação consolidada](../requisitos/fase5/especificacao-funcional.md) e seus cenários incorporam as [mudanças do design](../requisitos/fase5/design-funcional.md#mudanças-na-v03). Conferir especialmente as diferenças abaixo em relação à v0.3.

| Cenários | Critério efetivo para a aplicação |
|---|---|
| CA-03 e CA-04 | Substituir 100 MiB e 120 s por 5.000.000.000 bytes e 7.200 s no original inteiro. Testar o valor exato e um byte ou 0,1 s acima. Recusar incompatibilidade detectada antes do aceite. Defeito só descoberto depois segue CA-12. |
| CA-05, CA-11, CA-18 e CA-20 | A seleção inclui intervalo, modo e taxa efetiva quando periódica. Usar a duração exata, conferir centro e trecho e comparar as intenções por conta e referência. |
| CA-03, CA-09, CA-10, CA-13 e CA-16 | Distinguir pausa de desistência expressa. Testar janela de retomada, progresso por etapa, fila e proteção do original. A queda de rede inicia a observação dos bytes pendentes e permite retomar. |
| CA-19 | Substituir os casos de excesso por quantidade pelo [critério de tamanho real](../requisitos/fase5/design-funcional.md#planos-e-limites). 240, 241 e 900 imagens podem passar. O teto é 4.000.000.000 bytes no ZIP completo. |
| CA-21 | Acrescentar RF-015 e o retorno ao rascunho conforme a [comparação de planos](../requisitos/fase5/design-funcional.md#planos-e-limites). |

As [decisões P-01 a P-06](../requisitos/fase5/refinamento.md) são critérios de aceite. Usar a [divisão dos cartões](../planejamento/fase5/plano.md#carteira-de-trabalho) para distinguir as fases do produto dos números de entrega na matriz. F1 inclui recuperação, pico, retenção, aviso e CI/CD em perfil curto. F2 repete essas provas, fecha todas as variantes dos 21 cenários e mede capacidade. As [jornadas do protótipo](../../tests/e2e_ui/jornadas.md) só cobrem a apresentação.

## Onde provar cada comportamento

| Nível | Execução proposta | O que observar |
|---|---|---|
| Unidade | pytest parametrizado por transição válida e inválida. Testes de propriedades para intervalos, modo, frações equivalentes e prazos. Vitest para cálculo e controles no frontend | Invariante, limite e ausência de efeitos ao recusar. Comparar o cálculo da interface e o do servidor com os mesmos vetores independentes |
| Integração | pytest e Testcontainers com PostgreSQL, RabbitMQ e armazenamento compatível com S3. Mailpit para capturar avisos. Exercitar o adaptador de mídia da imagem candidata com arquivos reais sintéticos | Commit real, duplicidade, publicação, isolamento, limpeza de versões e reinício. Banco, filas, objetos e caixa de teste isolados por execução |
| Contrato | Testes do consumidor contra OpenAPI e [contratos de mensagens](../api/mensageria.md) com schemas versionados. Conferir as respostas do provedor e os eventos reais contra os mesmos exemplos e restrições | Ausência de campo obrigatório, tipo ou versão incompatível, ordem indevida, duplicatas e campos sensíveis. Manter exemplos aceitos e recusados para cada contrato |
| Componente | pytest-bdd em português com dependências externas controladas. Relógio e barreiras injetáveis | Processos inteiros de cada serviço, inclusive falhas antes e depois do commit. Testar a reação do consumidor a um mesmo evento entregue duas vezes |
| Ponta a ponta | Playwright pela borda com Keycloak, duas contas, aplicação publicada em kind e dependências reais de teste | Login, envio, status, ZIP, correção, retorno, saída e isolamento. Capturar pedidos, tempos e conteúdo junto da tela |
| Carga e interrupção | k6 para a agenda dos envios e um verificador independente para conciliar histórico, ZIPs e avisos. Controlar interrupções pelo ambiente de teste | CA-09, CA-10, CA-13 e CA-17. Registrar a carga que de fato chegou, o instante da falha e o de recuperação |

Começar cada mudança pelo menor exemplo que falha pela razão prevista. Implementar e refatorar mantendo os testes anteriores. Guardar o Gherkin para histórias que produto e engenharia precisam discutir. Variações combinatórias de taxas, tentativas e prazos ficam em tabelas de unidade e integração. O isolamento por transação do processo do teste não alcança o consumidor em outro processo. Usar dados exclusivos e remover os recursos de cada execução.

## Matriz por cenário

A coluna de entrega indica onde começar ou completar o ensaio conforme as [entregas testáveis](../requisitos/fase5/design-funcional.md#entregas-testáveis). A entrega 0 cobre somente uma prévia de interface. Repetir na aplicação e manter os casos anteriores nas entregas seguintes. Cada linha especifica o que guardar junto da revisão testada.

| Caso | Requisitos e regras | Casos de uso | Entrega | Ensaio e evidência de aprovação |
|---|---|---|---|---|
| CA-01 | RF-001, RF-007, RF-009 | UC-01, UC-08 | 1 | Entrar com senha inválida e válida, consultar a conta vazia e sair. Guardar respostas sem credenciais e prova de que a sessão encerrada perde acesso |
| CA-02 | RF-002, RF-004, RF-005, RF-006, RF-007, RF-008, RN-005 | UC-05, UC-07, UC-08, UC-09 | 0, 1 | Enviar A e baixar pela confirmação e pelo histórico. Guardar um ID, dois downloads do mesmo ZIP e as marcas dos três PNGs |
| CA-03 | RF-002, RF-003, RN-002, RN-008 | UC-02, UC-05, UC-06 | 1, 4, 5 | Ausente, vazio, dois arquivos, extensão indevida, excesso ou interrupção. Distinguir recusa e pausa nos registros, sem aceite indevido, ZIP ou aviso |
| CA-04 | RF-003, RF-005, RF-006, RF-010, RN-001, RN-002 | UC-02, UC-07, UC-10 | 1, 5 | Relatório por contêiner e codec com sete pares, caixa alta, áudio mais longo, capa, faixas, orientação, proporção e excedentes por eixo |
| CA-05 | RF-005, RF-006, RN-004 | UC-03, UC-07 | 1, 2 | Comparar instantes, ordinais de origem e sequência de PNGs com o manifesto. Cobrir trecho fracionário, FPS constante e variável, omissões e cena parada |
| CA-06 | RF-006, RF-008, RF-010, RN-005 | UC-07, UC-09, UC-10 | 1, 4 | Simular falta, repetição e troca de entradas, PNG inválido, falha de fechamento e ZIP truncado. Nenhum resultado parcial visível |
| CA-07 | RF-007, RNF-001 | UC-08 | 1, 4 | Comparar lista antes e depois de reinício com quatro estados, total vigente e consulta indisponível. Erro de leitura não produz lista vazia |
| CA-08 | RF-001, RF-007, RF-008, RF-009 | UC-01, UC-08, UC-09 | 1, 4 | Matriz conta A, conta B e sem sessão para lista, detalhe, referência, totais e download. Resposta alheia indistinguível da inexistente |
| CA-09 | RF-002, RF-005, RF-007, RF-008, RF-009, RF-010, RF-012, RNF-002 | UC-07, UC-08, UC-09 | 4 | Sobreposição de extrações com marcas distintas por clipe e conta. Inverter conclusões, provocar uma falha e preservar o outro resultado |
| CA-10 | RF-004, RF-013, RNF-001 | UC-05, UC-06, UC-07 | 4 | Conciliar as 20 intenções, os aceites e os desfechos de cada rodada dentro do prazo. Anexar a [tabela do pico](#pico-e-reconciliação) |
| CA-11 | RF-004, RF-009, RF-013, RN-003 | UC-05, UC-06 | 2, 4 | Disputar o primeiro aceite, perder a resposta e repetir a operação. Mais de um ID por intenção ou resultado misto reprova |
| CA-12 | RF-003, RF-007, RF-010, RF-011, RN-007 | UC-08, UC-10 | 4 | Entrada com falha tardia, tela aberta e fechada. Conferir motivo seguro, orientação, único aviso lógico e novo ID após correção |
| CA-13 | RF-010, RF-011, RF-012, RF-013, RN-006, RNF-001 | UC-07, UC-10 | 4 | Linha do tempo por execução e tentativa. Só a vigente pode publicar ou concluir. Conferir [interrupções](#interrupções-e-respostas-tardias) |
| CA-14 | RF-011, RN-007, RNF-001 | UC-10, UC-11 | 4 | Interromper o canal antes da entrega e reativá-lo antes e depois do vencimento em rodadas distintas. Relacionar evento, aviso e aceite pelo canal |
| CA-15 | RF-007, RF-008, RF-014, RN-008 | UC-08, UC-09, UC-11 | 5 | Downloads repetidos e indisponibilidade antes de 24 h. No vencimento, negar novo acesso, reduzir o total e preservar “Concluído” |
| CA-16 | RF-004, RF-014, RN-003, RN-008 | UC-02, UC-06, UC-11 | 4, 5 | Comparar inventário de cópias, versões, partes pendentes e histórico em cada marco. Encontrar o original em uso e comprovar a remoção dos vencidos |
| CA-17 | RNF-002 | UC-07 | 5 | Medir ZIPs íntegros por minuto nas mesmas condições com duas capacidades. Publicar as seis medições e as duas medianas |
| CA-18 | RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RN-003, RN-004 | UC-03, UC-05, UC-07, UC-08 | 0, 2 | Validar previsão, omissões, entrada, histórico e PNGs em inteiros, frações, vazio, termos longos, modo central e mudança de fonte |
| CA-19 | RF-002, RF-003, RF-005, RF-006, RF-010, RF-011, RN-002, RN-004, RN-005 | UC-02, UC-03, UC-05, UC-07, UC-10 | 0, 2, 5 | Aplicar a versão atualizada. Comparar bytes previstos e reais sem arredondamento, testar último byte do índice e dois originais de 2 h |
| CA-20 | RF-001, RF-004, RF-007, RF-009, RN-003 | UC-01, UC-06, UC-08, UC-11 | 4 | Atrasar resposta de A até B entrar. Retornar a A nas variantes com e sem aceite. Conferir uma intenção por referência e ausência de dados cruzados |
| CA-21 | RF-015 | UC-04 | 0, 3 | Verificar preços do Essencial, Pro e Max, dois caminhos de entrada, dois “Em breve” e retorno com seleção intacta. Guardar o registro de rede sem envio adicional ou contratação |

### Evidências transversais

| Condição | Aplicação | Como conferir na revisão demonstrada |
|---|---|---|
| RNF-001 · Persistência | Entregas 1, 4 e 5 | Reiniciar componentes entre etapas e confrontar histórico, originais necessários, vínculos de repetição e resultados vigentes. CA-07, CA-10, CA-13, CA-14 e CA-16 |
| RNF-002 · Escala | Entregas 4 e 5 | Cruzar CA-09 com CA-17. Preservar isolamento e aceites ao ampliar capacidade. Anexar recursos, gargalo observado e resultados brutos |
| RNF-003 · GitHub | Entregas 0 a 5 | Abrir o repositório público na revisão exata e conferir a ligação entre requisito, mudança revisada, commit e imagem implantada quando aplicável |
| RNF-004 · Qualidade | Entregas 1 a 5 | Publicar testes repetíveis, cobertura e resultados por componente. Registrar falhas, casos adiados e justificativa. O roteiro do HTML é evidência restrita à entrega 0 |
| RNF-005 · CI/CD | Entregas 1 a 5 | Mostrar uma falha controlada que bloqueia a entrega e uma revisão aprovada implantada em ambiente limpo, com migração e jornada de ponta a ponta |

A [conferência acadêmica](../requisitos/fase5/cenarios-de-aceite.md#entrega) precisa também demonstrar documentação de arquitetura, execução dos scripts de banco ou recursos e apresentação em até 10 min. Identificar o instante do vídeo de demonstração ou a evidência escrita que permite reproduzir cada critério.

## Ensaios de maior risco

### Conteúdo e limites

Gerar os clipes com um manifesto de referência independente do código de produção, contendo origem, sequência, tempos racionais de início e fim, orientação e marcas de quadro legíveis. Reabrir cada arquivo de entrada antes do ensaio para conferir se a codificação preservou essas marcas. Um verificador separado percorre o ZIP, decodifica as imagens e compara a sequência com o manifesto. Confrontar marcas e cores com tolerância calibrada para o clipe de teste. O resumo dos bytes serve para comparar downloads do mesmo objeto. Dois encoders podem representar a mesma imagem com bytes diferentes.

| Vetor | Resultado a verificar |
|---|---|
| A e B, `amostra.mp4`, 3 s, 30 FPS, 1 imagem/s | Quadros 0, 30 e 60. Marcas de A e B em ordem, cores predominantes invertidas e só três PNGs na raiz de cada arquivo |
| 3 s a 30 FPS, taxa `7/3` | Índices 0, 12, 25, 38, 51, 64 e 77. Exigir esse mesmo conjunto se houver recuperação |
| 1 s a 60 FPS, taxa `400000001/10000000` | O terceiro PNG é o quadro 2. A aproximação por arredondamento anteciparia o quadro 3 |
| Intervalo de 5 s até 15 s a `1/3` | Quatro imagens em 5, 8, 11 e 14 s. No modo central, apenas uma em 10 s |
| Vídeo de 3 s com quadros A, B, C e D a partir de 0 s, 0,80 s, 1,04 s e 2,04 s | A 1 imagem/s, esperar A, B e C, sem omissão |
| P-01, vídeos de 2 s com quatro quadros e mesma média de 2 FPS | A 1/s, com inícios em 0, 0,5, 1 e 1,5 s, obter A e C. Com inícios em 0, 1,2, 1,5 e 1,8 s, obter A e uma omissão. A 2/s, a segunda fonte seleciona A, A, A e C. Exigir A e C em `frame_0001.png` e `frame_0002.png`, duas omissões e nenhum deslocamento |
| P-01, cena parada com duas apresentações distintas e pixels idênticos | Com dois alvos em ordinais diferentes, guardar os dois PNGs sem aviso. Conferir os ordinais no registro privado e a contagem no ZIP. Simular divergência de ordinal mantendo a contagem e exigir recusa da publicação |
| 12, 15, 24, 30, 60 e `30000/1001` FPS constantes | Aceitar o teto exato, rejeitar valor acima na tela e no servidor. Campo vazio em modo periódico propõe `1` quando compatível. Rejeitar zeros e termos com dez dígitos antes da redução |
| Original vertical, com rotação e com pixels não quadrados | Repetir os pares de CA-04 e conferir as dimensões do PNG, a seta de orientação e a faixa usada. Verificar o descarte da capa |
| ZIP curto, mais de 9.999 entradas e mais de 65.535 entradas | Testar a [regra P-06 de nomes e ZIP64](../planejamento/fase5/midia.md) com leitura por outro decodificador. Verificar ordem, nomes únicos, contagem e memória usada pelo índice |
| 2.667 instantes sintéticos com uma ou nenhuma omissão, usando a estimativa da demonstração | Com 1,5 MB por PNG, 2.666 imagens passam e 2.667 bloqueiam. Na aplicação controlar a previsão em 3.999.999.999, 4.000.000.000 e 4.000.000.001 bytes. Só o último caso bloqueia por excesso |
| Saída real no limite e um byte além | Exercitar o contador no fechamento, inclusive no último byte do índice. Usar gravador controlado para testar o ramo exato e arquivo válido de tamanho conhecido para conferir a integração. Um teste do contador isolado não prova publicação |
| Dois vídeos distintos de 2 h, Full HD, 60 FPS constantes, a `1/3`, com saída dentro do plano | Exigir sobreposição, 2.400 imagens certas por ZIP e download integral. Medir tempo, memória, CPU, bytes lidos e gravados, pico de espaço e recuperação. Sem esse ensaio, 2 h permanece meta |

Para os limites de entrada, usar vídeo estruturalmente válido e variar só a grandeza sob teste. Um arquivo de tamanho correto que o leitor rejeite por corrupção torna a prova inconclusiva. Quando a previsão já bloquear a seleção, testar o excesso real em outra entrada cuja previsão caiba. Validar que uma alteração de parâmetros invalida a confirmação de risco em P-03.

Em P-01, exigir `instantes = quantidade + omitidas`. A previsão, a numeração, o progresso de escrita e a validação do ZIP usam a quantidade de PNGs. Quando houver omissões, verificar a explicação e a contagem na prévia e no pedido até o resultado, inclusive após recarregar a página. O aviso não bloqueia nem pede confirmação. Mudar a seleção para captura central e verificar que o aviso desaparece, mesmo se a prévia anterior chegar depois. Um pedido já aceito conserva as contagens originais em toda tentativa.

### Pico e reconciliação

CA-10 mede preservação de pedidos. Preparar 20 MP4/H.264 de 320 × 180, 3 s, 30 FPS e até 1 MiB cada, com marcas próprias. Registrar as intenções válidas e as contas A e B antes de enviar. Usar referências novas a cada rodada.

- Em k6, programar cinco grupos de quatro partidas simultâneas nos segundos 0, 2, 4, 6 e 8 da janela de 10 s. Cada grupo inicia duas transferências por conta, sem esperar a resposta do grupo anterior. Registrar horário programado, início efetivo, último byte, aceite e desfecho. Partidas omitidas ou atrasos que descaracterizem a simultaneidade invalidam o ensaio.
- Rodada íntegra. Exigir 20 aceites distintos e 20 ZIPs corretos.
- Rodada com interrupção. Após os quatro primeiros aceites, interromper o processamento por 10 s. Confirmar que havia trabalho pendente ou em execução. Manter recepção e inspeção prévia disponíveis. Exigir os mesmos 20 aceites e 20 ZIPs.
- Rodada com defeito de conteúdo e sem interrupção. Uma das 20 entradas precisa passar pela inspeção e apresentar erro somente no processamento. Validar essa condição antes da rodada. Se o leitor antecipar a detecção, trocar a amostra e repetir. Quando nenhum dano chega à extração, usar a alternativa de CA-10 e CA-12. No ambiente isolado de testes, provocar uma falha de leitura definitiva no adaptador de mídia somente após o aceite de uma referência predeterminada. Registrar essa variante como injeção. Não criar acesso de teste em produção nem reclassificar recusas. Exigir 20 aceites, 19 ZIPs corretos e uma falha com aviso ligada ao pedido esperado.
- Fora do perfil, simular falta de capacidade de recepção. Rejeição explícita aparece como “Recusado”. Perda de resposta aparece como “Sem confirmação”. Recuperar por referência e provar que os pedidos aceitos anteriormente continuam protegidos.

Nas três rodadas de 20, o prazo de conclusão é o maior instante entre o fim da janela de 10 s e a recuperação do serviço, acrescido de 5 min. Sem interrupção, contar a partir do fim da janela. Verificar a situação efetiva dos pedidos nesse prazo. A leitura posterior dos 20 resultados não muda a hora em que ficaram disponíveis.

Conciliar as intenções por par (conta, referência) e exigir um único ID por par. Os IDs aceitos devem ser a união disjunta dos concluídos e falhos. Uma linha por ID deve ligar titular, referência, seleção, tempos, desfecho, aviso quando aplicável e conferência de conteúdo. Qualquer pedido pendente, recusa indevida, duplicação ou marca trocada reprova, ainda que as somas coincidam.

### Interrupções e respostas tardias

Em CA-11, bloquear duas confirmações antes do primeiro commit. Liberá-las em ordens opostas. Para bytes idênticos, mesmo trecho, modo e taxas `1/3` e `2/6`, exigir um único ID. Para cada diferença isolada de bytes, trecho, modo ou taxa, o primeiro aceite vence e o outro recebe conflito. Repetir após remoção do original e expiração do ZIP dentro da retenção.

Em CA-13, manter um segundo pedido saudável e testar cada ponto separadamente, com relógio controlado nos componentes e reinícios de processos na integração.

| Injeção controlada | Evidência exigida |
|---|---|
| Após o aceite e antes do trabalho efetivo | Nenhuma tentativa consumida. Restaurar e verificar as três tentativas disponíveis |
| Após gravar a outbox e antes de publicar, ou depois da confirmação pelo broker e antes de marcar a entrega | Reinício publica o pendente. Uma nova entrega da mesma mensagem não gera segundo pedido ou execução concorrente autorizada |
| Durante a extração ou após montar o ZIP privado sem confirmar o sucesso | Reprocessar no mesmo pedido e conferir um único conjunto íntegro, sem retransmissão do original nem aviso prematuro |
| Consumidor sem avanço com serviço saudável | Aos 59 s preservar a execução. Aos 60 s invalidar a posse. Testar um retorno tardio antes da próxima varredura e a substituição na reconciliação. Repetir com leitura avançando sem gerar PNGs e exigir que o trabalho válido continue |
| Interrupção coletiva ou espera de capacidade | Não debitar o intervalo de indisponibilidade como silêncio do consumidor. Conferir o contador antes e depois da reconciliação |
| Retorno de execução substituída | Injetar sucesso e falha tardios em ensaios diferentes, durante a sucessora e após o desfecho. Estado, ponteiro de ZIP, contagem e aviso devem permanecer inalterados |
| Três falhas transitórias com reinício entre segunda e terceira | Só o pedido afetado termina em falha, sem ZIP e com um aviso lógico. Preservar o segundo resultado íntegro |
| Queda após a falha e antes do envio do aviso | Em CA-14 manter pendente e reenviar com a recuperação do canal. Repetir após expiração e proibir envio tardio. Confirmar no Mailpit a ausência de dados do arquivo |

Registrar cada tentativa iniciada, geração de execução, unidades que avançaram, horário do último progresso, confirmação da fila, versão do objeto e decisão de publicação. Para uma resposta SMTP perdida, verificar a unicidade lógica do aviso e documentar eventual duplicação física.

### Concorrência e ganho de capacidade

Em CA-09, usar clipes de mesmo nome e sincronizar as partidas. Rodar com uma conta e depois duas. Exigir `max(inícios) < min(fins)` nos intervalos de extração real, com relógios sincronizados e precisão suficiente. Se a diferença estiver dentro da incerteza do relógio, usar vídeos mais longos e repetir. Dois pedidos em fila, duas barras ativas ou dois uploads simultâneos não comprovam concorrência.

Para CA-17, preparar um lote antes da medição, com marcas únicas e trabalho suficiente para ocupar as duas configurações. Comparar, por exemplo, dois e quatro extratores com recursos idênticos por réplica, mantendo o restante do ambiente fixo. Usar ao menos duas contas para que o teto por titular não limite o segundo grupo a duas execuções. Registrar limites físicos, CPU disponível, réplicas, memória, versão das imagens e características do armazenamento. Impedir mudança automática de capacidade durante a comparação controlada.

1. Rodar três vezes por configuração, alternando a ordem. Usar os mesmos clipes, distribuição por conta, taxas e ordem de processamento oferecida, sem reutilizar ZIPs anteriores. Manter constantes as condições de aquecimento.
2. Medir do início da primeira extração à disponibilidade do último ZIP íntegro. Calcular `60 × ZIPs íntegros / duração em segundos`. Registrar todos os tempos e as seis vazões.
3. Comparar medianas. Só declarar ganho se a maior capacidade produzir mediana superior, com os mesmos resultados e as garantias de isolamento e preservação de CA-08 a CA-10. Revalidar o paralelismo obrigatório em ambas as configurações.
4. Se o ganho não aparecer, informar o gargalo observado, alterar um fator por rodada e repetir. Separar a comprovação arquitetural de RNF-002 do resultado experimental.

### Prazos e limpeza

Controlar o relógio no servidor e observar também o armazenamento por versão. No envio incompleto, retomar aos 4 min 59 s, encerrar aos 5 min sem bytes novos e manter uma sessão lenta com avanço a cada 4 min dentro da mesma parte. Repetir o prefixo sem enviar novos bytes não renova o prazo. Testar desistência expressa e o retorno tardio de uma parte já descartada. Em P-05, testar uma análise ainda em execução imediatamente antes e ao completar 2 h. Em P-02, confirmar aos 23 h 59 min 59 s, impedir o primeiro aceite ao completar 24 h desde o fim da análise e disputar a confirmação com a limpeza. Só uma das operações pode vencer. Se o aceite ganhar, o coletor precisa preservar o original.

Conferir o limite de 1 h para remover resíduos de cópia encerrada ou original após desfecho. Impedir novos downloads às 24 h e remover o ZIP até 1 h depois. Aos 7 dias após o desfecho, excluir os vínculos de repetição e avisos pendentes junto com o histórico. Repetir a varredura e provar que ela preserva trabalhos em uso, inclusive de outra conta. Validar o acesso lógico e o descarte físico separadamente.

## Critérios de aprovação da entrega

- Todo comportamento novo tem ao menos um teste positivo e um negativo vinculado ao ID de origem. Cada estado tem tabela de transições permitidas e recusadas. Em uma recusa, verificar também os efeitos que não podem ocorrer.
- Executar todos os cenários aplicáveis à entrega e os das anteriores na revisão candidata. Falha, omissão ou teste instável impede declarar o critério comprovado. Informar causas e escopo afetado. Uma repetição bem-sucedida sem investigação não apaga uma falha intermitente.
- A meta interna é cobrir pelo menos 95% das linhas executáveis de código próprio em cada serviço e no frontend separadamente. Para cada componente, exigir `100 × linhas cobertas ≥ 95 × linhas executáveis` antes do arredondamento. Incluir módulos não importados pelos testes. Excluir apenas código gerado e de terceiros, com lista revisada. Publicar numeradores, denominadores e cobertura de ramos à parte. O [enunciado](../requisitos/fase5/desafio-tech-fase-5.md) não exige percentual.
- Verificar a força dos testes com alterações deliberadas em cópia isolada. Trocar `< fim` por `≤ fim`, aceitar uma tentativa antiga, retirar a condição de titular ou publicar antes do fechamento deve fazer o teste correspondente falhar. Uma alteração sobrevivente exige rever o teste ou explicar a equivalência.
- O fluxo principal deve passar pela borda implantada com login, arquivo real sintético, status, download validado e saída. Guardar evidência da falha definitiva e do aviso em uma segunda jornada. Uma suíte só com respostas simuladas não cumpre esse critério.
- Registrar por execução o ID do caso, a entrega, a revisão Git, os artefatos implantados, o ambiente, a entrada sintética, o procedimento repetível, o esperado, o observado, o resultado e o link para evidência revisada. Publicar somente dados de teste, sem credenciais, URLs privadas ou conteúdo de usuários.

Ao preparar a apresentação, confrontar essa matriz com as evidências da revisão demonstrada. Usar os estados “pendente”, “aprovado”, “reprovado” ou “inconclusivo” por execução. Manter as lacunas visíveis até a nova rodada que as resolver.
