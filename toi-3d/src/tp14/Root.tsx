// Composições do TP14 «todo mundo sabe que você é um robô». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas14, N_CAPAS14 } from "./capa";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz14 = () => <React.Fragment><Composition id="TP14capa" component={Capas14} durationInFrames={N_CAPAS14} {...T} /></React.Fragment>;
