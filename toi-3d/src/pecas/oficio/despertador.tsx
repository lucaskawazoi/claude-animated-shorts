// O DESPERTADOR DE CORDA da casa: caixa de lata esmaltada com frisos, aro cravado que prende o vidro bojudo, dois sinos de latão, martelinho, alça de arame, tampa de trás com as chaves de corda.
// De quem é: da casa, no criado-mudo do menino. As horas impressas sumiram e alguém pintou doze marquinhas à mão: a lua no alto, o sol nascendo embaixo e, na hora do passeio do Quase, um osso.
// O que aconteceu: a mão bate no alto toda manhã (esmalte lascado, sino e alça amassados); um chiclete no sino da esquerda, com a marca do martelo, para tocar mais baixo; a mãe amarrou a alça com linha laranja;
// um pé é um botão do casaco da Lia colado; atrás, uma das chaves de corda virou porca, falta um parafuso e a lata tem os dentes do Quase.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { desenho, inkM } from "../../v4/malha";
import { Gente } from "../arte";
import { P, PP, geo, junta, macio, superficie } from "../formas";
import type { Materia } from "../materia";

type XY = [number, number]; type G2 = CanvasRenderingContext2D;
const AMAR = "#ffc42e", LARA = "#f5892a", LATA = "#eceef0", SINO = "#ffc466", VERM = "#e8453b", LIA = "#4fd0ff", ANIL = "#2a2f86", ESCURO = "#1d1826", TAU = PI * 2;
/** centro da caixa, raio da caixa, abertura dos sinos, abertura dos pés */
const CY = 0.085, R = 0.065, AS = 0.628, AP = 0.5236;
const gau = (x: number, s: number) => Math.exp(-((x / s) ** 2)), volta = (a: number) => a - TAU * Math.round(a / TAU);
/** ponto em volta do eixo do relógio (+z): `a` = giro (0 = no alto, + = direita de quem olha de frente) */
const no = (r: number, a: number, z: number): V3 => [r * Math.sin(a), r * Math.cos(a), z];
/** casca em volta de z que pode fugir do redondo. `f(giro, 0..1)` → [raio, z], sempre do meio da frente, pela beirada, até o meio de trás. A emenda fica embaixo */
const casca = (k: string, f: (a: number, v: number) => XY, nu: number, nv: number, passo = (u: number) => u) => geo(`dp-${k}`, () => { const g = superficie(`dp-${k}`, (u, v) => { const a = PI + passo(u) * TAU, [r, z] = f(a, v); return no(Math.max(r, 1e-5), a, z); }, nu, nv).clone(), n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const i = j * (nu + 1), q = i + nu, v = new THREE.Vector3(n.getX(i) + n.getX(q), n.getY(i) + n.getY(q), n.getZ(i) + n.getZ(q)).normalize(); n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(q, v.x, v.y, v.z); } return g; });
/** perfil [raio, z][] andado por comprimento */
const perfil = (pts: XY[], rd: number) => { const q = macio(pts, rd, 6), L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const f = (v: number): XY => { const s = v * L[L.length - 1]; let i = 1; while (i < q.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [mix(q[i - 1][0], q[i][0], u), mix(q[i - 1][1], q[i][1], u)]; }; return Object.assign(f, { L: L[L.length - 1] }); };
const roda = (n: number, r: number, f0 = 0): XY[] => Array.from({ length: n }, (_, i) => [r * Math.cos(f0 + (i / n) * TAU), r * Math.sin(f0 + (i / n) * TAU)]);
// as formas de `formas.tsx` em versão leve: são mais de cem partes miúdas, e com a malha cheia o relógio passava de 200 mil vértices
const Torn: React.FC<PP & { pts: XY[]; rd?: number; seg?: number }> = ({ pts, rd = 0.0005, seg = 22, ...x }) => <P geo={geo(`dp-to${pts}|${rd}|${seg}`, () => new THREE.LatheGeometry((rd ? macio(pts, rd, 2) : pts).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg))} {...x} />;
const Bloco: React.FC<Omit<PP, "s"> & { s: V3; rd?: number }> = ({ s, rd = 0.0005, ...x }) => <P geo={geo(`dp-bl${s}|${rd}`, () => new RoundedBoxGeometry(s[0], s[1], s[2], 1, Math.min(rd, ...s.map((v) => v / 2 - 1e-5))))} {...x} />;
const Fio: React.FC<PP & { pts: V3[]; d: number; fecha?: boolean; seg?: number }> = ({ pts, d, fecha, seg, ...x }) => <P geo={geo(`dp-fi${pts}|${d}|${fecha}|${seg}`, () => { const v = pts.map((q) => new THREE.Vector3(...q)), L: THREE.BufferGeometry[] = [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v, fecha, "centripetal"), seg ?? pts.length * 4, d / 2, 8, fecha)]; if (!fecha) for (const q of [v[0], v[v.length - 1]]) L.push(new THREE.SphereGeometry(d / 2, 8, 5).translate(q.x, q.y, q.z)); return junta(L); })} {...x} />;
const Placa: React.FC<PP & { pts: XY[]; e: number; ch?: number; rd?: number; furos?: XY[][] }> = ({ pts, e, ch = 0.0004, rd = 0, furos = [], ...x }) => <P geo={geo(`dp-pl${pts}|${e}|${ch}|${rd}|${furos.join("/")}`, () => { const F = (q: XY[], alvo: THREE.Path) => { (rd ? macio(q, rd, 2, true) : q).forEach(([a, b], i) => (i ? alvo.lineTo(a, b) : alvo.moveTo(a, b))); alvo.closePath(); return alvo; }, sh = F(pts, new THREE.Shape()) as THREE.Shape; furos.forEach((f) => sh.holes.push(F(f, new THREE.Path()))); return new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, e - 2 * ch), bevelEnabled: true, bevelSize: ch, bevelThickness: ch, bevelOffset: -ch, bevelSegments: 1 }).translate(0, 0, -(e - 2 * ch) / 2); })} {...x} />;
const MEIA = new THREE.SphereGeometry(0.5, 20, 6, 0, TAU, 0, PI / 2), BOLA = new THREE.SphereGeometry(0.5, 16, 10), DISCO = new THREE.CylinderGeometry(0.5, 0.5, 1, 20), RASGO = new THREE.MeshBasicMaterial({ color: "#241f33" });
/** parafuso de fenda, cabeça para +z */
const Fenda: React.FC<{ p: V3; r?: V3; d: number; giro: number; m?: Materia; c?: string }> = ({ p, r, d, giro, m = "aluminio", c = LATA }) => <group position={p} rotation={r}><P geo={MEIA} s={[d, d * 0.5, d]} r={[PI / 2, 0, 0]} m={m} c={c} o={{ m: 0.1 }} /><mesh position={[0, 0, d * 0.24]} rotation={[0, 0, giro]} material={RASGO}><boxGeometry args={[d * 0.8, d * 0.14, d * 0.06]} /></mesh></group>;
/** porca: seis lados de verdade, quina quebrada em cima e embaixo; em pé (+y), meio na origem. `f` = furo */
const Porca: React.FC<PP & { l: number; e: number; f?: number }> = ({ l, e, f = 0, ...x }) => <P geo={geo(`dp-po${l}|${e}|${f}`, () => { const g = new THREE.LatheGeometry(([[f, -e / 2], [l * 0.88, -e / 2], [l, -e / 2 + l * 0.1], [l, e / 2 - l * 0.1], [l * 0.88, e / 2], [f, e / 2], [f, -e / 2]] as XY[]).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), 6).toNonIndexed(); g.computeVertexNormals(); return g; })} {...x} />;
/** na mão, o contorno sai das formas grandes; as miúdas ficam sem (por isso o relógio desliga o contorno automático e passa o aviso por aqui) */
const NaMinhaMao = React.createContext(false);
const Risco: React.FC<{ geo: THREE.BufferGeometry; w?: number; p?: V3; r?: V3 }> = ({ geo: g, w = 0.0034, p, r }) => (React.useContext(NaMinhaMao) ? <mesh geometry={g} material={inkM(w)} position={p} rotation={r} /> : null);

// ---------------- a caixa de lata ----------------
/** os dentes do Quase, do lado esquerdo e para trás: [giro, z, fundo, raio] */
const DENTES: [number, number, number, number][] = [[-1.5, -0.0135, 0.0021, 0.0025], [-1.6, -0.0042, 0.0012, 0.0019], [-1.72, 0.0004, 0.0012, 0.0019], [-1.85, 0.0002, 0.0011, 0.0019], [-1.97, -0.0046, 0.0013, 0.002], [-2.06, -0.0136, 0.0022, 0.0026]];
const pCaixa = perfil([[0.058, 0.0256], [0.0612, 0.0264], [0.0649, 0.0247], [0.0655, 0.0205], [0.065, 0.0182], [0.065, -0.0195], [0.0638, -0.022], [0.0596, -0.0232]], 0.0034);
/** raio da lata: barriga leve, dois frisos estampados, beirada enrolada atrás, o achatado das pancadas e as mordidas */
const rCaixa = (a0: number, z: number, base = R) => { const a = volta(a0); let r = base + 0.0009 * Math.cos((z / 0.021) * (PI / 2));
  for (const f of [-0.0125, 0.0125]) r += 0.0011 * gau(z - f, 0.0012) - 0.0007 * (gau(z - f - 0.0025, 0.001) + gau(z - f + 0.0025, 0.001)); r += 0.0013 * gau(z + 0.0195, 0.0016);
  r -= 0.0011 * gau(a - 0.24, 0.17) * gau(z - 0.004, 0.012); if (a < -1.2 && a > -2.4) for (const [b, c, f, q] of DENTES) { const d = Math.hypot((a - b) * R, z - c) / q; r += -f * Math.exp(-d * d) + 0.16 * f * gau(d - 1.75, 0.5); } return r; };
/** a malha se junta do lado mordido */
const caixa = () => casca("caixa", (a, v) => { const [r, z] = pCaixa(v); return [rCaixa(a, z, r), z]; }, 160, 54, (u) => u - (0.55 / TAU) * (Math.sin(TAU * (u - 0.217)) + Math.sin(TAU * 0.217)));
/** distância pelo perfil (m, a partir do aro) onde a lata está na altura `z` */
const sz = (z: number) => { let v = 0.12; while (v < 1 && pCaixa(v)[1] > z) v += 0.002; return v * pCaixa.L; };
/** ponto da lata em (giro, distância pelo perfil), `sai` metros para fora */
const naLata = (a: number, s: number, sai: number): V3 => { const v = cl(s / pCaixa.L, 0.001, 0.999), [r, z] = pCaixa(v), [r1, z1] = pCaixa(v - 0.001), [r2, z2] = pCaixa(v + 0.001), l = Math.hypot(r2 - r1, z2 - z1) || 1; return no(rCaixa(a, z, r) - ((z2 - z1) / l) * sai, a, z + ((r2 - r1) / l) * sai); };
/** esmalte que saltou: caco de quina viva, que segue a lata. `sai` = altura sobre ela */
const falha = (k: string, a0: number, s0: number, la: number, ls: number, s: number, sai: number) => geo(`dp-f${k}`, () => { const N = 8 + Math.floor(rnd(s) * 4), q = Array.from({ length: N }, (_, i) => 0.5 + 0.68 * rnd(s * 3.7 + i * 1.9)); return superficie(`dp-f${k}`, (u, v) => { const f = u * TAU, i = Math.min(N - 1, Math.floor(u * N)), m = mix(q[i], q[(i + 1) % N], u * N - i) + 0.03 * Math.sin(23 * f + s); return naLata(a0 - (la * v * m * Math.sin(f)) / R, Math.max(0.0016, s0 - ls * v * m * Math.cos(f)), sai); }, la > 0.0045 ? 32 : 24, la > 0.0045 ? 6 : 3); });
/** [giro, distância do aro, meia largura, meio fundo]: onde a palma e o polegar batem de manhã; depois, lasquinhas soltas e os dentes */
const LASCAS: [number, number, number, number][] = [[1.0, 0.0072, 0.0098, 0.0054], [0.14, 0.0068, 0.0078, 0.0046], [0.3, sz(0.0085), 0.0066, 0.0064], [0.8, 0.0112, 0.0034, 0.0026], [1.24, 0.0056, 0.0026, 0.002], [-0.07, 0.0098, 0.0024, 0.002], [-0.46, 0.0066, 0.004, 0.0028], [-0.27, sz(0.0085), 0.0052, 0.0044], [1.13, sz(0.0052), 0.0024, 0.0018], [0.34, sz(-0.0075), 0.0034, 0.0026], [-2.2, 0.0066, 0.0046, 0.003], [-2.31, 0.0098, 0.0018, 0.0016], [2.05, sz(0.0145), 0.0028, 0.0026], [2.58, 0.0056, 0.0024, 0.002], [-0.42, sz(-0.012), 0.0024, 0.003], [1.9, sz(-0.0125), 0.002, 0.0014], [-1.36, 0.0078, 0.0016, 0.0022],
  ...DENTES.map(([a, z, , q]): [number, number, number, number] => [a, sz(z), q * 0.85, q * 0.8])];

// ---------------- o aro, o vidro ----------------
const NC = 16, pAro = perfil([[0.0529, 0.0248], [0.0531, 0.0282], [0.0541, 0.0296], [0.0553, 0.0292], [0.056, 0.0284], [0.0566, 0.0292], [0.0582, 0.0296], [0.0599, 0.0288], [0.0606, 0.0272], [0.0606, 0.0258]], 0.0009);
/** cravado: dezesseis mordidas de alicate dobram a beirada do aro sobre a lata (a malha se junta em cada uma) */
const aro = () => casca("aro", (a, v) => { const [r, z] = pAro(v), d = Math.abs((volta(a * NC) / NC) * 0.059), m = (1 - sm(0.0011, 0.0021, d)) * sm(0.0572, 0.0584, r), b = gau(d - 0.0026, 0.0007) * sm(0.0572, 0.0584, r); return [r + 0.0008 * m * sm(0.059, 0.0604, r), z - 0.0019 * m * sm(0.0262, 0.0285, z) + 0.0003 * b]; }, NC * 12, 19, (u) => u - (0.82 / (TAU * NC)) * Math.sin(TAU * NC * u));
const RV = 0.0542, domo = (x: number) => 0.0338 - 0.0068 * (x / RV) ** 2;
/** luz da janela no vidro (quatro caixilhos em cima, um fio embaixo). Recebe a luz da cena: no escuro, some */
const JANELA = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false });
const reflexo = () => geo("dp-janela", () => { const pos: number[] = [], C: number[] = [], ix: number[] = [];
  for (const [g0, g1, r0, r1, f] of [[-1.22, -0.83, 0.0382, 0.0492, 0.66], [-0.79, -0.42, 0.0382, 0.0492, 0.7], [-1.3, -0.85, 0.0272, 0.0367, 0.4], [-0.79, -0.36, 0.0272, 0.0367, 0.44], [1.75, 3.0, 0.0489, 0.0513, 0.6]]) { const b = pos.length / 3, N = 20, M = 5, fio = g0 > 0; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N, v = j / M, x = mix(r0, r1, v); pos.push(...no(x, mix(g0, g1, u), domo(x) + 0.0002)); C.push(1, 1, 1, f * (fio ? sm(0, 0.35, u) * sm(1, 0.65, u) * sm(0, 0.3, v) * sm(1, 0.7, v) : 0.55 + 0.45 * v)); if (i < N && j < M) { const a = b + j * (N + 1) + i; ix.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4)); g.setIndex(ix); g.computeVertexNormals(); return g; });
/** o risco do vidro e os dois menores ao lado: [x, y][], com o meio mais fundo */
const RISCO: { l: XY[]; d: number; op: number }[] = [{ l: [[0.0245, 0.0455], [0.026, 0.039], [0.0272, 0.031], [0.0279, 0.0215]], d: 0.00036, op: 0.85 }, { l: [[0.0254, 0.042], [0.0264, 0.0365], [0.027, 0.0325]], d: 0.00074, op: 1 }, { l: [[0.0287, 0.0422], [0.0296, 0.0372], [0.0301, 0.0322]], d: 0.0004, op: 0.8 }, { l: [[0.0316, 0.0398], [0.0321, 0.0372], [0.0324, 0.0346]], d: 0.0003, op: 0.7 }];

// ---------------- o mostrador ----------------
const RM = 0.0545;
/** pincelada de criança caprichando: cerdas que começam e acabam em lugares diferentes */
const pincel = (g: G2, a: XY, b: XY, w: number, cor: string, s: number, claro = "rgba(150,160,255,.35)") => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, cv = 0.07 * (rnd(s) - 0.5) * l * 2, N = 22;
  const fio = (o: number, k0: number, k1: number, lw: number) => { const e = w * (o + 0.05 * (rnd(s + o * 9) - 0.5)); g.lineWidth = lw; g.beginPath(); g.moveTo(a[0] + dx * k0 + nx * e, a[1] + dy * k0 + ny * e); g.quadraticCurveTo(a[0] + dx * 0.5 + nx * (e * 1.12 + cv), a[1] + dy * 0.5 + ny * (e * 1.12 + cv), a[0] + dx * k1 + nx * e * 0.86, a[1] + dy * k1 + ny * e * 0.86); g.stroke(); };
  g.strokeStyle = cor; g.globalAlpha = 0.86; fio(0, 0.03, 0.9, w * 0.8); for (let i = 0; i < N; i++) { const o = (i + 0.5) / N - 0.5, m = Math.sqrt(1 - (2 * o) ** 2 * 0.8); g.globalAlpha = 0.5 + 0.5 * rnd(s + i * 3.1); fio(o, 0.07 * (1 - m) + 0.05 * rnd(s + i), 0.86 + 0.18 * m * rnd(s + i * 1.7), (w / N) * 1.9); }
  g.strokeStyle = claro; g.globalAlpha = 1; for (let i = 0; i < 5; i++) fio(-0.36 + 0.7 * rnd(s + 40 + i), 0.15 + 0.3 * rnd(s + 50 + i), 0.55 + 0.35 * rnd(s + 60 + i), w * 0.035); };
const bolha = (g: G2, x: number, y: number, r: number, s: number, cor: string) => { g.globalAlpha = 1; g.fillStyle = cor; g.beginPath(); for (let i = 0; i <= 60; i++) { const f = (i / 60) * TAU, q = r * (1 + 0.035 * Math.sin(3 * f + s) + 0.025 * Math.sin(7 * f + 2 * s) + 0.012 * Math.sin(17 * f + s)); g.lineTo(x + q * Math.cos(f), y + q * Math.sin(f)); } g.fill(); };
const pinceladas = (g: G2, x: number, y: number, r: number, cor: string, s: number, n = 26) => { g.save(); g.beginPath(); g.arc(x, y, r * 0.97, 0, TAU); g.clip(); g.strokeStyle = cor; for (let i = 0; i < n; i++) { const k = y - r + (2 * r * i) / n; g.globalAlpha = 0.25 + 0.5 * rnd(s + i); g.lineWidth = r * (0.03 + 0.05 * rnd(s + i * 2)); g.beginPath(); g.moveTo(x - r, k + r * 0.1 * rnd(s + i * 5)); g.quadraticCurveTo(x, k + r * 0.16, x + r, k + r * 0.1 * rnd(s + i * 7)); g.stroke(); } g.restore(); g.globalAlpha = 1; };
const mostradorT = () => desenho("dp-mostrador", 2, 2, 1024, (q) => { const g = q as G2, em = (h: number, r: number): XY => [r * Math.sin((h / 12) * TAU), -r * Math.cos((h / 12) * TAU)];
  const f = g.createRadialGradient(0, 0, 0.1, 0, 0, 1); f.addColorStop(0, "#fff6df"); f.addColorStop(0.72, "#ffefc8"); f.addColorStop(0.93, "#f7d99a"); f.addColorStop(1, "#dcaf6a"); g.fillStyle = f; g.fillRect(-1, -1, 2, 2);
  // o tempo: pintinhas e uma meia-lua de umidade que entrou por baixo
  for (let i = 0; i < 240; i++) { const r = Math.sqrt(rnd(i + 0.3)), a = rnd(i * 2.1) * TAU; g.globalAlpha = 0.05 + 0.2 * rnd(i * 3.3) * r; g.fillStyle = "#a8713a"; g.beginPath(); g.arc(r * Math.cos(a), r * Math.sin(a), 0.002 + 0.008 * rnd(i * 4.7) ** 3, 0, TAU); g.fill(); }
  for (let i = 0; i < 5; i++) { g.globalAlpha = 0.13 - 0.018 * i; g.strokeStyle = "#a8662c"; g.lineWidth = 0.008 + 0.012 * i; g.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, a = mix(0.12, 0.92, u) * PI * 0.62, r = 0.86 - 0.16 * Math.sin(u * PI) - 0.02 * Math.sin(u * 17) + 0.012 * i; g.lineTo(r * Math.cos(a), r * Math.sin(a)); } g.stroke(); }
  // o miolo estampado em raios finos
  for (let i = 0; i < 180; i++) { const a = (i / 180) * TAU, k = 0.5 + 0.5 * Math.cos(2 * a - 1.2); g.globalAlpha = 0.05 + 0.1 * k; g.strokeStyle = i % 2 ? "#b8803c" : "#fffdf2"; g.lineWidth = 0.009; g.beginPath(); g.moveTo(0.09 * Math.cos(a), 0.09 * Math.sin(a)); g.lineTo(0.535 * Math.cos(a), 0.535 * Math.sin(a)); g.stroke(); }
  // o que sobrou da impressão de fábrica: dois fios e os minutos, comidos de tanto limpar
  g.strokeStyle = "#5a4a6a"; for (const [r, w] of [[0.945, 0.006], [0.885, 0.004], [0.565, 0.005]]) for (let i = 0; i < 120; i++) { g.globalAlpha = 0.18 + 0.5 * sm(0.25, 0.8, 0.5 + 0.5 * Math.sin(i * 0.23 + r * 40) * Math.cos(i * 0.11 + 1)); g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, (i / 120) * TAU, ((i + 1.05) / 120) * TAU); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.globalAlpha = 0.2 + 0.6 * sm(0.2, 0.8, 0.5 + 0.5 * Math.sin(i * 0.46 + 38) * Math.cos(i * 0.22 + 1)); g.lineWidth = i % 5 ? 0.007 : 0.014; const a = em(i / 5, 0.888), b = em(i / 5, 0.942); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  // as marquinhas pintadas à mão
  for (const h of [1, 2, 3, 5, 7, 8, 9, 10, 11]) { const s = h * 13.7, t = 0.2 * (rnd(s) - 0.5), a = em(h + t * 0.5, 0.835 + 0.02 * (rnd(s + 1) - 0.5)), b = em(h - t * 0.5, 0.655 + 0.04 * (rnd(s + 2) - 0.5)); pincel(g, a, b, h % 3 ? 0.058 : 0.08, ANIL, s); }
  { const [x, y] = em(10, 0.69); g.strokeStyle = ANIL; for (let i = 0; i < 9; i++) { g.globalAlpha = 0.16 * (1 - i / 10); g.lineWidth = 0.01; g.beginPath(); g.moveTo(x + 0.012 * i, y - 0.05 + 0.011 * i); g.lineTo(x + 0.1 + 0.02 * rnd(i), y - 0.02 + 0.012 * i); g.stroke(); } } // o dedo passou antes de secar
  { const [x, y] = em(8, 0.62); for (let i = 0; i < 7; i++) bolha(g, x + 0.09 * (rnd(i + 5) - 0.35), y + 0.09 * (rnd(i + 15) - 0.4), 0.003 + 0.007 * rnd(i + 25) ** 2, i, ANIL); } // e aqui respingou
  { const [x, y] = em(4, 0.745); g.save(); g.translate(x, y); g.rotate((4 / 12) * TAU + 0.08); g.globalAlpha = 1; g.fillStyle = ANIL; g.beginPath(); g.roundRect(-0.021, -0.07, 0.042, 0.14, 0.012); g.fill(); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bolha(g, a * 0.027, b * 0.073, 0.034, a + b * 3, ANIL); g.strokeStyle = "rgba(150,160,255,.4)"; g.lineWidth = 0.004; g.beginPath(); g.moveTo(-0.008, -0.06); g.lineTo(-0.006, 0.05); g.stroke(); g.restore(); }
  // a lua, no alto
  { const y = -0.765, p = "#2b3192"; bolha(g, 0, y, 0.158, 2, p); pinceladas(g, 0, y, 0.158, "#4048bd", 5); bolha(g, -0.012, y, 0.108, 4, "#ffdf66"); pinceladas(g, -0.012, y, 0.108, "#fff0a8", 9, 16); bolha(g, 0.046, y - 0.026, 0.086, 1, p); pinceladas(g, 0.046, y - 0.026, 0.086, "#4048bd", 15, 14);
    g.strokeStyle = "#7a4a10"; g.lineWidth = 0.009; g.beginPath(); g.arc(-0.071, y + 0.004, 0.018, 0.25, PI - 0.25); g.stroke(); g.beginPath(); g.arc(-0.05, y + 0.045, 0.014, 0.4, PI - 0.7); g.stroke(); g.fillStyle = "#ff9a7a"; g.globalAlpha = 0.8; g.beginPath(); g.arc(-0.079, y + 0.036, 0.012, 0, TAU); g.fill(); g.globalAlpha = 1; for (const [a, b, r] of [[0.07, -0.05, 0.017], [0.036, 0.022, 0.011], [0.1, 0.028, 0.009]]) { g.fillStyle = "#fff6d8"; g.beginPath(); for (let i = 0; i < 10; i++) { const w = (i / 10) * TAU + a * 9, k = i % 2 ? r * 0.42 : r; g.lineTo(a + k * Math.cos(w), y + b + k * Math.sin(w)); } g.fill(); } }
  // o sol nascendo, embaixo
  { const y = 0.765; bolha(g, 0, y, 0.158, 7, "#6cc6f5"); pinceladas(g, 0, y, 0.158, "#a9e2ff", 25); const h = y + 0.062; g.save(); g.beginPath(); g.rect(-0.3, y - 0.3, 0.6, 0.3 + 0.062); g.clip(); for (let i = -4; i <= 4; i++) { const w = i * 0.36 - PI / 2; pincel(g, [0.1 * Math.cos(w), h + 0.1 * Math.sin(w)], [(i % 2 ? 0.145 : 0.165) * Math.cos(w), h + (i % 2 ? 0.145 : 0.165) * Math.sin(w)], 0.024, "#ff7a1a", i + 70, "rgba(255,230,120,.6)"); } bolha(g, 0, h, 0.09, 3, "#ffb51c"); pinceladas(g, 0, h, 0.09, "#ffdb52", 33, 14);
    g.strokeStyle = "#8a3d0a"; g.lineWidth = 0.009; for (const k of [-1, 1]) { g.beginPath(); g.arc(k * 0.031, h - 0.04, 0.0135, PI + 0.2, -0.2); g.stroke(); } g.beginPath(); g.arc(0, h - 0.031, 0.015, 0.35, PI - 0.35); g.stroke(); g.fillStyle = "#ff6f4a"; g.globalAlpha = 0.75; for (const k of [-1, 1]) { g.beginPath(); g.arc(k * 0.055, h - 0.024, 0.012, 0, TAU); g.fill(); } g.restore();
    g.save(); g.beginPath(); g.arc(0, y, 0.158, 0, TAU); g.clip(); g.globalAlpha = 1; g.fillStyle = "#3fae5a"; g.beginPath(); g.moveTo(-0.2, h + 0.012); g.quadraticCurveTo(-0.08, h - 0.018, 0.02, h + 0.008); g.quadraticCurveTo(0.1, h + 0.022, 0.2, h - 0.006); g.lineTo(0.2, h + 0.2); g.lineTo(-0.2, h + 0.2); g.fill(); g.strokeStyle = "#7fd66a"; g.lineWidth = 0.007; for (let i = 0; i < 9; i++) { g.globalAlpha = 0.6; g.beginPath(); g.moveTo(-0.15 + 0.033 * i, h + 0.03); g.lineTo(-0.143 + 0.033 * i, h + 0.05 + 0.02 * rnd(i)); g.stroke(); } g.restore(); g.globalAlpha = 1; } });
/** chapa do mostrador: o miolo é estampado um nada mais fundo (os anéis da malha se juntam no degrau) */
const ANEIS = [0, 0.012, 0.0285, 0.0301, 0.0306, 0.0311, 0.0316, 0.032, 0.0325, 0.033, 0.0337, 0.043, RM];
const mostrador = () => geo("dp-disco", () => { const g = superficie("dp-disco", (u, v) => { const r = Math.max(ANEIS[Math.round(v * 12)], 1e-5); return no(r, PI + u * TAU, 0.0184 - 0.0007 * (1 - sm(0.0302, 0.0316, r)) + 0.0004 * gau(r - 0.0325, 0.0009)); }, 64, 12).clone(), p = g.attributes.position, w = g.attributes.uv; for (let i = 0; i < p.count; i++) w.setXY(i, 0.5 + p.getX(i) / (2 * RM), 0.5 + p.getY(i) / (2 * RM)); return g; });

const espelha = (m: XY[]): XY[] => [...m, ...m.slice().reverse().filter(([x]) => x < -1e-6).map(([x, y]): XY => [-x, y])];
const HORA = espelha([[-0.0019, -0.007], [-0.0021, 0.0045], [-0.0052, 0.0135], [-0.0049, 0.0185], [0, 0.0286]]), HORAf = espelha([[-0.0008, 0.0082], [-0.003, 0.0146], [-0.0027, 0.0182], [0, 0.0234]]);
const MIN = espelha([[-0.0017, -0.0085], [-0.0017, 0.005], [-0.0035, 0.0215], [-0.0031, 0.0262], [0, 0.035]]), MINf = espelha([[-0.0007, 0.0112], [-0.0019, 0.0222], [-0.0016, 0.026], [0, 0.031]]);
const Ponteiro: React.FC<{ pts: XY[]; furo: XY[]; a: number; z: number; d: number }> = ({ pts, furo, a, z, d }) => <group position={[0, 0, z]} rotation={[0, 0, -a]}>
  <Placa pts={pts} furos={[furo]} e={0.0011} ch={0.0004} rd={0.0009} m="metalPintado" c={LARA} o={{ m: 0.12, gasto: 0.2, lasca: 0, sob: "#ffd9a8", sem: d, r: [0.22, 0.42] }} />
  {/* a massinha que brilhava no escuro, já amarelada */}<Placa pts={furo} e={0.0005} ch={0.0001} rd={0.0005} m="cera" c="#e9f2b0" sh={false} />
  <Torn pts={[[d, -0.0007], [d, 0.0005], [d * 0.8, 0.0009], [0, 0.001]]} rd={0.0003} seg={32} r={[PI / 2, 0, 0]} m="metalPintado" c={LARA} o={{ m: 0.12, gasto: 0.2, lasca: 0, r: [0.22, 0.42] }} /></group>;

const Frente: React.FC<{ h: number; m: number; t: number; hora: number }> = ({ h, m, t, hora }) => { const seg = Math.floor(t), k = t - seg, sg = 37 + seg + (k < 0.16 ? 1 - Math.exp(-k * 40) * Math.cos(k * 90) - 1 : 0); return <>
  <P geo={mostrador()} m="louca" c="#ffffff" o={{ map: mostradorT(), m: 0.2, r: [0.24, 0.46], vz: [0.3, 0.22], gasto: 0, lasca: 0, varia: 0.04, sem: 0.3 }} sh={false} />
  {/* a parede de dentro, entre o mostrador e o vidro */}
  <Torn pts={[[0.0536, 0.0262], [0.0541, 0.0222], [0.0545, 0.0181]]} rd={0.0005} r={[PI / 2, 0, 0]} m="metalPintado" c="#ffe3a0" o={{ m: 0.2, gasto: 0, lasca: 0 }} sh={false} />
  {/* o ponteirinho do despertar aponta sempre para o sol */}
  <group rotation={[0, 0, -(hora / 12) * TAU]} position={[0, 0, 0.0194]}><Placa pts={espelha([[-0.0008, -0.004], [-0.0008, 0.0165], [-0.0025, 0.0165], [0, 0.0215]])} e={0.0007} ch={0.0002} rd={0.0003} m="latao" c="#d79a2c" o={{ m: 0.06 }} /></group>
  <Ponteiro pts={HORA} furo={HORAf} a={((h + m / 60) / 12) * TAU} z={0.0209} d={0.0047} />
  <Ponteiro pts={MIN} furo={MINf} a={(m / 60) * TAU} z={0.0227} d={0.004} />
  <group position={[0, 0, 0.0243]} rotation={[0, 0, -(sg / 60) * TAU]}><Fio pts={[[0, -0.013, 0], [0, 0.041, 0]]} d={0.0008} seg={2} m="metalPintado" c={VERM} o={{ gasto: 0, lasca: 0 }} /><Torn pts={[[0.0028, -0.0004], [0.0028, 0.0004], [0, 0.0005]]} rd={0.0002} seg={24} r={[PI / 2, 0, 0]} p={[0, -0.0125, 0]} m="metalPintado" c={VERM} o={{ gasto: 0, lasca: 0 }} /></group>
  <Torn pts={[[0.0026, 0.0228], [0.0026, 0.0254], [0.0018, 0.0262], [0, 0.0264]]} rd={0.0006} seg={32} r={[PI / 2, 0, 0]} m="latao" c={SINO} o={{ m: 0.06 }} />
  {/* o vidro bojudo, a luz da janela nele e o risco */}
  <P geo={casca("vidro", (_, v) => [v * RV, domo(v * RV)], 48, 6)} m="vidro" c="#eaf6ff" o={{ op: 0.05, sem: 0.77, r: [0.02, 0.09] }} sh={false} rs={false} ordem={4} />
  <mesh geometry={reflexo()} material={JANELA} renderOrder={5} />
  {RISCO.map(({ l, d, op }, i) => { const em = (sx: number, sai: number): V3[] => l.map(([x, y]) => [x + sx, y - sx * 0.5, domo(Math.hypot(x, y)) + sai]); return <React.Fragment key={i}><Fio pts={em(0.0005, -0.0002)} d={d} m="liso" c="#a9793a" o={{ op: 0.5, gasto: 0 }} sh={false} ordem={5} /><Fio pts={em(0, 0.0001)} d={d} m="liso" c="#ffffff" o={{ em: "#ffffff", ei: 0.3, gasto: 0, op }} sh={false} ordem={6} /></React.Fragment>; })}
  <P geo={aro()} m="aluminio" c={LATA} o={{ m: 0.16, r: [0.16, 0.4], gasto: 0.3, varia: 0.05 }} />
</>; };

// ---------------- os sinos, a alça, o martelo ----------------
const CUPULA: XY[] = [[0, 0.0236], [0.0046, 0.0234], [0.0074, 0.0226], ...Array.from({ length: 12 }, (_, i): XY => { const f = mix(1.24, 0.1, i / 11); return [0.0296 * Math.cos(f) ** 0.92, 0.0036 + 0.0188 * Math.sin(f)]; }), [0.0298, 0.0038], [0.0318, 0.0026], [0.0318, 0.0004], [0.0304, -0.0004], [0.0288, 0.002], ...Array.from({ length: 9 }, (_, i): XY => { const f = mix(0.1, 1.45, i / 8); return [0.0278 * Math.cos(f), 0.0038 + 0.0168 * Math.sin(f)]; })];
const pSino = perfil(CUPULA, 0.0012);
/** `amassa` = o sino da direita, que leva a pancada */
const sino = (amassa: boolean) => casca(`sino${amassa}`, (a, v) => { const [r, z] = pSino(v); let q = z - 0.0005 * (gau(r - 0.0205, 0.0006) + gau(r - 0.0188, 0.0006)) * (z > 0.012 ? 1 : 0), k = r; if (amassa) { const x = r * Math.sin(a) + 0.011, y = r * Math.cos(a) + 0.009, d = Math.hypot(x, y * 0.8); q -= 0.0034 * gau(d, 0.0072) * sm(0.004, 0.012, z) - 0.0005 * gau(d - 0.0125, 0.003) * sm(0.004, 0.012, z); k -= 0.0011 * gau(volta(a + 0.9), 0.35) * sm(0.012, 0.002, z); } return [k, q]; }, 64, 40);
/** do meio da caixa: o eixo do sino, para a direita (+1) ou esquerda (−1) */
const eixoS = (k: number, r: number, z = 0): V3 => no(r, k * AS, z);
const ALCA: V3[] = [eixoS(-1, 0.0992), [-0.0482, 0.0892, 0], [-0.034, 0.1005, 0], [-0.018, 0.1082, 0], [-0.004, 0.1106, 0.0004], [0.0085, 0.1086, 0.0008], [0.0205, 0.1084, 0.0006], [0.0345, 0.1018, 0.0003], [0.0485, 0.0896, 0], eixoS(1, 0.0992)];
const curvaA = new THREE.CatmullRomCurve3(ALCA.map((q) => new THREE.Vector3(...q)), false, "centripetal");
/** linha enrolada na alça de u0 a u1 */
const enrola = (k: string, u0: number, u1: number, n: number, r: number, s: number) => geo(`dp-linha${k}`, () => { const N = n * 10, L = Array.from({ length: N + 1 }, (_, i) => { const v = i / N, u = mix(u0, u1, v) + 0.0022 * Math.sin(v * 31 + s), c = curvaA.getPointAt(u), T = curvaA.getTangentAt(u), f = v * n * TAU + s, e = r + 0.0003 * Math.sin(v * 23 + s) + 0.0002 * rnd(Math.floor(v * n) + s); return new THREE.Vector3(c.x - T.y * e * Math.cos(f), c.y + T.x * e * Math.cos(f), c.z + e * Math.sin(f)); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), N, 0.00068, 6); });
const lacada = (y: number, rx: number, inc: number, s: number): V3[] => Array.from({ length: 12 }, (_, i) => { const f = (i / 12) * TAU; return [rx * Math.cos(f) - 0.0012, y + inc * Math.cos(f) + 0.0004 * Math.sin(3 * f + s), rx * 0.96 * Math.sin(f)]; });
const chiclete = () => geo("dp-chiclete", () => superficie("dp-chiclete", (u, v) => { const a = u * TAU, e = (v - 0.5) * PI, x = Math.sin(a) * Math.cos(e), y = Math.sin(e), z = Math.cos(a) * Math.cos(e), m = 1 + 0.12 * Math.sin(2 * a + 1) * Math.cos(e) + 0.06 * Math.sin(3 * a + 2 * e); let q = x * 0.0042 * m; const d = Math.hypot(y * 0.0062, z * 0.0092 - 0.0012); if (x > 0) q -= 0.0022 * (1 - sm(0.0036, 0.0046, d)) - 0.0004 * gau(d - 0.0052, 0.0007); return [q, y * 0.0066 * m, z * 0.0098 * m]; }, 32, 22));
const Sino: React.FC<{ k: 1 | -1; treme: number }> = ({ k, treme }) => { const d = k > 0; return <group position={eixoS(k, R)} rotation={[0, 0, -k * AS]}>
  {/* espiga com porca na lata */}
  <Porca l={0.0062} e={0.0034} r={[0, 0.3, 0]} p={[0, 0.0019, 0]} m="aluminio" c={LATA} o={{ m: 0.08, gasto: 0.3 }} />
  <Torn pts={[[0.0032, 0], [0.0032, 0.03]]} rd={0.0002} seg={20} m="aluminio" c="#d9dce0" o={{ m: 0.06 }} />
  <Torn pts={[[0.0062, 0.0035], [0.0066, 0.0045], [0.0052, 0.0062], [0.0036, 0.0066]]} rd={0.0006} seg={28} m="couro" c="#9a4a2c" o={{ m: 0.08 }} />
  <group position={[0, 0.0098, 0]} rotation={[treme * 0.05, 0, treme * 0.06]}>
    <P geo={sino(d)} r={[-PI / 2, 0, 0]} m="latao" c={d ? SINO : "#ffbe58"} o={{ m: 0.22, sem: d ? 0.2 : 0.65, r: [0.2, 0.46], gasto: 0.28, varia: 0.07, lado: THREE.DoubleSide }} /><Risco geo={sino(d)} r={[-PI / 2, 0, 0]} />
    {d ? null : <P geo={chiclete()} p={[0.0296, 0.0068, 0.0022]} r={[0.1, 0, 0.28]} m="cera" c="#ff78ad" o={{ m: 0.05, nf: 0.5, r: [0.3, 0.5] }} />}
  </group>
  {/* arruela, pé da alça e porca de chapéu */}
  <Placa pts={[[-0.0062, -0.0046], [-0.004, -0.0056], [0.0052, -0.0056], [0.0068, -0.0038], [0.0068, 0.0038], [0.0052, 0.0056], [-0.004, 0.0056], [-0.0062, 0.0046]].map(([x, y]): XY => [-k * x, y])} e={0.0017} ch={0.0005} rd={0.0016} r={[PI / 2, 0, 0]} p={[0, 0.0345, 0]} m="aluminio" c={LATA} o={{ m: 0.08 }} />
  <Porca l={0.0056} e={0.0036} r={[0, d ? 0.55 : 0.1, 0]} p={[0, 0.0371, 0]} m="aluminio" c={LATA} o={{ m: 0.08, gasto: 0.3 }} />
  <Torn pts={[[0.0044, 0.0386], [0.0043, 0.0402], [0.003, 0.0424], [0, 0.0432]]} rd={0.0016} seg={28} m="aluminio" c={LATA} o={{ m: 0.08, r: [0.16, 0.36] }} />
</group>; };

const cabecaM = () => geo("dp-martelo", () => new THREE.LatheGeometry(macio([[0, -0.0088], [0.0046, -0.0088], [0.0056, -0.0078], [0.0056, -0.005], [0.0048, -0.0042], [0.0048, 0.0042], [0.0056, 0.005], [0.0056, 0.0078], [0.0046, 0.0088], [0, 0.0088]], 0.0006).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), 26));
const Martelo: React.FC<{ g: number }> = ({ g }) => <>
  <Bloco s={[0.0152, 0.0012, 0.0056]} rd={0.0004} p={[0, R + 0.0015, 0]} m="borracha" c={ESCURO} sh={false} />
  <Placa pts={[[-0.0135, -0.0052], [0.0135, -0.0052], [0.0135, 0.0052], [-0.0135, 0.0052]]} furos={[[[-0.0076, -0.0024], [0.0076, -0.0024], [0.0076, 0.0024], [-0.0076, 0.0024]]]} e={0.0022} ch={0.0005} rd={0.0022} r={[-PI / 2, 0, 0]} p={[0, R + 0.0012, 0]} m="aluminio" c={LATA} o={{ m: 0.1, gasto: 0.3 }} />
  {([-1, 1] as const).map((k) => <Fenda key={k} p={[k * 0.0106, R + 0.0021, 0]} r={[-PI / 2, 0, 0]} d={0.0036} giro={k * 0.7} />)}
  <group position={[0, 0.051, 0]} rotation={[0, 0, -g]}>
    <Fio pts={[[0, 0, 0], [0.0004, 0.012, 0], [-0.0003, 0.0315, 0]]} d={0.0026} seg={12} m="aluminio" c="#d9dce0" o={{ m: 0.06 }} />
    <P geo={cabecaM()} p={[0, 0.0305, 0]} r={[0, 0, PI / 2]} m="metalPintado" c={VERM} o={{ m: 0.12, gasto: 0.34, lasca: 0.1, sob: "#d9dee6", r: [0.2, 0.42] }} /><Risco geo={cabecaM()} p={[0, 0.0305, 0]} r={[0, 0, PI / 2]} w={0.0026} />
    {/* as duas caras, no aço de tanto bater, e a ponta rebitada da haste */}
    {([-1, 1] as const).map((k) => <Torn key={k} pts={[[0.0044, 0], [0.004, 0.0005], [0, 0.0009]]} rd={0.0005} seg={28} p={[k * 0.0087, 0.0305, 0]} r={[0, 0, -k * (PI / 2)]} m="aluminio" c="#e6eaf0" o={{ m: 0.05, r: [0.16, 0.38] }} />)}
    <P geo={BOLA} s={[0.0022, 0.0054, 0.0062]} p={[-0.0094, 0.0301, 0.0004]} m="cera" c="#ff78ad" o={{ m: 0.05, r: [0.3, 0.5] }} />
    <P geo={MEIA} s={[0.0036, 0.0024, 0.0036]} p={[0, 0.0352, 0]} m="aluminio" c={LATA} o={{ m: 0.05 }} /></group></>;

const Alca: React.FC = () => <>
  <Fio pts={ALCA} d={0.0046} seg={52} m="aluminio" c={LATA} o={{ m: 0.1, r: [0.18, 0.44], gasto: 0.3 }} /><Risco geo={geo("dp-alca-c", () => new THREE.TubeGeometry(curvaA, 48, 0.0023, 10))} w={0.0028} />
  {/* a linha laranja da mãe: a alça soltou do pé da direita e ela amarrou os dois */}
  <P geo={enrola("a", 0.775, 0.955, 17, 0.0029, 0.4)} m="algodao" c={LARA} o={{ m: 0.02, sem: 0.4 }} />
  <P geo={enrola("b", 0.94, 0.8, 5, 0.0038, 2.1)} m="algodao" c="#ff9a35" o={{ m: 0.02, sem: 0.1 }} />
  <group position={eixoS(1, R)} rotation={[0, 0, -AS]}>
    {([[0.0342, 0.0066, 0.0012, 1], [0.0357, 0.0071, -0.0006, 3], [0.0333, 0.0073, 0.0022, 5]] as const).map(([y, r, i, s]) => <Fio key={s} fecha seg={36} pts={lacada(y, r, i, s)} d={0.00136} m="algodao" c={LARA} o={{ m: 0.02 }} />)}
    <P geo={BOLA} s={[0.0042, 0.0034, 0.0036]} p={[-0.0045, 0.036, 0.0078]} m="algodao" c="#ff9a35" o={{ m: 0.02 }} />
    <Fio pts={[[-0.0045, 0.036, 0.0085], [-0.0038, 0.0335, 0.0125], [-0.0015, 0.0275, 0.0166], [0.0008, 0.0232, 0.0196]]} d={0.0011} seg={16} m="algodao" c={LARA} o={{ m: 0.02 }} /><Fio pts={[[-0.0045, 0.036, 0.0085], [-0.0068, 0.0362, 0.0122], [-0.0094, 0.0335, 0.0152]]} d={0.0011} seg={14} m="algodao" c={LARA} o={{ m: 0.02 }} />
  </group></>;

// ---------------- o adesivo de raio ----------------
const adesivoT = () => desenho("dp-adesivo", 2, 2, 256, (q) => { const g = q as G2; g.fillStyle = "#fffaf0"; g.fillRect(-1, -1, 2, 2); g.fillStyle = "#2f62ea"; g.beginPath(); g.arc(0, 0, 0.84, 0, TAU); g.fill(); g.lineJoin = "round"; g.fillStyle = "#ffd42e"; g.strokeStyle = "#fffaf0"; g.lineWidth = 0.09; g.beginPath(); for (const [x, y] of [[0.16, -0.68], [-0.42, 0.1], [-0.06, 0.1], [-0.2, 0.68], [0.42, -0.14], [0.06, -0.14], [0.34, -0.68]]) g.lineTo(x, y); g.closePath(); g.stroke(); g.fill();
  // unha tentando tirar, e o encardido na beirada
  g.strokeStyle = "rgba(255,250,240,.75)"; for (let i = 0; i < 26; i++) { const x = -0.7 + 1.4 * rnd(i), y = 0.75 - 0.9 * rnd(i + 9) ** 2; g.lineWidth = 0.008 + 0.02 * rnd(i + 4); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.14 * rnd(i + 2), y - 0.05 - 0.1 * rnd(i + 3)); g.stroke(); } g.strokeStyle = "rgba(120,86,50,.35)"; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.985, 0, TAU); g.stroke(); });
const adesivo = () => geo("dp-adesivo", () => { const RA = 0.0122, a0 = 1.46, z0 = 0.0002, uv: number[] = [], NU = 40, NV = 12, g = superficie("dp-adesivo", (u, v) => { const f = u * TAU, up = RA * v * Math.cos(f), dir = RA * v * Math.sin(f), z = z0 - dir, a = a0 - up / R, p = v * Math.cos(f - 0.7), l = cl((p - 0.52) / 0.48); return no(rCaixa(a, z) + 0.00022 + 0.0052 * l * l, a + 0.05 * l * l, z + 0.0022 * l * l); }, NU, NV).clone(); for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const f = (i / NU) * TAU, v = j / NV; uv.push(0.5 + 0.5 * v * Math.sin(f), 0.5 + 0.5 * v * Math.cos(f)); } g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g; });

// ---------------- os pés ----------------
const perna = (fim: XY[]): XY[] => [[0.0086, -0.0015], [0.0086, 0.0018], [0.0066, 0.0032], [0.0046, 0.0052], [0.0042, 0.0105], [0.0052, 0.0152], ...fim];
const PERNA: XY[] = perna([[0.0058, 0.0166], [0.0046, 0.018], [0.0066, 0.0212], [0.0074, 0.0248], [0.0066, 0.0284], [0.004, 0.031], [0, 0.0318]]), TOCO: XY[] = perna([[0.0058, 0.0166], [0.0044, 0.018], [0.0046, 0.027], [0, 0.0272]]);
const cola = () => geo("dp-cola", () => superficie("dp-cola", (u, v) => { const a = u * TAU, e = (v - 0.5) * PI, m = 1 + 0.09 * Math.sin(3 * a + 0.6) + 0.05 * Math.sin(5 * a + 2) * Math.cos(e); return [0.0082 * m * Math.sin(a) * Math.cos(e), 0.0046 * Math.sin(e), 0.0078 * m * Math.cos(a) * Math.cos(e)]; }, 24, 12));
const Pes: React.FC = () => <>
  {([-1, 1] as const).map((k) => <group key={k} position={no(R - 0.0002, k * (PI - AP), 0.004)} rotation={[0, 0, -k * (PI - AP)]}><Torn pts={k < 0 ? PERNA : TOCO} rd={0.0014} seg={28} m="aluminio" c={LATA} o={{ m: 0.1, r: [0.16, 0.42], gasto: 0.3, sem: k * 0.3 + 0.4 }} /><Risco geo={geo(`dp-pe${k}`, () => new THREE.LatheGeometry((k < 0 ? PERNA : TOCO).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), 20))} w={0.0026} /></group>)}
  {/* o arame de trás, com ponteira de borracha */}
  <Fio pts={[[0.012, -0.0565, -0.021], [0.0105, -0.066, -0.026], [0.008, -0.0825, -0.0325], [-0.008, -0.0825, -0.0325], [-0.0105, -0.066, -0.026], [-0.012, -0.0565, -0.021]]} d={0.0034} seg={48} m="aluminio" c="#d9dce0" o={{ m: 0.08 }} /><Fio pts={[[0.0062, -0.0826, -0.0326], [-0.0062, -0.0826, -0.0326]]} d={0.0048} seg={8} m="borracha" c="#3b3350" o={{ m: 0.08 }} />
  {/* o botão do casaco azul-claro da Lia, colado com cola quente no lugar do pé que o Quase levou */}
  <group position={[0.0478, -CY, 0.0062]} rotation={[0, 0.5, 0]}>
    <Torn pts={[[0, 0.0001], [0.0112, 0.0001], [0.0124, 0.0012], [0.0124, 0.0032], [0.0114, 0.0044], [0.0098, 0.0042], [0.0088, 0.003], [0, 0.0028]]} rd={0.0008} seg={44} m="plasticoBrilho" c={LIA} o={{ m: 0.08, gasto: 0.25 }} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <Torn key={`${a}${b}`} pts={[[0.0014, 0], [0.0013, 0.0002], [0, 0.0002]]} rd={0} seg={12} p={[a * 0.0031, 0.0028, b * 0.0031 + 0.0038]} m="borracha" c="#0d4f74" sh={false} />)}
    <Risco geo={geo("dp-botao-c", () => new THREE.LatheGeometry([[0, 0], [0.0108, 0], [0.0122, 0.0008], [0.0126, 0.0022], [0.0122, 0.0036], [0.0108, 0.0044], [0, 0.0044]].map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-5), y)), 28))} w={0.0026} />
    <P geo={cola()} p={[-0.0014, 0.0048, -0.0034]} m="cera" c="#f6ecd2" o={{ m: 0.06, r: [0.2, 0.36] }} /><Fio pts={[[0.0046, 0.0062, 0.0012], [0.0066, 0.005, 0.0052], [0.0072, 0.0036, 0.0084]]} d={0.0021} seg={12} m="cera" c="#f6ecd2" o={{ m: 0.06, r: [0.2, 0.36] }} /></group></>;

// ---------------- a tampa de trás ----------------
const pTampa = perfil([[0.0612, -0.0212], [0.0606, -0.0236], [0.0585, -0.0246], [0.0522, -0.0246], [0.0506, -0.0274], [0.0482, -0.0282], [0.031, -0.0282], [0.0296, -0.0272], [0, -0.0272]], 0.0012);
/** a queda: um fundo no canto, com dois arranhões */
const fundoT = (x: number, y: number) => { const d = Math.hypot(x + 0.0335, y + 0.0225); return 0.0042 * gau(d, 0.0135) - 0.0005 * gau(d - 0.021, 0.006); };
const tampa = () => casca("tampa", (a, v) => { const [r, z] = pTampa(v); return [r, z + fundoT(r * Math.sin(a), r * Math.cos(a)) * sm(0.058, 0.05, r)]; }, 68, 33, (u) => u - (0.6 / TAU) * (Math.sin(TAU * (u - 0.156)) + Math.sin(TAU * 0.156)));
const rosca = (a: number, b: number, r: number): XY[] => { const n = Math.round((b - a) / 0.0011); return [[r * 0.82, a], ...Array.from({ length: n }, (_, i): XY[] => [[r, a + (i + 0.3) * 0.0011], [r * 0.84, a + (i + 0.8) * 0.0011]]).flat(), [r * 0.6, b], [0, b]]; };
/** serrilhado do botãozinho de acertar */
const botao = () => casca("botao", (a, v) => { const p = perfilB(v); return [p[0] - 0.0006 * (0.5 - 0.5 * Math.cos(a * 18)) * sm(0.0034, 0.0044, p[0]) * sm(0.0006, 0.0014, p[1]) * sm(0.0066, 0.0056, p[1]), p[1]]; }, 72, 9), perfilB = perfil([[0, 0.0068], [0.0036, 0.0068], [0.0052, 0.0058], [0.0052, 0.0008], [0.0044, 0], [0.002, 0]], 0.0007);
const setaPts = (r: number, a0: number, a1: number, n = 14): V3[] => Array.from({ length: n + 1 }, (_, i) => { const a = mix(a0, a1, i / n); return [r * Math.sin(a), r * Math.cos(a), 0]; });
const Seta: React.FC<{ x: number; y: number; k: 1 | -1; c: string }> = ({ x, y, k, c }) => { const f = k * 0.85; return <group position={[x, y, 0.0279]}><Fio pts={setaPts(0.0116, -f, f)} d={0.0013} seg={24} m="metalPintado" c={c} o={{ m: 0.08, gasto: 0.3, sob: "#c9ced6" }} sh={false} /><Placa pts={[[-0.0026, -0.0004], [0.0026, -0.0004], [0, 0.0046]]} e={0.0012} ch={0.0003} rd={0.0004} p={[0.0116 * Math.sin(f), 0.0116 * Math.cos(f), 0]} r={[0, 0, -f - k * (PI / 2)]} m="metalPintado" c={c} o={{ m: 0.08, gasto: 0.3, sob: "#c9ced6" }} sh={false} /></group>; };

/** tudo desenhado de frente para quem olha de costas: +z = para fora, +x = direita de quem está atrás */
const Costas: React.FC<{ corda: number; liga: number }> = ({ corda, liga }) => { const Z = 0.0272, ar = { m: 0.1, r: [0.18, 0.42] as [number, number], gasto: 0.3 }; return <>
  {/* falta um parafuso: a tampa abre um nada daquele lado */}
  <group rotation={[0.012, 0.014, 0]}><P geo={tampa()} m="aluminio" c="#e0e2e4" o={{ m: 0.2, r: [0.26, 0.5], gasto: 0.3, mancha: 1, varia: 0.12, sem: 0.55 }} />
  {([[[-0.0292, -0.0135], [-0.034, -0.0192], [-0.0372, -0.0248]], [[-0.0322, -0.0118], [-0.0352, -0.0158], [-0.0376, -0.0196]]] as XY[][]).map((l, i) => <Fio key={i} pts={l.map(([x, y]): V3 => [x, y, -0.02825 + fundoT(x, y)])} d={i ? 0.00034 : 0.0005} m="liso" c="#ffffff" o={{ gasto: 0, op: 0.8 }} sh={false} />)}
  <group rotation={[0, PI, 0]}>
    {([[-0.62, 0.3], [PI, 1.2]] as const).map(([a, g], i) => <Fenda key={i} p={no(0.0554, a, 0.0245)} d={0.0078} giro={g} m={i ? "latao" : "aluminio"} c={i ? SINO : "#eceef0"} />)}
    <Torn pts={[[0.0036, 0], [0.0036, 0.0004], [0.0026, 0.0006], [0.0024, 0.0001]]} rd={0.0002} seg={24} r={[PI / 2, 0, 0]} p={no(0.0554, 0.62, 0.0245)} m="aluminio" c="#e6eaf0" o={{ m: 0.06 }} /><P geo={DISCO} s={[0.005, 0.0006, 0.005]} r={[PI / 2, 0, 0]} p={no(0.0554, 0.62, 0.0246)} m="borracha" c={ESCURO} sh={false} />
    {/* por onde sai o som */}
    {[-2, -1, 0, 1, 2].map((i) => <Bloco key={i} s={[0.0024, 0.0095 - 0.0012 * Math.abs(i), 0.0007]} rd={0.0003} p={no(0.0402, PI + i * 0.135, 0.0282)} r={[0, 0, -i * 0.135]} m="borracha" c={ESCURO} sh={false} />)}
    {/* a alavanca de ligar: rasgo em arco, sol de um lado, lua do outro */}
    <Fio pts={setaPts(0.0395, -0.3, 0.3)} d={0.0034} seg={20} p={[0, 0, 0.0274]} m="borracha" c={ESCURO} sh={false} />
    {([[-0.44, "#ffb01c"], [0.44, ANIL]] as const).map(([a, c]) => <P key={c} geo={MEIA} s={[0.0046, 0.0014, 0.0046]} r={[PI / 2, 0, 0]} p={no(0.0395, a, 0.0281)} m="metalPintado" c={c} o={{ m: 0.06, gasto: 0.3 }} sh={false} />)}
    <group rotation={[0, 0, mix(-0.24, 0.24, liga)]}><Bloco s={[0.0032, 0.0062, 0.0062]} rd={0.0008} p={[0, 0.0395, 0.0302]} m="aluminio" c={LATA} o={ar} /><P geo={BOLA} s={[0.0066, 0.0066, 0.0056]} p={[0, 0.0395, 0.0342]} m="plasticoBrilho" c={VERM} o={{ m: 0.06 }} /></group>
    {/* a chave borboleta do despertar: gira sozinha enquanto ele toca */}
    <Seta x={-0.0188} y={0.006} k={-1} c={VERM} /><Seta x={0.0188} y={0.006} k={1} c="#2f62ea" />
    <group position={[-0.0188, 0.006, Z]}><Torn pts={[[0.0062, 0], [0.0062, 0.0014], [0.0046, 0.002], [0.0032, 0.0022], [0.0032, 0.0072]]} rd={0.0005} seg={32} r={[PI / 2, 0, 0]} m="latao" c={SINO} o={{ m: 0.08 }} />
      <group position={[0, 0, 0.0108]} rotation={[0, 0, 0.35 - corda]}>{([-1, 1] as const).map((k) => <Torn key={k} pts={[[0.0036, 0], [0.0042, 0.0013], [0.0068, 0.0013], [0.0076, 0], [0.0068, -0.0013], [0.0042, -0.0013], [0.0036, 0]]} rd={0.0005} seg={30} s={[1.12, 1, 1]} p={[k * 0.0098, 0, 0]} r={[PI / 2 + k * 0.12, 0, 0]} m="latao" c={SINO} o={{ m: 0.1, r: [0.14, 0.4], gasto: 0.3, lado: THREE.DoubleSide }} />)}<Torn pts={[[0.0036, -0.0046], [0.0042, -0.0028], [0.0042, 0.0028], [0.0032, 0.004], [0, 0.0044]]} rd={0.0008} seg={32} r={[PI / 2, 0, 0]} m="latao" c={SINO} o={{ m: 0.1 }} /></group></group>
    {/* a do relógio sumiu: agora é uma porca */}
    <group position={[0.0188, 0.006, Z]}><Torn pts={rosca(0, 0.0128, 0.0033)} rd={0} seg={20} r={[PI / 2, 0, 0]} m="aluminio" c="#c9ced6" o={{ m: 0.06 }} /><group rotation={[0.07, -0.05, 0.25]}><Porca l={0.0088} e={0.0058} f={0.0032} r={[PI / 2, 0, 0]} p={[0, 0, 0.0066]} m="ferro" c="#8f8a94" o={{ m: 0.1, sob: "#d9dee6", gasto: 0.5, r: [0.34, 0.6] }} /></group><Torn pts={[[0.0078, 0], [0.0078, 0.0011], [0.0036, 0.0012]]} rd={0.0003} seg={32} r={[PI / 2, 0, 0]} m="cobre" c="#d98a5a" o={{ m: 0.08 }} /></group>
    {([[-0.0108, -0.0172, 0.4], [0.0108, -0.0172, 1.1]] as const).map(([x, y, g]) => <P key={x} geo={botao()} p={[x, y, Z]} r={[0, 0, g]} m="latao" c={SINO} o={{ m: 0.08, r: [0.18, 0.44] }} />)}
  </group></group></>; };

/** o despertador de corda da casa. Origem no chão entre os dois pés, frente para +z; caixa de 0,13 com o meio em y = 0,085, 0,20 de altura */
export const DespertadorNovo: React.FC<{ p?: V3; r?: V3; s?: number; /** hora marcada */ h?: number; m?: number; /** segundos do filme (ponteiro fino e tremida) */ t?: number; /** 0 quieto .. 1 tocando (martelo entre os sinos, corpo pulando) */ toca?: number; /** 0..1 a mão em cima: sinos calados, corpo achatado */ aperta?: number; /** hora de despertar (o ponteirinho de latão) */ hora?: number }> = ({ p, r, s = 1, h = 6, m = 0, t = 0, toca = 0, aperta = 0, hora = 6 }) => { const mao = React.useContext(Gente);
  const k = cl(toca) * (1 - cl(aperta)), q = cl(aperta), o = Math.sin(t * TAU * 9.3), bate = Math.sign(o) * Math.abs(o) ** 0.45, vira = k * 0.075 * Math.sin(t * TAU * 4.1), pulo = k * 0.0075 * Math.abs(Math.sin(t * TAU * 4.1 + 0.9)), treme = k * Math.sin(t * TAU * 11.7);
  return <group position={p} rotation={r} scale={s}><group position={[0.0025 * k * Math.sin(t * TAU * 3.1), pulo + 0.046 * Math.abs(Math.sin(vira)), 0]} rotation={[0, 0.05 * k * Math.sin(t * TAU * 2.3), vira]} scale={[1 + 0.03 * q, 1 - 0.07 * q, 1 + 0.03 * q]}><group position={[0, CY, 0]}>
    <NaMinhaMao.Provider value={mao}><Gente.Provider value={false}>
      <Risco geo={geo("dp-casco", () => new THREE.CylinderGeometry(0.0656, 0.0656, 0.05, 72).rotateX(PI / 2))} />
      <P geo={caixa()} m="esmalte" c={AMAR} o={{ m: 0.34, gasto: 0.28, lasca: 0, sob: "#8a4a24", varia: 0.06, r: [0.1, 0.32], sem: 0.17 }} />
      {/* a emenda da folha de lata, embaixo */}
      <Bloco s={[0.007, 0.0014, 0.037]} rd={0.0006} p={[0, -R - 0.0008, 0]} m="esmalte" c="#f2b221" o={{ gasto: 0.2, lasca: 0 }} />
      {LASCAS.map(([a, z, la, lz], i) => <React.Fragment key={i}><P geo={falha(`p${i}`, a, z, la * 1.1 + 0.00025, lz * 1.1 + 0.00025, i * 1.7, 0.00009)} m="liso" c={i % 3 ? "#b8651f" : "#8f4a20"} o={{ gasto: 0 }} sh={false} /><P geo={falha(`d${i}`, a, z, la, lz, i * 1.7, 0.00017)} m="aluminio" c="#dfe2e6" o={{ m: 0.1, r: [0.3, 0.55], gasto: 0.2 }} sh={false} /></React.Fragment>)}
      <P geo={adesivo()} m="plasticoBrilho" c="#ffffff" o={{ map: adesivoT(), m: 0.08, gasto: 0, lasca: 0, lado: THREE.DoubleSide }} />
      <Frente h={h} m={m} t={t} hora={hora} />
      <Costas corda={k * t * 2.2} liga={1 - cl(aperta)} />
      <Pes />
      <Sino k={-1} treme={treme} /><Sino k={1} treme={-treme} />
      <Martelo g={k > 0.01 ? 0.37 * bate * Math.min(1, k * 1.6) : 0.1} />
      <Alca />
    </Gente.Provider></NaMinhaMao.Provider>
  </group></group></group>; };
