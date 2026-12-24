// Composições do TP12 «o cachorro da noite». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas12, N_CAPAS12 } from "./capa";
import { Ep12, FIM12 } from "./Ep";
const T = { fps: 25, width: 1920, height: 1080 };
/** `lista` = segundos avulsos: a duração é o número de fotos */
const conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 400) });
export const Raiz12 = () => <React.Fragment><Composition id="TP12capa" component={Capas12} durationInFrames={N_CAPAS12} {...T} /><Composition id="TP12" component={Ep12 as any} durationInFrames={Math.round(FIM12 * 25)} {...T} /><Composition id="TP12lista" component={Ep12 as any} durationInFrames={400} calculateMetadata={conta as any} defaultProps={{ lista: [0] } as any} {...T} /></React.Fragment>;
