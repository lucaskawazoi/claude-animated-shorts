// 14 · A folha (637,69 a 655,20). ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, mix } from "../v4/num";
import { desenho } from "../v4/malha";
import { fala } from "../v4/util-l2";
import { P, superficie } from "../pecas/formas";
import * as THREE from "three";
import { Quase } from "../pecas/cachorro/quase";
import { CAO, ELE, SQ } from "./cena13";
import { AVESSO, NOCHAO, cena, noBranco } from "./util";

/** o trabalho de escola: duas linhas de rabisco e um cachorro de quatro riscos. Sem letra */
export const trabalhoT = () => desenho("trabalho-tp12", 0.7, 0.95, 1100, (g) => { g.fillStyle = "#fffdf6"; g.fillRect(-0.35, -0.475, 0.7, 0.95); g.strokeStyle = "rgba(96,150,225,0.6)"; g.lineWidth = 0.004; for (let y = -0.38; y < 0.46; y += 0.052) { g.beginPath(); g.moveTo(-0.35, y); g.lineTo(0.35, y); g.stroke(); } g.strokeStyle = "rgba(232,96,120,0.7)"; g.beginPath(); g.moveTo(-0.25, -0.475); g.lineTo(-0.25, 0.475); g.stroke();
  g.strokeStyle = "#39406e"; g.lineWidth = 0.009; g.lineCap = "round"; for (const [y, b] of [[-0.285, 0.27], [-0.233, 0.1]]) { g.beginPath(); for (let x = -0.22; x < b; x += 0.006) { const v = Math.abs(((x * 9.3) % 1 + 1) % 1); if (v > 0.86) { g.stroke(); g.beginPath(); continue; } g.lineTo(x, y - 0.012 + 0.014 * Math.sin(x * 210) * (0.5 + 0.5 * Math.sin(x * 37))); } g.stroke(); }
  g.lineWidth = 0.013; g.strokeStyle = "#e0a11a"; g.beginPath(); g.ellipse(0, 0.12, 0.13, 0.07, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0.16, 0.03, 0.06, 0, 7); g.stroke(); for (const x of [-0.09, -0.04, 0.05, 0.1]) { g.beginPath(); g.moveTo(x, 0.18); g.lineTo(x, 0.27); g.stroke(); } g.beginPath(); g.moveTo(-0.13, 0.1); g.quadraticCurveTo(-0.2, 0.05, -0.17, 0); g.stroke(); });
/** `am` 0 lisa .. 1 bola de papel. Frente em +z, centro na origem */
export const Folha: React.FC<{ p?: V3; r?: V3; s?: number; am?: number }> = ({ p, r, s = 0.42, am = 0 }) => { const k = Math.round(am * 24) / 24, g = superficie(`folha12-${k}`, (u, w) => { const x = (u - 0.5) * 0.7, y = (0.5 - w) * 0.95, d = 0.05 * (Math.abs(Math.sin(u * 11 + w * 7)) + Math.abs(Math.sin(w * 13 - u * 9 + 2)) + 0.6 * Math.abs(Math.sin(u * 23 + w * 17)) - 1.3), R = mix(1, 0.3, k), a = x * 4.6 * k, b = y * 3.8 * k; return k < 0.02 ? [x, y, 0.004 * Math.sin(u * 5)] : [mix(x, Math.sin(a) * 0.2 * (1 + d * 3), k) * mix(1, R / 0.3, 0.4 * k), mix(y, Math.sin(b) * 0.2 * (1 + d * 2), k), mix(d * Math.min(1, k * 4), (Math.cos(a) * Math.cos(b) - 0.5) * 0.24 * (1 + d * 3), k)]; }, 40, 52, 0.002); return <group position={p} rotation={r} scale={s}><P geo={g} m="papel" c="#ffffff" o={{ m: 0.4, map: trabalhoT(), lado: THREE.DoubleSide, em: "#fff6e0", ei: 0.08 }} /></group>; };
const base = (cam: Cam, foco: V3) => ({ foco, faixa: 1.2, boke: 1.6, r: 2.6, alvo: [0.5, 0.4, 0] as V3, chao: { margem: -2.6 } });
const Cao: React.FC<{ t: number; g?: any }> = ({ t, g }) => <Quase p={CAO} ry={PI / 2} s={SQ} t={t} pose="quatro" rabo={1.4} f={{ sorri: 0.9 }} {...g} />;
const p14a = (c: Ctx): Saida => { const { t, tt } = c, cai = ease("io", cl((tt - 1.5) / 0.5)), cam: Cam = { p: [1.0, 0.86, 1.35], l: [0.5, 0.66, 0], fov: 34 }, f: V3 = [mix(0.62, 1.0, cai), mix(0.62, 0.5, cai), 0.02]; return noBranco(cam, <><Cao t={t} g={{ f: { sorri: 0.9, abre: 0.4 * cai }, rabo: 1.6 }} /><Folha p={f} r={[0, 0.6, 0.3]} s={0.36} am={1} /><Vivo d={AVESSO} at={(u) => ({ p: seq(u, [[0, [F.espanto, NOCHAO, { m0: [0, -0.5, 0.6], m1: [0, -0.5, 0.6], h0: "aberta", h1: "aberta" }]], [2.6, [F.vesgo, { nr: 0.1 }], 0.2]]), w: { pos: ELE, ry: -PI / 2 } })} t={tt} t0={0} cam={cam.p} q={768} seed={1} /></>, base(cam, [0.6, 0.66, 0])); };
const naMao = (am: (tt: number) => number, cam0: Cam, caras: any[], diz?: [number, number]) => (c: Ctx): Saida => { const { t, tt } = c, cam = cam0; return noBranco(cam, <><Cao t={t} g={{ cab: [0.25, 0, 0.1 * Math.sin(t * 2)] }} /><Folha p={[0.93, 0.36, 0]} r={[-0.75, PI / 2, 0]} s={0.4} am={am(tt)} /><Vivo d={AVESSO} {...fala((u) => ({ p: seq(u, [[caras[0][0], [...caras[0][1], NOCHAO]], ...caras.slice(1)] as any), w: { pos: ELE, ry: -PI / 2, w0: [[0.98, 0.33, 0.13], 1], w1: [[0.98, 0.33, -0.13], 1] } }), c, diz)} cam={cam.p} q={1024} seed={1} /></>, base(cam, [1.0, 0.45, 0])); };
const p14b = naMao((tt) => mix(0.9, 0.1, ease("io", cl((tt - 1.9) / 1.7))), { p: [0.85, 0.95, 1.5], l: [0.88, 0.52, 0], fov: 34 }, [[0, [F.desconfia, { np: 0.35, gy: -0.8 }]], [2.4, [F.neutro, { np: 0.4, gy: -0.9 }], 0.3]]);
/** dos olhos do menino: o papel na mão e, por cima dele, a cara do cachorro, orgulhoso */
const p14c = (c: Ctx): Saida => { const { t, tt } = c, cam: Cam = { p: [1.62 - 0.02 * tt, 1.02, 0.03], l: [0.45, 0.62, 0], fov: 40 }; return noBranco(cam, <><Cao t={t} g={{ cab: [0.05, 0, 0.1 * Math.sin(t * 2)], f: { sorri: 0.9, palp: 0.25 } }} /><group position={[1.02, 0.5 + 0.008 * Math.sin(t * 1.7), 0.02]} rotation={[0, 0, 0.75]}><Folha r={[PI, PI / 2, 0.04]} s={0.46} am={0.08} /></group></>, { ...base(cam, [1.0, 0.45, 0]), faixa: 1.6 }); };
const p14d = naMao(() => 0.1, { p: [0.55, 0.8, 2.5], l: [0.55, 0.6, 0], fov: 34 }, [[0, [F.triste, { np: 0.3, tears: 0.5 }]], [2.2, [F.fofo, { np: 0.1, tears: 0.5, nr: 0.12 }], 0.4]]);
export const CENA14 = cena([["14a", 637.69, p14a], ["14b", 643.26, p14b], ["14c", 647.36, p14c], ["14d", 650.83, p14d]]);
