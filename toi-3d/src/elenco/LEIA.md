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
**Extra ou figurante novo:** `pessoa: corpoTurma("nome")` (`turma-corpo.tsx`) já dá orelha, nariz, tricô e sarja a qualquer ficha da v4; rosto próprio, veja abaixo.
**Roupa que sai do corpo** (saia, avental): `folga(u)` na pessoa diz onde a mão para; sem isso ela afunda no pano.

## O rosto e o cabelo de cada um (24/12, só com `arte: 2` no plano)
Nome exportado, altura do olho, tamanho da cabeça, poses e `F.*` são os mesmos: **cena já escrita ganha o rosto novo sem ninguém mexer nela**. Sem `arte: 2`, tudo é ponto a ponto como era.
- **Rosto:** `rosto/<nome>.tsx`, um arquivo por pessoa: cabeça (`volume.tsx`), olho, sobrancelha, boca, linhas (`traco.ts`) e `jeito(c, w)` = o que só ela faz em cada cara. Turma, Lia, Teo, Duda e professora: `rosto/quem.ts`; mãe, avó, Gil e Nora: `adultos.ts`; quem mora na cidade: `rosto/povo/`.
- **Cara nova:** `F.mentira`. O `mente(u)` de cada jeito já a usa.
- **Cabelo:** por estilo (`Def.hair`), em `cabelo/<estilo>.tsx`; o nome da pessoa escolhe o corte. Vale para qualquer figurante. Peça da cor do cabelo dentro da cabeça ganha fio e brilho sozinha (`src/pecas/cabelo.ts`).
- **Figurante com rosto:** `morador("zeladora", { …sua ficha })` (`rosto/povo`). Nomes: padeiro, dorry, brogy, motorista, maquinista, prefeito, pintor, mae-teo, mae-bebe, dona-gato, pedalinho, corredora, varal-ela, zeladora, pipoqueiro, magico, carteiro, velhinho, varal-ele, goleiro e velho (o herói setenta anos depois). **`vizinho` e `noiva` aceitam a cor de cabelo da sua ficha** (os outros têm cor própria). O elenco de fila (`src/v4/gente-fila.tsx`) já se veste sozinho com estes rostos.
- **Foto:** `ALVO=src/elenco/estudio.ts src/pecas/estudio/ver.sh gil.0,gil.5 folha.jpg` com `W=1800 H=900`. Folhas: 0 seis caras · 1 voltas · 2 sem cabelo · 3 de perto · 4 todas as caras · 5 cabelo em volta; `nus.0` e `povo.0` = todos sem cabelo, `.2` = com cabelo.
- **Criança não tem maquiagem.** Ninguém é retrato: cada um mistura três ou quatro pessoas reais, e um leitor limpo não pode reconhecer nenhuma.

## O herói e as caretas (24/12)
Herói: o A, com o topete em três pontas (`rosto/heroi.tsx`). O topete reage à careta: fica em pé, murcha ou vai no vento.

**Só o nojo é feio, e no máximo uma vez por filme** (Lucas, 24/12 04h02: «as expressões devem ser mais bonitinhas. Apenas o nojo deve ser feio, essa eh a graça»). Na tecla da cena: `{ ct: "feliz", cf: 1 }`.
- **Como entra:** cara séria por 6 a 10 quadros, salto em 2, segura 12 a 20 (só o traço treme), volta em 4 à cara séria. No máximo uma a cada 8 s, e uma pessoa por vez; todos juntos, uma vez por filme.
- **De qualquer um** (`rosto/caretas/index.ts`, `POSES`, já com o corpo): `choque` `feliz` `convencido` `raiva` `choro` `mentindo` `babando` `tramando` `zoeira` `alma` `semGraca` `nojo`. No `choque`, `a0` e `a1` mudam o tamanho de cada olho e `mc` a boca: numa mesa cheia, dê uma medida a cada um.
- **De uma pessoa só** (`rosto/caretas/turma.ts`, `POSES_TURMA.<quem>`, duas de cada): `lia-motor` `lia-mentira` · `duda-vi` `duda-riso` · `teo-narrador` `teo-ficha` · `mae-dormindo` `mae-chave` · `avo-inocente` `avo-fareja` · `vo-siesta` `vo-menino` · `gil-errada` `gil-conta` · `nora-zero` `nora-vende` · `caio-orelhas` `caio-sorriso` · `breno-desmonta` `breno-bigode` · `tadeu-olho` `tadeu-gota` · `iris-fogo` `iris-bufa`. Nenhum usa a do outro.
- **De lado:** acima de uns 12° da câmera a cabeça vira sozinha para o público enquanto a careta dura (conferido de 0 a 60°). De costas, não há careta.
- **Pose pronta é incompleta:** `POSES.feliz` vai sempre dentro de `P0(…)` ou de `seq(…)`; solta em `p`, ela trava o render. Conferência em segundos: `EP=tpN apoio bun scripts/maos.tsx`.
- **De noite** (`rosto/caretas/sono.ts`, `POSES_SONO`, qualquer pessoa): `bocejo` `engole` `cochila`.
- **Os rivais** vêm de `src/elenco/rivais.ts` (`CAIO`, `BRENO`, `TADEU`, `IRIS`), nunca de `gente`: dá volta de importação e a página não abre.
- Ver: `QUEM=caretas` ou `QUEM=careta-de:gil,nora` no estúdio de fotos.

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
