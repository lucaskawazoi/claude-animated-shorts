// Composições do TP7 «o seu AVÔ fosse VOCÊ do futuro». Função (não componente): o Remotion lê a lista de `Composition` direto.
import React from "react";
import { Composition } from "remotion";
import { BancaVelho, FIMG7, FIMO7, FIMV7, GestosVelho, Objetos7 } from "./bancada";
import { Capas7, N_CAPAS7 } from "./capa";
import { Ep7 } from "./Ep";
import { FIM7 } from "./tempo";
const T = { fps: 25, width: 1920, height: 1080 };
/** `lista` = segundos avulsos: a duração é o número de fotos (sem isto a placa desenhava 400 quadros por pedido) */
const conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 400) });
export const Raiz7 = () => <React.Fragment><Composition id="TP7capa" component={Capas7} durationInFrames={N_CAPAS7} {...T} /><Composition id="VELHO" component={BancaVelho as any} durationInFrames={FIMV7 * 25} {...T} /><Composition id="VELHOG" component={GestosVelho as any} durationInFrames={FIMG7 * 25} {...T} /><Composition id="OBJ7" component={Objetos7 as any} durationInFrames={FIMO7 * 25} {...T} /><Composition id="OBJ7lista" component={Objetos7 as any} calculateMetadata={conta} durationInFrames={400} {...T} /><Composition id="VELHOGlista" component={GestosVelho as any} calculateMetadata={conta} durationInFrames={400} {...T} /><Composition id="VELHOlista" component={BancaVelho as any} calculateMetadata={conta} durationInFrames={400} {...T} /><Composition id="TP7" component={Ep7} durationInFrames={Math.ceil(FIM7 * 25)} {...T} /><Composition id="TP7leve" component={Ep7 as any} defaultProps={{ leve: true }} durationInFrames={Math.ceil(FIM7 * 25)} {...T} width={640} height={360} /><Composition id="TP7lista" component={Ep7 as any} calculateMetadata={conta} durationInFrames={400} {...T} /></React.Fragment>;
