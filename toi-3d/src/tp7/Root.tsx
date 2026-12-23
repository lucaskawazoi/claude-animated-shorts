// Composições do TP7 «o seu AVÔ fosse VOCÊ do futuro». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { BancaVelho, FIMV7 } from "./bancada";
import { Capas7, N_CAPAS7 } from "./capa";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz7 = () => <React.Fragment><Composition id="TP7capa" component={Capas7} durationInFrames={N_CAPAS7} {...T} /><Composition id="VELHO" component={BancaVelho as any} durationInFrames={FIMV7 * 25} {...T} /><Composition id="VELHOlista" component={BancaVelho as any} durationInFrames={400} {...T} /></React.Fragment>;
