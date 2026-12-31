# ADR-046 · Execução isolada e fidelidade dos quadros

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

O filtro fixo do protótipo não representa trecho, centro, taxa racional e consentimento de reuso. Um trabalhador pode perder a posse entre fechar o ZIP e comunicar sucesso. Uma falha de codec não deve parar a consulta dos demais pedidos.

## Proposta

A vida útil de `Execucao` começa na concessão de Pedidos. O supervisor de Extração recebe o plano de uma versão imutável, lê a faixa conforme o [algoritmo de mídia](../../../planejamento/fase5/midia.md), verifica um ZIP privado e propõe publicá-lo. É descartável após confirmação, falha ou substituição. O estado recuperável está no [protocolo interno](../../../api/mensageria.md) e nas [transições](../../modelo-dominio.md). Evitar uma segunda base de pedidos no worker.

## Alternativas e consequências

- Executar no processo HTTP mistura memória da aplicação com arquivos não confiáveis e vincula o processamento à requisição.
- [Frame Capture do MediaConvert](https://docs.aws.amazon.com/mediaconvert/latest/ug/file-group-with-frame-capture-output.html) gera JPEG e requer saída regular. Converter JPEG em PNG acrescentaria uma etapa sem recuperar perda de qualidade.
- Um contêiner por trecho poderia acelerar filmes longos. Começar com paralelismo entre vídeos. Só dividir um vídeo se houver evidência de atraso e prova de continuidade nas fronteiras de grupos de quadros, ordem, rotação e taxa fracionária.

Medir retrabalho após queda. Comparar checkpoints privados com reinício integral se o custo exceder o orçamento. Rejeitar qualquer otimização que desloque o início da grade de captura.
