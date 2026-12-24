// A COMPANHIA DO AR (TP9): a moeda da cidade e o medidor que todo mundo leva no peito. Metros de verdade; nada de letra nem número.
import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { desenho } from "../../v4/malha";
import { PI, V3 } from "../../v4/num";
import { Caixa, Cano, Chapa, Copias, P, Parafuso, Torno, geo, superficie } from "../formas";
import { OpM } from "../materia";
import { DONO, Dono, cl, dA, mix, rnd, tornoAlto } from "./base";

// ---------------- moeda ----------------
/** o cunho: um topete de três mechas saindo do arco da ponte, raios e contas em volta. `f` pinta cada traço (cor, largura) */
const cunho = (g: G, c: string, L: number) => { g.strokeStyle = c; g.fillStyle = c; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = L;
  for (let i = 0; i < 44; i++) { const a = (i / 44) * PI * 2; g.beginPath(); g.arc(Math.cos(a) * 0.405, Math.sin(a) * 0.405, 0.0095, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const a = PI * (0.03 + (0.94 * i) / 25), r0 = 0.3 + 0.012 * (i % 2); g.lineWidth = L * 0.4; g.beginPath(); g.moveTo(Math.cos(a) * r0, -0.06 + Math.sin(a) * r0); g.lineTo(Math.cos(a) * 0.375, -0.02 + Math.sin(a) * 0.375); g.stroke(); }
  // a ponte de arcos embaixo
  g.lineWidth = L * 0.9; g.beginPath(); g.moveTo(-0.33, -0.12); g.quadraticCurveTo(0, -0.02, 0.33, -0.12); g.stroke(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 0.115, -0.255, 0.047, 0, PI); g.stroke(); } g.beginPath(); g.moveTo(-0.29, -0.262); g.lineTo(0.29, -0.262); g.stroke();
  // as três mechas do topete
  for (const [x, h, k] of [[-0.085, 0.21, -0.7], [0.075, 0.2, 1], [-0.005, 0.29, 0.85]] as V3[]) { g.beginPath(); g.moveTo(x - 0.055, -0.06); g.bezierCurveTo(x - 0.075, h * 0.4, x - 0.03 * k, h * 0.8, x + 0.1 * k, h); g.bezierCurveTo(x + 0.055 * k, h * 0.76, x + 0.075, h * 0.35, x + 0.055, -0.06); g.closePath(); g.fill(); } };
const moedaT = (c: string, s: number) => desenho(`pc-moeda-${c}-${s}`, 1, 1, 640, (g) => { const K = new THREE.Color(c), t = (k: number, b = "#241005") => K.clone().lerp(new THREE.Color(b), k).getStyle(); g.scale(1, -1); g.fillStyle = c; g.fillRect(-0.5, -0.5, 1, 1);
  g.fillStyle = t(0.34); g.beginPath(); g.arc(0, 0, 0.435, 0, 7); g.fill(); // o campo escurece, o que é alto brilha
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${i % 3 ? "60,30,10" : "255,236,180"},${0.05 + 0.07 * rnd(i + s)})`; g.beginPath(); g.ellipse((rnd(i + s) - 0.5) * 0.9, (rnd(i + 70 + s) - 0.5) * 0.9, 0.09 * rnd(i + 5), 0.05 * rnd(i + 9), i, 0, 7); g.fill(); }
  g.save(); g.translate(0.006, -0.008); cunho(g, t(0.62), 0.017); g.restore(); cunho(g, t(0.36, "#fff6d6"), 0.0145);
  for (let i = 0; i < 26; i++) { const x = (rnd(i + s * 3) - 0.5) * 0.8, y = (rnd(i + 40 + s * 3) - 0.5) * 0.8, a = rnd(i + 80) * 6, q = 0.03 + 0.14 * rnd(i + 7) ** 2; g.strokeStyle = "rgba(255,246,214,.4)"; g.lineWidth = 0.0022; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); g.stroke(); } }, 640);
const moedaB = () => desenho("pc-moeda-b", 1, 1, 640, (g) => { g.scale(1, -1); g.fillStyle = "#777"; g.fillRect(-0.5, -0.5, 1, 1); cunho(g, "#fff", 0.0145); }, 640);
const RM = 0.0135, EM = 0.0021;
const PM: [number, number][] = [[0.0001, 0.0003], [0.0117, 0.0003], [0.0121, 0], [0.0131, 0], [RM, 0.0003], [RM, EM - 0.0003], [0.0131, EM], [0.0121, EM], [0.0117, EM - 0.0003], [0.0001, EM - 0.0003]];
/** geometria da moeda, deitada, centro em y = EM/2. `perto` tem a serrilha da borda */
export const moedaG = (perto = true) => tornoAlto(`moeda${perto}`, PM, RM, perto ? (r, y, a) => [r > 0.01315 ? r - 0.00018 * (0.5 + 0.5 * Math.sign(Math.sin(a * 60))) : r, y] : undefined, perto ? 0.0002 : 0, perto ? 240 : 22);
/** três ligas da mesma cidade: a nova, a velha e a que passou em muita mão */
export const LIGA = ["#e2b04a", "#c98a3c", "#cfc4ac"] as const;
const OM = (i: number, s = 0): OpM => ({ map: moedaT(LIGA[i], s), bump: moedaB(), m: 0.05, r: [0.2, 0.46], gasto: 0.8, varia: 0.12, sem: s * 0.23 });
/** MOEDA de 2,7 cm, deitada, fundo em y = 0. No filme ela é grande na mão: s ≈ 2. `em pe`: r={[PI / 2, 0, 0]} */
export const Moeda: React.FC<{ p?: V3; r?: V3; s?: number; liga?: 0 | 1 | 2; sem?: number }> = ({ p, r, s = 1, liga = 0, sem = 0 }) => <P geo={moedaG()} p={p} r={r} s={s} m="latao" c="#ffffff" o={OM(liga, sem)} />;
/** muitas moedas em posições dadas (chuva, enxurrada): [posição, giro, escala] */
export const Moedas: React.FC<{ ms: [V3, V3, number][] }> = ({ ms }) => <>{[0, 1, 2].map((k) => { const q = ms.filter((_, i) => (i * 7) % 5 % 3 === k); return q.length ? <Copias key={k} geo={moedaG(false)} ms={q} m="latao" c="#ffffff" o={OM(k as 0, 3)} /> : null; })}</>;
/** monte de moedas de raio R e altura H no meio: cada uma pousa nas que já estão lá e encosta a outra beira no que houver embaixo; a que ficaria no ar é descartada */
const giro = new THREE.Vector3(), e3 = new THREE.Euler(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), ax = new THREE.Vector3(), ay = new THREE.Vector3(0, 1, 0);
const monte = (n: number, R: number, H: number, s: number, sem: number): [V3, V3, number][] => { const D = 2 * RM * s, e = EM * s, ms: [V3, V3, number][] = [];
  /** o topo da pilha no ponto (x, z), com folga `d` */
  const topo = (x: number, z: number, d: number) => { let h = 0, dx = 0, dz = 0; for (const [m] of ms) { const l = Math.hypot(x - m[0], z - m[2]); if (l < d && m[1] + e > h) { h = m[1] + e; dx = x - m[0]; dz = z - m[2]; } } return [h, dx, dz]; };
  for (let i = 0; i < n; i++) { const a = rnd(i + sem * 31) * 6.283, q = R * rnd(i + 50 + sem) ** 0.7, x = q * Math.cos(a), z = q * Math.sin(a), [h, dx, dz] = topo(x, z, D * 0.8), l = Math.hypot(dx, dz) || 1, fora = topo(x + (dx / l) * D * 0.45, z + (dz / l) * D * 0.45, D * 0.4)[0], g = h > 0 ? Math.atan2(h - fora, D * 0.85) : 0;
    if (h > H * (1 - (q / R) ** 2) + e || g > 0.42) continue;
    ms.push([[x, h - Math.sin(g) * RM * s * 0.8, z], giro.set(e3.setFromQuaternion(q1.setFromAxisAngle(ax.set(dz / l, 0, -dx / l), g).multiply(q2.setFromAxisAngle(ay, rnd(i + 11) * 6))).x, e3.y, e3.z).toArray() as V3, s]); }
  return ms; };
export const MonteMoeda: React.FC<{ p?: V3; n?: number; R?: number; H?: number; s?: number; sem?: number }> = ({ p, n = 300, R = 0.06, H = 0.024, s = 1, sem = 1 }) => { const ms = React.useMemo(() => monte(n, R, H, s, sem), [n, R, H, s, sem]); return <group position={p}><Moedas ms={ms} /></group>; };

// ---------------- medidor ----------------
const A0 = PI * 1.12, AV = PI * 1.24;
/** ângulo do ponteiro: 0 = verde à esquerda, 1 = vermelho à direita */
export const angMed = (k: number) => A0 - k * AV;
/** os quatro preços do ar, em desenho (y para cima, ≈ 0,2 de largura): pé andando, pé correndo, nota, cara rindo */
export const icone = (g: G, q: "anda" | "corre" | "canta" | "ri") => { const C = "#4a2c38"; g.fillStyle = g.strokeStyle = C; g.lineWidth = 0.02; g.lineCap = g.lineJoin = "round"; const pe = (x: number, y: number, r: number, z = 1) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(z, z); g.beginPath(); g.ellipse(0, 0.026, 0.026, 0.034, 0, 0, 7); g.ellipse(0, -0.036, 0.019, 0.022, 0, 0, 7); g.fill(); g.restore(); };
  if (q === "anda") { pe(-0.03, -0.03, 0.1); pe(0.035, 0.04, -0.1); }
  if (q === "corre") { pe(0.035, 0.005, -1.1, 1.25); for (const y of [-0.03, 0.005, 0.04]) { g.beginPath(); g.moveTo(-0.1, y); g.lineTo(-0.035 - Math.abs(y) * 0.4, y); g.stroke(); } }
  if (q === "canta") { g.beginPath(); g.ellipse(-0.03, -0.045, 0.03, 0.022, 0.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.004, -0.04); g.lineTo(-0.004, 0.07); g.quadraticCurveTo(0.055, 0.05, 0.05, 0.005); g.stroke(); }
  if (q === "ri") { g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(0, 0, 0.092, 0, 7); g.fill(); g.lineWidth = 0.012; g.stroke(); g.fillStyle = C; g.beginPath(); g.arc(0, 0.002, 0.056, PI, 0, false); g.closePath(); g.fill(); g.fillStyle = "#e8505a"; g.beginPath(); g.ellipse(0, -0.036, 0.028, 0.013, 0, 0, 7); g.fill(); g.lineWidth = 0.012; for (const x of [-0.036, 0.036]) { g.beginPath(); g.arc(x, 0.026, 0.017, 0.15, PI - 0.15, false); g.stroke(); } } };
/** o mostrador: a tabela de preço que qualquer um lê — pé andando, pé correndo, nota, boca rindo, do barato ao caro */
const mostradorT = (s: number) => desenho(`pc-medidor-${s}`, 2, 2, 700, (g) => { g.scale(1, -1); g.fillStyle = "#fff4d8"; g.fillRect(-1, -1, 2, 2);
  const q = g.createRadialGradient(0, 0, 0.3, 0, 0, 1); q.addColorStop(0, "rgba(214,160,90,0)"); q.addColorStop(0.82, "rgba(190,130,70,.12)"); q.addColorStop(1, "rgba(120,70,40,.5)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2);
  const cor = ["#35b765", "#8cc83e", "#f6c531", "#f2862b", "#dd3528"]; cor.forEach((c, i) => { const a = angMed(i / 5) - 0.012, b = angMed((i + 1) / 5) + 0.012; g.beginPath(); g.arc(0, -0.06, 0.86, a, b, true); g.arc(0, -0.06, 0.67, b, a, false); g.closePath(); g.fillStyle = c; g.fill(); });
  g.strokeStyle = "#3a2430"; for (let i = 0; i <= 30; i++) { const a = angMed(i / 30), m = i % 6 === 0; g.lineWidth = m ? 0.018 : 0.008; g.beginPath(); g.moveTo(Math.cos(a) * 0.885, -0.06 + Math.sin(a) * 0.885); g.lineTo(Math.cos(a) * (m ? 0.81 : 0.845), -0.06 + Math.sin(a) * (m ? 0.81 : 0.845)); g.stroke(); }
  g.lineWidth = 0.007; g.beginPath(); g.arc(0, -0.06, 0.648, angMed(0), angMed(1), true); g.stroke();
  // desenhos: cada um em cima do seu preço
  (["anda", "corre", "canta", "ri"] as const).forEach((q, i) => { const a = angMed([0.1, 0.37, 0.63, 0.9][i]); g.save(); g.translate(Math.cos(a) * 0.475, -0.06 + Math.sin(a) * 0.475); g.scale(1.5, 1.5); icone(g, q); g.restore(); });
  // esmalte trincado no pino, e o rastro do ponteiro onde ele mais bate: no vermelho
  g.strokeStyle = "rgba(90,60,50,.4)"; g.lineWidth = 0.004; for (let j = 0; j < 7; j++) { let a = rnd(j + s) * 6.28, r = 0.1; g.beginPath(); g.moveTo(Math.cos(a) * r, -0.06 + Math.sin(a) * r); for (let k = 0; k < 5; k++) { a += (rnd(j * 5 + k + s) - 0.5) * 0.5; r += 0.04; g.lineTo(Math.cos(a) * r, -0.06 + Math.sin(a) * r); } g.stroke(); }
  for (let i = 0; i < 40; i++) { const a = angMed(0.78 + 0.24 * rnd(i + s)), r = 0.55 + 0.25 * rnd(i + 20); g.strokeStyle = "rgba(255,248,230,.35)"; g.lineWidth = 0.004; g.beginPath(); g.arc(0, -0.06, r, a, a + 0.1); g.stroke(); }
  for (const [a, r, z] of [[-1.9, 0.93, 0.05], [0.4 + s, 0.95, 0.036]] as V3[]) { g.fillStyle = "#6b4030"; g.beginPath(); for (let i = 0; i < 16; i++) { const t = (i / 16) * 6.283, d = z * (0.6 + 0.5 * rnd(i + a * 7)); g.lineTo(Math.cos(a) * r + Math.cos(t) * d, Math.sin(a) * r + Math.sin(t) * d); } g.fill(); } }, 1400);
/** o reflexo da janela no vidro abaulado, e um risco */
const reflexoT = () => desenho("pc-reflexo", 2, 2, 256, (g) => { g.scale(1, -1); const q = g.createLinearGradient(-0.7, 0.8, 0.1, 0); q.addColorStop(0, "rgba(255,255,255,.62)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 0.9, 1.25, 3.0, false); g.arc(0.18, -0.18, 0.83, 2.85, 1.4, true); g.closePath(); g.fill(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(0.2, -0.62); g.lineTo(0.52, -0.38); g.stroke(); g.lineWidth = 0.03; g.strokeStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.arc(0, 0, 0.92, -0.9, -0.2, false); g.stroke(); });
const LAT = "#e8b450", OL: OpM = { m: 0.16, r: [0.2, 0.52], gasto: 0.9, mancha: 1, varia: 0.14, sob: "#ffe9a8" };
const espinha = (y0: number, y1: number, z0: number, z1: number): [number, number][] => [[z0, y0], [z1, y0], [z1, mix(y0, y1, 0.42)], [mix(z0, z1, 0.5), y1], [z0, y1]];
/** disco (ou calota de altura h) com o desenho projetado de frente */
const plano = (k: string, R: number, h = 0) => geo(`pl${k}`, () => { const g = superficie(`pl0${k}`, (u, v) => { const b = -u * PI * 2; return [R * v * Math.cos(b), R * v * Math.sin(b), h * (1 - v * v)]; }, 72, 14), p = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < p.count; i++) U.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getY(i) / (2 * R) + 0.5); return g; });
/** chave de borboleta, haste para −z */
const Chave: React.FC<{ p?: V3; r?: V3; c?: string }> = ({ p, r, c = "#c9ced6" }) => <group position={p} rotation={r}><Cano pts={[[0, 0, -0.012], [0, 0, 0.014]]} d={0.0052} m="inox" c={c} /><Chapa pts={[[-0.016, 0.003], [-0.02, 0.012], [-0.012, 0.016], [-0.004, 0.006], [0.004, 0.006], [0.012, 0.016], [0.02, 0.012], [0.016, 0.003], [0.02, -0.007], [0.012, -0.012], [0, -0.005], [-0.012, -0.012], [-0.02, -0.007]]} e={0.003} ch={0.0008} rd={0.005} p={[0, 0, 0.018]} m="inox" c={c} o={{ gasto: 0.8 }} /></group>;
/** adesivo de estrela meio descolado: o da Lia */
const Adesivo: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 0.017 }) => <P geo={superficie("adesivo", (u, v) => { const a = u * PI * 2, k = 0.62 + 0.38 * Math.abs(Math.cos(a * 2.5)) ** 1.6, x = Math.cos(a) * k * v, y = Math.sin(a) * k * v; return [x, y, 0.02 + 0.5 * cl(x * 0.7 + y * 0.7 - 0.45) ** 1.4]; }, 80, 10)} p={p} r={r} s={s} m="papel" c="#ff6f9f" o={{ lado: THREE.DoubleSide, r: [0.25, 0.5], vz: [0.5, 0.2], m: 0.05 }} />;
/** teia de canto: a do cobrador, que ninguém faz rir */
const teiaG = () => geo("teiamed", () => { const pts: number[] = [], raio = (i: number) => (i / 6) * PI * 0.5; for (let i = 0; i <= 6; i++) pts.push(0, 0, 0, Math.cos(raio(i)), Math.sin(raio(i)), 0.1 * Math.sin(i)); for (let j = 1; j < 6; j++) for (let i = 0; i < 6; i++) { const r = j / 6 + 0.02 * rnd(i + j * 7), n = 5; for (let k = 0; k < n; k++) { const f = (t: number) => { const a = raio(i + t), q = r * (1 - 0.1 * Math.sin(t * PI)); return [Math.cos(a) * q, Math.sin(a) * q, 0.05 * Math.sin(i + t)]; }; pts.push(...f(k / n), ...f((k + 1) / n)); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); return g; });
const teiaM = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 });
/** MEDIDOR DE AR, 20 cm de latão. Fundo em z = 0 (encosta no peito), centro na origem. `s` = raio (0,1 = tamanho de verdade; o mesmo do velho).
 *  `k` = ponteiro 0..1 · `fenda` 0..1 acende quando cobra · `moeda` 0..1 a moeda descendo na fenda · `chave` = giro da chave na tranca (sem = sem chave) · `dono` = pingo de esmalte · `adesivo`, `teia` · `correia` = raio do corpo, para a tira de couro dar a volta */
export const MedidorNovo: React.FC<{ p?: V3; r?: V3; k?: number; s?: number; fenda?: number; moeda?: number; chave?: number; dono?: Dono; adesivo?: boolean; teia?: boolean; correia?: number; /** só o relógio: sem fenda, gaveta, cornetinha nem argola (o mostrador grande da parede) */ so?: boolean; sem?: number }> = ({ p, r, k = 0.1, s = 0.1, fenda = 0, moeda, chave, dono, adesivo, teia, correia, so, sem = 1 }) => { const o = { ...OL, sem: sem * 0.41 }, a = angMed(k), f = PI / 2, topo = 0.127;
  return <group position={p} rotation={r} scale={s / 0.1}>
    {/* o corpo: panela torneada, com um amassado na barriga */}
    <group rotation={[f, 0, 0]}><P geo={tornoAlto("medcorpo", [[0.0001, 0], [0.086, 0], [0.0925, 0.003], [0.0945, 0.008], [0.0945, 0.02], [0.0905, 0.0235], [0.0905, 0.0325], [0.0965, 0.0365], [0.1015, 0.042], [0.1032, 0.0485], [0.1015, 0.0545], [0.0968, 0.0572], [0.0925, 0.0552], [0.0892, 0.0515], [0.0885, 0.0425], [0.0001, 0.041]], 0.104, (R, y, b) => [R - 0.0032 * Math.exp(-((dA(b, 2.3) / 0.16) ** 2)) * cl((R - 0.08) * 90) * cl(y * 60), y], 0.0025, 120)} m="latao" c={LAT} o={o} /></group>
    <P geo={plano("medface", 0.0895)} p={[0, 0, 0.0474]} m="louca" c="#ffffff" o={{ map: mostradorT(sem), gasto: 0, mancha: 0.6, r: [0.16, 0.4] }} />
    {/* ponteiro com contrapeso, pino de latão e a trava que não deixa passar do fim */}
    <group position={[0, -0.0055, 0.0515]} rotation={[0, 0, a]}><Chapa pts={[[-0.024, -0.0052], [-0.014, -0.0062], [-0.006, -0.0036], [0.05, -0.0026], [0.066, -0.0006], [0.066, 0.0006], [0.05, 0.0026], [-0.006, 0.0036], [-0.014, 0.0062], [-0.024, 0.0052]]} e={0.0016} ch={0.0004} rd={0.002} m="metalPintado" c="#d3202a" o={{ m: 0.06, gasto: 0.6, lasca: 0.3 }} /></group>
    <P geo={geo("pinomed", () => new THREE.SphereGeometry(1, 28, 16))} p={[0, -0.0055, 0.0528]} s={[0.0078, 0.0078, 0.004]} m="latao" c="#e9bf5a" o={o} />
    {[0, 1].map((i) => <P key={i} geo={geo("pinomed", () => new THREE.SphereGeometry(1, 28, 16))} p={[Math.cos(angMed(i * 1.06 - 0.03)) * 0.056, -0.0055 + Math.sin(angMed(i * 1.06 - 0.03)) * 0.056, 0.049]} s={0.0022} m="latao" c="#e9bf5a" o={o} />)}
    {/* vidro abaulado, com a janela refletida */}
    <P geo={plano("medvidro", 0.09, 0.0125)} p={[0, 0, 0.0515]} m="vidro" c="#dfeee8" o={{ op: 0.05 }} sh={false} ordem={3} />
    <P geo={plano("medvidro2", 0.09, 0.0128)} p={[0, 0, 0.0518]} m="cera" c="#ffffff" o={{ map: reflexoT(), op: 0.8, mancha: 0, cf: 0, nf: 0 }} sh={false} ordem={4} />
    {Array.from({ length: 6 }, (_, i) => { const b = (i / 6) * PI * 2 + 0.52; return <Parafuso key={i} p={[Math.cos(b) * 0.0975, Math.sin(b) * 0.0975, 0.0568]} d={0.0072} m="latao" c="#c08a34" giro={rnd(i + sem) * 3} />; })}
    {so ? null : <>
    {/* a fenda: caixa de nariz inclinado, gasta onde a moeda raspa */}
    <Chapa pts={espinha(0.088, topo, 0.004, 0.05)} e={0.078} ch={0.002} rd={0.006} r={[0, -f, 0]} m="latao" c={LAT} o={o} />
    <group position={[0, mix(0.088, topo, 0.71), 0.0388]} rotation={[-0.545, 0, 0]}><Caixa s={[0.056, 0.0175, 0.0026]} rd={0.0012} p={[0, 0, 0.0004]} m="latao" c="#f0cd74" o={{ ...o, r: [0.12, 0.3] }} /><Caixa s={[0.0385, 0.0052, 0.002]} rd={0.0009} p={[0, 0, 0.0014]} m="borracha" c={fenda > 0.02 ? "#ff5a3c" : "#160d14"} o={{ em: fenda > 0.02 ? "#ff4a28" : undefined, ei: 0.4 + 2.2 * Math.round(fenda * 8) / 8, gasto: 0 }} />{[-1, 1].map((i) => <Parafuso key={i} p={[i * 0.0235, 0, 0.0017]} d={0.0046} m="latao" c="#c08a34" giro={i} />)}
      {moeda !== undefined && moeda < 1 ? <group position={[0, 0, 0.0145 - 0.029 * moeda]} rotation={[0, 0, moeda * 0.6]}><Moeda r={[0, 0, 0]} s={1.35} p={[0, -0.0014, 0]} /></group> : null}</group>
    {/* a gaveta das moedas e a tranca */}
    <Caixa s={[0.07, 0.034, 0.04]} rd={0.004} p={[0, -0.112, 0.024]} m="latao" c="#dda545" o={o} /><Caixa s={[0.058, 0.023, 0.003]} rd={0.0014} p={[0, -0.1125, 0.0445]} m="latao" c="#e6b552" o={o} />
    <Torno pts={[[0.0001, 0], [0.0078, 0], [0.0078, 0.0018], [0.006, 0.0032], [0.0001, 0.0034]]} rd={0.0008} p={[0, -0.1125, 0.0455]} r={[f, 0, 0]} m="inox" c="#d5dae0" o={{ m: 0.05 }} />{chave === undefined ? <><P geo={geo("furochave", () => new THREE.CircleGeometry(0.0022, 20))} p={[0, -0.1113, 0.04905]} m="borracha" c="#120a12" /><Caixa s={[0.0018, 0.0052, 0.0002]} rd={0.0001} p={[0, -0.1142, 0.04902]} m="borracha" c="#120a12" /></> : <Chave p={[0, -0.1125, 0.056]} r={[0, 0, chave * PI * 2]} />}
    {/* a cornetinha que reconhece cada um pelo som */}
    <group position={[-0.0985, 0.032, 0.026]} rotation={[0.5, 0, 1.12]}><Torno pts={[[0.0052, -0.006], [0.0052, 0.012], [0.0062, 0.02], [0.0095, 0.029], [0.0165, 0.036], [0.0238, 0.0385], [0.0243, 0.0397], [0.0232, 0.0401], [0.0155, 0.0372], [0.0084, 0.0298], [0.0048, 0.02], [0.0042, 0.006], [0.0001, 0.006]]} rd={0.0008} m="latao" c="#e6b552" o={o} /><Torno pts={[[0.0072, 0], [0.0082, 0.0015], [0.0072, 0.003]]} rd={0.0006} p={[0, 0.006, 0]} m="cobre" c="#b8683c" o={{ m: 0.05 }} /></group>
    {/* argolas e correia */}
    {[-1, 1].map((i) => <React.Fragment key={i}><Caixa s={[0.012, 0.034, 0.008]} rd={0.002} p={[i * 0.0965, -0.022, 0.011]} m="latao" c="#c08a34" o={o} /><Cano pts={[[i * 0.1, -0.007, 0.011], [i * 0.1155, -0.007, 0.011], [i * 0.1155, -0.037, 0.011], [i * 0.1, -0.037, 0.011]]} reto d={0.0046} m="inox" c="#c4c9d0" o={{ m: 0.05 }} /></React.Fragment>)}
    </>}
    {correia ? <Correia R={correia / (s / 0.1)} /> : null}
    {dono ? <P geo={geo("pinomed", () => new THREE.SphereGeometry(1, 28, 16))} p={[0.0735, -0.0742, 0.0535]} s={[0.0062, 0.0056, 0.0022]} m="plasticoBrilho" c={DONO[dono]} o={{ gasto: 0, r: [0.08, 0.2], vz: [1, 0.05] }} /> : null}
    {adesivo ? <Adesivo p={[-0.022, -0.1125, 0.0462]} r={[0, 0, 0.3]} s={0.0145} /> : null}
    {teia ? <lineSegments geometry={teiaG()} material={teiaM} position={[0.034, topo - 0.004, 0.022]} rotation={[0, 0.2, -PI / 2]} scale={0.075} /> : null}
  </group>; };
/** a tira de couro que dá a volta num corpo de raio R (centro em z = −R), com furos e pesponto */
const correiaT = () => desenho("pc-correia", 1, 0.08, 1600, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.04, 1, 0.08); g.strokeStyle = "#f2dcae"; g.lineWidth = 0.0035; g.setLineDash([0.009, 0.006]); for (const y of [-0.031, 0.031]) { g.beginPath(); g.moveTo(-0.5, y); g.lineTo(0.5, y); g.stroke(); } g.setLineDash([]); g.fillStyle = "#2a1410"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-0.36 + i * 0.026, 0, 0.0042, 0, 7); g.fill(); } });
const Correia: React.FC<{ R: number }> = ({ R }) => { const a0 = Math.asin(cl(0.1155 / (R + 0.004), 0, 0.98)); return <P geo={superficie(`correia${R.toFixed(3)}`, (u, v) => { const a = mix(a0, PI * 2 - a0, u), q = R + 0.004 + 0.0014 * Math.cos((v - 0.5) * PI); return [q * Math.sin(a), -0.022 + (v - 0.5) * 0.026 + 0.004 * Math.sin(a * 3), -R + q * Math.cos(a)]; }, 90, 6, 0.0024)} m="couro" c="#8a4a2c" o={{ map: correiaT(), lado: THREE.DoubleSide, m: 0.2 }} />; };
