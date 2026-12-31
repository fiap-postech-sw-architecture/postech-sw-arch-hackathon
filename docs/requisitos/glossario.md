# Glossário do levantamento

[Requisitos](requisitos.md) · [Linguagem ubíqua e identificadores](../../ddd/glossario.md) · [Mapa de contextos](../arquitetura/mapa-contextos.md)

A pessoa que entrevista registra a expressão usada e confirma o significado com um exemplo. O [vocabulário do domínio](../../ddd/glossario.md) é a referência compartilhada para nomes técnicos.

| Expressão na conversa | Pergunta para desfazer a ambiguidade | Como registrar |
|---|---|---|
| “Eu sou o dono” | É quem opera a conta, quem aparece no vídeo ou quem decide pagar? | Distinguir titular da conta, pessoa retratada, comprador e investidor. Só a sessão do titular autoriza o pedido. |
| “Meu vídeo já subiu” | Há uma referência, uma análise ou um protocolo? | A transferência pode estar completa e ainda faltar uma escolha. O protocolo identifica o pedido aceito. |
| “Quero uma imagem” | Do meio ou a primeira da sequência? | Em 2 s, centro usa 1 s. A taxa `1/3` usa 0 s. |
| “O vídeo é de 30” | São FPS da fonte ou imagens desejadas por segundo? | A cadência vem da mídia. A frequência de captura é a escolha periódica do titular. |
| “Faltou uma foto” | Dois instantes encontraram o mesmo quadro ou a leitura falhou? | Omissão comprovada gera aviso de contagem. Uma falha de leitura exige tratamento de erro. |
| “Deu cem por cento” | Do envio ou do processamento? | Medir bytes recebidos e conclusão do ZIP separadamente. |
| “Tentar outra vez” | Recuperar a confirmação, retomar trabalho ou obter outro resultado? | Repetir a intenção preserva o protocolo. Uma nova intenção exige outra referência. |
| “Expirou” | A janela de escolha, o ZIP ou o histórico? | Registrar o objeto, o marco de tempo e o horário com fuso. A conclusão permanece visível depois de vencer o ZIP. |
| “Guardar meu vídeo” | Continuar o mesmo envio, criar outro pedido ou montar um acervo? | P-02, F3 e F5 têm finalidades e autorizações diferentes. |
| “Deu certo” | O canal aceitou o aviso ou o titular recebeu o arquivo correto? | Verificar separadamente a publicação do ZIP, o download e a entrega do aviso ao canal. |

No índice de rastreabilidade, E1 a E13 identificam entrevistas e I-01 e I-02 identificam investidores fictícios. HD é a história de domínio, J a jornada, US a história de usuário, UC o caso de uso e CA o cenário de aceite. Os cartões técnicos usam um ponto, como E1.3. F1 a F5 pertencem ao produto dentro do Hackathon da fase 5 da Pós Tech.
