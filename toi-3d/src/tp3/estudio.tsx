// Estúdio de fotos do TP3: ALVO=src/tp3/estudio.tsx LEVE=1 src/pecas/estudio/ver.sh 580.5,581.6 folha.jpg   (ids = segundos do filme, ou `09b2@0.5`)
import React from "react";
import { FIM3, TODOS3 } from "./Ep3";
import { Filme3, emCena } from "./palco3";
const seg = (x: string) => { const [id, u] = x.split("@"), i = TODOS3.findIndex((p) => p.id === id); if (i >= 0) return TODOS3[i].t0 + ((TODOS3[i + 1]?.t0 ?? FIM3) - TODOS3[i].t0) * Number(u ?? 0.5); const n = Number(id); if (Number.isNaN(n)) throw new Error("plano não existe: " + id); return n; };
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => (o.hoje ? [1, 2] : [o.arte ?? 2]).map((v) => { const arte = v as 1 | 2, t = seg(x), id = `${emCena(TODOS3, t)[0].id} ${t.toFixed(1)} a${v}`; return { id, s: () => ({ arte, cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <div style={{ position: "absolute", inset: 0 }}><Filme3 planos={TODOS3} lista={[t]} arte={arte} /></div> }) }; }));
