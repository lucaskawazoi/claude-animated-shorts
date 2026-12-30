# TFW6: onde está e como seguir (sessão 954b8af1, começada ter 29/12/2026)

**Não espera mais a leitura de sexta** (Central, 29/12 22h58; Lucas, 27/12: «Segue com dois por semana»). Vai ao ar ter 5/01, 21h.
**Capa já escolhida (Lucas, Ilha FOURTH, 29/12 ≈19h, «Sim, troca todas»):** `capas/D-conjunto.jpg` («YOUR DOG SEES HIM», violeta). A capa não é mais pergunta. Regra: `channels/capas/the-fourth-watch.md` do my-hub.

| Passo | Estado |
|--|--|
| Roteiro (69 parágrafos; o p5 virou p5 + p6 em 29/12, e tudo depois andou um número) | pronto, conferido |
| Voz inteira, 19 min 12 s (`voz/`) | pronta; transcrição 0,998 |
| **1ª aprovação**, Ilha `TFW6`: trecho de 1 min 52 s + roteiro inteiro (`postar1.py`) | **sim do Lucas 29/12 23h47** («Sim: grava o Nathan e faz os 2 min») |
| **2ª aprovação**: amostra de 3 min 33 s (`postar2.py`) | **sim do Lucas 30/12 0h37** («Sim: faz o filme inteiro») |
| Filme inteiro, 19 min 36 s, 391 planos → `tfw6.mp4` (`filme-inteiro.sh`, nuvem, 12 min, US$ 0,28) | feito 30/12 2h35; conferência em `conferencia/` |
| Crítico das folhas (30/12 1h45, `pesquisa/prova/`): 25 apontamentos, 16 consertados | luz do vagão, montanha de fogo, a mala que cai, Bess aos pés, sementes, sapato, Nova York |
| Leitura «vem ou fica» (`pesquisa/vemfica-r1.txt` e `r2.txt`) | 10 de 10 «fica»; risco 5 → 2 a 4 com a frase nova da p68 («stay») |
| Texto que mudou depois do sim dele | p68 (última frase) e p50 («the river ice»); está dito no texto da mesa |
| Mesa seg 4/01 21h00 · envio ter 5/01 19h45 (e 20h15) · conferência 21h10 | relógios armados e ensaiados em seco 30/12 2h43 (`arma.sh`, `tfw6.py`); comentário do Lucas avisa a Central |

Rascunho sem o Nathan: `EP=ep6.py ATE=12 RASCUNHO=1 NA_VM=1 uv run --with pillow --with numpy python filme.py plano` e `prova`. Imagem: `python3 gera.py <nome>` (assinatura, custo zero).
O último parágrafo (próximo episódio) é o único que depende de o canal seguir: dá para regravar só ele.

## Direção de imagem que o roteiro já supõe
- **O rosto do Tesla não aparece no trem.** Eleanor não o vê, e nós também não: mãos, saquinho de alpiste, chapéu, silhueta contra a janela com neve. Retrato real só em p10 e no trecho final do que é registro.
- O bilhete é a lista: sete quadrinhos, um furo por sinal, com o estalo do alicate. Entra vazio em p4, volta inteiro em p65. O segundo bilhete só aparece em p61.
- p48 (a mala): uns 2,5 s de vento, sem trilha, antes do gelo quebrar. Imagem escura com neve passando, nunca quadro preto.
- p45 repete os três movimentos da jumenta (sai de lado, aperta o pé, deita): os mesmos três enquadramentos voltam em gravura na p50.
- p64 é o mesmo quadro da p2: o cachorro levanta a cabeça e olha a porta.
- Termômetro de Herschel (p31): faixa de cor real na mesa, o termômetro desce onde não há cor.

## O que os críticos disseram e o que mudou

- **Nathan (p5):** o gesto dele em «put your hand on it» deixava um dedo sozinho no quadro (1:02). Resolvido com `corta=(5.6, 7.75, imagem)` no `AP`: imagem em tela cheia sobre a fala. Vale para as falas p40, p52 e p67 também.
- Render da amostra na nuvem: 5 min, US$ 0,11 (`rodar-na-nuvem.sh envio-amostra`). Apagar `envio-*/ep6.mp4` antes de reenviar, senão sobe junto.

- **Imagens da amostra (29/12, 23h30, crítico de contexto limpo): 12 apontamentos, 9 consertados** (coleira cortada, poltrona que «perdia» a mulher, janela de dia, cena de 1935 sem rótulo, silhueta parada 7 s, imagens repetidas). Mantidos: vinheta de 2 s já aprovada, cadela sentada (é o que a frase diz), cachorro de costas.
- Leitor frio da abertura: entendeu o que ganha e ficaria; reclamou que nada falava de Bíblia antes das capas com Jesus. Entrou na 4ª frase da promessa.
- Capas: a A é a mais clara para ele; a B perde o homem dormindo no tamanho do celular; a C parece vídeo de luto.
- Ritmo: resposta do título estava vaga («the rest of the room»). Virou uma resposta concreta, tirada de 2 Reis 6:16 (texto final na p39). Saíram os sapos da Itália e a contagem repetida da jumenta; os sinais 1 a 4 perderam o molde igual.
- Fatos: corrigidos a carne dos corvos, o rei convencido a jogar Daniel aos leões, o saquinho de papel, os dois bilhetes dobrados, a hora da conversa e a frase de Jesus (João 14:19 diz que os discípulos o veriam).
- Mantido contra o crítico: «fifteen of the eighteen» (Medical Xpress e NBC trazem o número, e o resumo do estudo confirma a desconhecida) e «coldest month» (National Weather Service).

- Última leitura às cegas (roteiro inteiro): lembrou os 7 sinais e entendeu a história. Consertado: de onde vem a porta aberta, quem avisou a parada, a pista do segundo bilhete (p9), como ela reconhece Tesla no jornal, quem fala na p40 e a resposta do título («the ones that God has sent to stand with us»). Mantida contra a leitura a p68, que diz o que é registro e o que é invenção: sem ela o título vira mentira.
