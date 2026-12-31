# ADR-047 · Aviso lógico por falha

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

A pessoa pode fechar o navegador logo após o aceite. Uma falha precisa aparecer mesmo se o e-mail estiver indisponível. O canal não participa da transação do pedido.

## Proposta

Ao falhar, Pedidos já expõe aviso pendente e grava `PedidoFalhouEvent`. Avisos cria `AvisoDeFalha` uma única vez por pedido, registra a próxima entrega e consulta o contato autorizado a cada tentativa. Usar o mesmo identificador lógico no provedor quando houver suporte. A confirmação do canal gera saída durável de retorno a Pedidos. `Confirmado` significa aceite pelo canal. Ao vencer o histórico, interromper novas tentativas e descartar o vínculo. Ver [estados](../../modelo-dominio.md) e [contratos](../../../api/mensageria.md).

## Alternativas e consequências

Enviar na transação prolonga locks e permite e-mail sem commit. Uma chamada em memória desaparece no reinício. Um processo de Pedidos com outbox é alternativa se a equipe não conseguir sustentar a terceira implantação. A divisão escolhida separa permissões, políticas do provedor e recuperação do canal.

A janela entre o SMTP aceitar e a confirmação local falhar admite repetição física. Medir duplicatas no Mailpit e documentar a incerteza. Ensaiar queda antes do envio, depois do SMTP e após expiração, inclusive com evento atrasado. Falha permanente de endereço exige alerta operacional e orientação no histórico, sem tentativas em alta frequência.
