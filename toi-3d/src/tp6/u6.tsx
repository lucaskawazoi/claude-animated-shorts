// TP6 · peças de todo plano: quem está em cena com o chinelo colado na mão, a língua do monstro, e contas de lugar.
import { troca } from "./arte/troca";
import { GotaQ, LinguaQ } from "../pecas/quarto/monstro-perto";
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "./vivo6";
import type { Plano6 } from "./t6";
import { Def, Pose, World, solve, viva } from "../v4/cena-util";
import { At, J } from "../v4/util-l2";
import { GEO, TM, Traco, desenho, toonM, useTubo } from "../v4/malha";
import { Chinelo } from "./coisas";
import { EU } from "./gente6";

const v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
/** palma no mundo e direção do antebraço */
export const palma6 = (j: J, i: 0 | 1, dy = 0): { p: THREE.Vector3; T: THREE.Vector3 } => { const T = j.wri[i].clone().sub(j.elb[i]).normalize(), p = j.wri[i].clone().addScaledVector(T, 0.1 + dy).applyMatrix4(j.root), q = j.wri[i].clone().applyMatrix4(j.root); return { p, T: p.clone().sub(q).normalize() }; };
/** o chinelo preso na mão pelo calcanhar; a palmilha olha para a câmera. `incl` deita para o lado (rad) */
export const ChinNaMao: React.FC<{ d: Def; s: { p: Pose; w: World }; i: 0 | 1; cam: V3; incl?: number; tam?: number; pega?: number; para?: V3 }> = ({ d, s, i, cam, incl = 0, tam = 0.27, pega = 0.34, para }) => { const { p, T } = palma6(solve(d, s.p, s.w) as J, i), Y = (para ? new THREE.Vector3(...para) : T.clone()).normalize(), C = new THREE.Vector3(...cam).sub(p); let Zz = C.sub(Y.clone().multiplyScalar(C.dot(Y))); if (Zz.lengthSq() < 1e-6) Zz = new THREE.Vector3(0, 0, 1); Zz.normalize(); const X = new THREE.Vector3().crossVectors(Y, Zz), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Zz)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), incl)), Yv = new THREE.Vector3(0, 1, 0).applyQuaternion(q); return <Chinelo p={v3(p.clone().addScaledVector(Yv, tam * pega))} q={q} s={tam} />; };
type EleP = Omit<React.ComponentProps<typeof Vivo>, "d" | "t" | "t0" | "cam" | "at"> & { d?: Def; at: At; c: Ctx; cam: Cam; /** relógio próprio (o nhec para o corpo) */ tt?: number; chin?: { i: 0 | 1; incl?: number; tam?: number; pega?: number; para?: V3 } | null };
/** quem está em cena: `at(segundo do plano)`. Com `diz` a boca segue a voz do filme */
export const Ele: React.FC<EleP> = ({ d = EU, at, c, cam, tt = c.tt, chin, q = 1024, seed = 1, vida = 1, diz, ...r }) => { const z = c.t - tt, s = at(tt), sv = { p: viva(s.p, c.t, seed, vida), w: s.w }; return (<><Vivo {...r} d={d} at={(T) => at(T - z)} t={c.t} t0={z} cam={cam.p} q={q} seed={seed} vida={vida} diz={diz} />{chin ? <ChinNaMao d={d} s={sv} cam={cam.p} {...chin} /> : null}</>); };
/** giro para olhar de A para B no chão */
export const rumo = (a: V3, b: V3) => Math.atan2(b[0] - a[0], b[2] - a[2]);
/** ponto a `f` metros na frente e `l` metros ao lado (direita dele… da tela, com ry = 0) de quem está em `p` virado para `ry` */
export const diante = (p: V3, ry: number, f: number, y = 0, l = 0): V3 => [p[0] + Math.sin(ry) * f + Math.cos(ry) * l, p[1] + y, p[2] + Math.cos(ry) * f - Math.sin(ry) * l];
/** passo de câmera: de A para B com freio */
export const leva = (u: number, a: Cam, b: Cam): Cam => { const e = sm(0, 1, u), m = (p: V3, q: V3): V3 => [mix(p[0], q[0], e), mix(p[1], q[1], e), mix(p[2], q[2], e)]; return { p: m(a.p, b.p), l: m(a.l, b.l), fov: mix(a.fov, b.fov, e), roll: mix(a.roll ?? 0, b.roll ?? 0, e) }; };

/** troca a câmera velha pela nova em tudo o que está em cena (rosto, contorno e brilho olham para ela) */
const olhaPara = (n: any, a: Cam, b: Cam): any => { if (Array.isArray(n)) return n.map((x) => olhaPara(x, a, b)); if (!React.isValidElement(n)) return n; const m: any = {}; for (const [k, v] of Object.entries(n.props as any)) { if (v === a) m[k] = b; else if (v === a.p) m[k] = b.p; else if (k === "fov" && v === a.fov) m[k] = b.fov; else if (React.isValidElement(v) || (Array.isArray(v) && v.some((x) => React.isValidElement(x) || Array.isArray(x)))) m[k] = olhaPara(v, a, b); } return Object.keys(m).length ? React.cloneElement(n, m) : n; };
/** câmera que respira: num plano em que ela fica parada 0,75 s ou mais, um avanço bem lento (ou recuo, ou passo de lado) por cima do que já existe. Plano que já anda não muda. Na cidade só a lente fecha: a câmera não entra em árvore nem em gente */
export const respira = (b: Plano6): Plano6 => { let quieta = -1; const jeito = [...b.id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) % 3;
  const mede = (c: Parameters<Plano6["f"]>[0]) => { const N = 12, z = c.t - c.tt, L = Array.from({ length: N + 1 }, (_, i) => { const tt = (c.d * i) / N; return b.f({ ...c, t: z + tt, tt }).cam; }); let q = 0; for (let i = 0; i < N; i++) { const x = L[i], y = L[i + 1], D = Math.hypot(...x.l.map((v, j) => v - x.p[j])); if (Math.hypot(...x.p.map((v, j) => v - y.p[j]), ...x.l.map((v, j) => v - y.l[j])) < 0.0016 * D * (c.d / N) / 0.125 && Math.abs(x.fov - y.fov) < 0.05) q++; } return (q / N) * c.d; };
  return { ...b, f: (c) => { const s = b.f(c); if (quieta < 0) quieta = mede(c); if (quieta < 0.75) return s; const a = s.cam, k = c.d > 5 ? 0.14 : Math.min(0.075, 0.03 * c.d), u = cl(c.tt / c.d), v = jeito === 1 ? 1 - u : u, m = (p: V3, q: V3, w: number): V3 => [mix(p[0], q[0], w), mix(p[1], q[1], w), mix(p[2], q[2], w)];
    const cam: Cam = b.cidade ? { ...a, fov: a.fov * (1 - k * v) } : jeito === 2 ? { ...a, p: [a.p[0] + (a.l[2] - a.p[2]) * k * 0.7 * (u - 0.5), a.p[1], a.p[2] - (a.l[0] - a.p[0]) * k * 0.7 * (u - 0.5)] } : { ...a, p: m(a.p, a.l, k * v) };
    return { ...s, cam, nos: olhaPara(s.nos, a, cam) }; } }; };
/** mais câmeras para a mesma atuação: o plano `b`, que ia até `fim`, é cortado aos `s` segundos dele, e a cena não recomeça. `quarto` = props que mudam na primeira peça do plano (paredes) */
export const cortes = (b: Plano6, fim: number, ...q: { s: number; cam: (tt: number, u: number) => Cam; quarto?: object; o?: Partial<Saida> }[]): Plano6[] => { const D = fim - b.t0; return [{ ...b, f: (c) => b.f({ ...c, d: D }) }, ...q.map((k, i): Plano6 => ({ ...b, id: `${b.id}+${i + 1}`, t0: b.t0 + k.s, f: (c) => { const tt = c.tt + k.s, s = b.f({ ...c, tt, d: D }), cam = k.cam(tt, cl(c.tt / c.d)); let nos: any = olhaPara(s.nos, s.cam, cam); if (k.quarto) { const [sala, ...r] = nos.props.children; nos = React.cloneElement(nos, {}, React.cloneElement(sala, k.quarto), ...r); } return { ...s, nos, cam, ...k.o }; } }))]; };

const linguaT = () => desenho("lingua6", 1, 1, 256, (g: G) => { g.fillStyle = "#ff7d9c"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 220; i++) { g.fillStyle = i % 2 ? "rgba(255,190,205,0.6)" : "rgba(210,70,110,0.28)"; g.beginPath(); g.arc(((i * 0.618) % 1) - 0.5, ((i * 0.377) % 1) - 0.5, 0.012, 0, 7); g.fill(); } });
/** a língua jogada por cima do peitoril. `P` = eixo; `w` = meia largura; a gota pendurada na ponta tem tamanho `gota` (m) */
const Lingua6V: React.FC<{ P: V3[]; w?: number; gota?: number; cai?: number }> = ({ P, w = 0.4, gota = 0, cai = 0 }) => { const tb = useTubo(26, 26), C = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p))), pts = C.getPoints(25), e = pts[25]; tb.set(pts, (u) => { const f = u > 0.8 ? Math.sqrt(Math.max(0.02, 1 - ((u - 0.8) / 0.2) ** 2)) : 1; return [w * f, w * 0.2 * (0.55 + 0.45 * f)]; }, new THREE.Vector3(0, 1, 0)); const sulco = useTubo(18, 8); sulco.set(C.getPoints(25).slice(4, 22).map((p, i, a) => { const n = a[Math.min(17, i + 1)].clone().sub(a[Math.max(0, i - 1)]).normalize(), up = new THREE.Vector3(1, 0, 0).cross(n).negate(); return p.clone().addScaledVector(up, w * 0.19); }), (u) => [w * 0.05 * Math.sin(u * PI), w * 0.03], new THREE.Vector3(0, 1, 0));
  return (<Traco.Provider value={0.014}><TM geo={tb.g} c="#ff7d9c" mk="skin" mat={toonM("#ffffff", "skin", linguaT())} /><mesh geometry={sulco.g} material={toonM("#d9577d", "skin")} />{gota > 0.003 ? <Gota p={[e.x, e.y - w * 0.16 - gota * 0.5 - cai, e.z]} s={gota} /> : null}</Traco.Provider>); };
export const Lingua6 = troca(Lingua6V, LinguaQ);
const GotaV: React.FC<{ p: V3; s: number }> = ({ p, s }) => <group position={p}><TM geo={GEO.sphM} c="#8fe0ff" s={[s, s * 1.12, s]} mat={toonM("#a8e8ff", "skin", undefined, { em: "#5fb8ff", ei: 0.35 })} /><TM geo={GEO.mecha} c="#8fe0ff" p={[0, s * 0.62, 0]} s={[s * 0.62, s * 0.8, s * 0.62]} mat={toonM("#a8e8ff", "skin", undefined, { em: "#5fb8ff", ei: 0.35 })} noOl /><mesh geometry={GEO.sphL} material={toonM("#ffffff")} position={[-s * 0.2, s * 0.15, s * 0.4]} scale={[s * 0.2, s * 0.3, s * 0.1]} /></group>;
export const Gota = troca(GotaV, GotaQ, true);
/** tremidinha de esforço */
export const treme = (u: number, k = 1): V3 => [0.006 * k * Math.sin(u * 61), 0.005 * k * Math.sin(u * 73 + 1), 0.005 * k * Math.sin(u * 53 + 2)];
export const entre = (u: number, a: number, b: number) => cl((u - a) / (b - a));
