// Capítulo 5 do episódio da lavanderia («The Economics Of», filme em camadas): composição EconomicsCap5 = os planos de ./cap5
// (235,28 → 268,51 s, tempos absolutos da voz do episódio) + a legenda colorida por quem fala. Só para quadros parados:
//   flock /tmp/economics-still.lock env TMPDIR=$HOME/.local/share/my-hub/economics-camadas/rtmp-cap5 NA_VM=1 PROPS='{}'
//   ENTRY=src/economics/index-cap5.tsx COMP=EconomicsCap5 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, B } from "./cap5";
import { COR } from "./pecas";
import PAL from "./palavras-episodio.json";

setFrame(1920, 1080, "economics/");
type Wd = { text: string; start: number; end: number; quem?: string };
const WS = PAL as Wd[];

const Cap5: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap5" component={Cap5} durationInFrames={Math.ceil(B * FPS) + 1} fps={FPS} width={1920} height={1080} />);
