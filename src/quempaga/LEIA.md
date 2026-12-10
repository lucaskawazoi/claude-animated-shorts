# «Quem Paga?» em pé — kit do formato da Torre Eiffel

Cópia do kit do Ecos (`../ecos/kit.tsx`, `../ecos/camadas.tsx`, `../ponzi/motor.tsx`, deitados, 1920×1080) para o quadro
do Shorts (1080×1920, 30 fps). Não edite os originais: outras sessões renderizam de lá. O exemplo deitado é
`../ecos/gancho2.tsx`; o exemplo em pé é `teste.tsx` (9 s, só imagens de `public/ecos/`).

| arquivo | o que é |
|---|---|
| `motor.tsx` | câmera de furo, camadas, dissolução, `hits`, `atmos`, legenda (cópia do motor do Ponzi, medida pelo quadro) |
| `kit.tsx` | `P O BG T K chuva portal mergulho mergulhoJanela BGP`, alturas padrão em pé (`HB G HW`) |
| `camadas.tsx` | `cena Wc platec fatias figP figura Pf Pg H nitido Janela janelaL Stamp STAMPL Raios Fumaca Fundo` |
| `teste.tsx` + `index.tsx` | a prova (`QuemPagaTeste`) |
| `confere.ts` | conferidor de bordas quadro a quadro, sem renderizar |
| `fatias.py` | `bordas` (gera `bordas.json`) e `ponto` (qual fatia é o chão num ponto da pintura) |
| `prancha.py` | prancha de quadros parados com as linhas da faixa segura |
| `render-amostra.sh` | render do vídeo de amostra no notebook |
| `medidas.json` | medidas dos recortes do canal (vazio; o teste registra as do Ecos com `medidas(…)`) |

## O que mudou para ficar em pé

- **Cenário a 2400 px de altura** (`HB`; no Ecos, 1400). O quadro tem 1920 de altura; com 2400 sobra ±240 px em cima e
  embaixo com a câmera em z = 0. Um cenário deitado 1536×1024 fica com 3600 de largura: o quadro mostra só o terço do meio
  da pintura (x 537–998 de 1536) e sobra muita panorâmica para os lados; a altura é o lado escasso.
- **Mundo escalado por 2400/1400** (`ESC`): chão `G` = 566 (79% da altura), pessoa padrão `HW` = 891 (46% do quadro).
- **Geometria da pintura em objeto** (`cena(nome, ds, W, H)`): serve cenário deitado (os do Ecos) e em pé (os novos, 1024×1536).
  `Wc(c, x, y, d)` = ponto da pintura → mundo; `figP`/`Pf` põem alguém com o pé num ponto da pintura, altura em px da pintura.
  `Wp`, `plate`, `PX` continuam valendo para pintura deitada (código copiado do Ecos roda sem conta nova).
- **Portal em pé** (`Janela`/`janelaL` + `mergulhoJanela`): o Retrato do Ecos é a pintura inteira (1,5:1) e enche o quadro
  em 2400; em pé isso pede uma moldura larga que não cabe numa parede nem num jornal. A Janela mostra só o pedaço da cena
  seguinte que o quadro vai mostrar, numa moldura de proporção qualquer ≥ 9:16 (0,5625), e o mergulho termina quando ela tem
  a altura do quadro (1920). Serve moldura de quadro, porta, foto de jornal, tela de celular. `cheio: true` = o Retrato antigo.
- **Motor**: poeira espalhada pelo quadro em pé (era 2400 × 1500 de mundo; agora 1350 × 2670), raios mais largos
  (×√(altura/largura)), linhas de impacto desenhadas no tamanho do quadro (o viewBox 16:9 deixava as pontas de cima e de
  baixo sem linha), `atmos.de` (a poeira e os raios entram em 0,6 s num plano que começa num portal: a foto não tem poeira),
  legenda centrada em 71% da altura (faixa 66–76%), corpo 96 que encolhe em palavra longa («contribuintes»), contorno
  proporcional.
- **Soco de zoom do impacto volta a 1.** No motor do Ponzi o `+0,03` do impacto valia enquanto k > 0, ou seja, até o fim do
  plano: depois de um `hit` o plano inteiro ficava 3% maior e o corte para o portal pulava 3%. Aqui os 3% somem junto com o
  impacto (≈ 0,4 s). (O `../ponzi/motor.tsx`, que o Ecos usa, continua com o pulo: gancho2 tem `hit` em 5,82 e corte em 6,33.)
- **`chuva`** nasce 150 px acima do topo do quadro em pé (no 16:9 nascia dentro do quadro em pé).
- **`naTela`** (motor) separa a conta de onde a camada cai na tela, para o conferidor usar a mesma conta do render.

## Armadilhas

- **Olhar para baixo mostra a beirada do chão.** A fatia da frente (p4, d = 6) é o chão perto da câmera e encosta na
  beirada de baixo da pintura. Com a câmera em z = 0 ela aguenta só cy ≈ +144 de mundo; avançando, aguenta mais
  (z = 2 → cy ≈ 330; z = 3 → cy ≈ 430). Para enquadrar o pé de alguém acima de 80% da altura, **avance e desça juntos**.
  Rode `bun src/quempaga/confere.ts <seu arquivo>` a cada mudança de câmera: acusa, quadro a quadro, a fatia, o lado e quantos px.
- **Pé de quem está na pintura a z = 0 cai em 80% da altura** quando ele pisa em y ≈ 74% da altura da pintura
  (y ≈ 758 de 1024 deitado; ≈ 1137 de 1536 em pé). Pé mais embaixo só aparece com a câmera avançando e descendo.
- **Pessoa na fatia errada escorrega.** O chão de um ponto da pintura pode ser de outra fatia que a vizinha (no arquivo,
  (690, 790) é p3 mas (700, 760) já é p2). Pergunte: `uv run -q --with pillow --with numpy python -I src/quempaga/fatias.py
  ponto public/ecos/prof/<cen> <x> <y>`.
- **O portal que entra precisa mostrar o que o plano seguinte mostra no corte**, inclusive outro portal pendurado nele
  (no teste, a foto do jornal leva dentro a janela do café no lugar do mapa: `dentro` da Janela).
- **Retrato inteiro em pé**: o pedaço que aparece no fim do mergulho é só o terço do meio; o resto da moldura sai do quadro
  bem antes. Prefira a Janela.
- **Mergulho atravessa gente.** Quem está entre a câmera e o portal cresce e passa pela lente; comece o mergulho com o
  portal já visível e por cima da cabeça de quem está na frente (no teste, o mapa está acima e à esquerda do Conde).
- **Texto no mundo**: confira na prancha que cai entre 10% e 80% e fora de 66–76% (a legenda passa por cima de tudo).
- `fatias.py bordas` tem de rodar de novo depois de fatiar cenário novo (senão `BGP` trata a fatia como encostada nos
  quatro lados e o conferidor acusa demais).

## Imagens novas: tamanho e proporção

- **Cenário: em pé, 1024×1536** (o «V» do `gerar-lote.sh` do Ecos, `TAMANHO=1024x1536`). Com `cena(nome, ds, 1024, 1536)` ele
  vai a 2400 de altura × 1600 de largura: ampliado 1,56× (o mesmo do Short do Ponzi, que o Lucas aprovou), folga de ±260 px
  dos lados e ±240 em cima e embaixo. O deitado 1536×1024 (os cenários do Ecos) sai ampliado 2,34× (mais mole no celular) e
  o quadro só vê o terço do meio: use deitado só para cenário em que a câmera passeia de lado (rua, fila, balcão comprido).
- **O que pedir no texto do cenário em pé**: o ponto em que as pessoas pisam até 74% da altura da pintura (o pé cai acima de
  80% do quadro com a câmera parada); nada importante nos 15% de baixo (é o chão da fatia da frente, cuja beirada a câmera não
  pode mostrar) nem fora dos 2/3 do meio da largura (em z = 0 o quadro mostra 1080 de 1600); chão livre no meio para gente;
  e, se a cena tem saída, um objeto que vire portal, com proporção entre 9:16 e 1:1 (quadro na parede, porta, janela, jornal,
  tela de celular) — a Janela entra dentro dele.
- **Bonecos**: como os do Ecos, 1024×1536, corpo inteiro com os pés à mostra, fundo liso; recortar com `recortar.py` e medir
  com `medir.py` (ferramentas do Ecos) para `medidas.json` desta pasta. Em pé, a pessoa inteira ocupa ≈ 900–1000 px de tela e
  o rosto em close passa de 2000 px: um recorte de ≈ 1400 px de altura sai até ≈ 1,5× ampliado.
- **Fatiador** (`…/ecos-ricks-largo/ferramentas/fatiar-profundidade.py`): lê largura e altura da própria imagem e grava no
  `<nome>-prof.json`, então serve em pé sem mudança (`… python -I fatiar-profundidade.py public/quempaga/prof 5 cen-x.png`).
  Depois: `cena("cen-x", ds, 1024, 1536)` com `ds` = 4º número de cada faixa do json, e rode
  `fatias.py bordas public/ecos/prof public/quempaga/prof src/quempaga/bordas.json` de novo. Ele preenche 60 px de pintura
  atrás de cada borda (`ANEL`): em pé são ≈ 94 px de tela (no deitado a 2400, ≈ 141), o bastante para a paralaxe de câmera
  até z ≈ 3; se aparecer buraco atrás de uma borda com a câmera mais funda, rode uma cópia com `ANEL` maior (o script é do
  episódio do Ecos: copie, não edite). As fatias saem no tamanho da pintura (1024×1536 RGBA, ≈ 1–2 MB cada).
- Imagens do canal em `public/quempaga/` (é a pasta padrão do motor; o teste troca para `ecos/` com `setFrame`).

## Conferir e renderizar

Na pasta do motor (`/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/quempaga-camadas`):

1. **Bordas**, quadro a quadro, em segundos: `bun src/quempaga/confere.ts src/quempaga/teste.tsx` → «nenhuma borda à mostra»
   ou a lista (plano, fatia, lado, px). Rode a cada mudança de câmera, antes de gastar render.
2. **Quadros parados** (na VM, um render por vez; quadro = segundo × 30; 0.5 = meia escala; saída `out/quempaga-teste/f<quadro>.jpg`):

   ```
   mkdir -p /home/lucaskawazoi/.cache/quempaga-camadas-tmp && NA_VM=1 TMPDIR=/home/lucaskawazoi/.cache/quempaga-camadas-tmp REMOTION_TMP=/home/lucaskawazoi/.cache/quempaga-camadas-tmp PROPS='{}' ENTRY=src/quempaga/index.tsx COMP=QuemPagaTeste CONC=2 node scripts/render.mjs still out/quempaga-teste/f 0,15,30,57,77,78 0.5
   ```

   Cada chamada empacota o projeto de novo (copia `public/`): junte todos os quadros numa chamada só. Apague o TMPDIR no fim.
3. **Prancha**: `uv run -q --with pillow python -I src/quempaga/prancha.py out/quempaga-teste/prancha-A.jpg out/quempaga-teste/f 5 0 15 30 57 77 78`
   (5 colunas; linhas ciano = 10% e 80%, magenta = faixa da legenda 66–76%).
4. **Vídeo de amostra, no notebook** (nunca na VM; o hook do my-hub barra render de .mp4 sem `rodar-no-notebook`):

   ```
   cd /home/lucaskawazoi/development/my-hub && scripts/rodar-no-notebook.sh /home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/quempaga-camadas -- bash src/quempaga/render-amostra.sh
   ```

   Sai em `out/quempaga-teste/amostra.mp4` e volta para a VM. A pasta tem ≈ 450 MB sem `node_modules` e a ligação faz
   ≈ 0,6 MB/s: ≈ 12 min de envio na 1ª vez, depois só o que mudou. Episódio: copie `render-amostra.sh` e troque ENTRY/COMP/saída.

**Tempo medido** (10/12, na VM, 16 núcleos): empacotar 6–8 min na 1ª chamada (a frio, carga ≈ 60) e ≈ 1,3 min na 2ª;
quadro parado a meia escala (540×960) entre 4,0 e 7,7 s com carga 55–60 (média ≈ 5,6 s; 29 quadros em ≈ 2 min 45 s) e
entre 4,2 e 10,3 s com carga 75–87 (média ≈ 6,6 s). Os mais caros: o 1º quadro, os do impacto e os do mergulho. O vídeo inteiro não foi renderizado (pedido: só
quadros parados); no processador, o capítulo 1 do Ecos saiu a ≈ 6 s por quadro (comentário de `scripts/render.mjs`), e com
a placa do notebook (janela das 19h às 10h) bem menos.
