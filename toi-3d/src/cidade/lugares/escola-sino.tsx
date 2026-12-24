// O sino da escola, em cima da torre: deixa `sino.toca` (balança e bate por ≈ 7 s; o pombo que mora na viga sai na primeira batida). Batidas do badalo, para o som: `BATE`.
import React from "react";
import * as THREE from "three";
import { PomboB as Pombo } from "../../pecas/rua/bichos-mais";
import { PI, V3, cl, sm } from "../../v4/num";
import { M, Obra, guarda } from "../obra";
import { Peca } from "./rio-coisas";
import { PecaB, PomboVoaB as PomboVoa, poeB, pombo2 } from "../../pecas/rua/bichos-cidade";
import { arte2 } from "../../pecas/arte";
import { voa } from "../../pecas/rua/voa";
import { campanario, sino2 } from "../../pecas/rua/escola-fora";
export const SINO: V3 = [150, 13.35, -35.1];
const T = 1.15, W = 0.62;
/** segundos depois da deixa em que o badalo bate (duas por balanço) */
export const BATE = Array.from({ length: 12 }, (_, i) => 0.3 + (i * T) / 2);
export const sinoFixo = (o: Obra) => { if (o.v2) return campanario(o, SINO); const [x, y, z] = SINO, C = "#fff3df", R = "#e8744a"; o.cx([x, 11.5, z], [2.3, 0.5, 1.5], R, { m: M.pedra, ol: 0.03 }); for (const s of [-1, 1]) { o.cx([x + s * 0.9, 12.6, z], [0.34, 2.0, 0.5], C, { m: M.reboco, ol: 0.03 }); o.cx([x + s * 0.9, 13.66, z], [0.5, 0.16, 0.66], R, { ol: 0.022 }); } o.barra([x - 0.95, y + 0.02, z], [x + 0.95, y + 0.02, z], 0.075, "#8a5a3c", { m: M.madeira, ol: 0.018 }); o.cx([x, 13.86, z], [2.3, 0.22, 0.72], C, { m: M.reboco, ol: 0.028 }); o.aguas([x, 13.97, z], 2.6, 1.1, 0.75, "#3d7be0", { ol: 0.035 }); };
const corpo = () => guarda("sino-corpo", () => new THREE.LatheGeometry([[0.02, 0.02], [0.13, 0], [0.22, -0.07], [0.27, -0.24], [0.32, -0.5], [0.42, -0.7], [0.5, -0.78], [0.5, -0.84], [0.43, -0.84]].map(([r, h]) => new THREE.Vector2(r, h)), 28));
export const Sino: React.FC<{ t: number; u: number }> = ({ t, u }) => { const on = u > 0 && u < 9, k = on ? sm(0, 0.35, u) * (1 - sm(5.6, 8.6, u)) : 0, a = 0.72 * k * Math.sin((u * 2 * PI) / T) + 0.012 * Math.sin(t * 0.9), b = -0.46 * k * Math.sin((u * 2 * PI) / T - 0.9), v = on ? cl(u - 0.3, 0, 9) : u >= 9 ? 9 : 0;
  return (<><group position={SINO} rotation={[0, 0, a]}><Peca nome="sino" f={(o) => { if (o.v2) return sino2(o); o.geo(corpo(), [0, 0, 0], 1, "#ffb52e", { m: M.metal, ol: 0.03 }); o.cx([0, 0.02, 0], [0.5, 0.18, 0.2], "#8a5a3c", { m: M.madeira, ol: 0.016 }); o.cil([0, -0.66, 0], 0.4, 0.43, 0.05, "#d98a1c", { ol: 0 }, 28); }} /><group position={[0, -0.15, 0]} rotation={[0, 0, b]}><Peca nome="badalo" f={voa("badalo", (o) => { o.barra([0, 0, 0], [0, -0.66, 0], 0.025, "#46416a", { ol: 0.008 }); o.esf([0, -0.74, 0], 0.17, "#46416a", { ol: 0.014 }); })} /></group></group>
    {v <= 0 ? arte2() ? <PecaB nome="pombo-sino" f={poeB(pombo2(0), 1, true)} p={[SINO[0] + W, 14.02 + 0.3, SINO[2] + 0.1]} r={[0, 0.7 + 0.5 * Math.sin(t * 0.7), 0]} s={0.95} /> : <Pombo p={[SINO[0] + W, 14.02 + 0.3, SINO[2] + 0.1]} ry={0.7 + 0.5 * Math.sin(t * 0.7)} s={0.9} t={t} /> : v < 2.4 ? <PomboVoa p={[SINO[0] + W + 2.6 * v, 14.3 + 2.2 * v, SINO[2] + 1.8 * v]} ry={1.0} t={t} s={0.9} /> : null}</>); };
