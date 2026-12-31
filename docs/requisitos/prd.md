# PRD do FIAPX Frames

[Levantamento e jornadas](levantamento-de-requisitos.md) · [Regras e requisitos](fase5/especificacao-funcional.md) · [Rastreabilidade](matriz-rastreabilidade.md) · [DoR e DoD](dor-dod.md) · [Roadmap](../planejamento/fase5/roadmap.md)

## Problema

A FIAP X extrai imagens de um vídeo numa demonstração. Quem tenta repetir a tarefa precisa saber qual arquivo chegou, se o serviço aceitou o pedido, quais instantes serão capturados e até quando pode baixar o resultado. Um pico, uma queda de rede ou dois arquivos com o mesmo nome podem pôr em risco a entrega correta.

O [enunciado](fase5/desafio-tech-fase-5.md) e a [análise do projeto-base](fase5/gap-analysis-fase-5.md) fundamentam o problema. A escola, os investidores e os diálogos da [segunda demonstração](cenario-e-entrevistas.md) são fictícios. O corte em duas fases obrigatórias e as [regras P-01 a P-06](fase5/refinamento.md) foram aprovados. O plano detalhado aguarda revisão. As histórias descrevem o comportamento pretendido.

## Objetivos e público

| Quem | Trabalho a realizar | Sinal de sucesso |
|---|---|---|
| Lia e Caio, entrevistas E1 e E2 | Escolher uma amostra útil sem adivinhar a taxa ou o instante. | Identificar a diferença entre centro e início e prever o efeito de mudar o trecho ou a taxa. |
| Bia e Ivo, E3 e E11 | Conferir gravações com cadência variável. | Distinguir um quadro de origem repetido de quadros distintos visualmente iguais. |
| Rui e Cris, E4 e E8 | Descobrir o que aconteceu depois de uma interrupção. | Recuperar o estado pelo titular sem retransmitir um vídeo já aceito nem entregá-lo ao suporte. |
| Nara, Sol e Tomás, E5, E10 e E13 | Proteger a pauta e as pessoas filmadas na troca de turno. | A outra conta não vê dados. O aviso não contém a mídia ou seu nome. O descarte pode ser comprovado. |
| Helena, Eva e Cora, E6, E7 e E12 | Permitir uma decisão informada, inclusive por teclado. | Corrigir a seleção sem contratar plano ou perder ajustes. |
| Joana e Miguel, I-01 e I-02, com Davi, E9 | Testar autonomia, recuperação e consumo na [jornada da rodada](cenario-e-entrevistas.md#j-06). | Joana obtém os próprios ZIPs. Miguel recebe apenas indicadores agregados e limitações da medição. |

Cada conta comum acessa somente os próprios dados. Os entrevistados representam também quem compra, opera ou aparece no vídeo. A função na história não concede acesso à aplicação.

## Priorização MoSCoW

| Prioridade para o Hackathon | Histórias | Entrega e justificativa |
|---|---|---|
| Must have · obrigatória | US-001 a US-011 | [F1](../planejamento/fase5/roadmap.md#f1) prova o fluxo real com MP4/H.264 curto de cadência constante, vídeo inteiro a 1/s, aceites recuperáveis, paralelismo, pico, e-mail, descarte e CI/CD. [F2](../planejamento/fase5/roadmap.md#f2) completa todas as histórias, inclusive US-003 e US-004, e comprova o perfil longo. |
| Should have · primeira opção | US-012 | [F3](../planejamento/fase5/roadmap.md#f3) pode evitar o maior custo de um segundo corte, o reenvio do original. |
| Could have · opções seguintes | US-013, depois US-014 | [F4](../planejamento/fase5/roadmap.md#f4) visa a conferência temporal. [F5](../planejamento/fase5/roadmap.md#f5) só se justifica com retorno recorrente e exclusão segura. |
| Won't have · fora deste Hackathon | Sem história de implementação | Cobrança e ativação dos planos futuros, papéis administrativos, cadastro público, compartilhamento de pedidos, busca automática de cenas e acesso de suporte ao conteúdo. |

F2 é necessária para concluir o compromisso do produto. Com F2 pronta para a banca, escolher no máximo uma opção de cada vez, conforme tempo restante, risco e custo de revalidar a entrega. F4 independe de F3. F5 depende da gestão de originais de F3. As três podem ficar de fora.

## Histórias obrigatórias

Cada história acompanha o caso de uso de mesmo número e destaca uma ou mais jornadas em que a decisão é visível. Os exemplos mostram o que diferencia sucesso de um resultado enganoso. Os demais testes estão nos [cenários de aceite](fase5/cenarios-de-aceite.md). Os identificadores E1 a E13 acima designam entrevistas. Os grupos técnicos do [plano](../planejamento/fase5/plano.md) usam outra numeração.

### US-001

**Entrar e sair da conta.** Como Nara, quero encerrar o turno sem deixar minha pauta acessível nem interromper pedidos em andamento.

[UC-01](../planejamento/fase5/casos-de-uso.md#uc-01) · [J-05](levantamento-de-requisitos.md#j-05) · F1 · CA-01, CA-08, CA-20

- Entrar com usuário e senha válidos, sair e retornar à própria lista. A conta recém-criada sem pedidos vê uma lista vazia.
- Recusar credenciais inválidas. Após a troca de conta, ignorar uma resposta atrasada da sessão anterior e impedir a recuperação da tela privada pelo navegador.

### US-002

**Selecionar e analisar o original.** Como Lia, quero conhecer a duração, as dimensões, a cadência e o volume a enviar para decidir se uso a rede disponível.

[UC-02](../planejamento/fase5/casos-de-uso.md#uc-02) · [J-01](levantamento-de-requisitos.md#j-01) · F1 e F2 · CA-03, CA-04, CA-16, CA-19

- F1 valida um MP4 curto. F2 comprova os sete pares de contêiner e codec de RN-001, inclusive orientação vertical. Se os dados locais forem insuficientes, pedir autorização antes de transferir o original inteiro para análise.
- Recusar dois arquivos na mesma solicitação, um áudio renomeado ou um original acima do limite. Selecionar 15 s não reduz o volume de entrada. Nenhuma dessas recusas cria pedido ou e-mail.

### US-003

**Ajustar trecho e frequência.** Como Caio, quero saber quais instantes serão usados para reproduzir a escolha no relatório.

[UC-03](../planejamento/fase5/casos-de-uso.md#uc-03) · [J-02](levantamento-de-requisitos.md#j-02) · [J-03](levantamento-de-requisitos.md#j-03) · F2 · CA-05, CA-18, CA-19

- No clipe de 2 s, centro aponta para 1 s e `1/3` para 0 s. No trecho de 5 s a 15 s, `1/3` escolhe 5, 8, 11 e 14 s. Recalcular ao mudar de vídeo ou trecho. Se o mesmo quadro cobrir vários instantes, salvar uma vez e informar as omissões na prévia e no pedido.
- Impedir 16/s em 15 FPS, inclusive por digitação. Bloquear trecho inválido ou previsão acima de 4 GB. Com fonte e seleção válidas e tamanho incerto, exigir confirmação do risco sem convite de upgrade. Invalidar a confirmação se a seleção mudar.

### US-004

**Comparar planos e voltar.** Como Lia, quero entender o que meu plano permite antes de decidir entre ajustar a seleção ou consultar outra opção.

[UC-04](../planejamento/fase5/casos-de-uso.md#uc-04) · [J-01](levantamento-de-requisitos.md#j-01) · F2 · CA-21

- Identificar Essencial gratuito. Abrir a comparação pelo cabeçalho ou pelo convite quando a previsão exceder o limite. Pro a R$ 29,90 e Max a R$ 59,90 mensais mostram “Em breve”. Voltar na mesma sessão com os ajustes preservados.
- A navegação não contrata, ativa, envia ou muda o plano. Ocultar o convite em previsão incerta ou dentro do limite. Se a escolha já venceu, informar e impedir o aceite.

### US-005

**Enviar e confirmar.** Como Rui, quero um protocolo recuperável para cada pedido que o serviço assumiu.

[UC-05](../planejamento/fase5/casos-de-uso.md#uc-05) · [J-04](levantamento-de-requisitos.md#j-04) · F1 e F2 · CA-02, CA-03, CA-10, CA-11, CA-18, CA-19

- F1 mostra a referência antes de transferir. Após validar e registrar o aceite, devolver um protocolo e permitir outro envio sem esperar o primeiro ZIP. Em F2, revisar a escolha quando a análise corrigir dados relevantes.
- Nem o último byte nem a autorização para analisar criam protocolo por si sós. Recusar a alteração de conteúdo sob a mesma referência já aceita. Preservar o pedido original.

### US-006

**Recuperar envio ou confirmação.** Como Rui, quero descobrir o que faltou para terminar o envio sem pedir a mesma extração duas vezes.

[UC-06](../planejamento/fase5/casos-de-uso.md#uc-06) · [J-04](levantamento-de-requisitos.md#j-04) · F1 e F2 · CA-03, CA-10, CA-11, CA-16, CA-20

- F1 recupera o mesmo protocolo depois de perder a resposta. Em F2, retomar partes ainda válidas do mesmo original ou retornar a “Aguardando configuração” para continuar ou descartar na mesma conta.
- Sem aceite, distinguir cinco minutos sem bytes novos, duas horas para analisar desde a finalização durável e 24 h para confirmar desde a análise que exigiu escolha. Consultar a referência antes de propor reenvio. Nenhum desses prazos invalida um pedido aceito.

### US-007

**Processar e publicar o ZIP.** Como Bia, quero as imagens na ordem de reprodução para conferir o que aparecia em cada instante escolhido.

[UC-07](../planejamento/fase5/casos-de-uso.md#uc-07) · [J-03](levantamento-de-requisitos.md#j-03) · [J-06](cenario-e-entrevistas.md#j-06) · F1 e F2 · CA-02, CA-04 a CA-06, CA-09, CA-10, CA-13, CA-17 a CA-19

- F1 processa dois vídeos em paralelo e recupera a execução interrompida. No clipe de 3 s a 30 FPS, conferir marcas 0, 30 e 60. Em F2, verificar a amostra variável, o perfil de 2 h e a numeração uniforme após omissões, inclusive ZIP64 quando necessário.
- Nunca publicar parte do arquivo, imagem de outro pedido ou resultado de execução substituída. Preservar quadros distintos com aparência idêntica. Um ZIP com 4.000.000.001 bytes, incluindo o índice, excede o limite.

### US-008

**Consultar pedidos e status.** Como Nara, quero reconhecer duas extrações de nomes iguais e descobrir qual delas exige minha atenção.

[UC-08](../planejamento/fase5/casos-de-uso.md#uc-08) · [J-05](levantamento-de-requisitos.md#j-05) · F1 e F2 · CA-01, CA-02, CA-07 a CA-09, CA-12, CA-15, CA-18, CA-20

- F1 preserva o estado por titular após reinício, com atualização automática e consulta manual. Em F2, mostrar três recentes, filtros, totais e detalhes por protocolo. Manter envios ainda sem aceite em seção separada.
- Não somar envios pendentes ao total de pedidos, apresentar uma consulta indisponível como histórico vazio ou trocar o estágio ao chegar resposta antiga de outro pedido.

### US-009

**Baixar o resultado.** Como Caio, quero repetir o download do ZIP durante sua validade sem refazer a extração.

[UC-09](../planejamento/fase5/casos-de-uso.md#uc-09) · [J-02](levantamento-de-requisitos.md#j-02) · F1 e F2 · CA-02, CA-06, CA-08, CA-09, CA-15

- Abrir novamente o mesmo resultado privado enquanto vigente. Conferir origem, integridade e nome que diferencia os pedidos, inclusive no perfil longo de F2.
- Impedir abertura de um link por outra conta. Recusar novo download a partir de 24 h da conclusão. A expiração mantém o estado concluído no histórico vigente.

### US-010

**Receber o aviso e corrigir a falha.** Como Nara, quero saber qual pedido falhou para corrigir a seleção sem expor o assunto da pauta.

[UC-10](../planejamento/fase5/casos-de-uso.md#uc-10) · [J-05](levantamento-de-requisitos.md#j-05) · F1 e F2 · CA-04, CA-06, CA-12 a CA-14, CA-19

- Em F1, cada falha definitiva após aceite gera um aviso lógico por e-mail, inclusive com a aba fechada. Recuperar aviso pendente após queda do canal. Em F2, recuperar ajustes e solicitar o arquivo para revalidar antes de outro aceite.
- Omitir nome do vídeo, anexos e links públicos. Não enviar por recusa ou tentativa recuperada. O novo envio não altera o desfecho do pedido anterior.

### US-011

**Expirar e descartar.** Como titular, quero saber o que ainda posso recuperar e quando cada cópia deixa de estar disponível.

[UC-11](../planejamento/fase5/casos-de-uso.md#uc-11) · [J-05](levantamento-de-requisitos.md#j-05) · F1 e F2 · CA-14 a CA-16, CA-20

- Desde F1, bloquear o download vencido, remover originais e temporários em até uma hora do desfecho e o ZIP em até uma hora do vencimento. Conservar o histórico por sete dias do desfecho. F2 verifica a limpeza sob carga e com escolhas pendentes.
- Não descartar o original durante uma recuperação ainda possível nem aceitar uma análise tardia de envio já encerrado. Reabrir a tela não estende prazo. Ao expirar o histórico, interromper aviso ainda pendente.

## Histórias opcionais

Os requisitos indicados abaixo são pontos de contato com o núcleo. Os novos comportamentos têm provas próprias no [roadmap](../planejamento/fase5/roadmap.md). Não ampliam os 21 cenários obrigatórios.

### US-012

**Reutilizar por tempo limitado.** Como Rui, quero autorizar outro corte sem reenviar o jogo inteiro.

[UC-12](../planejamento/fase5/casos-de-uso.md#uc-12) · [J-04](levantamento-de-requisitos.md#j-04) · F3 · RF-002, RF-004, RF-014

- Antes do envio para análise, oferecer a opção de reuso desmarcada por padrão. Se houver adesão explícita, permitir outro pedido logo depois do primeiro aceite, inclusive durante o processamento. Mostrar o vencimento de 24 h desde a primeira análise. Ao corrigir a seleção, recolher a escolha separadamente do aviso de tamanho incerto. Cada nova intenção precisa de validação, capacidade e protocolo próprios.
- Revogar ou expirar bloqueia novos aceites mesmo com uma tela aberta. Um pedido aceito a tempo continua protegido e recuperável. O prazo não se renova.

### US-013

**Consultar o mapa de capturas.** Como Bia, quero ligar cada linha da planilha ao PNG correto mesmo quando várias linhas apontam ao mesmo quadro.

[UC-13](../planejamento/fase5/casos-de-uso.md#uc-13) · [J-03](levantamento-de-requisitos.md#j-03) · F4 · RF-005, RF-007

- Em pedidos concluídos com mapa, consultar os instantes por página. Em A, A, A, C as linhas apontam para 1, 1, 1 e 2, com indicação de omissão na segunda e na terceira. Manter o mapa até o vencimento do histórico.
- Negar a outra conta. Não depender da permanência do vídeo, acrescentar arquivos ao ZIP nem prometer mapa retroativo. A ausência de mapa preserva a entrega e o aviso básico.

### US-014

**Gerenciar originais na biblioteca.** Como Nara, quero escolher quais originais guardar sem vencimento automático e liberar espaço quando deixar de usá-los.

[UC-14](../planejamento/fase5/casos-de-uso.md#uc-14) · [J-05](levantamento-de-requisitos.md#j-05) · F5 · RF-009, RF-014, RF-015

- Mediante escolha separada por original, mostrar usados, reservados e livres em “Meu armazenamento”. Ensaiar 15 GB, 100 GB e 1 TB como cotas hipotéticas de Essencial, Pro e Max. Com 5 GB livres, de duas reservas simultâneas de 5 GB apenas uma cabe.
- Nunca guardar por padrão nem duplicar cota pelo mesmo original. Ao excluir, cortar acessos futuros, preservar processamento já aceito e impedir que uma restauração reative o vínculo. A permanência do original não renova o ZIP ou o histórico.

## Critérios de sucesso e riscos

Fechar F1 exige as três rodadas de pico de CA-10, paralelismo comprovado, e-mail de teste, persistência, isolamento e implantação reproduzível. Para F2, repetir as provas e completar CA-01 a CA-21 e RNF-001 a RNF-005, inclusive os limites medidos. Uma demonstração no catálogo não substitui essa evidência.

O [levantamento](levantamento-de-requisitos.md) identifica riscos de valor, usabilidade, viabilidade técnica e negócio. Registrar as dificuldades observadas ao lado dos resultados técnicos. Um ZIP correto pode continuar inútil se a pessoa esperava detectar uma transição de cena ou se não consegue prever qual instante escolheu.
