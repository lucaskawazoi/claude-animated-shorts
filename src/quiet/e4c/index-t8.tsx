// Só o trecho t8 do filme inteiro do ep. 4 (341,945 → 400,088 s; quadros absolutos). Para os quadros de teste de quem
// monta o trecho.
//   NA_VM=1 QUIET_TMP=~/t/q-t8 bash quiet-stills.sh src/quiet/e4c/index-t8.tsx QuietE4c-t8 10260,10300 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, FIM, SHOTS } from "./t8";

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
registerRoot(() => <Composition id="QuietE4c-t8" component={C} durationInFrames={Math.ceil(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
