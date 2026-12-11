# src/glaube — Küster Konrad no filme em camadas (base F0)

`KonradAmostra` (index.tsx): 1080×1920, 30 fps, 1200 quadros = `<Film shots={[...SHOTS1, ...SHOTS2]} />` + `<Legenda />`.
`planos1.tsx` (0 → 17,45) e `planos2.tsx` (17,45 → 40) são TESTES: reescreva. `a` do 1º plano e `b` do último exatos.
Fontes prontas antes do 1º quadro: `"Anton"` (a do canal) e `FRAKTUR` (UnifrakturMaguntia). Legenda e boca já seguem a voz.

## Mundo e chão
- Cenário 1024×1536 = 2400 px de tela em z = 0 (`HB`); `PX` = 1,5625. O quadro em z = 0 vê a pintura x 166–858, y 154–1382.
- Tamanho: tela (px, z = 0) = mundo × 10 / d. Konrad de 560 px no chão da frente (d ≈ 6) → `hw = 560 × 6 / 10`.
- `DS.<cena>` = distâncias das 5 fatias, lido dos `-prof.json` a cada render. **Só existe quando o `-prof.json` chegou**; antes
  disso `BGP` desenha o jpg inteiro em d = 10 (e avisa no console) e tudo com d > 10 some atrás dele.
- **Chão de uma fatia:** um ponto (px, py) da pintura vira mundo com `Wp(px, py, d)`; ponha a figura com d = d da fatia que é a
  superfície ali, menos 0,02: `const d = DS.taufbuch[4] - 0.02, [x, y] = Wp(330, 1290, d)`. Medido (superfície visível):
  - taufbuch d [40, 34.3, 24.8, 12.0, 6]: chão p4 y ≥ 1264, p3 1100–1263, p2 ≈ 1050–1100; atril: tampo/livro p3, corpo p2; estantes p1; janela p0.
  - kirche d [40, 33.6, 19.2, 10.0, 6]: chão p4 y ≥ 1226, p3 ≈ 820–1225 (corredor e bancos), p2 760–1055 (degraus), p1 altar/pilares, p0 janelas.
  - amt (sem json quando saí): chão p4 y ≥ ≈ 1230, p3 ≈ 1050–1290 + tira do tampo do balcão; frente do balcão p2/p3.
  - Faixas das outras cenas (x = 256, 512, 768): `python3 src/glaube/medir-chao.py public/glaube/prof` (na raiz do motor).
- **Figura ATRÁS de uma fatia** (funcionário atrás do balcão, padre atrás do atril): d entre a fatia do móvel e a de trás
  (`DS.taufbuch[2] + 1.2` fica entre atril p2 e estantes p1), pés num ponto escondido pelo móvel. O motor desenha do maior d para o menor.

## Kit (`kit.tsx`)
- `BGP("taufbuch")` fatias; `BG("x")` jpg inteiro; `nitido(L)` sem desfoque. `K(t, [x, y], z, rot?, "o"|"io"|"l"|"i")` câmera.
- `H((w, h) => <div…/>, xw, yw, d, ww, hw, extra?)` HTML no mundo pelo **centro**; `T(txt, xw, yw, d, size, de, estilo, write?, ate?)` texto.
- Estilos: `FACE TINTA RUBI AMBAR`, `PLACA`, `CARTAO`, `PAPEL` (folha), `CONTORNO` (texto solto grande). `lin clamp outC backOut useNow`.
- `portal("brot", xw, yw, d, hp)` miniatura 2:3 do cenário; `<Cena bg="brot" w h/>` o mesmo dentro de um `H`.
- `mergulho(t0, t1, [x0, y0], z0, [xw, yw], d, hp)` voa até o portal encher o quadro em t1; o plano seguinte: `fade: 0`,
  câmera `K(t1, [0, 0], 0)`, `nitido(BGP(...))`. Corte num quadro exato (t1 = n/30, o plano seguinte em a = (n+1)/30 ou n/30).
- **Portal com máscara** (fechadura, janela, página): a peça com o furo é uma camada à frente (SVG/`H` com o buraco, d_furo) e o
  cenário B fica atrás dela (`portal` em d_portal). O mergulho mira o portal; a câmera atravessa o furo e a peça some ao passar
  da câmera, sobrando só B. **Condição** (vale também para fatia do cenário com buraco, ex. janela da fatia p1 do taufbuch):
  `hp < 2400 × (d_portal − d_furo + 0,25) / d_portal`; senão a borda do furo fica no quadro no fim (prancha f0, quadro 523).
  Página de livro com gravura = `portal` na d da página, moldura em `H`.

## Boneco (`boneco.tsx`)
- `boneco(figur, xw, yF, d, hw, rig, extra?)`: **sola** em (xw, yF), hw = sola → alto da cabeça. `FIGUREN`: konrad christ skeptiker
  juenger petrus pfarrer standesbeamter maria mose bismarck… `extra`: `schild: false`, `sombra: false`, `from/to`, `caminho`.
- `rig = pose([[0, { expr: "wissend", olhar: [14, -6], boca: "fala" }], ...andar(1.2, 1.8), [5.13, { bd1: -125, bd2: -25 }], ...pulo(7.71, 30)])`:
  a pose troca na palavra e assenta em 0,2 s; troca de expressão dá o pulo da cabeça. Campos: expr olhar cab bd1 bd2 be1 be2
  pd1 pd2 pe1 pe2 (graus) dy boca vira costas livro o. Braço erguido: bd1 −120…−150 (be1 +120…+150).
- Expressões: neutral verwirrt skeptisch wissend ueberrascht ehrfuerchtig aha begeistert traurig wuetend lachen nachdenklich schock zwinkern.
- `boca: "fala"` = boca pela voz; `costas: true` = de costas (sem rosto, sem crachá); `vira: true` espelha (crachá legível).
- Andar: `...andar(t0, dur)` nas chaves + `caminho: vem(t0, dur, [x0, yF], [xw, yF])`. Ir para o fundo encolhendo:
  `vem(t0, dur, de, ate, 1, 0.4, (p) => p)` (k = escala presa nos pés; `o` no caminho apaga). `rosto(xw, yF, hw)` = alvo de câmera.

## Render e prancha
- Junte os quadros numa chamada (cada uma empacota tudo, ≈ 3–7 min com a VM carregada):
  `NA_VM=1 CONC=2 bash render-glaube.sh still ~/.local/share/my-hub/glaube-de/camadas/pranchas/x/f 15,90,200 0.4`
- Prancha: `ffmpeg -pattern_type glob -i 'f*.jpg' -vf scale=288:-1,tile=5x3 prancha.jpg` e olhe (Read). Filme: no notebook,
  `scripts/rodar-no-notebook.sh <motor> -- bash render-glaube.sh video out/amostra.mp4 [0-1199]`.

## Episódio inteiro (`ep<n>/`, do ep. 4 em diante)
- Um episódio = uma pasta: `base.tsx` (`registra(shots)`: quadro, bocas, legenda, composição `KonradEp<n>`), `index.tsx` (junta
  `CAP1…CAP6`), `so-cap<N>.tsx` (empacota só um capítulo, para o quadro parado de quem monta), `comum.tsx` (o quadro 0, papéis
  e pontos usados por mais de um capítulo, `Q` = quadro de cada costura), `cap<N>.tsx` + `som/cap<N>.json`, `palavras.json` e
  `niveis.json` (gravados por `palavras.py` do my-hub). Copie de `ep4/` e troque o que é do episódio.
- Costura entre capítulos = uma imagem combinada (cor chapada na lente ou cenário inteiro num portal): cada montador é dono
  só do seu `cap<N>.tsx`. O último quadro do filme é o quadro 0 (laço).
- Quadros: `bash still-ep4.sh <cap 1-6|filme> <pasta/prefixo> <quadros> [escala]` (trava: um por vez na VM).
  Filme: `env ENTRY=src/glaube/ep<n>/index.tsx COMP=KonradEp<n> bash render-glaube.sh video out/ep<n>.mp4`, no notebook.
- `Shot.clock` congela só o tempo das camadas: `useNow()` dentro de HTML segue o relógio do filme.
- A receita do episódio (roteiro, voz, cenários, plano, montagem, som, portões) está no my-hub:
  `channels/glaube-de/producao-diaria/receita.md`.

## Evite
- `base: true` ou `mv.s` em camada HTML (o motor ancora e escala HTML pelo centro): use `boneco`/`H` e `caminho`.
- Câmera de lado demais com z baixo: a fatia da frente (d ≈ 6) mostra a borda cortada; pés saem do quadro com z > ≈ 0,7.
- Legenda em y 1010–1110: rosto do Konrad abaixo dela (cabeça em y ≥ 1150) ou acima.
- Editar `src/ecos`, `src/ponzi`, `scripts/`; rodar git; filme inteiro na VM.
