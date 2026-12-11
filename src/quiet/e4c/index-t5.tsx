// Só o trecho 5 do ep. 4 (129,338 → 189,14 s da voz v2), para os quadros de teste de quem monta; o filme junta os trechos.
//   NA_VM=1 QUIET_TMP=~/t/q-t5 bash quiet-stills.sh src/quiet/e4c/index-t5.tsx QuietE4c-t5 3900,4200 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, FIM, SHOTS } from "./t5";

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
registerRoot(() => <Composition id="QuietE4c-t5" component={C} durationInFrames={Math.ceil(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
