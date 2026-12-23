// Composições do TP6 «E se o MONSTRO debaixo da sua cama voltasse toda noite 1 CENTÍMETRO maior?». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas6, N_CAPAS6 } from "./capa";
import { Folha6, N_FOLHA6 } from "./folha";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz6 = () => <React.Fragment><Composition id="TP6capa" component={Capas6} durationInFrames={N_CAPAS6} {...T} /><Composition id="TP6folha" component={Folha6} durationInFrames={N_FOLHA6} {...T} /></React.Fragment>;
