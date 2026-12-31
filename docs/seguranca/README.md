# Segurança, privacidade e limites de confiança

[Arquitetura](../arquitetura/README.md) · [Fluxos](../arquitetura/rfc/fase5/rfc-005-frames.md) · [Operação](../operacao/README.md) · [Roteiro de testes](../qualidade/estrategia-testes.md)

Decisões de projeto para o Hackathon. Usar vídeos sintéticos, contas provisionadas e caixa de teste fechada. O exercício de privacidade não atesta conformidade jurídica. Antes de usar vídeos de terceiros, pedir avaliação dos papéis, finalidades, bases legais, transferências, fornecedores, atendimento de direitos e necessidade de relatório de impacto.

## Limites de confiança

1. O navegador controla nomes, campos, arquivos, horários e a rede de origem. A borda identifica a conta por sessão. O servidor revalida limites e dados da mídia. Nome de arquivo é texto de apresentação e sai de logs, MIME de resposta, chaves de objeto e nomes de arquivos físicos.
2. Pedidos responde pela autorização do recurso, inclusive consulta pela referência, contagens, filtros, progresso, resultado e novas faixas de download. O proxy não encaminha identidades externas como autoridade de serviço. Somente as rotas públicas do contrato ficam expostas.
3. A fila recebe IDs e metadados mínimos. Não carrega arquivos, nome original, contato, cookie, URL assinada ou segredo. Cada consumidor só recebe as filas que precisa ler e as permissões internas de sua função.
4. O supervisor de mídia acessa apenas a versão atribuída e o destino da execução. Separar o decodificador nativo do supervisor por sandbox de sistema operacional sem acesso à rede, variáveis secretas ou credenciais do pod. Em Kubernetes, uma [NetworkPolicy atua no pod](https://kubernetes.io/docs/concepts/services-networking/network-policies/). Se o isolamento por processo não puder ser provado, usar pod de trabalho isolado sem rede e volumes efêmeros de preparação e coleta separados. Bloquear o uso de dados reais até testar esse limite.
5. Nenhuma pessoa da operação precisa ver o vídeo na rotina. Acesso excepcional deve ter justificativa, expiração e auditoria separada. Impedir listagem pública, leitura de originais pela web e download externo do ZIP fora de Pedidos. Para verificação, autorizar o supervisor a reler somente a versão privada da própria execução.

## Identidade e ciclo de sessão

- Keycloak autentica usuário e senha. O BFF solicita código com PKCE S256, `state` e `nonce` vinculados ao início do fluxo, uso único e redirecionamento exato. A biblioteca OIDC valida assinatura, emissor, audiência, expiração e nonce. A conta deriva de `iss` e `sub`. Persistir apenas o necessário. [Práticas de OAuth](https://www.rfc-editor.org/rfc/rfc9700.html) e [validação OIDC](https://openid.net/specs/openid-connect-core-1_0.html).
- Emitir sessão opaca rotacionada no login, cookie `__Host-fiapx` com `Secure`, `HttpOnly`, `SameSite=Lax`, `Path=/` e sem Domain. Conservar tokens no servidor. Usar TLS também na homologação. Validar origem e `X-CSRF-Token` vinculado à sessão nas mutações do navegador. Evitar tokens em query string, exceto o retorno protocolar do provedor, com logs filtrados e redirecionamento imediato para URL limpa. [Sessões](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) e [defesa contra CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).
- Propor janela de inatividade de 30 min e duração absoluta de 8 h para o laboratório. Transferência ativa autenticada renova a inatividade, polling passivo não. Avisar antes de expirar, autenticar novamente e reconciliar a referência na mesma conta. Não perder trabalho aceito ao expirar a sessão.
- Sair revoga primeiro a sessão local, limpa rascunho do navegador, dados em cache, listeners, URL de prévia e respostas em trânsito. Só a mesma conta reautenticada pode recuperar o envio pendente no servidor, dentro do prazo original. Incrementar uma geração de sessão em todas as abas e conferir a geração antes de aplicar cada resposta. Revalidar em `pageshow`. Aplicar `Cache-Control: no-store` a conteúdo privado, CSP restritiva e política de referência. Encerrar também a [sessão no provedor](https://www.keycloak.org/securing-apps/oidc-layers). Proteger a volta de uma estação compartilhada mesmo se o provedor falhar.
- Exigir autenticação de carga para operações internas. Certificados e segredos rotacionáveis, escopo por serviço, TLS de banco, broker e objetos. Papéis separados para execução, migração e coleta. Desabilitar montagem de token de serviço quando desnecessário.

## Ameaças e testes defensivos

| Ameaça | Controle principal | Prova de rejeição ou recuperação |
|---|---|---|
| Acesso cruzado por ID ou referência | Consultas sempre com titular, mesma resposta para inexistente ou alheio, nova autorização por leitura | CA-08 e CA-20 em lista, detalhe, total, referência, parte e ZIP com intervalo |
| Repetição intencional ou acidental | Vincular conta, referência, digest e seleção em banco. Validar revisão da prévia. | Dois clientes simultâneos e resposta perdida, CA-11 |
| Nome enganoso e conteúdo incompatível | Exibir como texto, limitar tamanho, combinar extensão, formato interno e leitura da faixa | Sete pares, áudio, capa, nome com caracteres especiais e conteúdo truncado, CA-04 |
| Exaustão de recursos da mídia | Cotas por conta e execução, bytes medidos, CPU, memória, processos e disco limitados, argumentos fixos sem shell e entrada local | Verificar isolamento com carga sintética e efeito do limite durante validação e fechamento do ZIP |
| Mensagem duplicada, atrasada ou inválida | Permissão por exchange e fila, validação de esquema, geração e inbox | Reentrega real e DLQ, sem iniciar uma tentativa extra, CA-13 |
| Troca de arquivo e exposição de temporário | Chave aleatória, versão imutável, credencial temporária e publicação condicional | Ler versão esperada, testar retorno tardio e verificar recusa pré-publicação, CA-06 |
| Contato ou diagnóstico em logs | Lista permitida de atributos antes de exportar. E-mail sem vídeo, nome ou link público. | Inserir marcadores sintéticos, varrer métricas, logs, traces, filas, respostas e artefatos de CI |
| Dependência comprometida | Lockfiles, SBOM, imagem por digest, scan de bibliotecas nativas, privilégio mínimo do pipeline | Bloquear promoção com vulnerabilidade grave sem exceção aprovada, testar rollback em ambiente isolado |

Aplicar [defesa em camadas para upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html). Executar workloads sem root, com filesystem de base somente leitura, volume de trabalho com cota, sem elevação, capabilities removidas e seccomp adequado. Ver [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/). Validar limites em execução e conferir que o plugin de rede aplica as políticas. Uma declaração YAML sozinha não comprova bloqueio.

## Inventário de dados e descarte

| Dado e finalidade | Leitura necessária | Retenção proposta e evidência |
|---|---|---|
| Conta e e-mail para login e aviso | Identidade e adaptador de contato de Pedidos. Avisos recebe destino somente para entrega vigente. | Durante a conta de teste, excluir no encerramento do ambiente. Validar o procedimento de saída para produto real. |
| Original e índice temporal para selecionar, verificar e recuperar | Supervisor autorizado e versão explicitamente atribuída | Envio parcial expira após 5 min sem bytes novos. O [refinamento](../requisitos/fase5/refinamento.md) prevê até 2 h para análise após o fechamento e, se houver escolha pendente, 24 h após a análise. Após recusa, abandono ou desfecho, limpar em até 1 h. Preservar versão ainda necessária a um pedido. |
| ZIP e imagens de trabalho | Supervisor temporariamente e proxy autorizado pela conta | Limpar temporários em até 1 h do fim. Bloquear nova leitura ao completar 24 h da conclusão e remover o ZIP até 1 h depois. |
| Nome, digest, seleção, protocolo, versão e resultado | Histórico autenticado e proteção contra repetição | Minimizar e proteger em repouso. Ao completar sete dias do desfecho, encerrar consulta, vínculo de repetição e aviso. Excluir cópias identificáveis também em projeções. |
| Dados técnicos de entrega | Agendador e Avisos | Sem endereço na fila. Expurgo ao fim do histórico e limpeza do Mailpit de demonstração após o teste. |
| Telemetria de diagnóstico | Operação autorizada | Exemplos de prazo no laboratório, 24 h para traces e sete dias para logs filtrados. Só agregados de baixa cardinalidade permanecem como indicadores. |
| Backups e réplicas | Papel excepcional de restauração | Criptografar, documentar janela e cópias por destino, segregar de uso comum. Em restauração reaplicar prazos e exclusões antes de reabrir tráfego. |

O coletor adquire uma tarefa curta, verifica vínculo e prazo, remove cada versão no armazenamento e reconcilia inventário com a base. Incluir uploads multipart incompletos, objetos de tentativas descartadas, índices, temporários locais e envio interrompido. Um marcador de exclusão não basta em [bucket com versionamento](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html). Bloqueio de acesso ocorre pelo relógio de Pedidos, mesmo se a coleta atrasar. Vencimento físico perdido exige alerta, reconciliação e registro de não conformidade. Em ambiente real, a janela dos backups precisa de justificativa própria e comunicação explícita.

Para testar a retomada, encerrar a sessão de A, entrar como B e tentar listar, consultar, alterar e descartar a pendência de A. Exigir ausência na lista e 404 por ID. Reautenticar A em outra aba e conferir que o mesmo envio mantém o vencimento. No [roadmap](../planejamento/fase5/roadmap.md), eventual reuso exige autorização própria e verificação do titular a cada nova intenção.

## Privacidade e resposta

A pessoa que envia o arquivo pode não ser a pessoa retratada. A permissão na interface para analisar um vídeo é controle de produto. Antes de operar com pessoas reais, identificar controlador e operadores pelas finalidades efetivas e registrar hipótese legal por finalidade. Considerar terceiros filmados, crianças e conteúdo sensível. Separar processamento do serviço, segurança e suporte. Proibir reaproveitamento em treinamento, publicidade ou identificação biométrica no recorte. Documentar localização e transferências de dados. Referência aos arts. 5º, 6º, 7º, 11, 14, 18, 33, 37 e 46 da [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm).

Manter ponto de contato acessível para titulares da conta e terceiros. Em cada solicitação, registrar protocolo, verificar identidade de forma proporcional, identificar dados e operadores, avaliar direitos e exceções com o responsável, aplicar ações nos sistemas e devolvê-las por canal seguro. Testar esse fluxo com uma solicitação fictícia de acesso e outra de eliminação durante a retenção. Não entregar vídeo de outra pessoa a quem apenas conhece um nome de arquivo.

Diante de indício de exposição, suspender leituras afetadas, revogar acessos, preservar evidência mínima com cadeia de custódia, identificar alcance e comunicar o responsável imediatamente. O controlador deve avaliar risco ou dano relevante e os deveres perante a ANPD e os titulares nos prazos aplicáveis. Registrar decisão, medidas, validação da correção e lições. Ver [orientação da ANPD para incidentes](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis). O aviso de falha de vídeo da RN-007 tem finalidade diferente.
