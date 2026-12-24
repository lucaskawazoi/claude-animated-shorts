// Entrada só do TP12, para a placa do notebook (arte-primeiro/ferramentas/placa/LEIA.md)
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep12, FIM12 } from "./Ep";
registerRoot(() => (<>
  <Composition id="TP12" component={Ep12 as any} durationInFrames={Math.ceil(FIM12 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP12lista" component={Ep12 as any} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
