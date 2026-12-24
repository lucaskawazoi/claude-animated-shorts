// LOUÇA da casa: prato esmaltado de borda pintada à mão, prato de vidro âmbar, copo americano, copo liso. Origem no fundo, y = 0 é o tampo.
import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { desenho } from "../../v4/malha";
import { PI, V3 } from "../../v4/num";
import { P, geo, superficie } from "../formas";
import { OpM } from "../materia";
import { Assento, DONO, Dono, cl, dA, disco, mix, nuvem, rnd, tornoAlto } from "./base";

const bola = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
/** mancha de contorno irregular */
const caco = (g: G, x: number, y: number, rx: number, ry: number, a: number, s: number, c: string) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); for (let i = 0; i < 22; i++) { const t = (i / 22) * PI * 2, q = 0.72 + 0.42 * rnd(i * 3.1 + s); g[i ? "lineTo" : "moveTo"](Math.cos(t) * rx * q, Math.sin(t) * ry * q); } g.closePath(); g.fill(); g.restore(); };

// ---------------- prato ----------------
/** [ângulo em rad (0 = +x, π/2 = +z), largura em rad] */
export type Lasca = [number, number];
type DesP = "fio" | "bolinha" | "flor" | "liso";
/** o desenho visto de cima, num quadrado de 1 × 1 (a borda do prato em r = 0,5) */
const pratoT = (d: DesP, c: string, s: number, ls: Lasca[], ambar: boolean, dono?: Dono) => desenho(`pc-prato-${d}-${c}-${s}-${ls}-${ambar}-${dono}`, 1, 1, 1400, (g) => {
  g.fillStyle = ambar ? "#ffffff" : "#fffcf4"; g.fillRect(-0.5, -0.5, 1, 1);
  if (!ambar) { // borda mergulhada na tinta: a largura treme, e escorre um pouco num lado
    if (d !== "liso") { g.fillStyle = c; g.beginPath(); g.arc(0, 0, 0.5, 0, 7); for (let i = 0; i <= 180; i++) { const a = -(i / 180) * PI * 2; const r = 0.472 + 0.0035 * nuvem(Math.cos(a) * 3, Math.sin(a) * 3, s) - 0.012 * Math.exp(-((dA(a, 2.2 + s) / 0.12) ** 2)); g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } g.fill("evenodd"); g.strokeStyle = c; g.globalAlpha = 0.8; g.lineWidth = 0.0035; g.beginPath(); for (let i = 0; i <= 180; i++) { const a = (i / 180) * PI * 2, r = 0.452 + 0.002 * nuvem(Math.cos(a) * 4, Math.sin(a) * 4, s + 2); g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); g.globalAlpha = 1; }
    if (d === "bolinha") for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2 + 0.02 * rnd(i); bola(g, Math.cos(a) * (0.385 + 0.004 * rnd(i + 4)), Math.sin(a) * 0.387, 0.0155 + 0.003 * rnd(i + 9), ["#ff7fae", "#ffc23c", "#35c4b0", "#5aa2ff", "#ff8a4a"][i % 5]); }
    if (d === "flor") for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2 + 0.5; g.save(); g.translate(Math.cos(a) * 0.375, Math.sin(a) * 0.375); g.rotate(a + rnd(i)); for (const k of [-1, 1]) { g.save(); g.rotate(k * 0.9 + PI); g.fillStyle = "#4b9a5a"; g.beginPath(); g.ellipse(0.05, 0, 0.03, 0.0105, 0, 0, 7); g.fill(); g.strokeStyle = "#2f7a45"; g.lineWidth = 0.002; g.beginPath(); g.moveTo(0.02, 0); g.lineTo(0.078, 0); g.stroke(); g.restore(); } for (let j = 0; j < 6; j++) { const b = (j / 6) * PI * 2 + 0.1 * rnd(i + j); g.fillStyle = j % 2 ? "#e8506a" : "#f0647c"; g.beginPath(); g.ellipse(Math.cos(b) * 0.02, Math.sin(b) * 0.02, 0.0165, 0.0125, b, 0, 7); g.fill(); } bola(g, 0, 0, 0.0105, "#ffcf4a"); g.restore(); }
    // tinta do desenho gasta onde o garfo passa
    for (let i = 0; i < 12; i++) caco(g, (rnd(i + s) - 0.5) * 0.7, (rnd(i + s + 30) - 0.5) * 0.7, 0.008 * rnd(i), 0.002, rnd(i + 8) * 3, i, "rgba(255,252,244,.8)"); }
  // riscos de talher: quase todos no fundo, no sentido da mão direita
  for (let i = 0; i < 120; i++) { const x = (rnd(i + s * 7) - 0.5) * 0.5, y = (rnd(i + 200 + s * 7) - 0.5) * 0.5, a = 0.5 + (rnd(i + 90) - 0.5) * 1.5, L = 0.015 + 0.09 * rnd(i + 50) ** 2; if (Math.hypot(x, y) > 0.3) continue; g.strokeStyle = ambar ? "rgba(255,240,215,.55)" : `rgba(128,120,124,${0.1 + 0.22 * rnd(i + 11)})`; g.lineWidth = 0.0009 + 0.0011 * rnd(i + 5); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 0.004, y + Math.sin(a) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  // onde o prato debaixo encosta: anel fosco
  g.strokeStyle = "rgba(150,140,140,.16)"; g.lineWidth = 0.006; g.beginPath(); g.arc(0, 0, 0.318, 0, 7); g.stroke();
  // lascas: ferro escuro no meio, ferrugem em volta, e o esmalte trincado em raio
  for (const [a, w] of ls) { const x = Math.cos(a) * 0.484, y = Math.sin(a) * 0.484; if (ambar) { caco(g, x, y, 0.03, 0.5 * w * 0.9, a, a * 9, "rgba(255,250,240,.9)"); continue; } caco(g, x, y, 0.03, w * 0.56, a, a * 7, "#c98a5c"); caco(g, x * 1.004, y * 1.004, 0.022, w * 0.46, a, a * 5 + 3, "#3b2b33"); caco(g, x * 1.01, y * 1.01, 0.01, w * 0.2, a, a * 5 + 9, "#8c4a2c"); g.strokeStyle = "rgba(90,70,70,.55)"; g.lineWidth = 0.0012; for (let j = 0; j < 3; j++) { const b = a + (j - 1) * w * 0.4; g.beginPath(); g.moveTo(Math.cos(b) * 0.465, Math.sin(b) * 0.465); g.lineTo(Math.cos(b + 0.02 * (j - 1)) * (0.425 - 0.02 * rnd(j + a)), Math.sin(b + 0.02 * (j - 1)) * (0.425 - 0.02 * rnd(j + a))); g.stroke(); } }
  if (!ambar) caco(g, 0.12, -0.21, 0.012, 0.009, 1, 4 + s, "#4a3a3e"); // uma lasquinha no fundo
  if (dono) { const a = -2.2, x = Math.cos(a) * 0.43, y = Math.sin(a) * 0.43; caco(g, x + 0.002, y + 0.003, 0.0215, 0.019, a, 3, "rgba(60,20,50,.3)"); caco(g, x, y, 0.021, 0.0185, a, 3, DONO[dono]); bola(g, x - 0.006, y - 0.006, 0.0045, "rgba(255,255,255,.75)"); }
}, 1400);
const PERFIL: Record<"raso" | "fundo", [number, number][]> = {
  raso: [[0.0001, 0.0012], [0.05, 0.0012], [0.056, 0], [0.0605, 0.0004], [0.063, 0.0022], [0.072, 0.0095], [0.088, 0.0142], [0.0972, 0.0163], [0.0988, 0.0158], [0.1003, 0.0168], [0.1003, 0.0186], [0.0986, 0.0195], [0.0962, 0.0186], [0.087, 0.0165], [0.0712, 0.0125], [0.0622, 0.0062], [0.057, 0.0052], [0.0001, 0.0054]],
  fundo: [[0.0001, 0.0012], [0.036, 0.0012], [0.042, 0], [0.0465, 0.0006], [0.052, 0.005], [0.068, 0.0235], [0.0765, 0.0305], [0.09, 0.0342], [0.0972, 0.0358], [0.0988, 0.0353], [0.1003, 0.0363], [0.1003, 0.0381], [0.0986, 0.039], [0.0962, 0.0381], [0.089, 0.0365], [0.0755, 0.033], [0.0665, 0.026], [0.05, 0.0072], [0.042, 0.0052], [0.0001, 0.0054]] };
/** PRATO de 20 cm. `tipo`: ágata (ferro esmaltado, o de sempre da casa) · louca (a boa, de visita) · ambar (vidro). `c` = cor da borda. `fundo` = de sopa (3,9 cm). `lascas` = onde lascou; `dono` = o pingo de esmalte da avó; `sem` muda os riscos.
 *  Comida se apoia em y = 0,0055 (raso) e cabe até r = 0,06. */
export const PratoNovo: React.FC<{ p?: V3; r?: V3; c?: string; s?: number; tipo?: "agata" | "louca" | "ambar"; des?: DesP; fundo?: boolean; lascas?: Lasca[]; dono?: Dono; sem?: number }> = ({ p, r, c = "#2f6fd0", s = 1, tipo = "agata", des = "fio", fundo, lascas, dono, sem = 1 }) => {
  const ls = lascas ?? (tipo === "louca" ? [[0.7, 0.05]] : [[0.62, 0.13], [2.75, 0.07], [4.4, 0.05]]), amb = tipo === "ambar", f = fundo ? "fundo" : "raso";
  const g = tornoAlto(`prato${f}${ls}${tipo}${sem}`, PERFIL[f], 0.1003, (R, y, a) => { const b = cl((R - 0.09) / 0.0103), k = ls.reduce((q, [la, w]) => q + Math.exp(-((dA(a, la) / (w * 0.42)) ** 4)), 0); return [R - 0.0017 * b * b * Math.min(1, k) + (amb ? 0 : 0.0005 * b * Math.sin(a * 2 + sem)), y + (amb ? 0 : 0.0007 * b * Math.sin(a * 3 + sem * 2)) - 0.0004 * b * Math.min(1, k)]; });
  const o: OpM = { map: pratoT(amb ? "liso" : des, c, sem, ls, amb, dono), sem: sem * 0.37, lasca: 0, gasto: 0.12, mancha: 0.5, varia: 0.03 };
  return <group position={p} rotation={r} scale={s}>{r ? null : <Assento r={fundo ? 0.05 : 0.068} op={amb ? 0.3 : 0.55} />}{amb ? <P geo={g} m="louca" c="#d98a2b" o={{ ...o, op: 0.62, r: [0.05, 0.16], cf: 0.02, vz: [1, 0.04] }} ordem={2} /> : <P geo={g} m="louca" c="#ffffff" o={{ ...o, r: tipo === "agata" ? [0.14, 0.34] : [0.08, 0.22] }} />}</group>; };
/** o pires (14 cm): o mesmo prato, menor e mais raso */
export const Pires: React.FC<{ p?: V3; c?: string; dono?: Dono; sem?: number }> = ({ p, c = "#2f6fd0", dono, sem = 3 }) => <PratoNovo p={p} c={c} s={0.7} dono={dono} sem={sem} lascas={[[1.9, 0.09]]} />;

// ---------------- copo ----------------
export type Liquido = "agua" | "leite" | "suco" | "uva" | "cafe" | "nada";
const LIQ: Record<Exclude<Liquido, "nada">, { c: string; op?: number; m: "vidro" | "cera" }> = { agua: { c: "#bfe6f2", op: 0.3, m: "vidro" }, leite: { c: "#fffaf0", m: "cera" }, suco: { c: "#ff9a2e", op: 0.93, m: "cera" }, uva: { c: "#7a2a6e", op: 0.93, m: "cera" }, cafe: { c: "#3a1c10", m: "cera" } };
type FormaC = { /** alturas e raios por fora [r, y] */ fora: [number, number][]; /** por dentro */ dentro: [number, number][]; gomos: number; ate: number; fundo: number };
const FORMAS: Record<"americano" | "liso", FormaC> = {
  americano: { fora: [[0.0255, 0], [0.0262, 0.0016], [0.028, 0.03], [0.0318, 0.075], [0.034, 0.0985], [0.0341, 0.1008]], dentro: [[0.0322, 0.1004], [0.0318, 0.097], [0.0295, 0.075], [0.0258, 0.03], [0.0232, 0.0135], [0.019, 0.0108]], gomos: 12, ate: 0.069, fundo: 0.0108 },
  liso: { fora: [[0.0278, 0], [0.0292, 0.0022], [0.0302, 0.03], [0.0338, 0.0975], [0.0342, 0.1012]], dentro: [[0.0328, 0.101], [0.0322, 0.097], [0.0286, 0.03], [0.0272, 0.0102], [0.022, 0.0078]], gomos: 0, ate: 0, fundo: 0.0078 } };
const em = (q: [number, number][], y: number) => { for (let i = 1; i < q.length; i++) { const [a, b] = q[i - 1][1] < q[i][1] ? [q[i - 1], q[i]] : [q[i], q[i - 1]]; if (y >= a[1] && y <= b[1]) return mix(a[0], b[0], (y - a[1]) / (b[1] - a[1] || 1)); } return y < Math.min(q[0][1], q[q.length - 1][1]) ? Math.min(...q.map((z) => z[0])) : Math.max(...q.map((z) => z[0])); };
/** copo em uma casca só: sobe por fora, dobra na boca, desce por dentro. Doze gomos côncavos que terminam em arco, como o americano */
const copoG = (k: "americano" | "liso", lasca: number) => superficie(`copo${k}${lasca}`, (u, v) => { const f = FORMAS[k], a = -u * PI * 2, F = f.fora, D = f.dentro, h = F[F.length - 1][1];
  let r: number, y: number; if (v < 0.06) { r = (v / 0.06) * F[0][0]; y = 0.0014 * (1 - (v / 0.06) ** 6); } else if (v < 0.58) { y = ((v - 0.06) / 0.52) ** 1.05 * h; r = em(F, y); if (f.gomos) { const q = ((u * f.gomos) % 1), arco = f.ate + 0.0085 * Math.sqrt(Math.max(0, 1 - (2 * q - 1) ** 2)), k2 = cl((arco - y) / 0.0022) * cl((y - 0.0035) / 0.004); r -= k2 * 0.00155 * (1 - Math.abs(2 * q - 1) ** 2.2); } } else if (v < 0.62) { const t = (v - 0.58) / 0.04; r = mix(F[F.length - 1][0], D[0][0], t); y = h + 0.0009 * Math.sin(t * PI); } else if (v < 0.94) { y = mix(D[0][1], D[D.length - 1][1], (v - 0.62) / 0.32); r = em(D, y); } else { r = D[D.length - 1][0] * (1 - (v - 0.94) / 0.06); y = f.fundo - 0.0012 * (1 - r / D[D.length - 1][0]); }
  const lb = Math.exp(-((dA(a, 0.9) / 0.05) ** 2)) * lasca * cl((y - h + 0.003) / 0.003); return [(r - 0.0004 * lb) * Math.cos(a), y - 0.0011 * lb, (r - 0.0004 * lb) * Math.sin(a)]; }, 192, 132);
export const YCHEIO = 0.0885, RCHEIO = 0.0312;
/** COPO de 10 cm (Ø 6,8). `tipo`: americano (o do bar e de toda cozinha) · liso. `cheio` 0..1 (1 = a 8,85 cm). `ondas` = segundos desde cada pancada. `dono` = pingo de esmalte perto do pé. `lasca` = boca lascada */
export const CopoNovo: React.FC<{ p?: V3; r?: V3; s?: number; tipo?: "americano" | "liso"; liq?: Liquido; cheio?: number; ondas?: number[]; dono?: Dono; lasca?: boolean; gotas?: boolean; sem?: number }> = ({ p, r, s = 1, tipo = "americano", liq = "nada", cheio = 0.8, ondas = [], dono, lasca = true, gotas, sem = 1 }) => { const f = FORMAS[tipo], y = mix(f.fundo + 0.002, YCHEIO, cl(cheio)), R = em(f.dentro, y) - 0.0003, L = liq === "nada" ? null : LIQ[liq];
  return <group position={p} rotation={r} scale={s}>{r ? null : <Assento r={0.031} op={L && !L.op ? 0.5 : 0.32} />}
    {L ? <group><P geo={superficie(`liq${tipo}${y.toFixed(4)}`, (u, v) => { const a = -u * PI * 2, Y = v < 0.1 ? f.fundo + 0.0003 : mix(f.fundo + 0.0003, y, (v - 0.1) / 0.9), q = v < 0.1 ? (v / 0.1) * (em(f.dentro, f.fundo + 0.0003) - 0.0003) : em(f.dentro, Y) - 0.0003; return [q * Math.cos(a), Y, q * Math.sin(a)]; }, 72, 30)} m={L.m} c={L.c} o={{ op: L.op, mancha: 0, varia: 0.02 }} sh={L.m !== "vidro"} ordem={1} /><P geo={disco(`liqt${tipo}${y.toFixed(4)}`, R, 0.0012)} p={[0, y, 0]} m={L.m} c={L.c} o={{ op: L.op ? Math.min(1, L.op + 0.12) : undefined, r: [0.03, 0.12], vz: [1, 0.04], mancha: 0, nf: 0.02 }} sh={false} ordem={1} />
      {ondas.map((u, i) => (u > 0 && u < 0.8 ? <mesh key={i} rotation={[PI / 2, 0, 0]} position={[0, y + 0.0004, 0]} scale={R * cl(0.1 + u * 1.3, 0, 0.96)}><torusGeometry args={[1, 0.03 * (1 - u / 0.8), 8, 64]} /><meshPhysicalMaterial color={L.c} roughness={0.1} transparent opacity={0.7} /></mesh> : null))}
      {liq === "leite" ? <P geo={superficie(`veu${tipo}${y.toFixed(4)}`, (u, v) => { const a = -u * PI * 2, h = y + (0.004 + 0.006 * (0.5 + 0.5 * nuvem(Math.cos(a) * 2, Math.sin(a) * 2, 4))) * v, q = em(f.dentro, h) - 0.00015; return [q * Math.cos(a), h, q * Math.sin(a)]; }, 72, 4)} m="cera" c="#fffaf0" o={{ op: 0.35, lado: THREE.DoubleSide }} sh={false} ordem={1} /> : null}</group> : null}
    <P geo={copoG(tipo, lasca ? 1 : 0)} m="vidro" c="#eef8f6" o={{ sem: sem * 0.31, op: 0.15 }} ordem={3} />
    {/* o fundo grosso junta luz: o verdinho do vidro barato */}
    <P geo={superficie(`fundo${tipo}`, (u, v) => { const a = -u * PI * 2, q = v < 0.5 ? v / 0.5 : 1; return [(f.fora[0][0] - 0.0012) * q * Math.cos(a), v < 0.5 ? f.fundo - 0.0024 : mix(f.fundo - 0.0024, 0.0016, (v - 0.5) / 0.5), (f.fora[0][0] - 0.0012) * q * Math.sin(a)]; }, 48, 12)} m="vidro" c="#a9dccb" o={{ op: 0.3 }} sh={false} ordem={2} />
    <P geo={superficie(`boca${tipo}`, (u, v) => { const a = -u * PI * 2, b = v * PI * 2, h = f.fora[f.fora.length - 1][1], R0 = (f.fora[f.fora.length - 1][0] + f.dentro[0][0]) / 2, lb = Math.exp(-((dA(a, 0.9) / 0.05) ** 2)) * (lasca ? 1 : 0); return [(R0 + 0.0009 * Math.cos(b)) * Math.cos(a), h - 0.0002 + 0.0008 * Math.sin(b) - 0.0011 * lb, (R0 + 0.0009 * Math.cos(b)) * Math.sin(a)]; }, 96, 8)} m="vidro" c="#ffffff" o={{ op: 0.42, r: [0.02, 0.06] }} sh={false} ordem={4} />
    {dono ? <P geo={geo("pingo", () => new THREE.SphereGeometry(1, 24, 16))} p={[(em(f.fora, 0.012) - 0.0006) * Math.sin(0.5), 0.012, (em(f.fora, 0.012) - 0.0006) * Math.cos(0.5)]} r={[0, 0.5, 0]} s={[0.0046, 0.0042, 0.0014]} m="plasticoBrilho" c={DONO[dono]} o={{ gasto: 0, r: [0.08, 0.2], vz: [1, 0.05] }} ordem={5} /> : null}
    {gotas ? Array.from({ length: 34 }, (_, i) => { const a = rnd(i + sem) * PI * 2, h = 0.016 + 0.062 * rnd(i + 40), q = em(f.fora, h) - (f.gomos ? 0.0008 : 0), e = 0.0005 + 0.0013 * rnd(i + 70) ** 2; return <P key={i} geo={geo("pingo", () => new THREE.SphereGeometry(1, 24, 16))} p={[q * Math.cos(a), h, q * Math.sin(a)]} r={[0, -a + PI / 2, 0]} s={[e, e * (1.1 + 0.9 * rnd(i + 9)), e * 0.7]} m="vidro" c="#ffffff" o={{ op: 0.5, mancha: 0 }} sh={false} ordem={5} />; }) : null}
  </group>; };
