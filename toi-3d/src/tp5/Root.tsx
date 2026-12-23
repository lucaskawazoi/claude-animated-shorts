// Composições do TP5 «ninguém NUNCA viu o seu ROSTO… nem VOCÊ». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas5, N_CAPAS5 } from "./capa";
import { FIMT, Teste5 } from "./teste";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz5 = () => <React.Fragment><Composition id="TP5capa" component={Capas5} durationInFrames={N_CAPAS5} {...T} /><Composition id="TP5T" component={Teste5} durationInFrames={FIMT * 25} {...T} /><Composition id="TP5Tlista" component={Teste5 as any} durationInFrames={400} {...T} /></React.Fragment>;
