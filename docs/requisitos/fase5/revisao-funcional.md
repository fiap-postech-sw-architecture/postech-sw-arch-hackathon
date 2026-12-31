# Revisão funcional do FIAP X · 27/12/2026

> [Requisitos](../README.md) · [Especificação v0.3](especificacao-funcional.md) · [Cenários de aceite](cenarios-de-aceite.md)

> Atualização de 30/12/2026. Para trecho, frequência, limites, retomada, progresso e planos, prevalece o [design funcional](design-funcional.md#mudanças-na-v03). Os valores de 100 MiB, 120 s e 240 PNGs são hipóteses anteriores.

A [engenharia reversa](gap-analysis-fase-5.md) parte das páginas 2 a 4 do [enunciado](desafio-tech-fase-5.md) e do protótipo entregue pela FIAP. A revisão confrontou a especificação v0.2 com essas fontes. A análise reuniu três perspectivas independentes, de produto, vídeo e confiabilidade. O objetivo foi encontrar casos em que os testes pudessem passar mesmo com imagens trocadas, pedidos perdidos ou dados expostos a outra conta.

## O que preservar

Manter o envio pelo navegador, as sete extensões do protótipo, os PNGs numerados, a confirmação na tela com contagem e link, a lista de resultados e o download repetido. O histórico passa a pertencer à conta autenticada. A taxa configurável por pedido, inclusive `1/3`, é uma decisão de produto. O protótipo fixa `fps=1`.

## Correções e motivos

A prioridade alta indica risco para o resultado, o acesso ou a recuperação de um pedido. A média indica uma lacuna de compatibilidade, clareza ou comprovação.

| Prioridade | Problema da v0.2 | Decisão e como conferir |
|---|---|---|
| Alta | O último vídeo a terminar podia substituir a mensagem de outro de mesmo nome. | Vincular estado, contagem, aviso e link ao pedido. Inverter a ordem das conclusões na mesma tela e repetir com uma falha. CA-09. |
| Alta | Uma confirmação perdida parecia uma recusa. Duas transmissões podiam disputar o primeiro aceite. | Separar a situação da transferência do estado do pedido. Ao repetir com a mesma referência, só um aceite prevalece, inclusive quando há conflito de conteúdo ou taxa. Uma nova referência confirmada pode criar outro pedido. CA-11 e CA-20. |
| Alta | A resposta de uma conta podia aparecer após a entrada de outra no mesmo navegador. | Vincular a exibição à sessão vigente. Conferir referências, respostas tardias, total de ZIPs e links na troca de conta. CA-08 e CA-20. |
| Alta | Uma duração curta ainda permitia solicitar milhões de imagens. | Distinguir a sintaxe da taxa do volume de saída. Testar 240 e 241 imagens previstas, com explicação do excesso e nenhum arquivo parcial. CA-18 e CA-19. |
| Alta | A conferência de quantidade e ordem podia aceitar o quadro errado. | Verificar a imagem em exibição no instante exato com taxa variável na origem e extração a `7/3`. Usar marcas distintas para cada vídeo. CA-05, CA-09 e CA-18. |
| Alta | A tentativa anterior podia encerrar o pedido enquanto outra ainda trabalhava. | Só a tentativa vigente pode publicar um resultado ou disparar um aviso. Testar atrasos antes e depois do desfecho, inclusive após reinício. CA-13. |
| Média | A correção da proporção dos pixels podia ampliar ou distorcer a saída. | Validar a matriz decodificada e ajustar a imagem dentro das dimensões orientadas. Conferir proporção com duas entradas de pixels não quadrados e rotação de 90°. CA-04. |
| Média | Uma contagem correta podia esconder nome duplicado ou arquivo extra no ZIP. | Conferir o conteúdo integral antes da publicação e validar a sequência do vídeo original após recuperação. CA-02 e CA-06. |
| Média | Cópias de envios repetidos e interrupções antes do primeiro aviso não tinham verificação própria. | Descartar a cópia excedente sem excluir o original em uso nem renovar prazos. Recuperar o aviso pendente uma única vez como evento lógico. CA-14 a CA-16. |
| Média | Dois ensaios de pico ou escala podiam usar cargas diferentes. | Fixar a distribuição temporal, comparar identificadores e conteúdo. Medir o mesmo lote em duas capacidades. Separar os ensaios das obrigações da FIAP. CA-10 e CA-17. |

## Alternativas consideradas

- **Limitar a taxa a duas imagens por segundo.** Descartado. Um vídeo de 60 s a 4 imagens por segundo gera o mesmo número de imagens que 120 s a 2. O teto por pedido preserva a liberdade de escolha para vídeos curtos.
- **Aceitar só MP4.** Descartado. A apresentação pode usar MP4/H.264, mas o protótipo também admite outras seis extensões. Os pares de homologação são exemplos de cobertura. O código não comprova suporte a todos os codecs.
- **Copiar as rotas e o JSON do protótipo.** Sem exigência de compatibilidade literal. Preservar os nomes dos PNGs no ZIP e o total de resultados vigentes da conta. O inventário global exporia dados de outras pessoas.
- **Inferir conclusão pela presença de um ZIP ou por um código HTTP de sucesso.** Descartado. A [engenharia reversa](gap-analysis-fase-5.md#o-que-o-protótipo-oferece) mostra que o arquivo pode estar em construção e que uma resposta 200 pode relatar falha.
- **Usar cinco minutos sem novos PNGs para declarar travamento.** Descartado. Uma taxa de extração baixa pode produzir poucos PNGs enquanto a leitura avança. O ensaio considera o progresso de cada etapa e reserva tempo para recuperação.

## O que ainda precisa de evidência

O teto de **240 imagens** acomoda o maior exemplo de duração a duas imagens por segundo. Só os pixels de 240 imagens de 1.920 × 1.080 em RGB de 8 bits correspondem a cerca de 1,39 GiB antes de compressão. Essa conta não estima o tamanho final do ZIP nem o pico de memória. Medir duas extrações simultâneas com conteúdo variado antes de fixar o teto.

Os limites de entrada, os tempos de recuperação, o perfil de carga, a retenção e o canal de aviso continuam como propostas no [quadro de decisões](especificacao-funcional.md#decisões-para-validar-antes-do-planejamento). O acordo sobre os critérios de teste não substitui a validação dos limites pela equipe. A revisão foi documental, com conferência aritmética dos exemplos. O desempenho e o comportamento executável ainda não foram testados.
