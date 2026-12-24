// Composições do TP6 «E se o MONSTRO debaixo da sua cama voltasse toda noite 1 CENTÍMETRO maior?». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas6, N_CAPAS6 } from "./capa";
import { Folha6, N_FOLHA6 } from "./folha";
import { Ep6 } from "./Ep6";
import { FIM6 } from "./t6";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz6 = () => <React.Fragment><Composition id="TP6capa" component={Capas6} durationInFrames={N_CAPAS6} {...T} /><Composition id="TP6capalista" component={Capas6} defaultProps={{ lista: [0] } as { lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} {...T} /><Composition id="TP6folha" component={Folha6} durationInFrames={N_FOLHA6} {...T} />
  <Composition id="TP6" component={Ep6} defaultProps={{}} durationInFrames={Math.round(FIM6 * 25)} {...T} /><Composition id="TP6leve" component={Ep6} defaultProps={{ leve: true }} durationInFrames={Math.round(FIM6 * 12)} fps={12} width={640} height={360} />
  <Composition id="TP6lista" component={Ep6} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} {...T} /></React.Fragment>;
