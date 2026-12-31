# Contratos de mensageria e trabalho interno

[API pública](README.md) · [RFC-005](../arquitetura/rfc/fase5/rfc-005-frames.md) · [Modelo de dados](../arquitetura/modelo-dominio.md) · [Recuperação](../operacao/README.md)

Proposta v1. O broker transporta comandos curtos e o fato de uma falha. As decisões sobre o pedido ficam em Pedidos, inclusive se a fila for recriada. O canal interno usa uma rede separada e autenticação de serviço. Nenhuma rota `/interno` é publicada no Ingress do navegador.

## Catálogo AMQP

Exchange direto durável `frames.v1`, mensagens persistentes, uma fila por chave. Em produção, filas de quorum em três nós distribuídos. Um nó no laboratório prova o protocolo de recuperação após reinício, sem evidência de alta disponibilidade. Não configurar descarte silencioso por tamanho ou por idade.

| Chave e fila | Produtor e consumidor | Contrato específico de `dados` | Autoridade e confirmação |
|---|---|---|---|
| `envio.inspecionar.v1` | Pedidos para o grupo de análise de Extração | `envio_id`, `geracao` | O analisador adquire análise vigente. Confirmar após persistir a posse. Reagendar por inspeção vencida. |
| `pedido.extrair.v1` | Pedidos para o grupo de conversão de Extração | `pedido_id`, `reserva_id`, `geracao` | Adquirir a execução no servidor, confirmar somente depois da gravação da posse ou classificação definitiva como duplicada ou antiga. |
| `pedido.falhou.v1` | Pedidos para Avisos | `pedido_id`, `vence_em` | Gravar inbox e aviso lógico na mesma transação antes do ACK. Evento vencido é descartado com métrica. A obrigação de entrega persiste em Avisos. |

Exemplo sintético de `ExtrairImagens`. UUIDs representam entidades opacas. Datas em UTC, `geracao` inteira positiva. A chave de transporte deve concordar com `tipo` e `versao`. Usar `mensagem_id` também no atributo AMQP `message_id`.

```json
{
  "mensagem_id": "7f0f8f6c-9a4a-433e-a3ec-4eb116e5e71f",
  "tipo": "ExtrairImagens",
  "versao": 1,
  "ocorrido_em": "2026-12-30T18:20:00Z",
  "dados": {
    "pedido_id": "698c9e9c-f6a0-4151-860b-6e36d91a722f",
    "reserva_id": "1b1556d0-2839-43da-ac19-eae8083fe22a",
    "geracao": 3
  }
}
```

O mesmo envelope aceita `InspecionarEnvio` e `PedidoFalhou`, segundo a tabela. Os eventos internos de aceite e conclusão alimentam registros e métricas locais. Somente eventos com consumidor externo justificado ganham binding. `AvisoConfirmadoEvent` gera uma saída HTTP durável de Avisos. Não duplicar essa confirmação no RabbitMQ.

## Publicar e recuperar

1. A transação do agregado inclui a intenção de trabalho. O agendador materializa uma reserva e uma entrada de outbox por comando elegível. O publicador reivindica um lote com prazo curto, confirma a transação e só então usa a rede. Uma queda libera a posse por vencimento.
2. Exigir `mandatory` e publisher confirms. Correlacionar retorno de rota, confirmação, rejeição e timeout pelo ID. Um confirm positivo com `basic.return` também é falha de roteamento. Marcar entregue somente se houver confirmação sem retorno. Repetir com o mesmo ID, espera exponencial limitada com dispersão e alarme por idade. [Referência de confirmações](https://www.rabbitmq.com/docs/confirms).
3. Definir prefetch 1 por consumidor de mídia livre. Cancelar consumo ou controlar créditos enquanto ocupa o único slot local. O ACK após aquisição transfere a responsabilidade de recuperação para a varredura de Pedidos. O ACK de Avisos depende da inbox. Se a base estiver indisponível antes da aquisição, não confirmar sucesso. Suspender o consumidor e retomar com espera para não criar repetição contínua.
4. Mensagem inválida vai para fila de quarentena com código seguro e identificadores válidos. Só confirmar o original após publicação confirmada da quarentena. Limitar a repetição de transporte e auditar o limite de entregas do broker. Evento inviável não vira erro do vídeo. O reconciliador consulta estado e geração e gera novamente apenas trabalho necessário. [Considerações de quorum e limites](https://www.rabbitmq.com/docs/quorum-queues).
5. A cada 10 s como hipótese, buscar envios sem inspeção válida, reservas não iniciadas em 30 s, pedidos sem vaga ou agendamento, execuções sem avanço e falhas sem confirmação de aviso. Reconciliar sob trava e geração. Para aviso não confirmado, usar janela inicial de 5 min e depois espera crescente limitada ao vencimento. Repetir o mesmo evento lógico, mesmo se a outbox já tiver sido marcada. A inbox de Avisos pode responder com a confirmação já gravada.
6. Não renovar um aviso vencido ao restaurar o broker, redirecionar uma DLQ ou restaurar a base. Remover as referências das filas de quarentena e resíduos técnicos no fim da retenção. O operador reprocessa pelo registro autorizado de origem, sem editar manualmente uma mensagem nem disparar e-mail direto.

## API privada

Usar TLS mútuo entre serviços, identidade de carga e lista restrita de métodos por chamador. Todos os identificadores são gerados pelo sistema. Toda escrita de execução recebe geração, identificador da posse e ID da operação. Validar formato, chamador, estado e geração antes de qualquer I/O de mídia. Contrato relativo a `/interno/v1`.

| Consumidor | Método e caminho | Pré-condição e retorno |
|---|---|---|
| Analisador | `POST /envios/{id}/analises` | Recebe geração e aquisição única. Devolve revisão, leitor restrito à versão e prazo. Em resposta incerta, o mesmo adquirente consulta a posse repetindo este POST com o mesmo ID de aquisição. |
| Analisador | `PUT /envios/{id}/analises/{geracao}` | Entrega digest, tamanho, faixa, tempos, amostras, referência privada do índice ou categoria de erro. Revisão antiga não pode confirmar seleção nova. |
| Extrator | `POST /pedidos/{id}/execucoes` | Reserva e geração vigentes. Retorna ID da execução, revisão do plano temporal, quantidade prevista de PNGs, capturas omitidas, versão de entrada, destino exclusivo, parâmetros e orçamento. Mesmo ID de aquisição repete a resposta. |
| Extrator | `PUT /pedidos/{id}/execucoes/{geracao}/avanco` | Recebe sequência, etapa e unidades. Sequência antiga ou unidades paradas não renovam o prazo. |
| Extrator | `PUT /pedidos/{id}/execucoes/{geracao}/resultado` | Recebe manifesto de versão, digest, bytes, `quantidade` de PNGs, `omitidas` e validação. Conferir as duas contagens e os ordinais com o plano aceito antes de publicar. Retorno idempotente se a mesma publicação venceu. |
| Extrator | `PUT /pedidos/{id}/execucoes/{geracao}/falha` | Código enumerado. Pedidos classifica se cabe nova tentativa. Mensagem técnica livre não chega ao histórico. |
| Supervisor | `GET /pedidos/{id}/execucoes/{geracao}` | Consultar a própria concessão ou confirmação incerta. Posse antiga não recupera credenciais. |
| Avisos | `POST /pedidos/{id}/destino-aviso` | Só após falha vigente. Obtém destinatário associado à conta, categoria e expiração, sem nome de arquivo. Não armazenar a resposta em cache. |
| Avisos | `PUT /pedidos/{id}/aviso` | Gravar confirmação do canal por ID lógico. O mesmo ACK é seguro. Sem mutação de estado do processamento. |

Responder 200/201 em criação ou leitura e 204 em atualização sem corpo. 403 para identidade de serviço não autorizada. 409 para posse substituída, 410 para autorização expirada, 422 para dado inconsistente. 503 ou timeout exigem consultar a posse antes de repetir. Um lease de análise precisa de avanço periódico quando a inspeção é longa. Reaproveitar `PUT /envios/{id}/analises/{geracao}/avanco` com os mesmos campos de avanço. Renovar acesso a objetos por credencial curta somente após verificar posse atual. Nenhum segredo em fila ou log.

## Provar compatibilidade antes de integrar

| Situação de teste | Efeito esperado |
|---|---|
| Publicar sem binding com confirms ativos | Retorno detectado, outbox recuperável e alarme |
| Mesmo evento em duas instâncias de Avisos | Uma linha por pedido e uma tentativa concorrente de entrega por vez |
| Mensagem antiga chega depois da nova reserva | ACK sem iniciar trabalho ou incrementar tentativa |
| Interromper antes do ACK, depois do ACK e após escrita de ZIP | Um protocolo, uma publicação, sem estender prazos |
| Versão desconhecida ou campo obrigatório ausente | Quarentena confirmada, nenhum acesso a vídeo e recuperação auditada |
| Provedor confirma e cai a rede | Mesmo ID lógico. Possível repetição física permanece documentada. |

Rodar no RabbitMQ de integração e comparar os efeitos em PostgreSQL. Incluir mudança de cliente AMQP no conjunto de gatilhos desse teste. O fluxo de CI da fase 4 é precedente para testar com o broker real.
