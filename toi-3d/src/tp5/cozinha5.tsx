// TP5 · a cozinha da casa: a planta é a mesma da v4 (mesa em 0, tampo em 0,52), então na arte 2 entra a cozinha comum (`pecas/cozinha`) no lugar da velha, com as mesmas chamadas.
import React from "react";
import * as THREE from "three";
import * as V from "../v4/lugar-cozinha";
import { G } from "../paint";
import type { V3 } from "../v4/num";
import { desenho } from "../v4/malha";
import { arte2 } from "../pecas/arte";
import { superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { CadeiraCozinha, MesaNua } from "../pecas/cozinha/mesa";
import { LUGAR, Quem } from "../pecas/cozinha/planta";
import { Cozinha as CozinhaPecas } from "../pecas/cozinha/sala";
import { LuzCozinha as LuzPecas } from "../pecas/cozinha/luz";

export { BAT, MESA } from "../v4/lugar-cozinha";
/** qualquer cadeira da casa em qualquer lugar (a peça vem montada no lugar dela à mesa) */
export const CadeiraEm: React.FC<{ q?: Quem; p: V3; ry?: number }> = ({ q = "eu", p, ry = 0 }) => { const L = LUGAR[q]; return <group position={p} rotation={[0, ry, 0]}><group rotation={[0, -L.ry, 0]}><group position={[-L.x, 0, -L.z]}><CadeiraCozinha q={q} dz={0.05} /></group></group></group>; };
export const Cadeira: React.FC<React.ComponentProps<typeof V.Cadeira> & { q?: Quem }> = ({ q, ...p }) => (arte2() ? <CadeiraEm q={q} p={p.p} ry={p.ry} /> : <V.Cadeira {...p} />);
const TX = 2.52, TZ = 1.46, HX = 1.092, HZ = 0.562;
const toalhaT = () => desenho("tp5-toalha", TX, TZ, 620, (g: G) => { g.fillStyle = "#3f6bd0"; g.fillRect(-TX / 2, -TZ / 2, TX, TZ); const q = 0.06; for (let i = 0; i < TX / q; i++) for (let j = 0; j < TZ / q; j++) if ((i + j) % 2) { g.fillStyle = i % 2 ? "rgba(240,246,255,.5)" : "rgba(240,246,255,.34)"; g.fillRect(-TX / 2 + i * q, -TZ / 2 + j * q, q, q); }
  g.lineWidth = 0.05; g.strokeStyle = "#f4f6ff"; g.strokeRect(-TX / 2 + 0.07, -TZ / 2 + 0.07, TX - 0.14, TZ - 0.14); g.lineWidth = 0.006; g.strokeStyle = "#e2503f"; g.setLineDash([0.022, 0.014]); g.strokeRect(-TX / 2 + 0.07, -TZ / 2 + 0.07, TX - 0.14, TZ - 0.14); g.setLineDash([]);
  g.fillStyle = "rgba(196,120,60,.2)"; for (const [x, y, r] of [[0.52, 0.2, 0.05], [-0.7, -0.24, 0.035], [0.1, 0.36, 0.022]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.9, 0.3, 0, 7); g.fill(); } g.strokeStyle = "rgba(120,60,40,.26)"; g.lineWidth = 0.004; g.beginPath(); g.ellipse(-0.3, 0.12, 0.05, 0.05, 0, 0.3, 6); g.stroke(); });
/** a toalha: assenta no tampo, dobra na quina e cai em pregas */
const toalhaG = () => superficie("tp5-toalha", (u, v) => { const x = (u - 0.5) * TX, z = (v - 0.5) * TZ, ex = Math.max(0, Math.abs(x) - HX), ez = Math.max(0, Math.abs(z) - HZ), e = Math.hypot(ex, ez), R = 0.016, cai = e < R ? e * e / (2 * R) : e - R / 2, sai = Math.min(e, R) * 0.9 + (e > R ? 0.018 * Math.min(1, (e - R) / 0.1) * (1 + Math.sin((ex > ez ? z : x) * 34 + 2 * Math.sin(x * 5 + z * 7))) : 0), n = Math.max(1e-6, e); return [Math.sign(x) * (Math.min(Math.abs(x), HX) + (ex / n) * sai), V.MESA + 0.0045 + (e > 0 ? 0 : 0.0009 * Math.sin(x * 9 + 2 * Math.sin(z * 6)) + 0.0014 * Math.max(0, Math.sin(x * 3.1 + z * 11) - 0.86) * 7) - cai, Math.sign(z) * (Math.min(Math.abs(z), HZ) + (ez / n) * sai)]; }, 150, 96);
export const Toalha: React.FC = () => <mesh geometry={toalhaG()} material={mat("algodao", "#ffffff", { map: toalhaT(), uv: [TX, TZ], lado: THREE.DoubleSide, gasto: 0, cf: 0.5 })} castShadow receiveShadow />;
export const Mesa: React.FC<React.ComponentProps<typeof V.Mesa>> = (p) => (arte2() ? <><MesaNua />{p.toalha ? <Toalha /> : null}</> : <V.Mesa {...p} />);
const QUEM: Quem[] = ["lia", "eu", "vo"];
export const Cozinha: React.FC<V.CozP> = (p) => { if (!arte2()) return <V.Cozinha {...p} />; const { t, hora, mesa = "madeira", cadeiras = [], lustre = {}, children } = p, dia = hora === "manha" ? 1 : 0, bal = lustre ? (lustre as any).bal ?? 0 : 0;
  return <><CozinhaPecas t={t} dia={dia} bal={bal} luz={dia ? 0 : 1} semLustre={false} hora={dia ? 7 : 19} min={dia ? 25 : 40} />{mesa === false ? null : <Mesa toalha={mesa === "toalha"} />}{cadeiras.map((c: any, i: number) => <CadeiraEm key={i} q={QUEM[i % 3]} p={[c[0], 0, c[1]]} ry={c[2] ?? 0} />)}{children}</>; };
export const LuzCozinha: React.FC<React.ComponentProps<typeof V.LuzCozinha>> = (p) => (arte2() ? <LuzPecas alvo={p.alvo} r={Math.max(0.9, p.r ?? 1.9)} k={p.k ?? 1} dia={p.hora === "manha" ? 1 : 0} dir={p.dir} /> : <V.LuzCozinha {...p} />);

