// TP6 · o gato laranja do filme na arte nova: o gato de pelo da casa, com listra de tigre e barriga creme. Mesmo tamanho e props do `Gato` de antes
import React from "react";
import { V3 } from "../../v4/num";
import { Gato as GatoV } from "../../v4/coisas";
import { Bicho as BichoP, Especie, GATO } from "../../pecas/bichos/bichos";
import { troca } from "./troca";

const L = "#ff9a3c", E = "#d8601a", C = "#fff3e2";
const LARANJA: Especie = { ...GATO, tex: "gato-laranja", cor: L, corE: E, barriga: C, pata: C, ore: { ...GATO.ore, c: L }, rabo: { ...GATO.rabo!, c: L }, sob: { ...GATO.sob!, c: E }, olho: { ...GATO.olho, iris: ["#3f8f5a", "#d6f06a"] },
  pinta: (o) => { const { mancha, g, em } = o; mancha(0.17, -0.34, 0.3, 0.26, C); mancha(-0.17, -0.34, 0.3, 0.26, C); mancha(0, -0.7, 0.4, 0.3, C); o.pelo(700, "rgba(255,255,255,0.2)", 0.045, 0.004); o.pelo(500, "rgba(120,30,10,0.16)", 0.045, 0.004); g.strokeStyle = E; g.lineCap = "round"; g.lineWidth = 0.034; for (const [a, l] of [[0, 0.34], [0.2, 0.24], [-0.2, 0.24], [0.4, 0.14], [-0.4, 0.14]]) { const [x, y] = em(a, 0.95), [x2, y2] = em(a, 0.95 - l); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); } for (const k of [-1, 1]) for (const e of [0.18, 0, -0.18]) { const [x, y] = em(k * 1.1, e), [x2, y2] = em(k * 1.55, e + 0.07); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); } } };
/** `s` 1 = 47 cm sentado. `sus` 0..1 = levou susto; `dorme` = olho fechado */
export const GatoN: React.FC<{ p: V3; ry?: number; s?: number; t: number; sus?: number; r?: V3; dorme?: boolean }> = ({ p, ry = 0, s = 1, t, sus = 0, r, dorme }) => <BichoP e={LARANJA} p={p} ry={ry} r={r} s={0.36 * s} t={t} ore={dorme ? -0.15 : 0.25 * sus} f={dorme ? { palp: 1, sorri: 0.4 } : { palp: 0.05, arreg: sus, iris: 1 - 0.4 * sus, sorri: sus ? -0.5 : 0.35, abre: 0.4 * sus, gy: 0.3 }} rabo={0.5 * Math.sin(t * (sus ? 22 : 3))} />;
export const Gato6 = troca(GatoV, GatoN);
