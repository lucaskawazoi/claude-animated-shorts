// Entrada só do TP13, para a placa do notebook (arte-primeiro/ferramentas/placa/pedir.sh tp13 TP13 0 118)
import "../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Ep13, FIM13 } from "./Ep";
import { CapaPraca } from "./capa-praca";
const T = { fps: 25, width: 1920, height: 1080 };
registerRoot(() => (<>
  <Composition id="TP13" component={Ep13 as any} durationInFrames={Math.round(FIM13 * 25)} {...T} />
  <Composition id="TP13praca" component={CapaPraca} durationInFrames={2} {...T} />
  <Composition id="TP13lista" component={Ep13 as any} defaultProps={{ lista: [0] } as any} calculateMetadata={({ props }: any) => ({ durationInFrames: Math.max(1, (props.lista ?? [0]).length) })} durationInFrames={1} {...T} />
</>));
