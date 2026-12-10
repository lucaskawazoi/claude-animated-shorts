// Quadros parados dos capítulos 7 (veredito) e 8 (fecho) do episódio da lavanderia («The Economics Of», 10/12/2026):
// composição EconomicsCap78 = os planos de ./cap7 e ./cap8 + a tela do cap. 8 (TELA: moldura das áreas livres da tela final)
// + a legenda colorida por quem fala. Tempos absolutos do episódio (quadro = segundo × 30), duração 396 s.
// Quadros: flock /tmp/economics-still.lock env TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-cap78.tsx
//   COMP=EconomicsCap78 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { COR } from "./pecas";
import PAL from "./palavras-episodio.json";
import * as C7 from "./cap7";
import * as C8 from "./cap8";

setFrame(1920, 1080, "economics/");
type Wd = { text: string; start: number; end: number; quem?: string; trecho?: string };
const WS = (PAL as Wd[]).filter((w) => w.start >= 328);
const SHOTS = [...C7.SHOTS, ...C8.SHOTS].sort((a, b) => a.a - b.a);
const TELAS = [C7, C8].map((c) => (c as { TELA?: React.FC }).TELA).filter(Boolean) as React.FC[];

const Cap78: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    {TELAS.map((T, i) => <T key={i} />)}
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap78" component={Cap78} durationInFrames={Math.round(396 * FPS)} fps={FPS} width={1920} height={1080} />);
