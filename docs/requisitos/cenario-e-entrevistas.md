# A segunda demonstração da FIAP X

[Levantamento](levantamento-de-requisitos.md) · [Conversas com usuários](../arquitetura/domain-storytelling/especialistas-de-dominio.md) · [Histórias editáveis](../arquitetura/domain-storytelling/README.md) · [PRD](prd.md) · [Roadmap](../planejamento/fase5/roadmap.md)

**Cenário fictício para descoberta.** O [enunciado](fase5/desafio-tech-fase-5.md#introdução) diz que investidores viram a extração e querem enviar um vídeo e baixar o ZIP. Não identifica pessoas, empresas, valores, rodada ou mercado. Todos os nomes, idades, organizações, falas e acontecimentos acrescentados aqui são invenções para testar o desenho. Ninguém foi recrutado. Não há investimento, cliente, preço validado ou parceria anunciada.

## A história

Na primeira demonstração, Eva, fundadora da FIAP X, escolheu um vídeo de poucos segundos. O programa devolveu um ZIP. Joana pediu para abrir o serviço no próprio computador e tentou entregar um segundo arquivo enquanto o primeiro rodava. Miguel quis saber quanto custaria deixar um semestre de aulas no servidor. Eva tinha uma boa demonstração da extração, mas não conseguia dar essas respostas.

Uma escola fictícia, **Escola Travessia**, oferece um problema para o segundo encontro. Na sexta-feira, a equipe fecha um módulo de aulas com demonstrações de movimento. Uma aula dura duas horas. O celular registra em cadência variável. A equipe de campo tenta mandar uma correção no caminho de volta. No plantão, a editora precisa fechar o material mesmo que um envio falhe. O vídeo de cada pessoa fica na própria conta. A equipe combina o trabalho fora da aplicação. Para o ensaio, só entram arquivos sintéticos autorizados.

Eva combina duas provas com o grupo. Primeiro, Joana vai operar a tela sem ajuda, inclusive se o serviço de processamento cair. Depois, a equipe mostra que os limites anunciados cabem na infraestrutura e que outras pessoas conseguem prever quantas imagens receberão. Se algum ponto falhar, o grupo pede correção antes de discutir o piloto. A decisão empresarial fica fora do software.

## Investidores

### I-01 · Joana Prado, 50 anos · investidora-anjo e operadora

Criou uma produtora de cursos e investe capital próprio. Sua tese é que pequenas equipes poderiam extrair imagens durante a edição sem esperar alguém operar o programa por elas. Também quer experimentar como usuária. O que importa é concluir uma tarefa sozinha, mesmo quando algo dá errado.

*O que faltou na primeira apresentação?* “Foi a Eva que escolheu o vídeo, rodou o programa e achou a pasta. Eu não saberia repetir. Deixe dois clipes chamados aula.mp4 comigo e me dê uma conta.”

*Se os dois ZIPs aparecerem, a prova está feita?* “Vou mandar o segundo antes de acabar o primeiro. Quero fechar a aba, voltar, identificar os dois e conferir o número no quadro. Se a professora de outra conta conseguir baixar o meu, eu paro o piloto.”

*E se um deles falhar?* “Quero poder sair para outra reunião. Preciso de uma indicação de qual pedido falhou sem expor a aula no assunto do e-mail. Eu volto ao histórico para corrigir.”

**Condição que derruba a tese.** Se o operador precisar encontrar o ZIP por ela, se a tela confundir os homônimos ou se o aviso for a única forma de saber o resultado, a autonomia falhou. Repetir UC-01, 05, 07 a 10 com conta comum. Conferir sobreposição nos registros técnicos, pois dois cartões visíveis não provam simultaneidade.

### I-02 · Miguel Sá, 39 anos · sócio do fundo fictício Horizonte Semente

Analisa uma eventual participação do fundo. Sua tese exige custo previsível por resultado útil e recuperação sem intervenção manual por pedido. Tem interesse em atender novas escolas sem transferir uma conta de armazenamento imprevisível para a FIAP X.

*Qual resultado o faria desconfiar de um gráfico bonito?* “Vinte aceites e vinte respostas verdes. Se o mesmo trabalho contou duas vezes, ou se os arquivos foram trocados, quantos resultados servem de fato?”

*O que gostaria de saber sobre o plano gratuito?* “Quanto processamento e espaço gastamos por ZIP íntegro, inclusive com quem abandona a tela? Compare uma rodada normal com uma que precise repetir trabalho. Se não houver custo unitário medido, diga o que ainda falta.”

*Uma biblioteca faria você investir?* “Posso imaginar uma vantagem para uma escola que volta toda semana. Primeiro eu testaria uma segunda extração no mesmo dia. Não preciso assistir às aulas para tomar essa decisão.”

**Condição que derruba a tese.** Perder um aceite, precisar remontar manualmente um protocolo, não explicar a capacidade ou contar resultados errados como sucesso. Avaliar CA-10 e CA-17. Mostrar somente dados agregados de ensaio. O preço ilustrativo dos planos não é receita observada.

## Usuários potenciais

Os cinco perfis têm entrevistas de aprofundamento, situações de exceção e histórias visuais próprias. A idade ajuda a diversificar o recrutamento futuro. Familiaridade, equipamento, tempo disponível, uso de teclado e conexão são dimensões independentes. Nenhuma permissão ou suposição de habilidade depende da idade.

| Entrevista | Situação apresentada no segundo encontro | Pergunta que distingue alternativas | Jornada |
|---|---|---|---|
| [E1 · Lia, 43](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e1) | Selecionar imagens de uma aula longa e voltar depois | Dá para corrigir o excesso sem pagar ou retransmitir? | [J-01](levantamento-de-requisitos.md#j-01) |
| [E2 · Caio, 68](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e2) | Examinar um lance curto e preciso | Uma captura periódica e uma captura central representam o mesmo momento? | [J-02](levantamento-de-requisitos.md#j-02) |
| [E3 · Bia, 19](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e3) | Conciliar a sequência de um celular com uma planilha | O aviso basta para explicar as linhas que ficaram sem imagem nova? | [J-03](levantamento-de-requisitos.md#j-03) |
| [E4 · Rui, 32](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e4) | Terminar o envio ao trocar de rede | Houve aceite ou só o último byte chegou? | [J-04](levantamento-de-requisitos.md#j-04) |
| [E5 · Nara, 56](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e5) | Corrigir uma falha durante o plantão | O que permanece quando o original já foi descartado? | [J-05](levantamento-de-requisitos.md#j-05) |

## Quem compra, quem opera e quem é afetado

### E6 · Helena, 47 anos · coordenação da Escola Travessia

*Quem usaria e quem pagaria?* “A produtora usa, eu respondo pelo orçamento. Se ela clicar para conhecer o Pro, quero que saiba se já assumiu uma despesa.” *Um limite maior resolveria sempre?* “Se só preciso do trecho final, prefiro aprender a recortar. Uma aluna não pode descobrir por tentativa que o valor era aproximado.”

**Consequência.** CA-19 e CA-21. Diferenciar correção, previsão e compra. Testar se Helena identifica o Essencial gratuito e o caráter ilustrativo dos planos ao voltar. Comprar licenças, administrar uma turma e compartilhar pedidos ficam fora.

### E7 · Eva, 41 anos · fundadora e responsável pelo produto

*O que está vendendo na segunda apresentação?* “O resultado que a Joana consegue obter sem mim. Se a confirmação desaparecer, quero que ela encontre o pedido antes de pagar o custo de outro envio.” *Se só houver tempo para uma prova adicional?* “Prefiro ver a recuperação com a fila parada a uma página de planos que aceite dinheiro sem termos medido a capacidade.”

**Consequência.** A prova de recuperação entra em F1. A comparação de planos continua obrigatória em F2. A ordem dos opcionais vem da decisão de produto, não destas falas.

### E8 · Cris, 27 anos · suporte

*Como atenderia ‘sumiu meu vídeo’?* “Pergunto se a pessoa tem referência ou protocolo e o que aparece quando volta. Não quero receber o vídeo por e-mail.” *Se disser que chegou a 100%?* “Preciso saber de qual etapa. Se for envio ainda posso não ter um pedido. Se for a extração concluída, quero conferir a validade do ZIP.”

**Consequência.** UC-06, 08 e 11. Usar dois cartões com 100% em etapas diferentes. O atendimento orienta a pessoa a consultar sua própria conta. Sem sessão de suporte no histórico alheio.

### E9 · Davi, 35 anos · operação e custos

*O que faria durante uma fila parada?* “Verifico se quem já recebeu protocolo está protegido e quanto disco sobra para o próximo envio. Não posso liberar uma versão que um extrator ainda lê.” *E se a fila voltar com resultados atrasados?* “Quero identificar a tentativa vigente e reconciliar cada aceite. Não adianta o total bater se os arquivos estiverem trocados.”

**Consequência.** Testar CA-09, 10, 13, 16 e 17. Medir bytes ocupados, espera, repetição e recuperação. Reservar capacidade antes do aceite. A prova interna usa identificadores sintéticos. O resumo para os investidores é agregado.

### E10 · Sol, 45 anos · segurança e privacidade

*Como trataria um original que poderia ser útil amanhã?* “Voltar à mesma escolha e autorizar outro uso são decisões diferentes. Mostre a data final e permita desistir.” *Basta tirar da lista?* “Depois de restaurar uma cópia antiga vou procurar justamente o que foi revogado. Se reaparecer, a exclusão falhou.”

**Consequência.** CA-08, 15, 16 e 20. Em F3, revogar antes do próximo aceite. Em F5, bloquear acesso restaurado até reconciliar as exclusões. O administrador do ambiente não recebe um papel de visualização de conteúdo no produto.

### E11 · Ivo, 60 anos · engenharia de mídia

*Duas imagens iguais são redundantes?* “Uma câmera parada pode exibir quadros distintos de mesma aparência. Identifique qual quadro estava em exibição no instante pedido.” *E se um quadro estiver ilegível?* “Uma omissão explicável tem identidade de origem. Uma falha de leitura não prova repetição.”

**Consequência.** CA-05 e CA-18. Testar tanto uma cena imóvel com quadros distintos quanto uma fonte variável com o mesmo quadro em vários instantes. Manter a grade de tempo. Em P-06 contar os arquivos efetivos antes de dimensionar a numeração.

### E12 · Cora, 29 anos · qualidade e acessibilidade

*Que parte do controle deslizante tentaria quebrar?* “Preciso chegar a um terço por teclado e entender por que o botão continua bloqueado depois de eu corrigir só um erro.” *Como confere o status automático?* “Abro outro pedido enquanto o primeiro muda. Verifico se consigo terminar a leitura, sem perder o foco nem ouvir cada percentual repetidamente.”

**Consequência.** Repetir CA-07, 19 e 21 com teclado, ampliação e tela estreita. Observar o foco e os anúncios com tecnologia assistiva. Uma automação que lê texto não comprova acessibilidade.

### E13 · Tomás, 24 anos · instrutor que aparece no vídeo

*Você entraria na ferramenta?* “Não necessariamente. A gravação é minha aula, mas quem escolhe as imagens é a produtora.” *O que o preocuparia?* “Que o original ficasse guardado para sempre por conveniência ou que meu nome aparecesse no e-mail de suporte.”

**Consequência.** Tratar a pessoa retratada como parte afetada, sem lhe atribuir uma conta. Usar somente mídias sintéticas no ensaio. A autorização do titular para reuso técnico não resolve direitos de terceiros. Avaliar a permissão sobre o material e o canal de atendimento antes de qualquer piloto externo.

## J-06

### A jornada da rodada

[História HD-06 no Egon](../arquitetura/domain-storytelling/README.md#hd-06) · [Roteiro de demonstração](../planejamento/fase5/entrega.md#roteiro-da-banca)

| Momento | Ação e expectativa | Evidência ou motivo para interromper |
|---|---|---|
| Abertura | Eva explica o perfil curto e demonstra o uso simultâneo. Joana ainda desconfia da dependência de um operador. | Identificar versão, ambiente e mídia de controle. Não confundir os 14 s do protótipo com uma previsão de serviço. |
| Uso independente | Joana envia dois clipes sintéticos homônimos, fecha a aba, volta e baixa ambos. | Dois IDs distintos, dois ZIPs privados, marcas corretas e sobreposição comprovada. Troca de arquivos interrompe a rodada. |
| Contraprova | Joana testa a conta B. Davi interrompe o consumidor em uma rodada separada e injeta uma falha na seguinte. | A conta B não lê A. Reconciliar 20 de 20 na recuperação e 19 ZIPs mais uma falha avisada no ensaio misto. |
| Diligência | Davi mostra a Miguel o relatório sem mídias, vínculos de pessoas ou dados individuais. | Separar custo da tentativa, custo do resultado íntegro e espaço de originais em espera. Indicar medições ausentes e a capacidade ainda não demonstrada. |
| Deliberação | Miguel compara recuperação e uso de recursos com Joana. Ela devolve a Eva um parecer sobre testar o piloto. | Adiar se houver perda, acesso alheio ou capacidade desconhecida. Mesmo com os testes aprovados, ponderar o piloto em decisão externa. Não há aporte presumido. |

**Como montar o relatório.** Mostrar por rodada a quantidade de intenções válidas, aceites distintos, ZIPs íntegros do titular certo, falhas avisadas, pendências, tentativas, tempos de fila e recuperação, CPU em segundos, armazenamento em GB·h e bytes transferidos. Dividir os recursos totais, inclusive falhas e repetições, pela quantidade de ZIPs corretos. Com zero ZIPs corretos declarar a razão indefinida. Sem preços contratados, apresentar unidades físicas. Não inferir margem de R$ 29,90 ou R$ 59,90. Para F3 comparar bytes de reenvio evitados com GB·h adicionais. Um uso opcional que prejudique o pico é motivo para recuar.

## Como confrontar as hipóteses

| Divergência | Decisão de trabalho | O que faria rever |
|---|---|---|
| Lia quer retomar. Sol quer descarte. | P-02 preserva a mesma intenção por 24 h após análise. F3 requer consentimento separado. | Pessoas tentando novos trechos após o prazo, custo de espera incompatível ou dificuldade de revogar. |
| Bia quer conferir cada segundo. Ivo evita duplicatas de origem. | P-01 informa as omissões. F4 só acrescenta o mapa se o aviso não bastar. | Pedir que Bia associe a terceira linha de A, A, A, C ao arquivo certo sem ajuda. |
| Helena quer previsibilidade. Miguel quer saber o custo. | F2 mostra limites e registra ensaios. F5 depende de dados sobre retorno após 24 h. | Retorno frequente em dias diferentes e custo medido compatível com guarda e exclusão. |
| Joana quer autonomia. Cris não deve ver material de clientes. | A própria pessoa recupera estado e ajustes. Avisos contêm uma orientação segura. | Em sessão observada, alguém precisa entregar senha, vídeo ou acesso remoto para resolver o caso. |

**Próxima pesquisa.** Recrutar voluntários adultos em faixas de 18–24, 25–39, 40–59 e 60+, variando experiência e equipamento. Incluir quem usa teclado e leitor de tela, quem trabalha em rede intermitente, quem compra e quem opera. Ouvir pessoas afetadas e potenciais financiadores separadamente da equipe. Começar pela última tarefa real, pedir que façam a tarefa sem instrução e só depois mostrar as alternativas. Não apresentar as falas fictícias aos participantes. Registrar por código a tarefa, o resultado previsto, o observado, ajuda necessária, evidência autorizada e hipótese refutada. Separar observação de interpretação. Sem consentimento para registrar, não gravar. Levar os contraexemplos à [revisão de produto](fase5/refinamento.md#como-mudar-uma-decisão).
