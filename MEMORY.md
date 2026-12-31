# Project Memory -- postech-sw-arch-hackathon

<!-- last-consolidated: 2026-12-30 -->

## Recent decisions

- 2026-12-31 - [Corte aprovado](docs/planejamento/fase5/roadmap.md). F1 entrega o fluxo curto, paralelismo, pico, recuperação, aviso e CI/CD. F2 completa a experiência e provas de capacidade. Opcionais em ordem de prioridade, reuso por adesão, mapa, biblioteca. A execução e o detalhamento aguardam revisão.
- 2026-12-31 - [P-02 a P-06 aprovadas](docs/requisitos/fase5/refinamento.md). Retomar a mesma intenção até 24 h após a análise. Previsão incerta exige confirmação e excesso bloqueia. Ajustar requer nova escolha do arquivo. Análise em até 2 h. Numeração uniforme e ZIP64 se necessário.
- 2026-12-31 - Seguir o [levantamento no modelo da fase 1](docs/requisitos/README.md#descoberta-e-refinamento). Investidores e entrevistas são fictícios. Validar as histórias editáveis no Egon e manter os SVGs legíveis. Os [testes de jornadas](tests/e2e_ui/jornadas.md) cobrem a demonstração local.

- 2026-12-31 - [P-01 aprovada](docs/requisitos/fase5/refinamento.md#p-01). Salvar o mesmo quadro de origem uma só vez e avisar quantas capturas foram puladas na prévia e no pedido, sem pedir confirmação. Preservar quadros distintos de aparência idêntica. P-02 a P-06 seguem em avaliação.

- 2026-12-30 - O [planejamento](docs/planejamento/fase5/README.md) parte da entrega 0 aprovada no PR 3. Três serviços no mesmo repositório são uma proposta. Conferir P-01 a P-06 antes de mudar o comportamento da interface. Entrevistas e vídeos de controle são sintéticos.
- 2026-12-30 - O cabeçalho identifica a equipe PytStop entre “Meus pedidos” e o seletor de tema. A engrenagem e as duas serpentes das fases anteriores usam o rosa e os tons neutros do FIAPX Frames.
- 2026-12-30 - Essencial é gratuito. Na [comparação de planos](docs/requisitos/fase5/design-funcional.md#planos-e-limites), as mensalidades de Pro (R$ 29,90) e Max (R$ 59,90) são ilustrativas. Ambos permanecem em “Em breve”, sem cobrança.
- 2026-12-30 - O produto se chama FIAPX Frames. Preservar “FIAP X” nas referências à empresa do enunciado e ao projeto-base. Na assinatura da interface, o [ícone](docs/prototipos/fiapx-frames.svg) vem à esquerda de FIAPX, com o X em destaque e Frames à direita.
- 2026-12-30 - No [protótipo](docs/prototipos/fiap-x.html), desabilitar “Extrair imagens” com trecho ou taxa inválidos ou previsão acima de 4 GB. Reativar após a correção de todos os impedimentos. Conferir o volume real antes de publicar o ZIP na aplicação.
- 2026-12-30 - O [catálogo da demonstração](docs/requisitos/fase5/design-funcional.md#teste-local-da-interface) substitui o seletor manual de FPS. “Extrair imagens” abre o status automático por pedido. O plano aparece no cabeçalho. Exibir o convite de upgrade somente acima do limite estimado. O ZIP local contém miniaturas de exemplo.
- 2026-12-30 - Seguir o [design por entregas](docs/requisitos/fase5/design-funcional.md) para a seleção de trecho e frequência. Vídeo inteiro por padrão. A captura central é distinta de uma única captura por taxa periódica. O [protótipo](docs/prototipos/fiap-x.html) simula o envio e a comparação de planos. Pro e Max levam a “Em breve”, sem ativação.
- 2026-12-30 - Ensaiar o original de até 2 h, 5 GB e Full HD. Substituir a hipótese de 240 PNGs por um ZIP de até 4 GB decimais. A previsão orienta a escolha. O tamanho real determina a publicação.
- 2026-12-30 - O Hackathon FIAP X é a fase 5. Os documentos públicos estão em [Requisitos](docs/requisitos/README.md). O enunciado está em Markdown. PDFs, apostilas, fichamentos de aula e o ZIP do protótipo ficam fora do repositório público.
- 2026-12-27 - Preservar as [funções do protótipo](docs/requisitos/fase5/gap-analysis-fase-5.md#o-que-já-existe-e-o-que-fica-para-depois) e aceitar uma [taxa de extração por envio](docs/requisitos/fase5/especificacao-funcional.md#rn-004--regra-de-amostragem), inclusive frações como `1/3`.
- 2026-12-26 - Validar a especificação funcional antes de definir a arquitetura e planejar a implementação.

## Discovered conventions

- 2026-12-30 - Toda mudança na `main` exige pull request, inclusive documentação e configurações. Nunca fazer push direto. Resolver os comentários de revisão, verificar os testes aplicáveis e aguardar autorização para o squash merge.

## Gotchas

- 2026-12-30 - A [apresentação](docs/requisitos/fase5/desafio-tech-fase-5.md#apresentação) tem limite de 10 minutos. Os [entregáveis](docs/requisitos/fase5/desafio-tech-fase-5.md#entregáveis) incluem o script de criação do banco ou dos demais recursos.
- 2026-12-27 - A [revisão funcional](docs/requisitos/fase5/revisao-funcional.md) trata os 240 PNGs por pedido, nove algarismos por termo da taxa e 60 s sem avanço como hipóteses para ensaios.

## Tech debt / TODO

- 2026-12-30 - Validar quadros repetidos em FPS variável e medir consumo de espaço, duração e recuperação com dois vídeos de 2 h. A demonstração local usa dados fictícios.
- 2026-12-30 - Validar o [quadro de decisões](docs/requisitos/fase5/especificacao-funcional.md#decisões-para-validar-antes-do-planejamento) antes de fechar o escopo.

## Review lessons

- 2026-12-31 - Testar um trecho variável com máximo abaixo de 1/s. Consultar o teto por leitura sem sobrescrever a seleção ou alterar a revisão. Na expiração do histórico, bloquear candidatos antigos ainda abertos para evitar recriação de pedido.

- 2026-12-31 - Conferir a grade de instantes separadamente dos PNGs. No [exemplo variável](docs/prototipos/fiap-x.html#variavel) a 2/s, quatro instantes selecionam os quadros 0, 0, 0 e 2. A estimativa usa dois PNGs. O segundo arquivo recebe o quadro 2 mesmo após duas omissões.

- 2026-12-30 - Em [mídia](docs/planejamento/fase5/midia.md), 65.536 entradas exigiram ZIP64 em apenas 12,5 MB. Em CA-17, usar ao menos duas contas para comparar dois e quatro extratores com teto de dois por conta.
- 2026-12-30 - Medir bytes inéditos mesmo dentro de uma parte lenta. Conferir vigência da execução sob trava em toda operação, inclusive entre duas varreduras do supervisor.
- 2026-12-30 - Acompanhar dois downloads com o status alternando entre pedidos para detectar mensagens trocadas. Em 60 FPS, com taxa `400000001/10000000`, o terceiro PNG deve exibir o quadro 2. Uma tolerância decimal antes da divisão inteira pode antecipar o quadro 3.
- 2026-12-30 - Testar colagem de frações longas antes da simplificação, clique direto com campo inválido e retorno pelo histórico do navegador. Comparar ZIP acima e abaixo do limite com a mesma estimativa.
- 2026-12-27 - Distinguir nova solicitação de repetição e testar o retorno tardio de uma tentativa substituída. No [teste de concorrência](docs/requisitos/fase5/cenarios-de-aceite.md#ca-09--processar-em-paralelo-sem-misturar-vídeos), conferir origem e instante de cada imagem. A contagem sozinha pode ocultar trocas.
