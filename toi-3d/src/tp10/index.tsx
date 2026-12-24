// Entrada só do TP10, para a placa do notebook: ENTRADA=src/tp10/index.tsx ESC=1 ABAS=1 CRF=12 src/pecas/placa.sh filme TP10 0 124 saida.mp4 · fotos: … placa.sh fotos TP10 «s,s,…» pasta
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep10 } from "./Ep";
import { FIM10 } from "./tempo";
registerRoot(() => (<>
  <Composition id="TP10" component={Ep10} durationInFrames={Math.ceil(FIM10 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP10lista" component={Ep10} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
