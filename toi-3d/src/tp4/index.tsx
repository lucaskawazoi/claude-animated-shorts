// Entrada só do TP4 (o Root comum continua intacto): ENTRY=src/tp4/index.tsx node scripts/tp4-previa.mjs TP4folha …
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Folha4, N_FOLHA4 } from "./Folha";
import { Capa4, N_CAPA4 } from "./capa";
registerRoot(() => (<>
  <Composition id="TP4folha" component={Folha4} durationInFrames={N_FOLHA4} fps={25} width={1920} height={1080} />
  <Composition id="TP4capa" component={Capa4} durationInFrames={N_CAPA4} fps={25} width={1920} height={1080} />
</>));
