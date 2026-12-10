// Capítulo 6 do episódio da lavanderia («The Economics Of», pista 5, 268,51–328,49 s), sozinho, para quadros parados:
// composição EconomicsCap6 = os planos de ./cap6 + a legenda (palavra acesa na cor de quem fala). Os quadros são os do
// episódio (tempo absoluto): antes de 268,51 s a tela fica vazia.
// Quadros parados (motor): flock /tmp/economics-still.lock env TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-cap6.tsx
//   COMP=EconomicsCap6 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, B6 } from "./cap6";
import { COR } from "./pecas";
import PAL from "./palavras-episodio.json";

setFrame(1920, 1080, "economics/");
type Wd = { text: string; start: number; end: number; quem?: string };
const WS = PAL as Wd[];

const Cap6: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap6" component={Cap6} durationInFrames={Math.ceil(B6 * FPS) + 1} fps={FPS} width={1920} height={1080} />);
