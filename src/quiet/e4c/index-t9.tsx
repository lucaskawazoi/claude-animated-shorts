// Só o trecho t9 do ep. 4 (400,088 → 464,726 s da voz v2), para os quadros de teste de quem monta o trecho.
//   NA_VM=1 QUIET_TMP=~/t/q-t9 bash quiet-stills.sh src/quiet/e4c/index-t9.tsx QuietE4c-t9 12003,12100 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, SHOTS } from "./t9";

setFrame(1920, 1080, "quiet/");
const C: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={CARTOES} />
    <Dias dias={DIAS} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietE4c-t9" component={C} durationInFrames={Math.ceil(464.726 * FPS)} fps={FPS} width={1920} height={1080} />);
