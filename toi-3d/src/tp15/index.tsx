// Entrada só do TP15, para a placa do notebook (arte-primeiro/ferramentas/placa/pedir.sh tp15 TP15 0 118)
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep15, FIM15 } from "./Ep";
const T = { fps: 25, width: 1920, height: 1080 };
registerRoot(() => (<>
  <Composition id="TP15" component={Ep15 as any} durationInFrames={Math.round(FIM15 * 25)} {...T} />
  <Composition id="TP15lista" component={Ep15 as any} defaultProps={{ lista: [0] } as any} calculateMetadata={({ props }: any) => ({ durationInFrames: Math.max(1, (props.lista ?? [0]).length) })} durationInFrames={1} {...T} />
</>));
