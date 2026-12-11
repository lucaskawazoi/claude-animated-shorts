// Só o trecho t6 do filme inteiro do ep. 4 (189,14 → 266,022 s; quadros absolutos, o último é o 7980). Para os quadros de
// teste de quem monta o trecho.
//   NA_VM=1 QUIET_TMP=~/t/q bash quiet-stills.sh src/quiet/e4c/index-t6.tsx QuietE4c-t6 5675,5800 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, FIM, SHOTS } from "./t6";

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
registerRoot(() => <Composition id="QuietE4c-t6" component={C} durationInFrames={Math.ceil(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
