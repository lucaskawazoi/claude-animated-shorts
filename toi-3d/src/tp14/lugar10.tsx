// CENA 10 do TP14 · o estádio de noite, ele parado com um pé no ar (a pose da 9.19), a roda de gente em volta, o pombo que choca na cabeça dele, a mão que fecha dedo por dedo,
// e o lado de dentro: gavetas, fios e o motor parado, com ele pequeno e um lampião. As cenas 11 a 13 podem usar tudo daqui.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World } from "../v4/atuar";
import { Dir } from "../v4/luz";
import { Ceu } from "../v4/mundo";
import { Halo, emis } from "../v4/coisas";
import { GEO, Seg, Traco, desenho } from "../v4/malha";
import { MAO, MaoGigante, PoseMao, mixMao } from "../v4/mao-gigante";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { P0, W, loc } from "../v4/util-l2";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { AVO, GIL, NORA } from "../elenco/adultos";
import { AvoE, GilE, NoraE, Preso } from "../elenco/objetos-adultos";
import { CARTEIRO, PADEIRO, PREFEITO } from "../cidade/moradores";
import { Banquinho } from "../pecas/feira/banca";
import { PomboDorme } from "../pecas/bichos/aves";
import { PomboB } from "../pecas/rua/bichos-mais";
import { Engrenagem } from "../pecas/ferro/robo";
import { Ambiente, Amb } from "../pecas/luz";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import type { Saida14 } from "./Ep";
import { CAIO_JOGO, EmVolta, type EstadioP } from "./estadio";
import { Bola14, MesaRacha } from "./lugar-patio";
import { BiciNova } from "./lugar05";
import { BENTO_JOGO, Campo7 } from "./lugar07";
import { EU8, Eu8 } from "./lugar08";
import { PlantaPlastico, VIZINHO14 } from "./lugar04";
import { Trico, palmaM } from "./lugar09";
import { Adulto, Gente, L, LuzCara, NaNuca, NasCostas, S, naCara } from "./util14";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];

// ---------------- onde ele parou (o mesmo ponto e o mesmo giro da cena 9) ----------------
export const HP: V3 = [23.6, 0, 0.5]; const DX = 3.4 - HP[0], DZ = 16.4 - HP[2], DD = Math.hypot(DX, DZ);
export const EX = DX / DD, EZ = DZ / DD, RYM = Math.atan2(EX, EZ);
/** ponto do mundo a partir dele: [para o lado da perna erguida (direita de quem o vê de frente), altura, para a frente dele] */
export const m = (o: V3): V3 => loc(HP[0], HP[2], RYM, o);
/** alguém em pé em [lado, frente], virado para outro ponto [lado, frente] (padrão: ele) */
export const em10 = (a: number, f: number, para: [number, number] = [0, 0], o: Partial<World> = {}): World => { const p = m([a, 0, f]); return { ...W(p[0], p[2], RYM + Math.atan2(para[0] - a, para[1] - f)), ...o }; };
/** de joelhos: o quadril baixa, os pés vão para trás. `d` baixa em metros */
export const joelhos = (w: World, baixa = 0.3, abre = 0.11): World => { const [x, , z] = w.pos, ry = w.ry ?? 0; return { ...w, pos: [x, -baixa, z], wf0: [loc(x, z, ry, [-abre, 0.08, -0.36]), 1], wf1: [loc(x, z, ry, [abre, 0.08, -0.36]), 1] }; };

/** o passo que não terminou: a pose em que ele trava na 9.19 */
export const PARADO: PoseP = { ...F.neutro, tu: 0.9, sweat: 0, a0: 0.85, a1: 0.85, b0: 0.5, b1: 0.5, mo: 0.1, mr: 0.6, mc: -0.05, mw: 0.36, gx: 0, gy: 0, ny: 0, np: -0.02, pit: 0.05, f0: [0.02, 0, -0.02], p0: 0, f1: [0.02, 0.4, 0.4], p1: -0.2, m0: [0.16, -0.82, 0.38], m1: [0.16, -0.84, -0.32], h0: "solta", h1: "solta", cy: -0.12, py: 0.08, o0: 1.04, o1: 1.04 };
export const parado = (x: PoseP = {}, w: World = W(HP[0], HP[2], RYM)) => (): S => ({ p: P0(PARADO, x), w });

// ---------------- o olho sem luz ----------------
const foscoT = () => desenho("c10-olho", 2, 2, 160, (g) => { const G = g.createLinearGradient(0, -1, 0, 1); G.addColorStop(0, "#0d0a18"); G.addColorStop(0.55, "#17132a"); G.addColorStop(1, "#24304a"); g.fillStyle = G; g.beginPath(); g.ellipse(0, 0, 0.93, 0.93, 0, 0, 7); g.fill(); g.globalCompositeOperation = "destination-in"; const A = g.createRadialGradient(0, 0, 0.7, 0, 0, 0.95); A.addColorStop(0, "rgba(0,0,0,1)"); A.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = A; g.fillRect(-1, -1, 2, 2); g.globalCompositeOperation = "source-over"; });
/** o `LuzOlho` apagado da cena 9, mas que some atrás de quem passa na frente dele. `k` 1 aceso … 0 apagado */
export const OlhoFosco: React.FC<{ c: Ctx; f: (u: number) => S; d?: Def; k?: number }> = ({ c, f, d = HEROI, k = 0 }) => { const mt = React.useMemo(() => new THREE.MeshBasicMaterial({ map: foscoT(), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40 }), []); mt.opacity = 1 - k;
  return k > 0.99 ? null : <Preso d={d} at={L(c, f)} t={c.t} seed={1} vida={0}>{(j) => <group position={j.head} quaternion={j.qh} scale={d.headK}>{[-1, 1].map((s) => { const th = s * 0.315; return <mesh key={s} position={[Math.sin(th) * 0.524, -0.034, Math.cos(th) * 0.524]} rotation={[0, th, 0]} scale={[0.076, 0.116, 1]} renderOrder={12} material={mt}><planeGeometry args={[2, 2]} /></mesh>; })}</group>}</Preso>; };

// ---------------- o pombo ----------------
/** onde ele choca: atrás do topete, no espaço da cabeça */
const NINHO: V3 = [0.02, 0.52, -0.14], NINHO_M: V3 = [-0.17, 0.62, 0.0];
/** o pombo na cabeça dele. `chega` = segundos desde que encostou (negativo = vem voando); sem `chega`, já está dormindo */
export const PomboNinho: React.FC<{ c: Ctx; f: (u: number) => S; d?: Def; chega?: number; vai?: number; s?: number; de?: V3; olho?: number; ry?: number }> = ({ c, f, d = HEROI, chega = 9, vai, s = 0.62, de = [0.9, 0.7, 0.5], olho = 0, ry = RYM }) => { const n = naCara(d, f(c.tt), d === EU8 ? NINHO_M : NINHO), lon = vai === undefined ? Math.max(0, -chega) : Math.max(0, vai); if (lon > 1.4) return null;
  if (lon > 0) { const k = lon * 1.35, q: V3 = [n[0] + de[0] * k, n[1] + de[1] * k + 0.05, n[2] + de[2] * k]; return <PomboB p={q} ry={Math.atan2(-de[0], -de[2]) + (vai ? PI : 0)} rx={-0.2} s={s * 0.86} t={c.t} voa={1} />; }
  return chega < 0.75 ? <PomboB p={[n[0], n[1] + 0.02 * Math.abs(Math.sin(chega * 13)) * (1 - chega / 0.75), n[2]]} ry={ry + 0.35 + 0.6 * Math.sin(chega * 8) * (1 - chega / 0.75)} s={s * 0.86} t={c.t} cab={[0, 0.3 * sm(0.3, 0.6, chega), 0]} incha={sm(0.2, 0.6, chega)} palp={0.3 + 0.6 * sm(0.45, 0.7, chega)} semPerna={chega > 0.45} /> : <group position={n} rotation={[0, ry, 0]}><PomboDorme p={[0, -0.02, 0]} t={c.t} s={s} olho={olho} /></group>; };

// ---------------- ele ----------------
type EleP = { c: Ctx; cam: V3; f?: (u: number) => S; q?: number; porta?: number; pombo?: number | null; olho?: number; vaiPombo?: number; semOlho?: boolean; de?: V3 };
/** ele travado: nada nele se mexe, o olho não tem luz, a portinha ficou aberta e o motor parou. `pombo` = segundos desde que o pombo chegou (null = ainda não veio) */
export const Ele10: React.FC<EleP> = ({ c, cam, f = parado(), q = 1700, porta = 0.5, pombo = null, olho = 0, semOlho, de }) => <><Eu8 c={c} cam={cam} f={f} q={q} vida={0} treme={0} abre={porta} giro={1.3} luz={0} />{semOlho ? null : <OlhoFosco c={c} f={f} d={EU8} k={olho} />}{pombo === null ? null : <PomboNinho c={c} f={f} d={EU8} chega={pombo} de={de} />}</>;

// ---------------- a noite no campo ----------------
const AMB_N: Amb = { ceu: "#3a4688", meio: "#4c5290", chao: "#3f3c60", luzes: [[[0.2, 0.7, 0.7], [0.3, 0.3], "#fff3d0", 14], [[-0.5, 0.4, -0.8], [0.9, 0.5], "#7f93ff", 1.6]], i: 0.42 };
/** noite de refletor: chave branca do alto, azul por trás, chão que devolve pouco */
export const luzNoite = (alvo: V3, r = 6, k = 1): React.ReactNode => <><hemisphereLight args={["#a9b6ff", "#5f5894", 0.95 * k]} /><Dir dir={[0.12, 0.8, 0.72]} alvo={alvo} c="#fff2d6" i={1.75 * k} r={r} far={Math.max(50, r * 8)} sombra mole={0.22} /><Dir dir={[0.35, 0.5, -0.9]} alvo={alvo} c="#8ea4ff" i={1.05} /><Ambiente a={AMB_N} /></>;
/** estrelas e lua. `lua` = direção dela a partir da câmera */
export const CeuNoite: React.FC<{ cam: V3; lua?: V3; s?: number }> = ({ cam, lua = [0.62, 0.36, -0.7], s = 15 }) => { const d = V(...lua).normalize().multiplyScalar(300), p: V3 = [cam[0] + d.x, cam[1] + d.y, cam[2] + d.z]; return <><Ceu alto="#0f1548" baixo="#5560bd" nuvens={false} />
  <Copias geo={GEO.sphL} m={emis("#dfe5ff")} sh={false} rs={false} ms={Array.from({ length: 110 }, (_, i): [V3, V3, number] => { const a = rnd(i) * 2 * PI, e = 0.16 + 1.1 * rnd(i * 3); return [[cam[0] + 330 * Math.cos(e) * Math.cos(a), 330 * Math.sin(e), cam[2] + 330 * Math.cos(e) * Math.sin(a)], [0, 0, 0], 0.7 + 1.3 * rnd(i * 7) ** 3]; })} />
  <mesh position={p} scale={s}><sphereGeometry args={[1, 40, 28]} /><meshBasicMaterial color="#fff6d8" fog={false} /></mesh><Halo p={[p[0] - d.x * 0.02, p[1] - d.y * 0.02, p[2] - d.z * 0.02]} s={s * 5.2} c="#aebbff" op={0.5} cam={cam} o={2} /></>; };
export type NoiteP = Omit<Partial<Saida14>, "cam" | "nos"> & { em?: V3; r?: number; lances?: EstadioP["lances"]; lua?: V3; luaS?: number; cara?: number; de?: V3; k?: number; lamp?: [number, number][] };
/** o campo na noite de sábado: arquibancada vazia, chão molhado, a roda de gente em volta dele. Tudo medido a partir dele */
export const noite = (c: Ctx, cam: Cam, nos: React.ReactNode, { em = HP, r = 4, lances = ["principal"], lua, luaS, cara = 0.45, de, k = 1, lamp = LAMP, ...o }: NoiteP = {}): Saida14 => { const alto = cam.p[1] > 2.4; return { cam, luz: <>{luzNoite(em, r, k)}<LuzCara de={de ?? [cam.p[0], cam.p[1] + 1.2, cam.p[2]]} a={em} c="#ffe9cf" k={cara} /></>, boke: 1.8, ao: 0.16, vin: 0.36, sat: 0.02, nevoa: ["#434c9c", 24, 230], ...o,
  nos: <><EmVolta.Provider value={{ cam: cam.p, semCeu: true, hora: 21, tinta: "#8a8ad0" }}><Campo7 t={c.t} mo={1} gente={false} placar={[3, 4]} lances={lances} furo grama={alto ? undefined : [em[0], em[2]]} /></EmVolta.Provider><CeuNoite cam={cam.p} lua={lua} s={luaS} />{lamp.map(([a, f], i) => <LampiaoChao key={i} p={m([a, 0, f])} t={c.t + i * 3} cam={cam.p} />)}{nos}</> }; };

// ---------------- o lampião ----------------
/** o lampião azul de alça de arame: origem na alça (a mão), 0,34 m para baixo. `luz` 0..1 */
export const Lampiao: React.FC<{ t: number; luz?: number; s?: number; c?: string }> = ({ t, luz = 1, s = 1, c = "#3f7fd6" }) => { const k = luz * (0.94 + 0.06 * Math.sin(t * 9) * Math.sin(t * 3.7)), pint = { gasto: 1, lasca: 0.5 }; return <group scale={s}><Traco.Provider value={0.008}>
  <Cano pts={[[-0.066, -0.13, 0], [-0.07, -0.06, 0], [-0.03, 0, 0], [0.03, 0, 0], [0.07, -0.06, 0], [0.066, -0.13, 0]]} d={0.008} m="inox" c="#dfe4f0" traco={0.6} />
  <Torno pts={[[0, -0.09], [0.03, -0.092], [0.038, -0.105], [0.075, -0.13], [0.078, -0.142], [0, -0.142]]} rd={0.004} m="metalPintado" c={c} o={pint} traco={0.8} /><Torno pts={[[0, -0.34], [0.082, -0.34], [0.086, -0.33], [0.082, -0.3], [0.062, -0.282], [0, -0.28]]} rd={0.005} m="metalPintado" c={c} o={pint} traco={0.8} />
  <mesh geometry={GEO.sphL} position={[0, -0.21, 0]} scale={[0.05, 0.085, 0.05]}><meshBasicMaterial color={new THREE.Color("#5a5670").lerp(new THREE.Color("#fff6cf"), cl(k))} toneMapped={false} /></mesh><mesh geometry={GEO.sphL} position={[0, -0.21, 0]} scale={[0.115, 0.13, 0.115]}><meshBasicMaterial color="#ffc866" transparent opacity={0.42 * cl(k)} depthWrite={false} toneMapped={false} /></mesh>
  <P geo={geo("c10-vidro", () => new THREE.LatheGeometry([[0.05, -0.284], [0.062, -0.24], [0.064, -0.19], [0.05, -0.143]].map(([a, b]) => new THREE.Vector2(a, b)), 40))} m="vidro" c="#ffeec4" o={{ op: 0.24, lado: THREE.DoubleSide }} sh={false} />{[0, 1, 2, 3].map((i) => { const a = PI / 4 + (i * PI) / 2; return <Cano key={i} reto pts={[[0.07 * Math.cos(a), -0.292, 0.07 * Math.sin(a)], [0.07 * Math.cos(a), -0.14, 0.07 * Math.sin(a)]]} d={0.006} m="inox" c="#dfe4f0" />; })}</Traco.Provider></group>; };
/** a luz e o clarão do lampião em `p` (a mão) */
export const Clarao: React.FC<{ p: V3; k?: number; cam: V3; forca?: number; d?: number; s?: number }> = ({ p, k = 1, cam, forca = 2.6, d = 5, s = 0.9 }) => k < 0.02 ? null : <><pointLight position={[p[0], p[1] - 0.2, p[2]]} color="#ffc877" intensity={forca * k} distance={d} decay={1.4} /><Halo p={[p[0], p[1] - 0.21, p[2]]} s={s} c="#ffb95a" op={0.5 * k} cam={cam} o={30} /></>;
const LAMP: [number, number][] = [[-1.25, 0.85], [1.35, 0.6]];
const LampiaoChao: React.FC<{ p: V3; t: number; cam: V3 }> = ({ p, t, cam }) => <><group position={[p[0], 0.36, p[2]]}><Lampiao t={t} c="#ffc42e" /></group><Clarao p={[p[0], 0.42, p[2]]} cam={cam} forca={1.7} d={3.6} s={0.8} /></>;

// ---------------- a mão dele, de perto ----------------
const FECHA: PoseMao = { d: [[1.3, 1.25, 0.7, 0], [1.33, 1.25, 0.7, 0], [1.36, 1.25, 0.7, 0.04]], a: [0.2, 0.62, -0.74], b: [-0.6, 0.55, -0.55], concha: 0.35 }, ABRE: PoseMao = { ...MAO.solta, d: [[0.3, 0.3, 0.2, -0.08], [0.32, 0.34, 0.22, 0], [0.36, 0.38, 0.24, 0.1]], a: [0.8, 0.55, -0.2], b: [0.55, 0.82, -0.2], concha: 0.25 };
/** a mão que fecha um dedo de cada vez: `k` = [indicador, médio, mindinho, polegar], 0 aberto … 1 fechado */
export const maoFecha = (k: [number, number, number, number]): PoseMao => { const p = mixMao(ABRE, FECHA, k[3]), d = [0, 1, 2].map((i) => ABRE.d[i].map((v, j) => mix(v, FECHA.d[i][j], k[i]))) as PoseMao["d"]; return { ...p, d, concha: mix(0.25, 0.35, k[1]) }; };
/** a mão dele em close, com a munhequeira do uniforme e o braço até o cotovelo. `q` = para onde os dedos e as costas da mão olham */
export const MaoDele: React.FC<{ k: [number, number, number, number]; p: V3; q: THREE.Quaternion; s?: number; cot: V3; children?: React.ReactNode }> = ({ k, p, q, s = 0.112, cot, children }) => <><MaoGigante pose={maoFecha(k)} p={p} q={q} s={s} lado={-1} semManga semUnha h={0.036}>{children}</MaoGigante><Traco.Provider value={0.02 * s}><Seg a={p} b={cot} r={0.31 * s} r2={0.36 * s} c="#ffffff" /><Seg a={[mix(p[0], cot[0], 0.16), mix(p[1], cot[1], 0.16), mix(p[2], cot[2], 0.16)]} b={[mix(p[0], cot[0], 0.36), mix(p[1], cot[1], 0.36), mix(p[2], cot[2], 0.36)]} r={0.4 * s} c="#17a38f" /><Seg a={[mix(p[0], cot[0], 0.24), mix(p[1], cot[1], 0.24), mix(p[2], cot[2], 0.24)]} b={[mix(p[0], cot[0], 0.29), mix(p[1], cot[1], 0.29), mix(p[2], cot[2], 0.29)]} r={0.412 * s} c="#ff8f2e" /></Traco.Provider></>;

// ---------------- a roda em volta dele ----------------
/** sentado: quadril a `alt` m do chão, pés `frente` m adiante, na altura `pe` */
export const senta = (w: World, d: Def, alt = 0.1, frente = 0.42, pe = 0.05, abre = 0.1): World => { const [x, , z] = w.pos, ry = w.ry ?? 0; return { ...w, pos: [x, alt - (d.foot + d.leg) * (w.k ?? d.k), z], wf0: [loc(x, z, ry, [-abre, pe, frente]), 1], wf1: [loc(x, z, ry, [abre, pe, frente]), 1] }; };
/** triste sem careta: a sobrancelha pesa, a boca só desce um pouco */
export const QUIETO: PoseP = { ...F.neutro, a0: 0.55, a1: 0.55, b0: 0.22, b1: 0.22, mc: -0.22, mw: 0.4, o0: 0.94, o1: 0.94, np: 0.04 };
/** a tristeza de quem está em volta: tira de cada rosto o meio sorriso de fábrica */
export const TRISTE10: PoseP = { ...F.neutro, a0: 0.8, a1: 0.8, b0: 0.2, b1: 0.2, mc: -0.62, mw: 0.42, o0: 0.92, o1: 0.92, np: 0.04 };
export type Da10 = { id: string; d: Def; seed: number; w: () => World; p: (u: number) => PoseP; de?: React.FC<any>; a?: any; com?: (s: S, t: number) => React.ReactNode };
export const BANCO_AVO = 0.78;
export const RODA: Da10[] = [
  { id: "lia", d: LIA, seed: 4, w: () => em10(-0.78, -0.5), p: () => ({ ...TRISTE10, m0: [-0.3, -0.42, 0.55], m1: [-0.3, -0.36, 0.6], h0: "punho", h1: "punho", np: -0.14, gy: 0.3 }) },
  { id: "nora", d: NORA, seed: 8, de: NoraE, a: () => ({ pano: "mao" }), w: () => em10(-1.4, -0.72), p: (u) => ({ ...TRISTE10, m0: [-0.24, -0.34 + 0.03 * Math.sin(u * 3), 0.6], m1: [-0.24, -0.36 - 0.03 * Math.sin(u * 3), 0.6], h0: "punho", h1: "punho" }) },
  { id: "gil", d: GIL, seed: 9, de: GilE, w: () => em10(-1.0, -1.5), p: () => ({ ...TRISTE10, m0: [-0.2, -0.75, 0.42], m1: [-0.24, -0.72, 0.46], h0: "punho", h1: "punho", np: 0.12 }) },
  { id: "carteiro", d: CARTEIRO, seed: 35, w: () => em10(-2.05, -1.45), p: () => ({ ...TRISTE10, m0: [0.1, -0.92, 0.1], m1: [-0.34, -0.3, 0.52], h1: "aberta", np: 0.08 }) },
  { id: "padeiro", d: PADEIRO, seed: 36, w: () => em10(-0.35, -2.3), p: () => ({ ...TRISTE10, m0: [-0.5, -0.5, 0.5], m1: [-0.5, -0.44, 0.56], h0: "punho", h1: "punho" }) },
  { id: "teo", d: TEO, seed: 11, w: () => em10(0.72, -1.2), p: () => ({ ...TRISTE10, m0: [-0.12, -0.6, 0.5], m1: [-0.12, -0.6, 0.5], h0: "aberta", h1: "aberta", np: 0.14 }), com: (s) => { const a = palmaM(TEO, s, 0), b = palmaM(TEO, s, 1); return <Bola14 p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.02, (a[2] + b[2]) / 2]} s={0.23} />; } },
  { id: "bento", d: BENTO_JOGO, seed: 53, w: () => em10(1.12, -0.52), p: () => ({ ...TRISTE10, tears: 0.2, m0: [-0.26, -0.3, 0.56], m1: [-0.26, -0.3, 0.56], h0: "punho", h1: "punho", np: -0.06, gy: 0.2 }) },
  { id: "prefeito", d: PREFEITO, seed: 33, w: () => em10(1.55, -1.3), p: () => ({ ...TRISTE10, /* sem o sorriso de foto */ blush: 1, m0: [-0.2, -0.74, 0.42], m1: [-0.24, -0.7, 0.46], h0: "punho", h1: "punho", np: 0.14 }) },
  { id: "vizinho", d: VIZINHO14, seed: 21, w: () => em10(1.95, -0.2), p: () => ({ ...TRISTE10, m0: [0.14, -0.92, 0.1], m1: [-0.2, -0.42, 0.6], h1: "punho" }), com: (s) => { const b = palmaM(VIZINHO14, s, 1); return <PlantaPlastico p={[b[0], b[1] - 0.06, b[2]]} s={0.62} />; } },
  { id: "avo", d: AVO, seed: 3, de: AvoE, w: () => senta(em10(-1.6, 0.35), AVO, 0.45, 0.24, 0.1, 0.08), p: (t) => ({ ...TRISTE10, np: 0.16, m0: [-0.06, -0.3 + 0.03 * Math.sin(t * 19), 0.6], m1: [-0.06, -0.3 - 0.03 * Math.sin(t * 19), 0.6], h0: "punho", h1: "punho" }), com: (s, t) => <><Trico a={palmaM(AVO, s, 0)} b={palmaM(AVO, s, 1)} t={t} /><group position={[s.w.pos[0], 0, s.w.pos[2]]} scale={BANCO_AVO}><Banquinho /></group></> },
  { id: "caio", d: CAIO_JOGO, seed: 60, w: () => senta(em10(1.85, 1.0), CAIO_JOGO, 0.14, 0.44, 0.05, 0.14), p: () => ({ ...TRISTE10, cp: 0.16, m0: [-0.1, -0.5, 0.6], m1: [-0.1, -0.5, 0.6], h0: "solta", h1: "solta", np: 0.1 }) },
  { id: "duda", d: DUDA, seed: 61, w: () => senta(em10(-0.66, 0.16, [-0.35, 1.4]), DUDA, 0.1, 0.4), p: () => ({ ...TRISTE10, m0: [-0.3, -0.62, 0.5], m1: [-0.3, -0.62, 0.5], h0: "punho", h1: "punho", nr: -0.1 }) },
];
/** a roda. `tira` = quem o plano anima à parte · `so` = só estes · `muda` = pose por cima, em segundos do plano · `onde` = outro lugar · `tT` = relógio do tricô */
export const Roda: React.FC<{ c: Ctx; cam: V3; tira?: string[]; so?: string[]; muda?: Record<string, (u: number) => PoseP>; onde?: Record<string, (u: number) => World>; q?: number; tT?: number }> = ({ c, cam, tira = [], so, muda = {}, onde = {}, q = 800, tT = c.t }) => <>{RODA.filter((g) => !tira.includes(g.id) && (!so || so.includes(g.id))).map((g) => { const f = (u: number): S => ({ p: P0(g.p(g.id === "avo" ? tT : c.t - c.tt + u), muda[g.id]?.(u) ?? {}), w: onde[g.id]?.(u) ?? g.w() }), r = { c, cam, f, seed: g.seed, q }; return <React.Fragment key={g.id}>{g.de ? <Adulto de={g.de} a={g.a} {...r} /> : <Gente d={g.d} {...r} />}{g.com?.(f(c.tt), tT)}</React.Fragment>; })}</>;

// ---------------- dentro dele ----------------
const AZ1 = "#2c3a86", AZ2 = "#46589e", AMB_D: Amb = { ceu: "#1a225c", meio: "#141a48", chao: "#0c1030", luzes: [[[0.4, 0.5, 0.6], [0.3, 0.4], "#ffcf8a", 5], [[-0.7, 0.5, -0.5], [0.6, 0.9], "#4a66ff", 1.6]], i: 0.4 };
/** passo das gavetas (m): coluna, fileira; altura da primeira */
export const GV = { w: 0.66, h: 0.5, y0: 0.3, z: -1.25 };
export const gaveta = (i: number, j: number): V3 => [i * GV.w, GV.y0 + j * GV.h, GV.z];
/** quanto a gaveta sai para fora, em metros, toda aberta */
export const SAI = 0.44;
const GERAL: [V3, number, number, number, string, string][] = [[[-6.4, 5.2, -7.5], 5.6, 24, 0.3, "ferro", "#55659f"], [[2.6, 6.6, -9], 4.6, 20, 0.12, "latao", "#8d7a4a"], [[10.2, 3.6, -8], 5.4, 22, 0.5, "ferro", "#4a5a98"], [[-1.2, 1.0, -6.5], 2.8, 16, 0.2, "cobre", "#8a5a4a"], [[6.0, 10.6, -8.5], 3.0, 15, 0.1, "ferro", "#6474ac"], [[-3.2, 12.2, -9], 3.6, 17, 0.4, "cobre", "#7a5560"]];
type DentroP = { c: Ctx; cam: V3; /** gavetas abertas: [coluna, fileira, quanto, o que tem dentro] */ abertas?: [number, number, number, React.ReactNode?][]; parede?: boolean; engrenagens?: boolean; /** a última gaveta: um fio de luz na fresta, e fio nenhum saindo dela */ fresta?: number; larg?: number; alto?: number };
export const FRESTA: [number, number] = [-3, 4];
/** o escuro azul: a parede de gavetas (de pé em z = −1,25) e, atrás e em cima, engrenagens paradas do tamanho de prédios */
export const Dentro: React.FC<DentroP> = ({ cam, abertas = [], parede = true, engrenagens = true, fresta = 0, larg = 9, alto = 7 }) => { const fora = new Set(abertas.map(([i, j]) => `${i}|${j}`)), [fi, fj] = FRESTA, q = gaveta(fi, fj); const lista: [number, number][] = []; for (let i = -larg; i <= larg; i++) for (let j = 0; j < alto; j++) if (!fora.has(`${i}|${j}`)) lista.push([i, j]);
  return <><mesh renderOrder={-20}><sphereGeometry args={[60, 32, 20]} /><meshBasicMaterial color="#0b0f34" side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
    <Caixa s={[34, 0.2, 26]} rd={0.02} p={[0, -0.1, 0]} m="metalPintado" c="#26326f" o={{ m: 3, gasto: 0.6, sob: "#5c6cb0" }} />
    {engrenagens ? GERAL.map(([p, r, n, g, mt, co], i) => <Engrenagem key={i} p={p} r={r} n={n} e={0.9} giro={g} m={mt} c={co} furos={5 - (i % 2)} />) : null}
    {parede ? <><Caixa s={[(2 * larg + 1) * GV.w + 0.3, alto * GV.h + 0.34, 0.5]} rd={0.03} p={[0, (alto * GV.h) / 2 + 0.06, GV.z - 0.3]} m="metalPintado" c="#1f2a66" o={{ m: 2, gasto: 0.7, sob: "#5c6cb0" }} />
      <Copias geo={geo("c10-frente", () => { const s = new THREE.Shape(), a = GV.w / 2 - 0.03, b = GV.h / 2 - 0.03, r = 0.05; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); })} m="metalPintado" o={{ m: 0.8, gasto: 0.7, sob: "#8c9ad6" }} ms={lista.map(([i, j]) => [gaveta(i, j), [0, 0, 0.012 * (rnd(i * 7 + j) - 0.5)], 1, (i * 3 + j * 5) % 4 === 0 ? AZ2 : (i + j) % 3 === 0 ? "#38488f" : AZ1])} />
      <Copias geo={puxadorG()} m="latao" c="#d9a94a" ms={lista.map(([i, j]) => { const g = gaveta(i, j); return [[g[0], g[1], g[2] + 0.05]]; })} /></> : null}
    {abertas.map(([i, j, k, dentro], n) => <Gaveta key={n} p={gaveta(i, j)} k={k}>{dentro}</Gaveta>)}
    {fresta > 0.01 ? <>{([[0, GV.h / 2 - 0.012, GV.w - 0.05, 0.02], [GV.w / 2 - 0.012, 0, 0.018, GV.h - 0.06], [-GV.w / 2 + 0.012, 0, 0.014, GV.h - 0.06]] as const).map(([x, y, a, b], n) => <mesh key={n} position={[q[0] + x, q[1] + y, q[2] + 0.052]} scale={[a, b, 1]}><planeGeometry args={[1, 1]} /><meshBasicMaterial color={new THREE.Color("#ffd27a").multiplyScalar(0.25 + 0.95 * fresta)} toneMapped={false} fog={false} /></mesh>)}<Halo p={[q[0], q[1] + 0.12, q[2] + 0.1]} s={1.15} c="#ffb04a" op={0.62 * fresta} cam={cam} o={20} /></> : null}</>; };
const puxadorG = () => geo("c10-puxador", () => new THREE.TorusGeometry(0.075, 0.014, 10, 22, PI).rotateZ(PI));
/** uma gaveta de verdade, `k` 0..1 aberta; o que tem dentro anda com ela (zero no meio do fundo) */
export const Gaveta: React.FC<{ p: V3; k: number; children?: React.ReactNode }> = ({ p, k, children }) => { const w = GV.w - 0.06, h = GV.h - 0.06, f = SAI + 0.06, O = { m: 0.8, gasto: 0.7, sob: "#8c9ad6" }; return <><mesh position={[p[0], p[1], p[2] + 0.01]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#070a24" /></mesh><group position={[p[0], p[1], p[2] + k * SAI]}><Caixa s={[w, h, 0.05]} rd={0.03} m="metalPintado" c={AZ2} o={O} p={[0, 0, 0.02]} /><P geo={puxadorG()} m="latao" c="#e8b85a" p={[0, 0, 0.055]} />
  <Caixa s={[w - 0.05, 0.02, f]} rd={0.004} p={[0, -h / 2 + 0.03, -f / 2]} m="metalPintado" c="#32428f" o={O} />{[-1, 1].map((s) => <Caixa key={s} s={[0.018, h * 0.52, f]} rd={0.004} p={[s * (w / 2 - 0.03), -h * 0.21, -f / 2]} m="metalPintado" c="#32428f" o={O} />)}<group position={[0, -h / 2 + 0.045, -f / 2 - 0.01]}>{children}</group></group></>; };
/** o fio que sai de cada feito e vai para o motor */
export const FioMotor: React.FC<{ pts: V3[]; d?: number; c?: string }> = ({ pts, d = 0.02, c = "#ff8a3c" }) => <Cano pts={pts} d={d} m="borracha" c={c} seg={60} traco={0.4} />;
/** os feitos, do tamanho de uma gaveta: a mesa rachada, a bicicleta, os quatro gols */
export const MesaMini: React.FC = () => <group scale={0.27} rotation={[0, PI / 2, 0]}><MesaRacha p={[0, 0, 0]} racha={1} abre={0.6} /></group>;
export const BiciMini: React.FC<{ t: number }> = ({ t }) => <group scale={0.3} position={[-0.03, 0.03, 0]}><BiciNova p={[0, 0.02, 0]} ry={PI / 2 + 0.25} t={t} roda={0} /></group>;
export const GolsMini: React.FC = () => <>{([[-0.17, 0.05], [-0.05, -0.07], [0.07, 0.06], [0.18, -0.04]] as const).map(([x, z], i) => <Bola14 key={i} p={[x, 0.062, z]} s={0.12} r={[i, i * 2, 0.3]} />)}</>;
/** ele por dentro: seco, de moletom, do tamanho de sempre, com o lampião na mão `i` */
export const EleDentro: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; mao: V3; luz?: number; vida?: number }> = ({ c, cam, f, q = 1800, mao: alvo, luz = 1, vida = 1 }) => { /* pendurado na mão de verdade, que pode não alcançar o alvo */ const s = f(c.tt), dist = (p: V3) => Math.hypot(p[0] - alvo[0], p[1] - alvo[1], p[2] - alvo[2]), a = palmaM(HEROI, s, 0), b = palmaM(HEROI, s, 1), mao = dist(a) < dist(b) ? a : b; return <><Gente c={c} cam={cam} d={HEROI} f={f} seed={1} q={q} vida={vida} /><NasCostas c={c} f={f} n={0} treme={0} vida={vida} /><NaNuca c={c} f={f} abre={0.02} luz={0} vida={vida} /><group position={mao} rotation={[0.06 * Math.sin(c.t * 2.1), 0, 0.08 * Math.sin(c.t * 1.7)]}><Lampiao t={c.t} luz={luz} /></group></>; };
/** luz do lado de dentro: quase nada, azul, e o lampião */
export const dentro = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Omit<Partial<Saida14>, "cam" | "nos"> & { mao: V3; luz?: number; em?: V3; r?: number; forca?: number; cara?: number }): Saida14 => { const { mao, luz = 1, em = mao, r = 3, forca = 4.2, cara = 0.32, ...x } = o; return { cam, luz: <><hemisphereLight args={["#6f86ff", "#1b2058", 0.5]} /><Dir dir={[-0.5, 0.75, 0.35]} alvo={em} c="#6f8cff" i={0.75} r={r} sombra mole={0.4} /><Dir dir={[0.3, 0.4, -0.9]} alvo={em} c="#7f7cff" i={0.5} /><LuzCara de={[mix(mao[0], cam.p[0], 0.5), mao[1] + 0.1, mix(mao[2], cam.p[2], 0.5)]} a={em} c="#ffcf8f" k={cara * luz} /><Ambiente a={AMB_D} /></>, boke: 1.6, ao: 0.16, vin: 0.5, sat: 0.02, nevoa: ["#10164a", 5, 30], ...x, nos: <>{nos}<Clarao p={mao} k={luz} cam={cam.p} forca={forca} d={7} s={1.3} /></> }; };
