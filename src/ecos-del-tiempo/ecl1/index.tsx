// Ecos del Tiempo · 1º vídeo LONGO no filme em camadas: «Pompeya, la última semana» (ECL1). Por enquanto a amostra da
// abertura (75,6 s, 16:9) para o Lucas ver antes do episódio inteiro: composição EdtEcl1Abertura. Planos em filme.tsx.
//   quadros parados: nice -n 19 env CONC=1 bash edt-still.sh src/ecos-del-tiempo/ecl1/index.tsx EdtEcl1Abertura out/ecl1/p/q <quadro,…> 0.4
//   bordas (sem render): bun src/ecos-del-tiempo/ecl1/confere.ts
//   render (mudo; o coordenador): scripts/rodar-no-notebook.sh <worktree> -- bash edt-render.sh ecl1 EdtEcl1Abertura 0-2266 out/ecl1/abertura.mp4
//   versão ULTRA-REALISTA (real.tsx, clipes Kling): a mesma linha com EdtEcl1Real ... out/ecl1/real.mp4
//   trecho 2 «AÑO 62 · EL PRIMER AVISO» (cap1.tsx, nível barato: 4 clipes + fotos animadas): EdtEcl1Cap1 0-2339 out/ecl1/cap1.mp4
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import { CARDS, SHOTS, Sobre } from "./filme";
import { FilmeReal } from "./real";
import { FIM_CAP1, FilmeCap1 } from "./cap1";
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
  </>
));
