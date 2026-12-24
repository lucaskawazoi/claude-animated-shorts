// Entrada só dos rostos: pacote pequeno, foto rápida. ENTRADA=src/elenco/rosto/index.tsx node src/cidade/ferramentas/render.mjs fotos ROSTOS 0,1,2 <pasta>
import "../../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Rostos } from "../Rostos";
const n = ({ props }: any) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => (<>
  <Composition id="ROSTOSlista" component={Rostos} defaultProps={{ quem: "tudo", lista: [0] } as { quem: string; leve?: boolean; lista?: number[] }} calculateMetadata={n} durationInFrames={1} fps={25} width={1800} height={900} />
</>));
