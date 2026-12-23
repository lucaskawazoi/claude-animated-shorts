// Entrada só do TP4 (o Root comum continua intacto): ENTRY=src/tp4/index.tsx node scripts/tp4-previa.mjs TP4folha …
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Folha4, N_FOLHA4 } from "./Folha";
import { Capa4, N_CAPA4 } from "./capa";
import { Oficina4, VISTAS_O } from "./Oficina";
import { Ep4 } from "./Ep";
import { FIM4 } from "./tempo";
registerRoot(() => (<>
  <Composition id="TP4folha" component={Folha4} durationInFrames={N_FOLHA4} fps={25} width={1920} height={1080} />
  <Composition id="TP4capa" component={Capa4} durationInFrames={N_CAPA4} fps={25} width={1920} height={1080} />
  <Composition id="TP4of" component={Oficina4} durationInFrames={VISTAS_O.length * 50} fps={25} width={1920} height={1080} />
  <Composition id="TP4" component={Ep4} durationInFrames={Math.ceil(FIM4 * 25)} fps={25} width={1920} height={1080} />
  <Composition id="TP4leve" component={Ep4} defaultProps={{ leve: true }} durationInFrames={Math.ceil(FIM4 * 25)} fps={25} width={640} height={360} />
  <Composition id="TP4lista" component={Ep4} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
