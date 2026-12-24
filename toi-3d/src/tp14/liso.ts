import type { Pose, World } from "../v4/atuar";
import { sm } from "../v4/num";
type S = { p: Pose; w: World };
/** A cara nunca muda seca (Lucas no TP3, 24/12): pose trocada por condição de tempo vira passagem de 5 quadros. Só age onde há salto maior que `SALTO` de um quadro para o outro; o que já é suave passa intacto. A boca da fala fica de fora, a pálpebra ganha 3 quadros. */
const FORA = new Set(["mo", "mr", "mv", "shk"]), SALTO = 0.3, QUADRO = 1 / 25;
export const liso = (f: (u: number) => S, u: number): S => {
  const s = f(u); if (u <= 0) return s; const h: any[] = [s.p]; for (let j = 1; j <= 5; j++) { const v = u - j * QUADRO; h.push(v < 0 ? h[j - 1] : f(v).p); }
  let p: any = s.p; for (const k in h[0]) { const x = h[0][k], vet = Array.isArray(x); if (FORA.has(k) || (!vet && typeof x !== "number")) continue; const n = k === "o0" || k === "o1" ? 3 : 5;
    for (let j = 0; j < n; j++) { const a = h[j][k], b = h[j + 1][k]; if (a === b || a == null || b == null || (vet && !Array.isArray(b))) continue; const d = vet ? Math.max(...a.map((q: number, i: number) => Math.abs(q - b[i]))) : Math.abs(a - b); if (d < SALTO) continue; const w = sm(0, n, j + 1); if (p === s.p) p = { ...s.p }; p[k] = vet ? x.map((q: number, i: number) => b[i] + (q - b[i]) * w) : b + (x - b) * w; break; } }
  return p === s.p ? s : { ...s, p };
};
