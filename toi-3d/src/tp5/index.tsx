// Entrada só do TP5, para a placa do notebook: …/ferramentas/placa/pedir.sh tp5 TP5 120.56 1003.6 (de dentro do toi-3d)
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep5 } from "./Ep";
import { FIM5 } from "./tempo";
registerRoot(() => (<>
  <Composition id="TP5" component={Ep5} durationInFrames={Math.ceil(FIM5 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP5lista" component={Ep5} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
