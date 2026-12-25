// TP6 · cena 17: a última noite. O mesmo quadro da primeira, com uma luzinha; e o pé, pela primeira vez, do lado de fora do cobertor.
import { troca } from "./arte/troca";
import { PezaoN } from "./arte/miudos6";
import React from "react";
import * as THREE from "three";
import { Def, F, PoseP, naCabeca, seq, solve } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, mix3, ring, sm } from "../v4/num";
import type { Cam, Saida } from "../v4/palco";
import { At, P0, SENTA } from "../v4/util-l2";
import { GEO, Seg, TM, Traco, toonM } from "../v4/malha";
import { tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { A, C6, DIZ, PAL, Plano6, Z, para, pc, pl } from "./t6";
import { Bicho, CARA, COR, Meia, Pele } from "./bicho";
import { Brilhinhos, Dedao, Luazinha, Luz6, NaJanela, Noitinha, Ursinho } from "./coisas6";
import { EU, LID } from "./gente6";
import { CE, CLI, LiaCama, Petala, Quarto6, Quarto6P, S6 } from "./quarto6";
import { Ele, Gota, leva } from "./u6";
import { NOITE } from "./cena01";
import { AJOELHA, NACAMA, deitado9 } from "./cena09";
import { senta } from "./cena11";

const TOM: V3 = [0.42, 0.44, S6.z + 0.03];
type O17 = Partial<Saida> & { alvo?: V3; r?: number; k?: number; dir?: V3; lua?: number };
/** noite com a luzinha do Teo: o azul de sempre e um canto cor de mel */
const n17 = (cam: Cam, nos: React.ReactNode, o: O17 = {}): Saida => { const { alvo = [cam.l[0], 0.8, cam.l[2]], r = 2.6, k, dir, lua = 1, ...s } = o; return { cam, nos, luz: <><Luz6 alvo={alvo} r={r} dir={dir} k={k} porta={0.4} />{lua > 0 ? <><pointLight position={[TOM[0], TOM[1] + 0.05, TOM[2] + 0.22]} color="#ffc873" intensity={1.5 * lua} distance={3.4} decay={1.5} /><pointLight position={[-0.1, 0.55, 0.3]} color="#ffb86a" intensity={0.42 * lua} distance={4} decay={1.4} /></> : null}</>, faixa: 2.4, boke: 1.1, ao: 0.16, sat: 0.14, vin: 0.34, ...s }; };
/** o quarto, com a luzinha na tomada ao lado da cama dela */
const Q17: React.FC<{ t: number; lua?: number; tem?: boolean; cob?: any[]; sobe?: number; dobra?: number } & Partial<Quarto6P>> = ({ t, lua = 1, tem = true, cob, sobe = 0, dobra = 0.02, ...o }) => (<><Quarto6 t={t} hora="noite" vento={0.06} porta={{ riscos: RISC }} cama={{ cs: cob ?? [], dobra, sobe }} {...o} /><group position={[TOM[0], TOM[1] - 0.03, S6.z + 0.012]}><mesh><boxGeometry args={[0.15, 0.2, 0.02]} /><meshBasicMaterial color="#e9e4ff" /></mesh></group>{tem ? <Luazinha p={TOM} s={0.15} luz={lua} /> : null}</>);
const RISC: [number, 0 | 1][] = [[0.62, 0], [0.66, 0], [0.7, 0], [0.72, 1], [0.745, 0], [0.76, 1], [0.8, 0], [0.82, 1], [0.86, 0], [0.88, 1], [0.91, 0], [0.94, 1]];

// ---------------- o pé, a meia e o dedo ----------------
/** pé descalço dele, deitado: origem no tornozelo, dedos em +z do objeto. `mex` = dedão (rad); `meia` = 0..1 vestida (undefined = sem) */
const PezaoV: React.FC<{ p: V3; r?: V3; s?: number; mex?: number; meia?: boolean; enc?: number }> = ({ p, r = [-PI / 2 + 0.3, 0, 0.28], s = 0.2, mex = 0, meia, enc = 0 }) => (<group position={p} rotation={r} scale={s}><Traco.Provider value={0.03 * s}>
  <TM geo={GEO.capo} c="#1a8f86" p={[0, 0.72, -0.16]} r={[0.1, 0, 0]} s={[0.86, 0.6, 0.86]} /><TM geo={GEO.tor} c="#0d6a68" p={[0, 0.44, -0.12]} r={[PI / 2 + 0.1, 0, 0]} s={[0.8, 0.8, 1.6]} />
  <TM geo={GEO.capo} c="#fff3e6" mk="skin" p={[0, 0.28, -0.1]} r={[0.2, 0, 0]} s={[0.46, 0.5, 0.46]} /><TM geo={GEO.sph} c="#fff3e6" mk="skin" p={[0, 0, 0.2]} s={[0.5, 0.34, 0.9]} />
  {[-0.07, 0.02, 0.1, 0.17].map((x, i) => <TM key={x} geo={GEO.sphM} c="#ffe3d2" mk="skin" p={[x, 0.05 + 0.03 * enc, 0.62 - i * 0.045 - 0.05 * enc]} s={0.125} ol={0.8} />)}
  <group position={[-0.17, 0.03, 0.46]} rotation={[-mex, 0.06, 0]}><TM geo={GEO.sphM} c="#ffe3d2" mk="skin" p={[0, 0.02, 0.15]} s={[0.17, 0.17, 0.26]} ol={0.8} /><mesh geometry={GEO.sphM} material={toonM("#ffffff", "skin")} position={[0, 0.09, 0.22]} scale={[0.09, 0.05, 0.09]} />{meia ? <group position={[0, 0.02, 0.1]} rotation={[PI / 2, PI, 0]}><Meia s={0.5} /></group> : null}</group></Traco.Provider></group>);
const Pezao = troca(PezaoV, PezaoN, true);
/** onde o pé fica quando sai: metros do quarto, com a cama levantada em `s` */
const PE = (s = 0, k = 1): V3 => [-1.0, CE.y + 0.1 + s, mix(-1.0, -0.71, k)];
const cobre = (t: number, k = 0): any[] => [[-0.02, -0.33, 0, 0.0, 0.195, 0.355 + 0.008 * Math.sin(t * 1.9)], [0.1, 0.05, 0.1, 0.42, 0.11, 0.29], [-0.1, 0.05, -0.1, 0.42, 0.11, 0.29], [-0.07, 0.05, mix(-0.08, -0.36, k), mix(0.36, 0.46, k), mix(0.12, 0.15, k), mix(0.2, 0.28, k)]];
const NAC = (at: At, s = 0): At => (u) => { const q = at(u); return { ...q, p: { ...q.p, p0: 1.35, p1: 1.35 }, w: { ...q.w, pos: [NACAMA[0], NACAMA[1] + s, NACAMA[2]] as V3 } }; };
/** o dedo que sai de baixo da cama: `k` 0 = ponta no vão · 1 = para fora, maior que a cama. `ate` = onde a unha está */
const Vem: React.FC<{ k: number; ate: V3; curva?: number; unha?: V3; r?: number }> = ({ k, ate, curva = 0, unha = [0, 0.4, 1], r = 0.5 }) => { const R = mix(0.15, r, k), N: V3 = [-0.62 + 0.1 * k, mix(0.17, 0.34, k), mix(-0.6, 0.2, k)]; return (<>{k > 0.02 ? <><Dedao de={[-1.25, 0.17 + 0.1 * k, -2.2]} ate={[N[0] - 0.03, N[1], N[2] + 0.05]} r={R * 0.92} ol={0.6} unha={[0, -1, 0]} viz={[]} /><Pele k={R * 9} geo={GEO.sph} p={N} s={[R * 2.12, R * 2.02, R * 2.12]} /></> : null}<Dedao de={k > 0.02 ? N : [-1.25, 0.17, -2.0]} ate={ate} r={R} ol={0.7} curva={curva} unha={unha} viz={[[-2.15, 0], [2.15, 0]]} />{/* os três da mesma altura, em leque: o do meio nunca sozinho no alto; o polegar vem atrás: é uma mão, não um dedo só */}{k > 0.3 ? <Dedao de={[N[0] + 0.5 * k, N[1] - 0.06, N[2] - 0.15]} ate={[ate[0] + 0.78 * k, mix(N[1], ate[1], 0.44) , ate[2] + 0.02]} r={R * 0.78} ol={0.7} curva={0.7} unha={[-0.4, 0.8, 0.6]} viz={[]} /> : null}</>); };

// ---------------- 17a · a luzinha · de guarda, como sempre ----------------
const p17a1 = (c: C6): Saida => { const { tt, t } = c, lig = 1.05, on = sm(lig, lig + 0.06, tt) * (1 - 0.5 * Math.exp(-(tt - lig) * 5) * (Math.sin((tt - lig) * 60) > 0 ? 1 : 0)), on1 = tt > lig ? on : 0, vai = ease("io", cl((tt - 0.25) / 0.7)), solta = sm(1.35, 1.7, tt), M: V3 = [TOM[0] - 0.02, TOM[1] + 0.02, TOM[2] + 0.17 + 0.32 * (1 - vai)], cam: Cam = leva(cl(tt / c.d), { p: [1.5, 1.16, -0.42], l: [0.12, 0.6, -1.3], fov: 40 }, { p: [1.4, 1.1, -0.46], l: [0.12, 0.6, -1.3], fov: 39 });
  const at: At = (u) => ({ p: seq(u, [[0, [F.determinado, AJOELHA, { ny: 0.25, np: 0.2, gy: -0.3, m0: [0.2, -0.5, 0.4], h1: "pinca" }]], [lig, [F.espanto, { ny: 0.3, np: 0.1, o0: 1.15, o1: 1.15, mo: 0.12 }], 0.08], [lig + 0.45, [F.sorriso, { ny: 0.75, np: 0.1, gx: 0.5, m1: [0.25, -0.5, 0.4], h1: "solta", ms: 0.6 }], 0.3]]), w: { pos: [0.02, 0, -1.02], ry: PI - 0.55, w1: [M, 1 - solta] } });
  return n17(cam, <><Q17 t={t} lua={on1} tem={vai > 0.98} camaLia={<LiaCama t={t} cam={cam.p} q={640} />} />{vai <= 0.98 ? <Luazinha p={[M[0] + 0.02, M[1] - 0.02, M[2] - 0.15]} s={0.15} luz={0} /> : null}<Ele at={at} c={c} cam={cam} q={1300} /></>, { foco: [0.2, 0.7, -1.3], faixa: 1.1, boke: 1.3, alvo: [0.3, 0.6, -1.2], r: 1.7, lua: on1, dir: [0.6, 0.9, 0.7] }); };
const GD = senta(EU, 0.02, 0.92, -0.5, -0.12);
const guarda = (o: PoseP = {}): PoseP => ({ ...SENTA, m0: [0.1, -0.62, 0.5], m1: [0.1, -0.62, 0.5], h0: "solta", h1: "solta", ...o });
/** o mesmo quadro da noite 1 (2g): o urso de pano ainda está de guarda do lado dele */
const p17a2 = (c: C6): Saida => { const { tt, t, x } = c, cs = x(PAL("17.1", "como")), cam: Cam = leva(cl(tt / c.d), { p: [0.5, 0.56, 1.72], l: [0.84, 0.54, -0.7], fov: 36 }, { p: [0.58, 0.54, 1.46], l: [0.86, 0.54, -0.7], fov: 35 });
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, guarda({ y: -0.0, cp: 0.14, np: 0.15, sh: 0.2 })]], [0.42, [F.neutro, guarda({ cp: -0.05, np: -0.02, sh: 0 })], 0.16, "back"], [0.95, [F.sorriso, { ny: -0.5, gx: -0.7, np: 0.15, gy: -0.3, m0: [0.5, -0.45, 0.42], h0: "aberta", ms: 0.5 }], 0.25], [1.5, [F.neutro, { ny: 0, np: 0, gx: 0, gy: 0, m0: [0.1, -0.62, 0.5], h0: "solta" }], 0.25], [cs, [F.tedio, { o0: 0.45, o1: 0.45, np: 0.06, m1: [0.05, 0.12, 0.42], h1: "punho", nr: 0.08 }], 0.28], [cs + 0.75, [F.neutro, { o0: 0.8, o1: 0.8, m1: [0.1, -0.62, 0.5], h1: "solta", nr: 0 }], 0.3]]), w: { ...GD, ry: -0.12 } });
  return n17(cam, <><Q17 t={t} camaLia={<LiaCama t={t} cam={cam.p} q={512} />} /><Ele at={at} c={c} cam={cam} q={1400} /><Ursinho p={[0.45, 0, -0.4]} ry={0.05} rz={mix(-0.34, 0, ease("back", cl((tt - 1.05) / 0.22)))} /></>, { foco: [0.9, 0.6, -0.4], faixa: 1.2, boke: 1.1, alvo: [0.8, 0.5, -0.4], r: 1.6 }); };
const p17a3 = (c: C6): Saida => { const { tt, t, x } = c, ouve = x(PAL("17.2", "deu")), cam: Cam = leva(cl(tt / c.d), { p: [0.28, 0.74, 0.92], l: [1.25, 0.72, -0.95], fov: 38 }, { p: [0.36, 0.76, 0.78], l: [1.28, 0.72, -0.95], fov: 37 });
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, guarda({ o0: 0.75, o1: 0.75 })]], [ouve, [F.espanto, { cp: -0.08, np: -0.08, o0: 1.15, o1: 1.15, sh: 0.4 }], 0.09], [ouve + 0.4, [F.desconfia, { ny: 0.7, gx: 0.9, gy: 0.25, np: -0.05, sh: 0.1 }], 0.2]]), w: { ...GD, ry: -0.12 } });
  return n17(cam, <><Q17 t={t} camaLia={<LiaCama t={t} cam={cam.p} q={1024} />} /><Ele at={at} c={c} cam={cam} q={1024} /><Ursinho p={[0.45, 0, -0.4]} ry={0.05} /></>, { foco: [1.6, 0.8, -1.1], faixa: 1.1, boke: 1.1, alvo: [1.2, 0.7, -0.8], r: 1.7 }); };
const p17a4 = (c: C6): Saida => { const { t } = c, cam: Cam = { p: [2.05, 1.0, 0.22], l: [0.98, 0.78, -0.55], fov: 33 };
  const at: At = () => ({ p: P0(F.desconfia, guarda({ ny: 0.95, np: -0.16, gx: 0.35, gy: 0.35, b0: 0.35, b1: -0.05 })), w: { ...GD, ry: -0.12 } });
  return n17(cam, <><Q17 t={t} sem={["dir"]} camaLia={<LiaCama t={t} cam={cam.p} q={512} />} /><Ele at={at} c={c} cam={cam} q={1536} diz={DIZ("17.3")} /></>, { foco: [0.94, 0.85, -0.45], faixa: 0.7, boke: 1.4, alvo: [0.9, 0.7, -0.5], r: 1.3, dir: [0.9, 0.9, 0.4] }); };
/** ela vira só a cabeça: um olho aberto, espertíssimo */
const p17a5 = (c: C6): Saida => { const { tt, t, x } = c, fala = tt > x(A("17.4")) && tt < x(Z("17.4")) ? 0.1 + 0.42 * Math.abs(Math.sin(tt * 13)) * Math.abs(Math.sin(tt * 5.3 + 1)) : 0, v = mix(1, 0.3, ease("io", cl((tt + 0.1) / 0.32))), fecha = x(Z("17.4")) + 0.16, pis = tt > fecha, cam: Cam = { p: [1.42, 1.32, -0.42], l: [1.9, 0.82, -1.38], fov: 30 };
  return n17(cam, <><Q17 t={t} camaLia={<LiaCama t={t} cam={cam.p} q={1536} vira={v} cara={P0(F.sagaz, { ny: -0.25, gx: -0.55, gy: 0.1, o0: pis ? 0 : 1.0, o1: pis ? 0.0 : 0.5, mo: fala, mw: 0.34, ms: 0.7, mc: 0.4 })} />} /></>, { foco: [1.92, 0.86, -1.36], faixa: 0.6, boke: 1.4, alvo: [1.8, 0.8, -1.2], r: 1.2, dir: [0.2, 0.9, 0.9] }); };

// ---------------- 17b · deita · põe o pé para fora ----------------
const DORMIR: PoseP = { ...F.neutro, o0: 0.9, o1: 0.9, gy: 0.4 };
const p17b1 = (c: C6): Saida => { const { tt, t } = c, cai = 0.16, y = tt < cai ? 0.34 * (1 - (tt / cai) ** 2) : 0.05 * ring(tt - cai, 17, 6), pux = ease("out", cl((tt - 0.3) / 0.35)), cam: Cam = { p: [-0.35, 1.45, 0.95], l: [-1.5, 0.7, -1.1], fov: 37 };
  const at = NAC(deitado9([[0, [F.alivio, { o0: 0.2, o1: 0.2, ny: -0.25, tu: 1.4 }]], [0.42, [F.neutro, { ny: -0.35, np: 0.12, tu: 1.9 }], 0.2]]), y);
  return n17(cam, <><Q17 t={t} cob={cobre(t)} dobra={mix(0.95, 0.02, pux)} /><Ele at={at} c={c} cam={cam} q={1200} vida={0.4} semMola /></>, { foco: [-1.9, 0.95, -1.1], faixa: 1.1, boke: 1.0, alvo: [-1.5, 0.8, -1.1], r: 1.8, tremor: tremor(tt, [[cai, 0.014]]) }); };
const p17b2 = (c: C6): Saida => { const { tt, t } = c, cam: Cam = leva(cl(tt / c.d), { p: [-1.28, 1.42, -0.12], l: [-2.05, 0.9, -1.22], fov: 32 }, { p: [-1.34, 1.38, -0.2], l: [-2.05, 0.9, -1.22], fov: 31 });
  const at = NAC(deitado9([[0, [DORMIR, { ny: -0.3, gx: 0 }]], [0.35, [F.desconfia, { ny: -0.32, np: 0.36, gy: -0.7, gx: -0.5 }], 0.2], [0.95, [F.nervoso, { ny: -0.2, np: 0.3, gy: 0.2, gx: 0.6, mo: 0, mv: 0.6 }], 0.14], [1.4, [F.determinado, { ny: -0.34, np: 0.38, gy: -0.7, gx: -0.4, mo: 0 }], 0.14]]));
  return n17(cam, <><Q17 t={t} cob={cobre(t)} /><Ele at={at} c={c} cam={cam} q={1536} vida={0.5} semMola /></>, { foco: [-2.0, 0.98, -1.15], faixa: 0.7, boke: 1.4, alvo: [-1.9, 0.9, -1.1], r: 1.2 }); };
const p17b3 = (c: C6): Saida => { const { tt, t, x } = c, sai = x(PAL("17.7", "poe")) + 0.15, k = kf(tt, [[0, 0], [sai, 0], [sai + 0.5, 0.45, "io"], [sai + 0.72, 0.4], [sai + 1.05, 1, "back"]]), mx = tt > sai + 1.5 ? 0.42 * Math.sin((tt - sai - 1.5) * 13) * (1 - sm(sai + 2.0, sai + 2.3, tt)) : 0, enc = win(tt, sai + 1.15, sai + 1.4), cam: Cam = leva(cl(tt / c.d), { p: [-0.18, 1.16, 0.3], l: [-1.22, 0.78, -0.86], fov: 34 }, { p: [-0.3, 1.12, 0.14], l: [-1.24, 0.79, -0.86], fov: 33 });
  const at = NAC(deitado9([[0, [F.determinado, { ny: -0.5, np: 0.36, gy: -0.5, gx: -0.5 }]], [sai, [F.dor, { ny: -0.5, np: 0.3, o0: 0, o1: 0.35 }], 0.15], [sai + 1.2, [F.nervoso, { ny: -0.55, np: 0.36, gy: -0.6, gx: -0.5, o0: 1.1, o1: 1.1, mo: 0 }], 0.12], [sai + 1.7, [F.sorriso, { ny: -0.55, np: 0.3, ms: 0.5, mw: 0.3 }], 0.25]]));
  return n17(cam, <><Q17 t={t} cob={cobre(t, k)} /><Ele at={at} c={c} cam={cam} q={900} vida={0.5} semMola />{k > 0.02 ? <Pezao p={PE(0, k)} mex={mx} enc={enc} /> : null}</>, { foco: PE(0, 1), faixa: 0.7, boke: 1.2, alvo: [-1.2, 0.8, -0.9], r: 1.4 }); };
const win = (t: number, a: number, b: number, s = 0.08) => sm(a, a + s, t) * (1 - sm(b - s, b, t));

// ---------------- 17c · sai uma coisa de debaixo da sua cama ----------------
const p17c1 = (c: C6): Saida => { const { tt, t, x } = c, sai = x(PAL("17.8", "coisa")) - 0.25, u = kf(tt, [[0, 0], [0.35, 0], [sai, 0.35, "io"], [sai + 0.5, 0.36], [c.d, 1, "io"]]), T: V3 = [-0.92 + 0.012 * Math.sin(t * 9) * u, 0.15, mix(-1.35, -0.3, u)], s = 0.035 * sm(sai + 0.5, c.d, tt) + 0.006 * Math.sin(t * 30) * sm(sai, sai + 0.2, tt), cam: Cam = leva(cl(tt / c.d), { p: [-0.42, 0.2, 1.3], l: [-1.02, 0.42, -0.8], fov: 34 }, { p: [-0.36, 0.22, 1.16], l: [-1.0, 0.4, -0.8], fov: 34 });
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={s} /><Pezao p={PE(s)} mex={0.05 * Math.sin(t * 3)} />{u > 0.01 ? <Dedao de={[T[0] - 0.12, 0.17, -2.1]} ate={T} r={0.145} ol={0.55} unha={[0, 1, 0.1]} /> : null}</>, { foco: [-0.95, 0.4, -0.65], faixa: 0.9, boke: 1.2, alvo: [-1.0, 0.4, -0.7], r: 1.4 }); };
const SB = 0.44;
/** a unha passeia de pé, na altura do lustre; a cama fica em cima do dedo */
const p17c2 = (c: C6): Saida => { const { tt, t, x } = c, inc = x(PAL("17.9", "maior")) - 0.1, k = kf(tt, [[0, 0.02], [0.3, 0.1], [inc, 0.3, "io"], [inc + 0.32, 1, "back"]]), kk = cl(k), s = SB * Math.max(0, k) + 0.03 * ring(tt - inc - 0.3, 18, 5) * (tt > inc + 0.3 ? 1 : 0), T: V3 = [mix(-0.55, -0.28, kk) + 0.03 * Math.sin(t * 2.2), mix(0.5, 2.05, kk), mix(-0.2, 0.42, kk)], cam: Cam = leva(ease("io", cl((tt - inc + 0.3) / 1.0)), { p: [-1.15, 0.72, 2.45], l: [-0.95, 0.74, -0.8], fov: 42 }, { p: [-1.7, 1.12, 3.2], l: [-0.86, 1.22, -0.8], fov: 47 });
  const at = NAC(deitado9([[0, [F.espanto, { ny: -0.6, np: 0.3, gy: -0.4, gx: -0.6 }]], [inc + 0.05, [F.susto, { ny: -0.6, np: 0.3, o0: 1.3, o1: 1.3, gy: 0.3, gx: -0.7, tu: 1.2 }], 0.1], [inc + 0.7, [F.nervoso, { ny: -0.6, np: 0.32, mo: 0, gy: 0.3, gx: -0.7 }], 0.2]]), s);
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={s} camaLia={<LiaCama t={t} cam={cam.p} q={400} />} /><Ele at={at} c={c} cam={cam} q={900} vida={0.5} semMola /><Pezao p={PE(s)} enc={sm(inc, inc + 0.1, tt)} /><Vem k={kk} ate={T} curva={0.45} unha={[0.5, 0.2, 1]} /></>, { foco: [-0.7, 1.1, -0.2], faixa: 3, boke: 0.8, alvo: [-0.7, 0.9, -0.5], r: 2.4, tremor: tremor(tt, [[inc + 0.12, 0.025]]) }); };
const p17c3 = (c: C6): Saida => { const { tt, t, x } = c, dev = x(PAL("17.10", "bem")), u = kf(tt, [[0, 0], [x(PAL("17.10", "perto")), 0.55, "io"], [dev, 0.6], [c.d, 1, "io"]]), P = PE(SB), T: V3 = mix3([0.25, 1.15, -0.5], [P[0] + 0.24, P[1] + 0.17, P[2] + 0.2], u) as V3, enc = win(tt, 0.5, dev + 0.4) + 0.5 * sm(dev + 0.6, dev + 0.8, tt), tr = 0.006 * Math.sin(tt * 38) * win(tt, dev - 0.2, c.d, 0.2), cam: Cam = leva(cl(tt / c.d), { p: [0.42, 1.98, 1.25], l: [-1.0, 1.08, -0.78], fov: 36 }, { p: [0.24, 1.88, 1.05], l: [-1.02, 1.1, -0.78], fov: 34 });
  const at = NAC(deitado9([[0, [F.nervoso, { ny: -0.5, np: 0.36, gy: 0.1, gx: -0.4, sweat: 0.6, mo: 0 }]], [dev - 0.1, [F.dor, { ny: -0.5, np: 0.3, o0: 0, o1: 0, sh: 0.6 }], 0.12], [dev + 0.65, [F.nervoso, { ny: -0.5, np: 0.36, o0: 0, o1: 0.7, gy: -0.6, gx: -0.4, sweat: 1, mo: 0 }], 0.16]]), SB);
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={SB} /><Ele at={at} c={c} cam={cam} q={1100} vida={0.6} semMola /><Pezao p={[P[0] + tr, P[1], P[2]]} enc={enc} /><Dedao de={[1.35, 0.8, -0.75]} ate={T} r={0.29} ol={0.7} curva={0.35} unha={[0.2, 1, 0.5]} viz={[[-2, 0.9], [2, 1.2]]} /></>, { foco: mix3([-1.9, 1.35, -1.2], P, sm(dev, c.d, tt)) as V3, faixa: 1.0, boke: 1.2, alvo: [-1.1, 1.2, -0.8], r: 1.5 }); };

// ---------------- 17d · uma meia de bebê, no dedão ----------------
const PM: V3 = PE(SB);
const p17d1 = (c: C6): Saida => { const { tt, t, x } = c, ve = x(PAL("17.11", "veste")), fim = x(PAL("17.11", "meia")) + 0.25, desce = kf(tt, [[0, 1], [ve, 0.62, "io"], [fim - 0.35, 0.16, "io"], [fim, 0, "io"]]), larga = ease("io", cl((tt - fim - 0.12) / 0.5)), T = 0.0022 * Math.sin(t * 27) * (1 - larga), e = -PI / 2 + 0.3, cam: Cam = leva(cl(tt / c.d), { p: [PM[0] + 0.36, PM[1] + 0.2, PM[2] + 0.74], l: [PM[0], PM[1] + 0.12, PM[2]], fov: 26 }, { p: [PM[0] + 0.32, PM[1] + 0.19, PM[2] + 0.64], l: [PM[0] - 0.01, PM[1] + 0.12, PM[2]], fov: 25 });
  // ponta do dedão no mundo, com o giro do Pezao
  const topo = new THREE.Vector3(-0.17, 0.03, 0.56).multiplyScalar(0.2).applyEuler(new THREE.Euler(e, 0, 0.28)), dir = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(e, 0, 0.28)), B = topo.clone().add(new THREE.Vector3(...PM)).addScaledVector(dir, 0.13 * desce).add(new THREE.Vector3(T + 0.05 * desce, 0, 0.03 * desce)), M = B.clone().addScaledVector(dir, 0.03), ab = 0.03 + 0.2 * larga;
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={SB} /><Pezao p={PM} meia={tt >= fim} mex={0.16 * Math.sin((tt - fim) * 9) * win(tt, fim + 0.5, fim + 1.3)} enc={0.3 * win(tt, ve, fim, 0.2)} />
    {tt < fim ? <group position={[B.x, B.y, B.z]} rotation={[e, 0, 0.28]}><group rotation={[PI / 2, PI, 0]}><Meia s={0.1} /></group></group> : null}
    <Dedao de={[M.x + 1.1, M.y + 0.42, M.z + 0.42]} ate={[M.x + ab, M.y + 0.25 * larga, M.z + 0.02]} r={0.12} ol={0.3} unha={[0, 0.5, 1]} /><Dedao de={[M.x - 1.0, M.y + 0.5, M.z + 0.4]} ate={[M.x - ab, M.y + 0.25 * larga, M.z + 0.02]} r={0.12} ol={0.3} unha={[0, 0.5, 1]} /></>, { foco: [PM[0], PM[1] + 0.12, PM[2] + 0.02], faixa: 0.3, boke: 1.4, alvo: PM, r: 0.7 }); };
const p17d2 = (c: C6): Saida => { const { tt, t } = c, mx = 0.5 * Math.sin(tt * 11) * win(tt, 0.35, 1.5, 0.15), cam: Cam = leva(cl(tt / c.d), { p: [-0.2, 1.78, 0.28], l: [-1.42, 1.26, -0.92], fov: 33 }, { p: [-0.28, 1.74, 0.2], l: [-1.42, 1.26, -0.92], fov: 32 });
  const at = NAC(deitado9([[0, [F.espanto, { ny: -0.5, np: 0.42, gy: -0.7, gx: -0.4, o0: 1.1, o1: 1.1 }]], [0.5, [F.riso, { ny: -0.5, np: 0.36, o0: 0.7, o1: 0.7, blush: 0.5 }], 0.2], [1.3, [F.sorriso, { ny: -0.5, np: 0.3, ms: 0.8, blush: 0.5 }], 0.25]]), SB);
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={SB} /><Ele at={at} c={c} cam={cam} q={1200} vida={0.5} semMola /><Pezao p={PM} meia mex={mx} /><Dedao de={[1.3, 0.4, 0.7]} ate={[-0.38, 1.12 + 0.03 * Math.sin(tt * 11), -0.4]} r={0.34} ol={0.7} curva={0.5} unha={[0.1, 1, 0.3]} /></>, { foco: [-1.4, 1.3, -0.9], faixa: 1.2, boke: 1.1, alvo: [-1.3, 1.2, -0.9], r: 1.5 }); };

// ---------------- 17e · nhec · os mesmos três quadros da primeira vez ----------------
const p17e1 = (c: C6): Saida => { const { tt, t } = c, n = 0.3, v = ease("io", cl((tt - n) / 0.62)), cam: Cam = { p: [0.62, 1.3, -0.28], l: [1.92, 0.84, -1.42], fov: 32 };
  return n17(cam, <><Q17 t={para(t, c.t - tt + n, 9)} vento={0} camaLia={<LiaCama t={t} cam={cam.p} q={1536} vira={mix(0.05, 1, v)} pula={0.05 * Math.sin(v * PI)} dx={-0.02 * v} />} /></>, { foco: [1.95, 0.86, -1.32], faixa: 0.9, boke: 1.3, alvo: [1.7, 0.8, -1.2], r: 1.5, tremor: tremor(tt, [[n, 0.012]]) }); };
const CONG = NAC(deitado9([[0, [F.espanto, { ny: -0.55, np: 0.36, o0: 1.25, o1: 1.25, gx: 0, gy: 0, mo: 0, mw: 0.22, sh: 0.7, tu: 1.2 }]]]), SB);
const UNH: V3 = [-0.34, 1.86, 0.3];
/** a cama no alto, o dedo em pé, o menino duro: ninguém respira */
const Parados: React.FC<{ c: C6; cam: Cam; at?: At; q?: number; ql?: number; gota?: number; cai?: number; T?: V3 }> = ({ c, cam, at = CONG, q = 1000, ql = 512, gota = 0.03, cai = 0, T = UNH }) => (<><Q17 t={0} semChao vento={0} cob={cobre(0, 1)} sobe={SB} camaLia={<LiaCama t={c.t} cam={cam.p} q={ql} />} /><Ele at={at} c={c} cam={cam} q={q} vida={0} semMola /><Pezao p={PM} meia mex={0.35} /><Vem k={1} ate={T} curva={0.5} unha={[0.6, 0.7, 0.8]} />{gota > 0 ? <Gota p={[T[0] + 0.1, T[1] - 0.12 - gota * 0.5 - cai, T[2] + 0.2]} s={gota} /> : null}</>);
const p17e2 = (c: C6): Saida => { const { tt } = c, cam: Cam = { p: [0.3, 1.02, 3.3 - 0.05 * tt], l: [0.22, 1.0, -1.2], fov: 42 };
  return n17(cam, <><Parados c={c} cam={cam} gota={0.03 + 0.03 * (tt / c.d)} /><Petala p={[-1.72 + 0.08 * Math.sin(tt * 1.7), 2.25 - 0.22 * tt, -0.95]} r={[tt * 1.4, tt * 1.1, 0.5]} s={1.3} /></>, { foco: [-0.4, 1.0, -0.4], faixa: 5, boke: 0.5, alvo: [0, 0.9, -0.6], r: 2.8 }); };
const NARIZ = () => { const s = CONG(0); return naCabeca(EU, solve(EU, s.p, s.w), [0, -0.05, 0.53]) as V3; };
const p17e3 = (c: C6): Saida => { const { tt } = c, nz = NARIZ(), u = ease("out", cl(tt / 0.3)), cam: Cam = { p: [nz[0] + 0.62, nz[1] + 0.52, nz[2] + 0.78], l: [nz[0] + 0.02, nz[1] - 0.1, nz[2]], fov: 34 }, at: At = (T) => { const q = CONG(T); return { ...q, p: { ...q.p, ...(tt > 0.3 ? { cv: 1, gy: 0.2 } : { gy: 0.7 }) } }; };
  return n17(cam, <><Parados c={c} cam={cam} at={at} q={1536} gota={0} /><Petala p={mix3([nz[0] + 0.12, nz[1] + 0.3, nz[2] + 0.06], [nz[0], nz[1] + 0.012, nz[2] + 0.005], u) as V3} r={[mix(1.4, -PI / 2 + 0.3, u), 0, mix(1.2, 0.2, u)]} /></>, { foco: nz, faixa: 0.5, boke: 1.5, alvo: nz, r: 1.1 }); };
const p17e4 = (c: C6): Saida => { const { tt } = c, g = 0.06 + 0.03 * sm(0, 0.4, tt), cam: Cam = { p: [0.62, 1.86, 2.05], l: [UNH[0] + 0.02, UNH[1] - 0.22, UNH[2]], fov: 46 };
  return n17(cam, <><Parados c={c} cam={cam} q={400} gota={g} cai={0.03 * sm(0.1, 0.45, tt)} /></>, { foco: UNH, faixa: 0.9, boke: 1.4, alvo: UNH, r: 1.6 }); };
const p17e5 = (c: C6): Saida => { const { tt } = c, v = ease("out", cl((tt - 0.1) / 0.14)), cam: Cam = { p: [0.62, 1.42, 1.75], l: [-0.6, 1.16, -0.95], fov: 42 }, at: At = (T) => { const q = CONG(T); return { ...q, p: { ...q.p, gx: 0.3 - 1.2 * v, gy: 0.1, ny: -0.55 - 0.25 * v } }; };
  return n17(cam, <><Parados c={c} cam={cam} at={at} gota={0.09} cai={0.03} T={[UNH[0] + 0.12 * v, UNH[1] - 0.02 * v, UNH[2]]} /></>, { foco: [-0.8, 1.2, -0.5], faixa: 4, boke: 0.6, alvo: [-0.4, 1.1, -0.5], r: 2.4 }); };

// ---------------- 17f · desta vez, ela está dormindo mesmo ----------------
/** ponto da cabeça da Lia deitada (como `LiaCama` com vira = 1) no mundo */
const naLia = (q: V3): V3 => { const cH = (LID.foot + LID.leg) * LID.k, p = P0(F.dormindo, { fx: -PI / 2, np: 0.16, nr: 0.06 }), v = new THREE.Vector3(...(naCabeca(LID, solve(LID, p, { pos: [CLI.p[0] + 0.08, -cH, 0], ry: -PI / 2 }), q) as V3)).applyAxisAngle(new THREE.Vector3(1, 0, 0), -1.42); return [v.x, v.y + CLI.y + 0.2, v.z + CLI.p[2] - 0.02]; };
const p17f1 = (c: C6): Saida => { const { tt, t } = c, B = naLia([0.1, -0.2, 0.5]), N = naLia([0.03, -0.06, 0.54]), C0 = naLia([0, 0, 0.2]), u = ease("io", cl(tt / 2.1)), cp = kf3(u, [[0, [1.2, 1.35, -0.2]], [0.5, [1.55, 1.62, -1.15]], [1, [C0[0] - 0.34, C0[1] + 0.24, S6.z + 0.02]]]) as V3, resp = 0.5 + 0.5 * Math.sin(t * 2.1), cam: Cam = { p: cp, l: mix3([1.9, 0.8, -1.35], [C0[0] - 0.02, C0[1] - 0.02, C0[2] - 0.05], u) as V3, fov: mix(36, 40, u) };
  return n17(cam, <><Q17 t={t} frente sem={u > 0.45 ? ["fundo"] : []} abreCort={0.3} fora={u > 0.45 ? undefined : <Noitinha />} tem={u < 0.45} cob={cobre(t, 1)} sobe={SB} camaLia={<LiaCama t={t} cam={cam.p} q={1800} cara={P0(F.dormindo, { o0: 0, o1: 0, mo: 0.2 + 0.14 * resp, mw: 0.3, ms: 0.1, blush: 0.4 })} />} /><Gota p={[B[0], B[1] - 0.012 - 0.006 * resp, B[2]]} s={0.026 + 0.006 * resp} /><mesh position={[N[0], N[1] + 0.02, N[2] - 0.02 - 0.03 * resp]} scale={0.03 + 0.05 * resp} geometry={GEO.sphL} material={toonM("#bfeaff", "skin", undefined, { op: 0.55 })} /><Vem k={1} ate={UNH} curva={0.5} unha={[0.6, 0.7, 0.8]} /></>, { foco: mix3([1.9, 0.85, -1.3], C0, u) as V3, faixa: 0.5, boke: 1.4, alvo: [1.7, 0.8, -1.3], r: 1.3, dir: [-0.2, 0.9, -0.8] }); };
/** o dedo volta na ponta da unha, um passinho de cada vez; a cama desce sem barulho; ele já dormiu, com o pé de fora */
const p17f2 = (c: C6): Saida => { const { tt, t } = c, u = cl((tt - 0.1) / (c.d - 0.25)), ph = u * 4, k = 1 - ease("io", cl(u * 1.05)), s = SB * k ** 1.3, pul = 0.09 * Math.abs(Math.sin(ph * PI)) * (u < 0.97 ? 1 : 0), T: V3 = [mix(-0.85, -0.34, k), mix(0.14, 1.2, k) + pul * k, mix(-0.55, 0.45, k)], cam: Cam = leva(cl(tt / c.d), { p: [0.35, 0.72, 2.25], l: [-1.15, 0.82, -0.8], fov: 38 }, { p: [0.1, 0.78, 1.85], l: [-1.2, 0.7, -0.85], fov: 37 });
  const at = NAC(deitado9([[0, [F.dormindo, { ny: -0.5, np: 0.24, ms: 0.6 }]]]), s);
  return n17(cam, <><Q17 t={t} semChao cob={cobre(t, 1)} sobe={s} /><Ele at={at} c={c} cam={cam} q={900} vida={0.5} semMola /><Pezao p={PE(s)} meia mex={0.4 * Math.sin((tt - c.d + 0.6) * 12) * win(tt, c.d - 0.6, c.d - 0.08)} />{k > 0.03 ? <Vem k={k} ate={T} curva={0.3} unha={[0.3, 1, 0.4]} /> : null}</>, { foco: [-1.1, 0.8, -0.6], faixa: 2.4, boke: 0.9, alvo: [-1.0, 0.7, -0.6], r: 1.9 }); };
/** lá fora, atrás do telhado, uma orelha. A meia é a mesma cor de sempre; esta é nova */
const p17f3 = (c: C6): SaidaC => { const { tt, t } = c, d = ease("io", cl(tt / 0.7)), cam: Cam = leva(cl(tt / c.d), { p: [-163.4, 3.2, -52.4], l: [-171, 8.6, -74], fov: 48 }, { p: [-163, 3.6, -51.6], l: [-171, 9.2, -74], fov: 48 });
  return { cam, nos: <Bicho k={29.99} p={[-170, mix(-19.5, -17.6, d), -87]} ry={0.2} t={t} ol={0.55} incl={[0.05, 0, 0.04 * Math.sin(t * 1.1)]} cara={CARA.dorme} orelha={[0.95, 0.55]} bal={Math.sin(t * 1.4)} meia={0.03} />, luz: <pointLight position={[-168, 12, -70]} color="#b9c4ff" intensity={90} distance={40} decay={1.4} />, foco: 40, faixa: 200, exp: 1.6, acesa: 0.35 } as SaidaC; };
void Seg; void Brilhinhos; void NaJanela; void ({} as Def);

const L = (id: string, d = 0) => A(id) + d;
export const C17: Plano6[] = [
  pl("17a1", L("17.1", -0.1), p17a1), pl("17a2", PAL("17.1", "senta") - 0.2, p17a2), pl("17a3", L("17.2", -0.12), p17a3), pl("17a4", L("17.3", -0.12), p17a4), pl("17a5", L("17.4", -0.12), p17a5),
  pl("17b1", L("17.5", -0.2), p17b1), pl("17b2", L("17.6", -0.02), p17b2), pl("17b3", L("17.7", -0.18), p17b3),
  pl("17c1", L("17.8", -0.12), p17c1), pl("17c2", L("17.9", -0.14), p17c2), pl("17c3", L("17.10", -0.12), p17c3),
  pl("17d1", L("17.11", -0.14), p17d1), pl("17d2", L("17.12", -0.1), p17d2),
  pl("17e1", L("17.13", -0.14), p17e1), pl("17e2", L("17.14", -0.1), p17e2), pl("17e3", PAL("17.15", "um") - 0.06, p17e3), pl("17e4", PAL("17.15", "dois") - 0.06, p17e4), pl("17e5", PAL("17.15", "tres") - 0.06, p17e5),
  pl("17f1", L("17.16", -0.1), p17f1), pl("17f2", 853.9, p17f2), pc("17f3", 855.5, NOITE, p17f3),
];
