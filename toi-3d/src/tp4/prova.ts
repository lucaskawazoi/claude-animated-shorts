import type { Plano, Saida } from "../v4/palco";
import { poeArte } from "../pecas/arte";
import { TODOS4 } from "./Ep";
/** prova: id#semQuase */
export const estudio = (ids: string[]) => ids.map((x) => { const [a, u] = x.split("@"), [id, fl] = a.split("~"), T = TODOS4 as Plano[], i = T.findIndex((p) => p.id === id), p = T[i], d = Math.min(6, T[i + 1].t0 - p.t0), tt = d * Number(u ?? 0.5); return { id: x, s: (): Saida => { poeArte(2); (globalThis as any).__semQuase = fl === "semQuase"; return { ...p.f({ t: p.t0 + tt, tt, d, f: 0 }), arte: 2 }; } }; });
