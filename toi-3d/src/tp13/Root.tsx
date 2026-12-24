// Composições do TP13 «o CACHORRO no colo todo dia… e ele nunca parasse de CRESCER». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { Capas13, N_CAPAS13 } from "./capa";
import { CapaPraca } from "./capa-praca";
import { Ep13, FIM13 } from "./Ep";
const T = { fps: 25, width: 1920, height: 1080 };
/** `lista` = segundos avulsos: a duração é o número de fotos */
const conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 400) });
export const Raiz13 = () => <React.Fragment><Composition id="TP13capa" component={Capas13} durationInFrames={N_CAPAS13} {...T} /><Composition id="TP13praca" component={CapaPraca} durationInFrames={2} {...T} /><Composition id="TP13" component={Ep13 as any} durationInFrames={Math.round(FIM13 * 25)} {...T} /><Composition id="TP13lista" component={Ep13 as any} durationInFrames={400} calculateMetadata={conta as any} defaultProps={{ lista: [0] } as any} {...T} /></React.Fragment>;
