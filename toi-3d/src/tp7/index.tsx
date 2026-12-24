// Entrada só do TP7, para a placa do notebook: ENTRADA=src/tp7/index.tsx ESC=1 ABAS=1 CRF=12 src/pecas/placa.sh filme TP7 0 126 saida.mp4
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep7, FIM7 } from "./Ep";
registerRoot(() => (<>
  <Composition id="TP7" component={Ep7} durationInFrames={Math.ceil(FIM7 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP7lista" component={Ep7} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
