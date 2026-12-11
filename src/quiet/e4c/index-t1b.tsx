// Só o trecho t1b do filme inteiro do ep. 4 (quadros 0–351; o 352 é o quadro 270 da amostra v3). Para os quadros de teste
// de quem monta o trecho.
//   NA_VM=1 QUIET_TMP=~/t/q bash quiet-stills.sh src/quiet/e4c/index-t1b.tsx QuietE4c-t1b 0,45,90 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, FIM, SHOTS } from "./t1b";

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
registerRoot(() => <Composition id="QuietE4c-t1b" component={C} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
