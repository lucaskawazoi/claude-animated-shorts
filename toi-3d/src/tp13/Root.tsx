// Composições do TP13 «o CACHORRO no colo todo dia… e ele nunca parasse de CRESCER». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas13, N_CAPAS13 } from "./capa";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz13 = () => <React.Fragment><Composition id="TP13capa" component={Capas13} durationInFrames={N_CAPAS13} {...T} /></React.Fragment>;
