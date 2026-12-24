// O boneco do TP5: igual ao `Vivo` comum (que já desfaz a cara que muda seca, `semSalto`), mais o que ele não vê: cabeça, mão e lugar que saltam sozinhos. Quando a pose troca de um quadro para o outro (fora do `seq`), a troca vira rampa de 4 quadros.
// Conferência: linha/tp5/salto.tsx (LISO=1 mede com a rampa; sem LISO acha os saltos do código).
import React from "react";
import { Vivo as Vivo4 } from "../v4/palco";
import { Pose, World, blend, seca } from "../v4/atuar";
import { FACE0 } from "../v4/rosto";
import { AvoE as Avo4, GilE as Gil4, NoraE as Nora4 } from "../elenco/objetos-adultos";

type At = (t: number) => { p: Pose; w: World };
const Q = 1 / 25, ROSTO: [keyof Pose, number][] = [["o0", 0.5], ["o1", 0.5], ["la", 0.4], ["mw", 0.6], ["mo", 1], ["mc", 0.6], ["ms", 0.5], ["mr", 0.4], ["te", 0.4], ["b0", 0.4], ["b1", 0.4], ["a0", 0.4], ["a1", 0.4], ["shk", 0.6], ["cv", 0.4]], CORPO: (keyof Pose)[] = ["ny", "nr", "np", "yaw", "cy", "cr", "cp"];
const volta = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
type S = ReturnType<At>;
const vai = (a: World["pos"], b: World["pos"], w: number) => b.map((v, i) => a[i] + (v - a[i]) * w) as World["pos"];
const alvo = (k: "w0" | "w1", a: World, b: World, w: number): Partial<World> => { const A = a[k], B = b[k]; return A || B ? { [k]: [vai((A ?? B)![0], (B ?? A)![0], w), (A?.[1] ?? 0) + ((B?.[1] ?? 0) - (A?.[1] ?? 0)) * w] } : {}; };
const num = (k: keyof Pose, a: S, b: S) => Math.abs(((b.p[k] as number) ?? 0) - ((a.p[k] as number) ?? 0));
/** quanto mudou de `a` para `b`, em separado: rosto, cabeça e tronco, mãos (cada um pode saltar num quadro diferente) */
const DIF: ((a: S, b: S) => number)[] = [(a, b) => ROSTO.reduce((s, [k, w]) => s + w * num(k, a, b), 0), (a, b) => CORPO.reduce((s, k) => s + num(k, a, b), Math.abs(volta((b.w.ry ?? 0) - (a.w.ry ?? 0)))),
  (a, b) => { let s = 0; for (const k of ["m0", "m1"] as const) if (a.p[k] && b.p[k]) s += Math.hypot(...[0, 1, 2].map((i) => b.p[k][i] - a.p[k][i])); for (const k of ["w0", "w1"] as const) { const A = a.w[k], B = b.w[k]; if (A || B) s += 0.6 * Math.abs((A?.[1] ?? 0) - (B?.[1] ?? 0)) + (A && B ? 1.5 * Math.min(1, A[1], B[1]) * Math.hypot(...[0, 1, 2].map((i) => A[0][i] - B[0][i])) : 0); } return s; }];
const DE = (k: string) => (k in FACE0 ? 0 : ["m0", "m1", "e0", "e1", "w0", "w1", "h0", "h1"].includes(k) ? 2 : 1);
/** a pose em `t`, com qualquer troca seca dos últimos 3 quadros virada em rampa. `t0` = começo do plano: antes dele não se olha */
export const liso = (at: At, t: number, t0: number, t0m = t0): S => {
  const s = at(t), P: S[] = [s]; for (let k = 1; k < 6 && t - k * Q > t0 - 1e-6; k++) P.push(at(t - k * Q));
  let F: S[] | undefined; const V = DIF.map((dif) => { const D = P.slice(1).map((a, k) => dif(a, P[k])); if (!D.some((d, k) => k < 3 && d > 0.25)) return null; // D[k] = o que mudou entre t−(k+1) e t−k quadros
    F ??= [at(t + Q), at(t + 2 * Q)]; const E = [dif(F[0], F[1]), dif(s, F[0]), ...D]; let m = -1; for (let k = 0; k < 3 && k < D.length; k++) if (D[k] > 0.25 && D[k] > 0.6 * (D[k] + (E[k] ?? 0) + (E[k + 1] ?? 0) + (E[k + 3] ?? 0) + (E[k + 4] ?? 0)) && (m < 0 || D[k] > D[m])) m = k;
    if (m < 0) return null; const u = (m + 1) / 4; return { a: P[m + 1], w: u * u * (3 - 2 * u) }; });
  if (V.every((v) => !v)) return s;
  // o motor já vai desfazer este salto na pose inteira (`semSalto`): aqui só o lugar e o alvo das mãos
  let motor = false; { let c: any = (F ?? [at(t + Q)])[0].p, b: any = s.p; for (let k = 1; k <= 5 && !motor; k++) { const A = at(Math.max(t0m, t - k * Q)).p, A2 = at(Math.max(t0m, t - (k + 1) * Q)).p; motor = t - k * Q >= t0m - 1e-6 && seca(A2, A, b, c); c = b; b = A; } }
  const p: any = { ...s.p }; if (!motor) V.forEach((v, g) => { if (!v) return; const b = blend(v.a.p, s.p, v.w) as any; for (const k of Object.keys(b)) if (DE(k) === g) p[k] = b[k]; });
  const [, c, m] = V; return { p, w: { ...s.w, ...(c ? { ry: (c.a.w.ry ?? 0) + volta((s.w.ry ?? 0) - (c.a.w.ry ?? 0)) * c.w, pos: vai(c.a.w.pos, s.w.pos, c.w) } : {}), ...(m ? { ...alvo("w0", m.a.w, s.w, m.w), ...alvo("w1", m.a.w, s.w, m.w) } : {}) } };
};
/** começo do plano, para a rampa não olhar o que vem antes dele (o filme põe aqui a cada plano) */
export const comeco = { t0: -1e9 };
/** a função leva o nome da comum: as conferências (`pes`, `tapa`, `pedestres`) reconhecem o boneco pelo nome */
const pele = <T extends { at: At; t: number; t0: number }>(C: React.ComponentType<T>, nome: string): React.FC<T> => ({ [nome]: (p: T) => { const t0 = p.t0 ?? 0, l = liso(p.at, p.t, comeco.t0 <= p.t ? Math.max(comeco.t0, t0) : t0, t0); return <C {...p} at={(q: number) => (Math.abs(q - p.t) < 1e-6 ? l : p.at(q))} />; } })[nome];
export const Vivo = pele(Vivo4 as any, "Vivo") as unknown as typeof Vivo4, AvoE = pele(Avo4 as any, "AvoE") as unknown as typeof Avo4, GilE = pele(Gil4 as any, "GilE") as unknown as typeof Gil4, NoraE = pele(Nora4 as any, "NoraE") as unknown as typeof Nora4;
