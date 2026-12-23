# O elenco do TOPETE · como usar
**Só leitura para os outros filmes.** Falta uma cara, um gesto, uma roupa? Peça à sessão `2f7c6ef5` (`cos avisar`). Pessoa nova é sua: crie na pasta do seu filme e devolva no fim.
**Quem é cada um** (uma frase, um desejo, um segredo, um medo, manias): `videos/cnv-ep2-acredita/elenco/fichas.md` no my-hub; hoje em `~/.local/share/my-hub/topete-ep2/elenco/fichas.md`. Leia antes de escrever a fala.

## Copie e rode
`src/elenco/exemplo.tsx` é uma cena inteira de 6 s com os quatro. Foto: `node scripts/previa.mjs` com a composição `ELENCOEX` (ou `ELENCOEXlista`, que recebe segundos soltos).

| Pessoa | Corpo (`gente.ts`) | Jeito | Objeto (`objetos.tsx`) | Estado |
|---|---|---|---|---|
| Você | `HEROI` | `VOCE` (`heroi.ts`) · manias `atoa`, `empurra` | tubo de pasta no bolso (já vem no corpo) | pronto 23/12 |
| Lia, 8 anos | `LIA` | `IRMA` (`lia.ts`) · `encara`, `canta` | `<MochilaLia pula pedras>` em `costas` | pronto 23/12 |
| Teo, o melhor amigo | `TEO` | `AMIGO` (`teo.ts`) · `testa`, `abaixa`, `reve` | `<Fone d s>` e a pose `FILMA` | pronto 23/12 |
| Duda, a da fila | `DUDA` | `FILA` (`duda.ts`) · `semSom` | `<SucoNaMao d s>` | pronto 23/12 |
| Mãe, turno da ponte | `<Mae at a={AD_MAE.gesto}>` | `TURNO` (`mae.ts`) | vem vestida (corda, chave, parafuso no coque) | pronto 23/12 |
| Avó | `<AvoE …>` | `VO` (`avo.ts`) | fita métrica, faquinha, novelo da cor do moletom dele | pronto 23/12 |
| Professor Gil | `<GilE …>` | `PROFESSOR` (`gil.ts`) | caderno, relógio, caneta azul | pronto 23/12 |
| Dona Nora | `<NoraE …>` | `CANTINA` (`nora.ts`) | casquinha no guardanapo, colher de pau | pronto 23/12 |
| A turma (Bia, Davi, Ravi, Cora, Léo, Mel, Gui, Yuki, Beto) | `TURMA[i]` | sem jeito próprio ainda: `seq` + `F` | uma coisa na cabeça de cada um | pronto 23/12 |

**Trocar a cor de alguém da turma:** `{ ...TURMA[4], top: "#…", topD: "#…" }`: o tecido acompanha. **Dona Nora mais nova:** `<NoraJovem.Provider value="#a8653c">` tinge o cabelo; `top` muda o cardigã.
**Extra ou figurante novo:** `pessoa: corpoTurma("nome")` (`turma-corpo.tsx`) já dá orelha, nariz, tricô e sarja a qualquer ficha da v4.
**Roupa que sai do corpo** (saia, avental): `folga(u)` na pessoa diz onde a mão para; sem isso ela afunda no pano.

## Como cada um atua
- Todo `Jeito` tem `anda(fase)`, `espera(u)`, `ouve(u)`, `ri(u)`, `mente(u)`, `vergonha(u)`, `orgulho(u)` e `mania`. `u` = segundos desde o começo do gesto; `fase = metros andados × Jeito.passo` (assim o pé não escorrega). **Nunca use `anda()` puro num personagem com nome.**
- Cara e gesto à mão: `seq(u, [[quando, [F.cara, {retoques}], quantoDemora], …])`. Mão num lugar do mundo: `w: { pos, ry, w0: [[x,y,z], peso], w1: … }` (0 = mão direita da pessoa, 1 = esquerda).
- O topete dele é o sentimento: `tu` (0 em pé, 1 caído). O cabelo dos outros balança sozinho.
- Teo sem boné: `<Vivo semBone>`; aba puxada: `bone={0.35}`. A gola da Lia sobe até os olhos com `nk` negativo e `sh` alto (`IRMA.vergonha`).

## O que não pode mudar
Cara e silhueta do herói (aprovadas pelo Lucas) · as duas cores de cada um · o curativo igual do herói e da Lia · pele branca · o Teo só **abaixa o celular** quando é sério: é o gesto mais caro dele, no máximo uma vez por filme curto · o Gil só **levanta os olhos** uma vez.
**Segredos para quem revê** (não explique na voz): a caixinha de curativos no bolso do Teo e a pulseira com as cores do herói · a pedra do raio dentro do pato da Lia e a sétima conta da pulseira, verde, longe das outras · o canudo mordido atrás da orelha da Duda.

## Cuidados que já custaram caro
Uma mão com um dedo só esticado lê como ofensa: use «aberta», «punho», «pinca» ou «solta». Braço cruzado e mão no peito: confira com `scripts/maos.tsx` e `scripts/mao-atravessa.tsx` (as roupas novas são mais grossas que as antigas). Rosto de frente vazio = falta olhar: dê `gx`/`gy` e um terceiro gesto a todo plano de mais de 1,5 s. `q` = tamanho da textura do rosto (1.200 a 2.000 em close, 500 ao fundo com `lod={1}`).

## Bancadas
Composições `HEROI`, `LIA`, `TEO`, `DUDA`, `MAE`, `AVO`, `GIL`, `NORA`, `TURMA`: segundo n = vista n (frente, sorriso, perfil, tédio, costas, espanto, corpo, anda, espera, mãos, pés, ri, fúria, vergonha). À esquerda como era, à direita como ficou.
