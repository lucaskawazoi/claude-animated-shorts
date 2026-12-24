// O boneco do TP6, com a regra do Lucas (24/12): a cara nunca muda do nada. Qualquer troca de expressão, venha de `seq` ou de conta própria do plano,
// se espalha por 4 quadros: o rosto do instante é a média dele com os 3 quadros anteriores. A boca que fala usa 2, para não perder a sílaba; a careta (`ct`, `cf`) tem rampa própria.
import React from "react";
import { Vivo as VivoB } from "../v4/palco";
import { FACE0 } from "../v4/rosto";
import { seq } from "../v4/atuar";
import type { Key, Pose, PoseP } from "../v4/atuar";
const Q = 1 / 25, LENTO = ["o0", "o1", "la", "lb", "gx", "gy", "cv", "shk", "fe", "ap", "es", "b0", "b1", "a0", "a1", "bc", "mc", "ms", "mx", "my", "te", "li", "mv", "fg", "blush", "gloom", "bags", "vein", "fire", "sweat", "puff", "line", "me"] as const, FALA = ["mo", "mw", "mr"] as const;
/** `at` de um boneco com o rosto macio no instante `t`; antes do começo do plano (`t0`) não há passado: o corte continua seco */
export const macio = <S extends { p: Pose }>(at: (u: number) => S, t: number, t0: number) => (u: number): S => { const s = at(u); if (u < t - 1e-6 || u <= t0 + 1e-6) return s;
  const A = [1, 2, 3].map((k) => at(Math.max(t0, u - k * Q)).p as any), p: any = { ...s.p };
  for (const k of LENTO) if (typeof p[k] === "number") p[k] = (p[k] + A[0][k] + A[1][k] + A[2][k]) / 4;
  for (const k of FALA) if (typeof p[k] === "number") p[k] = (p[k] + A[0][k]) / 2;
  return { ...s, p }; };
/** só o rosto e a cabeça de uma sequência: para o plano que monta o corpo por fora e só escolhe a cara */
export const caraEm = (u: number, keys: Key[]): PoseP => { const q: any = macio((v) => ({ p: seq(v, keys) }), u, 0)(u).p; return Object.fromEntries([...Object.keys(FACE0), "ny", "np", "nr"].map((k) => [k, q[k]])) as PoseP; };
export const Vivo: typeof VivoB = (q) => <VivoB {...q} at={macio(q.at, q.t, q.t0)} />;
