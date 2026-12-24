// Composições do TP5 «ninguém NUNCA viu o seu ROSTO… nem VOCÊ». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas5, N_CAPAS5 } from "./capa";
import { FIMT, Teste5 } from "./teste";
import { TesteG } from "./teste2";
import { Ep5 } from "./Ep";
import { FIM5 } from "./tempo";
/** fotos avulsas: um quadro por segundo pedido */
const L5 = { calculateMetadata: ({ props }: any) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) }), defaultProps: { lista: [0] } as any };
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz5 = () => <React.Fragment><Composition id="TP5capa" component={Capas5} durationInFrames={N_CAPAS5} {...T} /><Composition id="TP5T" component={Teste5} durationInFrames={FIMT * 25} {...T} /><Composition id="TP5Tlista" component={Teste5 as any} durationInFrames={1} {...L5} {...T} /><Composition id="TP5G" component={TesteG} durationInFrames={125} {...T} /><Composition id="TP5Glista" component={TesteG as any} durationInFrames={1} {...L5} {...T} /><Composition id="TP5" component={Ep5} durationInFrames={Math.ceil(FIM5 * 25)} {...T} /><Composition id="TP5leve" component={Ep5 as any} defaultProps={{ leve: true }} durationInFrames={Math.ceil(FIM5 * 25)} {...T} width={640} height={360} /><Composition id="TP5lista" component={Ep5 as any} durationInFrames={1} {...L5} {...T} /></React.Fragment>;
