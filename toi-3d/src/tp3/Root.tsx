// Composições do TP3 «Nesta cidade, ninguém PISA no CHÃO». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas3, N_CAPAS3 } from "./capa";
import { Mesa3, N_MESA } from "./mesa";
import { Vista3 } from "./vista3";
import VISTAS from "./vistas.json";
export const Raiz3 = () => <React.Fragment><Composition id="TP3capa" component={Capas3} durationInFrames={N_CAPAS3} fps={25} width={1920} height={1080} /><Composition id="TP3mesa" component={Mesa3} durationInFrames={N_MESA} fps={25} width={1920} height={1080} /><Composition id="TP3vista" component={Vista3} defaultProps={{ vistas: VISTAS as number[][] }} durationInFrames={VISTAS.length} fps={25} width={1920} height={1080} /></React.Fragment>;
