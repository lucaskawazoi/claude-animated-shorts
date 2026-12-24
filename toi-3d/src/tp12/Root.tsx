// Composições do TP12 «o cachorro da noite». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas12, N_CAPAS12 } from "./capa";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz12 = () => <React.Fragment><Composition id="TP12capa" component={Capas12} durationInFrames={N_CAPAS12} {...T} /></React.Fragment>;
