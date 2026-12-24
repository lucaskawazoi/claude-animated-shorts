// Composições do TP3 «Nesta cidade, ninguém PISA no CHÃO». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas3, N_CAPAS3 } from "./capa";
import { Mesa3, N_MESA } from "./mesa";
import { Vista3 } from "./vista3";
import VISTAS from "./vistas.json";
import { Ep3, FIM3, FOTOS3 } from "./Ep3";
export const Raiz3 = () => <React.Fragment><Composition id="TP3capa" component={Capas3} durationInFrames={N_CAPAS3} fps={25} width={1920} height={1080} /><Composition id="TP3mesa" component={Mesa3} durationInFrames={N_MESA} fps={25} width={1920} height={1080} /><Composition id="TP3vista" component={Vista3} defaultProps={{ vistas: VISTAS as number[][] }} calculateMetadata={({ props }) => ({ durationInFrames: (props as { vistas: number[][] }).vistas.length })} durationInFrames={VISTAS.length} fps={25} width={1920} height={1080} />{["TP3", "TP3lista"].map((id) => <Composition key={id} id={id} component={Ep3} defaultProps={{}} calculateMetadata={({ props }) => ({ durationInFrames: (props as { lista?: number[] }).lista?.length ?? Math.round(FIM3 * 25) })} durationInFrames={Math.round(FIM3 * 25)} fps={25} width={1920} height={1080} />)}{/* rascunho: 960×540, leve */}<Composition id="TP3r" component={Ep3} defaultProps={{ leve: true }} durationInFrames={Math.round(FIM3 * 25)} fps={25} width={960} height={540} /><Composition id="TP3f" component={Ep3} defaultProps={{ leve: true, lista: FOTOS3 }} durationInFrames={FOTOS3.length} fps={25} width={960} height={540} /></React.Fragment>;
