# Do primeiro PR à apresentação

[Planejamento](README.md) · [Execução](plano.md) · [Qualidade](../../qualidade/estrategia-testes.md) · [Operação](../../operacao/README.md)

Proposta de implantação e evidência. Os comandos e diretórios de aplicação abaixo são contratos de trabalho futuro. O repositório tem documentação, protótipos e contratos de desenho. Ainda não contém essa aplicação nem uma pipeline implantada.

O [roadmap](roadmap.md) exige dois pontos de verificação. Para fechar F1, instalar, testar, interromper e recuperar o perfil curto incluindo o aviso por e-mail. Para fechar F2, repetir as provas na revisão completa e preservar uma versão pronta para a banca. Se entrar algum opcional, identificar a revisão substituta, refazer a regressão e manter o limite de apresentação.

## Organização da implementação

```text
web/                              React, TypeScript, jornadas de navegador
servicos/pedidos/                 API, transferência, agendamento e coleta
servicos/extracao/                análise, supervisor e subprocesso de mídia
servicos/avisos/                  consumo, entrega e confirmação
contratos/                        schemas AMQP, exemplos e compatibilidade
infra/compose/                    perfis de desenvolvimento e diagnóstico
infra/k8s/base/                    recursos comuns e políticas de rede
infra/k8s/overlays/{kind,cloud}/   diferenças de ambiente
infra/terraform/                  alvo de nuvem, quando aprovado
scripts/                          criação, teste de fumaça, evidência e descarte
tests/e2e/                        contas, clipes e oráculos independentes
docs/entrega/fase5/               índice da revisão candidata e roteiro gravado
.github/workflows/                integração, publicação e implantação
```

Cada serviço inclui seu Dockerfile, dependências travadas, `src` com as quatro camadas, testes e, quando há persistência, migrações próprias. Nenhum serviço concede acesso SQL direto a outro. Versionar o [contrato HTTP](../../api/openapi.yaml) e comparar com o OpenAPI emitido pela implementação, incluindo exemplos de erro. Gerar a documentação de referência a partir de uma origem declarada e reprovar divergência. Os [painéis](../../operacao/README.md#painéis-propostos) são modelos para promover após homologação com métricas reais.

## Caminho reproduzível

| Contrato de comando futuro | O que automatizar e como verificar |
|---|---|
| `make doctor` | Verificar ferramentas, versões, recursos, portas, conectividade necessária e contexto de cluster permitido. Informar faltas sem instalar software. |
| `make dev-up` | Criar rede de teste, volumes privados, chaves de laboratório, TLS local, dependências e serviços de aplicação por Compose. Esperar healthchecks. |
| `make provision` | Executar script repetível de bancos, migrações por serviço, permissões, buckets privados, versão, filas, bindings, quarentenas, realm, cliente e duas contas sintéticas. Reaplicar sem apagar dados nem renovar chaves em uso. |
| `make smoke` | Falhar com saída distinta de zero se acesso cruzado for possível, não houver três imagens corretas ou, a partir de E4.3 na F1, o e-mail de teste falhar ou chegar à conta errada. Gerar relatório sem segredos. |
| `make deploy-kind` | Renderizar os manifestos fixados, aplicar em cluster de teste isolado e executar o mesmo provisionamento e smoke. Registrar imagens por digest, revisão e tempo de rollout. |
| `make evidence` | Relacionar IDs, relatórios, resultados, ambientes e links sanitizados. Bloquear alegação de comprovação sem artefato. |
| `make dev-down` | Parar os serviços preservando volumes. Destruição de dados exige ação separada, destino de laboratório explicitamente identificado e confirmação. |

O script de criação de banco ou de outros recursos é entregável explícito. O ensaio começa com banco vazio e termina com reaplicação, consulta de dados preservados e teste de inicialização interrompida. Executar migrações como trabalho único sob exclusão mútua, antes de promover réplicas dependentes. Dedicar uma identidade de implantação com permissões limitadas. As contas sintéticas não são credenciais públicas fixas. A aplicação precisa de um provedor de identidade configurado antes de iniciar a jornada.

## CI/CD proposto

1. **Pull request.** A partir de `main` atualizada, abrir branch por alteração e PR. Calcular componentes afetados. Mudanças em contrato, lib comum, base de imagem ou infraestrutura exercitam todos os consumidores. Um verificador agregado falha se algum job aplicável falhar ou não executar. A aprovação do autor não substitui revisão. Resolver comentários e conferir guardas antes de pedir autorização para squash.
2. **Validação rápida.** Conferir links, Mermaid, referências de OpenAPI, schemas de mensagens, matriz RF/CA e vocabulário de domínio. Python com Ruff lint e format, mypy estrito, import-linter e pytest. Web com TypeScript estrito, ESLint, testes de componente e acessibilidade. Aplicar os [critérios de cobertura](../../qualidade/estrategia-testes.md#critérios-de-aprovação-da-entrega) por componente.
3. **Integração e segurança.** Testcontainers ou perfil de CI com PostgreSQL, RabbitMQ, backend de objetos, identidade e caixa SMTP reais de laboratório. Validar contratos nas duas direções, duplicação, DLQ e relógios. Gitleaks, Bandit, pip-audit, auditoria de dependências web, Trivy de configuração e imagem, SBOM e análise estática de qualidade. Bloquear segredos, regressões e achados altos ou críticos sem exceção documentada com impacto, mitigação, dono e vencimento.
4. **Implantação de validação.** Construir imagens do candidato, subir kind vazio, aplicar Kustomize e testar sondas, migrações e jornadas pela borda. Rodar teste negativo de política de rede. Partir de um ambiente limpo e registrar se as dependências opcionais ultrapassam os recursos do runner. Testes demorados usam ambiente dedicado de homologação e devem passar na revisão demonstrada.
5. **Depois do squash.** Reconstruir e verificar o SHA final da `main` uma vez. Publicar em GHCR por digest imutável, gerar proveniência e inventário de componentes, implantar os mesmos digests em ambiente de demonstração isolado, aguardar rollout, testar e emitir o comprovante da entrega. Desde o primeiro ZIP, testar a mensagem segura de falha. A comprovação SMTP é obrigatória ao fechar F1. Descartar cluster efêmero somente após exportar evidências sanitizadas. O primeiro CD é para ambiente de ensaio. Para manter demonstração acessível, promover esses mesmos digests a um ambiente persistente autorizado.
6. **Bloqueio e retorno.** Demonstrar PR de ensaio falhando com teste de titularidade, ausência de promoção e nova revisão verde. Em homologação, simular falha de prontidão. Manter versão anterior da API, retirar tráfego da nova e reconciliar trabalhadores. Drenar a imagem anterior de mídia conservando suporte aos planos ainda congelados naquela versão. Confirmar o estado de cada protocolo antes e depois. Atualizações de banco seguem expandir, migrar, contrair em releases separadas. Não tentar desfazer perda de dados com rollback de imagem.

Fixar Actions de terceiros por SHA e limitar permissões por job. Não expor segredos a PRs de forks. Proteger ambientes, separar publicação de validação e usar [OIDC do GitHub Actions](https://docs.github.com/en/actions/concepts/security/openid-connect) para acesso temporário à nuvem. Permitir a função apenas ao repositório, referência e ambiente autorizados. Validar histórico de PR em `main` também para documentação. Guardar o vínculo entre aprovação, PR, commit, execução e digest.

## Infraestrutura e promoção

| Ambiente | Instalação proposta | Limite da prova |
|---|---|---|
| Desenvolvimento | Compose com PostgreSQL por base, Keycloak, Kong, SeaweedFS, RabbitMQ e Mailpit. Perfil extra de diagnóstico. | Contratos e fluxo local. Um host não prova redundância. |
| Avaliação | kind com namespaces, CNI que aplique políticas, ingress TLS, volumes, Jobs de migração, probes e duas ou quatro réplicas para CA-17 | Prova do CD e da concorrência no recurso identificado. Medição de escala exige CPU e disco adicionais suficientes. |
| Nuvem possível | Terraform com módulos de rede privada, identidades, segredos, objetos, PostgreSQL, broker e cluster. Nós de mídia separados. Estado remoto protegido, bloqueio e prévia revisada. | Liberar gasto apenas após orçamento, região, retenção e plano de destruição aprovados. Medir failover entre zonas. |

Configurar startup para inicialização, readiness para capacidade de atender a função e liveness para travamento do processo. Indisponibilidade do broker por si só não retira a API de aceite se trabalho durável puder ser gravado. A perda da base impede o aceite. Validar recursos de CPU, memória e disco, segurança de pods e isolamento de destinos em tempo de execução. Para o procedimento de redução de capacidade e recuperação consultar [operação](../../operacao/README.md).

## Roteiro da banca

Usar uma revisão única com dois clipes breves e uma falha definitiva posterior ao aceite. Identificar a variante de CA-10 se a falha foi injetada no extrator de laboratório. Deixar o portal e originais de estudo fora da gravação. Cada bloco precisa de evidência sob a revisão demonstrada. O roteiro reserva 30 s dos 10 min para transições.

| Tempo | Mostrar e explicar | Referência |
|---|---|---|
| 0:00 a 0:45 | Problema, risco de misturar vídeos homônimos, índice da documentação e GitHub | ER-04, ER-05, ER-09, RNF-003 |
| 0:45 a 2:00 | C4, dados privados, commit de aceite, reserva e confirmação do broker | RFC-005, ADR-045 e ADR-049 |
| 2:00 a 3:30 | Login, trecho, frequência, estimativa e fila na aplicação funcionando | CA-01/02/05/18/19 |
| 3:30 a 5:00 | Dois vídeos em paralelo, spans de extração sobrepostos, ZIP com marcas de origem e bloqueio em outra conta | CA-06/08/09 |
| 5:00 a 6:30 | Queda de extrator, retomada e relatório de 20 intenções reconciliadas | CA-10/11/13 |
| 6:30 a 7:20 | Falha definitiva, histórico e e-mail sem arquivo pessoal | CA-12/14 |
| 7:20 a 8:25 | Painéis, comparação de vazão e limites medidos de custo e privacidade | RNF-001/002 e CA-15/16/17 |
| 8:25 a 9:30 | Script em base vazia, testes, CD bloqueado e verde, digest promovido e limitações | RNF-003/004/005 e entrega |

Ensaiar com um observador que não desenvolveu a tela. Cronometrar narração e troca de janela. Usar evidência previamente capturada e identificada para ensaios longos. Acompanhar a jornada curta na aplicação funcionando. Se uma prova não tiver passado, registrar a lacuna e sua consequência. Não substituir a execução do produto pelo HTML ilustrativo.

## Conferência de entrega

No índice final, ligar cada exigência a um PR, commit, relatório, trecho de vídeo e revisor. Incluir script de criação, documentação de API, imagens fixadas, instruções de inicialização e riscos residuais. Ensaiar uma instalação a partir de clone limpo por outra pessoa. Abrir os links com o nível de acesso da banca, verificar tempo do vídeo e ausência de PDFs, apostilas, pacotes originais, dados pessoais e segredos no repositório público. A lista oficial de entrega permanece no [enunciado](../../requisitos/fase5/desafio-tech-fase-5.md#entregáveis).
