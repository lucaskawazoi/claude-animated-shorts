// Composições do TP9 «PAGAR para RESPIRAR… e a sua irmã não parasse de RIR». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas9, N_CAPAS9 } from "./capa";
import { Ep9 } from "./Ep";
import { FIM9 } from "./tempo";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz9 = () => <React.Fragment><Composition id="TP9capa" component={Capas9} durationInFrames={N_CAPAS9} {...T} /><Composition id="TP9" component={Ep9} durationInFrames={Math.ceil(FIM9 * 25)} defaultProps={{ leve: false }} {...T} /><Composition id="TP9leve" component={Ep9} durationInFrames={Math.ceil(FIM9 * 25)} defaultProps={{ leve: true }} {...T} /></React.Fragment>;
