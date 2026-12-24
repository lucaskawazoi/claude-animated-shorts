// ESTRAGOS (arte 2): joelho rasgado e curativo na roupa. É a semana ruim do TP7, e serve a qualquer pessoa.
//   roupa2: emEstado(MOLETOM, junta(tinta("#2f6fe0", 0.55), rasgado(1), curativos(9)))
import React from "react";
import { PI, rnd } from "../../v4/num";
import type { G } from "../../paint";
import { ell } from "../../paint";
import { GEO, TM } from "../../v4/malha";
import { mat } from "../materia";
import { Caixa } from "../formas";
import { Q } from "./costurados";
import type { Estado } from "./estado";
import type { Pano } from "./pano";
import type { SobreP } from "./Corpo";
import { veste } from "./tecidos";

/** buraco no joelho da perna `i`: pele ralada por baixo, trama branca que sobrou atravessada, borda desfiada. A frente da perna fica na emenda do desenho (x = ±0,5) */
const furo = (g: G, w: number, h: number) => { for (const X of [-0.5, 0.5]) { const x0 = X * w, y0 = 0.02 * h, rx = 0.17 * w, ry = 0.15 * h, N = 30, bo = (i: number, k: number): [number, number] => { const a = (i / N) * PI * 2, r = k * (0.86 + 0.24 * rnd(i * 3.3)); return [x0 + Math.cos(a) * rx * r, y0 + Math.sin(a) * ry * r]; }; const forma = (k: number) => { g.beginPath(); for (let i = 0; i <= N; i++) { const [x, y] = bo(i % N, k); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
  g.fillStyle = "rgba(226,236,250,0.5)"; forma(1.32); g.fill(); g.save(); forma(1); g.fillStyle = "#fff3ee"; g.fill(); g.clip(); g.strokeStyle = "rgba(40,30,80,0.5)"; g.lineWidth = 0.035 * h; forma(1.04); g.stroke();
  g.fillStyle = "rgba(255,140,130,0.45)"; g.beginPath(); ell(g, x0, y0, rx * 0.62, ry * 0.55); g.fill(); g.strokeStyle = "#d8433a"; g.lineCap = "round"; g.lineWidth = 0.011 * w; for (let i = 0; i < 7; i++) { const x = x0 + (i - 3) * rx * 0.16, y = y0 + ry * 0.2 * (rnd(i) - 0.5); g.beginPath(); g.moveTo(x - 0.012 * w, y - ry * 0.2); g.lineTo(x + 0.012 * w, y + ry * (0.12 + 0.16 * rnd(i * 5))); g.stroke(); }
  g.strokeStyle = "#f6f9ff"; g.lineWidth = 0.009 * h; for (let i = 0; i < 8; i++) { const y = y0 + (i / 7 - 0.5) * ry * 1.8, d = 0.03 * h * (rnd(i * 9) - 0.3); if (i === 3 || i === 4) continue; g.beginPath(); g.moveTo(x0 - rx, y); g.quadraticCurveTo(x0, y + d * 2, x0 + rx, y); g.stroke(); } g.restore();
  g.lineWidth = 0.006 * w; for (let i = 0; i < N * 2; i++) { const a = (i / N) * PI + 0.1 * rnd(i), r = 0.94, L = 1.1 + 0.34 * rnd(i * 7); g.strokeStyle = i % 3 ? "rgba(236,243,255,0.95)" : "rgba(120,150,210,0.9)"; g.beginPath(); g.moveTo(x0 + Math.cos(a) * rx * r, y0 + Math.sin(a) * ry * r); g.lineTo(x0 + Math.cos(a) * rx * L, y0 + Math.sin(a) * ry * L); g.stroke(); } } };
const Fiapos: React.FC<{ q: Pano; t: number; sx: number }> = ({ q, t, sx }) => <>{Array.from({ length: 9 }, (_, i) => { const cruza = i < 4, e = q.em(cruza ? 0.44 + 0.045 * i + (i > 1 ? 0.03 : 0) : 0.41 + 0.2 * rnd(i * 3), cruza ? 0.5 : 0.5 + (i % 2 ? 1 : -1) * (0.07 + 0.03 * rnd(i)), 0.009); return <group key={i} position={e.p} quaternion={Q(e)}><mesh geometry={GEO.capo} material={veste("algodao", i % 3 ? "#f4f8ff" : "#8fb0e6", { m: 0.03 })} position={cruza ? [0, 0, 0.004] : [0, 0.022, 0.006]} rotation={cruza ? [0, 0, PI / 2 + 0.12 * (rnd(i) - 0.5)] : [-0.5, 0, 0.9 * (rnd(i * 7) - 0.5) + sx + 0.1 * Math.sin(t * 2 + i)]} scale={cruza ? [0.0075, 0.062, 0.0075] : [0.0075, 0.02 + 0.014 * rnd(i * 5), 0.0075]} castShadow /></group>; })}</>;
/** joelho rasgado: `i` = perna 0 ou 1. Na calça do herói e na da turma (chave que termina no número da perna) */
export const rasgado = (i: 0 | 1 = 1): Estado => ({ k: `rasgo${i}`, cor: (g, w, h, p, chave) => { if (p === "perna" && chave.endsWith(String(i))) furo(g, w, h); }, Mais: ({ pernas, t, sx, lod }) => (lod > 1 || !pernas[i] ? null : <Fiapos q={pernas[i]} t={t} sx={sx} />) });

/** um curativo de pano: duas pontas, almofada, furinhos; colado torto e já descolando de um lado */
export const Curativo: React.FC<{ c?: string; s?: number; solta?: number }> = ({ c = "#ffd9a0", s = 1, solta = 0 }) => <group scale={s}>{[-1, 1].map((k) => <group key={k} position={[k * 0.034, 0, 0]} rotation={[0, k * 0.16 - (k > 0 ? solta : 0), 0]}><TM geo={GEO.capo} c={c} mat={veste("algodao", c, { m: 0.05 })} r={[0, 0, PI / 2]} s={[0.044, 0.028, 0.01]} ol={0.35} />{[[-0.008, 0.008], [0.01, 0.008], [-0.008, -0.008], [0.01, -0.008]].map(([x, y], i) => <mesh key={i} geometry={GEO.sphL} material={mat("borracha", "#c98f58")} position={[x + k * 0.008, y, 0.005]} scale={[0.0045, 0.0045, 0.003]} />)}</group>)}<Caixa s={[0.036, 0.034, 0.012]} p={[0, 0, 0.003]} rd={0.005} m="algodao" c="#fff1da" traco={0.25} /></group>;
const LUGAR: ["t" | "m" | "p", number, number, number, number][] = [["m", 0, 0.42, -0.36, 0.5], ["t", 0, 0.44, 0.09, -0.4], ["p", 0, 0.42, 0.44, 0.3], ["m", 1, 0.62, 0.36, -0.6], ["t", 0, 0.6, -0.15, 0.7], ["p", 1, 0.2, 0.42, -0.3], ["m", 1, 0.3, 0.4, 0.2], ["p", 0, 0.6, -0.42, 0.9], ["m", 0, 0.68, -0.42, -0.5], ["t", 0, 0.3, -0.2, -0.1]];
/** `n` curativos espalhados pela roupa (até 10), de um em um, na ordem em que a semana foi piorando */
export const curativos = (n = 6): Estado => ({ k: `cur${n}`, Mais: ({ tronco, mangas, pernas, lod }: SobreP) => (lod > 1 ? null : <>{LUGAR.slice(0, n).map(([o, i, u, x, r], k) => { const q = o === "t" ? tronco : o === "m" ? mangas[i] : pernas[i]; if (!q) return null; const e = q.em(u, x, 0.012); return <group key={k} position={e.p} quaternion={Q(e)}><group rotation={[0, 0, r]}><Curativo c={k % 4 === 2 ? "#ffb3c8" : "#ffd9a0"} s={1.15} solta={k % 3 === 1 ? 0.5 : 0} /></group></group>; })}</>) });
