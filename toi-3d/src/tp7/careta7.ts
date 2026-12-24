// A careta em cima de qualquer atuação: `at={comCareta(eu, quando, POSES.nojo)}`. Entra e sai em 5 quadros pelo rosto da própria pessoa (Lucas, 24/12 10h10: «a cara da pessoa muda do nada»). A do herói só no herói, a da turma só no dono; nos outros, `comCara` com expressão comum.
import type { Pose, PoseP, World } from "../v4/atuar";
import { FACE0 } from "../v4/rosto";
type S = { p: Pose; w: World };
const lerp = (a: any, b: any, k: number): any => (Array.isArray(b) ? b.map((v, i) => (a?.[i] ?? 0) + (v - (a?.[i] ?? 0)) * k) : typeof b === "number" ? (typeof a === "number" ? a : 0) + (b - (typeof a === "number" ? a : 0)) * k : k > 0.5 ? b : a);
const cl = (x: number) => Math.min(1, Math.max(0, x)), io = (x: number) => x * x * (3 - 2 * x), rampa = (u: number, a: number, seg: number) => io(cl((u - a) / 0.2)) * (1 - io(cl((u - a - 0.2 - seg) / 0.2)));
/** expressão comum por cima da atuação, em 5 quadros: mexe só no rosto */
export const comCara = (at: (u: number) => S, quando: number, q: PoseP, seg = 0.62) => (u: number): S => { const s = at(u), k = rampa(u, quando, seg); if (k <= 0) return s; const p: any = { ...s.p }; for (const c of Object.keys(FACE0)) if (c !== "ct" && c !== "cf" && (q as any)[c] !== undefined) p[c] = lerp((s.p as any)[c], (q as any)[c], k); return { ...s, p }; };
/** `quando` e `seg` em segundos do mesmo relógio que chega em `at`. `corpo` = false deixa as mãos e o tronco como estão (mão segurando coisa) */
export const comCareta = (at: (u: number) => S, quando: number, q: PoseP, { seg = 0.62, corpo = true }: { seg?: number; corpo?: boolean } = {}) => (u: number): S => { const s = at(u), k = rampa(u, quando, seg); if (k <= 0) return s;
  const { ct, cf: _, ...resto } = q as any, p: any = { ...s.p, ct, cf: k }; if (corpo) for (const c of ["m0", "m1", "h0", "h1", "cp", "cr", "sh", "np", "tu", "ag", "f0", "f1"]) if (resto[c] !== undefined) p[c] = lerp((s.p as any)[c], resto[c], k); for (const c of ["a0", "a1", "mc", "e0", "e1", "b0", "b1"]) if (resto[c] !== undefined) p[c] = lerp((s.p as any)[c], resto[c], k); return { ...s, p }; };
