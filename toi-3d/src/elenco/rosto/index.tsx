// Entrada só dos rostos: pacote pequeno, foto rápida. Uma composição por pessoa: ROSTOS_<nome> e ROSTOS_<nome>lista; «tudo» = todas em fila (4 folhas cada, na ordem de PARES) e no fim todos sem cabelo.
import "../../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PARES, Rostos } from "../Rostos";
const n = ({ props }: any) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => (<>{["tudo", "nus", ...Object.keys(PARES)].map((q) => <Composition key={q} id={`ROSTOS-${q}lista`} component={Rostos} defaultProps={{ quem: q, lista: [0] } as { quem: string; leve?: boolean; lista?: number[] }} calculateMetadata={n} durationInFrames={1} fps={25} width={1800} height={900} />)}</>));
