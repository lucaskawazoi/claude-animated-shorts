// Composições do TP14 «todo mundo sabe que você é um robô». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas14, N_CAPAS14 } from "./capa";
import { Ep14, FIM14 } from "./Ep";
const T = { fps: 25, width: 1920, height: 1080 };
export const Raiz14 = () => <React.Fragment><Composition id="TP14capa" component={Capas14} durationInFrames={N_CAPAS14} {...T} />
  <Composition id="TP14" component={Ep14} defaultProps={{}} durationInFrames={Math.round(FIM14 * 25)} {...T} />
  <Composition id="TP14leve" component={Ep14} defaultProps={{ leve: true }} durationInFrames={Math.round(FIM14 * 12)} fps={12} width={640} height={360} />
  <Composition id="TP14lista" component={Ep14} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} {...T} /></React.Fragment>;
