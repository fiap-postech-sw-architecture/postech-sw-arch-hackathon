# Engenharia reversa do FIAP X e lacunas da Fase 5

> [Requisitos](../README.md) · [Especificação funcional](especificacao-funcional.md) · [Cenários de aceite](cenarios-de-aceite.md)

> Atualização de 30/12/2026. Para trecho, frequência, limites, retomada, progresso e planos, prevalece o [design funcional](design-funcional.md#mudanças-na-v03). Os valores de 100 MiB, 120 s e 240 PNGs são hipóteses anteriores.

O protótipo já permite enviar um vídeo pelo navegador e baixar um ZIP. A mudança central é dar ao usuário a garantia de que cada envio aceito tem um destino identificável, mesmo com a página fechada, outros usuários ativos ou uma interrupção no processamento. Hoje a aplicação só conhece os arquivos que encontra no disco.

## Fontes e alcance

- [Enunciado da FIAP](desafio-tech-fase-5.md), páginas 2 a 4 do original. A página 3 apresenta parte dos requisitos. A descrição do produto e o link do projeto-base estão na página 2.
- [Projeto apresentado aos investidores](https://drive.google.com/file/d/1tFxsvY91Nc6J_iShvD1Evi3qdz61vaaa/view?usp=sharing). A análise usou uma cópia local de `projeto-fiapx.zip`, fora do Git. O arquivo de 11.646 bytes confere com o SHA-256 do Google Drive, `cbf6dc44f89c8b4e070502dc2cc038f4b2dee5054b72d31b7d81235590fbf369`.
- Inspeção estática em 26/12/2026. Foram examinadas as 14 entradas do ZIP. Há quatro arquivos do projeto, três diretórios vazios (`uploads`, `temp`, `outputs`) e sete entradas de metadados do macOS. O único fonte é `main.go`, com 496 linhas, incluindo a interface. `go.mod` e `go.sum` descrevem as dependências. O `Dockerfile` inclui o FFmpeg e inicia a aplicação Go. Não há amostras de vídeo, imagens de referência, testes, documentação de API ou configuração de CI/CD no pacote.
- Foram conferidos o hash e a integridade do arquivo. A aplicação não foi executada. As situações de concorrência abaixo são riscos deduzidos do código. Tempos de processamento, codecs efetivamente disponíveis e resultados em vídeos reais permanecem sem medição.

Com o arquivo `projeto-fiapx.zip` na pasta atual, estes comandos conferem o pacote sem extrair nem executar o projeto.

```sh
shasum -a 256 projeto-fiapx.zip
unzip -t projeto-fiapx.zip
unzip -l projeto-fiapx.zip
unzip -p projeto-fiapx.zip main.go | nl -ba
unzip -p projeto-fiapx.zip Dockerfile | nl -ba
unzip -p projeto-fiapx.zip go.mod
```

## O que o protótipo oferece

As referências de linha desta seção apontam para `main.go`. Os códigos ER identificam evidências desta versão. O destino indica a recomendação para o novo produto.

| Evidência | Comportamento e localização | Destino e motivo |
|---|---|---|
| ER-01 | `GET /` serve um formulário em português. O usuário escolhe um vídeo e vê uma indicação de espera, uma mensagem de resultado e uma lista de arquivos. Linhas 51–54, 293–300, 377–444 e 457–492. | Preservar a jornada no navegador. Liberar um novo envio enquanto outro processa. RF-002 e RF-007. |
| ER-02 | `POST /upload` lê o campo `video` de um formulário multipart. A tela seleciona o primeiro arquivo. A estrutura `VideoRequest` com caminhos locais não é usada pela rota. Linhas 17–20, 56, 75–84 e 404–425. | Preservar um arquivo por solicitação. Concorrência não pressupõe seleção em lote. Descartar entrada por caminho do servidor. RF-002 e RF-012. |
| ER-03 | A tela sugere `video/*`. O servidor verifica só a extensão em minúsculas. Aceita MP4, AVI, MOV, MKV, WMV, FLV e WebM. A mensagem menciona apenas os quatro primeiros. Linhas 86–92, 281–291 e 386. | Unificar o que se anuncia e o que se aceita. Verificar o conteúdo. A extensão sozinha não assegura que exista uma faixa de vídeo legível. RF-003 e RN-001. |
| ER-04 | O servidor grava o original com data e hora até o segundo e o nome recebido. Chama `processVideo` na mesma requisição. A tela aguarda o JSON final. Linhas 94–123 e 418–443. | Separar confirmação de recebimento e conclusão. Permitir recuperar o pedido se a resposta se perder. RF-004 e RF-013. |
| ER-05 | O diretório temporário e o ZIP usam apenas o segundo do relógio. A extração sobrescreve arquivos e a limpeza remove o diretório inteiro. Linhas 94–98, 129–140, 160–163 e 187–195. | Identificar cada solicitação de forma independente do nome e do horário. Duas solicitações podem disputar as mesmas imagens mesmo com nomes diferentes. RF-009 e RF-012. |
| ER-06 | FFmpeg recebe `fps=1` e `frame_%04d.png`. O código reúne os PNGs, rejeita o conjunto vazio e grava os nomes sem diretório no ZIP. Linhas 133–163, 187–205 e 207–233. | Preservar PNG e sequência. A nova versão permite escolher a taxa por envio, inclusive `1/3`. Manter `1` como padrão proposto. RF-005 e RF-006. |
| ER-07 | `ProcessingResult` contém `success`, `message`, `zip_path`, `frame_count` e `images`. Em caso de sucesso, a tela exibe a mensagem com a quantidade de imagens e o link do ZIP, depois atualiza a lista. O campo `images` contém os nomes dos PNGs. A interface não exibe miniaturas. Linhas 22–28, 173–184 e 427–438. | Manter o aviso de sucesso na tela, a contagem, o download e a atualização da lista. Preservar os nomes no próprio ZIP, sem obrigar a consulta de histórico a repetir a lista `images`. RF-006, RF-007 e RF-008. |
| ER-08 | O servidor cria o ZIP diretamente em `outputs`. O fechamento dos gravadores é adiado e seus erros não são verificados. A listagem usa os arquivos existentes. Linhas 160–168, 187–205 e 253–278. | Publicar somente após validar o arquivo completo. Um ZIP em construção ou truncado pode existir no disco. RF-006 e RF-008. |
| ER-09 | `GET /api/status` procura todos os ZIPs. Retorna `files`, `total`, nome, tamanho, data de modificação rotulada `created_at` e URL. A busca pode incluir ZIPs em construção. A tela consulta ao abrir e após sucesso. Linhas 60, 253–279, 435 e 461–492. | Substituir o inventário global pelo histórico do titular, inclusive pedidos sem ZIP. Mostrar tamanho, data de conclusão e total de ZIPs vigentes do titular. O total original incluía arquivos de todos os usuários. RF-007 e RF-009. |
| ER-10 | `GET /download/:filename` entrega um anexo ZIP ou 404 para arquivo ausente. Há também acesso estático a `/uploads` e `/outputs`. As rotas não verificam a identidade nem o vínculo com o vídeo. Linhas 30–65 e 236–251. | Preservar o download repetido pelo titular. Eliminar o acesso público aos originais, imagens e resultados, inclusive por endereço direto. RF-001, RF-008 e RF-009. |
| ER-11 | A aplicação tenta remover o original após sucesso e apagar temporários ao sair de `processVideo`. Não há prazo de expiração dos ZIPs. Falhas de gravação ou processamento podem deixar originais ou resíduos. Linhas 98–123, 129–131 e 160–169. | Distinguir o que precisa sobreviver a uma retomada do que já pode ser apagado. Informar prazo de download. RF-013 e RF-014. |
| ER-12 | Falhas de recepção ou extensão retornam 400 e de gravação, 500. Erros de extração, ausência de quadros e falha ao compactar podem voltar com 200 e `success:false`. A tela incorpora a mensagem em HTML, inclusive saída do FFmpeg. Linhas 75–123, 142–169 e 427–450. | Separar recusa, falha de processamento e indisponibilidade de consulta. Apresentar motivo útil e seguro. Guardar o desfecho e avisar o titular. RF-003, RF-010 e RF-011. |

### O que já existe e o que fica para depois

| Comportamento do protótipo a preservar | Recurso adicional adiado |
|---|---|
| Durante o envio, a tela exibe “Processando vídeo...” e, ao terminar, informa sucesso ou erro (ER-01 e ER-07). | Percentual de progresso e envio de confirmação de sucesso por canal externo. |
| Um vídeo por envio. O usuário pode enviar o arquivo outra vez (ER-02). | Seleção em lote, cancelamento e reprocessamento do original sem novo envio. |
| Lista de ZIPs com nome, tamanho, data e link para baixar novamente (ER-09 e ER-10). A nova versão restringe a lista ao titular. | Galeria e edição de imagens. |
| Imagens amostradas em PNG e reunidas em ZIP (ER-06). A taxa passa a ser configurável. | Modo dedicado a extrair cada quadro original. |

O protótipo não tem gestão de contas (ER-10). A página 3 do enunciado exige acesso com usuário e senha. Cadastro público, papéis administrativos e recuperação de senha permanecem adiados.

### O que a listagem não consegue reconstruir

No protótipo, uma lista vazia pode significar que ninguém enviou um vídeo, que há um processamento em andamento ou que o último processamento falhou. O nome do ZIP fornece apenas a data e a hora até o segundo. A contagem e a relação de imagens aparecem na resposta do envio e não voltam em `/api/status`. Um usuário que perde essa resposta não consegue relacionar com segurança um ZIP ao vídeo original. Por isso o histórico deve começar no aceite e manter uma relação explícita entre titular, solicitação e resultado.

## Comparação com o enunciado

As linhas abaixo cobrem a introdução, as funcionalidades essenciais, os requisitos técnicos e os entregáveis. A [revisão funcional](revisao-funcional.md) explica as decisões sobre essas lacunas. Os IDs levam ao [catálogo funcional](especificacao-funcional.md) e aos [critérios de aceite](cenarios-de-aceite.md).

| Origem no PDF | Situação no pacote | Consequência para a fase |
|---|---|---|
| p. 2, enviar vídeo e baixar imagens em ZIP | O caminho principal existe. ER-01 a ER-04 e ER-06 a ER-10. | Preservar o resultado de ponta a ponta e verificar seu conteúdo. RF-002 a RF-008. |
| p. 3, processar mais de um vídeo simultaneamente | A chamada espera o FFmpeg. Isso por si só não prova execução serial. ER-05 revela risco de colisão. | Demonstrar sobreposição real das extrações e separação de resultados. RF-012. |
| p. 3, não perder pedidos em picos | Sem registro persistente da solicitação ou retomada no código. O disco contém arquivos avulsos. ER-04, ER-09 e ER-11. | Comprovar preservação de cada envio sob carga, inclusive depois de uma interrupção. RF-004 e RF-013. |
| p. 3, usuário e senha | Nenhum controle de conta nas rotas. ER-10. | Identificar o titular e proteger operações, arquivos e consultas. RF-001 e RF-009. |
| p. 3, listar status dos vídeos de um usuário | ER-09 lista arquivos de todos, sem pedidos pendentes ou falhos. | Manter uma entrada por solicitação e por titular. RF-007 e RF-014. |
| p. 3, possibilidade de notificação de erro | ER-12 só fornece resposta imediata à tela aberta. | Definir a falha que dispara o aviso e o comportamento quando o canal falha. RF-010 e RF-011. |
| p. 3, persistência e possibilidade de escala | Há arquivos locais. Não há histórico recuperável, coordenação de retomada ou evidência de aumento de capacidade. | Verificar recuperação e capacidade sem depender do processo original. RNF-001 e RNF-002. |
| p. 3, GitHub, testes e CI/CD | Não há testes nem fluxos de integração no ZIP. A distribuição em ZIP não permite inferir o histórico de versionamento original. | Evidenciar versionamento, testes e automação da nova aplicação. RNF-003 a RNF-005. |
| pp. 2–4, arquitetura, exemplos e tecnologias | `go.mod` indica Go 1.21 e Gin. `Dockerfile` instala FFmpeg e inicia `main.go`. O próprio arquivo se apresenta como exemplo de práticas ruins. | Justificar a arquitetura na etapa posterior. A lista recomendada não obriga a conservar a linguagem, o empacotamento ou as rotas. |
| p. 4, documentação, script, links e vídeo | O pacote de exemplo não traz esses entregáveis da nova versão. | Manter uma conferência separada dos [itens de entrega](cenarios-de-aceite.md#entrega), incluindo o limite de dez minutos. |

## Duas ambiguidades que mudam o resultado

**Quantas imagens entregar?** A tela promete todos os quadros extraídos, enquanto o filtro seleciona uma amostra por segundo. Um vídeo de 30 segundos a 30 quadros por segundo tem 900 quadros. Na especificação, o mesmo vídeo produz 30 imagens na taxa padrão proposta e 10 com `1/3`. A configuração por envio é uma decisão de produto de 27/12/2026. O protótipo usa taxa fixa. A escolha dos instantes de captura segue a proposta de RN-004, sem presumir equivalência exata com o filtro original.

**O que é um pedido concluído?** Se duas contas enviarem vídeos no mesmo segundo, as duas rotinas podem escrever no mesmo diretório, apagar os arquivos uma da outra ou disputar o mesmo ZIP. Uma contagem de dois sucessos na tela não provaria que cada usuário recebeu o seu vídeo. O aceite precisa comparar os identificadores, o conteúdo de cada imagem e o acesso pelo titular.
