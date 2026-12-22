// CENA 7 · o gigante vai para a escola (218,68–257,11 s). Direção: ep1/v4/direcao-cenas-05-31.md. Parte A: 7.1 a 7.4.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { F, M, P, Pose, PoseP, World, anda, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, rnd, sm, win } from "./num";
import { GEO, Seg, TM, Traco, desenho, toonM } from "./malha";
import { Estalo, Poeira, Riscos, tremor } from "./efeitos";
import { Casa, Cx, NuvemFofa } from "./mundo";
import { Despertador, Halo, casa, emis } from "./coisas";
import { At, both, fala, mundo } from "./util-l2";
import { AVO as AVOD, Avo } from "./coisas-l2";
import { KHE, KL, LIAD } from "./cena22b";
import { CaminhaoLeite, Cone, KG, Lixeira, PanelaCap, Pirulito } from "./coisas-l4";
import { Bairro, Ceu7, Chao7, Fita7, Hora7, Luz7, PORTA7, PomboVoa, Rua7 } from "./lugar-rua";

/** o gigante de pé no meio da rua, de frente para +z */
export const G0: V3 = [0, 0, 8.4];
export const giga = (o: Partial<World> = {}): World => ({ pos: G0, ry: 0, k: KG, ...o });
/** a mesma pessoa em qualquer tamanho: `K` de 0,595 (1,38 m) a KG (30 m) */
const cresce = (u: number, a: number, b: number) => Math.exp(mix(Math.log(KHE), Math.log(KG), ease("in", cl((u - a) / (b - a))) * 0.55 + 0.45 * cl((u - a) / (b - a))));
const Avental: React.FC = () => null; void Avental;

// ---------------- 7.1 · lançamento de foguete ----------------
const p71a = (c: Ctx): Saida => {
  const { t, tt } = c, v = ease("io", tt / 0.95), X = PORTA7.x, zD = (u: number) => kf(u, [[0, 0.36], [0.34, 0.5, "sm"], [1.0, 0.5], [1.76, 1.72, "lin"]]);
  const cam: Cam = { p: [X + 1.1, mix(0.42, 1.12, v), 3.5 + 0.1 * tt], l: [X - 0.02, mix(0.38, 0.98, v), 0.55], fov: 39 }; /* a caixa de correio fica em x 3,25 z 4,0: a câmera passa na frente dela */
  const he: At = (u) => { const an = u > 1.0 || u < 0.34, a = anda(u > 1.0 ? (u - 1.0) * 10.5 : u * 9, 0.6), z = zD(u); return { p: { ...seq(u, [[0, [F.nervoso, { sweat: 0.4, mv: 0.3, sh: 0.6, p0: 0.7, p1: 0.7, y: 0.07, np: 0.1, ...both([-0.3, -0.34, 0.86], "aberta") }]], [0.36, [F.espanto, { mo: 0.05, mw: 0.28, np: -0.42, gy: 1, p0: 0.1, p1: 0.1, y: 0, sh: 0.2 }], 0.12], [0.64, [F.nervoso, { sweat: 0, mv: 0.3, ag: 0.44, sq: -0.08, np: -0.08, gy: 0.9, sh: 0.9 }], 0.16], [1.02, { ag: 0.34, np: 0.1, gy: 0.2 }, 0.14], [1.32, [F.determinado, { ag: 0, sq: 0, sh: 0.4, np: 0.06, gy: 0, p0: 0.7, p1: 0.7, y: 0.07 }], 0.2, "back"]]), ...(an ? { f0: a.f0, f1: a.f1, bob: a.bob } : {}) } as Pose, w: { pos: [X, 0.12 * (1 - sm(0.62, 0.78, z)), z], ry: 0.02, k: KHE } }; };
  const s = he(tt), j = solve(HEROI, s.p, s.w), a = mundo(j, 0), b = mundo(j, 1), rel: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.13, (a[2] + b[2]) / 2 + 0.03];
  return { cam, luz: <><Luz7 hora="madruga" alvo={[X, 0.8, 0.9]} r={2.4} /><pointLight position={[X, 1.3, 0.3]} color="#ffcf80" intensity={1.8} distance={3.4} decay={1.2} /></>, foco: [X, 0.9, 0.7], faixa: 1.4, boke: 1.5, vin: 0.42,
    nos: (<><Rua7 t={t} hora="madruga" porta={1} /><Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /><Despertador p={rel} s={0.13} t={t} ponteiro={casa(3)} brilho={0.5} noite cam={cam.p} /><Halo p={[X, 1.0, 0.03]} s={2.6} c="#ffcf80" op={0.35} cam={cam.p} /></>) };
};
/** a Lia de guarda de trânsito: TOC, um cone */
const p71b = (c: Ctx): Saida => {
  const { t, tt } = c, poe = 0.14, cam: Cam = { p: [1.75, 0.46, 11.5], l: [0.98, 0.52, 8.6], fov: 34 }, cp = mix3([0.98, 0.42, 8.72], [1.06, 0.006, 8.86], ease("in", tt / poe));
  const li: At = (u) => ({ p: seq(u, [[0, [F.determinado, { ag: 0.42, cp: 0.3, np: 0.3, gy: -0.6, gx: 0.4, ...both([-0.1, -0.5, 0.8], "aberta") }]], [poe + 0.04, [F.determinado, { ag: 0.04, cp: -0.05, np: 0, ny: 0.7, gx: 0.8, gy: 0.1, m0: M.quadril, h0: "punho", m1: [0.5, 0.42, 0.7], h1: "aberta" }], 0.14, "back"]]), w: { pos: [0.62, 0, 8.46], ry: 0.34, k: KL } });
  return { cam, luz: <Luz7 hora="nasce" alvo={[0.8, 0.5, 8.6]} r={1.5} />, foco: [0.85, 0.5, 8.7], faixa: 0.8, boke: 1.8, tremor: tremor(tt, [[poe, 0.02]]),
    nos: (<><Rua7 t={t} hora="nasce" /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={768} seed={4} cabeca={<PanelaCap />} /><Cone p={cp} s={0.92} r={[0, 0, 0.05 * kick(tt - poe, 30, 9)]} /><Poeira p={[1.06, 0.02, 8.95]} t={tt - poe} s={0.13} n={7} dur={0.3} /></>) };
};
const CONES: V3[] = [[1.95, 0, 6.6], [1.95, 0, 10.2], [-1.95, 0, 10.2], [-1.95, 0, 6.6]];
/** de cima: a pista de lançamento montada em quatro TOCs, e ele chegando com a bomba */
const p71b2 = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0, 7.4 - 0.4 * tt, 11.6], l: [0, 0, 8.3], fov: 42 }, he: At = (u) => { const a = anda(u * 11, 0.6); return { p: { ...seq(u, [[0, [F.determinado, { sh: 0.4, p0: 0.5, p1: 0.5, np: 0.1, ...both([-0.3, 0.02, 0.92], "aberta") }]]]), f0: a.f0, f1: a.f1 } as Pose, w: { pos: [0, 0, 5.4 + 3.0 * u], ry: 0, k: KHE } }; }, j = solve(HEROI, he(tt).p, he(tt).w), a = mundo(j, 0), b = mundo(j, 1);
  return { cam, luz: <Luz7 hora="nasce" alvo={[0, 0, 8.3]} r={4.2} />, foco: 8, faixa: 6, boke: 0.6, tremor: tremor(tt, [[0.05, 0.012], [0.13, 0.012], [0.21, 0.012], [0.29, 0.012]]),
    nos: (<><Rua7 t={t} hora="nasce" />{CONES.map((p, i) => { const u = tt - 0.05 - i * 0.08; return u < -0.14 ? null : <React.Fragment key={i}><Cone p={[p[0], u < 0 ? 1.6 * (-u / 0.14) ** 1.4 : 0.05 * Math.abs(kick(u, 24, 10)), p[2]]} s={1.25} /><Poeira p={p} t={u} s={0.2} n={7} dur={0.28} /></React.Fragment>; })}<Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={512} seed={1} /><Despertador p={[(a[0] + b[0]) / 2, a[1] - 0.12, a[2] + 0.02]} s={0.13} t={t} ponteiro={casa(3)} brilho={0.4} cam={cam.p} /></>) };
};
/** a avó de 1,30 m para um caminhão com um pirulito */
const p71b3 = (c: Ctx): Saida => {
  const { t, tt } = c, para = 0.3, x = kf(tt, [[0, 5.6], [para, 2.66, "out"], [9, 2.66]]), cam: Cam = { p: [0.2 + 0.1 * tt, 0.95, 14.6], l: [1.75, 1.12, 8.4], fov: 38 }, bal = kick(tt - para + 0.06, 17, 6);
  const av: At = (u) => ({ p: seq(u, [[0, [F.tedio, { ny: 0.5, gx: 0.7, np: -0.02, m1: [0.2, 0.05, 0.9], h1: "punho", m0: M.quadril, h0: "punho" }]], [para + 0.06, { nr: -0.08, b0: 0.2, b1: 0.5, o0: 0.5, o1: 0.5, np: -0.14, gy: 0.4 }, 0.14]]), w: { pos: [-0.35, 0, 8.5], ry: PI / 2 - 0.45 } }), s = av(tt);
  return { cam, luz: <Luz7 hora="nasce" alvo={[1.1, 0.9, 8.4]} r={2.8} />, foco: [0.4, 1.0, 8.5], faixa: 2, boke: 1.3, tremor: tremor(tt, [[para, 0.03]]),
    nos: (<><Rua7 t={t} hora="nasce" />{CONES.slice(2, 4).map((p, i) => <Cone key={i} p={p} s={0.95} />)}<CaminhaoLeite p={[x + 1.85, 0, 8.2]} ry={PI} t={t} anda={1 - sm(para - 0.1, para, tt)} tomba={0.07 * bal} farol={1} /><Poeira p={[x + 0.4, 0.05, 9.1]} t={tt - 0.16} s={0.34} n={9} dur={0.4} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={896} seed={4} />
      <NaMao at={av} t={tt} lado={1}><Pirulito s={1.15} /></NaMao></>) };
  void s;
};
/** prende um objeto em pé na mão de quem atua (sem girar com o punho) */
const NaMao: React.FC<{ at: At; t: number; lado: 0 | 1; ry?: number; children: React.ReactNode }> = ({ at, t, lado, ry = 0.5, children }) => { const s = at(t), j = solve(AVOD, s.p, s.w), m = mundo(j, lado); return <group position={m} rotation={[0, ry, 0]}>{children}</group>; };
/** duas panelas espiando por cima da lixeira */
export const Dupla: React.FC<{ t: number; tt: number; cam: V3; p: V3; abaixa?: number; pulo?: number; olha?: PoseP; ry?: number; sobe?: number }> = ({ t, tt, cam, p, abaixa = 0, pulo = 0, olha = {}, ry = 0, sobe = 0 }) => { const f = (dx: number, k: number): At => (u) => ({ p: seq(u, [[0, [F.nervoso, { sweat: 0, mv: 0.2, ag: 0.5, sh: 0.6, ...both([-0.1, 0.1, 0.55], "aberta") }, olha]]]), w: { pos: [p[0] + dx * Math.cos(ry), p[1] + sobe - 0.4 * abaixa + 0.16 * Math.max(0, pulo), p[2] - dx * Math.sin(ry) - 0.42], ry, k } }); void t;
  return (<><Lixeira p={p} ry={ry} /><Vivo d={LIAD} at={f(-0.34, KL)} t={tt} t0={0} cam={cam} q={512} seed={4} cabeca={<PanelaCap pulo={0.34 * Math.max(0, pulo)} />} /><Avo at={f(0.36, 0.53)} t={tt} t0={0} cam={cam} q={512} seed={6} cabeca={<group position={[0, 0.12, 0]} scale={1.12}><PanelaCap c="#ff8a75" ry={-0.7} pulo={0.4 * Math.max(0, pulo)} /></group>} /></>); };
const p71c = (c: Ctx): Saida => {
  const { t, tt } = c, poe = 0.26, ok = 0.56, cam: Cam = { p: [0.42 - 0.05 * tt, 0.78, 12.0], l: [0.66, 0.76, 5.6], fov: 35 }, H: V3 = [-0.42, 0, 8.7], alvo: V3 = [-0.02, 0.0, 9.0];
  const he: At = (u) => ({ p: seq(u, [[0, [F.nervoso, { sweat: 0.4, mv: 0.2, ag: 0.5, cp: 0.35, np: 0.35, gy: -0.8, gx: 0.4, ...both([-0.2, -0.62, 0.72], "aberta") }]], [poe + 0.04, [F.determinado, { ag: 0.05, cp: -0.08, np: 0, gx: 0, gy: 0.1, sh: 0.3, ...both(M.baixo, "punho") }], 0.18, "back"], [ok, [F.determinado, { m1: [0.42, 0.2, 0.72], h1: "joia", np: -0.05, mc: 0.7 }], 0.12, "back"], [ok + 0.3, { ny: 0.1, gy: -0.6, gx: 0.5, np: 0.16 }, 0.14]]), w: { pos: H, ry: 0.12, k: KHE } });
  const r = tt < poe ? mix3([0.0, 0.3, 9.02], alvo, ease("in", tt / poe)) : alvo, ab = sm(ok + 0.1, ok + 0.2, tt);
  return { cam, luz: <Luz7 hora="nasce" alvo={[0.4, 0.6, 7.2]} r={3.6} />, foco: [-0.2, 0.7, 8.9], faixa: 1.8, boke: 1.5, tremor: tremor(tt, [[poe, 0.012]]),
    nos: (<><Rua7 t={t} hora="nasce" />{CONES.filter((_, i) => i !== 1).map((p, i) => <Cone key={i} p={p} s={0.95} />)}<Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /><Despertador p={r} s={0.13} t={t} ponteiro={casa(3)} brilho={0.5} cam={cam.p} /><Dupla t={t} tt={tt} cam={cam.p} p={[1.75, 0.1, 5.85]} sobe={0.2} abaixa={ab} pulo={0.4 * Math.max(0, kick(tt - ok - 0.2, 20, 9))} olha={{ gx: -0.6, ny: -0.3 }} ry={-0.12} /></>) };
};
// ---------------- 7.2 · trinta metros ----------------
const p72a = (c: Ctx): Saida => {
  const { t, tt } = c, a = 0.1, b = 1.16, k = cresce(tt, a, b), cam: Cam = { p: [4.4, 1.25, 17.6], l: [1.3, 2.5 + 0.5 * sm(0.6, 1.2, tt), 6], fov: 44, far: 900 }, bate = 0.62;
  const he: At = (u) => { const kk = cresce(u, a, b); return { p: seq(u, [[0, [F.nervoso, { sweat: 0.4, mv: 0.4, ...both([0.3, -0.7, 0.3], "aberta") }]], [a, [F.susto, { sh: 0.5, ...both([0.6, -0.3, 0.3], "aberta"), f0: [0.05, 0, 0], f1: [0.05, 0, 0] }], 0.14]]), w: { pos: G0, ry: 0, k: kk } }; };
  const pul = Math.max(0, kick(tt - bate, 12, 3.4)) + 0.5 * Math.max(0, kick(tt - 0.95, 14, 5));
  return { cam, luz: <Luz7 hora="nasce" alvo={[1.6, 2.4, 8]} r={7} />, foco: [2.4, 1.2, 8], faixa: 12, boke: 0.8, tremor: tremor(tt, [[bate, 0.05], [0.95, 0.06]]), ao: 0.6,
    nos: (<><Rua7 t={t} hora="nasce" />{CONES.map((p, i) => { const e = Math.max(0, tt - (0.5 + 0.08 * i)), fora = k > 4 ? 1 : 0, vx = Math.sign(p[0]) * (5 + i), vy = 5.4; return <Cone key={i} p={fora || e > 0 ? [p[0] + vx * e, Math.max(0, vy * e - 9 * e * e), p[2] + (i % 2 ? 3 : -2) * e] : p} r={e > 0 ? [e * 9, 0, -Math.sign(p[0]) * e * 7] : [0, 0, 0]} s={0.95} />; })}
      <Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={512} seed={1} semMola /><Despertador p={[0.0, 0, 11.9]} s={0.13} t={t} ponteiro={casa(6)} brilho={0.7} cam={cam.p} /><Dupla t={t} tt={tt} cam={cam.p} p={[5.0, 0.1, 5.6]} pulo={pul} olha={P(F.espanto, { np: -0.5, gy: 0.9, gx: -0.4, ny: -0.35, ...both([0.3, 0.3, 0.6], "aberta") })} />
      <Poeira p={[-1.6, 0.05, 11]} t={tt - bate} s={0.9} n={11} dur={0.6} /><Poeira p={[2.9, 0.05, 11]} t={tt - bate - 0.05} s={0.9} n={11} dur={0.6} /><Poeira p={[0, 0.05, 12.4]} t={tt - 0.95} s={1.1} n={12} dur={0.5} /></>) };
};
const p72b = (c: Ctx): Saida => {
  const { t, tt } = c, sobe = 0.62, H = kf(tt, [[0, 17], [sobe, 31, "out"], [sobe + 0.24, 30, "sm"], [9, 30]]), k = H / 2.46, cam: Cam = { p: [0, 10, 82], l: [0, 20.4, 0], fov: 25, far: 900 };
  const he: At = (u) => ({ p: seq(u, [[0, [F.dor, { mo: 0, mv: 0.4, line: 0, sh: 0.9, np: 0.1, b0: -0.3, b1: -0.3, ...both([0.4, 0.5, 0.3], "aberta") }]], [sobe + 0.1, [F.desconfia, { o0: 0, o1: 0.9, b1: 0.7, np: -0.14, gy: 0.9, sh: 0.6, mc: -0.1, ...both([0.3, 0.2, 0.4], "aberta") }], 0.1], [sobe + 0.3, [F.espanto, { mo: 0.12, mw: 0.34, np: -0.24, gy: 0.9, sh: 0, ...both([0.2, -0.7, 0.2]) }], 0.12]]), w: { pos: G0, ry: 0, k: kf(u, [[0, 17], [sobe, 31, "out"], [sobe + 0.24, 30, "sm"], [9, 30]]) / 2.46 } }); void k;
  const fura = sm(sobe - 0.24, sobe + 0.06, tt);
  return { cam, luz: <Luz7 hora="nasce" alvo={[0, 16, 8]} r={24} dir={[-0.8, 0.42, 0.8]} />, foco: 74, faixa: 90, boke: 0, ao: 2, vin: 0.3, nevoa: ["#ffe2b8", 90, 420],
    nos: (<><Ceu7 hora="nasce" t={t} /><Chao7 /><Bairro t={t} filas={3} /><Halo p={[0, 24, -30]} s={70} c="#ffe08a" op={0.75} cam={cam.p} />{Array.from({ length: 16 }, (_, i) => { const an = (i / 16) * PI * 2 + t * 0.12; return <mesh key={i} position={[Math.cos(an) * 34, 24 + Math.sin(an) * 34, -32]} rotation={[0, 0, an - PI / 2]} material={emis("#fff1b8", 0.34)}><planeGeometry args={[3.4, 30, 1, 6]} /></mesh>; })}
      <Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} />{[-1, 1].map((s) => <NuvemFofa key={s} p={[2 + s * mix(2.6, 6.2, fura), 28.2 + 0.4 * s, 14]} s={1.9} n={s + 1} />)}<NuvemFofa p={[-20 + 1.5 * tt, 24, -6]} s={2.6} n={3} /><NuvemFofa p={[21 - tt, 18, 2]} s={2.2} n={4} />
      {[-21, -13.4, -5.6, 2.4, 10.2, 18].map((x, i) => <Casa key={i} p={[x, -0.4 - 0.5 * (i % 2), 46 - 1.5 * (i % 3)]} s={1.75} ry={PI + 0.12 * (rnd(i) - 0.5)} c={["#ffb3a1", "#bfe3ff", "#ffe98f", "#c9f0c4", "#ffc7dc", "#e4ccff"][i]} tel={["#c9553c", "#5b78d8", "#e8694a"][i % 3]} />)}</>) };
};
// ---------------- 7.3 · a fita acaba no tornozelo ----------------
/** onde a avó mede: do lado de fora do tênis esquerdo dele (x > 0) */
const FIM: V3 = [3.9, 1.5, 10.2], PONTA: V3 = [4.12, 0.02, 10.62], banq: V3 = [4.68, 0, 9.6], RYA = -0.62;
const Banco7: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><TM geo={GEO.cyl} c="#c9803f" p={[0, 0.27, 0]} s={[0.36, 0.05, 0.36]} /><TM geo={GEO.sph} c="#ff8a75" p={[0, 0.31, 0]} s={[0.33, 0.08, 0.33]} />{[0.5, 2.6, 4.7].map((a) => <Seg key={a} a={[0.16 * Math.cos(a), 0, 0.16 * Math.sin(a)]} b={[0.09 * Math.cos(a), 0.26, 0.09 * Math.sin(a)]} r={0.02} c="#a8642c" />)}</group>);
const gigPe: PoseP = P(F.esperanca, { np: 0.62, gy: -0.8, nk: 0.02, ...both(M.quadril, "punho") });
const p73a = (c: Ctx): Saida => {
  const { t, tt } = c, sobe = 0.3, puxa = 0.52, fim = 1.12, u = ease("io", (tt - puxa) / (fim - puxa)), top: V3 = [FIM[0], mix(0.42, 1.5, u) + 0.02 * kick(tt - fim, 40, 12), FIM[2]], cam: Cam = { p: [6.9, 1.42, 15.4 - 0.2 * tt], l: [3.2, 1.5, 9.9], fov: 37 };
  const av: At = (x) => { const e = ease("io", (x - puxa) / (fim - puxa)), h = 0.31 * sm(sobe - 0.12, sobe, x) + 0.2 * win(x, sobe - 0.16, sobe + 0.02, 0.08); return { p: seq(x, [[0, [F.determinado, { np: 0.1, ny: -0.2, ag: 0.2 }]], [sobe - 0.16, { ag: 0 }, 0.06], [sobe, { ag: 0.3, np: 0.3, gy: -0.7 }, 0.08], [puxa, [F.determinado, { ag: 0.04, np: -0.05, gy: 0.4 }], 0.2], [0.8, { p0: 0.7, p1: 0.7, y: 0.08, np: -0.35, gy: 0.9, sh: 0.5, o0: 0.9, o1: 0.9 }, 0.24], [fim + 0.04, [F.espanto, { mo: 0.06, mw: 0.24, np: -0.4, gy: 1 }], 0.08]]), w: { pos: [banq[0], h, banq[2]], ry: RYA, w0: [[FIM[0] + 0.05, mix(0.42, 1.5, e), FIM[2] - 0.02], sm(sobe, sobe + 0.14, x)], w1: [[FIM[0] + 0.14, mix(0.4, 1.34, e), FIM[2] + 0.02], sm(sobe, sobe + 0.14, x)] } }; };
  const li: At = (x) => ({ p: seq(x, [[0, [F.determinado, { np: 0.2, gy: -0.6, m0: M.cruz, m1: M.cruzB, h0: "punho", h1: "punho", f0: [0.16, 0, 0.05] }]], [puxa, { np: -0.2, ny: -0.3, gy: 0.7 }, 0.2], [fim, [F.espanto, { mo: 0.05, mw: 0.24, np: -0.5, ny: -0.3, gy: 1 }], 0.14]]), w: { pos: [4.42, 0, 10.74], ry: 0.3, k: KL } });
  return { cam, luz: <Luz7 hora="nasce" alvo={[2.4, 1.2, 10]} r={3.6} />, foco: [3.9, 1.1, 10], faixa: 2.2, boke: 1.4, ao: 0.3,
    nos: (<><Rua7 t={t} hora="nasce" /><Vivo d={HEROI} at={(x) => ({ p: seq(x, [[0, gigPe]]), w: giga() })} t={tt} t0={0} cam={cam.p} q={256} seed={1} semMola lod={0} ol={0.45} /><Banco7 p={banq} /><Fita7 a={PONTA} b={top} lado={[0.45, 0, 0.89]} larg={0.085} bal={0.05 * (1 - u)} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={768} seed={4} semFita /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={640} seed={6} /></>) };
};
const p73b = (c: Ctx): Saida => {
  const { t, tt } = c, vira = ease("io", (tt - 0.62) / 0.6), cam: Cam = { p: mix3([5.9, 1.5, 12.4], [5.2, 0.8, 15.6], vira), l: mix3([4.1, 1.5, 9.95], [0.5, 15.6, 9.0], vira), fov: mix(30, 66, vira), near: 0.05, far: 900 }, est = sm(1.1, 1.4, tt);
  const av: At = (x) => ({ p: seq(x, [[0, [F.espanto, { mo: 0.06, mw: 0.24, p0: 0.7, p1: 0.7, y: 0.08, np: -0.35, gy: 1, sh: 0.5 }]], [0.3, [F.desconfia, { p0: 0, p1: 0, y: 0, np: -0.1, gy: 0.2, sh: 0 }], 0.14], [0.66, [F.espanto, { mo: 0.2, mw: 0.3, np: -0.7, cp: -0.2, gy: 1 }], 0.2]]), w: { pos: [banq[0], 0.31, banq[2]], ry: RYA, w0: [[FIM[0] + 0.05, 1.5 + 0.02 * kick(x, 34, 6), FIM[2] - 0.02], 1 - sm(0.3, 0.42, x)], w1: [[FIM[0] + 0.14, 1.34, FIM[2] + 0.02], 1 - sm(0.3, 0.42, x)] } });
  const g: At = (x) => ({ p: seq(x, [[0, gigPe], [1.06, [F.determinado, { np: 0.3, gy: -0.3, mc: 0.2, puff: 0.6, nk: 0.26, sh: -0.4, sq: 0.05, p0: 0.25, p1: 0.25, y: 0.03 }], 0.2, "back"], [1.4, [F.esperanca, { np: 0.6, gy: -0.9, nk: 0.24, puff: 0.3 }], 0.16]]), w: giga() }); void est;
  return { cam, luz: <Luz7 hora="nasce" alvo={mix3([2.4, 1.2, 10], [0, 12, 8.4], vira)} r={mix(2.4, 19, vira)} />, foco: vira < 0.5 ? [4.1, 1.5, 10] : 22, faixa: vira < 0.5 ? 0.8 : 60, boke: mix(1.8, 0, vira), ao: mix(0.12, 1.5, vira), tremor: tremor(tt, [[0.02, 0.03]]),
    nos: (<><Rua7 t={t} hora="nasce" /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={768} seed={1} semMola lod={0} /><Banco7 p={banq} /><Fita7 a={PONTA} b={[FIM[0], 1.5 + 0.025 * kick(tt, 38, 7), FIM[2]]} lado={[0.45, 0, 0.89]} larg={0.085} bal={0.1 * sm(0.34, 0.5, tt)} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={768} seed={4} semFita />{tt < 0.3 ? <group position={[FIM[0] + 0.16, 1.66, FIM[2] + 0.1]} rotation={[0, 0.9, 0]}>{[-0.7, 0, 0.7].map((a) => <Seg key={a} a={[Math.sin(a) * 0.08, Math.cos(a) * 0.08, 0]} b={[Math.sin(a) * 0.17, Math.cos(a) * 0.17, 0]} r={0.011} c="#ffffff" ol={0.7} />)}</group> : null}
      <NuvemFofa p={[-30, 34, -30]} s={3.4} n={2} /></>) };
};
// ---------------- 7.4 · «Faltam 28 metros e 50.» ----------------
const contaT = () => desenho("conta-7", 0.8, 1, 900, (g) => { const x = g as CanvasRenderingContext2D; x.fillStyle = "#fffdf4"; x.fillRect(-0.4, -0.5, 0.8, 1); x.textAlign = "center"; x.textBaseline = "middle"; const n = (s: string, y: number, k: number, c: string) => { x.save(); x.translate(0, y); x.scale(k / 100, k / 100); x.font = "800 100px Baloo"; x.fillStyle = c; x.fillText(s, 0, 0); x.restore(); }; n("30,00", -0.3, 0.2, "#4a6fc4"); n("−1,50", -0.1, 0.2, "#4a6fc4"); x.fillStyle = "#2b2550"; x.fillRect(-0.3, 0.015, 0.6, 0.022); n("28,50", 0.22, 0.31, "#e8352a"); });
const Caderno: React.FC<{ p: V3; ry: number }> = ({ p, ry }) => (<group position={p} rotation={[-0.75, ry, 0, "YXZ"]}><Cx s={[0.235, 0.29, 0.018]} c="#4f7df0" rd={0.008} /><Cx s={[0.222, 0.277, 0.012]} p={[0, 0, 0.012]} c="#fffdf4" rd={0.004} ol={0.5} /><mesh position={[0, 0, 0.0195]} material={toonM("#ffffff", "soft", contaT())}><planeGeometry args={[0.215, 0.27]} /></mesh></group>);
const p74 = (c: Ctx): Saida => {
  const { t, tt } = c, s0 = 0.66, cam: Cam = { p: kf3(tt, [[0, [6.1, 1.5, 12.9]], [s0, [6.1, 1.5, 13.0]], [1.14, [5.6, 6.4, 20], "in"], [1.62, [4.6, 14.6, 27], "lin"], [2.12, [2.4, 23.6, 35.5], "out"], [9, [2.3, 23.7, 35]]]), l: kf3(tt, [[0, [4.5, 1.08, 9.7]], [s0, [4.5, 1.1, 9.7]], [1.14, [1.4, 6.0, 9], "in"], [1.62, [0.5, 13.8, 9], "lin"], [2.12, [0, 21.3, 9.4], "out"]]), fov: kf(tt, [[0, 32], [s0, 32], [1.2, 40, "io"], [2.1, 33, "io"]]), near: 0.05, far: 900 };
  const av: At = (x) => ({ p: seq(x, [[0, [F.tedio, { np: 0.26, ny: 0.1, gy: -0.8, gx: 0.1, m0: [-0.25, -0.3, 0.62], h0: "aberta", m1: [-0.42, -0.2, 0.66], h1: "pinca" }]], [0.36, { m1: [-0.36, -0.24, 0.68], b0: 0.3, b1: 0.6 }, 0.08], [0.5, [F.espanto, { mo: 0.2, np: -0.5, cp: -0.16, gy: 1 }], 0.3]]), w: { pos: [banq[0], 0.31, banq[2]], ry: 0.46 } }), sa = av(tt), ja = solve(AVOD, sa.p, sa.w), cd = mundo(ja, 0);
  const g: At = (x) => ({ p: seq(x, [[0, [F.determinado, { np: 0.12, gy: 0.1, puff: 0.7, sh: -0.5, nk: 0.16, cp: -0.16, ...both([0.12, -0.9, 0.06], "punho") }]], [2.02, [F.esperanca, { np: 0.36, gy: -0.6, puff: 0, sh: 0, nk: 0, cp: 0, b0: 0.9, b1: 0.9, mc: 0.6, ...both([0.5, -0.5, 0.45], "aberta") }], 0.16, "back"], [2.26, { nr: 0.14, b0: 1.05, b1: 0.6 }, 0.12]]), w: giga() });
  const q = (tt - 0.96) / 1.1;
  return { cam, luz: <Luz7 hora="manha" alvo={[1, cam.l[1] * 0.9, 9]} r={kf(tt, [[0, 2.6], [s0, 2.8], [1.4, 13, "io"], [2.1, 18]])} />, foco: tt < s0 + 0.2 ? [4.66, 1.2, 9.7] : 24, faixa: tt < s0 + 0.2 ? 1.6 : 50, boke: tt < s0 + 0.2 ? 1.5 : 0, ao: kf(tt, [[0, 0.16], [1.2, 1.4]]),
    nos: (<><Rua7 t={t} hora="manha" filas={2} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1280} seed={1} lod={0} />{tt < 1.3 ? <><Banco7 p={banq} /><Fita7 a={[4.2, 0.02, 10.3]} b={[banq[0] - 0.2, 0.86, banq[2] + 0.2]} lado={[1, 0, 0]} larg={0.07} bal={0.12} /><Avo {...fala(av, c, [228.58, 230.95])} cam={cam.p} q={1024} seed={4} semFita /><Caderno p={add3(cd, [0.02, 0.1, 0.03])} ry={0.46} /><Lapis7 p={mundo(ja, 1)} /></> : null}
      {q > 0 && q < 1 ? <PomboVoa p={[mix(10, -7, q), 9.4 + 0.5 * Math.sin(q * 5), 16.5]} t={t} s={2.1} ry={PI} /> : null}<NuvemFofa p={[-9, 20, -4]} s={2.0} n={2} /><NuvemFofa p={[13, 26, -8]} s={2.4} n={3} /></>) };
};
const Lapis7: React.FC<{ p: V3 }> = ({ p }) => (<group position={p} rotation={[0.5, 0, 0.6]}><Seg a={[0, -0.09, 0]} b={[0, 0.08, 0]} r={0.011} c="#ffb52e" /><TM geo={GEO.cone} c="#ffe2b0" p={[0, -0.105, 0]} r={[PI, 0, 0]} s={[0.022, 0.03, 0.022]} ol={0.6} /></group>);

export const CENA7A: Plano[] = [
  { id: "7.1a", t0: 218.68, f: p71a }, { id: "7.1b", t0: 220.44, f: p71b }, { id: "7.1b2", t0: 220.86, f: p71b2 }, { id: "7.1b3", t0: 221.24, f: p71b3 }, { id: "7.1c", t0: 221.9, f: p71c }, { id: "7.2a", t0: 222.99, f: p72a }, { id: "7.2b", t0: 224.31, f: p72b },
  { id: "7.3a", t0: 225.42, f: p73a }, { id: "7.3b", t0: 226.9, f: p73b }, { id: "7.4", t0: 228.58, f: p74 },
];
void THREE; void toonM; void Estalo; void Riscos; void Traco; void ({} as Hora7);
