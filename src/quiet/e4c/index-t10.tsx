// Só o trecho t10 do ep. 4 (464,726 → 533,014 s), para os quadros de teste de quem monta o trecho; quadros absolutos.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, SHOTS } from "./t10";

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
registerRoot(() => <Composition id="QuietE4c-t10" component={C} durationInFrames={Math.ceil(533.014 * FPS)} fps={FPS} width={1920} height={1080} />);
