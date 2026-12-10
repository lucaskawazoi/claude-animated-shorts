// Capítulo 4 do episódio da lavanderia (pista 3, 172,88–235,28 s), sozinho, para os quadros parados do montador: composição
// EconomicsCap4 = os planos de ./cap4 + a legenda do episódio (palavra acesa na cor de quem fala). Tempos absolutos: o quadro
// N é o segundo N/30 do episódio (antes de 172,88 s a tela fica vazia).
// Quadros parados (motor): flock /tmp/economics-still.lock env TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-cap4.tsx
//   COMP=EconomicsCap4 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, TELA, B4 } from "./cap4";
import { COR } from "./pecas";
import PAL from "./palavras-episodio.json";

setFrame(1920, 1080, "economics/");
type Wd = { text: string; start: number; end: number; quem?: string };
const WS = PAL as Wd[];

const Cap4: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <TELA />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap4" component={Cap4} durationInFrames={Math.ceil(B4 * FPS) + 2} fps={FPS} width={1920} height={1080} />);
