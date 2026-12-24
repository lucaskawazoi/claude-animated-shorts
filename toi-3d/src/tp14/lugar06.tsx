// CENA 6 do TP14 · sexta, o correio da escola: a caixa de papelão com fenda, os bilhetes (papel dobrado de cinco jeitos, risquinho e desenho, nunca letra), a torre dele, a bola de vôlei, o fio de fumaça, a mochila do Bento, o bolso da Duda.
import React from "react";
import * as THREE from "three";
import type { Ctx } from "../v4/palco";
import { Def, seq, solve } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { Placa, Traco, desenho } from "../v4/malha";
import type { G } from "../paint";
import { NaMao } from "../pecas/arte";
import { Caixa, Chapa, Copias, P, geo, junta, superficie } from "../pecas/formas";
import { CaixaPapelao } from "../pecas/papel/miudos";
import { Tachinha } from "../pecas/aula/mural";
import { BoloAniversario } from "../pecas/comida/bolo";
import { DUDA, HEROI } from "../elenco/gente";
import { Preso, mira, naRoupa } from "../elenco/objetos-adultos";
import { Gente, L, S } from "./util14";
import { Clipe, Ele } from "./lugar03";
import { BENTO, COLEGAS } from "./salao";
import { MochilaBento } from "./lugar02";

type W = S["w"];
export const em = (x: number, z: number, ry: number, y = 0, mais: Partial<W> = {}): W => ({ pos: [x, y, z], ry, ...mais });
/** a Bia, capitã do vôlei: um palmo mais alta que a turma */
export const BIA: Def = { ...COLEGAS[0], k: 0.565, leg: 0.72 };

// ---------------- o papel ----------------
export const PAPEL = ["#fff3d6", "#ffb3c1", "#a9dcff", "#ffe071", "#b9ecc4", "#ffc48a", "#d8c6ff"];
const GIZ = ["#2f6fd0", "#e2453a", "#2f9e5a", "#e07a1f", "#7a4fd0"];
const cora = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.1, x - r * 0.9, y - r * 1.25, x, y - r * 0.45); g.bezierCurveTo(x + r * 0.9, y - r * 1.25, x + r * 1.7, y - r * 0.1, x, y + r); };
/** desenho a giz de cera: 0 risquinhos · 1 bola · 2 coração · 3 colher · 4 estrela · 5 carinha */
const riscoT = (k: number, c: string) => desenho(`tp14-bil-${k}-${c}`, 0.1, 0.1, 2600, (g) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 0.0046; switch (k) {
  case 0: for (let j = 0; j < 4; j++) { g.beginPath(); const n = j === 3 ? 9 : 16; for (let i = 0; i <= n; i++) g[i ? "lineTo" : "moveTo"](-0.036 + i * 0.0045, -0.027 + j * 0.0165 + 0.0026 * Math.sin(i * 1.9 + j * 2)); g.stroke(); } break;
  case 1: g.beginPath(); g.arc(0, 0, 0.029, 0, 7); g.stroke(); g.beginPath(); for (let i = 0; i < 5; i++) g[i ? "lineTo" : "moveTo"](0.0115 * Math.sin(i * 1.257), -0.0115 * Math.cos(i * 1.257)); g.closePath(); g.fill(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0.0115 * Math.sin(i * 1.257), -0.0115 * Math.cos(i * 1.257)); g.lineTo(0.027 * Math.sin(i * 1.257), -0.027 * Math.cos(i * 1.257)); g.stroke(); } break;
  case 2: cora(g, 0, 0.002, 0.024); g.fill(); break;
  case 3: g.lineWidth = 0.0075; g.beginPath(); g.moveTo(-0.022, 0.028); g.lineTo(0.01, -0.012); g.stroke(); g.beginPath(); g.ellipse(0.017, -0.021, 0.0125, 0.0165, 0.68, 0, 7); g.fill(); break;
  case 4: g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.0125 : 0.029, a = (i / 10) * 2 * PI; g[i ? "lineTo" : "moveTo"](r * Math.sin(a), -r * Math.cos(a)); } g.closePath(); g.fill(); break;
  default: g.beginPath(); g.arc(0, 0, 0.028, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0.002, 0.0155, 0.25, PI - 0.25); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 0.0095, -0.0085, 0.0035, 0, 7); g.fill(); } } });
type XY = [number, number];
const BW = 0.13, BH = 0.095;
/** contorno de cada dobra: 0 ao meio · 1 em quatro · 2 triângulo · 3 carta comprida · 4 coração */
const DOBRA: XY[][] = [[[-BW / 2, -BH / 2], [BW / 2, -BH / 2], [BW / 2, BH / 2], [-BW / 2, BH / 2]], [[-0.049, -0.046], [0.049, -0.046], [0.049, 0.046], [-0.049, 0.046]], [[-0.074, -0.04], [0.074, -0.04], [0.004, 0.052], [-0.004, 0.052]], [[-0.075, -0.034], [0.075, -0.034], [0.075, 0.034], [-0.075, 0.034]],
  [[0, -0.05], [0.055, 0.004], [0.058, 0.028], [0.04, 0.045], [0.016, 0.042], [0, 0.026], [-0.016, 0.042], [-0.04, 0.045], [-0.058, 0.028], [-0.055, 0.004]]];
export const FINO = 0.0092;
/** um bilhete dobrado, deitado (frente +y, centro no papel de baixo). `i` escolhe dobra, cor e desenho; `abre` = quanto as folhas respiram (rad) */
export const Bilhete: React.FC<{ p?: V3; r?: V3; s?: number; i?: number; k?: number; c?: string; des?: number; abre?: number; traco?: boolean }> = ({ p, r, s = 1, i = 0, k = [0, 3, 1, 0, 2, 0, 4, 3][i % 8], c = PAPEL[(i * 3 + 1) % 7], des = i % 6, abre = 0.05 + 0.07 * rnd(i * 3.1), traco = true }) => { const h = k === 1 ? 0.05 : 0.046, folha = (y: number, a: number, n: number) => <group position={[0, y, h]} rotation={[a, 0, 0]}><Chapa pts={DOBRA[k]} e={0.0026} ch={0.0008} rd={k === 4 ? 0.012 : 0.004} p={[0.002 * n, 0, -h]} r={[-PI / 2, 0, 0.02 * n]} m="papel" c={c} o={{ gasto: 0.1, varia: 0.05, sem: rnd(i + n) }} /></group>;
  const M = <><group>{folha(0.0013, 0, 0)}{folha(0.0046, abre, 1)}{k === 1 ? folha(0.0075, abre * 1.7, -1) : null}</group><group position={[0, k === 1 ? 0.0092 : 0.0063, h]} rotation={[abre * (k === 1 ? 1.7 : 1), 0, 0]}><mesh position={[0, 0.0004, -h]} rotation={[-PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={[0.088, 0.088]} /><meshStandardMaterial map={riscoT(k === 4 ? 0 : des, GIZ[(i * 2 + des) % 5])} transparent depthWrite={false} roughness={0.9} polygonOffset polygonOffsetFactor={-3} /></mesh></group></>;
  return <group position={p} rotation={r} scale={s}>{traco ? <NaMao>{M}</NaMao> : M}</group>; };
/** aviãozinho de papel (bico em +z) */
export const Aviao: React.FC<{ p: V3; r?: V3; s?: number; c?: string }> = ({ p, r, s = 1, c = "#a9dcff" }) => <group position={p} rotation={r} scale={s}><NaMao>{[-1, 1].map((k) => <React.Fragment key={k}><P geo={superficie(`tp14-asa${k}`, (u, v) => [k * u * 0.085 * (1 - v) ** 0.9, 0.012 * u, -0.09 + 0.2 * v], 8, 12, 0.0014)} m="papel" c={c} o={{ lado: THREE.DoubleSide }} /><P geo={superficie(`tp14-quilha${k}`, (u, v) => [k * 0.004 * (1 - u), -0.035 * u * (1 - v * 0.8), -0.09 + 0.2 * v], 6, 12, 0.0012)} m="papel" c={c} o={{ lado: THREE.DoubleSide }} /></React.Fragment>)}</NaMao></group>;

/** altura da pilha com `n` bilhetes */
export const altura = (n: number) => n * FINO * 1.12;
/** a pilha: `n` pode ser quebrado (o último chega caindo); `pende` inclina o alto; `bal` balança. Base em `p` */
export const Torre: React.FC<{ p: V3; n: number; t?: number; pende?: number; bal?: number; de?: number }> = ({ p, n, t = 0, pende = 0, bal = 0, de = 0 }) => <group position={p}><Traco.Provider value={0.006}>{Array.from({ length: Math.ceil(n) }, (_, i) => { const y = altura(i), u = y / 0.32, q = cl(n - i), cai = (1 - q) ** 2 * 0.3, x = pende * u * u + bal * u ** 1.5 * Math.sin(t * 9 - u * 1.2) + 0.013 * Math.sin(i * 2.4) + 0.006 * (rnd(i * 5) - 0.5), z = 0.011 * Math.cos(i * 1.7); return <Bilhete key={i} i={i + de} p={[x, y + cai, z]} r={[0.03 * Math.sin(i * 3.3), 0.5 * (rnd(i * 7.7) - 0.5) + (i % 5 === 2 ? 0.7 : 0) + 2 * (1 - q), -1.4 * pende * u - 1.2 * bal * u * Math.sin(t * 9 - u)]} />; })}</Traco.Provider></group>;

// ---------------- a caixa do correio ----------------
export const CX_S: V3 = [0.5, 0.34, 0.36];
const frenteT = () => desenho("tp14-correio", 0.46, 0.3, 1500, (g) => { g.lineCap = g.lineJoin = "round"; const env = (x: number, y: number, w: number, h: number, r: number, c: string) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = "#fff6e2"; g.strokeStyle = c; g.lineWidth = 0.006; g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, h * 0.14); g.lineTo(w / 2, -h / 2); g.stroke(); g.restore(); };
  env(0, 0.02, 0.17, 0.11, -0.06, "#2f6fd0"); g.fillStyle = "#e2453a"; cora(g, 0, 0.036, 0.021); g.fill();
  g.strokeStyle = "#e07a1f"; g.lineWidth = 0.006; g.beginPath(); g.arc(-0.165, 0.055, 0.032, 0, 7); g.stroke(); for (const a of [0.4, 2.0, 3.6]) { g.beginPath(); g.moveTo(-0.165, 0.055); g.quadraticCurveTo(-0.165 + 0.02 * Math.cos(a + 0.6), 0.055 + 0.02 * Math.sin(a + 0.6), -0.165 + 0.032 * Math.cos(a), 0.055 + 0.032 * Math.sin(a)); g.stroke(); }
  g.strokeStyle = "#2f9e5a"; g.lineWidth = 0.009; g.beginPath(); g.moveTo(0.14, 0.095); g.lineTo(0.17, 0.04); g.stroke(); g.fillStyle = "#2f9e5a"; g.beginPath(); g.ellipse(0.178, 0.025, 0.014, 0.02, 0.5, 0, 7); g.fill();
  g.fillStyle = "#ffc42e"; for (const [x, y] of [[-0.17, -0.07], [0.165, -0.075], [-0.085, 0.105], [0.09, 0.112]]) { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.0075 : 0.0175, a = (i / 10) * 2 * PI; g[i ? "lineTo" : "moveTo"](x + r * Math.sin(a), y - r * Math.cos(a)); } g.closePath(); g.fill(); }
  g.strokeStyle = "#7a4fd0"; g.lineWidth = 0.004; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 0; i <= 40; i++) g[i ? "lineTo" : "moveTo"](-0.12 + i * 0.006, -0.105 + j * 0.014 + 0.004 * Math.sin(i * 0.9 + j)); g.stroke(); } });
/** a caixa: base em y = 0, frente desenhada em +z. `aberta` = sem a tampa da fenda (abas para fora); `funda` = a tampa afunda um dedo */
export const CaixaCorreio: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; aberta?: boolean; funda?: number }> = ({ p, r, q, aberta, funda = 0 }) => { const [w, h, d] = CX_S; return <group position={p} {...(q ? { quaternion: q } : { rotation: r })}><Traco.Provider value={0.01}><NaMao><CaixaPapelao s={CX_S} abre={aberta ? 0.85 : 0} fita={false} sem={3} /></NaMao></Traco.Provider>
  <mesh position={[0, h * 0.49, d / 2 + 0.0042]} renderOrder={2}><planeGeometry args={[0.46, 0.3]} /><meshStandardMaterial map={frenteT()} transparent depthWrite={false} roughness={0.85} polygonOffset polygonOffsetFactor={-4} /></mesh>
  {aberta ? null : <group position={[0, h + 0.012 - 0.03 * funda, 0]}><Chapa pts={[[-w / 2 - 0.008, -d / 2 - 0.008], [w / 2 + 0.008, -d / 2 - 0.008], [w / 2 + 0.008, d / 2 + 0.008], [-w / 2 - 0.008, d / 2 + 0.008]]} furos={[[[-0.11, -0.017], [0.11, -0.017], [0.11, 0.017], [-0.11, 0.017]]]} e={0.009} ch={0.0025} rd={0.008} r={[-PI / 2, 0, 0]} m="papelao" c="#d3a26c" /><mesh position={[0, -0.007, 0]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[0.23, 0.045]} /><meshBasicMaterial color="#3a2418" /></mesh><Caixa s={[0.26, 0.0016, 0.012]} rd={0.0006} p={[0, 0.0052, 0.026]} m="plasticoBrilho" c="#ff6b9f" sh={false} /><Caixa s={[0.26, 0.0016, 0.012]} rd={0.0006} p={[0, 0.0052, -0.026]} m="plasticoBrilho" c="#ff6b9f" sh={false} /></group>}
  {/* fita colorida nas quinas */}{[-1, 1].map((k) => <Caixa key={k} s={[0.03, h * 0.98, 0.0016]} rd={0.0006} p={[k * (w / 2 - 0.018), h / 2, d / 2 + 0.0022]} m="plasticoBrilho" c={k > 0 ? "#35c4b0" : "#ffc42e"} sh={false} />)}</group>; };
/** caixote de feira virado: põe a caixa na altura das crianças (tampo em `CAIXOTE`) */
export const CAIXOTE = 0.4;
export const Caixote: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => <group position={p} rotation={[0, ry, 0]}>{[-0.125, 0, 0.125].map((z) => <Caixa key={z} s={[0.62, 0.02, 0.115]} p={[0, CAIXOTE - 0.01, z]} m="madeiraCrua" c="#e0a868" torta={0.3} />)}{[0.075, 0.2, 0.325].map((y) => [-1, 1].map((k) => <Caixa key={`${y}${k}`} s={[0.62, 0.1, 0.014]} p={[0, y - 0.012, k * 0.188]} m="madeiraCrua" c={y === 0.2 ? "#d99a58" : "#e6b174"} torta={0.4} />))}{[-1, 1].map((k) => [-1, 1].map((j) => <Caixa key={`${k}${j}`} s={[0.035, CAIXOTE - 0.02, 0.035]} p={[k * 0.285, CAIXOTE / 2 - 0.01, j * 0.165]} m="madeira" c="#b9763a" />))}{[-1, 1].map((k) => <Caixa key={k} s={[0.014, 0.3, 0.33]} p={[k * 0.308, 0.19, 0]} m="madeiraCrua" c="#cf9152" />)}</group>;

// ---------------- a bola de vôlei: seis faces de três gomos ----------------
const FACES: [V3, V3, V3][] = [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, -1, 0], [0, 0, 1], [1, 0, 0]]];
const gomosG = (k: number) => geo(`tp14-volei-${k}`, () => junta(FACES.map(([n, a, b], f) => superficie(`tp14-vg${k}${f}`, (u, v) => { const x = Math.tan((u * 2 - 1) * (PI / 4)), y = Math.tan((-1 + ((k + v) * 2) / 3) * (PI / 4)), bd = Math.min(u, 1 - u, v / 3 + (k === 0 ? 0 : 0), (1 - v) / 3), r = 1 - 0.035 * (1 - sm(0, 0.045, bd)); const q = new THREE.Vector3(n[0] + a[0] * x + b[0] * y, n[1] + a[1] * x + b[1] * y, n[2] + a[2] * x + b[2] * y).normalize().multiplyScalar(r); return [q.x, q.y, q.z]; }, 26, 12))));
export const BolaVolei: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 0.13 }) => <group position={p} rotation={r} scale={s}><Traco.Provider value={0.05}>{["#ffce26", "#fff6e6", "#2f7fe0"].map((c, k) => <P key={k} geo={gomosG(k)} m="couro" c={c} o={{ m: 0.5, gasto: 0.3, sob: "#fff6e6", lado: THREE.DoubleSide }} />)}<P geo={geo("tp14-volei-n", () => new THREE.SphereGeometry(0.968, 40, 28))} m="couro" c="#4a3f66" traco={0.7} /></Traco.Provider></group>;

// ---------------- a fumaça da orelha ----------------
const fumoT = (k: number) => desenho(`tp14-fio-${k}`, 2, 2, 90, (g) => { const G = g.createRadialGradient(0, 0, 0.05, 0, 0, 0.96), c = k ? "255,255,255" : "122,124,168"; G.addColorStop(0, `rgba(${c},0.95)`); G.addColorStop(0.55, `rgba(${c},0.6)`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.fillRect(-1, -1, 2, 2); });
/** fio reto que sai de `p` e sobe até `h` m; `u` = segundos desde que começou; `abana` 0..1 desmancha para o lado */
export const FioFumaca: React.FC<{ p: V3; u: number; t: number; cam: V3; h?: number; abana?: number }> = ({ p, u, t, cam, h = 0.8, abana = 0 }) => { if (u <= 0) return null; const n = 34, alto = h * (1 - Math.exp(-u * 1.9)); return <>{[0, 1].map((k) => Array.from({ length: n }, (_, i) => { const v = (i + ((t * 5) % 1)) / n, y = alto * v, o = v * h, x = 0.02 * v * v * Math.sin(o * 13 - t * 5) + abana * 0.3 * v * v * Math.sin(t * 11 + v * 3), s = (k ? 0.026 : 0.044) * (1 + 1.5 * v * v + 2.4 * abana * v); return <Placa key={`${k}${i}`} t={fumoT(k)} p={[p[0] + x, p[1] + y, p[2] + 0.4 * x]} s={s} cam={cam} op={(k ? 0.85 : 0.7) * (1 - v ** 3) * (1 - 0.55 * abana * v)} o={12 + k} />; }))}</>; };

// ---------------- o bolo ----------------
/** o bolo perfeito da dona Nora: base do prato em `p` */
export const BoloNora: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1.45 }) => <group position={p} rotation={r} scale={s}><Traco.Provider value={0.006}><BoloAniversario p={[0, 0, 0]} velas={0} /></Traco.Provider></group>;

// ---------------- ele, o Bento e o bolso ----------------
/** ele em pé ou sentado, sem lápis; nas costas, um clipe grande e uma tachinha de cabeça colorida, presos pelo ímã. `tacha` = ainda está lá */
export const Eu: React.FC<Omit<React.ComponentProps<typeof Ele>, "ziper" | "clipe"> & { tacha?: boolean; clip?: boolean }> = ({ tacha = true, clip = true, lapis = false, ...x }) => <><Ele {...x} lapis={lapis} ziper={false} />
  <Preso d={HEROI} at={L(x.c, x.f)} t={x.c.t} seed={1} vida={x.vida ?? 1}>{(j) => { const a = naRoupa(HEROI, j, 0.6, PI - 0.42, 0.05), b = naRoupa(HEROI, j, 0.36, PI + 0.4, 0.03); return <>{clip ? <group position={a.p} quaternion={a.q}><Clipe s={4.6} r={[0, 0, 0.8 + 0.06 * Math.sin(x.c.t * 4)]} c="#ff6a8c" /></group> : null}{tacha ? <group position={b.p} quaternion={b.q}><group scale={5.2}><Tachinha p={[0, 0, 0]} k={2} c="#ffc21f" /></group></group> : null}</>; }}</Preso></>;
/** onde a tachinha está, no mundo */
export const pontoTacha = (s: S): V3 => { const j = solve(HEROI, s.p, s.w), v = naRoupa(HEROI, j, 0.36, PI + 0.4, 0.08).p.applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** o Bento e a mochila maior que ele; `cai` 0..1 = ela escorrega do ombro até o chão */
export const Bento: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; cai?: number; mao0?: React.ReactNode; mao1?: React.ReactNode }> = ({ c, cam, f, q = 1400, cai = 0, mao0, mao1 }) => <Gente c={c} cam={cam} d={BENTO} f={f} seed={71} q={q} mao0={mao0} mao1={mao1} costas={<group position={[0.12 * sm(0, 0.4, cai), -0.62 * cai * cai, -0.26 * sm(0, 0.6, cai)]} rotation={[-0.25 * cai, 0, 0.32 * Math.sin(PI * cl(cai * 1.2)) - 0.12 * cai]}><MochilaBento bal={0.03 * Math.sin(c.t * 5) * (1 - cai)} /></group>} />;

const BOLSO_A = 0.42, BOLSO_U = 0.2;
/** um ponto do bolso da Duda no mundo; `dy` acima da boca dele */
export const pontoBolso = (s: S, dy = 0): V3 => { const j = solve(DUDA, s.p, s.w), g = naRoupa(DUDA, j, BOLSO_U, BOLSO_A, 0.05), v = g.p.add(new THREE.Vector3(0, 0.1 + dy, 0.02).applyQuaternion(g.q)).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** o bolso, costurado na frente da blusa. `dentro` = quanto o bilhete já entrou (undefined = não está); a ponta sempre fica de fora */
export const BolsoDuda: React.FC<{ c: Ctx; f: (u: number) => S; dentro?: number }> = ({ c, f, dentro }) => <Preso d={DUDA} at={L(c, f)} t={c.t} seed={7}>{(j) => { const g = naRoupa(DUDA, j, BOLSO_U, BOLSO_A, 0.05); return <group position={g.p} quaternion={g.q}><Caixa s={[0.3, 0.25, 0.05]} rd={0.022} p={[0, -0.03, 0.012]} m="malha" c="#c4242a" traco={0.55} o={{ m: 0.25 }} /><Caixa s={[0.31, 0.045, 0.062]} rd={0.018} p={[0, 0.09, 0.013]} m="malha" c="#ffc42e" o={{ m: 0.2 }} traco={0.4} />{dentro === undefined ? null : <group position={[0, mix(0.36, 0.13, cl(dentro)), -0.004]} rotation={[PI / 2, 0, 0.14]} scale={1.75}><Bilhete i={DELA} k={0} c={DELA_C} des={0} abre={0.02} /></group>}</group>; }}</Preso>;
/** o bilhete dela é o mesmo do começo ao fim: papel azul, dobrado ao meio */
export const DELA = 14, DELA_C = "#a9dcff";

// ---------------- «Joga no meu time»: o desenho ----------------
const FOL: XY = [0.21, 0.15];
const convT = () => desenho("tp14-convite", FOL[0], FOL[1], 4600, (g) => { g.fillStyle = "#fffdf3"; g.fillRect(-0.105, -0.075, 0.21, 0.15); g.lineCap = g.lineJoin = "round"; const L6 = (c: string, w: number, ...p: XY[]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); }, O = (x: number, y: number, r: number, c: string, f?: string, w = 0.0022) => { g.beginPath(); g.arc(x, y, r, 0, 7); if (f) { g.fillStyle = f; g.fill(); } g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  // grama, sol e gol
  for (let i = 0; i < 46; i++) L6(i % 2 ? "#4fb562" : "#3a9a50", 0.0022, [-0.1 + i * 0.0044, 0.062], [-0.098 + i * 0.0044, 0.05 + 0.005 * rnd(i)]);
  O(-0.082, -0.053, 0.0125, "#e9a21c", "#ffd23c"); for (let i = 0; i < 8; i++) L6("#e9a21c", 0.0024, [-0.082 + 0.017 * Math.cos(i * 0.785), -0.053 + 0.017 * Math.sin(i * 0.785)], [-0.082 + 0.023 * Math.cos(i * 0.785), -0.053 + 0.023 * Math.sin(i * 0.785)]);
  L6("#8a8fa5", 0.0026, [0.062, 0.054], [0.062, 0.004], [0.097, 0.004], [0.097, 0.054]); for (let i = 1; i < 5; i++) { L6("#b9bdcc", 0.001, [0.062 + i * 0.007, 0.006], [0.062 + i * 0.007, 0.052]); L6("#b9bdcc", 0.001, [0.063, 0.004 + i * 0.01], [0.096, 0.004 + i * 0.01]); }
  const boneco = (x: number, s: number, camisa: string, cab: () => void) => { const y = 0.054, c = "#33304a"; L6(c, 0.0028, [x - 0.007 * s, y], [x - 0.004 * s, y - 0.018 * s]); L6(c, 0.0028, [x + 0.007 * s, y], [x + 0.004 * s, y - 0.018 * s]); g.fillStyle = camisa; g.beginPath(); g.moveTo(x - 0.009 * s, y - 0.016 * s); g.lineTo(x + 0.009 * s, y - 0.016 * s); g.lineTo(x + 0.007 * s, y - 0.041 * s); g.lineTo(x - 0.007 * s, y - 0.041 * s); g.closePath(); g.fill(); g.strokeStyle = c; g.lineWidth = 0.0018; g.stroke(); O(x, y - 0.053 * s, 0.0125 * s, c, "#ffffff"); for (const k of [-1, 1]) { g.fillStyle = c; g.beginPath(); g.arc(x + k * 0.0045 * s, y - 0.054 * s, 0.0015, 0, 7); g.fill(); } g.beginPath(); g.arc(x, y - 0.052 * s, 0.006 * s, 0.3, PI - 0.3); g.strokeStyle = c; g.lineWidth = 0.0018; g.stroke(); cab(); };
  // ele, com o topete; o Bento, de óculos e mochila; os dois de mão no alto, a bola no meio
  boneco(-0.036, 1.1, "#1fa58c", () => { g.fillStyle = "#3a3192"; g.beginPath(); g.moveTo(-0.05, -0.008); g.lineTo(-0.049, -0.026); g.lineTo(-0.04, -0.021); g.lineTo(-0.034, -0.034); g.lineTo(-0.03, -0.021); g.lineTo(-0.019, -0.025); g.lineTo(-0.023, -0.009); g.quadraticCurveTo(-0.036, -0.018, -0.05, -0.008); g.fill(); });
  g.fillStyle = "#34b06a"; g.beginPath(); g.ellipse(0.0405, 0.028, 0.0085, 0.0135, 0, 0, 7); g.fill(); g.strokeStyle = "#33304a"; g.lineWidth = 0.0018; g.stroke();
  boneco(0.026, 0.86, "#ff9a3c", () => { for (const k of [-1, 1]) O(0.026 + k * 0.0048, 0.0085, 0.0043, "#33304a", undefined, 0.0014); g.fillStyle = "#7a4524"; g.beginPath(); g.ellipse(0.026, -0.0015, 0.0115, 0.0045, 0, PI, 0); g.fill(); });
  L6("#33304a", 0.0026, [-0.028, 0.017], [-0.012, 0.003]); L6("#33304a", 0.0026, [-0.044, 0.017], [-0.058, 0.003]); L6("#33304a", 0.0026, [0.02, 0.024], [0.008, 0.01]); L6("#33304a", 0.0026, [0.033, 0.024], [0.046, 0.008]);
  O(-0.004, 0.047, 0.0085, "#33304a", "#ffffff"); g.fillStyle = "#33304a"; g.beginPath(); g.arc(-0.004, 0.047, 0.0032, 0, 7); g.fill(); g.fillStyle = "#e2453a"; cora(g, -0.004, -0.04, 0.0105); g.fill();
  // o vinco em cruz de quem dobrou duas vezes
  for (const [a, b, c2, d] of [[-0.105, 0.001, 0.105, 0.001], [0.001, -0.075, 0.001, 0.075], [-0.105, -0.02, 0.105, 0.028]] as const) { L6("rgba(150,120,80,0.3)", 0.0011, [a, b], [c2, d]); L6("rgba(255,255,255,0.9)", 0.0007, [a, b + 0.0011], [c2, d + 0.0011]); } });
/** o papel do convite, deitado (desenho para +y, de pé para quem olha de −z… `r` vira). `dobra` 0 aberto … 1 fechado ao meio; `erra` rad = a metade desencontra; `tinta` 0..1 = quanto já foi desenhado */
export const Convite: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; dobra?: number; erra?: number; tinta?: number }> = ({ p, r, q, s = 1, dobra = 0, erra = 0, tinta = 1 }) => { const [w, h] = FOL, meia = (k: number) => geo(`tp14-meia${k}`, () => { const g = new THREE.PlaneGeometry(w / 2, h, 6, 8), u = g.attributes.uv, a = g.attributes.position; for (let i = 0; i < u.count; i++) { u.setX(i, (k > 0 ? 0.5 : 0) + u.getX(i) * 0.5); a.setX(i, a.getX(i) + (k * w) / 4); a.setZ(i, 0.0016 * Math.sin(i * 1.3) + 0.004 * (Math.abs(a.getX(i)) / (w / 2)) ** 2); } g.computeVertexNormals(); return g; }), M = { map: convT(), lado: THREE.FrontSide, gasto: 0 }, V = { lado: THREE.BackSide, gasto: 0 };
  return <group position={p} {...(q ? { quaternion: q } : { rotation: r })} scale={s}><Traco.Provider value={0.005}><group rotation={[-PI / 2, 0, 0]}><P geo={meia(-1)} m="papel" o={M} traco={false} /><P geo={meia(-1)} m="papel" c="#fff6df" o={V} traco={false} />{tinta < 1 ? <mesh position={[-w / 2 + (w * (1 + tinta)) / 2, 0, 0.0052]} renderOrder={3}><planeGeometry args={[w * (1 - tinta), h * 0.985]} /><meshStandardMaterial color="#fffdf3" roughness={0.95} /></mesh> : null}<group rotation={[0, -PI * 0.985 * dobra, 0]}><group rotation={[0, 0, erra * dobra]}><P geo={meia(1)} m="papel" o={M} traco={false} /><P geo={meia(1)} m="papel" c="#fff6df" o={V} traco={false} /></group></group></group></Traco.Provider></group>; };

/** posição e giro de um bilhete em voo: sai de `a`, cai em `b` com arco `alto` */
export const voa = (a: V3, b: V3, u: number, alto = 0.5): V3 => { const k = cl(u); return [mix(a[0], b[0], k), mix(a[1], b[1], k) + alto * 4 * k * (1 - k), mix(a[2], b[2], k)]; };
void Copias; void seq; void mira;
