// Coisas da cena 8 (o campeão do mundo): o paletó do pai no Teo, a carta de dois braços, a torcida, chapéu e confete no ar, a queda com o Bigorna, e o caminho do voo pela rachadura.
import { Multidao } from "../cidade/gente";
import React from "react";
import * as THREE from "three";
import { CAMPEAO } from "../elenco/campeao";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { IRIS } from "../elenco/rivais";
import { BOMBEIROS, BROGY, CARTEIRO, CORREDORA, DONA_GATO, DONA_PEDALINHO, DORRY, GOLEIRO, MAE_BEBE, MAE_TEO, MAGICO, MAQUINISTA, MOTORISTA, PADEIRO, PASSANTES, PINTOR, PIPOQUEIRO, PREFEITO, VARAL_ELA, VARAL_ELE, VELHINHO } from "../cidade/moradores";
import { Peca } from "../cidade/lugares/rio-coisas";
import { Chapeu } from "../pecas/parque/multidao";
import { caixaCorreio } from "../pecas/rua/mobilia";
import { Caixa, Cano, Copias, P, geo, superficie } from "../pecas/formas";
import { F, solve, type Def, type PoseP, type World } from "../v4/atuar";
import { GEO, Seg, TM, Traco, desenho } from "../v4/malha";
import { PI, add3, cl, mix, mix3, rnd, sm, type V3 } from "../v4/num";
import { Bone15 } from "./coisas03";
import { VELHINHA } from "./coisas06";
import { G } from "./coisas14f";
import { CALMA, FORCA_D, MAO_LIC, atP } from "./duelo-patio";
import type { Joga } from "./familia";
import { CHAO15, FRENTE, O_PATIO, PAREDE15, TAMPO_P, pontaChao, pontaParede } from "./patio";
import { Aperto, Eu, Pano, type At, type Cam, type Ctx } from "./util";
type L = { p?: V3; r?: V3; s?: number };

// ---------------- o paletó do pai ----------------
const AZ = "#33478c", AZ2 = "#4a62b4", OUROB = "#ffc531";
/** o casco aberto na frente, da gola à barra, em unidades do boneco. Zero no quadril; `H` = do quadril ao pescoço; `R` = raio do tronco */
const Casco: React.FC<{ H: number; R: number }> = ({ H, R }) => { const a0 = 0.5, em = (th: number, v: number, f = 0): V3 => { const r = R * (0.92 + 0.2 * sm(0, 0.35, v) + 0.16 * sm(0.5, 1, v)) + f + 0.014 * Math.sin(th * 7) * sm(0.5, 1, v); return [r * Math.sin(th), mix(H * 0.9, -0.62, v), r * 0.96 * Math.cos(th)]; };
  return <><P geo={superficie("tp15-paleto", (u, v) => em(mix(a0 - 0.16 * v, 2 * PI - a0 + 0.16 * v, u), v), 56, 34, 0.02)} m="brim" c={AZ} o={{ lado: THREE.DoubleSide }} traco={0.8} />
    {[-1, 1].map((k) => <React.Fragment key={k}><P geo={superficie("tp15-lapela" + k, (u, v) => em(k * (a0 - 0.1 + u * 0.44 * Math.sin(PI * Math.min(1, v * 1.25 + 0.12))), 0.02 + 0.55 * v, 0.03), 10, 16, 0.012)} m="brim" c={AZ2} o={{ lado: THREE.DoubleSide }} traco={0.6} /><P geo={superficie("tp15-bolsop" + k, (u, v) => em(k * (0.95 + 0.42 * u), 0.72 + 0.07 * v, 0.03), 8, 4, 0.02)} m="brim" c={AZ2} o={{ lado: THREE.DoubleSide }} traco={0.5} /></React.Fragment>)}
    {[0.55, 0.7].map((v, i) => <P key={i} geo={GEO.sphL} p={em(0.44, v, 0.03)} s={[0.075, 0.075, 0.04]} m="ouro" c={OUROB} />)}<P geo={superficie("tp15-lenco8", (u, v) => em(0.72 + 0.3 * u, 0.24 + 0.09 * v - 0.05 * Math.abs(Math.sin(u * 9)), 0.045), 12, 4, 0.01)} m="algodao" c="#ff5a4a" o={{ lado: THREE.DoubleSide }} /></>; };
const Manga: React.FC<{ a: V3; b: V3; c: V3 }> = ({ a, b, c }) => { const d = new THREE.Vector3(...c).sub(new THREE.Vector3(...b)).normalize(), f: V3 = [c[0] + d.x * 0.09, c[1] + d.y * 0.09, c[2] + d.z * 0.09], g: V3 = [f[0] - d.x * 0.07, f[1] - d.y * 0.07, f[2] - d.z * 0.07]; return <><TM geo={GEO.sphL} c={AZ} p={a} s={0.4} /><Seg a={a} b={b} r={0.17} r2={0.165} c={AZ} /><TM geo={GEO.sphL} c={AZ} p={b} s={0.33} /><Seg a={b} b={f} r={0.165} r2={0.2} c={AZ} /><Seg a={g} b={f} r={0.206} r2={0.21} c={AZ2} ol={0.6} /></>; };
/** o paletó do pai no Teo: a manga cobre a mão */
export const PaletoPai: React.FC<{ d?: Def; s: { p: any; w: World } }> = ({ d = TEO, s }) => { const j = solve(d, s.p, s.w), t = (v: THREE.Vector3): V3 => [v.x, v.y, v.z]; return <Traco.Provider value={0.016}><group matrixAutoUpdate={false} matrix={j.root}><group position={t(j.pel)} quaternion={j.qp}><Casco H={d.torso * 0.98} R={0.47 * (d.girth ?? 1)} /></group>{[0, 1].map((i) => <Manga key={i} a={t(j.sho[i])} b={t(j.elb[i])} c={t(j.wri[i])} />)}</group></Traco.Provider>; };
/** o paletó sozinho no ar, de braços abertos */
export const PaletoVoa: React.FC<{ p: V3; r?: V3; s?: number; t: number }> = ({ p, r, s = 0.55, t }) => { const b = 0.16 * Math.sin(t * 11); return <Traco.Provider value={0.016}><group position={p} rotation={r} scale={s}><Casco H={0.92} R={0.41} />{[-1, 1].map((k) => <Manga key={k} a={[k * 0.33, 0.8, 0]} b={[k * 0.72, 0.95 + b, 0.05]} c={[k * 1.1, 1.05 + 2 * b, 0.02]} />)}</group></Traco.Provider>; };
export type S8 = { p: any; w: any };
/** o Teo empresário */
export const TeoPai: React.FC<{ c: Ctx; cam: Cam; s: S8; q?: number; lod?: 0 | 1 | 2 }> = ({ c, cam, s, q = 1000, lod }) => <><Eu d={TEO} c={c} cam={cam} q={q} seed={3} lod={lod} at={() => s as any} /><PaletoPai s={s} /></>;

// ---------------- papel ----------------
/** dois braços que se pegam: o desenho dele, de lápis de cor. Sem letra */
const bracos = (g: any, W: number, H: number) => { g.lineCap = "round"; g.lineJoin = "round"; const br = (k: number, c: string, d: string) => { g.strokeStyle = "#2a1d3a"; g.lineWidth = H * 0.27; g.beginPath(); g.moveTo(k * W * 0.4, H * 0.3); g.quadraticCurveTo(k * W * 0.2, H * 0.42, k * W * 0.015, -H * 0.12); g.stroke(); g.strokeStyle = c; g.lineWidth = H * 0.2; g.stroke(); g.fillStyle = "#2a1d3a"; g.beginPath(); g.arc(k * W * 0.03, -H * 0.2, H * 0.2, 0, 7); g.fill(); g.fillStyle = d; g.beginPath(); g.arc(k * W * 0.03, -H * 0.2, H * 0.155, 0, 7); g.fill(); }; br(1, "#e8453b", "#7a3fc4"); br(-1, "#21a892", "#ffe3cf"); g.strokeStyle = "#ffb52e"; g.lineWidth = H * 0.05; for (let i = 0; i < 7; i++) { const a = -PI + (i / 6) * PI; g.beginPath(); g.moveTo(H * 0.42 * Math.cos(a), -H * 0.18 + H * 0.24 * Math.sin(a)); g.lineTo(H * 0.62 * Math.cos(a), -H * 0.18 + H * 0.3 * Math.sin(a)); g.stroke(); } };
const papelT = (n: string, w: number, h: number, borda: string) => desenho("tp15-" + n, w, h, 1500, (g) => { g.fillStyle = "#fffdf4"; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = borda; g.lineWidth = h * 0.05; g.strokeRect(-w * 0.45, -h * 0.43, w * 0.9, h * 0.86); bracos(g, w * 0.8, h * 0.8); });
/** o cartão do empresário: só o desenho */
export const Cartao: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.15, 0.1, 0.005]} rd={0.002} m="papel" c="#fffdf4" traco={0.7} /><mesh position={[0, 0, 0.0032]}><planeGeometry args={[0.146, 0.096]} /><meshStandardMaterial map={papelT("cartao", 0.146, 0.096, "#ff8a3c")} roughness={0.8} /></mesh></group>;
/** a carta: o mesmo desenho, grande; `selo` 0..1 = já colado no canto */
export const Carta15: React.FC<L & { selo?: number }> = ({ p, r, s = 1, selo = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.36, 0.25, 0.006]} rd={0.002} m="papel" c="#fffdf4" traco={0.7} /><mesh position={[0, 0, 0.0038]}><planeGeometry args={[0.35, 0.24]} /><meshStandardMaterial map={papelT("carta", 0.35, 0.24, "#7cc4ff")} roughness={0.8} /></mesh>{selo > 0.5 ? <Selo p={[0.135, 0.078, 0.006]} /> : null}</group>;
export const Selo: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.056, 0.066, 0.003]} rd={0.001} m="papel" c="#ffffff" traco={0.5} /><mesh position={[0, 0, 0.0022]}><planeGeometry args={[0.046, 0.056]} /><meshStandardMaterial map={desenho("tp15-selo", 0.046, 0.056, 3000, (g) => { g.fillStyle = "#ff5a4a"; g.fillRect(-0.03, -0.03, 0.06, 0.06); g.fillStyle = "#ffd23f"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? 0.008 : 0.019; (i ? g.lineTo : g.moveTo).call(g, q * Math.cos(a), q * Math.sin(a)); } g.fill(); })} roughness={0.7} /></mesh></group>;
/** a caixa de correio alta demais. Boca para +z */
export const Correio15: React.FC<{ p: V3; ry?: number; s?: number }> = ({ p, ry = 0, s = 1.6 }) => <Peca nome="tp15-correio" f={(o) => caixaCorreio(o)} p={p} r={[0, ry, 0]} s={s} />;

// ---------------- a torcida ----------------
export const POVO: Def[] = [TURMA[3], GOLEIRO, TURMA[9], VELHINHA, PADEIRO, BOMBEIROS[0], TURMA[0], PIPOQUEIRO, TURMA[7], PASSANTES[0], TURMA[4], CARTEIRO, TURMA[1], BOMBEIROS[2], DORRY, TURMA[8], PASSANTES[2], TURMA[5], MAE_BEBE, TURMA[6], PASSANTES[1], BOMBEIROS[1], PASSANTES[3], CORREDORA, PASSANTES[4], MAE_TEO, MOTORISTA, MAQUINISTA, PREFEITO, PINTOR, DONA_GATO, MAGICO, DONA_PEDALINHO, VARAL_ELA, VARAL_ELE, BROGY, BOMBEIROS[3], IRIS];
export type Alguem = { d: Def; x: number; z: number; ry?: number; pose?: PoseP; q?: number; lod?: 0 | 1 | 2 };
/** gente em pé, virada para a mesa */
export const Torcida: React.FC<{ c: Ctx; cam: Cam; g: Alguem[]; pose: (k: number, d: Def) => PoseP; q?: number; lod?: 0 | 1 | 2 }> = ({ c, cam, g, pose, q = 560, lod = 1 }) => <>{g.map(({ d, x, z, ry, pose: p1, q: q1, lod: l1 }, k) => <G key={k} d={d} c={c} cam={cam} q={q1 ?? q} lod={l1 ?? lod} k={k + 2} p={[x, 0, z]} ry={ry ?? Math.atan2(-x, 0.15 - z)} pose={[pose(k, d), p1 ?? {}]} />)}</>;
/** quem está atrás da mesa em todo plano da C2. O Teo e a Duda entram pela cena; o vão do meio fica livre, para as mãos */
export const FUNDO8: Alguem[] = [{ d: PADEIRO, x: -2.02, z: -0.92 }, { d: BOMBEIROS[0], x: -2.75, z: -0.62 }, { d: TURMA[8], x: -0.78, z: -0.98 }, { d: IRIS, x: -1.28, z: -1.02 }, { d: GOLEIRO, x: 2.62, z: -0.62 }, { d: TURMA[3], x: 1.92, z: -0.5 }, { d: VELHINHO, x: 2.28, z: 0.06 }, { d: CORREDORA, x: 3.05, z: -0.1 }];
export const ONDE_LIA: V3 = [1.86, 0, 0.12];
export const ONDE_DUDA: V3 = [-2.0, 0, -0.32], ONDE_TEO: V3 = [-1.3, 0, -0.42];
/** o largo tomado de gente: anéis em volta da mesa */
/** a multidão de longe, em bonecos simples e instanciados: 100 deles pesam menos que um boneco inteiro. Pulam e viram para a câmera */
export const Povao8: React.FC<{ c: Ctx; cam: Cam; g: { x: number; z: number; ry?: number }[] }> = ({ c, cam, g }) => <Multidao n={g.length} t={c.t} cam={cam.p} simples perto={0} v={40} semente={15} anda={(i) => ({ p: [g[i].x, 0.12 * Math.abs(Math.sin(c.t * 6.4 + i * 1.7)), g[i].z], ry: g[i].ry ?? Math.atan2(-g[i].x, 0.15 - g[i].z), anda: 0, fase: 0 }) as any} />;
export const LARGO: [number, number][] = (() => { const o: [number, number][] = []; [2.25, 3.1, 4.05, 5.1, 6.2, 7.4, 8.7].forEach((r, i) => { const n = Math.floor((2 * PI * r) / (0.86 + 0.05 * i)); for (let k = 0; k < n; k++) { const a = (k / n) * 2 * PI + i * 0.37, R = r + 0.34 * (rnd(k * 3.1 + i * 17) - 0.5), x = 0.2 + R * Math.sin(a), z = 0.6 + R * Math.cos(a); if (z < -0.62 || (x > 1.5 && z < 0) || (x > 4.9 && z < 4.2) || x < -7 || Math.hypot(x - 5.5, z - 5.1) < 0.7 || rnd(k * 7.7 + i * 5) < 0.06) continue; o.push([x, z]); } }); return o; })();
const CARAS: PoseP[] = [F.alegre, F.gargalha, F.sorriso, F.esperanca, F.alegre];
/** pulando de alegria, cada um no seu tempo */
export const PULA8 = (k: number, t: number, alto = 1): PoseP => { const b = Math.abs(Math.sin(t * 6.2 + k * 1.7)); return { ...CARAS[k % 5], y: 0.2 * alto * b, f0: [0.06, 0.02, 0.05], f1: [0.06, 0.02, -0.04 - 0.12 * b], m0: k % 3 === 2 ? [0.5, 0.62 + 0.2 * b, 0.2] : [0.32, 0.9, 0.08 + 0.1 * b], m1: k % 4 === 1 ? [0.5, 0.5, 0.3] : [0.34, 0.9, 0.02], h0: k % 2 ? "punho" : "aberta", h1: k % 3 ? "aberta" : "punho", cp: -0.08, np: -0.1 }; };

// ---------------- coisas no ar ----------------
const CH: [number, string][] = [[0, "#e8453b"], [1, "#2f7df0"], [2, "#ffc42e"], [3, "#46b95c"], [4, "#8a55dd"], [1, "#ff8a3c"], [2, "#35b8a6"], [0, "#ff6f9f"]];
/** chapéus que voam: de `de` com velocidade `v` (m/s), desde `em` */
export const Chapeus8: React.FC<{ t: number; L: { de: V3; v: V3; em?: number; g?: number; s?: number }[] }> = ({ t, L }) => <>{L.map(({ de, v, em = 0, g = 5, s = 0.56 }, i) => { const u = t - em, w = Math.max(0, u), [k, cor] = CH[i % CH.length], y = de[1] + v[1] * w - 0.5 * g * w * w; return y < 0.05 ? null : i % 4 === 3 ? <Bone15 key={i} c={cor} s={1.4 * (s / 0.56)} p={[de[0] + v[0] * w, y, de[2] + v[2] * w]} r={[w * (2 + i % 3), w * 3 + i, w * 1.5]} /> : <group key={i} position={[de[0] + v[0] * w, y, de[2] + v[2] * w]} rotation={[w * (1.6 + (i % 3)), w * 2.2 + i, 0.4 + w * 1.2]} scale={s}><Chapeu k={k} c={cor} longe /></group>; })}</>;
const CORC = ["#ff5f8f", "#ffc62e", "#35b8a6", "#5a83f2", "#ff8a3c", "#9a63e0", "#46b95c", "#ffffff"];
/** confete caindo sem parar numa caixa de ar: meio `p`, tamanho `d` */
export const ConfeteAr: React.FC<{ p: V3; d: V3; t: number; n?: number; s?: number; v?: number }> = ({ p, d, t, n = 90, s = 0.05, v = 1.1 }) => <Copias geo={geo("tp15-confete", () => new THREE.PlaneGeometry(1, 0.62))} m="papel" o={{ lado: THREE.DoubleSide }} sh={false} ms={Array.from({ length: n }, (_, i): [V3, V3, number, string] => { const k = (t * v * (0.7 + 0.6 * rnd(i * 3.3)) / d[1] + rnd(i * 7.1)) % 1; return [[p[0] + d[0] * (rnd(i * 1.7) - 0.5) + 0.12 * Math.sin(t * 3 + i), p[1] + d[1] * (0.5 - k), p[2] + d[2] * (rnd(i * 5.9) - 0.5)], [t * 5 + i, t * 3 + i * 2, i], s * (0.7 + 0.6 * rnd(i * 9)), CORC[i % 8]]; })} />;
/** o vento que sai da mesa: um anel de poeira baixo que abre */
export const Vento8: React.FC<{ u: number; p?: V3 }> = ({ u, p = [0, 0.12, 0.1] }) => (u <= 0 || u >= 1 ? null : <group position={p}>{Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * 2 * PI + 0.2 * rnd(i), r = 0.5 + 3.4 * (1 - (1 - u) ** 2.4) * (0.85 + 0.3 * rnd(i * 3)), q = (0.24 + 0.28 * rnd(i * 5)) * sm(0, 0.12, u) * (1 - 0.75 * u); return <mesh key={i} geometry={GEO.sphL} position={[r * Math.sin(a), 0.1 + 0.3 * u * rnd(i * 7), r * Math.cos(a)]} scale={[q * 1.5, q * 0.8, q * 1.1]}><meshStandardMaterial color="#fff3dc" transparent opacity={0.55 * (1 - u)} depthWrite={false} roughness={1} /></mesh>; })}</group>);
/** o brilho do ouro no sol: estrela de quatro pontas virada para a câmera */
export const Brilho8: React.FC<{ p: V3; cam: V3; s?: number; giro?: number }> = ({ p, cam, s = 1, giro = 0 }) => { const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(cam[0] - p[0], cam[1] - p[1], cam[2] - p[2]).normalize()); return s < 0.02 ? null : <group position={p} quaternion={q}><mesh rotation={[0, 0, giro]} scale={s} geometry={geo("tp15-brilho", () => { const f = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = (i * PI) / 4, r = i % 2 ? 0.1 : i % 4 ? 0.62 : 1; (i ? f.lineTo : f.moveTo).call(f, r * Math.cos(a + PI / 2), r * Math.sin(a + PI / 2)); } return new THREE.ShapeGeometry(f); })}><meshBasicMaterial color="#fffbe0" toneMapped={false} side={THREE.DoubleSide} /></mesh></group>; };

// ---------------- a queda com o Bigorna ----------------
type JP = Joga & { pega?: number };
export const LUVA = "#6a2fb0";
/** o Bigorna no banco da direita: o corpo inteiro para trás e para fora, para o rosto não tapar as mãos */
export const BIG: JP = { quem: CAMPEAO, dx: 0.46, dz: -0.1, al: 1.12 };
/** força sem dente: a de quem não é ele, com o bigode apertado */
export const FORCA_B = (u: number, k = 1): PoseP => ({ ...FORCA_D(u, k), o0: 0.7, o1: 0.52, mc: 0.05, mw: 0.5, sweat: 0.6 * k, tu: 0 });
export const atB = (cai: number, m: Partial<JP> = {}, pose: PoseP = {}): At => atP(1, cai, { ...BIG, ...m, pose: { m1: [0.42, -0.62, 0.3], h1: "punho", e1: 0.6, ...pose } });
/** A QUEDA: ele calmo à esquerda, o Bigorna à direita. `cai` 1 = o Bigorna perdeu; negativo = a mão dele cede. `cai2` = só a mão dele (os tapinhas) */
/** ajusta o alvo de uma mão: a dele vem para a frente da luva, para as duas se lerem */
const mexe = (at: At, m: 0 | 1, off: V3, ex: object = {}): At => (t) => { const s0 = at(t) as any, a = s0.w["w" + m]; return { p: s0.p, w: { ...s0.w, ...(a ? { ["w" + m]: [add3(a[0], off), a[1]] } : {}), ...ex } } as any; };
export const Queda8: React.FC<{ wd?: object; oe?: V3; od?: V3;  c: Ctx; cam: Cam; cai: number; cai2?: number; esq?: JP | null; dir?: Partial<JP> | null; forca?: number; pano?: boolean; q?: number }> = ({ wd, oe = [-0.03, 0.01, 0.075], od = [0.045, 0, -0.035], c, cam, cai, cai2 = cai, esq = {}, dir = {}, forca = 1, pano = true, q = 1500 }) => { const g = Math.min(esq?.pega ?? 1, dir?.pega ?? 1);
  return <>{pano ? <Pano8 /> : null}{esq ? <Eu d={HEROI} c={c} cam={cam} q={q} seed={1} at={mexe(atP(-1, cai2, { outra: MAO_LIC, ...esq, pose: { ...CALMA, h0: "solta", ...esq.pose } }), 1, g > 0.5 ? oe : [0, 0, 0])} /> : null}{dir ? <Eu d={CAMPEAO} c={c} cam={cam} q={q} seed={4} at={mexe(atB(cai, dir, { ...FORCA_B(c.tt, forca), ...dir.pose }), 0, g > 0.5 ? od : [0, 0, 0], wd)} /> : null}{esq && dir && g > 0.95 ? <Aperto o={O_PATIO} cai={cai} c1="#fff4ea" c2={LUVA} s={1.24} /> : null}</>; };
/** o pano xadrez de casa, no tampo de pedra */
export const Pano8: React.FC<{ y?: number; ry?: number }> = ({ y = 0, ry = 0 }) => <Pano p={[0, TAMPO_P + 0.004 + y, O_PATIO[2] + 0.16]} ry={ry} />;

// ---------------- o caminho do voo ----------------
const N = 440, amostra = (f: (k: number) => V3): { P: V3[]; D: number[] } => { const P0 = Array.from({ length: N + 1 }, (_, i) => f(i / N)), D = [0]; for (let i = 1; i <= N; i++) D.push(D[i - 1] + Math.hypot(P0[i][0] - P0[i - 1][0], P0[i][1] - P0[i - 1][1], P0[i][2] - P0[i - 1][2])); return { P: P0, D }; };
const CHA = amostra(pontaChao), PAR = amostra((k) => { const [x, h] = pontaParede(k); return [x, h - 0.05, FRENTE + 0.06]; });
export const D_CHAO = CHA.D[N], D_PAR = PAR.D[N];
const kDe = (A: { D: number[] }, d: number) => { let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (A.D[m] <= d) a = m; else b = m; } return cl((a + cl((d - A.D[a]) / (A.D[b] - A.D[a] || 1))) / N); };
/** a ponta da rachadura a `d` metros do pé da mesa: no chão e depois na parede */
export const pontaD = (d: number): V3 => (d <= D_CHAO ? pontaChao(kDe(CHA, Math.max(0, d))) : (() => { const [x, h] = pontaParede(kDe(PAR, d - D_CHAO)); return [x, h - 0.05, FRENTE + 0.06] as V3; })());
/** quanto cada pedaço já cresceu: `chao` e `racha` da `noPatio` */
export const crescida = (d: number) => ({ chao: kDe(CHA, cl(d, 0, D_CHAO)), racha: d > D_CHAO ? kDe(PAR, d - D_CHAO) : 0 });
const media = (f: (d: number) => V3, d: number, r: number, n = 9): V3 => { const o: V3 = [0, 0, 0]; for (let i = 0; i < n; i++) { const q = f(d + r * ((2 * i) / (n - 1) - 1)); o[0] += q[0] / n; o[1] += q[1] / n; o[2] += q[2] / n; } return o; };
const chaoLiso = (d: number): V3 => media((x) => pontaChao(kDe(CHA, cl(x, 0, D_CHAO - 1.5))), d, 1.5, 11);
/** a câmera do voo com a ponta a `d` metros: atrás dela, rente ao chão; no pé da torre vira para cima e sobe a parede */
export const camVoo = (d: number): Cam => { const at = 2.5, w = sm(-1.6, 3.2, d - D_CHAO), g = chaoLiso(d - at), par = media((x) => pontaD(Math.max(D_CHAO, x)), d, 0.7), alt = mix(0.4, 0.62, sm(0, 8, d)), P1: V3 = mix3([g[0], alt, g[2]], [par[0] + mix(0.2, 0.75, sm(2.5, 6, par[1])), Math.max(1.75, par[1] - 1.3), FRENTE + 2.5], w), alvo = media(pontaD, d + 0.55 * (1 - w), 0.75), l: V3 = [alvo[0], alvo[1] + 0.12, alvo[2]]; return { p: P1, l, fov: 58 }; };
/** quem pula dos dois lados da rachadura, no largo: nunca no caminho da lente */
export const BEIRA: { x: number; z: number; ry: number; d: number }[] = (() => { const cam = Array.from({ length: 90 }, (_, i) => camVoo((i / 89) * (D_CHAO + 2)).p), o: { x: number; z: number; ry: number; d: number }[] = []; for (let i = 0; i < 40; i++) { const d = 1.3 + i * 0.68, lado = i % 2 ? 1 : -1; if (d > D_CHAO - 2.2) break; const a = pontaD(d - 0.3), b = pontaD(d + 0.3), t = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, nx = (-(b[2] - a[2]) / t) * lado, nz = ((b[0] - a[0]) / t) * lado, m = pontaD(d); let f = 0.98 + 0.5 * rnd(i * 3.7), x = 0, z = 0; for (let k = 0; k < 14; k++) { x = m[0] + nx * f; z = m[2] + nz * f; if (Math.min(...cam.map((q) => Math.hypot(q[0] - x, q[2] - z))) > 0.86 && Math.min(...CHAO15.map((q) => Math.hypot(q[0] - x, q[1] - z))) > 0.7) break; f += 0.12; } if (z < -0.5 || Math.hypot(x, z) < 1.55 || (x > 4.9 && z < 4.2) || Math.hypot(x - 5.5, z - 5.1) < 0.6 || o.some((q) => Math.hypot(q.x - x, q.z - z) < 0.62)) continue; o.push({ x, z, ry: Math.atan2(-nx, -nz) + 0.9 * (rnd(i * 5.1) - 0.5), d }); } return o; })();
/** pedrinhas e pó pulando na ponta da rachadura */
export const Ponta8: React.FC<{ d: number; t: number }> = ({ d, t }) => { const m = pontaD(d), par = d > D_CHAO; return <>{Array.from({ length: 16 }, (_, i) => { const T = 0.42, u = ((t / T + rnd(i * 3.3)) % 1) * T, q = pontaD(Math.max(0, d - 5.4 * u * 0.9)), a = 6.28 * rnd(i * 7.7), v = 0.35 + 0.5 * rnd(i * 5), h = (1.1 + 1.1 * rnd(i * 9)) * u - 4.9 * u * u, s = 0.025 + 0.035 * rnd(i * 2.2); return <mesh key={i} position={par ? [q[0] + v * u * Math.cos(a), q[1] + 0.2 * Math.sin(a) * u - 3 * u * u, q[2] + 0.6 * u * v] : [q[0] + v * u * Math.cos(a), Math.max(0.03, h), q[2] + v * u * Math.sin(a)]} rotation={[t * 9 + i, i, 0]} scale={s}><boxGeometry args={[1, 0.8, 1.1]} /><meshStandardMaterial color={i % 3 ? "#f3dcb4" : "#d9a05a"} roughness={0.9} /></mesh>; })}{[0, 1, 2, 3, 4].map((i) => { const q = pontaD(Math.max(0, d - 0.18 * i)); return <mesh key={"p" + i} geometry={GEO.sphL} position={[q[0], q[1] + (par ? 0 : 0.05), q[2] + (par ? 0.08 : 0)]} scale={0.06 + 0.035 * i}><meshStandardMaterial color="#fff3dc" transparent opacity={0.3 - 0.05 * i} depthWrite={false} roughness={1} /></mesh>; })}</>; void m; };
void Cano; void DUDA; void LIA; void PAREDE15; void add3;
