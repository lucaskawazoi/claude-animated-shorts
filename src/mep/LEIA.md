# Mundo em Peças em pé — kit do formato da Torre Eiffel

Cópia de `src/quempaga/` do ramo `camadas/quempaga` (commit em `ORIGEM-quempaga.txt`), com a mesma matemática (`HB`, `G`,
`HW`, câmera, Janela). O canal tem a mais o **balão de fala**, as **zonas do aplicativo**, a **legenda só do narrador** e o
**carimbo de várias linhas**. Lá, por sua vez, era cópia do kit do Ecos (`../ecos/`, deitado, 1920×1080) para o quadro do
Shorts (1080×1920, 30 fps). Nada aqui importa de `../ponzi`, `../ecos` nem `../mep-a`.

| arquivo | o que é |
|---|---|
| `motor.tsx` | câmera de furo, camadas, dissolução, `hits`, `atmos`, legenda (`Caption`), `SEGURA`; imagens em `public/mep/` |
| `kit.tsx` | `P O BG T K chuva portal mergulho mergulhoJanela BGP`, alturas padrão em pé (`HB G HW`), `medidas(…)` |
| `camadas.tsx` | `cena Wc platec pxc fatias figP figura Pf Pg H nitido Janela janelaL Stamp STAMPL Raios Fumaca Fundo FONT` |
| `balao.tsx` | **do canal**: `Balao quebra sobreCabeca Zonas APP soNarrador` |
| `teste.tsx` + `index.tsx` | a prova (`MepTeste`, 8 s, imagens do canal) |
| `confere.ts` | conferidor de bordas das fatias, quadro a quadro, sem renderizar |
| `fatias.py` | `bordas` (gera `bordas.json`) e `ponto` (qual fatia é o chão num ponto da pintura) |
| `prancha.py` | prancha de quadros parados com as linhas da faixa segura |
| `render-amostra.sh` | vídeo de amostra, só no notebook |
| `medidas.json` | medidas dos recortes do canal (as oficiais chegam aqui; até lá, `medidas({…})` no episódio) |

## Números do quadro em pé (câmera em z = 0, d = 10 = 1 px por unidade)

- Cenário em pé 1024×1536 a `HB` = 2400 de altura → 1600 × 2400 de tela (1,5625 px de tela por px de pintura); o quadro vê
  a pintura de x 166 a 858 e de y 154 a 1382. Ponto da pintura → tela: `x = 540 + (px − 512)·1,5625`, `y = 960 + (py − 768)·1,5625`.
- `G` = 566 (pé de `P` em y 1526 de tela, 79,5%), `HW` = 891 (topo da cabeça de `P` em y 635). `ESC` = 2400/1400.
- Legenda (`Caption`): centro em 71% = y 1363; a caixa vai de 1263 a 1463; as letras (corpo 96 + contorno 12) de ≈ 1310 a
  1420 (medido no quadro: miolo branco de «levou» em 1326–1388). Fica toda acima do título do aplicativo (y ≥ 1560).
- Folga do cenário inteiro em z = 0: ±260 px dos lados, ±240 em cima e embaixo; cresce quando a câmera avança.

## O que o canal tem a mais

- **`Balao(txt, ponta, d, from, to, { lado, grito, tamanho, largura })`**: camada HTML no mundo, à frente de quem fala
  (d − 0,01); caixa alta, Baloo 800, até 3 linhas de 13 letras; `tamanho` = corpo em px de tela com a câmera em z = 0
  (padrão 60; cresce com a câmera). `lado: "esq"` (padrão) = quem fala à esquerda do balão; `grito: true` = borda em pontas
  e tremida. Precisa de `FONT` nas camadas do plano (a mesma camada do carimbo).
- **`sobreCabeca(pessoa, { pose, folga })`**: a ponta da cauda logo acima da cabeça. `pessoa` = a camada de `P`/`Pg`/`Pf`/
  `figura` ou a `Fig` de `figP`; `pose` = o recorte depois do `swap`, se o balão vem depois da troca. Não acompanha `mv`.
  ```tsx
  const VISITA = Pf(FACH, "visita-fala", 300, 1045, 10, 380, { swap: [[0.9, "visita-trava.png"]] });
  const TIA = figP(SALA, "neide-bacia", 420, 1075, 10, 520);
  layers: [FONT, …, VISITA, Balao("Que casa…", sobreCabeca(VISITA), VISITA.d, 0.2, 1.5)]
  layers: [FONT, …, figura(TIA, T_AB, 0.7), Balao("E o meu salpicão?", sobreCabeca(TIA), TIA.d, 4.7, 6.2, { grito: true })]
  ```
- **Zonas** (`<Zonas/>` no índice, ligado por `PROPS='{"zonas":true}'`): não recebem rosto, balão nem texto do mundo:
  título do aplicativo y ≥ 1560; botões x ≥ 920 entre y 880 e 1700; faixa da legenda 66–76% (y 1267–1459). Desenha
  também as linhas do pé (1526) e do topo da cabeça (635) de `P` em d 10.
- **Legenda só do narrador**: `soNarrador(words)` filtra `audio/B/words.json` do episódio (`{w, s, e, quem}`) para
  `quem = "N"`. A `Caption` aceita buracos de tempo (some 0,5 s depois do fim da última palavra); o fim da palavra
  seguida de personagem é encurtado para a legenda sumir quando ele começa.
- **Carimbo de várias linhas**: `STAMPL("ELOGIOU,\nLEVOU", xw, yw, d, ww, from, rot)` — com `\n` o corpo sai da linha mais
  longa e a altura do número de linhas (`alto` é ignorado); ponha `hits: [from]` no plano para o impacto.

## Portal em pé (Janela) com gente dentro

```tsx
const WIN_D = 9.995, WIN = Wc(FACH, 351.5, 478.5, WIN_D), WIN_HP = 200 * pxc(FACH);   // centro e altura do vão na pintura
const WIN_A = (SALA.W / SALA.H) * (SALA.h / 1920);                                     // 0,83: o máximo para pintura em pé
cam: [K(0, …), …, K(3.0, [-232, 58], 2.05, 0, "l"),                                   // segura; daí mergulha subindo
  ...mergulhoJanela(3.0, T_AB, [-232, 58], 2.05, WIN, WIN_D, WIN_HP).slice(1)]
layers: [FONT, BG("cen-fachada-dia", 10, HB, 0, 1024 / 1536), …,
  janelaL(SALA, [TIA], WIN[0], WIN[1], WIN_D, WIN_HP, WIN_A, { moldura: "nenhuma" })]
// plano seguinte: { a: T_AB, fade: 0, cam: [K(T_AB, [0, 0], 0), …], layers: [FONT, BG("cen-sala", …), figura(TIA, T_AB, 0.7)] }
```

- **Proporção da Janela**: de 9:16 (0,5625) até (W/H)·(2400/1920) da pintura de dentro = **0,83 se ela for em pé**
  (1,875 se deitada). Mais estreita, no fim do mergulho sobra parede dos lados; mais larga, as beiradas da janela ficam
  vazias. Neste canal: o **janelão da fachada** tem vão 287×200 entre os batentes (1,43) e 191×200 entre as cortinas
  pintadas: a Janela de 0,83 entra entre as cortinas e sobram ≈ 12 px de pintura da fachada de cada lado; a **porta** da
  fachada (131 × ≈ 300, 0,43) é estreita demais.
- A Janela fica um fio à frente do cenário (9,995 para BG em 10) e atrás do balão (d − 0,01 de quem fala): na ordem do
  motor, quem tem d menor é desenhado por cima.
- Cenário inteiro (BG, sem fatias) com gente: ponha a gente na mesma d do cenário (10): o pé fica colado no chão pintado com
  qualquer câmera. `confere.ts` não olha BG; nele o risco é o `cover` ampliar (descola gente e janela): fique nas folgas acima.

## Armadilhas (do kit do Quem Paga; valem aqui)

- **Olhar para baixo mostra a beirada do chão.** A fatia da frente (p4, d = 6) encosta na beirada de baixo da pintura. Com a
  câmera em z = 0 ela aguenta só cy ≈ +144 de mundo; avançando, aguenta mais (z = 2 → cy ≈ 330; z = 3 → cy ≈ 430). Para
  enquadrar o pé de alguém acima de 80% da altura, **avance e desça juntos**. Rode `confere.ts` a cada mudança de câmera.
- **Pé de quem está na pintura a z = 0 cai em 80% da altura** quando ele pisa em y ≈ 1137 de 1536. Pé mais embaixo só
  aparece com a câmera avançando e descendo.
- **Pessoa na fatia errada escorrega.** Pergunte a fatia do chão: `fatias.py ponto public/mep/prof/<cen> <x> <y>`.
- **O portal que entra precisa mostrar o que o plano seguinte mostra no corte**, inclusive quem está lá (`figs` da Janela =
  as mesmas `Fig` do plano seguinte, com `figura(…)`).
- **Mergulho atravessa gente.** Comece o mergulho com o portal já visível e por cima da cabeça de quem está na frente.
- **Texto no mundo e balão**: entre 10% e 80% da altura, fora da faixa da legenda e das zonas do aplicativo (confira com
  `zonas`). Câmera que sobe empurra o que está no mundo para baixo: na prova, subir logo depois do carimbo levou-o para baixo
  da palavra «levou» (a legenda fica até 0,5 s depois do fim da palavra). Segure a câmera até a legenda sumir.
- `fatias.py bordas` tem de rodar de novo depois de fatiar cenário novo.

## Imagens novas

- Cenário em pé 1024×1536 (`cena(nome, ds, 1024, 1536)`); o que pedir no texto: chão onde as pessoas pisam até 74% da altura,
  nada importante nos 15% de baixo nem fora dos 2/3 do meio da largura, e um objeto-portal com proporção entre 9:16 e 0,83
  (porta larga, quadro, janela estreita, jornal, tela de celular).
- Bonecos: recortar e medir com `videos/nesse-mundo/camadas/ferramentas/medir.py` (my-hub) para `medidas.json` desta pasta.
- Fatias: `fatiar-profundidade.py` (mesma pasta de ferramentas) em `public/mep/prof`, depois `fatias.py bordas … src/mep/bordas.json`.

## Conferir e renderizar (na raiz do palco/motor)

1. **Bordas** (fatias), em menos de 1 s: `bun src/mep/confere.ts src/mep/teste.tsx` → «nenhuma borda à mostra» ou a lista.
2. **Quadros parados** (na VM só quadro parado; quadro = segundo × 30; 0.5 = meia escala; junte todos os quadros numa chamada
   só, cada chamada empacota o projeto de novo; o TMPDIR precisa de caminho curto, dentro do worktree o Chrome cai com
   «Socket path too long»):

   ```
   mkdir -p /home/lucaskawazoi/.cache/mep-camadas/tmp && NA_VM=1 TMPDIR=/home/lucaskawazoi/.cache/mep-camadas/tmp REMOTION_TMP=/home/lucaskawazoi/.cache/mep-camadas/tmp PROPS='{}' ENTRY=src/mep/index.tsx COMP=MepTeste CONC=2 timeout 1200 node scripts/render.mjs still <pasta>/f 15,75,122,123 0.5
   ```

   Com zonas: `PROPS='{"zonas":true}'`. Apague o TMPDIR no fim. (A trava do worktree do my-hub recusa a linha composta:
   ponha-a num `.sh` e rode `bash arquivo.sh`.)
3. **Prancha**: `uv run -q --with pillow python -I src/mep/prancha.py <pasta>/prancha.jpg <pasta>/f 5 15 75 122 123`
   (linhas ciano = 10% e 80%, magenta = faixa da legenda 66–76%).
4. **Tipos**: `node_modules/.bin/tsc --noEmit -p tsconfig.json` (tsc 7, ≈ 1 s, verifica `src/` inteiro).
5. **Vídeo de amostra, só no notebook**: `scripts/rodar-no-notebook.sh <pasta do motor> -- bash src/mep/render-amostra.sh`.

**Tempo medido** (10/12, VM com carga 113–120, duas chamadas em paralelo, meia escala): empacotar ≈ 75–110 s por chamada;
quadro parado 2,7–9,7 s (média ≈ 5,4 s); 14 quadros em 147 s, 12 em 205 s, 4 em 97 s (com o empacotamento).

## A prova (`teste.tsx`, 10/12)

Fachada de dia (inteira) → visita e Robson na calçada (`Pf`, pé em y 1045 da pintura, 380 px de altura); balão «QUE CASA…»;
troca de pose em 0,9 s; carimbo «ELOGIOU,\nLEVOU» com impacto em 2,5 s; mergulho pelo janelão de 3,0 a 4,1 s; sala (inteira)
com a tia (`figP` em (420, 1075), 520 px); grito «E O MEU SALPICÃO?»; troca de pose em 6,4 s; legenda só do narrador.
Visto nos quadros: pé no chão com sombra, balões fora das zonas, carimbo acima da faixa da legenda, linhas de impacto até as
quatro bordas, quadros 121/122 → 123/124 do corte sem salto (a tia no mesmo lugar e tamanho). Não visto: o movimento em vídeo
(o mergulho para de 7%/quadro para ≈ 1%/quadro no corte, como no kit do Quem Paga) e cenário fatiado (não havia `prof/` do canal).
