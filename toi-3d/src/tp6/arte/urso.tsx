// O PIJAMA DE URSO (arte 2): ele com três anos. Pelúcia de carneirinho que já embolou, barriga creme costurada à mão, capuz com forro, rabo de pompom.
// Uso: a orelha esquerda foi recosturada com linha laranja (o monstro puxou), o joelho ralado virou remendo de feltro, o botão de baixo está pendurado por um fio.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, V3, cl, rnd, sm } from "../../v4/num";
import type { Pessoa } from "../../v4/atuar";
import { GEO, TM, Traco, desenho, inkM } from "../../v4/malha";
import { Raio } from "../../v4/ator";
import { mat } from "../../pecas/materia";
import { Copias, geo } from "../../pecas/formas";
import { Pelo, PeloP } from "../../pecas/bichos/pelo";
import type { Roupa2, SobreP } from "../../pecas/roupa/Corpo";
import type { Pano } from "../../pecas/roupa/pano";
import { Anel } from "../../pecas/roupa/lia";

const URSO = "#c07c3c", ESC = "#8a5226", CREME = "#ffe6bd", LAR = "#ff9a3c", ROSA = "#ffab98";
/** o carneirinho: fio curto e enrolado, cor vinda do desenho */
const Fofo: React.FC<Omit<PeloP, "L"> & { L?: number }> = (p) => <Pelo L={0.026} n={11} d={120} tufo={15} junta={0.62} la={0.75} pe={0.2} cai={0.12} raiz="#8a5a44" halo={0.5} ponta={0.3} {...p} />;
/** contorno por fora do fio (o pelo cobre o traço de dentro) */
const Traço: React.FC<{ g: THREE.BufferGeometry; k?: number; p?: V3; r?: V3; s?: V3 }> = ({ g, k = 2.1, p, r, s }) => { const w = React.useContext(Traco); return <mesh geometry={g} material={inkM(w * k, undefined, undefined, -2.6)} position={p} rotation={r} scale={s} />; };

const lavado = (g: G, W: number, H: number, s: number) => { for (let i = 0; i < 260 * W * H; i++) { const r = 0.03 + 0.07 * rnd(i * 5 + s); g.fillStyle = rnd(i + s) > 0.5 ? "rgba(255,206,140,0.14)" : "rgba(96,48,14,0.12)"; g.beginPath(); ell(g, (rnd(i * 3 + s) - 0.5) * W, (rnd(i * 7 + s) - 0.5) * H, r, r * 0.7); g.fill(); } };
const base = (g: G, W: number, H: number, s: number, c = URSO) => { g.fillStyle = c; g.fillRect(-W / 2, -H / 2, W, H); lavado(g, W, H, s); };
const troncoT = () => desenho("urso2-corpo", 2, 1, 512, (g: G) => { base(g, 2, 1, 1); g.fillStyle = CREME; g.beginPath(); ell(g, 0, 0.1, 0.27, 0.34); g.fill(); // a barriga encardida onde ele arrasta no chão
  const q = g.createRadialGradient(0, 0.36, 0.02, 0, 0.36, 0.26); q.addColorStop(0, "rgba(168,120,70,0.5)"); q.addColorStop(1, "rgba(168,120,70,0)"); g.fillStyle = q; g.beginPath(); ell(g, 0, 0.1, 0.27, 0.34); g.fill();
  g.strokeStyle = "rgba(96,52,20,0.85)"; g.lineWidth = 0.02; g.beginPath(); ell(g, 0, 0.1, 0.28, 0.35); g.stroke(); for (const s of [-0.5, 0.5]) { g.strokeStyle = "rgba(96,48,14,0.5)"; g.lineWidth = 0.02; g.beginPath(); g.moveTo(s, -0.5); g.lineTo(s, 0.5); g.stroke(); } });
const mangaT = () => desenho("urso2-manga", 1, 1, 256, (g: G) => base(g, 1, 1, 11));
const pernaT = (i: number) => desenho(`urso2-perna${i}`, 1, 1, 256, (g: G) => base(g, 1, 1, 21 + i));
const pe = (n: "malha" | "veludo" | "algodao" | "moletom", c: string, o = {}) => mat(n, c, { gasto: 0, m: 0.08, ...o });

/** tornozelo e punho: canelado que aperta */
const Punho: React.FC<{ q: Pano; de?: number }> = ({ q, de = 0.86 }) => { const an = React.useMemo(() => new Anel(8, 132), []); an.set(q, (b, a) => [de + (1 - de) * Math.min(1, b * 1.05), (b < 0.02 || b > 0.99 ? -0.004 : 0.016 + 0.01 * Math.sin(PI * b)) + 0.0065 * (Math.abs(Math.cos(a * PI * 22)) ** 0.8 - 0.5), 0.018 * sm(0.85, 1, b)]); return <TM geo={an.g} c={ESC} mat={pe("malha", ESC, { uv: [0.4, 0.06], lado: THREE.DoubleSide })} rs pz={-1.4} />; };
const pontoG = () => geo("urso-ponto", () => { const g = new THREE.CapsuleGeometry(0.5, 2, 3, 6); return g; });
/** linha à mão em volta da barriga, cada ponto de um tamanho */
const Pontos: React.FC<{ q: Pano }> = ({ q }) => { const ms: [V3, V3, V3][] = Array.from({ length: 34 }, (_, i) => { const a = (i / 34) * 2 * PI, x = (0.272 * Math.cos(a)) / 2, v = 0.4 + 0.34 * Math.sin(a), e = q.em(cl(v / 0.875 + (rnd(i) - 0.5) * 0.01), x, 0.026), m = new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora), r = new THREE.Euler().setFromRotationMatrix(m.multiply(new THREE.Matrix4().makeRotationZ(-a + (i % 2 ? 0.5 : -0.35)))); return [[e.p.x, e.p.y, e.p.z], [r.x, r.y, r.z], [0.0075, 0.0085 + 0.004 * rnd(i * 3), 0.0075]]; }); return <Copias geo={pontoG()} m="algodao" c={LAR} ms={ms} sh={false} />; };
const botaoG = () => geo("urso-botao", () => { const g = new THREE.LatheGeometry([[0.0001, -0.1], [0.44, -0.09], [0.5, 0], [0.46, 0.1], [0.36, 0.12], [0.28, 0.05], [0.0001, 0.04]].map(([a, b]) => new THREE.Vector2(a, b)), 36); g.rotateX(PI / 2); return g; });
const Botao: React.FC<{ q: Pano; u: number; x?: number; solto?: number; c: string; s?: number }> = ({ q, u, x = 0, solto = 0, c, s = 0.085 }) => { const e = q.em(u, x, 0.034 + solto * 0.02), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora)); return <group position={e.p} quaternion={Q}><group position={[0, -solto * 0.05, 0]} rotation={[0.5 * solto, 0.2 * solto, 0.6 * solto]} scale={s}><TM geo={botaoG()} c={c} mat={mat("madeira", c, { m: 0.4, gasto: 0.4 })} ol={0.7} />{[[-1, -1], [1, 1], [-1, 1], [1, -1]].map(([a, b], i) => <mesh key={i} geometry={GEO.sphL} material={pe("algodao", LAR)} position={[a * 0.11, b * 0.11, 0.06]} scale={[0.1, 0.1, 0.06]} />)}</group></group>; };

const remT = () => desenho("urso2-remendo", 1, 1, 256, (g: G) => { g.fillStyle = "#4f9df0"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 420; i++) { g.strokeStyle = rnd(i) > 0.5 ? "rgba(190,226,255,0.35)" : "rgba(20,60,130,0.3)"; g.lineWidth = 0.008; const x = rnd(i * 3) - 0.5, y = rnd(i * 7) - 0.5, a = rnd(i * 5) * 6.28; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.05 * Math.cos(a), y + 0.05 * Math.sin(a)); g.stroke(); } });
const Remendo: React.FC<{ q: Pano }> = ({ q }) => { const e = q.em(0.56, 0.02, 0.03), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora)); return <group position={e.p} quaternion={Q}><group rotation={[0, 0, 0.14]}><TM geo={GEO.capo} c="#ffffff" mat={mat("algodao", "#ffffff", { map: remT(), m: 0.06, gasto: 0 })} s={[0.13, 0.12, 0.018]} ol={0.5} />
  <Copias geo={pontoG()} m="algodao" c={LAR} sh={false} ms={Array.from({ length: 14 }, (_, i) => { const l = Math.floor(i / 3.5), f = ((i % 3.5) + 0.4) / 3.5 - 0.5, X = l === 0 ? f : l === 1 ? 0.5 : l === 2 ? -f : -0.5, Y = l === 0 ? 0.5 : l === 1 ? -f : l === 2 ? -0.5 : f; return [[X * 0.13, Y * 0.12, 0.009], [0, 0, l % 2 ? PI / 2 : 0], [0.006, 0.009, 0.006]] as [V3, V3, V3]; })} /></group></group>; };

const Sobre: React.FC<SobreP> = ({ tronco: q, mangas, pernas, sx }) => { const r = q.em(0.16, 0.5, 0.035); return (<>
  <Traço g={q.g} /><Fofo geo={q.g} map={troncoT()} tubo={[0.33, 0.56]} />
  {mangas.map((m, i) => <React.Fragment key={`m${i}`}><Traço g={m.g} /><Fofo geo={m.g} map={mangaT()} tubo={[0.1, 0.54]} /></React.Fragment>)}
  {pernas.map((m, i) => <React.Fragment key={`p${i}`}><Traço g={m.g} /><Fofo geo={m.g} map={pernaT(i)} tubo={[0.12, 0.4]} /><Punho q={m} /></React.Fragment>)}
  <Pontos q={q} /><Botao q={q} u={0.93} c="#e2a45a" /><Botao q={q} u={0.79} x={0.004} solto={1} c="#b9743a" />
  {pernas[1] ? <Remendo q={pernas[1]} /> : null}
  {/* o rabo: balança com o quadril */}<group position={r.p}><Traço g={GEO.sphM} s={[0.17, 0.17, 0.17]} /><Fofo geo={GEO.sphM} c={CREME} s={0.17} p={[0.04 * sx, 0, 0]} d={90} tufo={9} /></group></>); };
export const ROUPA_URSO: Roupa2 = { Gola: (p) => <GolaUrsoN {...p} />, ribs: [0, 24], g: 1.15, dobra: [0.75, 0.7, 0.6], blusa: () => pe("moletom", URSO, { map: troncoT(), uv: [2, 1] }), manga: () => pe("moletom", URSO), perna: () => pe("moletom", URSO), punho: () => pe("malha", ESC, { uv: [0.4, 0.06] }), Sobre };

// ---------------- o capuz ----------------
/** casca aberta na cara. Os pontos sobem (senão a casca nasce do avesso e o que se vê é o contorno) */
const casca = () => geo("urso2-casca", () => { const g = new THREE.LatheGeometry(Array.from({ length: 37 }, (_, i) => { const a = PI - (PI - 0.888) * (i / 36); return new THREE.Vector2(Math.max(0.0001, 0.6 * Math.sin(a)), 0.6 * Math.cos(a)); }), 96); g.rotateX(PI / 2); return g; });
/** a aba: canelado grosso */
const aba = () => geo("urso2-aba", () => { const g = new THREE.TorusGeometry(0.466, 0.05, 16, 264), P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(y, x), l = Math.hypot(x, y), k = 1 + 0.17 * (Math.abs(Math.cos(a * 33)) ** 0.8 - 0.6), q = (l - 0.466) * k + 0.466; P.setXYZ(i, (x / l) * q, (y / l) * q, z * k); } g.computeVertexNormals(); return g; });
const PC: V3 = [0, 0.02, -0.085];
export const CapuzUrsoN: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, gira = 0 }) => (<><Traço g={casca()} p={PC} k={2.3} /><Fofo geo={casca()} c={URSO} p={PC} d={92} tufo={9} pente={[0, 0, -1]} n={13} L={0.032} />
  <mesh geometry={casca()} material={pe("moletom", "#e8b878", { lado: THREE.BackSide, m: 0.12 })} position={PC} scale={0.985} receiveShadow />
  <TM geo={aba()} c={ESC} mat={pe("malha", ESC, { m: 0.1 })} p={[0, 0.02, 0.3]} />
  {[-1, 1].map((s) => <group key={s} position={[s * 0.36, 0.47, 0.03]} rotation={[0.1 + 0.25 * sz + (s < 0 ? 0.28 : 0), 0, -s * (s < 0 ? 0.72 : 0.5) - sx * 0.3]}><Traço g={GEO.sphM} s={[0.3, 0.3, 0.16]} /><Fofo geo={GEO.sphM} c={URSO} s={[0.3, 0.3, 0.16]} d={92} tufo={9} /><mesh geometry={GEO.sphM} material={pe("veludo", ROSA)} position={[0, -0.012, 0.055]} scale={[0.185, 0.18, 0.1]} receiveShadow />
    {/* a esquerda foi recosturada com linha laranja, e a linha sobrou */}{s < 0 ? <Copias geo={pontoG()} m="algodao" c={LAR} sh={false} ms={Array.from({ length: 9 }, (_, i) => { const a = -PI / 2 + (i - 4) * 0.27; return [[0.15 * Math.cos(a), 0.15 * Math.sin(a) + 0.012, 0.062 - 0.012 * Math.abs(i - 4)], [0.3, 0, a + PI / 2 + (i % 2 ? 0.5 : -0.4)], [0.011, 0.016, 0.011]] as [V3, V3, V3]; })} /> : null}</group>)}
  <group rotation={[0, gira * 0.5, 0]}><Raio p={[0.03, 0.32, 0.395]} r={[0.35 + sz * 0.5, 0, -0.18 - sx * 0.6]} s={0.62} c="#2b2764" b={0.35 + sx + tu} /></group></>);
export const GolaUrsoN: NonNullable<Pessoa["Gola"]> = () => <TM geo={geo("urso2-gola", () => { const g = new THREE.TorusGeometry(0.17, 0.05, 14, 180), P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(y, x), l = Math.hypot(x, y), k = 1 + 0.15 * (Math.abs(Math.cos(a * 22)) ** 0.8 - 0.6); P.setXYZ(i, (x / l) * ((l - 0.17) * k + 0.17), (y / l) * ((l - 0.17) * k + 0.17), z * k); } g.computeVertexNormals(); return g; })} c={ESC} mat={pe("malha", ESC, { m: 0.08 })} r={[PI / 2 - 0.12, 0, 0]} s={[1, 0.92, 1]} />;
