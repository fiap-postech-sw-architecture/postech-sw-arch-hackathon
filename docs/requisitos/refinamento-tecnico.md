# Refinamento técnico do FIAPX Frames

[Requisitos](README.md) · [PRD](prd.md) · [Jornadas](levantamento-de-requisitos.md) · [Casos de uso](../planejamento/fase5/casos-de-uso.md) · [Carteira de trabalho](../planejamento/fase5/plano.md#carteira-de-trabalho)

A [fase 1](https://github.com/fiap-postech-sw-architecture/postech-sw-arch-p1/blob/a98ec2e7cb2785e98c42de381d4400a7ca4faf6a/docs/requisitos/refinamento-tecnico.md) ligou a jornada da pessoa ao desenho técnico, às provas de conceito e à estimativa. Aqui, o exemplo de controle é uma pessoa que envia dois vídeos com o mesmo nome, perde uma resposta e volta para identificar o ZIP de cada um. Uma tela com duas barras de progresso pode esconder perda, troca ou processamento em série. Cada etapa abaixo indica o que observar além da tela.

As [decisões P-01 a P-06](fase5/refinamento.md) e o [corte entre fases do produto](../planejamento/fase5/roadmap.md) orientam o refinamento. Os contratos e a arquitetura estão propostos para revisão. E0 é o protótipo de interação. F1 e F2 exigem demonstrações na aplicação real.

## 1. Refinamento da jornada

Cada linha destaca apenas os cenários que expõem o risco técnico em discussão. O [PRD](prd.md#histórias-obrigatórias) reúne os critérios completos por história.

| História e jornada | Pergunta do titular | Responsabilidade e prova técnica |
|---|---|---|
| [US-001](prd.md#us-001) · J-05 | Quem verá minha tela depois que eu sair? | Identidade autentica. Pedidos vincula a conta ao emissor e sujeito. Revogar a sessão e descartar uma resposta que chegar após a troca. CA-01, CA-08, CA-20. |
| [US-002](prd.md#us-002) · J-01 | Dá para decidir antes de enviar a aula inteira? | A interface tenta identificar a faixa de vídeo. Se faltar informação, pedir autorização para transferir e analisar. Extração verifica a versão recebida. Recusar só áudio, extensão falsa e entrada fora do perfil. CA-03, CA-04. |
| [US-003](prd.md#us-003) · J-02, J-03 | Uma foto vai representar o início ou o meio? | Comparar tempo exato e ordinal de apresentação, inclusive em cadência variável. Limitar o controle e o campo manual. Distinguir omissão informativa de incerteza que precisa de confirmação. CA-05, CA-18, CA-19. |
| [US-004](prd.md#us-004) · J-01 | Posso comparar o Max e voltar sem pagar? | A mesma sessão conserva o rascunho. O convite exige previsão acima do teto. “Em breve” não contrata nem transfere mídia. CA-21. |
| [US-005](prd.md#us-005) · J-04 | Se a barra chegou ao fim, ganhei um protocolo? | Separar a confirmação de bytes, o fechamento do original e a transação do aceite. Simular queda imediatamente antes e depois do compromisso durável. CA-02, CA-11. |
| [US-006](prd.md#us-006) · J-04 | Preciso transferir tudo de novo? | Consultar a referência pela conta. Durante a transferência, verificar partes antes de retomar. Em escolha pendente, reabrir a revisão ativa dentro do prazo. Após o aceite, recuperar o mesmo protocolo. CA-11, CA-16, CA-20. |
| [US-007](prd.md#us-007) · J-03, J-06 | Duas extrações juntas podem misturar imagens? | Pedidos reserva a vaga e controla a geração. Extração grava saída privada por tentativa. Conferir intervalo de execução, origem, nomes, bytes e quantidade antes de publicar. CA-05, CA-06, CA-09, CA-10, CA-13. |
| [US-008](prd.md#us-008) · J-05 | Qual dos dois pedidos terminou? | Ordenar por aceite. Atualizar pelo protocolo e versão na conta vigente. Expor pendências separadas, sem contá-las como pedidos. CA-07, CA-09, CA-20. |
| [US-009](prd.md#us-009) · J-02 | Até quando posso baixar de novo? | Pedidos confere conta, resultado e prazo por abertura. Testar link alheio, indisponibilidade temporária e vencimento exato. CA-08, CA-15. |
| [US-010](prd.md#us-010) · J-05 | Como vou saber da falha e tentar outro corte? | A falha grava também a obrigação de aviso. Repetir o contato com o mesmo ID lógico. Para corrigir, revalidar parâmetros em outro arquivo e abrir outra intenção. CA-12, CA-14. |
| [US-011](prd.md#us-011) · J-05 | O vídeo continua guardado depois que o link some? | Comparar a autorização no servidor com o inventário de versões e partes. Proteger trabalho em curso e demonstrar a remoção da cópia sem uso. CA-15, CA-16. |

Na [jornada J-06](cenario-e-entrevistas.md#j-06), Joana usa a conta comum. Davi mede vazão e recuperação. Miguel recebe somente agregados do ensaio. CA-17 mede o efeito de variar o número de extratores. A sobreposição observada em CA-09 prova concorrência, sem quantificar ganho de escala.

## 2. Spikes e provas de conceito

Antes de iniciar um experimento, a dupla escolhe a entrada, o tempo que pode gastar, a saída observável e a decisão que tomará se o teste falhar. Ao encerrar, registrar revisão, ferramenta, ambiente, comando e resultado com mídia sintética. Sem evidência suficiente, deixar a pergunta em aberto.

### O que já pode ser inspecionado localmente

| Artefato | O que permite verificar | O que falta demonstrar |
|---|---|---|
| [Protótipo navegável](../prototipos/fiap-x.html) e [roteiro de jornadas](../../tests/e2e_ui/jornadas.md) | Troca de vídeo, estimativa, impedimentos, planos e status com dados simulados | Upload real, identidade, acessibilidade com pessoas, concorrência, recuperação e fidelidade do ZIP |
| [Quadros variáveis](../prototipos/quadros-variaveis.html) e [ensaio de seleção](../planejamento/fase5/midia.md#prova-local-de-duas-decisões) | Comparar ordinais previstos e omissões numa linha do tempo conhecida. A, A, A e C resultam em A e C. | Ler uma faixa real com apresentação irregular, construir o índice e obter os mesmos ordinais na prévia e na saída |
| [Ensaio de ZIP64](../planejamento/fase5/midia.md#prova-local-de-duas-decisões) | O ensaio documentado com 65.536 PNGs sintéticos de 1 × 1 pixel registrou 12.517.474 bytes e fim ZIP64 | Fechar o fluxo em armazenamento privado, validar os clientes de abertura, conferir a fronteira de 4 GB e medir memória |

### O que testar no caminho até F2

| Questão e cartão | Menor experimento que informa a decisão | Se não passar |
|---|---|---|
| O decodificador preserva os instantes? E1.3 | MP4 de 3 s a 30 FPS, marcas nos quadros 0, 30 e 60, marcas diferentes nos vizinhos. Abrir PNGs por um verificador independente. Iniciar uma leitura longa para procurar consumo crescente. | Rever base de tempo, faixa e orientação. Não aprovar por contagem. |
| O primeiro aceite sobrevive sem broker? E1.4 e E4.1a | Interromper o despacho depois da análise. Perder a resposta ao navegador. Reiniciar e consultar a referência antes de repetir. Exigir um único trabalho recuperável. | Verificar o compromisso entre pedido, custódia do original e trabalho durável. Reavaliar a alternativa de arquitetura no [ADR-044](../arquitetura/adr/fase5/044-servicos.md). |
| Pode haver dois vencedores? E4.2 | Substituir a execução sem avanço, injetar retorno atrasado antes da próxima varredura e conferir a versão publicada. Repetir com falha tardia. | Revisar a verificação de vigência sob trava na escrita. Uma segunda publicação ou aviso indevido impede concluir F1. |
| O aviso sobrevive ao canal parado? E4.3 | Persistir a falha, interromper o serviço, reentregar o evento e restaurar o canal antes e depois do vencimento em rodadas separadas. | Conferir saída durável de Pedidos e deduplicação de Avisos. Impedir contato vencido. |
| O ajuste respeita a fonte? E2.1 e E2.2 | Variar o trecho, tentar taxa superior à fonte por teclado e comparar o índice do servidor com a prévia. Combinar omissões e previsão incerta. | Exigir revisão ao divergir, invalidar autorizações antigas e corrigir o cálculo antes de ampliar formatos. |
| Cabe no perfil longo? E5.1 e E5.2b | Dois originais de 2 h em paralelo a `1/3`. Conferir cada um dos 2.400 PNGs por ZIP. Medir recursos e retenção. Em ensaio próprio, comparar duas e quatro réplicas com pelo menos duas contas. | Identificar o recurso limitante e repetir. Se o perfil permanecer inviável, reabrir a decisão antes de anunciá-lo. Suspender opcionais. |

## 3. Desenho da arquitetura

O [C4](../arquitetura/c4/README.md) detalha o que roda separadamente. O quadro abaixo acompanha as dependências dentro de cada serviço. A aplicação conhece as portas. Os adaptadores implementam essas portas e traduzem os contratos técnicos.

```mermaid
flowchart TB
    H["Interfaces · HTTP, consumidor ou agendador"] --> A["Aplicação · caso de uso"]
    A --> D["Domínio · transições e invariantes"]
    A --> P["Portas · persistência, relógio e integrações"]
    I["Infraestrutura · adaptadores"] --> P
    I --> D
    D --> X["Exemplos · Envio, Pedido ou AvisoDeFalha"]
```

| Fronteira | Contrato de trabalho | O que testar entre as partes |
|---|---|---|
| Navegador e Pedidos | [HTTP](../api/README.md) e [OpenAPI](../api/openapi.yaml) | Verificar titular, referência, revisão, confirmação de risco e erro de posse. Uma resposta da conta anterior nunca atualiza uma sessão nova. |
| Pedidos e Extração | [Mensageria e API interna](../api/mensageria.md) | `InspecionarEnvio` e `ExtrairImagens` são comandos. Pedidos valida posse, geração e manifesto. Testar duplicidade, reordenação e retorno de execução antiga. |
| Pedidos e Avisos | [Fluxo de recuperação](../arquitetura/event-storming/fluxo-2-recuperacao-e-descarte.md) | `PedidoFalhouEvent` origina a mensagem de falha. `AvisoConfirmadoEvent` provoca confirmação por HTTP interno. A entrega não muda o desfecho. |
| Domínio e armazenamento | [Modelo de domínio](../arquitetura/modelo-dominio.md) | No aceite, transferir custódia de `Envio` para `Pedido` na mesma transação. Na limpeza, conferir que o original nunca desaparece de um pedido em andamento. |

Conferir a [oficina em dez passos](../arquitetura/event-storming/workshop-event-storming.md), o [mapa de contextos](../arquitetura/mapa-contextos.md) e a [RFC-005](../arquitetura/rfc/fase5/rfc-005-frames.md) ao mudar uma fronteira. Um fato do domínio precisa de consumidor externo identificado para se tornar uma mensagem de integração.

## 4. Requisitos técnicos da solução

| Tópico | Aplicação e evidência |
|---|---|
| Descrição | Entregar um ZIP privado do vídeo certo, inclusive com espera, interrupção e múltiplas contas. Reconciliar da intenção ao desfecho. |
| Tecnologias | A [proposta de stack](../arquitetura/README.md#stack-recomendada) detalha navegador, Python, banco, mensageria, mídia e objetos. Validar versões de bibliotecas nativas na imagem candidata. |
| Integrações | Separar as três responsabilidades da aplicação e o provedor de identidade. Manter os contratos versionados e exercitar um consumidor de versão anterior. |
| Estratégia | F1 prova o perfil curto completo diante de falhas. F2 amplia a mídia e fecha a experiência do protótipo. O [roadmap](../planejamento/fase5/roadmap.md) define as saídas. |
| Segurança | Usar duas contas, mídia sintética e caixa de teste. Verificar acesso direto, troca de sessão, descarte e ausência de dados pessoais conforme o [modelo de ameaças](../seguranca/README.md). |
| Persistência e escala | RNF-001 e RNF-002. Demonstrar reinício com estado recuperável, medir vazão e acompanhar fila e espaço no [plano de operação](../operacao/README.md). |
| Testes | RNF-004. Usar a [matriz por cenário](../qualidade/estrategia-testes.md#matriz-por-cenário), com dados de referência independentes do extrator e resultados negativos. |
| Documentação e versão | RNF-003. Ligar PR, revisão do GitHub, decisões, contrato e evidências. Toda alteração na `main` passa por PR. |
| Implantação | RNF-005. Reaplicar o script de criação em ambiente isolado. Demonstrar um bloqueio e uma promoção bem-sucedida da revisão candidata conforme o [roteiro de entrega](../planejamento/fase5/entrega.md). |
| Critérios de aceite | F2 exige CA-01 a CA-21 e os cinco RNFs. Ver [cenários](fase5/cenarios-de-aceite.md) e [condições para iniciar e concluir](dor-dod.md). |

## 5. Estimativas e dependências

### Planning Poker

Proposta para a primeira rodada da equipe. Estimar separadamente os recortes de cada fase. Cada participante escolhe um valor de Fibonacci em silêncio, os extremos expõem as premissas e o grupo revota após tornar os riscos explícitos. Para a discussão inicial, a [carteira](../planejamento/fase5/plano.md#carteira-de-trabalho) registra porte relativo P, M ou G. Nenhuma votação ocorreu. Cada cartão G precisa de uma prova ou divisão antes do compromisso. Os pontos não representam horas.

| Recorte para estimar | Porte inicial | Dependência que muda a estimativa |
|---|---|---|
| Login isolado e retorno ao histórico | M | E1.1 fornece o ambiente para ligar duas contas em E1.2. A prova de acesso cruzado a ZIP depende da integração E1.4. |
| Primeiro ZIP com aceite recuperável | G | Executar E1.2 e E1.3 em paralelo após E1.1. E1.4 integra as duas provas. |
| Recuperação e isolamento em F1 | G | E4.1a, E4.2, E4.3, E4.4a e E5.2a precisam funcionar em conjunto para repetir pico, aviso e descarte com o perfil curto. |
| Trecho, frequência e incerteza | M | E2.1 valida o cálculo. E2.2 precisa também da prévia reconciliada com o servidor. |
| Comparação de planos | P | E3.1 depende de E2.2 para provar a conservação do rascunho e a condição do convite. |
| Retomada completa e ajuste de falha | G | Integrar E4.1b e E4.4b às escolhas de F2. Confrontar arquivos e revisões em duas abas. |
| Formatos, capacidade e entrega | G | E5.1 e E5.2b precisam de recursos e uma janela de medição. Só fechar E5.3 após regressão e reprodução em ambiente limpo. |

Um recorte com mais de um cartão resume a incerteza da integração. A carteira guarda os responsáveis, os pré-requisitos de cada cartão e a ordem de trabalho. Estimar os opcionais separadamente apenas se F2 estiver pronta e houver tempo de repetir as provas afetadas.

### Monte Carlo

Ainda não há uma série de tempos de ciclo de cartões comparáveis deste produto que sustente uma previsão de calendário. Registrar início, conclusão, bloqueio e retrabalho por cartão. Quando houver amostra suficiente, simular com a vazão observada, preservar as dependências e separar o tempo de integração e demonstração. Até lá, apresentar disponibilidade real, riscos e entregas concluídas, sem atribuir datas ou probabilidades fictícias.
