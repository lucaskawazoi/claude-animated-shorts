// TP2 · lugares da cena 10: a linha da serra até a Estação Central (o trilho de verdade da cidade), a boca do túnel com o morro em cima, a estação cheia, o para-choque com o vaso, e o mundo em volta sem o trem e a gente que a cidade põe ali.
// `via(d)`: d = metros depois do ponto (−72, −134), onde a reta entra na estação; negativo = serra acima. O para-choque fica em d ≈ 20.
import React from "react";
import * as THREE from "three";
import { Ctx, Cam } from "../v4/palco";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { Cidade } from "../cidade/Cidade";
import { Fixo, Plantacao } from "../cidade/malhas";
import { TL } from "../cidade/mapa";
import { alto, noTrilho, pinhoG } from "../cidade/terreno";
import { Alguem, LENTES, Multidao, Passo, grandes } from "../cidade/gente";
import { PASSANTES } from "../cidade/moradores";
import { F, P as J, PoseP, anda as passada, seq } from "../v4/atuar";
import { LUGAR as SERRA } from "../cidade/lugares/serra";
import { PLATAFORMA } from "../cidade/lugares/soltos";
import { Caixa, Chapa, Copias, P, geo, superficie } from "../pecas/formas";
import { VasoFora } from "../pecas/fora/plantas";

export const via = (d: number): { p: V3; d: V3 } => { if (d >= 0) return { p: [-72, 0.75, -134 + d], d: [0, 0, 1] }; const q = noTrilho(TL + d), l = Math.hypot(...q.d) || 1; return { p: q.p, d: [q.d[0] / l, q.d[1] / l, q.d[2] / l] }; };
export type Eixo = { p: V3; ry: number; rz: number };
/** eixo de um carro com o meio em `d` */
export const eixoEm = (d: number): Eixo => { const a = via(d + 2).p, b = via(d - 2).p, v: V3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(...v) || 1; return { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], ry: Math.atan2(-v[2], v[0]), rz: Math.asin(cl(v[1] / l, -1, 1)) }; };
/** ponto no referencial do carro (x para a frente do trem, y acima do trilho, z à direita de quem viaja) → mundo */
export const noEixo = (e: Eixo, [x, y, z]: V3): V3 => { const cz = Math.cos(e.rz), sz = Math.sin(e.rz), X = x * cz - y * sz, Y = x * sz + y * cz, c = Math.cos(e.ry), s = Math.sin(e.ry); return [e.p[0] + X * c + z * s, e.p[1] + Y, e.p[2] - X * s + z * c]; };
/** ao lado do trilho: `lat` metros para a esquerda de quem desce, `h` acima do trilho; sem `h`, no chão */
export const aoLado = (d: number, lat: number, h?: number): V3 => { const q = via(d), l = Math.hypot(q.d[0], q.d[2]), x = q.p[0] + (q.d[2] / l) * lat, z = q.p[2] - (q.d[0] / l) * lat; return [x, h === undefined ? alto(x, z) : q.p[1] + h, z]; };

/** a cidade e a serra, sem o trem que a cidade tem e sem quem espera na plataforma */
export const Mundo10: React.FC<{ c: Ctx; cam: Cam; hora: number; serra?: boolean; plat?: boolean; sem?: string[]; vazio?: string[] }> = ({ c, cam, hora, serra = true, plat = true, sem = [], vazio = [] }) => (<><Cidade cam={cam.p} t={c.t} hora={hora} noite={0} sem={["serra", "estacao-plataforma", "transito", "lago", ...sem]} semGente={vazio} />
  {serra ? <Fixo nome="l-serra" f={SERRA.fixo!} cam={cam.p} /> : null}{plat ? <Fixo nome="l-estacao-plataforma" f={PLATAFORMA.fixo!} cam={cam.p} /> : null}</>);

// ---------------- o túnel ----------------
export const TUNEL = -236;
const AB = 2.0, AH = 2.6, LW = 12, LH = 10.4;
/** arco da boca: meia-volta em cima de duas paredes */
const boca = (f = 0): [number, number][] => [[AB + f, -1.0], ...Array.from({ length: 19 }, (_, i): [number, number] => { const a = (i / 18) * PI; return [(AB + f) * Math.cos(a), AH + (AB + f) * Math.sin(a)]; }), [-AB - f, -1.0]];
const morro = (a: number, s: number, fora = 0): V3 => { const n = 0.5 * Math.sin(a * 7 + s * 0.7) + 0.35 * Math.sin(a * 13 - s * 1.3) + 0.3 * Math.sin(s * 2.1 + a * 3), k = Math.sqrt(Math.max(0.02, 1 - (Math.max(0, s - 12) / 22) ** 2)); return [-s, -2.2 + (LH + n * sm(0, 2, s) + fora) * Math.sin(a) ** 0.8 * k, (LW + n * sm(0, 2, s) + fora) * Math.cos(a) * (0.72 + 0.28 * k)]; };
const preto = new THREE.MeshBasicMaterial({ color: "#0b0813", side: THREE.DoubleSide, fog: false });
export const Tunel: React.FC<{ cam: V3 }> = ({ cam }) => { const e = eixoEm(TUNEL), at = (p: V3) => noEixo({ ...e, rz: 0 }, p); return (<><group position={e.p} rotation={[0, e.ry, 0]}>
  <P geo={superficie("tp10-morro", (u, v) => morro(PI * (1 - u), 0.4 + 32 * v), 46, 30)} m="pedra" c="#a493a4" o={{ lado: THREE.DoubleSide, m: 5, varia: 0.24 }} />
  <P geo={superficie("tp10-relva", (u, v) => { const s = 0.2 + 32 * v, w = 0.3 + 0.07 * Math.sin(s * 0.9) + 0.04 * Math.sin(s * 2.3); return morro(PI * mix(w, 1 - w - 0.03 * Math.sin(s * 1.7), u), s, 0.16 * Math.sin(PI * u) ** 0.3); }, 40, 40)} m="grama" c="#5f9e58" o={{ lado: THREE.DoubleSide, m: 3 }} />
  <Chapa pts={[[LW * 0.8, -2], ...Array.from({ length: 23 }, (_, i): [number, number] => { const a = (i / 22) * PI, q = morro(a, 0.4); return [q[2] * 0.99, q[1] + 0.35]; }), [-LW * 0.8, -2]]} furos={[boca()]} e={0.9} ch={0.05} rd={0.05} r={[0, PI / 2, 0]} m="tijolo" c="#a98a8c" o={{ m: 1.6 }} />
  <Copias geo={geo("tp10-aduela", () => new THREE.BoxGeometry(1, 1, 1))} ms={Array.from({ length: 17 }, (_, i) => { const a = ((i + 0.5) / 17) * PI, R = AB + 0.36, k = i === 8 ? 1.35 : 1; return [[0.52, AH + R * Math.sin(a) + (i === 8 ? 0.12 : 0), R * Math.cos(a)] as V3, [a - PI / 2, 0, 0] as V3, [0.3, 0.72 * k, 0.4] as V3, i % 2 ? "#f2e4d4" : "#dccabf"] as [V3, V3, V3, string]; })} m="pedra" c="#f0e2d2" />
  {[-1, 1].map((k) => <Copias key={k} geo={geo("tp10-aduela", () => new THREE.BoxGeometry(1, 1, 1))} ms={Array.from({ length: 6 }, (_, i) => [[0.5, -0.7 + 0.6 * i, k * (AB + 0.36 + 0.05 * (i % 2))] as V3, [0, 0, 0] as V3, [0.3, 0.57, 0.72 + 0.12 * (i % 2)] as V3, i % 2 ? "#f2e4d4" : "#d4c1b6"] as [V3, V3, V3, string])} m="pedra" c="#f0e2d2" />)}
  <mesh material={preto} geometry={geo("tp10-tubo", () => { const g = new THREE.CylinderGeometry(AB + 0.03, AB + 0.03, 3.2, 24, 1, true, 0, PI); g.rotateZ(PI / 2); g.rotateX(-PI / 2); return g; })} position={[-1.7, AH, 0]} />{[-1, 1].map((k) => <mesh key={k} material={preto} position={[-1.7, 0.6, k * (AB + 0.03)]}><planeGeometry args={[3.2, 4.1]} /></mesh>)}<mesh material={preto} position={[-3.1, 2.4, 0]} rotation={[0, PI / 2, 0]}><planeGeometry args={[4.3, 5]} /></mesh></group>
  <Plantacao nome="tp10-pinhos" cam={cam} g={pinhoG} cor={(r) => ["#2f7d4f", "#3a8a4c", "#256b52", "#4c9a50"][Math.floor(r * 3.99)]} pes={() => Array.from({ length: 26 }, (_, i) => { const a = mix(0.26, 0.74, rnd(i * 3.1)) * PI, s = 2.6 + 25 * rnd(i * 5.3), q = at(morro(a, s, -0.5)); return [q[0], q[1], q[2], 0.5 + 0.5 * rnd(i * 7.7), rnd(i * 9.1)] as [number, number, number, number, number]; })} /></>); };

// ---------------- o fim da linha ----------------
/** topo do para-choque vermelho da estação, no mundo; o vaso mora ali */
export const TOPO_PC: V3 = [-72, 1.31, -113.05];
/** duas travessas de dormente na frente do para-choque da cidade, e o vaso de flor de alguém em cima. `bal` = quanto ele tomba (rad), `treme` 0..1 */
export const FimDaLinha: React.FC<{ t: number; bal?: number; treme?: number }> = ({ t, bal = 0, treme = 0 }) => { const x = TOPO_PC[0] + 0.96, s = 0.56, r = 0.2 * s; return (<>
  {[0.86, 1.2].map((y, i) => <Caixa key={y} s={[2.7, 0.3, 0.2]} p={[-72 + 0.03 * i, y, -113.62]} rd={0.02} torta={1} m="madeiraCrua" c={i ? "#a87246" : "#8f5f3c"} o={{ eixo: 0, gasto: 1 }} />)}{[-1.05, 1.05].map((k) => <React.Fragment key={k}><Caixa s={[0.2, 1.15, 0.16]} p={[-72 + k, 0.83, -113.44]} rd={0.015} m="madeiraCrua" c="#7d5334" />{[0.86, 1.2].map((y) => <P key={y} geo={geo("tp10-prego", () => new THREE.SphereGeometry(0.5, 10, 6))} p={[-72 + k, y, -113.725]} s={[0.07, 0.07, 0.03]} m="ferro" c="#8d8a98" />)}</React.Fragment>)}
  <group position={[x + (bal > 0 ? r : -r), TOPO_PC[1] + 0.012 * treme * Math.abs(Math.sin(t * 41)), TOPO_PC[2] + 0.006 * treme * Math.sin(t * 57)]} rotation={[0.03 * treme * Math.sin(t * 47), 0, -bal]}><group position={[bal > 0 ? -r : r, 0, 0]}><VasoFora p={[0, 0, 0]} s={s} flor="#ff6fa8" t={t} sem={11} prato={false} /></group></group></>); };

// ---------------- a estação cheia ----------------
const PL = 1.1, CORES = ["#a8623c", "#e8453b", "#38a0a8", "#ffb52e", "#8a55dd", "#3d7be0", "#d98ab0"];
/** lugar de espera de cada um nas duas plataformas (mundo). Pares a oeste, ímpares a leste, os primeiros perto do para-choque */
export const ESPERA = (i: number): V3 => { const l = i % 2 ? 1 : -1, k = Math.floor(i / 2), fila = Math.floor(k / 5), c = k % 5; return [-72 + l * (2.75 + c * 1.12 + 0.5 * (rnd(i * 3.3) - 0.5)), PL, -113.4 - fila * 1.75 - 0.9 * rnd(i * 5.7) - (c % 2) * 0.6]; };
/** correm para a saída (sul), depois de `ti` cada um; `t` = segundos desde o alarme */
export const foge = (i: number, t: number, v = 3.6): ReturnType<Passo> => { const a = ESPERA(i), u = Math.max(0, t - 0.4 * rnd(i * 2.7)), an = sm(0, 0.35, u), z = a[2] + v * (0.85 + 0.3 * rnd(i * 4.1)) * u, x = a[0] + 0.25 * Math.sin(u * 2 + i); return { p: [x, PL, z], ry: mix((a[0] < -72 ? 1 : -1) * 1.5, 0.12 * Math.cos(u * 2 + i), an), fase: z * 5.5, anda: 1.15 * an }; };
/** quem está a menos de `perto` metros é boneco inteiro, com o rosto que a cena pede (`humor`), e não o sorriso de passeio da cidade. Mesma blusa e mesmo cabelo da malha simples */
const BLUSA = ["#1f9e8f", "#8a55dd", "#ffb52e", "#3d7be0", "#e58ca4", "#38c06a", "#e8453b", "#79b4d6", "#ff7a4d"], CABELO = ["#25213b", "#5a3018", "#ffcf4a", "#7a4524", "#c6ccdf", "#f0762a", "#2b2764"];
export type Humor = (i: number, t: number) => PoseP;
export const CALMO: Humor = (i, t) => J(i % 3 ? F.neutro : F.sorriso, { mc: 0.25, mw: 0.42, ny: 0.3 * Math.sin(t * 0.7 + i * 2), o0: 0.9, o1: 0.9 });
export const Gente10: React.FC<{ t: number; cam: V3; n?: number; anda: Passo; mala?: (i: number) => boolean; perto?: number; semente?: number; humor?: Humor }> = ({ t, cam, n = 100, anda, mala = (i) => i % 5 < 3, perto = 5, semente = 60, humor = CALMO }) => { const H = LENTES.v ? grandes(n, anda, LENTES.v) : undefined, junto = H ? [...H.keys()].filter((i) => anda(i, t)) : Array.from({ length: n }, (_, i) => i).filter((i) => { const a = perto > 0 ? anda(i, t) : null; return a && Math.hypot(a.p[0] - cam[0], a.p[1] + 1 - cam[1], a.p[2] - cam[2]) < perto; }), JT = new Set(junto), blusa = (i: number) => BLUSA[Math.floor(rnd(i * 4.3 + semente) * BLUSA.length)]; const ms: [V3, V3, V3, string][] = [], al: [V3, V3, V3][] = [], ci: [V3, V3, V3][] = []; for (let i = 0; i < n; i++) { if (!mala(i)) continue; const a = anda(i, t); if (!a) continue; const c = Math.cos(a.ry), s = Math.sin(a.ry), b = 0.05 * a.anda * Math.sin(a.fase), k = 0.8 + 0.4 * rnd(i * 6.1), lx = 0.42, y = a.p[1] + 0.21 * k + (a.anda > 0.1 ? 0.1 : 0) + b, o: V3 = [a.p[0] + lx * c, y, a.p[2] - lx * s]; ms.push([o, [b * 3, a.ry + PI / 2, 0], [0.62 * k, 0.42 * k, 0.2], CORES[i % 7]]); for (const e of [-0.19, 0.19]) ci.push([[o[0] + e * k * Math.cos(a.ry + PI / 2), o[1], o[2] - e * k * Math.sin(a.ry + PI / 2)], [b * 3, a.ry + PI / 2, 0], [0.055, 0.44 * k, 0.225]]); al.push([[o[0], y + 0.24 * k, o[2]], [b * 3, a.ry + PI / 2, 0], [0.2, 0.05, 0.05]]); }
  return <>{junto.map((i) => { const a0 = anda(i, t)!, hc = CABELO[Math.floor(rnd((i + semente) * 3.7 + 2) * CABELO.length)], b = PASSANTES[(i * 5 + 3) % PASSANTES.length], top = blusa(i); return <Alguem key={i} d={{ ...b, id: `${b.id}-g${i % 9}`, top, topD: b.topD && top === b.top ? b.topD : top, hairC: hc, hairD: hc }} t={t} cam={cam} {...H?.get(i)} seed={i + 3} vida={0.7} at={(T) => { const a = anda(i, T) ?? a0; return { p: seq(0, [[-9, J({ m0: [0.12, -0.9, 0.06], m1: [0.12, -0.9, 0.06] }, a.anda > 0.03 ? passada(a.fase, Math.min(1.1, a.anda)) : {}, { shk: 0 }, humor(i, T))]]), w: { pos: [a.p[0], a.p[1] + 0.02, a.p[2]], ry: a.ry } }; }} />; })}<Multidao n={n} t={t} cam={cam} anda={(i, T) => (JT.has(i) ? null : anda(i, T))} v={0.01} perto={0} simples semente={semente} blusa={blusa} /><Copias geo={geo("tp10-mala", () => new THREE.BoxGeometry(1, 1, 1, 1, 1, 1))} ms={ms} m="couro" /><Copias geo={geo("tp10-alca", () => new THREE.TorusGeometry(0.5, 0.16, 6, 12, PI))} ms={al.map(([p, r]) => [p, r, [0.2, 0.16, 0.2]] as [V3, V3, V3])} m="couro" c="#5a3a28" /><Copias geo={geo("tp10-mala", () => new THREE.BoxGeometry(1, 1, 1, 1, 1, 1))} ms={ci} m="couro" c="#5a3a28" /></>; };
void ease;
