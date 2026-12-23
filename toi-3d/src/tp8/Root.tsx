// Composições do TP8 «E se cada MEDO que você vence passasse a LUTAR do seu lado?». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas8, N_CAPAS8 } from "./capa";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz8 = () => <React.Fragment><Composition id="TP8capa" component={Capas8} durationInFrames={N_CAPAS8} {...T} /></React.Fragment>;
