# FIAPX Frames · Escopo do Hackathon

[Início](../../../README.md) · [Cenário e investidores](../../requisitos/cenario-e-entrevistas.md) · [Histórias de usuário](../../requisitos/prd.md) · [Decisões de produto](../../requisitos/fase5/refinamento.md) · [Carteira de trabalho](plano.md#carteira-de-trabalho) · [Critérios de qualidade](../../qualidade/estrategia-testes.md#matriz-por-cenário)

**Duas fases obrigatórias.** A primeira prova que o sistema recebe vídeos simultâneos, recupera pedidos e entrega o ZIP ao titular. A segunda completa a experiência do [protótipo aprovado](../../prototipos/fiap-x.html) e comprova os limites do Essencial. O corte obrigatório e as regras P-01 a P-06 foram aprovados em 31/12/2026. O plano detalhado segue para revisão. A equipe pode encerrar o Hackathon com F2. As demais fases são opções para o tempo que sobrar **ainda no Hackathon**.

F1 a F5 são fases do produto dentro da fase 5 da Pós Tech. E0 a E5 são as [entregas técnicas](../../requisitos/fase5/design-funcional.md#entregas-testáveis) do plano anterior. E0 é a demonstração já aprovada. Os números de E identificam grupos de trabalho, inclusive quando parte de E4 precisa entrar antes de E2.

| Fase do produto | Compromisso | O que o titular ganha | Condição de saída |
|---|---|---|---|
| [F1 · MVP](#f1) | Obrigatória | Entrar, enviar, acompanhar e baixar com segurança mesmo diante de falhas | Os cinco essenciais da FIAP funcionam no perfil curto. Há implantação repetível |
| [F2 · Produto completo](#f2) | Obrigatória | Configurar as imagens e retomar o envio. Usar a experiência aprovada com arquivos reais | 21 cenários reproduzidos, limites medidos e entrega acadêmica pronta |
| [F3 · Reutilização temporária](#f3) | Opcional | Gerar outro ZIP do mesmo original sem novo upload | Adesão explícita, pedidos independentes e descarte seguro |
| [F4 · Mapa de capturas](#f4) | Opcional | Descobrir a que instante corresponde cada imagem | Rastrear omissões sem manter o vídeo |
| [F5 · Biblioteca e cotas](#f5) | Opcional | Escolher o que guardar por tempo indeterminado e liberar espaço | Cota concorrente, gestão e exclusão demonstradas |

## F1

*Pergunta da demonstração.* Uma pessoa envia dois vídeos, fecha a aba e a fila para. Quando o sistema volta, ela encontra os dois pedidos e só consegue baixar os próprios arquivos?

**Perfil provisório de laboratório para revisão.** Usar MP4/H.264 progressivo, duração positiva até 30 s, até 32 MiB (33.554.432 bytes), matriz até 1.280 × 720, sem rotação, pixels quadrados e cadência constante de 30 FPS. Vídeo inteiro a 1 imagem/s. São até 30 instantes e 27.648.000 pixels de saída antes da codificação. Esse recorte inclui os clipes de pico e permite alongar a prova de sobreposição. Antes de enviar, explicar o perfil. Na borda, aceitar o teto e recusar um byte ou um quadro além, matriz maior ou outra cadência. Nunca ajustar silenciosamente. Os limites publicados do Essencial dependem de F2. A referência de 3 s abaixo é um dos ensaios, não uma duração obrigatória.

| Capacidade obrigatória | Evidência para concluir F1 | Rastreio |
|---|---|---|
| Entrar, sair, consultar e baixar pela conta certa | Duas contas provisionadas. Negar senha inválida, acesso cruzado, consulta atrasada da sessão anterior e link alheio | RF-001, RF-009 · CA-01, CA-08, CA-20 |
| Fazer o primeiro pedido | Enviar um arquivo real por vez, validar e confirmar uma única vez. Recuperar o protocolo depois de perder a resposta. Obter três PNGs com marcas 0, 30 e 60. Reabrir o mesmo ZIP privado pelo histórico | RF-002 a RF-006, RF-008 · CA-02 a CA-06, CA-11 |
| Acompanhar o que aconteceu | Listar por titular, atualizar e permitir consulta manual. Distinguir envio sem aceite, recebido, processando, concluído e falhou. Preservar estados após reinício. Aplicar validade de download, limpeza e histórico desde o primeiro arquivo | RF-007, RF-014 · CA-07, CA-15, CA-16 |
| Processar em paralelo e sobreviver ao pico | Demonstrar sobreposição de duas extrações, desligar um consumidor, recuperar o mesmo pedido e impedir publicação por execução vencida. Conferir os três ensaios de pico abaixo | RF-012, RF-013 · CA-09, CA-10, CA-13 |
| Informar falha definitiva | Criar falha após o aceite, com a aba fechada. Sem ZIP parcial. Conferir o motivo no histórico e um aviso lógico por e-mail no Mailpit, inclusive após queda do canal | RF-010, RF-011 · CA-12, CA-14 |

**Prova de pico.** Executar o [CA-10 completo](../../qualidade/estrategia-testes.md#pico-e-reconciliação). Em cada rodada, 20 clipes com marca própria em 10 s, duas contas e 20 aceites distintos. Esperar 20 ZIPs na rodada íntegra, 20 na rodada com interrupção de 10 s e 19 mais uma falha avisada na rodada com defeito tardio. Respeitar o prazo e conferir por referência, titular e conteúdo. Um total correto com dois arquivos trocados reprova.

**Base técnica para sair de F1.** Evidenciar persistência, ampliação independente de extratores, commits por PR no GitHub, testes e CI/CD em ambiente limpo (RNF-001 a RNF-005). Reaplicar o script de criação sem perda. Mostrar uma promoção bloqueada por teste e outra concluída com a jornada de três imagens e e-mail. Medir uso de disco e iniciar o ensaio longo cedo. A medição comparativa de escala termina em F2.

A [matriz](../../qualidade/estrategia-testes.md) inclui variantes além do perfil curto. O teste de taxa fixa em F1 não fecha as variantes de trecho ou taxa variável. Um botão “Baixar ZIP” com miniaturas de catálogo serve apenas à revisão de E0.

## F2

*Pergunta da demonstração.* Ao escolher uma frequência, a pessoa consegue prever o que receberá, voltar se precisar e explicar qualquer diferença entre os instantes escolhidos e os arquivos gerados?

| Capacidade obrigatória | Como comprovar na aplicação | Rastreio |
|---|---|---|
| Escolher e analisar | Substituir o catálogo de 21 exemplos pelo seletor de arquivo. Mostrar nome, duração, dimensões e cadência. Validar os sete pares de contêiner e codec de RN-001, inclusive rotação e orientação vertical. Pedir autorização antes de transferir só para analisar | RF-002, RF-003 · CA-03, CA-04 |
| Ajustar a captura | Vídeo inteiro por padrão. Trecho com início incluído e fim excluído, campos e marcadores, centro, controle de frequência e fração exata. Entre 5 e 15 s a `1/3`, conferir 5, 8, 11 e 14 s. Na fonte variável, avisar sobre omissões conforme P-01 e preservar quadros distintos de uma cena imóvel | RF-005 · CA-05, CA-18 |
| Estimar e corrigir | Atualizar PNGs, peso e limite. Excesso conhecido bloqueia e oferece ajuste. Estimativa incerta segue P-03. A gravação real confere inclusive o último byte do índice. Nomear em sequência e usar ZIP64 quando necessário | RF-003, RF-006 · CA-06, CA-19 |
| Retomar e ajustar | Retomar transferência interrompida. Em “Meus pedidos”, separar o envio ainda sem protocolo, exibir vencimento e permitir continuar ou descartar. Após falha ou ZIP vencido, recuperar configurações e validar o arquivo de uma nova solicitação | RF-004, RF-010, RF-014 · CA-03, CA-11, CA-12, CA-16, CA-20 |
| Acompanhar e baixar | Três mais recentes, filtros, totais, detalhes por pedido, estágio e progresso medido. Falhas, aviso, validade e download repetido do ZIP completo. Repetir o pico e o teste de troca de contas com a interface final | RF-007 a RF-014 · CA-07 a CA-16, CA-20 |
| Reproduzir o design aprovado | FIAPX Frames e PytStop, tema claro e escuro, uso por teclado e tela estreita. Essencial gratuito. Pro e Max com preços ilustrativos e “Em breve”. Comparar pelo cabeçalho ou, apenas acima do limite, pelo convite. Voltar sem perder a seleção | RF-015 · CA-21 |
| Comprovar o perfil longo | Essencial, 2 h, 5 GB de entrada, Full HD e ZIP de 4 GB decimais. Medir dois vídeos de 2 h simultâneos com cadência constante e saídas válidas a `1/3`, 2.400 PNGs por ZIP. Testar o limite e um byte acima. Comparar duas e quatro réplicas com contas suficientes | RN-001, RN-002, RNF-002 · CA-04, CA-17, CA-19 |

**Saída obrigatória.** Repetir F1, concluir CA-01 a CA-21, verificar os cinco RNFs e fechar o [roteiro da banca](entrega.md#roteiro-da-banca). Guardar a revisão demonstrável, testes e relatórios sanitizados, documentação de arquitetura, script de criação reproduzível, link do GitHub e vídeo de até 10 min. Se os ensaios de 2 h falharem, corrigir e repetir ou reabrir a decisão de produto. Registrar o perfil efetivamente comprovado. Uma falha de F2 suspende os opcionais.

## Como escolher os opcionais

Fechar primeiro uma versão de F2 que a equipe poderia entregar no portal. Preservar o SHA dessa versão. Reservar tempo para integrar, repetir as provas afetadas e gravar novamente o vídeo se a versão apresentada mudar. Para cada candidato, comparar as horas disponíveis **após** essa reserva com a estimativa conservadora da dupla que vai executar, incluindo revisão e reversão. Sem folga demonstrada, encerrar em F2. Um opcional por vez, com um responsável e teste de saída.

A prioridade de produto é economizar o reenvio de vídeos grandes (F3), depois explicar as omissões (F4) e só então avaliar a biblioteca (F5). F4 independe do reuso. Se F3 for inviável, registrar a causa antes de considerar F4. A biblioteca depende da gestão segura do original de F3. Se uma opção piorar isolamento, tempo de recuperação, integridade ou capacidade do núcleo, desativar a entrada nova e entregar a última revisão comprovada. Preservar sempre dados e direitos já concedidos.

## F3

### Reutilização temporária · esforço maior

*Quando compensa.* O usuário precisa de outro trecho do mesmo vídeo e o custo de reenviar domina a tarefa. Priorizar se os testes revelarem essa necessidade. Referências RF-002, RF-004 e RF-014.

*Experiência.* Antes de enviar para análise, oferecer “Permitir novas extrações até 24 h após a análise deste vídeo”, desmarcado. O primeiro aceite pode ocorrer automaticamente após a validação. Ao conhecer o prazo, mostrar data, hora, fuso e tempo restante. Se a seleção tiver de ser corrigida, limpar a opção e recolher a escolha separadamente de P-03. Só quem optar verá “Usar este vídeo de novo”, desde o primeiro aceite, mesmo durante o processamento. O original pode servir a outros pedidos até 24 h desde a primeira análise. Cada uso gera nova intenção, validação, aceite e protocolo. Disponibilizar ação para encerrar o reuso. Sem opção explícita, manter o descarte de F2.

*Prova.* Iniciar outra extração faltando um minuto. O novo vínculo herda o mesmo vencimento. Ao fim do prazo, bloquear novos usos, inclusive confirmações atrasadas. Concluir os pedidos já aceitos. Verificar que o descarte aguarda o último uso protegido e que um segundo clique na mesma intenção não duplica o pedido. Se a resposta das 23 h 59 min se perder, reconciliar às 24 h 01 min antes de avaliar o prazo. Recuperar o protocolo já aceito. Sem aceite, devolver os ajustes e solicitar o arquivo outra vez.

*Admissão.* Contar a versão original uma vez. Um vídeo de 5 GB e dois ZIPs de 4 GB exigem até 13 GB, além de temporários e margem. Reservar saída e espaço de trabalho por nova intenção. Recusar falta de capacidade antes do novo aceite (HTTP 429), preservando pedidos anteriores. Medir bytes evitados, GB·h adicionais e fila. Repetir CA-10.

## F4

### Mapa de capturas · esforço menor

*Quando compensa.* No [caso de Bia](descoberta.md#e3), uma planilha possui uma linha por segundo. Após uma omissão o número do arquivo já não identifica aquela linha. Priorizar se alguém não conseguir reconciliar os instantes pelo aviso de P-01. Referências RF-005 e RF-007.

*Experiência.* Em “Ver status”, abrir “Ver instantes” para pedidos concluídos com mapa. Exibir instante, quadro de origem, PNG correspondente e indicação de omissão em páginas. Sem imagem extra nem arquivo de índices no ZIP.

*Prova.* Com A, A, A, C, a primeira linha aponta ao PNG 1, as duas seguintes informam que foram puladas e remetem ao 1, a última aponta ao 2. Testar a virada de página, consulta após o ZIP vencer, recusa em outra conta e expurgo no sétimo dia. Testar 432.000 instantes sintéticos com leitura paginada. Se o mapa faltar, preservar o aviso básico e o ZIP.

## F5

### Biblioteca e cotas · esforço e risco mais altos

*Quando compensa.* Testes revelam retorno recorrente depois de 24 h. A equipe consegue demonstrar F3, medir o custo de retenção e assumir exclusão, restauração e acesso por conta. Referências RF-009, RF-014 e RF-015.

*Experiência.* Ação separada “Guardar na biblioteca”, com indicação de uso e retenção sem vencimento automático. Na aba “Meu armazenamento” de “Meus pedidos”, listar os originais da conta mesmo depois que um pedido sair do histórico de sete dias. Mostrar espaço usado, reservado e livre, originais por tamanho e data, nova extração e exclusão. Hipóteses de cota total, em unidades decimais, de **15 GB no Essencial, 100 GB no Pro e 1 TB no Max**. Manter os limites individuais de entrada e ZIP. Usar perfis de ensaio para planos futuros. Nenhuma contratação, conversão automática ou cobrança.

*Prova.* Com 10 GB usados de 15 GB, disputar as reservas de dois originais de 5 GB. Só uma pode ocupar o saldo. Cancelar uma reserva e verificar a devolução uma única vez. Usar o mesmo original em dois pedidos sem duplicar a cota. Excluir revoga tanto o uso temporário quanto o permanente. Conferir liberação lógica da cota uma única vez, remoção física verificada após o último processamento protegido e restauração de backup sem reativar acesso. Se não puder reaplicar as revogações, manter o acesso bloqueado. Se o limite cair abaixo do uso, bloquear novas reservas, preservar os dados e permitir liberar espaço. Sem regras aprovadas para encerramento de conta, recuperação e custos, adiar a biblioteca.

## Como preparar o design

| Manter no desenho obrigatório | Implementar apenas ao escolher a opção |
|---|---|
| A seleção imutável identifica faixa, original, intervalo e taxa. O extrator já sabe qual ordinal escolheu para validar os PNGs. F2 registra os totais de P-01. | F4 persiste uma projeção compacta por pedido e geração vencedora, sem pixels, a partir da extração. Paginar por titular até o vencimento do histórico. Não depender do índice temporário após o descarte. Não prometer mapa retroativo. |
| Pedidos controla referência, titular, versão imutável do objeto e descarte. Proteger originais em uso. Cada envio pode gerar um só pedido. | F3 cria vínculos independentes de novas intenções com a mesma versão privada da conta. Preservar a unicidade por envio. Proibir novas adoções ao vencer ou revogar o consentimento sob a mesma trava usada na coleta. |
| Separar limite por arquivo, capacidade operacional de admissão e validade. Medir bytes sem criar tela comercial. | F5 acrescenta posse persistente por adesão e reserva atômica por conta e versão. Só originais guardados e reservas ocupam cota de biblioteca. Ao excluir, cortar novos acessos, conciliar a cota uma vez e remover os bytes quando nenhum trabalho protegido precisar deles. Impedir que uma restauração reative itens removidos. |

Os [contratos da aplicação](../../api/README.md) cobrem F1 e F2. Especificar as operações opcionais, migrações, estados de falha e reversão em PR próprio quando houver decisão de executar. Não criar serviços, tabelas, menus inativos ou permissões de permanência em antecipação ao roadmap.

## Reunião de escopo

31/12/2026 · Duas rodadas de análise com agentes de IA nos papéis de produto e experiência, engenharia de mídia e qualidade, e operação e segurança. Foram usados o [enunciado](../../requisitos/fase5/desafio-tech-fase-5.md), o protótipo, as [histórias simuladas](descoberta.md), os contratos e os ensaios propostos. A reunião avaliou alternativas. As entrevistas simuladas continuam sendo hipóteses.

| Ponto debatido | Parecer final e custo aceito |
|---|---|
| Encerrar o MVP no primeiro ZIP ou antecipar confiabilidade | Os três pareceres exigem concorrência, recuperação e aviso em F1. Para caber, restringir o primeiro perfil de mídia. Um resultado isolado esconderia os maiores riscos da FIAP. |
| Perder o upload ao sair ou manter o original indefinidamente | Produto e operação convergiram em recuperar o envio por conta com prazo fixo. A janela de 24 h eleva o uso de disco e exige acompanhar capacidade. |
| O que fazer quando o ZIP ainda é incerto | Mídia propôs distinguir ausência de análise, risco estimado e excesso comprovado. Produto preservou a escolha explícita. Operação exigiu validar o tamanho final e impedir arquivo parcial. |
| Qual opção construir primeiro | Operação inicialmente priorizou economizar upload. Produto e mídia apontaram a lacuna de Bia e o custo menor do mapa. A primeira recomendação privilegiou o mapa pelo menor esforço. Na revisão de produto, o custo de reenviar arquivos grandes definiu a ordem final, com reuso antes do mapa. |

### Segunda discussão sobre os opcionais

Depois da escolha de prioridade pelo responsável do produto, agentes nos papéis de privacidade, operação e custos e entrega de produto confrontaram os casos-limite. A [rodada de investimento](../../requisitos/cenario-e-entrevistas.md#j-06) é uma história fictícia distinta desta revisão técnica.

| Divergência | Resolução de planejamento |
|---|---|
| Privacidade considerou contar 24 h a partir do aceite, dando um dia inteiro de uso. Custos apontou a soma com a espera pela confirmação. | Uma janela desde a análise. Para 100 originais de 2 GB por dia em fluxo uniforme e retenção até o limite, o estoque teórico nessa janela é de 200 GB. Duas janelas consecutivas podem levar a 400 GB. A conta exclui trabalho ainda protegido, limpeza e saídas. |
| Aguardar o primeiro ZIP poderia consumir o minuto restante de quem confirmou às 23 h 59 min. | A recomendação de produto, adotada na facilitação, libera o reuso a partir do primeiro aceite. Os pontos de consenso foram o prazo fixo, a autorização separada, o direito de revogar e a reserva por pedido. |
| Uma contagem de capturas puladas responde a todas as perguntas? | A, A, A, C e A, A, C, C produzem a mesma contagem, mas o terceiro instante se refere a arquivos diferentes. Se essa distinção for necessária, F4 resolve sem guardar imagens adicionais. |
| Guardar o vídeo no pedido seria mais simples. | Uma biblioteca sem prazo precisa sobreviver aos sete dias do histórico. Tratar a conservação por original e conta, com adesão própria. Se o descarte não for demonstrável, encerrar sem F5. |

As [decisões P-01 a P-06](../../requisitos/fase5/refinamento.md) registram as regras, as alternativas descartadas e os exemplos de fronteira. O [documento de aprovação](aprovacao.md) separa aceite de escopo, recomendação técnica e evidência da aplicação.
