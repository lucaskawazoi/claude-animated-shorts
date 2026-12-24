// CIDEX · a cena para copiar. Ele chega correndo à feira às quatro da tarde, pede UM balão à dona Nora, ganha o cacho inteiro, sobe, encontra o abacaxi e quer outro.
// Cinco planos, 12 s, sem fala e sem letra. O que cada um ensina: 1 voo de chegada (`voa`) · 2 corrida de frente, a cidade reage (`deixas`) · 3 e 4 coordenada da banca (`lugar`) e atuação em close · 5 um plano com começo, meio e fim.
import React from "react";
import * as THREE from "three";
import { Ctx, Vivo } from "../../v4/palco";
import { F, M, World, corre, seq, soma } from "../../v4/cena-util";
import { HEROI, NORA } from "../../elenco/gente";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, rnd, sm } from "../../v4/num";
import { GEO, Seg, TM, Traco, toonM } from "../../v4/malha";
import { Moeda } from "../../v4/coisas";
import { Cx } from "../../v4/mundo";
import { Estalo, Estrelas, tremor } from "../../v4/efeitos"; import { Poeira } from "../poeira";
import { FilmeCidade, PlanoC, SaidaC, voa } from "../cena";
import { ancora } from "../mapa";

type At = (u: number) => { p: ReturnType<typeof seq>; w: World };
/** a banca da dona Nora: zero no chão, no meio do balcão; quem compra fica em z +1,2 e olha para −z */
const BANCA = ancora([-113.7, 0.03, 32.9], PI + 0.5);
/** nas coordenadas da banca: o caixote e a altura dele; o nó dos balões no canto do balcão, e para onde o cacho puxa */
const CAIXOTE: V3 = [-0.82, 0, 1.2], AC = 0.3, NO: V3 = [-1.42, 0.96, 0.62], DN: V3 = [-0.16, 0.8, 0.12];
const T = { voo: 0, corre: 2.5, balcao: 4.2, pede: 5.9, sobe: 8.2, fim: 12.2 };

// ---------------- o que a cena traz: o caixote e o cacho de balões, que começa amarrado no canto do balcão e acaba na mão dele
const Coisas: React.FC<{ t: number; semBaloes?: boolean }> = ({ t, semBaloes }) => (<><Cx s={[0.62, AC, 0.46]} p={[CAIXOTE[0], AC / 2, CAIXOTE[2]]} c="#e0a24e" rd={0.02} />{[-0.1, 0.1].map((y) => <Cx key={y} s={[0.64, 0.045, 0.48]} p={[CAIXOTE[0], AC / 2 + y, CAIXOTE[2]]} c="#b9753a" rd={0.01} />)}{semBaloes ? null : <Cacho mao={NO} d={DN} t={t} />}</>);
const NaBanca: React.FC<{ children: React.ReactNode }> = ({ children }) => <group position={BANCA.p} rotation={[0, BANCA.ry, 0]}>{children}</group>;
const CORES = ["#ff5f6d", "#ffd23f", "#4fb4ff", "#5fd06a", "#ff8fc0", "#b06be0"], NB = 9;
/** onde está o balão `i` de quem segura em `mao` com o fio esticado para `d` */
const balao = (i: number, mao: V3, d: V3, t: number): V3 => { const a = i * 2.4, r = 0.17 * Math.sqrt(i) * 1.15; return [mao[0] + d[0] + r * Math.cos(a) + 0.03 * Math.sin(t * 2 + i), mao[1] + d[1] - 0.05 * i + 0.16 * rnd(i * 3) + 0.03 * Math.sin(t * 2.6 + i * 2), mao[2] + d[2] + r * Math.sin(a) * 0.8]; };
const Cacho: React.FC<{ mao: V3; d: V3; t: number; /** 1 = cheio, 0 = já estourou */ vive?: (i: number) => boolean }> = ({ mao, d, t, vive = () => true }) => (<Traco.Provider value={0.011}>{Array.from({ length: NB }, (_, i) => { if (!vive(i)) return null; const b = balao(i, mao, d, t); return <React.Fragment key={i}><Seg a={mao} b={[b[0], b[1] - 0.26, b[2]]} r={0.0065} c="#fff6df" noOl /><TM geo={GEO.sph} c={CORES[i % 6]} p={b} s={[0.44, 0.53, 0.44]} /><TM geo={GEO.cone} c={CORES[i % 6]} p={[b[0], b[1] - 0.28, b[2]]} s={0.07} /><mesh geometry={GEO.sphL} material={toonM("#ffffff", "skin", undefined, { op: 0.75 })} position={[b[0] - 0.09, b[1] + 0.11, b[2] - 0.18]} rotation={[0, 0, 0.6]} scale={[0.1, 0.055, 0.02]} /></React.Fragment>; })}</Traco.Provider>);

// ---------------- 1 · a chegada: do telhado da avenida até a nuca dele
const CAM1 = voa([{ t: 0, em: [-150, 17, -6], olha: [-113, 2, 28], fov: 54 }, { t: 0.8, em: [-137, 11.6, 5.5], olha: [-116, 1.6, 25] }, { t: 1.5, em: [-126, 6.8, 12.4], olha: [-118.4, 1.3, 23] }, { t: 2.0, em: [-121.4, 4.7, 16.4], olha: [-118.4, 1.2, 25] }, { t: 2.5, em: [-119.7, 3.0, 19.6], olha: [-117.2, 1.1, 28.6], fov: 50, pousa: 0.4 }]);
/** o caminho da corrida, da calçada até a banca */
const TRILHA = new THREE.CatmullRomCurve3([[-121.6, 3], [-121.2, 11.5], [-120.1, 16.5], [-120.75, 21.2], [-119.6, 24.8], [-117.2, 27.8], [-115.6, 29.4], [-114.7, 30.5]].map(([x, z]) => new THREE.Vector3(x, 0.03, z)), false, "centripetal"), LT = TRILHA.getLength(), V = 5.6;
/** `s` = metros já corridos */
const correndo = (s: number, extra = {}) => { const u = cl(s / LT), p = TRILHA.getPointAt(u), g = TRILHA.getTangentAt(u); return { p: soma(seq(0, [[0, [F.alegre, corre(s * 3.1, 1)]]]), extra), w: { pos: p.toArray() as V3, ry: Math.atan2(g.x, g.z) } as World }; };
const p1 = (c: Ctx): SaidaC => { const { t, tt } = c, cam = CAM1(tt), s0 = LT - 6.6 - V * (T.corre - tt);
  return { cam, nos: (<><Vivo d={HEROI} at={(u) => correndo(s0 + V * (u - tt))} t={tt} t0={0} cam={cam.p} seed={1} lod={1} /><NaBanca><Coisas t={t} /></NaBanca></>) }; };

// ---------------- 2 · ele de frente, por dentro dos pombos
const p2 = (c: Ctx): SaidaC => { const { t, tt } = c, s0 = LT - 10.4, at: At = (u) => correndo(s0 + V * u, { np: -0.06, y: 0.28 * Math.max(0, Math.sin(cl((u - 0.5) / 0.42) * PI)) }), h = at(tt).w.pos as V3;
  const cam = { p: mix3([-115.5, 0.62, 30.4], [-114.9, 0.86, 31.0], ease("io", tt / 1.7)), l: add3(h, [0, mix(0.86, 1.1, sm(1.1, 1.7, tt)), 0]), fov: mix(40, 52, sm(0.9, 1.7, tt)), roll: 0.05 * Math.sin(tt * 2.4) };
  return { cam, foco: add3(h, [0, 1, 0]), faixa: 1.6, boke: 1.4, tremor: tremor(tt, [[0.94, 0.02]]), nos: (<><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />{[0.12, 0.42, 0.94, 1.3].map((a, i) => <Poeira key={i} p={at(a).w.pos as V3} t={tt - a} s={0.13} n={6} dur={0.45} />)}<NaBanca><Coisas t={t} /></NaBanca></>) }; };

// ---------------- 3 · pula no caixote e bate a moeda (coordenadas da banca)
const BATE = 0.5, MOEDA: V3 = [-0.55, 0.915, 0.5];
const p3 = (c: Ctx): SaidaC => { const { t, tt } = c;
  const at: At = (u) => { const k = cl(u / 0.34), chao: V3 = [mix(-0.95, CAIXOTE[0], k), u < 0.34 ? mix(0, AC, sm(0.12, 0.34, u)) + 0.3 * Math.sin(sm(0.06, 0.34, u) * PI) : AC, mix(2.9, CAIXOTE[2] + 0.02, k)], pousa = sm(0.3, 0.42, u);
    const p = seq(u, [[0, [F.alegre, corre(8 + u * 17, 0.9)]], [0.3, [F.determinado, { f0: [0.1, 0, 0], f1: [0.1, 0, 0], ag: 0.3, y: 0, bob: 0, cp: 0.2, m1: [0.1, 0.85, 0.5], h1: "punho", m0: [0.1, 0.3, 0.8], h0: "aberta" }], 0.12, "out"], [BATE - 0.05, [F.alegre, { ag: 0.12, cp: 0.3, np: -0.1, m1: [0.05, 0.42, 0.9] }], 0.07, "in"], [1.02, [F.esperanca, { ag: 0, cp: 0.02, ny: 0.62, np: -0.3, nr: -0.14, cy: 0.3, m0: [0.86, 0.62, 0.1], h0: "aberta" }], 0.2, "back"]]);
    return { p, w: { pos: chao, ry: PI, w1: [add3(MOEDA, [0, 0.03, 0.03]), pousa * (u > BATE - 0.02 ? 1 : 0)] } }; };
  const cam = { p: mix3([0.16, 1.7, 3.55], [0.08, 1.62, 3.25], ease("out", tt / 1.2)), l: mix3([-0.12, 1.12, 0], [-0.42, 1.26, 0], sm(0.8, 1.4, tt)), fov: 42 };
  return { cam, foco: [0, 1.2, 0], faixa: 2.6, boke: 1, tremor: tremor(tt, [[BATE, 0.045]]), nos: (<><Coisas t={t} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />{tt > BATE ? <Moeda p={MOEDA} r={0.07} rot={[PI / 2, 0.3, 0]} /> : null}<Estalo p={add3(MOEDA, [0, 0.08, 0.05])} t={tt - BATE} s={0.5} cam={cam.p} dur={0.16} /><Poeira p={[CAIXOTE[0], AC, CAIXOTE[2]]} t={tt - 0.36} s={0.11} n={6} dur={0.4} /></>) }; };

// ---------------- 4 · a cara de quem pede, e a cara de quem ganhou demais
const PEGA = 1.12, SOBE = 1.62;
const p4 = (c: Ctx): SaidaC => { const { t, tt } = c, alt = (u: number) => 0.05 * sm(SOBE - 0.2, SOBE, u) + 5.2 * Math.max(0, u - SOBE) ** 2;
  const mao = (u: number): V3 => [CAIXOTE[0] - 0.46 + 0.03 * Math.sin(u * 5), AC + 1.02 + alt(u) + 0.05 * sm(PEGA, SOBE, u), CAIXOTE[2] - 0.14], chega = PEGA - 0.62;
  const at: At = (u) => ({ p: seq(u, [[0, [F.fofo, { m0: M.segura, m1: M.segura, h0: "punho", h1: "punho", nr: 0.2, np: -0.12, sh: 0.5, cr: 0.08 * Math.sin(u * 7) }]], [0.62, [F.esperanca, { nr: -0.06, np: -0.3, ny: 0.3, gy: 0.4, sh: 0.1, m1: [0.8, 0.72, 0.2], h1: "aberta", m0: M.peito }], 0.18], [PEGA, [F.espanto, { np: -0.22, ny: 0.2, gx: 0.5, gy: 0.6, h1: "punho" }], 0.1], [PEGA + 0.2, [F.gargalha, { ny: 0, np: -0.08, cp: -0.1, m0: [0.7, 0.5, 0.2], h0: "aberta", sh: 0.3 }], 0.14], [SOBE - 0.06, [F.susto, { np: 0.25, gy: -0.8, sq: 0.14, nk: 0.1, f0: [0.12, 0, 0.1], f1: [0.05, 0, -0.1], p0: 0.7, p1: 0.7, m0: [0.9, 0.1, 0.3] }], 0.1]]), w: { pos: [CAIXOTE[0], AC + alt(u), CAIXOTE[2]], ry: PI, w1: [mao(u), sm(PEGA - 0.06, PEGA, u)] } });
  // a mão da dona Nora pega o nó no canto do balcão, entrega e sai
  const H = mao(tt), FORA: V3 = [-2.3, 0.5, 0.2], G = mix3(mix3(mix3(FORA, add3(NO, [-0.05, 0.02, -0.05]), ease("out", (tt - chega) / 0.2)), add3(mao(Math.min(tt, PEGA + 0.12)), [-0.1, -0.04, -0.05]), ease("io", (tt - PEGA + 0.42) / 0.38)), FORA, ease("in", (tt - PEGA - 0.12) / 0.34)), fio = tt < PEGA - 0.42 ? NO : tt < PEGA ? add3(G, [0.05, 0.06, 0]) : H, w = mix3([-0.52, 0.84, 0.3], [-0.26, 0.96, 0.05], sm(PEGA - 0.42, PEGA + 0.1, tt));
  const cam = { p: [mix(-0.78, -0.86, tt / 2.3), 1.34, -0.3] as V3, l: [-0.98, 1.3 + 0.1 * sm(PEGA, SOBE, tt) + 0.16 * sm(SOBE - 0.2, SOBE + 0.1, tt), 1.2] as V3, fov: 46 };
  return { cam, foco: [CAIXOTE[0], 1.3, CAIXOTE[2] - 0.2], faixa: 0.7, boke: 1.7, tremor: tremor(tt, [[SOBE, 0.02]]), nos: (<><Coisas t={t} semBaloes /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1100} seed={4} /><Cacho mao={fio} d={w} t={t} />
    {tt > chega && tt < PEGA + 0.5 ? <Traco.Provider value={0.009}><Seg a={[G[0] - 0.7, G[1] - 0.42, G[2] - 0.5]} b={[G[0] - 0.05, G[1] - 0.03, G[2] - 0.03]} r={0.075} r2={0.06} c={NORA.top} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={G} s={[0.15, 0.14, 0.15]} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={add3(G, [0.05, 0.05, 0.05])} s={0.07} /></Traco.Provider> : null}
    <Poeira p={[CAIXOTE[0], AC, CAIXOTE[2]]} t={tt - SOBE - 0.05} s={0.14} n={7} dur={0.4} /></>) }; };

// ---------------- 5 · sobe, vê o abacaxi, estoura tudo, cai, quer outro
const VE = 0.95, POP = 1.3, ULT = 2.02, CAI = 2.12, G = 17, ALTO = 2.62, CHAO = CAI + Math.sqrt((2 * (ALTO - 0.03)) / G), X5 = -116.05, Z5 = 35.1;
const quando = (i: number) => (i === 4 ? ULT : POP + 0.055 * (i > 4 ? i - 1 : i)), ESPETO: V3 = [-117.45, 5.1, 36.7];
const p5 = (c: Ctx): SaidaC => { const { t, tt } = c;
  const pos = (u: number): V3 => { const q = kf3(u, [[-0.5, [-114.8, 0.9, 31.5]], [0.35, [-116.3, 1.95, 32.9], "lin"], [1.2, [X5, ALTO, Z5], "out"]]); if (u > CAI) q[1] = Math.max(0.03, ALTO - 0.5 * G * (u - CAI) ** 2); else q[1] += 0.05 * Math.sin(u * 6) * (1 - sm(POP, ULT, u)); return q; };
  const pend = (u: number) => 0.2 * Math.sin(u * 4.2) * (1 - sm(1.2, 1.6, u)), senta = { f0: [0.2, 0.3, 0.9] as V3, f1: [0.2, 0.3, 0.9] as V3, p0: -1.1, p1: -1.1, t0: 0.4, t1: 0.4 };
  const at: At = (u) => { const q = pos(u), rema = u > VE && u < POP + 0.5 ? 1 : 0; const p = seq(u, [[-1, [F.gargalha, { m0: [0.8, 0.5, 0.1], h0: "aberta", h1: "punho", f0: [0.1, 0.1, 0.25], f1: [0.08, 0.02, -0.25], p0: 0.8, p1: 0.8, np: -0.1 }]], [VE, [F.panico, { np: -0.25, m0: [0.9, 0.3, 0.4] }], 0.1], [POP + 0.5, [F.nervoso, { np: 0.05, m0: [0.5, -0.4, 0.4], sh: 0.7, f0: [0.05, 0, 0.05], f1: [0.05, 0, -0.05] }], 0.14], [ULT, [F.susto, { np: 0.02, sq: 0.1, m0: [0.8, 0.6, 0.1], m1: [0.8, 0.6, 0.1], h1: "aberta" }], 0.06], [CHAO - 0.02, [F.dor, { ...senta, ag: 1, sq: -0.3, cp: 0.2, np: 0.2, m0: [0.7, -0.6, 0.1], m1: [0.7, -0.6, 0.1] }], 0.05, "out"], [CHAO + 0.34, [F.tonto, { sq: 0, cp: 0, np: 0 }], 0.16], [CHAO + 0.72, [F.alegre, { np: -0.14, cp: -0.05, m1: [0.4, 0.8, 0.35], h1: "aberta", w1: PI, sh: 0.2 }], 0.16, "back"]]);
    const s = rema ? { ...p, f0: [0.1, 0.15 + 0.15 * Math.sin(u * 30), 0.4 * Math.cos(u * 30)] as V3, f1: [0.1, 0.15 - 0.15 * Math.sin(u * 30), -0.4 * Math.cos(u * 30)] as V3 } : p; return { p: { ...s, rol: s.rol + pend(u) }, w: { pos: q, ry: PI + mix(-0.5, 0.05, sm(0.7, 1.6, u)), w1: [add3(q, [-0.36, 1.1, 0.02]), u < ULT ? 1 : 0] } }; };
  const h = pos(tt), H = add3(h, [-0.36, 1.13, 0.02]), vento: V3 = mix3([-0.3, 1.3, 0.25], [-0.95, 1.18, 1.25], sm(0.3, 1.2, tt)), so = sm(POP + 0.45, POP + 0.7, tt), d = mix3(vento, [0.02, 1.1, 0.0], so);
  const desce = ease("io", (tt - CAI - 0.02) / 0.62), perto = ease("io", (tt - CHAO - 0.5) / 0.55), cam = { p: mix3(mix3([-118.2, 3.3, 29.7], [-117.3, 3.3, 30.6], ease("io", tt / 1.6)), [-116.5, 1.02, 32.1], desce), l: mix3(mix3(add3(h, [0, 1.25, 0]), [-116.5, 4.05, Z5], sm(0.5, 1.2, tt)), [X5 - 0.05 + 0.4 * perto, 0.72 - 0.05 * perto, Z5], desce), fov: mix(48, 44, desce) - 17 * perto };
  return { cam, foco: add3(h, [0, 1, 0]), faixa: 3, boke: 1.1, tremor: tremor(tt, [[POP, 0.02], [CHAO, 0.05]]), nos: (<><Vivo d={HEROI} at={at} t={tt} t0={-0.5} cam={cam.p} q={900} seed={2} mao1={tt > CHAO + 0.7 ? <Moeda p={[0, 0.12, -0.09]} r={0.08} rot={[0, 0, 0]} /> : undefined} /><Cacho mao={H} d={d} t={t} vive={(i) => tt < quando(i)} />
    {Array.from({ length: NB }, (_, i) => { const a = quando(i), b = balao(i, H, d, t); return tt < a || tt > a + 1.3 ? null : <React.Fragment key={i}><Estalo p={i === 4 ? add3([X5, ALTO, Z5], [-0.34, 2.2, 0]) : mix3(b, ESPETO, 0.3)} t={tt - a} s={0.75} cam={cam.p} dur={0.14} c={i % 2 ? "#ffffff" : "#fff3a0"} />
      {[0, 1, 2, 3].map((k) => { const v = tt - a, z = i === 4 ? add3([X5, ALTO, Z5], [-0.34, 2.2, 0]) : ESPETO, q = rnd(i * 7 + k) * 6.3; return <TM key={k} geo={GEO.sph} c={CORES[i % 6]} p={[z[0] + 1.1 * Math.cos(q) * ease("out", v / 0.5), z[1] + 0.5 * v - 2.2 * v * v + 0.5 * rnd(k + i), z[2] - 0.3 + 1.0 * Math.sin(q) * ease("out", v / 0.5)]} r={[v * 9 + k, v * 7, 0]} s={[0.14, 0.09, 0.025]} />; })}</React.Fragment>; })}
    {[0, 1].map((k) => <Poeira key={k} p={[X5 + 0.3 * (k - 0.5), 0.05, Z5]} t={tt - CHAO - 0.04 * k} s={0.24} n={9} dur={0.6} />)}{tt > CHAO + 0.12 && tt < CHAO + 0.74 ? <Estrelas p={[X5, 1.18, Z5]} t={tt} s={0.17} cam={cam.p} n={4} r={0.36} /> : null}<NaBanca><Coisas t={t} semBaloes /></NaBanca></>) }; };

export const CENAEX: PlanoC[] = [
  { id: "ex1", t0: T.voo, f: p1, deixas: { "gato-feira.rouba": -5 } },
  { id: "ex2", t0: T.corre, f: p2, deixas: { "pombos-feira.revoa": 0.42 } },
  { id: "ex3", t0: T.balcao, f: p3, lugar: BANCA, deixas: { "noraFeira.conta": BATE, "gato-feira.rouba": 99 } },
  { id: "ex4", t0: T.pede, f: p4, lugar: BANCA },
  { id: "ex5", t0: T.sobe, f: p5, deixas: { "poda-feira.corta": VE } },
];
export const CIDEX: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <FilmeCidade planos={CENAEX} fim={T.fim} hora={16.2} {...p} />;
export const CIDEX_DUR = T.fim;
