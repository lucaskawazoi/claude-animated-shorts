// Entrada do filme inteiro do TP2 para a placa do notebook. De dentro do toi-3d: ENTRADA=src/tp2b/index.tsx …/ferramentas/placa/pedir.sh tp2 TP2B 0 1307.4
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { fonteVoz } from "../v4/palco";
import { EpB, FIMB } from "./Ep";
import VOZB from "./voz.json";
fonteVoz.v = VOZB as number[];
registerRoot(() => (<>
  <Composition id="TP2B" component={EpB} defaultProps={{}} durationInFrames={Math.ceil(FIMB * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP2Blista" component={EpB} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
