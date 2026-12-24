// Entrada só do TP8 (o Root comum continua intacto): é o que `scripts/tp8-previa.mjs` empacota.
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Capas8, N_CAPAS8 } from "./capa";
import { Capa2 } from "./capa2";
import { Ep8 } from "./Ep";
import { Nan8 } from "./nan8";
import { N_OF8, Oficina8 } from "./Oficina";
import { FIM8 } from "./tempo";
const T = { fps: 25, width: 1920, height: 1080 }, D = Math.ceil(FIM8 * 25);
registerRoot(() => (<>
  <Composition id="TP8capa" component={Capas8} durationInFrames={N_CAPAS8} {...T} />
  <Composition id="TP8Clista" component={Capa2} defaultProps={{ lista: [3] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [3]).length) })} durationInFrames={1} {...T} />
  <Composition id="TP8Nlista" component={Nan8} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} {...T} />
  <Composition id="TP8of" component={Oficina8} durationInFrames={N_OF8} {...T} />
  <Composition id="TP8" component={Ep8} durationInFrames={D} {...T} />
  <Composition id="TP8leve" component={Ep8} defaultProps={{ leve: true }} durationInFrames={D} fps={25} width={640} height={360} />
  <Composition id="TP8lista" component={Ep8} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} {...T} />
</>));
