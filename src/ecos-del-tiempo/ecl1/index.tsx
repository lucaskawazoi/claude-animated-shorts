// Ecos del Tiempo · 1º vídeo LONGO no filme em camadas: «Pompeya, la última semana» (ECL1). Por enquanto a amostra da
// abertura (75,6 s, 16:9) para o Lucas ver antes do episódio inteiro: composição EdtEcl1Abertura. Planos em filme.tsx.
//   quadros parados: nice -n 19 env CONC=1 bash edt-still.sh src/ecos-del-tiempo/ecl1/index.tsx EdtEcl1Abertura out/ecl1/p/q <quadro,…> 0.4
//   bordas (sem render): bun src/ecos-del-tiempo/ecl1/confere.ts
//   render (mudo; o coordenador): scripts/rodar-no-notebook.sh <worktree> -- bash edt-render.sh ecl1 EdtEcl1Abertura 0-2266 out/ecl1/abertura.mp4
//   versão ULTRA-REALISTA (real.tsx, clipes Kling): a mesma linha com EdtEcl1Real ... out/ecl1/real.mp4
//   trecho 2 «AÑO 62 · EL PRIMER AVISO» (cap1.tsx, nível barato: 4 clipes + fotos animadas): EdtEcl1Cap1 0-2339 out/ecl1/cap1.mp4
//   bloco 3 «LA TABERNA» (cap2.tsx, mesmo nível): EdtEcl1Cap2 0-2213 out/ecl1/cap2.mp4; bordas: bun src/ecos-del-tiempo/ecl1/confere-cap2.ts
//   bloco 4 «LAS PAREDES HABLABAN» (cap3.tsx, mesmo nível): EdtEcl1Cap3 0-2108 out/ecl1/cap3.mp4; bordas: bun src/ecos-del-tiempo/ecl1/confere-cap3.ts
//   os blocos 1–4 como UM filme (filme1a4.tsx, voz nova, junções de filme, legenda única): EdtEcl1Filme1a4 0-8825 out/ecl1/filme1a4.mp4
//   os blocos 1–6 (filme1a6.tsx + cap45.tsx; quadros 0–8279 = os do 1a4): EdtEcl1Filme1a6 0-13685; só o trecho novo: 8280-13685; bordas: bun src/ecos-del-tiempo/ecl1/confere-cap45.ts
//   os blocos 1–8 (filme1a8.tsx + cap7.tsx + cap8.tsx; quadros 0–13240 = os do 1a6): EdtEcl1Filme1a8 0-19049; só o trecho novo: 13241-19049
//   o filme inteiro, blocos 1–11 (filme1a11.tsx + cap911.tsx; quadros 0–18843 = os do 1a8): EdtEcl1Filme1a11 0-24689; só o trecho novo: 18844-24689
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import { CARDS, SHOTS, Sobre } from "./filme";
import { FilmeReal } from "./real";
import { FIM_CAP1, FilmeCap1 } from "./cap1";
import { FIM_CAP2, FilmeCap2 } from "./cap2";
import { FIM_CAP3, FilmeCap3 } from "./cap3";
import { Filme1a4, QUADROS_FILME } from "./filme1a4";
import { Filme1a6, QUADROS_FILME_1A6 } from "./filme1a6";
import { Filme1a8, QUADROS_FILME_1A8 } from "./filme1a8";
import { Filme1a11, QUADROS_FILME_1A11 } from "./filme1a11";
import W from "./palavras.json";

setFrame(1920, 1080, "edt/ecl1/");
type Word = { text: string; start: number; end: number };
export const FIM = (W as Word[])[W.length - 1].end + 1.0; // fim da última palavra + 1,0 s (74,57 + 1,0)

// fontes carregadas antes do 1º quadro (o latim pintado em Cinzel, a pena em IM Fell English itálico; OFL, em public/edt/ecl1/fonts)
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("fontes do ECL1");
  const F: [string, string, string][] = [["Cinzel", "edt/ecl1/fonts/Cinzel.ttf", "400 900"], ["Fell", "edt/ecl1/fonts/IMFellEnglish-Italic.ttf", "400"],
    ["Baloo", "fonts/Baloo2-800.woff2", "800"]];
  Promise.all(F.map(([n, u, w]) => new FontFace(n, `url(${staticFile(u)})`, { weight: w }).load().then((f) => { (document.fonts as unknown as { add: (f: FontFace) => void }).add(f); })))
    .then(() => continueRender(h), () => continueRender(h));
}

const SH = [...SHOTS].sort((a, b) => a.a - b.a);
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SH} />
    <Evidencias cards={CARDS} />
    <Sobre />
    <Caption W={W as Word[]} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="EdtEcl1Abertura" component={Filme} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />
    {/* a mesma abertura no traço ultra-realista (clipes Kling em public/edt/ecl1/real/), escolhido pelo Lucas na Ilha ECH 17/12 */}
    <Composition id="EdtEcl1Real" component={FilmeReal} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />
    {/* trecho 2 (77,9 s + 1 s): fotos fatiadas e animadas + 4 clipes Kling (H/MONTADOR-cap1.md, entrega H/MONTAGEM-cap1.md) */}
    <Composition id="EdtEcl1Cap1" component={FilmeCap1} durationInFrames={Math.round(FIM_CAP1 * FPS)} fps={FPS} width={1920} height={1080} />
    {/* bloco 3 «LA TABERNA» (73,8 s): fotos fatiadas e animadas + 4 clipes Kling + 2 da abertura (H/MONTADOR-cap2.md, entrega H/MONTAGEM-cap2.md) */}
    <Composition id="EdtEcl1Cap2" component={FilmeCap2} durationInFrames={Math.round(FIM_CAP2 * FPS)} fps={FPS} width={1920} height={1080} />
    {/* bloco 4 «LAS PAREDES HABLABAN» (70,3 s): fotos fatiadas e animadas + 4 clipes Kling (H/MONTADOR-cap3.md, entrega H/MONTAGEM-cap3.md) */}
    <Composition id="EdtEcl1Cap3" component={FilmeCap3} durationInFrames={Math.round(FIM_CAP3 * FPS)} fps={FPS} width={1920} height={1080} />
    {/* blocos 1–4 como UM filme (294,2 s): a imagem das quatro acima no tempo da voz nova (H/MONTADOR-filme-1a4.md, entrega H/MONTAGEM-filme-1a4.md) */}
    <Composition id="EdtEcl1Filme1a4" component={Filme1a4} durationInFrames={QUADROS_FILME} fps={FPS} width={1920} height={1080} />
    {/* blocos 1–6 como UM filme (456,2 s): o 1a4 até o quadro 8279 + os blocos 5–6 (H/MONTADOR-cap45.md, entrega H/MONTAGEM-cap45.md) */}
    <Composition id="EdtEcl1Filme1a6" component={Filme1a6} durationInFrames={QUADROS_FILME_1A6} fps={FPS} width={1920} height={1080} />
    {/* blocos 1–8, o filme inteiro (635,0 s): o 1a6 até o quadro 13240 + o bloco 7 (cap7.tsx, A) + o bloco 8 (cap8.tsx, B) (H/MONTADOR-cap78.md) */}
    <Composition id="EdtEcl1Filme1a8" component={Filme1a8} durationInFrames={QUADROS_FILME_1A8} fps={FPS} width={1920} height={1080} />
    {/* o filme inteiro, blocos 1–11 (823,0 s): o 1a8 até o quadro 18843 + os blocos 9–11 (cap911.tsx) e a tela final (H/MONTADOR-cap911.md) */}
    <Composition id="EdtEcl1Filme1a11" component={Filme1a11} durationInFrames={QUADROS_FILME_1A11} fps={FPS} width={1920} height={1080} />
  </>
));
