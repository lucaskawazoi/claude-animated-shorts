// O MICROFONE da festa da escola (e da praça, e da mão do repórter). Medidas em metros.
//   <Microfone p={[0, 0.6, 1.05]} h={1.1} />            no pé: base em y = 0, `h` = altura do meio do globo, `ry` = giro
//   <Microfone semPe p={mao} r={[0.4, 0, 0.2]} />       só a cabeça, origem no meio do cabo, globo para +y (0.115 m acima)
// Quem fala fica em −z, de frente para a plateia (+z): o globo se inclina para ele (`incl`, rad, a partir da vertical). `treme` = tombo de agora em rad (quem anima passa o seno).
import React from "react";
import * as THREE from "three";
import { V3, PI, mix, rnd, sm } from "../../v4/num";
import { Traco, desenho, inkM, useTubo } from "../../v4/malha";
import { Copias, P, PP, geo, macio, superficie } from "../formas";
import { Gente } from "../arte";
import { mat } from "../materia";
import { chanfro } from "../casa/leves";

// As mesmas formas de `formas.tsx`, com menos malha (aqui são muitas e pequenas): mesma assinatura.
/** torneado leve: `seg` lados, `n` passos em cada quina */
export const Torno: React.FC<PP & { pts: [number, number][]; rd?: number; seg?: number; n?: number }> = ({ pts, rd = 0.003, seg = 28, n = 1, ...x }) => <P geo={geo(`tl${pts}|${rd}|${seg}|${n}`, () => new THREE.LatheGeometry((rd ? macio(pts, rd, n) : pts).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg))} {...x} />;
/** recorte com espessura, de normal limpa: ponta repetida ou alinhada no contorno dava triângulo sem área, e o acabamento da cena o transformava em quadradinho branco */
export const recorte = (f: THREE.Shape, depth: number, ch: number, n = 1, off = -ch) => { const g = new THREE.ExtrudeGeometry(f, { depth, bevelEnabled: ch > 0, bevelSize: ch, bevelThickness: ch, bevelOffset: off, bevelSegments: n }), N = g.attributes.normal, Z = g.attributes.position, tampa = g.groups[0]; for (let i = 0; i < N.count; i++) { if (tampa && i < tampa.start + tampa.count) N.setXYZ(i, 0, 0, Z.getZ(i) > depth / 2 ? 1 : -1); else if (N.getX(i) ** 2 + N.getY(i) ** 2 + N.getZ(i) ** 2 < 0.5) N.setXYZ(i, 0, 1, 0); } g.clearGroups(); return g; };
/** chapa recortada leve: um chanfro só */
export const Chapa: React.FC<PP & { pts: [number, number][]; e: number; ch?: number; rd?: number; furos?: [number, number][][] }> = ({ pts, e, ch = 0.003, rd = 0.006, furos = [], ...x }) => <P geo={geo(`cl${pts}|${e}|${ch}|${rd}|${furos.join("/")}`, () => { const f = new THREE.Shape(); (rd ? macio(pts, rd, 1, true) : pts).forEach(([a, b], i) => (i ? f.lineTo(a, b) : f.moveTo(a, b))); f.closePath(); furos.forEach((q) => f.holes.push(new THREE.Path(q.map(([a, b]) => new THREE.Vector2(a, b))))); const g = recorte(f, Math.max(1e-4, e - 2 * ch), ch); g.translate(0, 0, -(e - 2 * ch) / 2); return g; })} {...x} />;
/** fio, barbante, gancho: tubo de sete lados */
export const Fio: React.FC<PP & { pts: V3[]; d: number; seg?: number; m2?: number }> = ({ pts, d, seg = 32, m2 = 7, ...x }) => <P geo={geo(`fl${pts}|${d}|${seg}|${m2}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, "centripetal"), seg, d / 2, m2))} {...x} />;
/** bolinha leve (miolo, nó, cabeça de prego): `n` lados, `m` anéis */
export const bola = (n = 14, m = 9) => geo(`tl-bola${n}|${m}`, () => new THREE.SphereGeometry(0.5, n, m));
/** pino de `n` lados */
const cil = (n: number) => geo(`mic-cil${n}`, () => new THREE.CylinderGeometry(0.5, 0.5, 1, n));
const Parafuso: React.FC<{ p: V3; r?: V3; d: number; m?: "aluminio" | "ferro"; c?: string; giro: number }> = ({ p, r, d, m = "aluminio", c = "#c9ced6", giro }) => <group position={p} rotation={r}><P geo={bola(10, 5)} s={[d, d, d * 0.5]} m={m} c={c} o={{ m: 0.1 }} traco={false} /><mesh position={[0, 0, d * 0.24]} rotation={[0, 0, giro]}><boxGeometry args={[d * 0.8, d * 0.14, d * 0.06]} /><meshBasicMaterial color="#241f33" /></mesh></group>;
/** caixinha chanfrada leve (as daqui têm milímetros) */
const Caixa: React.FC<Omit<PP, "s"> & { s: V3; rd?: number }> = ({ s, rd = 0.002, ...x }) => <P geo={geo(`mic-cx${s.map((v) => v.toFixed(4))}|${rd}`, () => chanfro(s, Math.min(rd, ...s.map((v) => v / 2 - 1e-5))))} {...x} />;
const nrm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** muitos araminhos numa geometria só: cada caminho é uma lista de [ponto, para fora] */
export const arames = (L: [V3, V3][][], r: number, m = 4) => { const pos: number[] = [], nor: number[] = [], ix: number[] = [], T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3();
  for (const c of L) { if (c.length < 2) continue; const v0 = pos.length / 3; c.forEach(([q, f], i) => { const a = c[Math.max(0, i - 1)][0], b = c[Math.min(c.length - 1, i + 1)][0]; T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); N.set(...f).addScaledVector(T, -T.dot(N.set(...f))).normalize(); B.crossVectors(T, N);
      for (let j = 0; j < m; j++) { const w = (j / m) * 2 * PI, ca = Math.cos(w), sa = Math.sin(w), x = N.x * ca + B.x * sa, y = N.y * ca + B.y * sa, z = N.z * ca + B.z * sa; pos.push(q[0] + x * r, q[1] + y * r, q[2] + z * r); nor.push(x, y, z); } });
    for (let i = 0; i < c.length - 1; i++) for (let j = 0; j < m; j++) { const a = v0 + i * m + j, b = v0 + i * m + ((j + 1) % m); ix.push(a, b, a + m, b, b + m, a + m); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(ix); return g; };

// ---------------- a cabeça (origem no meio do cabo, globo para +y) ----------------
const RG = 0.04, C: V3 = [0, 0.115, 0], AMASSO = nrm([0.74, 0.5, 0.52]);
/** a queda: um lado do globo entrou */
const queda = (q: V3, L = 0.0315): V3 => { const e = dot([q[0] - C[0], q[1] - C[1], q[2] - C[2]], AMASSO) - L; if (e <= 0) return q; const k = e * 0.86 + 0.0042 * sm(0.001, 0.007, e); return [q[0] - AMASSO[0] * k, q[1] - AMASSO[1] * k, q[2] - AMASSO[2] * k]; };
const fora = (q: V3): V3 => nrm([q[0] - C[0], (q[1] - C[1]) * 0.9, q[2] - C[2]]);
const cima = (a: number, b: number, k = 1): V3 => { const R = Math.hypot(a, b) || 1e-6, th = Math.min(R, 1) * PI * 0.5; return [(a / R) * Math.sin(th) * RG * k, 0.1185 + Math.cos(th) * 0.0385 * k, (b / R) * Math.sin(th) * RG * k]; };
const lado = (fi: number, s: number, k = 1): V3 => { const r = (0.0275 + 0.0125 * Math.sin(s * PI * 0.5)) * k; return [r * Math.sin(fi), mix(0.083, 0.1125, s), r * Math.cos(fi)]; };
/** batom: dois beijos de tela, um de quem canta (−z) e um de quem virou para a turma */
const BATOM: [V3, number][] = [[nrm([-0.12, 0.55, -0.83]), 1], [nrm([-0.34, 0.72, 0.6]), 0.72]];
const labio = (q: V3) => { const d = fora(q); for (const [c, f] of BATOM) { const X = nrm([c[2], 0, -c[0]]), Y: V3 = [c[1] * X[2] - c[2] * X[1], c[2] * X[0] - c[0] * X[2], c[0] * X[1] - c[1] * X[0]]; if (dot(d, c) < 0.4) continue; const x = dot(d, X) / (0.62 * f), y = dot(d, Y) / (0.36 * f), j = (rnd(q[0] * 9100 + q[1] * 5300 + q[2] * 7700) - 0.5) * 0.85; if (x * x + y * y + j < 0.7 && Math.abs(y + 0.1 * Math.cos(x * 5)) > 0.13 + 0.1 * x * x) return f === 1 ? 1 : 2; } return 0; };
const NF = 13, NV = 46, NA = 6, EPS = 0.00085;
const trama = (): [V3, V3][][] => { const L: [V3, V3][][] = [], pt = (q: V3, e: number): [V3, V3] => { const d = queda(q), n = fora(q); return [[d[0] + n[0] * e, d[1] + n[1] * e, d[2] + n[2] * e], n]; };
  for (let fam = 0; fam < 2; fam++) for (let i = -NF + 1; i < NF; i++) { const a = i / NF, m = Math.sqrt(1 - a * a), c: [V3, V3][] = [], v = (b: number) => { const e = EPS * Math.cos(PI * (b * NF + i)) * (fam ? -1 : 1); c.push(pt(fam ? cima(b, a) : cima(a, b), e)); }; v(-m); for (let k = Math.ceil(-m * NF * 2 + 0.3); k <= m * NF * 2 - 0.3; k++) v(k / NF / 2); v(m); L.push(c); }
  for (let i = 0; i <= NA; i++) { const c: [V3, V3][] = []; for (let k = 0; k <= NV * 2; k++) c.push(pt(lado((k / NV) * PI, (i + 0.15) / (NA + 0.3)), EPS * Math.cos((k * PI) / 2 + i * PI) * (k % 2 ? 0 : 1))); L.push(c); }
  for (let j = 0; j < NV; j++) { const c: [V3, V3][] = []; for (let k = 0; k <= NA * 2; k++) c.push(pt(lado((j / NV) * 2 * PI, (k / 2 + 0.15) / (NA + 0.3)), -EPS * Math.cos(j * PI + (k * PI) / 2) * (k % 2 ? 0 : 1))); L.push(c); }
  return L; };
/** separa a trama em pedaços limpos e pedaços com batom */
const pedacos = (cor: number) => { const out: [V3, V3][][] = []; for (const c of trama()) { let r: [V3, V3][] = []; for (let i = 0; i < c.length - 1; i++) { const m: V3 = [(c[i][0][0] + c[i + 1][0][0]) / 2, (c[i][0][1] + c[i + 1][0][1]) / 2, (c[i][0][2] + c[i + 1][0][2]) / 2]; if (labio(m) === cor) { if (!r.length) r.push(c[i]); r.push(c[i + 1]); } else if (r.length) { out.push(r); r = []; } } if (r.length) out.push(r); } return out; };
/** torneado que levou a mesma queda da tela */
const tornoCaido = (k: string, pts: [number, number][], seg = 48, L = 0.0315) => geo(`mic-t${k}`, () => { const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...queda([a.getX(i), a.getY(i), a.getZ(i)], L)); g.computeVertexNormals(); return g; });

const CORPO: [number, number][] = [[0, -0.09], [0.0148, -0.09], [0.0164, -0.086], [0.0172, -0.055], [0.0192, 0.005], [0.0218, 0.05], [0.0262, 0.0705], [0.0262, 0.0735], [0, 0.0735]];
const raioC = (y: number) => { for (let i = 2; i < 7; i++) if (y <= CORPO[i][1]) return mix(CORPO[i - 1][0], CORPO[i][0], Math.max(0, (y - CORPO[i - 1][1]) / (CORPO[i][1] - CORPO[i - 1][1]))); return 0.0262; };
/** remendo colado no corpo: centro (giro, altura), tamanho em metros; `arr` arredonda o canto; `sobe` = quanto descola (x, y em −1..1) */
const colado = (k: string, fi: number, y0: number, L: number, A: number, off: number, e = 0, arr = 0, sobe?: (x: number, y: number) => number, n = 9) => superficie(`mic-c${k}`, (u, v) => { const X = u * 2 - 1, Y = v * 2 - 1, x = X * (1 - arr * Y * Y * 0.5), y = Y * (1 - arr * X * X * 0.5), yy = y0 + (y * A) / 2, r0 = raioC(yy), a = fi + (x * L) / 2 / r0, r = r0 + off + (sobe?.(X, Y) ?? 0); return [r * Math.sin(a), yy, r * Math.cos(a)]; }, n, n, e);
const estrela = (g: CanvasRenderingContext2D, R: number, gira = 0) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI - PI / 2 + gira, r = i % 2 ? R * 0.52 : R; g[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); } g.closePath(); };
const adesivo = () => desenho("mic-estrela", 1, 1, 380, (g) => { g.save(); g.lineJoin = "round"; g.fillStyle = g.strokeStyle = "#fff8ea"; estrela(g, 0.36, 0.16); g.lineWidth = 0.13; g.fill(); g.stroke(); g.fillStyle = g.strokeStyle = "#ffc52e"; estrela(g, 0.33, 0.16); g.lineWidth = 0.05; g.fill(); g.stroke();
  g.globalAlpha = 0.5; g.fillStyle = "#fff2a8"; g.beginPath(); g.ellipse(-0.1, -0.13, 0.09, 0.045, -0.6, 0, 7); g.fill(); g.globalAlpha = 0.35; g.strokeStyle = "#b9761a"; g.lineWidth = 0.008; for (let i = 0; i < 9; i++) { const x = rnd(i * 3.1) * 0.7 - 0.4, y = rnd(i * 5.7) * 0.6 - 0.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.13 * (rnd(i * 7.7) - 0.3), y + 0.11 * (rnd(i * 2.3) - 0.5)); g.stroke(); } g.globalAlpha = 1;
  // o rasgo: a tinta saiu, ficou a fibra branca, e o resto foi embora
  const B = (o: number) => { g.beginPath(); g.moveTo(0.6, -0.6); for (let i = 0; i <= 16; i++) { const t = i / 16; g.lineTo(0.02 + o + 0.24 * t + 0.05 * (rnd(i * 4.3 + 1) - 0.5), -0.55 + t * 1.1); } g.lineTo(0.7, 0.6); g.closePath(); }; g.globalCompositeOperation = "source-atop"; g.fillStyle = "#fffdf6"; B(-0.055); g.fill(); g.globalCompositeOperation = "destination-out"; B(0); g.fill(); g.restore(); });
const cola = () => desenho("mic-cola", 1, 1, 256, (g) => { g.fillStyle = "rgba(214,204,214,.34)"; g.strokeStyle = "rgba(120,96,92,.75)"; g.lineWidth = 0.035; estrela(g, 0.38, 0.16); g.fill(); g.stroke(); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${i % 2 ? "240,232,220" : "110,90,88"},.55)`; g.beginPath(); g.arc(0.08 + 0.32 * rnd(i * 3.3), 0.62 * (rnd(i * 6.1) - 0.5), 0.006 + 0.014 * rnd(i * 9.7), 0, 7); g.fill(); } });
/** o material de um decalque: transparente e puxado para a frente do que está embaixo */
export const decalque = (m: Parameters<typeof mat>[0], map: THREE.Texture, o: Parameters<typeof mat>[2] = {}) => { const M = mat(m, "#ffffff", { op: 1, gasto: 0, lasca: 0, map, ...o }); M.polygonOffset = true; M.polygonOffsetFactor = -2; M.polygonOffsetUnits = -6; return M; };

const PRETO = "#2c2a3c", CROMO = "#dfe3ee", FI_CH = 1.38;
/** o contorno do globo na mão: a forma inteira, sem o amassado (que dobraria o traço para dentro) */
const Silhueta: React.FC = () => { const mao = React.useContext(Gente), w = React.useContext(Traco); return mao ? <mesh geometry={geo("mic-silh", () => new THREE.LatheGeometry(([[0.0262, 0.074], [0.029, 0.08], [0.0325, 0.093], [0.0375, 0.104], [0.04, 0.115], [0.0382, 0.13], [0.031, 0.144], [0.018, 0.1535], [0.0001, 0.157]] as [number, number][]).map(([a, b]) => new THREE.Vector2(a, b)), 40))} material={inkM(w * 0.8)} /> : null; };
/** só a cabeça: corpo, aro, globo de tela, chave, adesivo e a saída do fio */
export const CabecaMic: React.FC<{ fio?: boolean }> = ({ fio = true }) => (<>
  <Silhueta /><Torno pts={CORPO} rd={0.0022} seg={30} m="metalPintado" c={PRETO} o={{ sob: "#b7bccb", gasto: 1.4, lasca: 0.6, sem: 0.62, r: [0.38, 0.66], vz: [0.14, 0.4] }} />
  {/* anel de cor: a escola marca o que é dela */}
  <Torno pts={[[0.0205, 0.0425], [0.023, 0.0425], [0.0241, 0.0495], [0.0205, 0.0495]]} rd={0.0009} seg={30} m="plastico" c="#ff5f5a" o={{ sem: 0.3 }} traco={false} />
  {/* aro cromado de rosca, com o recartilhado */}
  <Torno pts={[[0.02, 0.0725], [0.0292, 0.0725], [0.0306, 0.0745], [0.0306, 0.0805], [0.0285, 0.0845], [0.02, 0.0845]]} rd={0.0009} seg={33} m="inox" c={CROMO} traco={false} />
  <Copias geo={GEO_DENTE()} m="inox" c={CROMO} ms={Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * 2 * PI; return [[0.0306 * Math.sin(a), 0.0775, 0.0306 * Math.cos(a)], [0, a, 0]] as [V3, V3]; })} />
  {/* espuma por trás da tela, tela trançada, cinta do meio */}
  <P geo={tornoCaido("esp", [[0.0255, 0.083], [0.031, 0.092], [0.0356, 0.103], [0.0372, 0.1155], [0.0352, 0.13], [0.0275, 0.1435], [0.016, 0.151], [0.0001, 0.1535]], 28, 0.0262)} m="moletom" c="#373349" o={{ m: 0.05 }} traco={false} />
  <P geo={geo("mic-tela", () => arames(pedacos(0), 0.00104, 3))} m="aluminio" c="#c6cad8" o={{ gasto: 0.7, m: 0.05 }} traco={false} />
  <P geo={geo("mic-bat1", () => arames(pedacos(1), 0.0013, 3))} m="cera" c="#d2456a" o={{ m: 0.03, varia: 0.3 }} traco={false} />
  <P geo={geo("mic-bat2", () => arames(pedacos(2), 0.00122, 3))} m="cera" c="#ff7350" o={{ m: 0.03, varia: 0.3 }} traco={false} />
  <P geo={tornoCaido("cinta", [[0.0392, 0.1122], [0.0408, 0.1124], [0.0414, 0.1132], [0.0414, 0.1168], [0.0408, 0.1176], [0.0392, 0.1178]], 44)} m="inox" c={CROMO} traco={false} />
  {/* chave liga-desliga: espelho, rasgo, botão com ranhura, um pingo verde e um vermelho */}
  <P geo={colado("esp", FI_CH, 0.012, 0.0135, 0.036, 0.0002, 0.0009, 0.55, undefined, 6)} m="aluminio" c="#cfd3de" o={{ gasto: 0.8 }} traco={false} />
  <P geo={colado("ras", FI_CH, 0.012, 0.0058, 0.0185, 0.0004, 0, 0.3, undefined, 6)} m="liso" c="#1b1826" traco={false} />
  <group rotation={[0, FI_CH, 0]}><group position={[0, 0.0155, raioC(0.0155) + 0.0016]} rotation={[-0.06, 0, 0]}><Caixa s={[0.0078, 0.0105, 0.0052]} rd={0.0014} m="plastico" c="#f4efe4" o={{ mancha: 1 }} traco={false} />{[-1, 0, 1].map((i) => <Caixa key={i} s={[0.0074, 0.0011, 0.0014]} rd={0.0004} p={[0, i * 0.0026, 0.0027]} m="plastico" c="#d9d2c6" traco={false} />)}</group>
    {([[0.0265, "#3ecf7a"], [-0.0025, "#f04848"]] as [number, string][]).map(([y, c]) => <P key={y} geo={bola(10, 5)} s={[0.0034, 0.0034, 0.0012]} p={[0, y, raioC(y) + 0.0007]} m="esmalte" c={c} traco={false} />)}
    {[-0.0036, 0.0276].map((y) => <Parafuso key={y} p={[y > 0 ? 0.0036 : -0.0036, y + (y > 0 ? 0 : 0.0005), raioC(y) + 0.0006]} d={0.0028} giro={y * 90} />)}</group>
  {/* a estrela que alguém começou a arrancar */}
  <P geo={colado("cola", 0.12, 0.0135, 0.037, 0.037, 0.00025, 0, 0, undefined, 6)} m={decalque("papel", cola())} sh={false} traco={false} />
  <P geo={colado("est", 0.12, 0.0135, 0.037, 0.037, 0.0005, 0, 0, (x, y) => { const b = 0.04 + 0.24 * (0.5 - y * 0.5), d = Math.max(0, x * 0.5 - b + 0.24); return d * d * 0.085; }, 10)} m={decalque("papel", adesivo(), { lado: THREE.DoubleSide, r: [0.4, 0.6], vz: [0.4, 0.25] })} traco={false} />
  {/* conector e a capinha que protege o fio */}
  {fio ? <><Torno pts={[[0, -0.0975], [0.0128, -0.0975], [0.0136, -0.0955], [0.0136, -0.0905], [0, -0.0905]]} rd={0.001} seg={20} m="inox" c={CROMO} traco={false} /><Torno pts={[[0, -0.121], [0.0052, -0.121], ...[0, 1, 2, 3].flatMap((i) => [[0.0056 + i * 0.0009, -0.1195 + i * 0.0055], [0.0066 + i * 0.0009, -0.1185 + i * 0.0055], [0.0066 + i * 0.0009, -0.1155 + i * 0.0055], [0.0058 + i * 0.0009, -0.1145 + i * 0.0055]] as [number, number][]), [0.0098, -0.0972], [0, -0.0972]]} rd={0} seg={13} m="borracha" c="#35324a" traco={false} /></> : null}
</>);
function GEO_DENTE() { return geo("mic-dente", () => new THREE.CylinderGeometry(0.0007, 0.0007, 0.0052, 4, 1, true)); }

// ---------------- o pé ----------------
const NFIO = 210, R1 = 0.0125, R2 = 0.0088, GO = 1.53, HJ: V3 = [0, -0.04, -0.036];
/** borracha da base, comida de um lado */
const borrachaGasta = () => superficie("mic-borr", (u, v) => { const a = 0.95 + u * (2 * PI - 0.42), k = sm(0, 0.012, u) * sm(0, 0.012, 1 - u), S: [number, number][] = [[0.117, 0.0005], [0.134, 0], [0.1385, 0.003], [0.1392, 0.008], [0.136, 0.0135], [0.117, 0.0145], [0.117, 0.0005]], f = v * 6, i = Math.min(5, Math.floor(f)), w = f - i, ga = 0.0042 * Math.max(0, Math.sin(a * 3 + 1)) * rnd(Math.floor(u * 38)) , r = mix(S[i][0], S[i + 1][0], w) - (i > 0 && i < 5 ? ga : 0), y = mix(S[i][1], S[i + 1][1], w), rr = mix(0.127, r, 0.35 + 0.65 * k), yy = mix(0.007, y, 0.35 + 0.65 * k); return [rr * Math.sin(a), yy, rr * Math.cos(a)]; }, 66, 12);
/** bico flexível: anelado, com a curva de quem já foi muito torcido */
const bico = (L: number) => geo(`mic-bico${L.toFixed(3)}`, () => { const n = Math.round(L / 0.0042), pts: THREE.Vector2[] = []; for (let i = 0; i < n; i++) { const y = (i / n) * L, k = L / n; pts.push(new THREE.Vector2(0.0066, y), new THREE.Vector2(0.0082, y + k * 0.32), new THREE.Vector2(0.0082, y + k * 0.62)); } pts.push(new THREE.Vector2(0.0066, L)); const g = new THREE.LatheGeometry(pts, 12), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const s = a.getY(i) / L; a.setX(i, a.getX(i) + 0.0075 * Math.sin(2 * PI * s)); a.setZ(i, a.getZ(i) - 0.011 * Math.sin(PI * s)); } g.computeVertexNormals(); return g; });
const punho = () => geo("mic-punho", () => { const p: [number, number][] = [[0.0126, 0], [0.018, 0.0005], [0.0205, 0.004], [0.0212, 0.012], [0.0208, 0.03], [0.0196, 0.044], [0.0165, 0.05], [0.0092, 0.052]], g = new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 60), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = a.getY(i), k = 1 - 0.13 * Math.pow(Math.abs(Math.sin(Math.atan2(x, z) * 5)), 6) * sm(0.002, 0.009, y) * sm(0.05, 0.043, y); a.setXYZ(i, x * k, y, z * k); } g.computeVertexNormals(); return g; });
/** cromado de verdade é faixa clara e faixa escura em pé; perto da base (alto = 1) a ferrugem começou a sardar */
const cromado = (sarda: number) => desenho(`mic-cromo${sarda}`, 1, 1, 512, (g) => { const F: [number, string][] = [[0, "#ffffff"], [0.09, "#ffffff"], [0.13, "#a3abc4"], [0.2, "#828bab"], [0.25, "#dfe5f2"], [0.4, "#ffffff"], [0.46, "#b9c0d4"], [0.52, "#e9edf6"], [0.62, "#ffffff"], [0.68, "#8f98b5"], [0.76, "#a9b1c8"], [0.8, "#f4f6fb"], [1, "#ffffff"]], q = g.createLinearGradient(-0.5, 0, 0.5, 0); F.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); if (!sarda) return; for (let i = 0; i < 260; i++) { const y = 0.5 - 0.42 * Math.pow(rnd(i * 3.7), 2.6); g.globalAlpha = 0.35 + 0.5 * rnd(i); g.fillStyle = i % 3 ? "#a8562a" : "#6e3a28"; g.beginPath(); g.ellipse(rnd(i * 1.9) - 0.5, y, 0.004 + 0.009 * rnd(i * 5), 0.0012 + 0.003 * rnd(i * 7), 0, 0, 7); g.fill(); } });
/** garra em C (contorno visto de cima do cabo) */
const garra = (): [number, number][] => { const ri = 0.0178, re = 0.0228, ab = 0.92, n = 18, o: [number, number][] = []; for (let i = 0; i <= n; i++) { const a = PI / 2 + ab + ((2 * PI - 2 * ab) * i) / n; o.push([re * Math.cos(a), re * Math.sin(a)]); } o.push([0.0238, 0.0192], [0.0208, 0.0212]); for (let i = n; i >= 0; i--) { const a = PI / 2 + ab + ((2 * PI - 2 * ab) * i) / n; o.push([ri * Math.cos(a), ri * Math.sin(a)]); } o.push([-0.0208, 0.0212], [-0.0238, 0.0192]); return o; };
/** xuxinha de cabelo: rosca de pano franzida */
const xuxinha = () => superficie("mic-xux", (u, v) => { const a = u * 2 * PI, b = v * 2 * PI, on = Math.sin(a * 8 + 0.7 * Math.sin(a * 3)), r = 0.0118 + 0.0018 * Math.sin(a * 13 + 1), R = 0.0265 + 0.0015 * Math.sin(a * 3), f = sm(-0.6, 1, Math.cos(b)), q = R + r * Math.cos(b) * (1 + 0.16 * on); return [q * Math.sin(a), r * 0.62 * Math.sin(b) + 0.0072 * on * f + 0.0025 * Math.sin(a * 2 + 1), q * Math.cos(a) + 0.006]; }, 80, 7);
const bolinhas = () => desenho("mic-xux", 1, 0.5, 512, (g) => { g.fillStyle = "#ff78a6"; g.fillRect(-1, -1, 2, 2); g.fillStyle = "#fff3e2"; for (let i = 0; i < 18; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(-0.5 + (i + 0.5 * (j % 2)) / 18, -0.25 + j / 10, 0.011, 0.018, 0, 0, 7); g.fill(); } });
/** risquinhos de esmalte: uma cor por turma, na altura da boca de cada uma */
const TURMAS: [number, number, number, number, string][] = [[0.1, 0.35, 1.5, 0.04, "#ffd23f"], [0.21, 0.1, 1.15, -0.05, "#ff6f91"], [0.24, 0.75, 0.8, 0.02, "#ff6f91"], [0.38, 0.3, 1.7, 0.03, "#35c28d"], [0.53, 0.05, 1.3, -0.07, "#9b6bff"], [0.66, 0.5, 1.35, 0.05, "#ff8b3d"], [0.7, 0.2, 0.7, 0, "#ff8b3d"], [0.85, 0.35, 1.6, -0.03, "#36b6e8"]];

export type PMic = { p?: V3; /** só com `semPe`: giro livre da cabeça */ r?: V3; ry?: number; h?: number; incl?: number; semPe?: boolean; fio?: boolean; treme?: number };
const Pe: React.FC<{ h: number; incl: number; fio: boolean; treme: number }> = ({ h, incl, fio, treme }) => {
  const yH = h - 0.155 * Math.cos(incl) - 0.036 * Math.sin(incl), yT = yH - 0.021, LB = Math.min(0.12, (yT - 0.1) * 0.25), y2 = yT - LB, yM = mix(0.07, y2, 0.55), fg = y2 - yM - 0.052, bal = treme * 0.14, tubo = useTubo(NFIO, 6);
  // o fio: sai do rabo do microfone, faz a barriga, dá quatro voltas e meia na haste, passa por cima da base e serpenteia até o plugue
  const linha = React.useMemo(() => { const rab = (y: number, z: number): V3 => { const c = Math.cos(incl), s = Math.sin(incl), Y = y - HJ[1], Z = z - HJ[2]; return [0, yH + Y * c + Z * s, -Y * s + Z * c]; }, a = rab(-0.112, 0), b = rab(-0.15, 0.002), yA = yM + fg * 0.74, yE = 0.092, pts: V3[] = [a, rab(-0.13, 0), [0.004, b[1] - 0.012, b[2] + 0.008], [0.016, b[1] - 0.05, b[2] + 0.006], [0.028, mix(b[1], yA, 0.62), b[2] * 0.62 + 0.012]];
    const voltas = 4.5, n = Math.round(voltas * 9), raio = (y: number) => mix(mix(mix(R1, 0.0188, sm(yM - 0.012, yM + 0.002, y)), 0.0108, sm(yM + 0.046, yM + 0.062, y)), R2, sm(yM + 0.112, yM + 0.13, y)); for (let i = 0; i <= n; i++) { const u = i / n, k = u + 0.047 * Math.sin(u * 13), y = mix(yA, yE, k), f = 0.95 - u * voltas * 2 * PI, r = raio(y) * GO + 0.0048 + 0.0075 * Math.max(0, Math.sin(u * 17 + 0.6)) * sm(0, 0.08, u) * sm(0, 0.08, 1 - u); pts.push([r * Math.sin(f), y, r * Math.cos(f)]); }
    const f = 0.95 - voltas * 2 * PI; pts.push([0.034 * Math.sin(f - 0.5), 0.062, 0.034 * Math.cos(f - 0.5)], [-0.03, 0.0445, 0.052], [0.012, 0.0372, 0.082], [0.062, 0.0325, 0.1], [0.108, 0.0265, 0.103], [0.142, 0.0125, 0.104], [0.172, 0.0044, 0.122], [0.186, 0.0044, 0.16], [0.158, 0.0044, 0.196], [0.105, 0.0044, 0.2], [0.05, 0.0044, 0.182], [-0.005, 0.0044, 0.19], [-0.04, 0.0044, 0.226], [-0.09, 0.0044, 0.244], [-0.143, 0.0044, 0.226], [-0.182, 0.0062, 0.19]);
    const cv = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, "centripetal"); return cv.getPoints(NFIO - 1); }, [h, incl]);
  if (fio) tubo.set(linha.map((q) => { const k = bal * sm(0.05, 0.16, q.y), y = q.y - 0.06, e = treme * 0.5 * sm(yH - 0.2, yH - 0.06, q.y) * (yH - q.y) * -0.6; return new THREE.Vector3(q.x * Math.cos(k) - y * Math.sin(k) + e, q.y + q.x * Math.sin(k), q.z); }), () => [0.0048, 0.0048], new THREE.Vector3(1, 0, 0));
  const pl: V3 = [-0.182, 0.0084, 0.19];
  return <>
    {/* base: ferro fundido pintado, borracha comida, e o papel dobrado que calça o lado que balança */}
    <Torno pts={[[0.13, 0.0125], [0.1335, 0.0165], [0.132, 0.022], [0.112, 0.0265], [0.108, 0.0245], [0.104, 0.0275], [0.07, 0.0345], [0.044, 0.041], [0.0335, 0.048], [0.0265, 0.06], [0.0235, 0.074], [0.021, 0.077], [0, 0.077]]} rd={0.0035} seg={40} n={2} m="metalPintado" c="#2a8f8d" o={{ sob: "#5f4a48", gasto: 1.2, lasca: 0.62, nf: 0.6, mancha: 1, poeira: 0.4 }} />
    <P geo={borrachaGasta()} m="borracha" c="#3b384a" o={{ gasto: 0.9, poeira: 0.8, lado: THREE.DoubleSide }} />
    <group position={[0.085, 0, 0.112]} rotation={[0, 0.72, 0]}>{[0, 1, 2, 3].map((i) => <Caixa key={i} s={[0.034 - i * 0.002, 0.0024, 0.046]} rd={0.0011} p={[0.002 * (i % 2), 0.0016 + i * 0.0029, 0.004 + 0.002 * i]} r={[0.03 * (i - 1), 0.09 * (rnd(i * 3.1) - 0.5), 0]} m="papel" c={i % 2 ? "#fff3d9" : "#ffe7ad"} />)}</group>
    <Parafuso p={[0.0165, 0.066, 0.0183]} r={[0, 0.74, 0]} d={0.0085} m="ferro" giro={0.9} />
    <group rotation={[0, 0, bal]} position={[0.06 * Math.sin(bal), 0, 0]}>
      <group scale={[GO, 1, GO]}>
      {/* haste: tubo de baixo, punho de rosca, tubo de cima, luva de latão, bico flexível */}
      <P geo={cil(18)} p={[0, mix(0.07, yM, 0.5), 0]} s={[R1 * 2, yM - 0.07, R1 * 2]} m="inox" c="#eef1f8" o={{ mancha: 1, varia: 0.12, r: [0.08, 0.3], map: cromado(1) }} />
      <P geo={cil(18)} p={[0, mix(yM, y2, 0.5), 0]} s={[R2 * 2, y2 - yM, R2 * 2]} m="inox" c="#f6f8fc" o={{ mancha: 1, varia: 0.1, r: [0.06, 0.26], map: cromado(0) }} />
      <Torno pts={[[0, 0], [0.0155, 0], [0.0165, 0.0015], [0.0165, 0.008], [0.0145, 0.0095], [0, 0.0095]]} rd={0.0009} p={[0, yM - 0.0095, 0]} seg={18} m="inox" c={CROMO} />
      <P geo={punho()} s={[0.88, 1, 0.88]} p={[0, yM, 0]} m="plastico" c="#3a4272" o={{ gasto: 0.12, mancha: 1 }} />
      <Torno pts={[[0, 0], [0.0108, 0], [0.012, 0.0015], [0.012, 0.0095], [0.0098, 0.0125], [0.0098, 0.018], [0, 0.018]]} rd={0.0008} p={[0, y2 - 0.01, 0]} seg={18} m="latao" c="#e4b450" />
      <P geo={bico(LB)} p={[0, y2, 0]} m="inox" c="#c3c9d8" o={{ r: [0.24, 0.5] }} />
      <P geo={geo("mic-porca", () => new THREE.CylinderGeometry(0.0118, 0.0118, 0.0095, 6))} p={[0, yT - 0.006, 0]} m="latao" c="#e4b450" />
      {/* fita isolante: a rosca espanou, a professora passou fita na altura de criança */}
      <Copias geo={geo("mic-fita", () => new THREE.LatheGeometry([[0.0088, -0.0094], [0.01, -0.0088], [0.0101, 0.0088], [0.0088, 0.0094]].map(([a, b]) => new THREE.Vector2(a, b)), 16))} m="plasticoBrilho" c="#e3322e" ms={Array.from({ length: 8 }, (_, i) => [[0, yM + 0.052 + i * 0.0088, 0], [0.09 * (rnd(i * 2.7) - 0.5) + 0.05, i * 1.3, 0.11 * (rnd(i * 5.1) - 0.5)], [1 + 0.035 * rnd(i * 3.9) + (i === 0 ? 0.55 : i === 1 ? 0.16 : 0), 1, 1 + 0.035 * rnd(i * 3.9) + (i === 0 ? 0.55 : i === 1 ? 0.16 : 0)]] as [V3, V3, V3])} />
      <P geo={superficie("mic-ponta", (u, v) => { const a = 0.35 + u * 0.75, r = 0.0104 + u * u * 0.0062 * (1 + 0.5 * v); return [r * Math.sin(a), (v - 0.5) * 0.0175 * (1 - 0.12 * u) - u * u * 0.007, r * Math.cos(a)]; }, 8, 1, 0.0005)} p={[0, yM + 0.101, 0]} m="plasticoBrilho" c="#e3322e" />
      {TURMAS.map(([k, a, L, t, c], i) => <P key={i} geo={geo(`mic-risco${i}`, () => new THREE.CylinderGeometry(R2 + 0.0004, R2 + 0.0004, 0.0048 + 0.0022 * rnd(i * 4.4), 8, 1, true, a - 0.45, L))} p={[0, yM + 0.135 + k * (y2 - yM - 0.16), 0]} r={[0, 0, t]} m="esmalte" c={c} o={{ gasto: 0.2, lasca: 0.1, lado: THREE.DoubleSide }} traco={false} sh={false} />)}
      </group>
      {fio ? <P geo={xuxinha()} p={[0.002, mix(0.092, yM, 0.63), 0]} m="algodao" c="#ffffff" o={{ map: bolinhas(), m: 0.08 }} /> : null}
      {/* orelhas da dobradiça, parafuso com borboleta */}
      {[-1, 1].map((s) => <Chapa key={s} pts={[[-0.0085, -0.0235], [0.0085, -0.0235], [0.0085, 0.002], [0.0055, 0.0088], [-0.0055, 0.0088], [-0.0085, 0.002]]} e={0.0042} ch={0.0009} rd={0.004} p={[s * 0.0092, yH, 0]} r={[0, PI / 2, 0]} m="plastico" c="#3d3a50" />)}
      <P geo={cil(9)} p={[0.003, yH, 0]} r={[0, 0, PI / 2]} s={[0.0052, 0.036, 0.0052]} m="aluminio" c="#cfd3de" />
      <P geo={geo("mic-porca2", () => new THREE.CylinderGeometry(0.0062, 0.0062, 0.0045, 6))} p={[-0.0135, yH, 0]} r={[0, 0, PI / 2]} m="aluminio" c="#cfd3de" />
      <group position={[0.0195, yH, 0]} rotation={[0.5, 0, 0]}><Caixa s={[0.0042, 0.026, 0.0072]} rd={0.002} m="aluminio" c="#d7dae4" /><P geo={cil(13)} r={[0, 0, PI / 2]} p={[-0.002, 0, 0]} s={[0.011, 0.007, 0.011]} m="aluminio" c="#d7dae4" /></group>
      <group position={[0, yH, 0]} rotation={[-incl + treme * 0.25, 0, treme * 0.5]}>
        {/* língua da garra e a garra de borracha */}
        <P geo={cil(16)} r={[0, 0, PI / 2]} s={[0.0155, 0.0136, 0.0155]} m="plastico" c="#3d3a50" /><Caixa s={[0.0132, 0.021, 0.021]} rd={0.0025} p={[0, 0, 0.0095]} m="plastico" c="#3d3a50" />
        <group position={[0, -HJ[1], -HJ[2]]}><Chapa pts={garra()} e={0.046} ch={0.0011} rd={0} p={[0, -0.04, 0]} r={[PI / 2, 0, PI]} m="borracha" c="#4a4760" o={{ gasto: 0.8 }} /><CabecaMic fio={fio} /></group>
      </group>
    </group>
    {fio ? <><P geo={tubo.g} m="borracha" c="#3d385c" o={{ eixo: 1, gasto: 0.15 }} />
      {/* o plugue, fora da tomada */}
      <group position={pl} rotation={[0, -2.42, 0]}><group rotation={[PI / 2, 0, 0]}>
        <Torno pts={[[0, -0.014], [0.0046, -0.014], [0.0054, -0.012], [0.0058, -0.002], [0, -0.002]]} seg={12} m="borracha" c="#35324a" />
        <Torno pts={[[0, -0.003], [0.0076, -0.003], [0.0084, 0], [0.0084, 0.018], [0.0076, 0.021], [0.0084, 0.024], [0.0084, 0.034], [0.007, 0.037], [0, 0.037]]} seg={16} m="plasticoBrilho" c="#ffc533" o={{ gasto: 0.7, sob: "#fff0b8" }} />
        <Torno pts={[[0, 0.037], [0.0058, 0.037], [0.0058, 0.041], [0.0034, 0.0415], [0.0034, 0.0585], [0, 0.0585]]} rd={0.0005} seg={12} m="latao" c="#ecc566" /><Torno pts={[[0, 0.0585], [0.0033, 0.0585], [0.0033, 0.0602], [0, 0.0602]]} rd={0} seg={9} m="plastico" c="#23202e" /><Torno pts={[[0, 0.0602], [0.0034, 0.0602], [0.0034, 0.0632], [0.0021, 0.0652], [0.0033, 0.0676], [0.0018, 0.071], [0, 0.0716]]} rd={0} seg={10} m="latao" c="#ecc566" />
      </group></group></> : null}
  </>; };
export const Microfone: React.FC<PMic> = ({ p = [0, 0, 0], r, ry = 0, h = 1.1, incl, semPe = false, fio = true, treme = 0 }) => semPe
  ? <group position={p} rotation={r}><group rotation={[0, ry, 0]}><group rotation={[-(incl ?? 0), 0, treme]}><CabecaMic fio={fio} /></group></group></group>
  : <group position={p} rotation={[0, ry, 0]}><Pe h={h} incl={incl ?? 0.35} fio={fio} treme={treme} /></group>;
