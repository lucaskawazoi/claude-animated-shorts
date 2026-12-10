// Capítulo 3 do episódio da lavanderia («The Economics Of», filme em camadas, 10/12/2026), sozinho, para quadros parados:
// composição EconomicsCap3 = os planos de ./cap3 (96,64–172,88 s, tempos absolutos da voz) + a legenda colorida por quem fala.
// Quadros parados (motor, um por vez na sessão do canal):
//   flock /tmp/economics-still.lock env TMPDIR=$HOME/.local/share/my-hub/economics-camadas/rtmp-cap3 NA_VM=1 PROPS='{}' \
//     ENTRY=src/economics/index-cap3.tsx COMP=EconomicsCap3 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, WS3, B } from "./cap3";
import { COR } from "./pecas";

setFrame(1920, 1080, "economics/");

const Cap3: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <Caption W={WS3} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap3" component={Cap3} durationInFrames={Math.round((B + 1) * FPS)} fps={FPS} width={1920} height={1080} />);
