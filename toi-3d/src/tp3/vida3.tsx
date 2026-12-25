// A vida em volta: vizinhos nas pontes, pombos, borboletas. Barato (malha repetida) e sempre com assunto. Função pura do tempo.
import React from "react";
import { Multidao, Passo } from "../cidade/gente";
import { V3, rnd } from "../v4/num";
import { Borboleta } from "../v4/lugar-parque";
import { PomboVoa } from "../v4/lugar-rua";
import { Ponte, naPonte, pontes } from "./suspensa";

type Lugarzinho = { q: Ponte; u: number; v: number; s: number };
const cache = new Map<string, Lugarzinho[]>();
/** lugares nas pontes a menos de `R` m de (x, z), da mais perto para a mais longe; duas ou três pessoas por ponte */
const vagas = (x: number, z: number, R: number, n: number) => { const k = `${x}|${z}|${R}|${n}`; let L = cache.get(k); if (!L) { L = pontes().map((q) => ({ q, d: Math.hypot((q.a[0] + q.b[0]) / 2 - x, (q.a[2] + q.b[2]) / 2 - z) })).filter((o) => o.d < R).sort((a, b) => a.d - b.d).flatMap(({ q }) => Array.from({ length: 2 + Math.floor(rnd(q.s) * 2.4) }, (_, i) => ({ q, u: 0.1 + 0.8 * ((i + 0.5 * rnd(q.s + i)) / 3.2), v: (rnd(q.s * 3 + i) - 0.5) * 1.1, s: q.s * 7 + i }))).slice(0, n); cache.set(k, L); } return L; };
/** o caminho da câmera no plano de agora, [segundo, posição][]. O Ep3 preenche. Quem chegaria perto da lente em qualquer momento fica fora do plano inteiro, em vez de sumir no meio (02b, 04a, 04e3, 14ba, 15a) */
export const caminho3: { de: (t: number) => [number, V3][] } = { de: () => [] };
/** os vizinhos. `modo`: «grita» = virados para a câmera, pulando, mão no rosto · «olha» = parados, virados para `para` · «anda» = indo e vindo. `longe` = distância mínima da câmera (não atravessar a lente) */
export const Povo: React.FC<{ t: number; cam: V3; em: [number, number]; R?: number; n?: number; modo: "grita" | "olha" | "anda"; para?: V3; livre?: number }> = ({ t, cam, em, R = 70, n = 60, modo, para, livre = 5 }) => { const L = vagas(em[0], em[1], R, n), D = (p: V3, c: V3) => Math.hypot(p[0] - c[0], p[1] + 0.8 - c[1], p[2] - c[2]), K = caminho3.de(t), rota = K.some(([, c]) => Math.hypot(c[0] - cam[0], c[1] - cam[1], c[2] - cam[2]) < 1.5) ? K : [], fora = new Map<number, boolean>();
  const onde: Passo = (i, x) => { const a = L[i]; if (!a) return null; const Lm = Math.hypot(a.q.b[0] - a.q.a[0], a.q.b[2] - a.q.a[2]), dir = Math.atan2(a.q.b[0] - a.q.a[0], a.q.b[2] - a.q.a[2]); let u = a.u, ry = 0, fase = 0, k = 0;
    if (modo === "anda") { const vel = 0.8 + 0.5 * rnd(a.s), c = (x * vel) / Lm + a.u * 2, f = ((c % 2) + 2) % 2, ida = f < 1; u = 0.04 + 0.92 * (ida ? f : 2 - f); ry = ida ? dir : dir + Math.PI; fase = x * vel * 5.4 + i; k = 1; }
    const p = naPonte(a.q, u, a.v * (modo === "anda" ? 0.6 : 1)); if (modo !== "anda" && para) ry = Math.atan2(para[0] - p[0], para[2] - p[2]); return { p: [p[0], p[1] + 0.03, p[2]], ry, fase, anda: k }; };
  const anda: Passo = (i, x) => { const a = onde(i, x); if (!a || D(a.p, cam) < livre) return null; let f = fora.get(i); if (f === undefined) fora.set(i, (f = rota.some(([s, c]) => D(onde(i, s)!.p, c) < livre + 0.4))); return f ? null : a; };
  return <Multidao n={L.length} t={t} cam={cam} anda={anda} v={modo === "grita" ? 260 : modo === "anda" ? 7 : 0.5} semente={11} />; };
/** borboletas soltas em volta de um ponto; `n` pequenas voltas de velocidades diferentes */
export const Borboletas: React.FC<{ t: number; em: V3; n?: number; r?: number }> = ({ t, em, n = 5, r = 3 }) => <>{Array.from({ length: n }, (_, i) => { const a = t * (0.35 + 0.25 * rnd(i)) * (i % 2 ? 1 : -1) + i * 2.1, R = r * (0.35 + 0.65 * rnd(i * 3)); return <Borboleta key={i} p={[em[0] + R * Math.cos(a), em[1] + 0.35 * Math.sin(t * 1.3 + i * 1.9) + 0.3 * rnd(i), em[2] + R * Math.sin(a * 1.2)]} ry={-a - (i % 2 ? 0 : Math.PI)} s={0.055} t={t + i * 0.37} c={["#ff9a3c", "#5fb8ff", "#ffd23f", "#ff7fc0", "#ffffff"][i % 5]} />; })}</>;
/** revoada que cruza o quadro de `a` a `b` em `d` segundos a partir de `t0` */
export const Pombos: React.FC<{ t: number; t0: number; d: number; a: V3; b: V3; n?: number }> = ({ t, t0, d, a, b, n = 6 }) => { const u = (t - t0) / d; if (u < 0 || u > 1.3) return null; const ry = Math.atan2(-(b[2] - a[2]), b[0] - a[0]); return <>{Array.from({ length: n }, (_, i) => { const w = u - 0.05 * i; return <PomboVoa key={i} p={[a[0] + (b[0] - a[0]) * w + 0.8 * (rnd(i) - 0.5), a[1] + (b[1] - a[1]) * w + 0.7 * rnd(i * 3) + 0.15 * Math.sin(t * 5 + i), a[2] + (b[2] - a[2]) * w + 1.4 * (rnd(i * 5) - 0.5)]} t={t + i * 0.13} ry={ry} s={0.9} />; })}</>; };
