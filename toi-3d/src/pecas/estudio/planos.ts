// Adaptador: fotografa planos de um filme no estúdio. No seu filme: `export const estudio = dePlanos(TODOS)` em src/tpN/estudio.ts; pedido: ALVO=src/tpN/estudio.ts ver.sh 03g3@0.5,05k2 folha.jpg
import { poeArte } from "../arte";
import type { Plano, Saida } from "../../v4/palco";
/** id@u: u = fração do plano (0..1). Plano de cidade (`cidade: true`) não passa por aqui */
export const dePlanos = (T: Plano[], antes?: () => void) => (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [id, u] = x.split("@"), i = T.findIndex((p) => p.id === id); if (i < 0) throw new Error("plano não existe: " + id); const p = T[i], d = Math.min(6, (T[i + 1]?.t0 ?? p.t0 + 2) - p.t0), tt = d * Number(u ?? 0.5); return (o.hoje ? [1, o.arte ?? 2] : [o.arte ?? 2]).map((v) => ({ id: `${x}-a${v}`, s: (): Saida => { antes?.(); poeArte(v as 1 | 2); return { ...p.f({ t: p.t0 + tt, tt, d, f: 0 }), arte: v as 1 | 2 }; } })); });
