// Cena 8 «Doze anos» (257,11–291,96), primeira metade: 8.1 a 8.4. A segunda metade está em cena08b.tsx.
// Os instantes de cada ação têm nome no topo do plano; o som (scripts/som-cenas/c08.py) usa os mesmos números.
import React from "react";
import * as THREE from "three";
import { ell } from "../paint";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { PI, V3, add3, cl, ease, kf, mix, mix3, nrm3, ring, sm, win } from "./num";
import { B, Def, F, M, Pose, World, corre, seq, solve } from "./cena-util";
import { GEO, INK, TM, toonM } from "./malha";
import { Estalo, Poeira, tremor } from "./efeitos";
import { Facho } from "./cabine";
import { GIL, HEROI, TURMA } from "./elenco";
import { Face, drawFace } from "./rosto";
import { Arbusto, Cx, Mochila, chaoM } from "./mundo";
import { MAO, MangaSolta, MaoGigante, mixMao, pulsoEm, qMao } from "./mao-gigante";
import { GIL8, OlhoGigante, Pombo, RelogioGil, espalha, naMao, noMundo, noPeito, tique, useTela } from "./coisas-l1";
import { Fachada, PEDRA, PEDRA_Y, Praca, REL, pontaMin } from "./lugar-escola";
import { MostradorDentro, Roda } from "./lugar-relogio";
import { AT, Gil, P0, S, V, W, both, dia } from "./l1-util";

// ---------------- comum às duas metades ----------------
export const K30 = 12.2, PX = PEDRA[0], PZ = PEDRA[2], RY = 1.15, PRY = RY - PI / 2;
export const amplo: Partial<Saida> = { faixa: 200, boke: 0, ao: 0.8 };
export const solG = (alvo: V3 = [0, 6, 4], o: any = {}) => dia(alvo, 26, { far: 140, ...o });
export const Rua = ({ c, praca, ...o }: { c: Ctx; praca?: any } & React.ComponentProps<typeof Fachada>) => (<><Praca t={c.t} pedraRy={PRY} {...praca} /><Fachada {...o} /></>);
export const G30 = (p: Omit<React.ComponentProps<typeof V>, "d">) => <V {...(p as any)} d={HEROI} q={2048} />;
/** tornozelo do pé `i` na pegada da pedra (Gil em RY); `atras` = metros antes dela */
export const pegada = (i: 0 | 1, atras = 0, y = PEDRA_Y + 0.06): V3 => { const k = i ? 1 : -1; return [PX + k * 0.107 * Math.cos(RY) - atras * Math.sin(RY), y, PZ - k * 0.107 * Math.sin(RY) - atras * Math.cos(RY)]; };
/** mochila nas costas de quem faz `a` */
export const nasCostas = (d: Def, a: { p: Pose; w: World }, c: string) => { const b = noPeito(solve(d, a.p, a.w), [0, -0.78, -0.34]); return <group position={b.p} quaternion={b.q} scale={0.85}><Mochila p={[0, 0, 0]} ry={PI} c={c} /></group>; };
/** rosto refletido no espelho da tampa */
export const Reflexo: React.FC<{ d?: Def; f: Face; t: number }> = ({ d = GIL, f, t }) => { const tex = useTela(512, 512, (g) => { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#a9d4f2"; g.fillRect(0, 0, 512, 512); g.setTransform(400, 0, 0, 400, 256, 268); g.fillStyle = "#c6ccdf"; for (const k of [-1, 1]) { g.beginPath(); ell(g, k * 0.47, -0.2, 0.17, 0.21); g.fill(); } g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 0.022; g.beginPath(); ell(g, 0, 0, 0.5, 0.5); g.fill(); g.stroke(); drawFace(g, d.face, f, t); g.lineWidth = 0.026; g.strokeStyle = "#5a4a3a"; for (const k of [-1, 1]) { g.beginPath(); ell(g, k * 0.15, 0.04, 0.13, 0.14); g.stroke(); } }); return <mesh material={toonM("#ffffff", "skin", tex)}><circleGeometry args={[0.9, 64]} /></mesh>; };
/** enquadramento «tampa»: relógio de bolso na palma, dos olhos de quem segura (volta em 10.6, 23.6, 24.8, 27.14). `voa` 0..1 = do bolso à palma */
export const tampa = (P: V3, t: number, o: { aberta: number; voa?: number; espelho?: React.ReactNode; desce?: number; h?: number; m?: number }): { cam: Cam; nos: React.ReactNode } => { const { aberta, voa = 1, desce = 0, h = 7, m = 0 } = o, e = sm(0, 1, voa), A = add3(mix3(add3(P, [0.17, -0.17, 0.1]), P, e), [0, 0.11 * Math.sin(PI * cl(voa)) - desce, 0]), dir = nrm3([0.3, 0.2, -0.9]);
  return { cam: { p: add3(P, [0, 0.17, 0.38]), l: add3(P, [0, 0.045, 0]), fov: 34 }, nos: (<><MaoGigante pose={MAO.tigela} q={qMao(dir, [0, -1, 0])} p={add3(add3(P, dir, -0.062), [0, -0.055 - desce, -0.02])} s={0.12} lado={-1} tipo="paleto" manga="#3f8f57" punho="#f7f5ff" /><RelogioGil t={t} p={A} r={[-1.0 + 5 * (1 - e), 0, 0]} s={0.05} h={h} m={m} tampa={aberta} espelho={o.espelho} corrente={[4.9, 0.1, 0.9]} cai={0.55} elos={16} /></>) }; };

// ---------------- 8.1 ----------------
const GUI = TURMA[7], MOC = "#ff8a1f";
const Pente = () => (<group position={[0, 0.24, -0.06]} rotation={[0, 0, 0.2]}><Cx s={[0.34, 0.07, 0.03]} c="#ff5f9a" rd={0.012} />{espalha(8, (i) => <Cx key={i} s={[0.02, 0.1, 0.02]} p={[-0.14 + i * 0.04, -0.075, 0]} c="#ff5f9a" rd={0.005} />)}</group>);
/** duas mãos no cadarço do pé 1, com peso */
const amarra = (d: Def, a: { p: Pose; w: World }, peso: number, vai: number) => { if (peso <= 0.01) return a; const j = solve(d, a.p, a.w), q = noMundo(j, j.ank[1]); return { p: a.p, w: { ...a.w, w0: [add3(q, [-0.06 - 0.05 * vai, 0.07 + 0.03 * vai, 0.08]), peso], w1: [add3(q, [0.06 + 0.05 * vai, 0.07 + 0.03 * vai, 0.08]), peso] } as World }; };

/** o relógio marca 6h56: dá tempo de tudo */
const p81a = (c: Ctx): Saida => { const { tt } = c, freia = 0.46, olha = 0.54, ufa = 0.76, no = 0.98, pente = 1.42;
  const x = (u: number) => kf(u, [[0, -4.7], [freia, -1.95, "lin"], [freia + 0.24, -1.6, "out"]]);
  const at = (u: number) => amarra(GUI, { w: W(x(u), 14, kf(u, [[0, 1.4], [freia, 1.2], [0.74, 0.75, "io"], [no + 0.1, 0.5, "io"], [pente + 0.1, 0.7, "io"]])), p: seq(u, [
    [0, [corre(x(u) * 7, 1, { lean: 0.3 }), F.nervoso, { ny: 0.15 }]],
    [freia - 0.03, [F.forca, { pit: -0.34, ag: 0.32, bob: 0, f0: [0.05, 0.02, 0.52], f1: [0.05, 0, -0.06], p0: -0.5, m0: [0.8, 0.25, -0.1], m1: [0.75, 0.45, -0.2], h0: "aberta", h1: "aberta" }], 0.1, "out"],
    [olha, [F.espanto, { pit: -0.12, ag: 0.12, f0: [0.04, 0, 0.14], p0: 0, np: -0.45, ny: 0.4, gx: 0.5, gy: 0.8, ...both(M.baixo, "solta") }], 0.13],
    [ufa, [F.alegre, { pit: 0.06, np: 0.1, ny: 0.05, nr: -0.16, sh: -0.25, m1: M.cabeca, h1: "aberta", f0: [0.03, 0, 0], mo: 0.4, puff: 0.5 }], 0.16],
    [no, [F.determinado, { ag: 0.62, pit: 0.5, np: 0.28, nr: 0, ny: 0, sh: 0, f1: [0.05, 0, 0.32], m1: M.segura, m0: M.segura, h0: "pinca", h1: "pinca" }], 0.14],
    [pente - 0.06, [F.prosa, { ag: 0.05, pit: -0.06, np: -0.12, nr: 0.14, f1: [0.03, 0, 0.05], m0: M.quadril, h0: "punho", m1: M.cabeca, h1: "pinca" }], 0.17],
    [1.66, [{ m1: [-0.02, 0.95, 0.1], nr: 0.02 }], 0.12, "io"],
  ]) }, win(u, no + 0.06, pente - 0.08, 0.07), Math.abs(Math.sin((u - no) * 16)));
  const v = tt - freia, a = at(tt);
  const cam: Cam = { p: [0.6, 0.75, 17.6], l: [-4.3, 3.2, 0.6], fov: 42 };
  const pb = (i: number): React.ReactNode => { const s = Math.max(0, v - 0.03 * i), sobe = ease("in", cl(s / 0.8)); return <Pombo key={i} t={tt + i * 0.4} seed={i + 2} s={0.95} p={[0.35 + i * 0.55 + 2.6 * sobe, (v > 0 ? 0.12 * sm(0, 0.12, s) : 0) + 3.4 * sobe, 13 - i * 0.7 - 1.5 * sobe]} ry={i ? -1.9 : -1.2 + 2.4 * sm(0, 0.15, s)} rx={-0.25 * sobe} voa={v > 0.02 ? 1 : 0} bico={v < 0 ? 0.5 * Math.abs(Math.sin(tt * 9 + i * 2)) : 0} cab={[0, v < 0 ? 0.7 * Math.abs(Math.sin(tt * 9 + i * 2)) : 0, 0]} />; };
  return S(cam, <><Rua c={c} portao={0} h={6} m={56} />
    <V c={c} d={GUI} at={at} cam={cam.p} q={1024} seed={3} mao1={tt > pente ? <Pente /> : null} />{nasCostas(GUI, a, MOC)}
    <Poeira p={[-1.55, 0.06, 14.1]} t={tt - freia + 0.02} s={0.24} dir={[0.8, 0.1, 0]} />{pb(0)}{pb(1)}</>, { faixa: 6, boke: 1, ao: 0.5, luz: dia([-1.6, 1.5, 12], 7, { far: 90 }), tremor: tremor(tt, [[freia, 0.02]]) }); };

/** «bonc»: a fila de narizes no portão, a mais velha enferrujada; lá dentro o Gil mostra o relógio de bolso */
const p81b = (c: Ctx): Saida => { const { tt } = c, bonc = 0.13, sai = 0.24, mostra = 0.5, nega = 0.72, fecha = 1.24, e = ease("io", cl((tt - sai) / 0.62));
  const cam: Cam = { p: mix3([-1.3, 1.1, 1.15], [-0.2, 1.3, 4.1], e), l: mix3([0.85, 1.0, 0.42], [-0.1, 1.17, 0], e), fov: 36 };
  const at = (u: number) => ({ w: W(kf(u, [[0, 1.0], [bonc + 0.04, 1.0], [0.48, 1.12, "out"]]), kf(u, [[0, 1.3], [bonc, 0.62, "in"], [bonc + 0.05, 0.62], [0.42, 0.9, "out"]]), kf(u, [[0, PI], [bonc + 0.06, PI], [0.44, PI * 2 - 1.0, "io"]])), p: seq(u, [
    [0, [corre(u * 15 + 1, 0.8, { lean: 0.2 }), F.prosa, { pit: 0.25, np: -0.1 }]],
    [bonc - 0.02, [F.dor, { pit: 0.25, sq: -0.2, bob: 0, f0: [0.04, 0, 0], f1: [0.04, 0, -0.2], np: -0.05, ...both([0.75, 0.15, 0.3], "aberta") }], 0.05, "out"],
    [bonc + 0.08, [F.vesgo, { pit: -0.16, sq: 0.05, np: -0.12, ag: 0.12, f1: [0.04, 0, 0], m0: [-0.3, 0.3, 0.7], m1: [-0.3, 0.3, 0.7], h0: "solta", h1: "solta" }], 0.16, "back"],
    [0.52, [F.dor, { np: 0.12, nr: 0.1, ag: 0.2 }], 0.14],
    [0.8, [F.nervoso, { np: -0.08, nr: 0, ny: -0.3, ag: 0.05, gx: -0.8, gy: 0.35, m0: [-0.3, 0.05, 0.7] }], 0.16],
    [fecha, [F.murcha, { np: 0.2, sh: -0.3 }], 0.14],
  ]) });
  const gil = (u: number) => ({ w: { ...W(0.18, -0.75, 0.28, undefined, 0.36), w1: [[0.6, 1.72, -0.5], sm(mostra - 0.1, mostra + 0.06, u)] } as World, p: seq(u, [
    [0, [F.neutro, { ...both(M.baixo, "solta"), gx: 0.3 }]],
    [mostra - 0.12, [F.desconfia, { m0: M.quadril, h0: "punho", h1: "aberta", np: 0.12, gx: 0.7, gy: -0.5, cp: 0.08 }], 0.16],
    [nega, [F.tedio, { gx: 0.8, gy: -0.6, np: 0.14 }], 0.1],
    [fecha, [F.triste, { np: 0.2, gx: 0.2, sh: -0.2 }], 0.14],
  ], { ny: 0.34 * Math.sin((u - nega) * PI * 2 / 0.23) * win(u, nega, 1.16, 0.05) }) });
  // a base do seq não soma: a cabeça que nega entra por fora
  const gil2 = (u: number) => { const a = gil(u); return { ...a, p: { ...a.p, ny: a.p.ny + 0.12 + 0.36 * Math.sin((u - nega) * PI * 2 / 0.23) * win(u, nega, 1.14, 0.05) } }; };
  const tp = kf(tt, [[fecha, 1], [fecha + 0.08, 0, "in"]]);
  return S(cam, <><Rua c={c} h={7} m={0} portao={kf(tt, [[0, 0.25], [0.1, 1.05, "in"], [0.17, 1]])} nova={sm(bonc, bonc + 0.05, tt)} treme={0.022 * ring(tt - bonc, 44, 11)} />
    <Cx s={[0.9, 0.12, 0.6]} p={[0.2, 0.3, -0.8]} c="#a9713f" />
    <Gil c={c} at={gil2} cam={cam.p} q={1024} seed={5} cab={{ tufos: [0.1, 0.1] }} /><RelogioGil t={tt} p={[0.62, 1.83, -0.4]} r={[0, 0, 0.12 * Math.sin(tt * 9) * win(tt, mostra, nega)]} s={0.1 * sm(mostra - 0.12, mostra, tt)} h={7} m={1} tampa={tp} corrente={[-3.4, -7, -1]} />
    <V c={c} d={GUI} at={at} cam={cam.p} q={1024} seed={3} cabeca={<TM geo={GEO.sphM} c="#ff4f45" mk="skin" p={[0, -0.03, 0.5]} s={0.2 * sm(bonc + 0.05, bonc + 0.24, tt) * (1 + 0.12 * ring(tt - bonc - 0.2, 26, 5))} />} />{nasCostas(GUI, at(tt), MOC)}
    <Estalo p={[1.0, 1.05, 0.26]} t={tt - bonc} s={0.5} cam={cam.p} dur={0.14} /></>, { faixa: 5, boke: 1.1, ao: 0.35, luz: dia([0.3, 1, 0], 4, { far: 90 }), tremor: tremor(tt, [[bonc, 0.06]]) }); };

// ---------------- 8.2 ----------------
/** os sapatos encaixam nas pegadas gastas da pedra: clec, clec, rebolada, três batidas de pé */
const p82a = (c: Ctx): Saida => { const { tt } = c, c1 = 0.34, c0 = 0.64, reb = 0.84, bate = [1.1, 1.24, 1.38];
  const passo = (i: 0 | 1, de: number, a: number, b: number, u: number): V3 => { const e = ease("io", cl((u - a) / (b - a))); return add3(mix3(pegada(i, de), pegada(i), e), [0, 0.17 * Math.sin(PI * e) + 0.012 * win(u, b - 0.02, b + 0.02, 0.02), 0]); };
  const at = (u: number) => { const b = kf(u, [[0, 0.62], [c1, 0.26, "io"], [c0, 0, "io"]]), rb = win(u, reb, reb + 0.2, 0.04) * Math.sin((u - reb) * 46), tp = Math.max(...bate.map((x) => win(u, x - 0.09, x - 0.02, 0.05)));
    return { w: { ...W(PX - b * Math.sin(RY), PZ - b * Math.cos(RY), RY + 0.12 * rb, undefined, kf(u, [[c1 - 0.05, 0], [c0, PEDRA_Y, "io"]])), wf0: [passo(0, 0.34, 0.32, c0, u), 1], wf1: [passo(1, 0.6, 0, c1, u), 1] } as World, p: seq(u, [[0, [F.prosa, { ...both(M.baixo, "solta"), ag: 0.12, p1: -0.25 }]], [c1 - 0.04, [{ p1: 0, p0: 0.3, ag: 0.16 }], 0.08], [c0 - 0.12, [{ p0: -0.25 }], 0.08], [c0, [{ p0: 0, ag: 0.05 }], 0.09]], {}) , tp, rb }; };
  const at2: AT = (u) => { const a = at(u); return { w: a.w, p: { ...a.p, t0: a.p.t0 + 0.32 * a.rb, t1: a.p.t1 - 0.32 * a.rb, p1: a.p.p1 - 0.42 * a.tp, bob: a.p.bob + 0.012 * Math.abs(a.rb) } }; };
  const e = ease("io", cl((tt - 0.52) / 0.42)), cam: Cam = { p: mix3([PX + 1.02 - 0.06 * tt, 0.32, PZ + 1.42 - 0.08 * tt], [PX + 1.86 - 0.06 * tt, 0.92, PZ + 2.72], e), l: mix3([PX - 0.02, 0.17, PZ], [PX, 1.07, PZ], e), fov: 34 };
  return S(cam, <><Rua c={c} h={7} m={0} /><Gil c={c} at={at2} cam={cam.p} seed={5} />
    {espalha(9, (i) => <TM key={i} geo={GEO.mecha} c={i % 2 ? "#4fae4a" : "#6cc65a"} mk="soft" p={[PX + 0.62 + 0.09 * (i % 3) - (i > 5 ? 1.35 : 0), 0.05, PZ + 0.5 - 0.17 * i]} r={[0.1, i, 0.25 * (i % 2 ? 1 : -1)]} s={[0.035, 0.16 + 0.03 * (i % 3), 0.035]} />)}
    <Poeira p={pegada(1, 0, 0.1)} t={tt - c1} s={0.075} n={7} /><Poeira p={pegada(0, 0, 0.1)} t={tt - c0} s={0.075} n={7} /><Poeira p={add3(pegada(1, -0.12), [0, -0.03, 0])} t={tt - bate[2]} s={0.05} n={5} /></>, { faixa: 1.4, boke: 1.4, ao: 0.12, luz: dia([PX, 0.1, PZ], 1.6, { far: 80 }), tremor: tremor(tt, [[c1, 0.006], [c0, 0.006]]) }); };
/** «tampa»: o relógio de corrente pula do bolso para a palma e abre; no espelho, a cara esperançosa */
const p82b = (c: Ctx): Saida => { const { tt } = c, P: V3 = [PX + 0.25, 1.15, PZ + 0.2], sai = 0.1, cai = 0.4, abre = 0.6;
  const T = tampa(P, tt, { voa: cl((tt - sai) / (cai - sai)), desce: 0.035 * Math.max(0, ring(tt - cai, 20, 9)), aberta: kf(tt, [[abre - 0.07, 0], [abre + 0.03, 1.14, "in"], [abre + 0.1, 0.93], [abre + 0.17, 1]]), espelho: <Reflexo t={tt} f={P0(F.esperanca, { gy: tt < 1.08 ? -0.5 : 0.8, gx: tt < 1.08 ? 0 : 0.2, b0: tt < 1.08 ? 0.2 : 0.7, b1: tt < 1.08 ? 0.2 : 0.7 })} /> });
  return S(T.cam, <><Rua c={c} h={7} m={0} praca={{ pedra: false }} />{T.nos}</>, { foco: P, faixa: 0.16, boke: 2.2, ao: 0.03, luz: dia(P, 0.35, { far: 60 }), tremor: tremor(tt, [[abre + 0.03, 0.008]]) }); };

/** a sombra do Gil: um coelho de fraque com relógio de corrente. `or` 0..1 levanta as orelhas, `cab` ergue a cabeça */
export const SombraCoelho: React.FC<{ p: V3; or: number; cab?: number; s?: number; braco?: number }> = ({ p, or, cab = 0, s = 1, braco = 0 }) => {
  const tex = useTela(768, 1024, (g) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 768, 1024); g.setTransform(360, 0, 0, -360, 340, 1000); g.fillStyle = "#54366f"; g.strokeStyle = "#54366f"; g.lineCap = "round"; g.lineJoin = "round";
    const E = (x: number, y: number, a: number, b: number, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); ell(g, 0, 0, a, b); g.fill(); g.restore(); };
    E(0, 0.92, 0.36, 0.5); E(0.16, 0.13, 0.46, 0.12); E(-0.06, 0.45, 0.3, 0.34); for (const [x, y, r] of [[-0.44, 0.66, 0.13], [-0.55, 0.72, 0.1], [-0.52, 0.6, 0.11]]) E(x, y, r, r);
    g.beginPath(); g.moveTo(-0.3, 1.05); g.quadraticCurveTo(-0.6, 0.6, -0.7, 0.16); g.quadraticCurveTo(-0.4, 0.3, -0.12, 0.44); g.closePath(); g.fill(); // aba do fraque
    g.save(); g.translate(0.06, 1.42); g.rotate(0.1 + 0.4 * cab); E(0.06, 0.2, 0.31, 0.29); E(0.34, 0.12, 0.2, 0.15); E(0.53, 0.15, 0.045, 0.04);
    for (const k of [0, 1]) { g.save(); g.translate(-0.06 + 0.13 * k, 0.4); g.rotate(mix(1.95, 0.16 - 0.34 * k, cl(or)) + (or - cl(or)) * -0.5); g.beginPath(); g.moveTo(-0.07, -0.06); g.bezierCurveTo(-0.17, 0.3, -0.13, 0.62, 0, 0.74); g.bezierCurveTo(0.13, 0.62, 0.17, 0.3, 0.07, -0.06); g.closePath(); g.fill(); g.restore(); }
    g.restore(); const hx = 0.62, hy = 1.0 + 0.22 * braco; g.lineWidth = 0.15; g.beginPath(); g.moveTo(0.16, 1.18); g.quadraticCurveTo(0.34, 0.92, hx, hy); g.stroke(); E(hx + 0.17, hy + 0.06, 0.15, 0.15); E(hx + 0.17, hy + 0.24, 0.05, 0.05);
    g.lineWidth = 0.03; g.beginPath(); g.moveTo(hx + 0.15, hy - 0.08); g.quadraticCurveTo(hx - 0.02, hy - 0.42, 0.28, 0.82); g.stroke(); });
  const mt = React.useMemo(() => new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.62, depthWrite: false }), [tex]);
  return <mesh position={add3(p, [0.12 * s, 1.355 * s, 0])} scale={s} material={mt} renderOrder={2}><planeGeometry args={[2.133, 2.844]} /></mesh>; };
/** ele olha o relógio, a sombra põe as orelhas em pé; ergue a cabeça um tico antes dele */
const p82c = (c: Ctx): Saida => { const { tt } = c, sobe = 0.3, susto = 0.52, pula = 0.6, volta = 0.86, sombra = 1.16, eleOlha = 1.27;
  const h = 0.11 * Math.max(0, Math.sin(PI * cl((tt - pula) / 0.18)));
  const at = (u: number) => ({ w: { ...W(-0.5, 0, 0.72, undefined, 0.11 * Math.max(0, Math.sin(PI * cl((u - pula) / 0.18)))), w1: [[-0.1, 1.2, 0.34], 1] } as World, p: seq(u, [
    [0, [F.sagaz, { np: 0.22, ny: 0.12, gx: 0.3, gy: -0.7, m0: M.peito, h0: "punho", h1: "aberta" }]],
    [sobe, [F.esperanca, { np: -0.3, ny: 0.4, gx: 0.6, gy: 0.8, cp: -0.05 }], 0.15],
    [susto, [F.susto, { np: -0.36, ny: 0.4, gx: 0.5, gy: 0.7, sh: 0.7, sq: 0.08, m0: [0.55, -0.1, 0.4], h0: "aberta" }], 0.09, "out"],
    [volta, [F.murcha, { np: 0.24, ny: 0.1, gx: 0.3, gy: -0.7, sh: -0.3, sq: -0.03, cp: 0.12, m0: M.baixo, h0: "solta" }], 0.18],
    [eleOlha, [F.desconfia, { np: -0.18, ny: 0.34, gx: 0.7, gy: 0.5, sh: 0 }], 0.14],
  ]) });
  const or = kf(tt, [[0, 0.08], [sobe, 0], [susto - 0.06, 0], [susto + 0.06, 1.18, "out"], [susto + 0.16, 1], [volta, 1], [volta + 0.16, 0.3, "in"], [sombra - 0.02, 0.3], [sombra + 0.1, 1.1, "out"], [sombra + 0.2, 1]]);
  const cam: Cam = { p: [0.35, 1.5, 3.35 - 0.1 * tt], l: [0.5, 1.4, 0], fov: 36 };
  return S(cam, <><mesh position={[0.6, 2, -1.1]} material={toonM("#f6dca4", "soft")}><planeGeometry args={[12, 5]} /></mesh><Cx s={[12, 0.34, 0.1]} p={[0.6, 0.17, -1.06]} c="#c98a4e" ol={0.6} /><mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, 1.4]} material={chaoM("#e3cda6")} receiveShadow><planeGeometry args={[14, 5]} /></mesh>
    {espalha(7, (i) => <Cx key={i} s={[0.34, 0.13, 0.04]} p={[[-1.7, -1.35, -1.52, 2.6, 2.95, 2.78, -1.2][i], [2.3, 2.3, 2.15, 0.75, 0.75, 0.6, 0.62][i], -1.09]} c={i % 2 ? "#e9b877" : "#e2a867"} ol={0.5} rs={false} />)}
    <Arbusto p={[-1.95, 0, -0.55]} s={0.95} /><Arbusto p={[2.9, 0, -0.5]} s={0.7} c="#5bbf57" />
    <SombraCoelho p={[1.12, 0.05 + 0.9 * h, -1.07]} or={or} cab={kf(tt, [[sobe - 0.04, 0], [sobe + 0.1, 0.8], [volta, 0.8], [volta + 0.16, -0.25], [sombra, -0.25], [sombra + 0.12, 0.9, "back"]])} braco={kf(tt, [[0, 0.8], [sobe, 0.2]])} />
    <Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [kf(tt, [[susto - 0.05, 0.1], [susto + 0.05, 1.15, "out"], [volta, 1], [volta + 0.15, 0.1]]), kf(tt, [[susto - 0.02, 0.1], [susto + 0.09, 1.1, "out"], [volta + 0.04, 1], [volta + 0.2, 0.1]])] }} />
    <RelogioGil t={tt} p={add3(naMao(solve(GIL8, at(tt).p, at(tt).w), 1, 0.1), [0, 0.05, 0.05])} r={[-0.15, 0.3, 0]} s={0.06} h={7} m={0} corrente={[-2.6, -5, -1]} elos={11} /></>,
    { faixa: 4, boke: 0.8, ao: 0.25, luz: dia([0.3, 1.2, 0], 3.4), tremor: tremor(tt, [[pula + 0.18, 0.012]]) }); };

// ---------------- 8.3 ----------------
/** o relógio enche a tela; atrás do frontão há um verde que respira, e o pombo do ponteiro percebe */
const p83a1 = (c: Ctx): Saida => { const { tt } = c, vira = 0.46, cam: Cam = { p: [-2.2, 1.6, 22], l: [0.05, 7.72, 0.66], fov: 10.6 };
  const pt = pontaMin(56, 0.62, 0.14), at = (u: number) => ({ w: W(0, -7, 0, K30, 1.2), p: P0(F.neutro, B.quadril, { br: 0.9 * Math.sin(u * 5), cp: -0.06 + 0.02 * Math.sin(u * 5), bob: 0.004 * Math.sin(u * 5) }) });
  return S(cam, <><Rua c={c} h={6} m={56} /><G30 c={c} at={at} cam={cam.p} seed={1} />
    <Pombo t={tt} seed={1} s={1.5} p={[pt[0], pt[1] + 0.02, pt[2]]} ry={kf(tt, [[0, 0.55], [vira, 0.55], [vira + 0.16, 2.5, "back"]])} cab={[kf(tt, [[vira - 0.1, -0.25], [vira + 0.02, 0.9, "out"], [vira + 0.2, 0.2], [0.78, 0.2], [0.86, -1.7, "out"]]), kf(tt, [[0, 0.75], [0.16, 0.1], [0.3, 0.75], [vira, 0], [vira + 0.2, -0.5]]), kf(tt, [[vira + 0.2, 0], [vira + 0.3, 0.5]])]} palp={tt > vira ? 0.05 : 0.25} incha={0.5 * sm(vira + 0.12, vira + 0.3, tt)} /></>, { ...amplo, luz: solG([0, 7.5, 0], { r: 9 }) }); };
/** a cabeça sobe, sobe, sobe */
const p83a2 = (c: Ctx): Saida => { const { tt } = c, d = [0.14, 0.46, 0.76], cam: Cam = { p: [PX - 0.55, 1.05, PZ - 2.1], l: [PX - 0.255, 1.42, PZ], fov: 38 };
  const at = (u: number) => ({ w: W(PX, PZ, PI - 0.16, undefined, PEDRA_Y), p: seq(u, [
    [0, [F.sorriso, { np: -0.12, ny: 0, gy: 0.25, m0: M.segura, h0: "aberta", m1: M.baixo, h1: "solta" }]],
    [d[0], [F.desconfia, { np: -0.3, gy: 0.5, cp: -0.05, mo: 0.08 }], 0.13],
    [d[1], [F.espanto, { np: -0.52, gy: 0.75, cp: -0.12, mo: 0.4, sh: 0.2 }], 0.13],
    [d[2], [F.susto, { np: -0.72, gy: 0.9, cp: -0.24, mo: 0.95, mw: 0.7, sh: 0.5, m1: [0.5, -0.35, 0.3], h1: "aberta", pit: -0.05 }], 0.14],
  ]) });
  return S(cam, <><Rua c={c} h={6} m={56} /><Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [kf(tt, [[d[0], 0.1], [d[0] + 0.1, 0.45], [d[1], 0.4], [d[1] + 0.1, 0.8], [d[2], 0.7], [d[2] + 0.1, 1.2, "back"]]), kf(tt, [[d[0] + 0.05, 0.1], [d[0] + 0.15, 0.4], [d[1] + 0.05, 0.4], [d[1] + 0.15, 0.7], [d[2] + 0.04, 0.7], [d[2] + 0.14, 1.15, "back"]])], sobe: kf(tt, [[d[1], 0], [d[2] + 0.1, 0.5]]), abre: kf(tt, [[d[2], 0], [d[2] + 0.12, 0.7]]) }} mao0={<RelogioGil t={tt} p={[0, 0.14, -0.12]} r={[0.3, PI, 0]} s={0.095} h={7} m={0} corrente={[3, -5, 0]} elos={9} />} /></>,
    { faixa: 1.4, boke: 1.5, ao: 0.25, luz: dia([PX, 1, PZ], 4, { far: 90, dir: [0.5, 0.9, -0.7] }) }); };
/** o mostrador é a fivela do cinto: ele percebe que olham, encolhe a barriga, mão na cintura, «plim» */
const p83b = (c: Ctx): Saida => { const { tt } = c, nota = 0.34, encolhe = 0.54, pose = 0.72, plim = 0.84, e = ease("io", cl(tt / 0.6));
  const cam: Cam = { p: mix3([0, 3, 30], [0, 0.75, 50], e), l: mix3([0, 8.4, 0], [0, 13.2, 0], e), fov: 31 };
  const at = (u: number) => ({ w: W(0, -7, 0, K30, 1.2), p: seq(u, [
    [0, [F.sorriso, { np: -0.12, ny: 0.5, gx: 0.8, gy: 0.5, m0: M.baixo, m1: M.queixo, h1: "solta", cp: 0.06 }]],
    [nota, [F.espanto, { np: 0.2, ny: -0.05, gx: -0.1, gy: -0.8 }], 0.13],
    [encolhe, [F.forca, { np: 0.1, cp: -0.26, sh: 0.7, sq: 0.07, gy: -0.6, puff: 1, ...both([0.45, -0.75, 0.2], "punho") }], 0.1],
    [pose, [F.sagaz, B.quadril, { np: -0.04, cp: -0.2, sh: 0.25, sq: 0.03, nr: 0.12, ny: 0.05, gy: -0.6, puff: 0 }], 0.16],
  ]) });
  const varre = kf(tt, [[plim + 0.03, -7.5], [plim + 0.4, 6.5, "io"]]), olho = (x: number) => win(tt, plim + 0.03 + 0.4 * cl((x + 7.5) / 14) - 0.06, 9, 0.05), alu = (i: number, x: number, z: number, d: Def): React.ReactNode => { const w = olho(x); return <V key={i} c={c} d={d} lod={1} seed={20 + i} cam={cam.p} at={(u) => ({ w: W(x, z, PI - 0.25 + 0.5 * (i % 2) + 2.1 * (i % 2 ? 1 : -1) * w), p: seq(u, [[0, [F.espanto, { np: -0.4, m0: M.baixo, m1: M.baixo }]], [plim + 0.03 + 0.4 * cl((x + 7.5) / 14) - 0.06, [F.dor, { np: 0.2, cp: 0.2, ag: 0.2, ...both(M.olhos, "aberta") }], 0.1]]) })} />; };
  return S(cam, <><Rua c={c} h={6} m={56} vidro={tt > plim ? 1 : undefined} /><G30 c={c} at={at} cam={cam.p} seed={1} />{alu(0, -2.3, 44.6, TURMA[2])}{alu(1, -0.75, 45, TURMA[1])}{alu(2, 1.7, 44.4, TURMA[6])}
    {tt > plim + 0.02 && tt < plim + 0.44 ? <Facho a={[REL[0], REL[1], REL[2] + 0.3]} b={[varre, 0.6, 45]} r={2.6} op={0.42} /> : null}<Estalo p={[REL[0] - 0.45, REL[1] + 0.5, REL[2] + 0.4]} t={tt - plim} s={3.2} cam={cam.p} dur={0.26} /></>, { ...amplo, luz: solG([0, 8, 6], { r: 30 }) }); };

// ---------------- 8.4 ----------------
/** de dentro da torre: o olho enche o mostrador, a unha empurra, tic, tic */
const p84a1 = (c: Ctx): Saida => { const { tt } = c, tics = [0.45, 0.9], m = 56 + tique(tt, tics, 1), cam: Cam = { p: [0.2 + 0.05 * tt, 7.36, -1.86 + 0.06 * tt], l: [-0.02, 7.55, 0.66], fov: 58 };
  const esf = Math.max(...tics.map((x) => win(tt, x - 0.16, x, 0.06))), f = P0(F.determinado, { o0: 0.95 - 0.35 * esf, o1: 0.95 - 0.35 * esf, gx: kf(tt, [[0, 0.1], [0.12, 0.1], [0.22, 0.55, "out"]]), gy: 0.25 + 0.1 * Math.sin(tt * 5), a0: -0.4 - 0.4 * esf, la: 0.3 + 0.4 * esf }), g = m - 56;
  return S(cam, <><OlhoGigante f={f} t={c.t} p={[0.12, 7.62, 2.7]} r={[0, PI, 0]} s={12.2} ciliosL={0.7}><TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0, -0.5]} s={0.997} /></OlhoGigante>
    <MaoGigante pose={MAO.unha} s={2.44} ancora={{ dedo: 0, em: pontaMin(m, 0.8, 0.3), unha: true }} q={qMao([1, -0.12, -0.1], [0, 1, 0.3])} />
    <MostradorDentro p={REL} r={1.35} h={6} m={m} />
    <Roda p={[0.98, 6.62, -0.35]} s={0.62} n={16} giro={g * 0.3} c="#a8742e" cE="#6b4526" /><Roda p={[-1.12, 6.42, -0.6]} s={0.5} n={12} giro={-g * 0.42 + 0.1} c="#8a5a3a" cE="#4e3324" /><Roda p={[1.28, 8.55, -0.15]} s={0.42} n={12} giro={-g * 0.44} c="#8a5a3a" cE="#4e3324" />
    <TM geo={GEO.cyl} c="#5a3c2c" r={[PI / 2, 0, 0]} p={[0, 7.55, 0.2]} s={[0.12, 0.9, 0.12]} /></>, { ...amplo, faixa: 6, boke: 0.8, ao: 0.4, luz: dia([0, 7.5, 1.5], 4.5, { dir: [-0.5, 0.9, -0.7], far: 40 }), vin: 0.5, tremor: tremor(tt, tics.map((x) => [x + 0.03, 0.02])) }); };
/** por fora: a unha com brilho; o pombo escorrega pelo ponteiro, bate asa, desiste no 3º tic */
const semGrao = (g: THREE.Group | null) => { g?.traverse((o) => { o.receiveShadow = false; }); };
const p84a2 = (c: Ctx): Saida => { const { tt } = c, tic = 0.42, m = 58 + tique(tt, [tic], 1), f = kf(tt, [[0, 0.6], [0.12, 0.6], [tic, 0.22, "in"]]), cai = tt - tic - 0.02, pt = pontaMin(m, f, 0.16), cam: Cam = { p: [1.2, 7.5, 7.4], l: [-0.32, 7.98, 0.7], fov: 33 };
  const v = ease("in", cl(cai / 0.62)), pb: V3 = cai < 0 ? [pt[0], pt[1] + 0.03, pt[2]] : [pt[0] + 0.7 * v, pt[1] - 0.12 * Math.sin(PI * cl(cai / 0.24)) + 2.7 * v, pt[2] + 0.5 * v];
  const at = () => ({ w: W(0, -7, 0, K30, 1.2), p: P0(F.neutro, { ...both([1.2, 0.9, -0.4]), cp: -0.1 }) });
  return S(cam, <><Rua c={c} h={6} m={m} /><V c={c} d={{ ...HEROI, id: "heroi-sm", hand: 0.01 }} at={at} cam={cam.p} lod={1} />
    <group ref={semGrao}><MaoGigante pose={MAO.unha} s={2.44} ancora={{ dedo: 0, em: pontaMin(m, 0.86, 0.22), unha: true }} q={qMao([1, 0.02 + 0.03 * Math.sin(tt * 7), -0.24], [-0.1, 0.62, 0.8])} /></group>
    <Pombo t={tt} seed={1} s={1.35} p={pb} ry={cai < 0 ? 0.5 + 0.25 * Math.sin(tt * 24) : 0.9} rz={cai < 0 ? -0.35 * sm(0.1, 0.3, tt) : 0} rx={cai > 0 ? -0.2 : 0} voa={cai > 0 ? 1 : 0.75 * sm(0.12, 0.24, tt)} palp={0} bico={win(tt, 0.2, 0.55, 0.05)} cab={[-0.3, cai < 0 ? 0.6 : 0, 0]} /></>, { ...amplo, faixa: 12, boke: 0.8, luz: solG([0, 7.8, 1], { r: 8 }), tremor: tremor(tt, [[tic + 0.03, 0.02]]) }); };
/** a cara do relojoeiro: olho fechado, língua de fora; passa do ponto e volta com o mindinho */
const p84b = (c: Ctx): Saida => { const { tt } = c, tic = 0.1, volta = 0.5, pronto = 0.56, pousa = 0.78, m = 59 + kf(tt, [[tic, 0], [tic + 0.07, 1.75, "out"], [volta, 1.75], [volta + 0.08, 1, "io"]]), cam: Cam = { p: [-1, 6.5, 19], l: [0.75, 12.4, 0], fov: 41 };
  const at = (u: number) => ({ w: { ...W(1.6, -7, -0.06, K30, -6.6), w1: [[6.4, 8.3, -1.2], 1] } as World, p: seq(u, [
    [0, [F.forcaUm, { o0: 0, o1: 0.62, np: 0.3, nr: -0.14, ny: -0.08, gx: -0.3, gy: -0.9, mo: 0.1, m0: M.baixo, h0: "solta", h1: "aberta" }]],
    [tic + 0.05, [F.susto, { gy: -0.8, gx: -0.3, mo: 0.16, mw: 0.4, shk: 0, np: 0.16 }], 0.08, "out"],
    [volta - 0.12, [F.fofo, { gy: -0.8, gx: -0.3, mw: 0.3, np: 0.28, nr: 0.1 }], 0.14],
    [pronto + 0.02, [F.prosa, { np: 0.02, nr: 0.12, gy: -0.3, gx: -0.1, cp: -0.1 }], 0.16],
  ]) });
  const u = sm(volta - 0.16, volta - 0.06, tt), sai = ease("in", cl((tt - pronto - 0.08) / 0.34)), alvo = pontaMin(m, 0.84, 0.24), v = cl((tt - 0.56) / (pousa - 0.56));
  const po = mixMao(MAO.unha, MAO.mindinho, u), q = qMao([0.8, -0.5, -0.24], [0.1, 0.62, 0.8]), em = add3(alvo, [-4.4 * sai - 0.5 * Math.sin(PI * u), -1.2 * sai + 0.3 * Math.sin(PI * u), 0.5 * sai]), pu = mix3(pulsoEm(po, 1, 0, em, q, 2.44, true), pulsoEm(po, 1, 2, em, q, 2.44), u);
  return S(cam, <><Rua c={c} h={m >= 60 ? 7 : 6} m={m % 60} /><G30 c={c} at={at} cam={cam.p} seed={1} cabeca={tt < tic + 0.08 ? <TM geo={GEO.sphM} c="#ff7f97" mk="skin" p={[0.13, -0.3, 0.43]} s={[0.13 * (1 - sm(tic, tic + 0.08, tt)), 0.09, 0.14]} /> : null} />
    <MaoGigante pose={po} s={2.44} p={pu} q={q} semManga /><MangaSolta a={pu} b={[-5.3 - 2.2 * sai, 8.9 - 0.6 * sai, -1.4]} c={[-2.06, 7.33, -7]} s={2.44} anel />
    <Pombo t={tt} seed={1} s={2.2} p={add3(mix3([5.5, 25, -2], [1.9, 21.6, -5], ease("out", v)), [0, 0, 0])} ry={-0.7} voa={v < 1 ? 1 : 0} incha={0.4 * sm(pousa, pousa + 0.1, tt)} palp={0.1} /></>, { ...amplo, luz: solG([0.5, 11, 0], { r: 17 }), tremor: tremor(tt, [[tic + 0.03, 0.04]]) }); };

export const CENA8A: Plano[] = [
  { id: "8.1a", t0: 257.11, f: p81a }, { id: "8.1b", t0: 259.0, f: p81b }, { id: "8.2a", t0: 260.42, f: p82a }, { id: "8.2b", t0: 261.95, f: p82b }, { id: "8.2c", t0: 263.33, f: p82c },
  { id: "8.3a1", t0: 264.85, f: p83a1 }, { id: "8.3a2", t0: 265.85, f: p83a2 }, { id: "8.3b", t0: 266.94, f: p83b }, { id: "8.4a1", t0: 268.25, f: p84a1 }, { id: "8.4a2", t0: 269.45, f: p84a2 }, { id: "8.4b", t0: 270.65, f: p84b },
];
