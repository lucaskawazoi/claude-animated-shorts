// Entrada só dos rostos: pacote pequeno, foto rápida. Uma composição por pessoa: ROSTOS_<nome> e ROSTOS_<nome>lista; «tudo» = todas em fila (4 folhas cada, na ordem de PARES) e no fim todos sem cabelo.
import "../../limpa-props";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PARES, Rostos } from "../Rostos";
import { DUR, Vitrine } from "../Vitrine";
import { CADA, CaretasFilme, NOMES } from "../CaretasFilme";
const n = ({ props }: any) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => (<><Composition id="CARETAS" component={CaretasFilme as any} durationInFrames={Math.ceil(NOMES.length * CADA * 25)} fps={25} width={900} height={900} />{["tudo", "nus", ...Object.keys(PARES)].flatMap((q) => ([1, 2] as const).map((a) => <Composition key={q + a} id={`ROSTOS-${q}${a > 1 ? "-2" : ""}lista`} component={Rostos} defaultProps={{ quem: q, lista: [0], arte: a } as { quem: string; leve?: boolean; lista?: number[]; arte?: 1 | 2 }} calculateMetadata={n} durationInFrames={1} fps={25} width={1800} height={900} />))}
  {Object.keys(PARES).flatMap((q) => ([0, 1] as const).map((v) => <Composition key={`v${q}${v}`} id={`VITRINE-${q.replace("+", "-")}-${v ? "depois" : "antes"}`} component={Vitrine} defaultProps={{ quem: q, v, arte: v ? 2 : 1 } as { quem: string; v: 0 | 1; arte?: 1 | 2; leve?: boolean }} durationInFrames={DUR * 25} fps={25} width={540} height={620} />))}</>));
