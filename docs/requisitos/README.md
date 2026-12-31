# FIAPX Frames · Requisitos da fase 5

> [↑ Raiz do projeto](../../README.md)

## Descoberta e refinamento

O percurso retoma os artefatos da fase 1. Para ler uma história de ponta a ponta, comece pela [dúvida de Bia](../arquitetura/domain-storytelling/especialistas-de-dominio.md#e3), abra a [HD-03](../arquitetura/domain-storytelling/README.md#hd-03) e compare o [aviso obrigatório](fase5/refinamento.md#p-01) com o [mapa opcional](../planejamento/fase5/casos-de-uso.md#uc-13).

| Etapa | Artefatos |
|---|---|
| Contexto | [Cenário, investidores e demais partes interessadas](cenario-e-entrevistas.md), [primeiras entrevistas](../planejamento/fase5/descoberta.md) e [segunda rodada com cinco usuários](../arquitetura/domain-storytelling/especialistas-de-dominio.md) |
| Levantamento | [Riscos, personas e jornadas](levantamento-de-requisitos.md), [histórias no Egon e em SVG](../arquitetura/domain-storytelling/README.md), [oficina e fluxos de Event Storming](../arquitetura/event-storming/README.md) |
| Escopo | [Documento de requisitos do produto (PRD)](prd.md), [catálogo e inventário da API](requisitos.md), [glossário](glossario.md) e [casos de uso com Gherkin](../planejamento/fase5/casos-de-uso.md) |
| Preparação | [Refinamento técnico](refinamento-tecnico.md), [Definition of Ready e Definition of Done](dor-dod.md) e [matriz de rastreabilidade](matriz-rastreabilidade.md) |
| Verificação | [Relatório das jornadas Playwright](../../tests/e2e_ui/jornadas.md) e [provas planejadas na aplicação](../qualidade/estrategia-testes.md) |

## Documentos da fase 5

| Documento | Conteúdo |
|---|---|
| [Fases do produto](../planejamento/fase5/roadmap.md) | MVP, experiência completa e opções para o tempo restante do Hackathon |
| [Planejamento e arquitetura](../planejamento/fase5/README.md) | Proposta técnica, casos de uso e rastreabilidade |
| [Refinamento funcional](fase5/refinamento.md) | Situação das seis decisões, alternativas e critérios de fronteira |
| [Design e entregas](fase5/design-funcional.md) | Fluxo atual, [protótipo local](../prototipos/fiap-x.html), limites e testes por entrega |
| [Enunciado da fase 5](fase5/desafio-tech-fase-5.md) | Transcrição das páginas 2 a 4 do desafio da FIAP |
| [Análise de lacunas da fase 5](fase5/gap-analysis-fase-5.md) | Engenharia reversa do projeto-base com referências às linhas do código original |
| [Especificação funcional](fase5/especificacao-funcional.md) | Requisitos, estados, regras de negócio e [decisões e premissas dos ensaios](fase5/especificacao-funcional.md#decisões-para-validar-antes-do-planejamento) |
| [Cenários de aceite](fase5/cenarios-de-aceite.md) | Critérios por requisito e [evidências para a entrega](fase5/cenarios-de-aceite.md#entrega) |
| [Revisão funcional](fase5/revisao-funcional.md) | Histórico da revisão da versão 0.3, anterior à divisão do produto em fases |

## Fonte oficial

As páginas da tabela correspondem ao enunciado original do Hackathon FIAP X fornecido pela FIAP.

| Seção | Página | Conteúdo |
|---|---|---|
| [Projeto base](fase5/desafio-tech-fase-5.md#projeto-base) e [desafio](fase5/desafio-tech-fase-5.md#desafio) | 2 | Link para o projeto apresentado aos investidores e conceitos a aplicar na nova versão. |
| [Requisitos funcionais](fase5/desafio-tech-fase-5.md#requisitos-funcionais) | 3 | Processamento simultâneo de vídeos, preservação das requisições em picos, acesso com usuário e senha, listagem de status por usuário e possibilidade de notificação em caso de erro. |
| [Requisitos técnicos](fase5/desafio-tech-fase-5.md#requisitos-técnicos) | 3 | Persistência, arquitetura escalável, versionamento no GitHub, testes e CI/CD. |
| [Stack recomendada](fase5/desafio-tech-fase-5.md#stack-tecnológica-recomendada) | 3 e 4 | Sugestões de ferramentas para contêineres, mensageria, banco de dados, monitoramento e CI/CD. |
| [Entregáveis](fase5/desafio-tech-fase-5.md#entregáveis) | 4 | Documentação da arquitetura proposta, script de criação do banco de dados ou de outros recursos utilizados e link do projeto ou dos projetos no GitHub. |
| [Apresentação](fase5/desafio-tech-fase-5.md#apresentação) | 4 | Vídeo de até 10 minutos com a documentação, a arquitetura escolhida e o projeto em funcionamento. |
