# ADR-048 · Identidade delegada e leitura privada

[Decisões da fase 5](../../README.md) · [RFC-005](../../rfc/fase5/rfc-005-frames.md)

Status proposto. Revisão no primeiro corte vertical e sempre que mudar a regra de negócio correspondente.

## Contexto

O protótipo inicial da FIAP expunha diretórios e misturava resultados. O sistema deve continuar processando depois do logout e recusar consultas com a sessão antiga. Um link copiado não pode funcionar para outra conta.

## Proposta

O provedor OIDC administra senha e login de contas de teste preexistentes. O BFF traduz identidade para conta e sessão local revogável. A sessão começa após validar o retorno de autenticação e termina por expiração ou saída. Revogar a sessão local antes de redirecionar ao provedor. Validar cada nova operação sobre objetos pela conta da sessão. Nunca confiar em um titular fornecido pelo navegador. Ver [ameaças e privacidade](../../../seguranca/README.md).

## Alternativas e consequências

Implementar cadastro, recuperação de senha e emissão própria de JWT ampliaria a superfície sem atender um requisito novo. Uma URL pré-assinada entregue ao navegador simplifica a transferência, mas funciona como credencial portadora enquanto vigente. Usar proxy autenticado em fluxo para cada operação externa. Ele introduz custo de rede e exige limites por parte.

A indisponibilidade do provedor bloqueia novos logins. Credenciais de serviço mantêm o processamento de pedidos aceitos. Testar sessão A encerrada, conta B no mesmo navegador, resposta atrasada, link antigo e restauração pelo botão Voltar. Reavaliar proxy se o tráfego saturar a rede, preservando revogação e vigência.
