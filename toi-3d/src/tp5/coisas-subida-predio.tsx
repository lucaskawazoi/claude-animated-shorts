// TP5 · peças de `subida-predio.tsx` (arte 2): o batente mole da casa dos espelhos, o caderno com a conta da queda, o lápis que quebra, o relógio no bolso, a luz de dia da janela e a faixa do prefeito.
import React from "react";
import * as THREE from "three";
import type { G } from "../paint";
import { GEO, desenho } from "../v4/malha";
import { Def, Pose, World, solve, viva } from "../v4/cena-util";
import { PI, V3, cl, mix } from "../v4/num";
import { Caixa, P, Torno, superficie } from "../pecas/formas";
import { Caderno } from "../pecas/papel/caderno";
import { Faixa } from "./coisas-c";
import { Seg, TM } from "./prim5";

// ---------------- o batente que entorta como borracha ----------------
/** encaixa na fachada de verdade (`CasaFora`: zero na soleira, +z = praça): o batente dela é x = ±0,9 e a verga y = 2,62; este é a guarnição da frente, que descola e vem para o vão */
export const JX = 0.9, JW = 0.17, BY0 = 0.14, HJ = 2.5;
/** quanto o batente da direita entra no vão, em metros, na altura `v` (0 = soleira, 1 = verga): a barriga fica na altura das costas dele */
export const barriga = (D: number, v: number) => -D * Math.sin(PI * Math.pow(cl(v), 0.62));
const q2 = (x: number) => Math.round(x * 100) / 100, quina = (x: number) => Math.sign(x) * Math.abs(x) ** 0.34;
/** o poste, com quina macia; `D` em passos de 1 cm, para a malha ser guardada */
const poste = (lado: number, D: number) => superficie(`sp-poste${lado}|${D}`, (u, v) => { const a = -u * 2 * PI; return [lado * (JX + barriga(D, v)) + (JW / 2) * quina(Math.cos(a)), BY0 + 0.16 + (HJ - 0.16) * v, 0.1 + 0.115 * quina(Math.sin(a))]; }, 32, 34);
const friso = (lado: number, D: number) => superficie(`sp-friso${lado}|${D}`, (u, v) => { const a = -u * 2 * PI; return [lado * (JX + barriga(D, v)) + 0.026 * quina(Math.cos(a)), BY0 + 0.16 + (HJ - 0.16) * v, 0.216 + 0.012 * quina(Math.sin(a))]; }, 12, 34);
const LV = JX + 0.14, YV = BY0 + HJ + 0.02;
const sagV = (S: number, x: number) => -S * Math.pow(Math.max(0, Math.cos((x / LV) * (PI / 2))), 1.6);
const verga = (S: number) => superficie(`sp-verga${S}`, (u, v) => { const a = u * 2 * PI, x = mix(-LV, LV, v); return [x, YV + sagV(S, x) + 0.09 * quina(Math.cos(a)), 0.11 + 0.13 * quina(Math.sin(a))]; }, 32, 40);
/** a lona que tapa o vão entre a parede e o batente que saiu do lugar: estica com ele */
const lonaL = (lado: number, D: number) => superficie(`sp-lona${lado}|${D}`, (u, v) => { const x0 = JX + 0.05, x1 = JX + barriga(D, v); return [lado * mix(x0, x1, u), BY0 + (HJ + 0.02) * v, 0.055 + (0.004 + 0.05 * D) * Math.sin(v * 26 + u * 5) * Math.sin(PI * u)]; }, 14, 46);
const lonaT = (S: number) => superficie(`sp-lonat${S}`, (u, v) => { const x = mix(-LV, LV, v); return [x, mix(YV + 0.08, YV + sagV(S, x), u), 0.13 + (0.004 + 0.05 * S) * Math.sin(v * 40) * Math.sin(PI * u)]; }, 10, 60);
/** o batente mole, na frente do de verdade. `D` = barriga do da direita, `E` = do da esquerda, `S` = quanto a verga desce */
export const BatenteMole: React.FC<{ t: number; D: number; E?: number; S: number }> = ({ t, D, E = 0.03, S }) => { const d = q2(D), e = q2(E), s = q2(S), tinta = { lasca: 0.5, gasto: 1, sob: "#b98a5a" } as const, pano = { lado: THREE.DoubleSide };
  return <group>{([[1, d], [-1, e]] as [number, number][]).map(([k, b]) => <React.Fragment key={k}><P geo={lonaL(k, b)} m="algodao" c="#7a3f78" o={pano} /><P geo={poste(k, b)} m="madeiraPintada" c="#e9a63a" o={{ ...tinta, eixo: 1, sem: k + 3 }} traco={0.5} /><P geo={friso(k, b)} m="madeiraPintada" c="#fff0cf" o={{ ...tinta, eixo: 1, sem: k + 5 }} /><Caixa s={[0.23, 0.2, 0.28]} p={[k * JX, BY0 + 0.1, 0.1]} rd={0.025} m="madeiraPintada" c="#8e3b4d" o={tinta} /></React.Fragment>)}
    <P geo={lonaT(s)} m="algodao" c="#7a3f78" o={pano} /><P geo={verga(s)} m="madeiraPintada" c="#e9a63a" o={{ ...tinta, eixo: 0, sem: 9 }} traco={0.5} />{[-1, 1].map((k) => <Caixa key={k} s={[0.25, 0.27, 0.3]} p={[k * (LV - 0.03), YV, 0.11]} rd={0.03} m="madeiraPintada" c="#8e3b4d" o={tinta} />)}
    {Array.from({ length: 7 }, (_, i) => { const x = -0.75 + i * 0.25, solta = i === 5 && S > 0.15, y = YV + sagV(s, x), on = !(i % 3 === 1 && Math.sin(t * 31 + i * 5) > 0.3), a = solta ? 0.55 * Math.sin(t * 7.3) : 0, L: V3 = solta ? [x + 0.3 * Math.sin(a), y - 0.3 * Math.cos(a), 0.28] : [x, y, 0.25]; return <React.Fragment key={i}>{solta ? <Seg a={[x, y, 0.24]} b={L} r={0.006} c="#4a3a5a" /> : null}<P geo={GEO.sphL} p={L} s={0.082} m="vidro" c={on ? "#fff3c4" : "#c9b9a0"} o={on ? ({ em: "#ffb84a", ei: 1.3 } as any) : undefined} sh={false} /></React.Fragment>; })}</group>; };

// ---------------- o caderno com a conta da queda ----------------
/** n risquinhos em volta de (x, y); o quinto corta os quatro */
const risca = (g: G, n: number, x: number, y: number, h: number) => { const w = h * 0.42, N = Math.min(n, 4) + Math.max(0, n - 5) + (n > 5 ? 1 : 0), x0 = x - ((N - 1) * w) / 2; g.lineWidth = 0.0019; g.beginPath(); for (let i = 0, k = 0; i < n; i++) { if (i === 4) { g.moveTo(x0 - w * 0.6, y + h * 0.35); g.lineTo(x0 + 3.6 * w, y - h * 0.35); k++; continue; } const a = x0 + k++ * w + 0.0006 * Math.sin(i * 3); g.moveTo(a, y - h / 2); g.lineTo(a + 0.0008, y + h / 2); } g.stroke(); };
/** à esquerda, o espelho tombando em cinco tempos (3, 2, 1, 0); à direita, a conta e a casa do resultado, vazia: o lápis dá voltas nela. `u` 0..1 */
const paginaQueda = (u: number) => desenho(`sp-queda${u.toFixed(1)}`, 0.316, 0.2265, 2600, (g: G) => { g.fillStyle = "#fdf8ea"; g.fillRect(-0.16, -0.12, 0.32, 0.24); g.strokeStyle = "rgba(90,140,200,.35)"; g.lineWidth = 0.0006; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(-0.16, -0.1 + i * 0.012); g.lineTo(0.16, -0.1 + i * 0.012); g.stroke(); }
  g.lineCap = g.lineJoin = "round"; const H: [number, number] = [-0.132, 0.062], K = "#3b3752"; g.strokeStyle = K; g.fillStyle = K; g.lineWidth = 0.0018; g.beginPath(); g.moveTo(-0.15, H[1]); g.lineTo(-0.012, H[1]); g.stroke();
  [0, 0.36, 0.75, 1.15, 1.5].forEach((a, i) => { g.save(); g.translate(H[0], H[1]); g.rotate(a); g.globalAlpha = 0.45 + 0.13 * i; g.lineWidth = 0.0016; g.beginPath(); (g as any).ellipse(0, -0.052, 0.013, 0.044, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-0.004, -0.07); g.lineTo(0.004, -0.05); g.stroke(); g.restore(); });
  g.globalAlpha = 1; g.setLineDash([0.004, 0.004]); g.lineWidth = 0.0012; g.beginPath(); g.arc(H[0], H[1], 0.106, -PI / 2, -0.1); g.stroke(); g.setLineDash([]); [3, 2, 1].forEach((n, i) => { const a = -PI / 2 + 0.2 + 0.42 * i; risca(g, n, H[0] + 0.12 * Math.cos(a), H[1] + 0.12 * Math.sin(a), 0.011); }); // conta em risquinhos, como no resto do caderno: número na imagem é proibido
  // um bonequinho de palito, bem embaixo do último
  g.lineWidth = 0.0016; g.beginPath(); g.arc(-0.03, 0.034, 0.006, 0, 7); g.moveTo(-0.03, 0.04); g.lineTo(-0.03, 0.053); g.lineTo(-0.035, 0.061); g.moveTo(-0.03, 0.053); g.lineTo(-0.025, 0.061); g.moveTo(-0.039, 0.036); g.lineTo(-0.03, 0.045); g.lineTo(-0.021, 0.036); g.stroke();
  [4, 2, 7, 5].forEach((n, i) => risca(g, n, 0.09, -0.082 + i * 0.024, 0.015)); g.lineWidth = 0.0022; g.beginPath(); g.moveTo(0.046, 0.007); g.lineTo(0.132, 0.007); g.stroke(); g.lineWidth = 0.002; g.strokeRect(0.056, 0.022, 0.066, 0.036);
  g.lineWidth = 0.0016; g.beginPath(); for (let i = 0; i <= 90 * u; i++) { const a = -2.2 + i * 0.21, r = 1 + 0.05 * Math.sin(i * 0.7) + 0.002 * i; g.lineTo(CASA[0] + 0.046 * r * Math.cos(a), CASA[1] + 0.029 * r * Math.sin(a)); } g.stroke(); });
/** o meio da casa vazia, na folha (x para a direita, y para baixo) */
export const CASA: [number, number] = [0.089, 0.04];
export type Lug = { p: V3; r?: V3; s?: number };
export const CadernoQueda: React.FC<Lug & { u?: number; aberto?: boolean }> = ({ p, r = [0, 0, 0], s = 1.15, u = 0.5, aberto = true }) => <group position={p} rotation={r} scale={s}><Caderno aberto={aberto} c="#5d6474" sem={2} map={aberto ? paginaQueda(Math.round(cl(u) * 10) / 10) : undefined} /></group>;
/** um ponto da folha no mundo, com o caderno em `p`, `s`, virado para quem está em −z e inclinado `a` */
export const naFolha = (p: V3, a: number, s: number, [x, y]: [number, number], sobe = 0.02): V3 => { const X = -x * s, Y = sobe * s, Z = -y * s, c = Math.cos(a), d = Math.sin(a); return [p[0] + X, p[1] + Y * c - Z * d, p[2] + Y * d + Z * c]; };

/** lápis: a origem é a ponta e o corpo sobe em +y. `quebra`: a ponta já foi */
export const Lapis5: React.FC<Lug & { quebra?: boolean }> = ({ p, r = [0, 0, 0], s = 1, quebra }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#eab021" p={[0, 0.082, 0]} s={[0.0125, 0.115, 0.0125]} traco={0.3} />{quebra ? <Torno pts={[[0.0062, 0.026], [0.004, 0.013], [0.0025, 0.017], [0, 0.012]]} m="madeiraCrua" c="#e8c48e" /> : <><Torno pts={[[0.0062, 0.026], [0.0018, 0.006], [0, 0.006]]} m="madeiraCrua" c="#e8c48e" /><Torno pts={[[0.0019, 0.0065], [0.0007, 0.0012], [0, 0]]} m="plastico" c="#2b2740" /></>}<TM geo={GEO.cyl} c="#cfd3dd" m="aluminio" p={[0, 0.144, 0]} s={[0.0135, 0.012, 0.0135]} /><TM geo={GEO.sph} c="#e88a92" p={[0, 0.153, 0]} s={[0.013, 0.014, 0.013]} /></group>;
/** a pontinha do lápis, solta no ar */
export const Pontinha: React.FC<Lug> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0.0045, 0.018], [0.0018, 0.006], [0, 0.006]]} m="madeiraCrua" c="#e8c48e" /><Torno pts={[[0.0019, 0.0065], [0.0007, 0.0012], [0, 0]]} m="plastico" c="#2b2740" /></group>;

// ---------------- de dia ----------------
/** a luz da janela em cheio, agora de manhã: a de `LuzJanelao` era de noite */
export const LuzJanelaDia: React.FC = () => <><hemisphereLight args={["#fff4e0", "#e8b98a", 1.15]} /><directionalLight position={[2.2, 4.2, 5]} intensity={2.0} color="#fff0d0" /><pointLight position={[0, 1.9, -0.5]} color="#ffdca0" intensity={1.4} distance={5} decay={1.2} /></>;
/** a faixa de prefeito (a de pano, com roseta, de `coisas-c`), presa no peito do terno */
export const FaixaNoPeito: React.FC<{ d: Def; at: (t: number) => { p: Pose; w: World }; t: number; seed: number; vida?: number }> = ({ d, at, t, seed, vida = 1 }) => { const s = at(t), j = solve(d, viva(s.p, t, seed, vida), s.w), m = j.pel.clone().lerp(j.neck, 0.52); return <group matrixAutoUpdate={false} matrix={j.root.clone().multiply(new THREE.Matrix4().compose(m, j.qc, new THREE.Vector3(1, 1, 1)))}><Faixa d={d} /></group>; };
