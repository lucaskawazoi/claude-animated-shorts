// A cidade no ESTÚDIO de fotos (src/pecas/estudio): câmera parada em qualquer ponto. `ferramentas/ver.sh "x,y,z,ax,ay,az,fov,hora[,t[,arte]]; …" nome` já usa isto.
import React from "react";
import { Vista } from "./vista";
/** id = os números da vista separados por «:» */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((id) => { const v = id.split(":").map(Number); if (v[9]) return [v]; return (o.hoje ? [1, 2] : [o.arte ?? 2]).map((a) => { const q = [...v]; q[8] ??= 2; q[9] = a; return q; }); }).map((v, i) => ({ id: `v${i}-a${v[9]}`, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <Vista leve={leve} vistas={[v]} /> }));
