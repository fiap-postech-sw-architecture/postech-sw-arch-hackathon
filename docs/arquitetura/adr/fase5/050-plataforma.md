# ADR-050 · Dados, capacidade e ambientes

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

O volume de entrada e saída cresce com a mídia. A contagem de pedidos diz pouco sobre CPU e disco. A FIAP pede escala e automação sem exigir uma conta de nuvem paga.

## Proposta

PostgreSQL por serviço com estado, migrações separadas e papéis sem privilégios cruzados. Objetos privados com chave aleatória por tentativa. Validar a [compatibilidade S3 do SeaweedFS](https://github.com/seaweedfs/seaweedfs/wiki/Amazon-S3-API) no laboratório. O contrato deve provar upload multipart retomável e abortável, acesso por versão, leitura de faixa, remoção de versões, isolamento e consistência de leitura após fechamento. Se faltar uma garantia, comparar outro backend ou ensaiar S3 em ambiente autorizado.

Promover imagens imutáveis de Compose para kind em CI. Ampliar consumidores com recursos reais disponíveis. Em nuvem, considerar EKS, RDS PostgreSQL, S3 e RabbitMQ gerenciado ou quorum administrado pela equipe. Habilitar somente após avaliar custo, retenção e região. [Operação](../../../operacao/README.md) e [implantação](../../../planejamento/fase5/entrega.md) definem os experimentos.

## Alternativas e consequências

Disco permanente local amarra download à máquina do worker. Binários no banco competem com consultas, logs de transação e backups. Uma base documental adicional não resolve o tamanho dos objetos e aumentaria os procedimentos de recuperação. Volumes efêmeros continuam necessários para acesso aleatório, com cotas por trabalho.

Compose basta para desenvolvimento. Kind permite testar promoção e escala de pods, sem provar tolerância à perda de uma zona. Se o ambiente falhar por recursos, reduzir perfis opcionais e documentar o lote suportado. Não reduzir as condições do aceite silenciosamente.
