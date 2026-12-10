// Capítulo 2 do episódio da lavanderia («The Economics Of», filme em camadas, 10/12/2026), sozinho, para quadros parados:
// composição EconomicsCap2 = os planos de ./cap2 (46,28–96,64 s, tempos absolutos da voz) + a legenda colorida por quem fala.
// Quadros parados (motor, um por vez na sessão do canal):
//   flock /tmp/economics-still.lock env TMPDIR=$HOME/.local/share/my-hub/economics-camadas/rtmp-cap2 NA_VM=1 PROPS='{}' \
//     ENTRY=src/economics/index-cap2.tsx COMP=EconomicsCap2 CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import { SHOTS, WS, B0, TELA } from "./cap2";
import { COR } from "./pecas";

setFrame(1920, 1080, "economics/");

const Cap2: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <TELA />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsCap2" component={Cap2} durationInFrames={Math.round((B0 + 1) * FPS)} fps={FPS} width={1920} height={1080} />);
