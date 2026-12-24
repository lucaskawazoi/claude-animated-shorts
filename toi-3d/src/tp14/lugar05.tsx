// A rua de casa na quarta do guindaste (TP14, cena 5): o meio da rua é o zero, x para leste, z para o sul. O guindaste vem de oeste, o ímã passa por cima da calçada sul.
// Aqui moram: a bicicleta nova do Bento, o capacete, a carta do carteiro, o que grudou no ímã, a rua inteira (`POVO`) e o vento que não existe (`vento`).
import React from "react";
import * as THREE from "three";
import { Cidade } from "../cidade/Cidade";
import { ancora } from "../cidade/mapa";
import * as R from "../cidade/moradores";
import { Some } from "../cidade/gente";
import { TEO, DUDA, LIA, HEROI } from "../elenco/gente";
import { naRoupa } from "../elenco/objetos-adultos";
import { GuindasteNovo, EIXO, LANCA, MOTORISTA as BANCO } from "../pecas/ferro/guindaste";
import { Bacia, GeladeiraVelha, Panela, Placa, Tampa } from "../pecas/ferro/sucata";
import { Caixa, Cano, Copias, P, Torno, almofada, geo, superficie } from "../pecas/formas";
import type { Cam, Ctx } from "../v4/palco";
import { Def, J, PoseP, solve } from "../v4/atuar";
import { GEO } from "../v4/malha";
import { PI, V3, cl, kf, mix, rnd, sm } from "../v4/num";
import type { Rua, Saida14 } from "./Ep";
import { T } from "./tempo";
import { S, naRua } from "./util14";

const DS = THREE.DoubleSide;
/** o zero desta cena na cidade: a linha em que o caminhão anda, 0,95 m ao norte do meio da Rua de casa, entre a casa do Hajrudin e a do Teo */
export const A = ancora([-152, 0, -58.55]);
/** altura do chão: asfalto de −1,35 a 3,25; calçada sul até 5,55, grama até 6,4 e aí começa a cerca viva (0,95 m de altura: câmera baixa não passa daqui) */
export const CH = (z: number) => (z > -1.35 && z < 3.25 ? 0.02 : 0.14);
type O = { foco?: number | V3; faixa?: number; boke?: number; ao?: number; tremor?: Saida14["tremor"]; hora?: number; /** onde a sombra é nítida */ em?: V3; r?: number; rua?: Partial<Rua> };
/** plano na rua: câmera, foco e gente em metros daqui. A cidade entra sem os moradores dela (os desta manhã são `POVO`) */
export const naQuarta = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O = {}): Saida14 => { const { em = cam.l, r = 7, hora = 9.4, foco, rua, ...x } = o, cm: Cam = { ...cam, p: A.em(cam.p), l: A.em(cam.l) };
  return naRua(cm, <><Some.Provider value={["heroi", "mae", "avo", "lia", "teo", "duda"]}><Cidade cam={cm.p} t={c.t + 40} hora={hora} noite={0} sem={["passeio", "transito", "vida"]} semGente={["casa"]} /></Some.Provider><group position={A.p}>{nos}</group></>, { hora, boke: 1.2, ao: 0.16, ...x, foco: Array.isArray(foco) ? A.em(foco) : foco, rua: { sombra: { p: A.em([em[0], 0.6, em[2]]), r }, ...rua } }); };

// ---------------- o guindaste ----------------
const ANG = 1.25, GIRO = -1.2, CABO = 5.55, LX = EIXO[0] + LANCA * Math.cos(ANG) + 0.18, LY = EIXO[1] + LANCA * Math.sin(ANG), FIO = CABO + 3.74;
/** altura da face do ímã; x dela com o guindaste parado; z da linha em que ela passa */
export const FACE = LY - FIO, PX0 = -1.2, IX = LX * Math.cos(GIRO), IZ = -LX * Math.sin(GIRO);
const RE = T("5.12", "começa");
/** o quanto ele já veio de ré, em metros, no segundo `t` do filme: um tranco, e vem vindo */
export const re = (t: number) => kf(t, [[RE, 0], [RE + 0.3, 0.16, "out"], [RE + 0.6, 0.22, "sm"], [RE + 1.7, 0.8, "sm"], [RE + 3.0, 1.25, "out"]]);
/** o quanto o ímã é puxado para o lado dele (m, para oeste) */
export const estica = (t: number) => kf(t, [[T("5.7"), 0.05], [T("5.9"), 0.1], [T("5.9") + 0.3, 0.3, "back"], [T("5.10"), 0.12, "sm"], [T("5.11") + 0.2, 0.12], [T("5.11") + 0.52, 0.72, "back"], [RE + 0.2, 0.8, "sm"], [RE + 3.0, 0.7, "sm"], [T("5.13") + 0.25, 0.1, "sm"]]);
export type Est = { px: number; dx?: number; dz?: number; giro?: number; cabo?: number; pz?: number; ry?: number; liga?: number; treme?: number };
/** o estado do guindaste no segundo `t`: anda, estica, balança um tico */
export const est = (t: number): Est => ({ px: PX0 - re(t), dx: -estica(t) + 0.03 * Math.sin(t * 2.1), dz: 0.03 * Math.cos(t * 1.7), treme: 0.15 + 0.5 * sm(T("5.11"), T("5.11") + 0.3, t) * (1 - sm(RE + 2.6, RE + 3.2, t)) });
/** centro da face do ímã */
export const imaDe = (e: Est): V3 => { const g = e.giro ?? GIRO, ry = e.ry ?? 0, L = (e.cabo ?? CABO) + 3.74, h = Math.hypot(e.dx ?? 0, e.dz ?? 0), a = g + ry; return [e.px + LX * Math.cos(a) + (e.dx ?? 0), LY - Math.sqrt(L * L - h * h), (e.pz ?? 0) - LX * Math.sin(a) + (e.dz ?? 0)]; };
/** o caminhão inteiro. `n` = quantas coisas já grudaram no ímã · `patina` = rad a mais nas rodas */
export const Guindaste: React.FC<{ t: number; e: Est; n?: number; patina?: number; preso?: React.ReactNode }> = ({ t, e, n = 5, patina = 0, preso }) => { const g = e.giro ?? GIRO, ry = e.ry ?? 0, a = g + ry, L = (e.cabo ?? CABO) + 3.74, X = e.dx ?? 0, Z = e.dz ?? 0, lx = X * Math.cos(a) - Z * Math.sin(a), lz = X * Math.sin(a) + Z * Math.cos(a);
  return <GuindasteNovo p={[e.px, 0.02, e.pz ?? 0]} ry={ry} t={t} ang={ANG} giro={g} cabo={e.cabo ?? CABO} balanca={[Math.asin(lx / L), -Math.asin(lz / L)]} roda={-e.px / 0.52 - patina} treme={e.treme ?? 0.15} liga={e.liga ?? 1} preso={<group rotation={[0, -a, 0]}><Grudados n={n} />{preso}</group>} />; };
/** o que ele já levou hoje: tampa, panela, bacia, placa, geladeira */
const Grudados: React.FC<{ n: number }> = ({ n }) => <>{[<Tampa key={0} p={[0.55, -0.02, 0.62]} r={[PI + 0.1, 0, 0.06]} s={1.3} c="#ffd23f" />, <Panela key={1} p={[1.05, 0, -0.55]} r={[PI, 0.5, 0]} s={1.35} c="#4fb4f5" />, <Bacia key={2} p={[-0.2, 0, -1.05]} r={[PI, 0, 0]} s={1.35} c="#fff4e2" />, <Placa key={3} p={[0.15, -0.03, 1.25]} r={[PI / 2, 0, 0.5]} s={0.9} />, <group key={4} position={[1.42, -0.62, 0.28]} rotation={[0, 0.4, PI / 2]}><GeladeiraVelha i={1} s={0.72} abre={0.25} /></group>, <Panela key={5} p={[-0.62, 0, 0.85]} r={[PI, 1, 0]} s={1.1} c="#8fd46a" />].slice(0, n)}</>;
/** onde senta o motorista com a cabine em `e` */
export const banco = (e: Est, d: Def, p: any): S["w"] => { const j = solve(d, p, { pos: [0, 0, 0], ry: PI / 2 }); return { pos: [e.px + BANCO[0], 0.02 + BANCO[1] - j.pel.y * d.k, (e.pz ?? 0) + BANCO[2]], ry: PI / 2 }; };

// ---------------- a bicicleta nova ----------------
export const RB = 0.2, ENTRE = 0.68, AMARELA_B = "#ffc81f", ROSA = "#ff6fae", AGUA = "#19b8b0";
const FERRO = { m: "metalPintado" as const, c: AMARELA_B, o: { gasto: 0.15, lasca: 0 }, traco: 0.45 };
const RodaB: React.FC<{ g: number }> = ({ g }) => <group rotation={[0, 0, -g]}><P geo={geo("tp14-pneuB", () => new THREE.TorusGeometry(RB - 0.022, 0.022, 14, 48))} m="borracha" c="#3a3450" traco={0.45} /><P geo={geo("tp14-aroB", () => new THREE.TorusGeometry(RB - 0.05, 0.011, 10, 48))} m="plasticoBrilho" c="#fffaf0" /><Copias geo={geo("tp14-raioB", () => new THREE.CylinderGeometry(0.0022, 0.0022, RB - 0.055, 6))} m="inox" c="#e8eef8" sh={false} ms={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * PI, r = (RB - 0.055) / 2; return [[Math.sin(a) * r, Math.cos(a) * r, i % 2 ? 0.008 : -0.008], [0, 0, -a]] as [V3, V3]; })} /><P geo={GEO.cyl} r={[PI / 2, 0, 0]} s={[0.046, 0.07, 0.046]} m="inox" c="#dfe6f2" />
  {[0.4, 2.5, 4.6].map((a, i) => <P key={i} geo={GEO.sphM} p={[Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0]} s={0.026} m="plasticoBrilho" c={["#4fb2ff", ROSA, "#7ed957"][i]} />)}</group>;
/** o laço: duas alças gordas, duas pontas e o nó */
export const Laco: React.FC<{ p?: V3; r?: V3; s?: number; t?: number }> = ({ p, r, s = 1, t = 0 }) => <group position={p} rotation={r} scale={s}>{[-1, 1].map((k) => <group key={k} rotation={[0, 0, k * (0.32 + 0.05 * Math.sin(t * 7 + k))]}><P geo={superficie("tp14-laco", (u, v) => { const a = u * 2 * PI, L = 0.105 * (1 - Math.cos(a)) / 2, w = 0.03 + 0.045 * Math.sin(u * PI) ** 0.7; return [L * 1.35, 0.055 * Math.sin(a) * (0.4 + 0.6 * Math.sin(u * PI)), (v - 0.5) * 2 * w * (1 + 0.15 * Math.sin(a))]; }, 40, 10, 0.006)} s={[k, 1, 1]} m="toalha" c={ROSA} o={{ lado: DS, m: 0.2 }} traco={0.5} /></group>)}
  {[-1, 1].map((k) => <P key={k} geo={superficie("tp14-lacoP", (u, v) => [0.02 + 0.06 * v, -0.17 * v, (u - 0.5) * (0.03 + 0.05 * v) + 0.012 * Math.sin(v * 7)], 8, 14, 0.005)} s={[k, 1, 1]} r={[0, 0, 0.12 * Math.sin(t * 6 + k)]} m="toalha" c="#ff8ec1" o={{ lado: DS, m: 0.2 }} traco={0.5} />)}<P geo={GEO.sphM} s={[0.05, 0.055, 0.07]} m="toalha" c="#ff5a9f" o={{ m: 0.2 }} traco={0.5} /></group>;
/** fitas do punho: `g` = giro no plano da bicicleta (0 = penduradas, PI/2 = esticadas para a frente) */
const Fitas: React.FC<{ p: V3; g: number; t: number }> = ({ p, g, t }) => <group position={p}>{["#4fb2ff", ROSA, "#fffaf0", "#7ed957"].map((c, i) => <group key={i} rotation={[(i - 1.5) * 0.16, 0, g + 0.12 * Math.sin(t * 9 + i * 1.7)]}><Cano pts={[[0, 0, 0], [0.006, -0.07, (i - 1.5) * 0.008], [-0.004, -0.17, (i - 1.5) * 0.014]]} d={0.011} m="papel" c={c} /></group>)}</group>;
/** bicicleta de criança, zero quilômetro. Origem no eixo da roda de trás, frente +x; de pé no chão com y = RB. `puxa` 0..1 = fitas e pontas do laço esticadas para a frente */
export const BiciNova: React.FC<{ p: V3; ry?: number; rz?: number; rx?: number; t?: number; roda?: number; /** giro da roda da frente (padrão: o da de trás) */ frente?: number; pedal?: number; puxa?: number; semSino?: boolean; guidao?: number }> = ({ p, ry = 0, rz = 0, rx = 0, t = 0, roda = 0, frente = roda, pedal = 0.6, puxa = 0, semSino, guidao = 0 }) => { const f = mix(-rz, PI / 2 - 0.1, puxa); return (<group position={p} rotation={[0, ry, rz]}><group rotation={[rx, 0, 0]}><RodaB g={roda} />
  <Cano pts={[[0.27, -0.02, 0], [0.225, 0.14, 0], [0.18, 0.31, 0]]} d={0.034} {...FERRO} /><Cano pts={[[0.2, 0.2, 0], [0.36, 0.16, 0], [0.5, 0.24, 0], [0.545, 0.31, 0]]} d={0.034} {...FERRO} /><Cano pts={[[0.27, -0.02, 0], [0.42, 0.06, 0], [0.56, 0.24, 0]]} d={0.04} {...FERRO} />{[-0.045, 0.045].map((z) => <React.Fragment key={z}><Cano reto pts={[[0.27, -0.02, z * 0.7], [0, 0, z]]} d={0.02} {...FERRO} /><Cano reto pts={[[0.195, 0.24, z * 0.5], [0, 0, z]]} d={0.018} {...FERRO} /></React.Fragment>)}
  {/* para-lama de trás, capa da corrente, pé de vela */}<P geo={geo("tp14-lamaB", () => new THREE.TorusGeometry(RB + 0.022, 0.024, 8, 30, 2.1))} r={[0, 0, 0.75]} s={[1, 1, 1.25]} m="metalPintado" c={AGUA} o={{ gasto: 0.1 }} traco={0.4} /><Caixa s={[0.29, 0.075, 0.016]} rd={0.03} p={[0.14, -0.01, 0.062]} r={[0, 0, -0.07]} m="metalPintado" c={AGUA} o={{ gasto: 0.1 }} traco={0.4} /><group position={[0.27, -0.02, 0]} rotation={[0, 0, pedal]}><P geo={GEO.cyl} r={[PI / 2, 0, 0]} s={[0.07, 0.02, 0.07]} p={[0, 0, 0.075]} m="inox" c="#dfe6f2" />{[-1, 1].map((k) => <React.Fragment key={k}><Cano reto pts={[[0, 0, k * 0.085], [k * 0.085, 0, k * 0.095]]} d={0.016} m="inox" c="#dfe6f2" /><group position={[k * 0.085, 0, k * 0.13]} rotation={[0, 0, -pedal]}><Caixa s={[0.07, 0.022, 0.07]} rd={0.008} m="borracha" c="#ffffff" traco={0.4} /></group></React.Fragment>)}</group>
  {/* selim */}<Cano reto pts={[[0.18, 0.3, 0], [0.168, 0.36, 0]]} d={0.02} m="inox" c="#dfe6f2" /><P geo={almofada([0.2, 0.06, 0.13], 0.6, 3)} p={[0.15, 0.375, 0]} r={[0, 0, 0.05]} m="couro" c={AGUA} o={{ gasto: 0 }} traco={0.45} /><P geo={GEO.sphM} p={[0.24, 0.372, 0]} s={[0.09, 0.04, 0.055]} m="couro" c={AGUA} o={{ gasto: 0 }} traco={0.45} />
  {/* frente: garfo, roda, guidão */}<group position={[0.56, 0.28, 0]} rotation={[0, guidao, 0]}><group position={[-0.56, -0.28, 0]}>{[-0.042, 0.042].map((z) => <Cano key={z} pts={[[0.57, 0.2, z * 0.8], [0.62, 0.1, z], [ENTRE, 0, z]]} d={0.022} {...FERRO} />)}<Cano reto pts={[[0.535, 0.36, 0], [0.575, 0.19, 0]]} d={0.046} {...FERRO} c={AGUA} /><group position={[ENTRE, 0, 0]}><RodaB g={frente} /></group>
    <Cano pts={[[0.535, 0.36, 0], [0.52, 0.42, 0]]} d={0.024} m="inox" c="#dfe6f2" /><Cano pts={[[0.44, 0.49, -0.23], [0.5, 0.485, -0.15], [0.525, 0.43, -0.05], [0.525, 0.43, 0.05], [0.5, 0.485, 0.15], [0.44, 0.49, 0.23]]} d={0.02} m="inox" c="#e8eef8" traco={0.45} />{[-1, 1].map((k) => <React.Fragment key={k}><Cano reto pts={[[0.485, 0.489, k * 0.165], [0.43, 0.491, k * 0.245]]} d={0.034} m="borracha" c="#fffaf0" traco={0.45} /><Fitas p={[0.425, 0.49, k * 0.25]} g={f} t={t + k} /></React.Fragment>)}
    {semSino ? null : <Sino p={[0.505, 0.505, 0.1]} s={1} />}<Laco p={[0.56, 0.44, 0]} r={[0, PI / 2, 0.1]} s={1.15} t={t} /></group></group></group></group>); };
/** a campainha: cúpula rosa com margarida, aro cromado e a alavanca do polegar. No guidão, ou nas costas dele */
const PETALA = geo("tp14-sinoF", () => new THREE.SphereGeometry(0.5, 12, 8));
export const Sino: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number }> = ({ p = [0, 0, 0], q, r, s = 1 }) => <group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })} scale={s}><Torno pts={[[0, 0], [0.034, 0], [0.036, 0.005], [0.032, 0.01], [0, 0.01]]} rd={0.002} m="inox" c="#eef3fb" traco={0.5} /><Torno pts={[[0.029, 0.009], [0.028, 0.018], [0.018, 0.027], [0, 0.03]]} rd={0.006} m="metalPintado" c={ROSA} o={{ gasto: 0.1 }} traco={0.4} />
  <Copias geo={PETALA} m="plasticoBrilho" c="#fffaf0" ms={Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * 2 * PI; return [[Math.cos(a) * 0.0095, 0.0295, Math.sin(a) * 0.0095], [0, -a, 0], [0.013, 0.004, 0.0085]] as [V3, V3, V3]; })} /><P geo={GEO.sphM} p={[0, 0.0315, 0]} s={[0.009, 0.006, 0.009]} m="plasticoBrilho" c="#ffc81f" />
  <Caixa s={[0.03, 0.006, 0.011]} rd={0.003} p={[0.046, 0.006, 0]} m="inox" c="#dfe6f2" traco={0.4} /><P geo={GEO.sphM} p={[0.063, 0.008, 0]} s={[0.018, 0.011, 0.018]} m="plasticoBrilho" c="#4fb2ff" traco={0.4} /></group>;
/** nas costas dele, desde o puxão: a campainha da bicicleta e uma argola de chave que aponta para o ímã */
export const nasCostas5 = (j: J, t: number, treme = 0) => { const a = naRoupa(HEROI, j, 0.36, PI - 0.36, 0.045), k = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)), b = naRoupa(HEROI, j, 0.26, PI + 0.46, 0.05), g = treme * 0.2 * Math.sin(t * 37); return <><Sino p={[a.p.x, a.p.y, a.p.z]} q={a.q.clone().multiply(k)} s={4.2} /><group position={b.p} quaternion={b.q}><P geo={geo("tp14-argola", () => new THREE.TorusGeometry(0.075, 0.013, 8, 28))} r={[0.3 + g, 0, 0]} p={[0, 0, 0.02]} m="inox" c="#dfe6f2" traco={0.4} /><P geo={GEO.sphM} p={[0.02, -0.09, 0.03]} s={[0.05, 0.12, 0.02]} m="latao" c="#ffd23f" traco={0.4} /></group></>; };

/** capacete aberto de bicicleta (vai em `cabeca`) */
export const CapaceteBento: React.FC = () => { const dom = (u: number, v: number, f = 1): V3 => { const a = u * 2 * PI, th = 0.02 + v * 1.38, bor = 1 + 0.03 * Math.cos(a) * v, r = 0.64 * f; return [r * 0.98 * Math.sin(th) * Math.cos(a), r * Math.cos(th) * 0.92 + 0.02, r * 1.08 * Math.sin(th) * Math.sin(a) * bor]; }; return <group position={[0, 0.1, -0.02]} rotation={[-0.1, 0, 0]} scale={1.08}><P geo={superficie("tp14-capB", (u, v) => dom(u, v), 64, 20, 0.02)} m="plasticoBrilho" c={AGUA} o={{ lado: DS, gasto: 0.1 }} traco={0.7} />
  {[-0.6, 0, 0.6].map((x) => <P key={x} geo={superficie(`tp14-capR${x}`, (u, v) => { const th = mix(-1.05, 1.15, u), w = (v - 0.5) * 0.13, y = 0.655 * 0.92 * Math.cos(th) * Math.cos(x * 0.9) + 0.03, z = 0.655 * 1.08 * Math.sin(th) * Math.cos(x * 0.55); return [0.655 * Math.sin(x * 0.9) + w, y, z]; }, 30, 4, 0.03)} m="plasticoBrilho" c="#fffaf0" o={{ lado: DS, gasto: 0.1 }} />)}{[-1, 1].map((k) => [-0.35, 0.05, 0.42].map((z, i) => <P key={`${k}${i}`} geo={GEO.sphM} p={[k * 0.21, 0.535 - 0.32 * z * z, z]} r={[z * 0.9, 0, -k * 0.35]} s={[0.1, 0.06, 0.25]} m="borracha" c="#0f4f58" />))}
  {[-1, 1].map((k) => <Cano key={k} pts={[[k * 0.56, 0.1, 0.1], [k * 0.53, -0.18, 0.16], [k * 0.34, -0.5, 0.24], [0, -0.6, 0.28]]} d={0.045} m="brim" c="#fffaf0" />)}</group>; };
/** a carta que o carteiro lê: papel creme dobrado, selo de estrela, nada escrito */
export const Carta: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><P geo={superficie("tp14-carta", (u, v) => [(u - 0.5) * 0.2, (v - 0.5) * 0.27, 0.014 * Math.abs(v - 0.5) * 2 + 0.006 * Math.sin(u * 6)], 12, 16, 0.002)} m="papel" c="#fff6dc" o={{ lado: DS }} traco={0.5} />{[0.07, 0.04, 0.01, -0.02, -0.05].map((y, i) => [1, -1].map((k) => <Caixa key={`${i}${k}`} s={[i === 4 ? 0.07 : 0.14, 0.006, 0.002]} rd={0.001} p={[i === 4 ? -0.035 : 0, y, k * 0.004 + 0.012 * Math.abs(y / 0.135)]} m="papel" c="#b9a6d8" />))}<P geo={GEO.sphM} p={[0.06, -0.1, 0.012]} s={[0.036, 0.036, 0.008]} m="cera" c="#ffb52e" /></group>;

// ---------------- a rua inteira ----------------
const cor = (d: Def, top: string, topD: string, x: Partial<Def> = {}): Def => ({ ...d, top, topD, ...x });
const MT = cor(R.MAE_TEO, "#ffc42e", "#c98a10", { band: "#4fb2ff" }), PT = R.PASSANTES;
/** [quem, x, z, y]. A oeste do ímã, de frente para leste (o sol bate no rosto): fila do meio-fio, corredor livre em z = 3,95 (é da mãe), fila na frente do canteiro, fila na grama atrás dele, as meninas em cima do banco (4,55 a 3,05 m a oeste, z 5,2) e, bem atrás do caminhão, gente no asfalto */
export const POVO: [Def, number, number, number?][] = [
  [TEO, -5.0, 3.45], [DUDA, -3.5, 5.15, 0.61], [LIA, -4.12, 5.17, 0.61], [R.PADEIRO, -5.72, 3.4], [R.VARAL_ELA, -5.3, 4.88], [R.PINTOR, -6.05, 4.92], [R.CORREDORA, -6.8, 4.88], [MT, -6.45, 3.42],
  [R.MAE_BEBE, -7.15, 3.36], [R.DONA_GATO, -7.5, 4.9], [R.PREFEITO, -7.85, 3.42], [R.DONA_PEDALINHO, -8.2, 4.88], [R.CARTEIRO, -8.0, 6.15], [PT[0], -5.0, 6.15], [PT[1], -8.55, 3.38], [PT[2], -5.95, 6.2], [R.VELHINHO, -6.95, 6.15], [R.MAGICO, -9.25, 3.42],
  [PT[3], -8.95, 4.75], [PT[4], -10.4, 4.85], [PT[5], -9.95, 3.36], [PT[6], -10.6, 2.35], [R.DORRY, -11.0, 1.45], [PT[7], -10.7, 0.5], [cor(PT[1], "#7ed0b0", "#3f9f7f"), -11.7, -0.2], [cor(PT[4], "#ffd23f", "#c99a14", { hairC: "#7a4524", hairD: "#4a2812" }), -11.9, 2.0], [cor(PT[0], "#ff9a6a", "#c9622e", { hairC: "#e0b060", hairD: "#a97a34" }), -12.2, 0.95], [cor(R.VARAL_ELE, "#9fc7ff", "#5a8fd0"), -12.6, -0.8], [cor(PT[2], "#c3e07a", "#86a83a"), -12.7, 2.75], [cor(PT[3], "#ffe0ec", "#e58ca4"), -10.95, -1.0]];
/** o vento que não existe sopra do sul para o norte: `k` rad de inclinação para quem está virado para `ry` (negativo = ainda não combinou o lado) */
export const vento = (ry: number, k: number, d: [number, number] = [-0.12, -0.99]): PoseP => { const lx = d[0] * Math.cos(ry) - d[1] * Math.sin(ry), lz = d[0] * Math.sin(ry) + d[1] * Math.cos(ry); return { rol: k * lx, pit: k * lz, nr: -0.35 * k * lx }; };
/** marcas de tênis na calçada: duas riscas que crescem de `a` até `b` */
export const Riscas: React.FC<{ a: number; b: number; z: number }> = ({ a, b, z }) => Math.abs(a - b) < 0.03 ? null : <>{[-0.1, 0.1].map((d) => <Caixa key={d} s={[1, 0.004, 0.055]} rd={0.001} p={[0, 0, 0]} m="borracha" c="#5a5470" sh={false} />).map((e, i) => <group key={i} position={[(a + b) / 2, 0.143, z + (i ? 0.1 : -0.1)]} scale={[Math.abs(a - b), 1, 1]}>{e}</group>)}</>;
export const semilha = (k: number) => k * 1.7 + 11 + rnd(k); export const lado = (k: number) => (rnd(k * 3.3) > 0.5 ? 1 : -1); export const passaDe = (a: number, b: number, t: number) => cl((t - a) / (b - a));
