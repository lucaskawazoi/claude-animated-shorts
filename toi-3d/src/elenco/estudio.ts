// Fotos de gente no estúdio comum: ALVO=src/elenco/estudio.ts src/pecas/estudio/ver.sh gil.0,avo.4 folha.jpg (W=1800 H=900). Pedido: <quem>.<folha>[@proporção] (folhas em Rostos.tsx) · vit:<quem>.<segundo> = um instante da vitrine · ex.<segundo> = a cena de exemplo dos quatro
import type { Saida } from "../v4/palco";
import { poeArte } from "../pecas/arte";
import { planos } from "./Rostos";
import { instante } from "./Vitrine";
import { PL } from "./exemplo";
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => { const [a, asp = "2"] = x.split("@"), k = a.indexOf("."), quem = k < 0 ? a : a.slice(0, k), n = k < 0 ? 0 : Number(a.slice(k + 1));
  return (o.hoje ? [1, o.arte ?? 2] : [o.arte ?? 2]).map((v) => ({ id: `${x}-a${v}`, s: (): Saida => { poeArte(v as 1 | 2); if (quem === "ex") { const p = PL.filter((q) => q.t0 <= n).pop()!; return { ...p.f({ t: n, tt: n - p.t0, d: 6 - p.t0, f: 0 }), arte: v as 1 | 2 }; } if (quem.startsWith("vit:")) return { ...instante(quem.slice(4), v - 1, n, Number(asp)), arte: v as 1 | 2 }; const p = planos(quem, Number(asp))[n]; return { ...p.f({ t: 0, tt: 0, d: 1, f: 0 }), arte: v as 1 | 2 }; } })); });
