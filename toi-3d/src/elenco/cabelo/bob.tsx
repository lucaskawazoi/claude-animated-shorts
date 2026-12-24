// BOB (Yuki e quem mais usa «bob»): corte reto e pesado, franja grossa em mechas largas, a ponta que vira para dentro. A oficina das mechas mora em `./liso`.
import React from "react";
import type { CabP } from "../../v4/estilos";
import { cl, mix, rnd, sm } from "../../v4/num";
import * as THREE from "three";
import { Base, Monte, Op, P3, Peruca, calota, chaves, guarda, quemE, semente, trilha } from "./liso";

type F = { /** barra: atrás e na ponta da frente */ tras: number; frente: number; franja: "grossa" | "lado"; /** para onde a franja cai (lado) */ cai: number; cheio: number; /** largura e fundo da cabeça embaixo */ esc: [number, number, number]; /** onde o fone aperta: o cabelo assenta */ fone?: boolean; /** quanto a ponta vira: + para dentro */ vira: number };
const QUEM: Record<string, F> = {
  yuki: { tras: -0.43, frente: -0.345, franja: "grossa", cai: 1, cheio: 1, esc: [1.045, 0.995, 0.99], fone: true, vira: 1 },
  tina: { tras: -0.33, frente: -0.27, franja: "lado", cai: -1, cheio: 1.02, esc: [1, 1, 1], vira: 0.8 },
  nina: { tras: -0.36, frente: -0.28, franja: "lado", cai: 1, cheio: 1.05, esc: [1, 1, 1], vira: 0.6 },
};
const padrao = (id: string): F => { const s = semente(id); return { tras: -0.3 - 0.12 * rnd(s), frente: -0.22 - 0.12 * rnd(s + 1), franja: rnd(s + 2) > 0.5 ? "grossa" : "lado", cai: rnd(s + 3) > 0.5 ? 1 : -1, cheio: 0.92 + 0.16 * rnd(s + 4), esc: [1, 1, 1], vira: 0.5 + 0.5 * rnd(s + 5) }; };
const PI = Math.PI;
const monta = (id: string, longe: boolean): Base[] => { const q = QUEM[id] ?? padrao(id), M = new Monte(longe, q.esc), sd = semente(id), L = (P: P3[], o: Op) => M.mecha(trilha(P), o);
  calota(M, (az) => chaves(Math.abs(az), [[0, 0.64], [0.5, 0.58], [0.8, 0.34], [0.98, 0.12], [1.2, -0.1], [2, -0.3], [3.15, -0.4]]));
  const fundo = (a: number) => mix(q.frente, q.tras, sm(1.1, 2.3, a)), /** o fone aperta em cima da orelha e o cabelo abre embaixo dele */ aperta = (a: number) => (q.fone ? sm(1.15, 1.4, a) * sm(2.05, 1.8, a) : 0), corpo = (a: number, h: number): [number, number, number] => [h + 0.004, mix(h, 0.0, aperta(a)), h + 0.012];
  // pano de baixo, fechado por trás e pelos lados
  const V = (u: number, v: number, h: number) => { const a = mix(1.2, 2 * PI - 1.2, u), b = Math.min(a, 2 * PI - a), y = mix(0.2, fundo(b) + 0.035, v), r = 0.5 + h - 0.05 * q.vira * sm(-0.2, -0.38, y) - 0.012 * aperta(b), c = y > 0 ? Math.sqrt(r * r - y * y) : r; return new THREE.Vector3(Math.sin(a) * c, y, Math.cos(a) * c); };
  M.casca(56, 12, (u, v) => V(u, v, 0.012), (u, v) => V(u, v, -0.024), { tom: 0 });
  // do redemoinho até a barra; a ponta dobra para dentro
  const desce = (s: number, a: number, i: number, w: number, h: number, tom: number, o: Partial<Op> = {}) => { const j = sd + i * 7 + (s > 0 ? 60 : 0), y = fundo(a) + 0.02 * (rnd(j) - 0.5), [h0, h1, h2] = corpo(a, h), v = q.vira;
    L([[s * mix(0.9, PI, cl((a - 1.1) / 2)), 1.3, 0.02 + 0.4 * h], [s * a, 0.5, h0], [s * a, 0.02, h1], [s * a, y + 0.13, h2], [s * a, y + 0.03, h2 - 0.004], [s * (a + 0.03 * (rnd(j + 2) - 0.5)), y, h2 - 0.035 * v], [s * a, y + 0.012 * v, h2 - 0.075 * v]], { w: w * q.cheio, th: 0.042, tom, raiz: 0.24, abre: 0.45, serra: 0.006, dentes: 2, nerv: 2 + (i % 3), incl: i % 2 ? 0.35 : -0.35, s: j, ...o }); };
  for (const s of [-1, 1]) { [1.5, 1.84, 2.18, 2.52, 2.86].forEach((a, i) => desce(s, a, i, 0.26, 0.022, 1)); [1.68, 2.02, 2.34, 2.7, 3.0].forEach((a, i) => desce(s, a, 10 + i + (s > 0 ? 1 : 0), [0.14, 0.09, 0.16, 0.1, 0.13][i], 0.036, i % 2 ? 1 : 2, { nerv: 2 })); }
  desce(1, PI, 20, 0.22, 0.028, 1);
  // as duas pontas da frente, mais grossas, que apontam para o queixo
  for (const s of [-1, 1]) { const y = q.frente; L([[s * 0.75, 1.24, 0.03], [s * 1.14, 0.54, 0.036], [s * 1.26, 0.1, q.fone ? 0.032 : 0.046], [s * 1.26, y + 0.14, q.fone ? 0.044 : 0.056], [s * 1.23, y + 0.03, 0.046], [s * 1.18, y - 0.005, 0.034 - 0.02 * q.vira], [s * 1.14, y + 0.004, 0.02 - 0.03 * q.vira]], { w: 0.2 * q.cheio, th: 0.048, raiz: 0.3, abre: 0.42, serra: 0.006, dentes: 2, nerv: 3, incl: -0.25 * s, s: sd + 70 + s });
    L([[s * 1.0, 1.2, 0.034], [s * 1.3, 0.54, 0.04], [s * 1.42, 0.1, q.fone ? 0.006 : 0.048], [s * 1.42, y + 0.14, q.fone ? 0.034 : 0.064], [s * 1.4, y + 0.03, q.fone ? 0.044 : 0.06], [s * 1.38, y + 0.0, 0.03]], { w: 0.09, th: 0.034, tom: 2, raiz: 0.3, abre: 0.4, serra: 0.006, nerv: 2, s: sd + 80 + s }); }
  // franja
  const fr = (de: number, az: number, el: number, w: number, h: number, o: Partial<Op> = {}) => L([[de, 1.28, 0.026], [mix(de, az, 0.86), 0.84, h + 0.012], [az, el + 0.1, h + 0.004], [az, el, h - 0.014]], { w, th: 0.05, raiz: 0.42, abre: 0.5, serra: 0.008, dentes: 2, nerv: 3, peso: 0.25, s: sd + Math.round(az * 40) + 300, ...o });
  if (q.franja === "grossa") { fr(-0.5, -0.92, 0.33, 0.22, 0.026); fr(0.5, 0.92, 0.33, 0.22, 0.026); fr(-0.32, -0.6, 0.405, 0.23, 0.044, { incl: 0.3 }); fr(0.34, 0.62, 0.4, 0.22, 0.044, { incl: -0.3 }); fr(0.02, 0.04, 0.43, 0.24, 0.05); fr(-0.14, -0.28, 0.42, 0.2, 0.062, { tom: 2, incl: 0.3 }); fr(0.18, 0.35, 0.42, 0.17, 0.064, { incl: -0.3 }); fr(0.08, 0.16, 0.45, 0.06, 0.07, { tom: 2, nerv: 0 }); }
  else { const c = q.cai, x = -c * 0.42; fr(x, -c * 0.86, 0.3, 0.2, 0.03, { ponta: 0.6 }); fr(x, c * 0.96, 0.26, 0.22, 0.03, { ponta: 0.6 }); fr(x, c * 0.74, 0.36, 0.22, 0.046, { ponta: 0.6, tom: 2 }); fr(x, -c * 0.62, 0.42, 0.16, 0.044, { ponta: 0.6 }); fr(x, c * 0.44, 0.42, 0.23, 0.058, { ponta: 0.6 }); fr(x, c * 0.12, 0.5, 0.18, 0.06, { ponta: 0.7 }); fr(x, -c * 0.18, 0.6, 0.11, 0.05, { ponta: 0.8, tom: 2 }); }
  if (!longe) { const fio = (P: P3[], w: number, k: number) => L(P, { w, th: 0.01, ponta: 1, de: 0.1, raiz: 0.5, serra: 0, nerv: 0, tom: 3, s: sd + k });
    fio([[2.6, 0.5, 0.076], [2.5, 0.0, 0.084], [2.62, q.tras + 0.05, 0.07]], 0.015, 1); fio([[-2.2, 0.6, 0.074], [-2.3, 0.1, 0.082], [-2.16, q.tras + 0.08, 0.08]], 0.013, 2); }
  return M.fim(); };
export const Bob: React.FC<CabP> = ({ d, sx, sz, tu, lod }) => { const id = quemE(d.id), longe = lod > 1, b = guarda(`bob|${id}|${longe}`, () => monta(id, longe)); return <Peruca b={b} c={d.hairC} sx={sx} sz={sz} tu={tu} bal={0.34} />; };
