// Plano de teste do kit do Quiet Armor (teste.tsx), ≈ 8,4 s sem voz: composição QuietTeste.
//   NA_VM=1 QUIET_TMP=<pasta> bash quiet-stills.sh src/quiet/index-teste.tsx QuietTeste 0,15,30 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../ponzi/motor";
import { Fontes, Grao, Real, Titulo } from "./pecas";
import { CARTOES, DUR, SHOTS, TITULO } from "./teste";

setFrame(1920, 1080, "quiet/");
const QuietTeste: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={CARTOES} />
    <Titulo {...TITULO} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietTeste" component={QuietTeste} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={1920} height={1080} />);
