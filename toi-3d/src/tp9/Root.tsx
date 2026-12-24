// Composições do TP9 «PAGAR para RESPIRAR… e a sua irmã não parasse de RIR». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas9, N_CAPAS9 } from "./capa";
import { Ep9, FOTOS9 } from "./Ep";
import { FIM9 } from "./tempo";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz9 = () => <React.Fragment><Composition id="TP9capa" component={Capas9} durationInFrames={N_CAPAS9} {...T} /><Composition id="TP9" component={Ep9} durationInFrames={Math.ceil(FIM9 * 25)} defaultProps={{ leve: false }} {...T} /><Composition id="TP9leve" component={Ep9} durationInFrames={Math.ceil(FIM9 * 25)} defaultProps={{ leve: true }} {...T} />{/* rascunho com movimento, e duas fotos por plano */}<Composition id="TP9r" component={Ep9} durationInFrames={Math.ceil(FIM9 * 25)} defaultProps={{ leve: true }} fps={25} width={960} height={540} />{/* placa do notebook: `render.mjs fotos TP9 <segundos>` */}<Composition id="TP9lista" component={Ep9} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} {...T} /><Composition id="TP9f" component={Ep9} durationInFrames={FOTOS9.length} defaultProps={{ leve: true, lista: FOTOS9 }} fps={25} width={960} height={540} /></React.Fragment>;
