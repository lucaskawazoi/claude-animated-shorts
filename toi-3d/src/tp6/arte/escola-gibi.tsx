// TP6 · cena 8: o gibi que o Caio lê de cabeça para baixo. Sem letra: um gato de capa voando, e risco no lugar do título.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, V3 } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { NaMao } from "../../pecas/arte";
import { P, superficie } from "../../pecas/formas";

type C2 = CanvasRenderingContext2D;
const GW = 0.42, GH = 0.31;
/** a capa aberta: frente (o gato) na metade de +x, verso (estrelas) na de −x. y do desenho para baixo */
const capaG = () => desenho("t8-gibi", GW, GH, 2400, (g0: G) => { const g = g0 as unknown as C2, E = (x: number, y: number, a: number, b: number, r = 0) => { g.beginPath(); ell(g0, x, y, a, b, r); g.fill(); }, H = GH / 2, W = GW / 2;
  g.fillStyle = "#ff5a4d"; g.fillRect(-W, -H, W, GH); g.fillStyle = "#ffd23f"; for (let i = 0; i < 6; i++) { const x = -W + 0.035 + 0.07 * (i % 3), y = -H + 0.07 + 0.15 * Math.floor(i / 3); g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + (k * PI) / 5, r = k % 2 ? 0.01 : 0.024; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.fill(); }
  const q = g.createLinearGradient(0, -H, 0, H); q.addColorStop(0, "#2f7df0"); q.addColorStop(1, "#8fe0ff"); g.fillStyle = q; g.fillRect(0, -H, W, GH); g.fillStyle = "rgba(255,255,255,0.25)"; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; g.beginPath(); g.moveTo(0.105, 0.03); g.lineTo(0.105 + 0.3 * Math.cos(a), 0.03 + 0.3 * Math.sin(a)); g.lineTo(0.105 + 0.3 * Math.cos(a + 0.24), 0.03 + 0.3 * Math.sin(a + 0.24)); g.fill(); } g.fillStyle = "#2f7df0"; g.fillRect(0, -H, W, 0.052);
  // o título em riscos
  g.fillStyle = "#ffd23f"; for (const [x, w] of [[0.018, 0.05], [0.078, 0.034], [0.122, 0.064]]) { g.beginPath(); (g as any).roundRect?.(x, -H + 0.013, w, 0.026, 0.008); g.fill(); }
  // o gato de capa
  g.fillStyle = "#e2352f"; g.beginPath(); g.moveTo(0.1, 0.0); g.quadraticCurveTo(0.02, 0.03, 0.022, 0.12); g.quadraticCurveTo(0.07, 0.1, 0.13, 0.1); g.lineTo(0.13, 0.02); g.fill(); g.fillStyle = "#ff9a34"; E(0.115, 0.055, 0.03, 0.042, 0.5); g.lineWidth = 0.02; g.strokeStyle = "#ff9a34"; g.lineCap = "round"; g.beginPath(); g.moveTo(0.13, 0.04); g.lineTo(0.18, -0.03); g.stroke(); g.beginPath(); g.moveTo(0.1, 0.09); g.lineTo(0.07, 0.13); g.stroke(); E(0.115, -0.02, 0.042, 0.036); g.beginPath(); g.moveTo(0.078, -0.03); g.lineTo(0.08, -0.075); g.lineTo(0.11, -0.05); g.fill(); g.beginPath(); g.moveTo(0.152, -0.03); g.lineTo(0.15, -0.075); g.lineTo(0.12, -0.05); g.fill(); g.fillStyle = "#ffffff"; E(0.1, -0.022, 0.012, 0.014); E(0.13, -0.022, 0.012, 0.014); g.fillStyle = "#1b1430"; E(0.103, -0.022, 0.006, 0.008); E(0.133, -0.022, 0.006, 0.008); E(0.116, -0.004, 0.005, 0.003); g.strokeStyle = "#1b1430"; g.lineWidth = 0.003; g.beginPath(); g.arc(0.116, -0.002, 0.012, 0.3, PI - 0.3); g.stroke();
  g.fillStyle = "rgba(20,10,40,0.25)"; g.fillRect(-0.002, -H, 0.004, GH); });
const folha = (i: number) => superficie(`t8-gibi${i}`, (u, v) => { const x = (u - 0.5) * (GW - 0.006 * i), y = (v - 0.5) * (GH - 0.005 * i); return [x, y, -0.05 * Math.abs(x / GW) ** 1.2 * 2 - 0.0025 * i]; }, 28, 10);
/** aberto, a capa para +z; origem na lombada. Um giro de PI em z e ele fica de cabeça para baixo */
export const GibiN: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<NaMao><group position={p} rotation={r} scale={s}><P geo={folha(0)} m="papel" c="#ffffff" o={{ map: capaG(), lado: THREE.DoubleSide }} />{[1, 2, 3].map((i) => <P key={i} geo={folha(i)} m="papel" c="#fff6e2" o={{ lado: THREE.DoubleSide }} />)}</group></NaMao>);
