# Jornadas visuais do FIAPX Frames

[Levantamento](../../docs/requisitos/levantamento-de-requisitos.md) · [Rodada de investimento](../../docs/requisitos/cenario-e-entrevistas.md#j-06) · [Protótipo](../../docs/prototipos/fiap-x.html) · [Casos](../../docs/planejamento/fase5/casos-de-uso.md)

**Execução de 31/12/2026 · E0.** Playwright 1.67.0-alpha-2026-12-17, Chrome 159.0.8154.113, contextos isolados sem rede. HTML local, catálogo e conta fictícios. J-04 controla o relógio do navegador para observar a reconexão. As demais jornadas usam a passagem normal do tempo. As seis jornadas passaram. Trata-se de uma reprodução de tarefas da entrevista. Não houve teste com participantes.

| Jornada | Ação e observação no HTML | Captura local | O que falta provar na aplicação |
|---|---|---|---|
| J-01 · Lia | A aula de 2 h passou de 2.400 imagens e 3,6 GB para 7.200 e 10,8 GB a 1/s. O botão bloqueou. Voltar de Pro e Max preservou a escolha. O ajuste sugeriu `1/3` e liberou a extração. | `01-aula.png` | Previsão incerta, retomada de análise pendente, tamanho real e ensaio longo |
| J-02 · Caio | 15 s a 60/s mostraram 900. No clipe de 15 FPS o máximo gerou 225 e 16/s bloqueou. Em 2 s, centro e `1/3` mostraram um PNG cada. Atalho acionado por teclado. | `02-lance.png` | Instantes distintos de 1 s e 0 s nas imagens reais. Validar FPS também no servidor |
| J-03 · Bia | Em “Celular na praça”, a prévia mostrou 1 PNG e uma omissão a 1/s. No máximo, 2 PNGs e duas omissões. A contagem de omissões permaneceu no status final. | `03-celular.png` | Cadência variável real, leitura inválida, quadros distintos visualmente iguais e recorte abaixo de 1/s |
| J-04 · Rui | “Metrô de madrugada” passou por “Reconectando” e “Retomando envio”. Reabrir o status do mesmo item mostrou o download disponível ao fim do processamento. | `04-retomada.png` | Perda de rede e de resposta reais, prefixo de bytes, titular e prazo |
| J-05 · Nara | FX-0101 estava expirado e sem download. Em FX-0102, a correção da previsão permitiu criar outro item. A falha continuou visível. | `05-plantao.png` | E-mail, expurgo e escolha do arquivo outra vez com parâmetros preservados. O catálogo já recupera o vídeo fictício |
| J-06 · Joana | Enviar duas vezes “Pinheiros no outono” com 1/s e `1/3`. Recarregar a mesma aba e baixar os dois ZIPs. FX-0104 indica três PNGs e FX-0105 indica um. | `06-rodada.png` | Identidade, marcas de origem distintas, paralelismo efetivo, recuperação no pico e relatório de custo para Miguel |

## Reprodução

Com Node, Playwright disponível para `require('playwright')` e navegador já configurado, executar na raiz do repositório.

```sh
node tests/e2e_ui/prototipo.cjs
```

Para usar um Chrome existente, definir `CHROME_PATH` com o caminho do executável. Para guardar os dois ZIPs sintéticos da J-06, apontar `ZIP_DIR` para um diretório de teste vazio. As imagens são geradas em `tests/e2e_ui/screenshots/` e ficam fora do Git, como na fase 1. O [roteiro automatizado](prototipo.cjs) verifica as ações, a visibilidade, as contagens e o término dos downloads. J-02 e J-04 usam largura de 390 px. As demais usam 1.280 px.

**Conferência adicional dos downloads.** Na execução registrada, a leitura independente dos dois ZIPs com `zipfile` passou na verificação de CRC. As entradas foram `frame_0001.png` a `frame_0003.png` e apenas `frame_0001.png`, respectivamente. Miniaturas de 160 × 100 pixels. Os dois primeiros arquivos de mesmo índice eram idênticos, como esperado para a mesma fonte começando em zero. Não foi feita decodificação de vídeo nesse teste.

Para F1 e F2, trocar o catálogo por originais marcados e repetir com duas contas, serviços reais e falhas controladas segundo a [matriz por cenário](../../docs/qualidade/estrategia-testes.md#matriz-por-cenário). Verificar separadamente navegação completa por teclado, leitor de tela e compreensão da tarefa por participantes.
