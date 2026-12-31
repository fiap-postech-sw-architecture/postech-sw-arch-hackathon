# RFC de mídia · Qual quadro entra no ZIP

[Planejamento](README.md) · [Design funcional](../../requisitos/fase5/design-funcional.md) · [Regras](../../requisitos/fase5/especificacao-funcional.md) · [Aceite](../../requisitos/fase5/cenarios-de-aceite.md)

Proposta para RF-002 a RF-006, RF-008 a RF-014 e RNF-001, RNF-002 e RNF-004. O [design atualizado](../../requisitos/fase5/design-funcional.md#mudanças-na-v03) prevalece sobre a v0.3. Consultar o [registro de decisões P-01 a P-06](../../requisitos/fase5/refinamento.md) e as [fases do produto](roadmap.md). O alcance é o Essencial. Os planos em “Em breve” não autorizam cargas maiores.

Em um vídeo de 3 s a 30 FPS, pedir uma imagem por segundo significa receber os quadros 0, 30 e 60. Uma solução que entregue 15, 45 e 75 acertou a contagem e errou todas as imagens. O [projeto-base, ER-05 a ER-08](../../requisitos/fase5/gap-analysis-fase-5.md#o-que-o-protótipo-oferece) usa `fps=1`, diretório temporário identificado pelo segundo do relógio e listagem de ZIPs no disco. O [filtro fps](https://ffmpeg.org/ffmpeg-filters.html#fps-1) converte uma cadência por descarte ou duplicação. Trocar apenas o parâmetro deixa sem prova a escolha do quadro, o isolamento e a publicação.

## O que analisar antes de aceitar

1. O navegador mostra o que conhece e identifica os valores provisórios. Se faltarem dados, pede autorização para a transferência. Com o original completo e privado, a análise assíncrona lê a versão imutável, mede os bytes e calcula SHA-256 do conteúdo inteiro em fluxo. O ETag de um objeto multipart [não identifica necessariamente o conteúdo por MD5](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html). Conferir os mesmos bytes em nova tentativa. A referência do envio continua válida durante a análise. A inspeção usa capacidade própria, antes de contar as tentativas do pedido.
2. O adaptador usa `ffprobe` com saída estruturada e campos permitidos. Confere contêiner, índice de faixa, codec, dimensões, rotação, proporção dos pixels, base de tempo e duração da faixa. O decodificador testa as primeiras imagens. [O seletor `V`](https://ffmpeg.org/ffprobe.html#Stream-specifiers) exclui capas. Entre as demais faixas, fixar a primeira reproduzível na ordem do arquivo. Falha posterior nessa faixa não permite trocar silenciosamente de câmera. Áudio e legendas ficam de fora.
3. Verificar o [perfil RN-001](../../requisitos/fase5/especificacao-funcional.md#rn-001--entrada-e-compatibilidade) sem distinguir maiúsculas e minúsculas. Homologar MP4/H.264, MOV/H.264, MKV/H.264, AVI/MPEG-4 Parte 2, WMV/WMV2, FLV/FLV1 e WebM/VP9. Famílias compartilhadas por MOV e MP4 ou por MKV e WebM exigem conferir também os identificadores internos do contêiner. Registrar incompatibilidades por par. Não garantir todos os codecs de cada extensão.
4. Antes do aceite, recusar entrada vazia, múltipla, incompleta ou incompatível, excesso de 5.000.000.000 bytes, 7.200 s ou matriz decodificada com lado maior acima de 1.920 ou menor acima de 1.080. Vale para o original inteiro, mesmo em trecho curto. Revalidar a matriz na decodificação. Dano descoberto depois do aceite segue RF-010 e RF-011. Em CA-04 e CA-12, separar o texto disfarçado descoberto na análise do dano em uma imagem posterior que passou pela inspeção inicial.
5. Devolver a seleção validada com a revisão da análise, os metadados necessários à tela, a quantidade de PNGs, as capturas omitidas, a previsão e os avisos. Divergência da escolha local exige correção antes do aceite. Pedidos fixa versão do original, faixa, linha do tempo, intervalo, modo, taxa reduzida, confirmações, política de limites e versão do algoritmo. Guardar índices grandes em objeto privado por referência. Retomadas usam a mesma versão do algoritmo até o desfecho.

O processo de mídia recebe apenas um arquivo local de nome gerado e uma saída limitada. O supervisor com acesso ao armazenamento prepara a entrada para leitura com acesso aleatório em volume efêmero e aplica cotas de CPU, memória, disco, processos e tempo por etapa. Rodar o decodificador sem credenciais, acesso à rede nem acesso a arquivos de terceiros. Invocar sem shell, com argumentos fixos, [formatos permitidos](https://ffmpeg.org/ffmpeg-formats.html#Format-Options) e [protocolos restritos](https://ffmpeg.org/ffmpeg-protocols.html#Protocol-Options). Bloquear listas de reprodução e referências externas. Só o supervisor conversa com a fila e o armazenamento. Limitar inclusive a saída de diagnóstico e devolver motivos em português sem caminhos nem metadados livres. [Controles de upload da OWASP](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).

## Tempo de reprodução e frequência

Usar PyAV sobre as bibliotecas do FFmpeg para percorrer os quadros na ordem de apresentação. Isolar a integração em um adaptador. Fixar e registrar a versão da imagem, as versões de `ffprobe` e das bibliotecas carregadas por PyAV e os codecs habilitados. Validar a concordância dos dois leitores no conjunto de homologação.

- O instante do quadro é o seu PTS multiplicado por `time_base`, descontando o instante inicial da faixa. Usar frações exatas. Um DTS representa decodificação e pode estar fora da ordem de exibição. Drenar o decodificador no final. [Tempo no PyAV](https://pyav.org/docs/stable/api/time.html) e [leitura e drenagem](https://pyav.org/docs/stable/api/container.html).
- Examinar a sequência de apresentação na pré-análise. Usar os timestamps do índice ou dos [pacotes](https://ffmpeg.org/doxygen/trunk/structAVPacket.html) apenas em perfis testados com correspondência de um quadro exibido por pacote, reordenando por PTS e aplicando as edições da faixa. Nos demais, percorrer os quadros decodificados e descartar os pixels após a inspeção. Processar incrementalmente, com índice compacto em disco. A [taxa indicada pela faixa](https://ffmpeg.org/doxygen/trunk/structAVStream.html) e a média sozinhas não comprovam cadência constante.
- Para cada quadro, usar o intervalo do seu início até o próximo. Somar ao último PTS normalizado a duração de exibição do último quadro. Como a [duração pode ser desconhecida](https://ffmpeg.org/doxygen/trunk/structAVFrame.html), aceitar alternativamente um fim comprovado na mesma linha de tempo da faixa. Se ainda houver PTS ausentes, empates ambíguos, lacunas sem imagem ou fim incerto, propor recusa antes do aceite e orientar reconversão. Não completar com áudio, FPS médio nem último intervalo presumido.
- Se a extração divergir da análise em faixa, duração, ordinal de apresentação escolhido, quantidade de PNGs ou capturas omitidas, abortar a publicação. Classificar incompatibilidade de conteúdo separadamente de indisponibilidade transitória. A pré-análise pode identificar falhas, mas não garante a leitura de todos os blocos do vídeo.

Para o trecho `[a,b)`, validar `0 ≤ a < b ≤ duração`, com o fim exato preservado em clipes fracionários. A API precisa transportar valores exatos, inclusive ao marcar o fim do vídeo inteiro. O modo centro usa um único instante `(a+b)/2`. No modo periódico, a taxa `p/q` define quantos instantes amostrar por segundo. Campo vazio significa `1` no modo periódico. Testar a hipótese de 1 a 9 algarismos por termo antes de reduzir. Recusar zero, sinal, barra extra e decimal. Comparar por multiplicação cruzada com inteiros de precisão suficiente.

| Cálculo | Regra |
|---|---|
| Instantes | `T = ceil((b−a) × p/q)`. No modo centro, `T = 1`. |
| Alvo periódico | `t(k) = a + k × q/p`, com `0 ≤ k < T`. Calcular pelo índice, sem acumular arredondamento. |
| Quadro | Maior índice `i` com `PTS_normalizado(i) ≤ t(k)`. A igualdade pertence ao novo quadro. Se o trecho começa entre dois quadros, o primeiro alvo pode usar um quadro iniciado antes de `a`. |
| Fonte constante | Confirmar o espaçamento exato dos quadros. Impor `p/q ≤ FPS`. Para `30000/1001` FPS, aceitar a fração e recusar 30. Se o padrão exceder o máximo, pedir ajuste. |
| Execução | Avançar uma vez na linha de tempo, mantendo o quadro atual e o seguinte para decidir os alvos. Emitir um PNG na primeira seleção de cada ordinal de apresentação. Os índices nunca diminuem, portanto basta lembrar o último ordinal salvo. Custo linear nos quadros lidos e nos instantes avaliados. |
| Saída | `N = quantidade` de PNGs, `omitidas = T − N`, com `1 ≤ N ≤ T`. A captura central sempre produz um PNG e zero omissões. |

No primeiro ciclo, decodificar sequencialmente para preservar a referência temporal. Avaliar busca pelo quadro-chave anterior em trechos distantes somente se a comparação das marcas der o mesmo resultado, inclusive com reordenação. Uma tentativa substituta reinicia a extração com o plano congelado. Nunca deslocar `a` para o ponto em que ocorreu a falha.

### Um PNG por quadro de origem

A regra [P-01](../../requisitos/fase5/refinamento.md#p-01) usa a identidade do quadro na versão do original e na faixa escolhida. Se dois ou mais instantes apontarem para o mesmo ordinal de apresentação, guardar só a primeira captura e contar cada omissão. Manter os instantes seguintes onde estavam. Não buscar um substituto, comparar pixels ou descartar quadros distintos de uma cena parada. Uma linha de tempo ambígua requer nova análise ou recusa antes do aceite.

No [exemplo interativo](../../prototipos/quadros-variaveis.html), os vídeos duram 2 s e têm média de 2 FPS. Os quadros A, B, C e D começam em 0, 0,5, 1 e 1,5 s na fonte regular e em 0, 1,2, 1,5 e 1,8 s na variável.

| Fonte e taxa | Instantes em segundos | Quadros nos instantes | PNGs no ZIP | Omitidas |
|---|---|---|---|---:|
| Regular a 1/s | 0 e 1 | A e C | A e C | 0 |
| Variável a 1/s | 0 e 1 | A e A | A | 1 |
| Variável a 2/s | 0, 0,5, 1 e 1,5 | A, A, A e C | A e C | 2 |
| Variável a 1/2 | 0 | A | A | 0 |

Na prévia e no detalhe do pedido até o resultado, informar a quantidade de PNGs. Só quando `omitidas > 0`, acrescentar um aviso como “2 de 4 capturas foram puladas porque mostravam o mesmo quadro. O ZIP terá 2 imagens.” O aviso dispensa confirmação. Recalcular a seleção no servidor e descartar prévias obsoletas ao mudar arquivo, trecho, modo ou taxa.

Para fonte variável, contar `Q` quadros com tempo de exibição positivo dentro de `[a,b)`. O teto `Q/(b−a)` garante `T ≤ Q`, mas dois alvos ainda podem cair no mesmo quadro. Identificar o limite como “Máximo do trecho”. Exibir “Todos os quadros” somente se os índices salvos cobrirem todos os quadros do trecho.

Mesmo em fonte constante, um recorte pode começar entre dois quadros. A 2 FPS, o trecho de 0,25 s (inclusive) a 0,75 s (exclusive) cruza dois quadros, mas pede só um alvo na taxa máxima. Usar “Máximo do trecho” também nesse caso, sem anunciar “Todos os quadros”.

## Previsão e saída limitada

Usar a quantidade de PNGs após as omissões para estimar o tamanho e decidir o bloqueio. Na [demonstração](../../requisitos/fase5/design-funcional.md#planos-e-limites), 2.666 PNGs a 1,5 MB correspondem a 3.999 MB. Com 2.667, a previsão sobe a 4.000,5 MB. Comparar bytes antes de formatar. Acima de 4.000.000.000 bytes previstos, desabilitar a extração, sugerir ajuste e exibir o convite de upgrade. Igualdade passa.

Para a aplicação, amostrar até cinco quadros distintos entre os selecionados para o ZIP, distribuídos do primeiro ao último. Gerar PNGs nas condições finais e estimar `N × média de bytes por PNG + metadados do ZIP`, arredondando para cima uma única vez. Medir os metadados com a configuração real do gravador, incluindo a possibilidade de ZIP64. Durante o ajuste, reaproveitar amostras válidas e cancelar consultas obsoletas. Uma cena escura e outra com muita textura podem ter custos diferentes. Mostrar a base e a incerteza. Com fonte e seleção válidas, mas sem amostra confiável, pedir confirmação explícita do risco de exceder o limite, sem sugerir upgrade (P-03).

### Uma saída privada por tentativa

1. Corrigir proporção de pixel e orientação uma só vez. Para matriz `W × H` e proporção de pixel `r`, ajustar para `W × round(H/r)` se `r ≥ 1` ou `round(W×r) × H` caso contrário, arredondando ao pixel mais próximo. Aplicar em seguida a rotação de exibição. Testar 720 × 576 com `16/15` para 720 × 540, 1.920 × 1.080 com `4/3` para 1.920 × 810 e 1.920 × 1.080 com pixels quadrados e rotação de 90° para 1.080 × 1.920. Gerar PNGs sem metadados de origem.
2. Numerar os PNGs de 1 a `N`, na raiz e sem lacunas, inclusive depois de uma omissão. Na amostra variável a 2/s, A e C correspondem a `frame_0001.png` e `frame_0002.png`. Usar largura uniforme `max(4, dígitos de N)` para manter a ordenação textual ao passar de 9.999 para 10.000. Calcular a largura depois de descontar as omissões, conforme RN-005. Gravar em fluxo sem busca com [zipfile](https://docs.python.org/3.14/library/zipfile.html), `ZIP_STORED` para PNGs já comprimidos e `allowZip64=True`. Guardar em registro privado separado os índices de origem e os resumos de integridade necessários à conferência.
3. Contar toda escrita, do primeiro cabeçalho ao último byte do diretório central. Se o próximo bloco exceder o limite real de 4.000.000.000 bytes, interromper antes de gravá-lo e invalidar a saída. Cobrir os excessos conhecidos antecipadamente e o excesso de um byte só no fechamento. Em caso de excesso definitivo após aceite, registrar falha com orientação e um aviso lógico. Nenhum volume extra nem redução silenciosa da taxa.
4. O supervisor agrupa a saída em partes, com fila limitada e pausa no produtor se a rede atrasar. Como hipótese para S3, usar partes de 8 MiB, até duas em voo e a última de até 8 MiB. São até 477 partes para 4 GB. Confirmar a regra também no armazenamento local. [Limites do S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html). Em erro, parar transferências, [abortar e reconciliar partes](https://docs.aws.amazon.com/AmazonS3/latest/API/API_AbortMultipartUpload.html), inclusive as que terminarem tarde.
5. Fechar o gravador e confirmar o objeto privado. Reler a versão gravada, conferir comprimento e SHA-256, abrir o diretório central e verificar a sequência dos `N` nomes e a ausência de extras. Confrontar os ordinais no registro privado com o plano aceito. Decodificar cada PNG, validar dimensões e comparar os resumos. Ler cada entrada até o fim para validar CRC. A [checagem de CRC e cabeçalhos](https://docs.python.org/3.14/library/zipfile.html#zipfile.ZipFile.testzip) isolada não detecta um PNG ilegível gravado com CRC válido. Usar leitura em blocos com cache de intervalos ou cópia local sob cota, evitando uma chamada remota por entrada.
6. A Extração comunica pedido, tentativa, versão imutável da saída, quantidade de PNGs, capturas omitidas, bytes e resumo de integridade. Somente Pedidos pode tornar o ZIP disponível, condicionando a atualização à tentativa vigente e ao estado esperado. Atrasos, duplicatas e arquivos órfãos não concedem acesso. O download exige titular autenticado e prazo vigente. Exibir 100% do processamento após a publicação.

Manter o original enquanto houver possibilidade de retomada. Descartar versões e temporários sem uso até uma hora após desfecho ou encerramento da transferência correspondente. Em F1 e F2, o original analisado que aguarda configuração vence 24 h após o fim da análise (P-02). O aceite retira essa versão da coleta por falta de confirmação. O [limite de espera pela análise](../../arquitetura/modelo-dominio.md) é outra decisão (P-05) e não consome esse prazo. O envio incompleto mantém a regra de cinco minutos sem novos bytes. Preservar o ZIP por 24 h após conclusão, bloquear novos downloads ao vencer e remover em até mais uma hora. Descartar o histórico e os vínculos de repetição sete dias após o desfecho. O ajuste de uma falha requer novo envio deliberado (P-04). [RN-008](../../requisitos/fase5/especificacao-funcional.md#rn-008--disponibilidade-e-descarte).

## Prova local de duas decisões

Ensaio sintético em CPython 3.14.4, sem dependências externas. O primeiro bloco verifica a seleção e as omissões com uma linha do tempo já validada. Cada par esperado contém os ordinais salvos e a contagem de capturas omitidas. O último teste detecta a antecipação indevida do quadro 3 no terceiro PNG. O segundo bloco usa um PNG vermelho de 1 × 1 pixel repetido em um destino sem busca. O teste mantém os bytes em memória para reabrir o ZIP e verificar o diretório. Na aplicação o destino é privado e externo ao processo de decodificação.

```python
from fractions import Fraction as F
from math import ceil

def amostra(pts, a, b, taxa):
    total = 1 if taxa is None else ceil((b - a) * taxa)
    salvos = []
    ordinal = 0
    for k in range(total):
        alvo = F(a + b, 2) if taxa is None else a + F(k, 1) / taxa
        while ordinal + 1 < len(pts) and pts[ordinal + 1] <= alvo:
            ordinal += 1
        if not salvos or ordinal != salvos[-1]:
            salvos.append(ordinal)
    return salvos, total - len(salvos)

regular = [F(i, 30) for i in range(90)]
irregular = [F(i, 100) for i in [0, 80, 104, 204]]
curto = [F(i, 2) for i in range(4)]
longo = [F(i, 10) for i in [0, 12, 15, 18]]
assert amostra(regular, 0, 3, 1) == ([0, 30, 60], 0)
assert amostra(regular, 0, 3, F(7, 3)) == ([0, 12, 25, 38, 51, 64, 77], 0)
assert amostra(irregular, 0, 3, 1) == ([0, 1, 2], 0)
assert amostra(curto, 0, 2, 1) == ([0, 2], 0)
assert amostra(longo, 0, 2, 1) == ([0], 1)
assert amostra(longo, 0, 2, 2) == ([0, 2], 2)
assert amostra(longo, 0, 2, F(1, 2)) == ([0], 0)
assert amostra(longo, 0, 2, None) == ([0], 0)
assert amostra(longo, F(1, 2), 2, 2) == ([0, 2], 1)
limite = list(range(2667))
assert amostra(limite, 0, 2667, 1) == (limite, 0)
limite[1] = F(3, 2)
assert amostra(limite, 0, 2667, 1) == ([0] + list(range(2, 2667)), 1)
assert amostra(regular, 0, 2, None) == ([30], 0)
assert amostra(regular, 0, 2, F(1, 3)) == ([0], 0)
indices, omitidas = amostra([F(i, 60) for i in range(60)], 0, 1, F(400000001, 10000000))
assert indices[2] == 2 and omitidas == 0
```

```python
from io import BytesIO
from zipfile import ZipFile, ZIP_STORED

png = bytes.fromhex(
    "89504e470d0a1a0a0000000d4948445200000001000000010802000000907753de"
    "0000000c49444154789c63f8cfc0000003010100c9fe92ef0000000049454e44ae426082"
)

for n in (9999, 10000, 65535, 65536):
    buf = BytesIO()
    class Destino:
        write = buf.write
        flush = buf.flush
    largura = max(4, len(str(n)))
    nomes = [f"frame_{i:0{largura}d}.png" for i in range(1, n + 1)]
    with ZipFile(Destino(), "w", ZIP_STORED, allowZip64=True) as z:
        for nome in nomes:
            z.writestr(nome, png)
    total = buf.tell()
    with ZipFile(buf) as z:
        assert z.namelist() == sorted(nomes) == nomes
        assert z.testzip() is None
    print(n, total, buf.getvalue()[-98:-94] == b"PK\x06\x06")
```

| Entradas | Bytes medidos | Registro de fim ZIP64 |
|---:|---:|---|
| 9.999 | 1.889.833 | Ausente |
| 10.000 | 1.910.022 | Ausente |
| 65.535 | 12.517.207 | Ausente |
| 65.536 | 12.517.474 | Presente |

Mesmo um ZIP de 12,5 MB pode precisar de ZIP64 pela quantidade de arquivos. O [CPython também considera os deslocamentos](https://github.com/python/cpython/blob/3.14/Lib/zipfile/__init__.py). Conferir a abertura nos clientes previstos. O ensaio evidencia nomes, contagem, CRC e formato nesse ambiente. A decodificação audiovisual, o armazenamento remoto e a capacidade permanecem sem medição.

## Plano de ensaio e limites de capacidade

Um vídeo de 2 h a 60 FPS tem 432.000 quadros de origem. A `1/3` são 2.400 imagens, cerca de 3,6 GB apenas na estimativa do protótipo. Em RGB de 8 bits, uma matriz Full HD ocupa 6.220.800 bytes. Guardar as 2.400 matrizes exigiria cerca de 14,93 GB. O algoritmo mantém dois quadros para a seleção, além dos buffers do codec, do PNG, da transferência e dos índices. A memória do diretório ZIP cresce com a contagem. Medir o pico inclusive com centenas de milhares de PNGs pequenos.

Reservar espaço para até 5 GB de original por tarefa e mais 4 GB se a releitura usar uma cópia local do ZIP, além de índices e margem operacional. Usar volumes separados e admitir trabalho conforme recursos livres. Se faltar capacidade, manter na fila sem consumir tentativa. Ensaiar duas extrações por conta, três tentativas totais e 60 s consecutivos sem avanço real com o serviço disponível. Contar novos bytes, validações, avanço temporal e confirmação de partes. Um sinal de processo vivo, sozinho, não comprova avanço.

| Ensaio | Execução e aprovação |
|---|---|
| Compatibilidade e tempo · CA-02, 04, 05, 18 | Rodar os sete pares, capas, duas faixas, áudio mais longo, rotação e pixels não quadrados. Marcar cada quadro. Conferir 0,4 s, 3,2 s, 12/15/24/30/60 FPS e `30000/1001`, vídeo variável e cena parada. Em `[5,15)` a `1/3`, conferir 5, 8, 11 e 14 s. A 60 FPS por 15 s, conferir 900 índices distintos. |
| Fronteiras · CA-03, 06, 19 atualizado | Isolar 5 GB e +1 byte, 7.200 s e +0,1 s, excesso de dois pixels por lado, 240/241/900 imagens e ZIP exatamente em 4 GB e +1 byte. Forçar nome repetido, quadro ausente, CRC incorreto, PNG ilegível e erro de fechamento. Zero publicação parcial. |
| Recuperação · CA-08 a 16, 20 | Usar duas contas e mesmo nome. Interromper na decodificação, no fechamento e após gravar o objeto. Simular 59 e 60 s sem progresso. Inverter os retornos das tentativas. Conferir isolamento, um desfecho, descarte e aviso apenas de falha definitiva. Repetir o [pico de CA-10](../../requisitos/fase5/cenarios-de-aceite.md#ca-10--reconciliar-envios-sob-pico), com corrupção tardia fora das imagens examinadas na prévia. Se a prévia detectar o dano antes do aceite, trocar o clipe e repetir. A falha injetada só na extração vale como ensaio adicional. |
| Vídeo longo · entrega 5 | Dois originais distintos de 2 h a 60 FPS constantes e taxa `1/3`, marcados por origem e instante, com ZIPs que caibam. Exigir sobreposição das extrações e 2.400 imagens corretas por ZIP. Repetir com movimento, pouca luz e textura para medir erro de previsão e excesso real. |
| Escala · CA-17 | Preparar o mesmo lote antes da medição. Comparar 2 e 4 extratores com CPU disponível, ao menos duas contas e três rodadas por capacidade, sem reaproveitar resultados. Medir da primeira extração ao último ZIP íntegro. Exigir aumento na mediana de ZIPs válidos/min sem violar o isolamento ou a preservação. Se falhar, investigar saturação de CPU, disco, banco ou rede antes de aumentar réplicas. |

Guardar por rodada a revisão, ambiente, limites, versões, dados sintéticos, contagens previstas e reais, marcas verificadas e tempo de cada etapa. Separar upload, análise, fila, decodificação, codificação PNG, transferência do ZIP, verificação e publicação. Incluir CPU, pico de memória e de disco, bytes transferidos e diferença entre previsão e tamanho final. A [entrega 5](../../requisitos/fase5/design-funcional.md#entregas-testáveis) condiciona o anúncio do suporte de 2 h a esses resultados.
