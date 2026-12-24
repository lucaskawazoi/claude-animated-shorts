// Entrada só do TP11, para a placa do notebook: ENTRADA=src/tp11/index.tsx ESC=1 ABAS=1 CRF=12 src/pecas/placa.sh filme TP11 0 147 saida.mp4 · fotos: … placa.sh fotos TP11 «s,s,…» pasta
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep11, FIM11 } from "./Ep";
registerRoot(() => (<>
  <Composition id="TP11" component={Ep11} durationInFrames={Math.ceil(FIM11 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP11lista" component={Ep11} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
