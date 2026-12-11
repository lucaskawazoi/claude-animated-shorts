// Só o trecho t7 do ep. 4 (266,022 → 341,945 s: a onda verde), para os quadros de teste de quem monta (o filme junta os trechos).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, SHOTS } from "./t7";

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
registerRoot(() => <Composition id="QuietE4c-t7" component={C} durationInFrames={Math.round(341.945 * FPS)} fps={FPS} width={1920} height={1080} />);
