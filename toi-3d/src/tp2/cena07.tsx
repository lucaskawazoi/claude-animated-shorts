// TP2 · cena 7 até 189,20 s (quarta-feira, cinco anos): a Lia vira a irmã maior. Cresce de orgulho, confere a orelha com lanterna, atravessa a rua três vezes.
import React from "react";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, PoseP, anda, corre, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kick, mix, sm } from "../v4/num";
import { HEROI, LIA } from "../v4/elenco";
import { V as Vv } from "../v4/l1-util";
import { GEO, Seg, TM } from "../v4/malha";
import { emis } from "../v4/coisas";
import { Pombo } from "../v4/coisas-l1";
import { Caramelo } from "../v4/lugar-rua";
import { Gato } from "../v4/coisas";
import { Bolo, Fumo, Puf, Vela } from "./coisas";
import { Cinco, Vo } from "./gente";
import { MESA, atrasMesa, naCoz } from "./casa";
import { LuzPraca, MURO_Y, Praca2 } from "./praca";
import { CarroX, FaixaPed, Lanterna, Onibus, POLO, faz } from "./coisas-praca3";

const K5 = 0.38;
const calcada = (c: Ctx, cam: Saida["cam"], nos: React.ReactNode, o: Partial<Saida> & { r?: number; dir?: V3 } = {}): Saida => { const { r = 2.8, dir, ...s } = o; return { cam, luz: <LuzPraca alvo={[cam.l[0], 0.9, 1.2]} r={r} dir={dir} />, faixa: 2, boke: 1.5, nos: <Praca2 t={c.t} cam={cam.p} semMercado semCarros>{nos}</Praca2>, ...s }; };

// 7.1 «Na quarta, você escolhe cinco.» a vela, o sopro, e a Lia já esperando
const p1 = (c: Ctx): Saida => { const { tt } = c, so = 0.78, tr = 1.0, cam = { p: [0.16, 0.98, 1.72 - 0.08 * tt] as V3, l: [0.12, 0.78, -0.4] as V3, fov: 34 }, V0: V3 = [-0.3, MESA + 0.15, 0.0];
  const he = faz(atrasMesa(-0.02, 0), [[0, [P(F.sagaz), { np: 0.08, ny: -0.3, m0: [0.02, -0.28, 0.66], m1: [0.02, -0.28, 0.66], h0: "aberta", h1: "aberta" }]], [so - 0.3, [F.shh, { np: -0.08, cp: -0.12, ny: -0.35 }], 0.16], [so, [F.shh, { np: 0.18, cp: 0.22, ny: -0.42, mo: 0.2 }], 0.1]]);
  const cinco = faz({ ...atrasMesa(-0.02, 0.1), k: K5 }, [[0, [P(F.espanto), { m0: [0.1, 0.1, 0.7], m1: [0.1, 0.1, 0.7], h0: "aberta", h1: "aberta", y: 0.1 }]], [tr + 0.18, [F.alegre, { y: 0, np: -0.05 }], 0.2], [tr + 0.7, [F.sorriso, { ny: 0.45 }], 0.15]]);
  const li = faz({ ...atrasMesa(0.62, 0.02, -0.35, -0.46) }, [[0, [P(F.sagaz), { ny: -0.35, m0: M.peito, m1: M.peito, h0: "punho", h1: "punho", sh: 0.3 }]], [tr + 0.08, [F.espanto, { cp: -0.1, m0: [0.4, 0.2, 0.5], m1: [0.4, 0.2, 0.5], h0: "aberta", h1: "aberta" }], 0.1], [tr + 0.42, [F.gargalha, { m0: M.altoV, m1: M.altoV, h0: "punho", h1: "punho", y: 0.12 }], 0.16]]);
  return naCoz(c, cam, <>{tt < tr ? <Vv c={c} d={HEROI} cam={cam.p} at={he} seed={1} q={1000} /> : <Cinco c={c} cam={cam.p} at={cinco} seed={1} q={1000} />}<Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={900} /><Bolo p={[-0.3, MESA, 0.0]} r={0.12} /><Vela n={5} p={V0} h={0.17} t={c.t} cam={cam.p} aceso={tt < so ? 1 : 0} sopro={sm(so - 0.12, so, tt)} base /><Fumo p={[-0.3, MESA + 0.4, 0]} u={tt - so} s={0.09} cam={cam.p} /><Puf p={[-0.02, 0.85, -0.42]} u={tt - tr + 0.06} s={0.75} c="#ff8a3c" n={22} /></>, { r: 1.8, alvo: [0.1, 0.7, -0.3], foco: [0, 0.85, -0.3], faixa: 0.9 }); };

// 7.2 «Agora, você é o irmão mais novo.» de costas um para o outro; a mão mede, e ela cresce mais um pouco
const p2 = (c: Ctx): Saida => { const { tt } = c, g = ease("back", cl((tt - 1.15) / 0.28)), cam = { p: [0.1, 0.86, 3.35 - 0.12 * tt] as V3, l: [0.02, 0.7, 1.2] as V3, fov: 33 };
  const li = faz((u) => ({ pos: [0.27, 0, 1.3], ry: 0.75 - 0.35 * sm(0.3, 0.6, u), k: LIA.k * (1 + 0.14 * g), ...POLO }), [[0, [P(F.sorriso), { ny: -0.2, m1: M.quadril, h1: "punho" }]], [0.35, [F.prosa, { m0: [0.68, 0.78, 0.0], h0: "aberta", ny: -0.45 }], 0.2], [0.75, [F.espanto, { m0: [0.4, 0.95, 0.0], ny: -0.3 }], 0.16], [1.15, [F.gargalha, { m0: M.quadril, h0: "punho", ny: 0, np: -0.2, cp: -0.25, p0: 0.6, p1: 0.6, y: 0.05 }], 0.18, "back"]]);
  const he = faz({ pos: [-0.24, 0, 1.3], ry: -0.7, k: K5, ...POLO }, [[0, [P(F.sorriso), { ny: 0.35, np: -0.08 }]], [0.8, [F.espanto, { np: -0.3, ny: 0.55 }], 0.12], [1.3, [F.tedio, { np: -0.4, ny: 0.7 }], 0.16]]);
  return calcada(c, cam, <><Cinco c={c} cam={cam.p} at={he} seed={1} q={1000} /><Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={1000} /><Gato p={[1.5, MURO_Y, -0.15]} ry={-0.3} s={1.4} t={c.t} /></>, { foco: [0, 0.8, 1.3] }); };

// 7.3 «A Lia tem oito anos,» de baixo: uma estátua de irmã mais velha, com sol atrás
const p3 = (c: Ctx): Saida => { const { tt } = c, g = sm(0.15, 1.3, tt), cam = { p: [0.1, 0.24, 3.75] as V3, l: [0.05, mix(0.72, 1.3, g), 1.0] as V3, fov: mix(36, 44, g) }, cr = 1 + 1.45 * g, S: V3 = [0.34, 2.7, -0.7];
  return { ...calcada(c, cam, <>{Array.from({ length: 14 }, (_, i) => { const a = i * 0.449 + 0.12 * tt; return <mesh key={i} position={[S[0], S[1], S[2]]} rotation={[0, 0, a]} material={emis("#fff3b0", 0.42)}><planeGeometry args={[9, 0.2 + 0.12 * (i % 3)]} /></mesh>; })}<Cinco c={c} cam={cam.p} at={faz({ pos: [-0.72, 0, 1.75], ry: 0.75, k: K5, ...POLO }, [[0, [P(F.espanto), { np: -0.4, ny: 0.2, m0: M.baixo }]], [0.9, [F.desconfia, { np: -0.5 }], 0.15]])} seed={1} q={768} /><Vv c={c} d={LIA} cam={cam.p} at={faz({ pos: [0.34, 0, 0.95], ry: -0.05, k: LIA.k * cr, ...POLO }, [[0, [P(F.determinado), { ...{ m0: M.quadril, m1: M.quadril, h0: "punho", h1: "punho" }, cp: -0.22, np: -0.1, sh: 0.2 }]], [1.05, [F.fogo, { np: -0.16, cp: -0.28 }], 0.2]])} seed={4} q={1200} /></>, { foco: [0.36, 0.9, 1.2], faixa: 2.4, r: 3 }) }; };
// 7.4 «…e esperou a vida inteira por isso.» o carinho que desarruma, o nariz no nariz
const p4 = (c: Ctx): Saida => { const { tt } = c, cam = { p: [0.0, 0.74, 2.95 - 0.08 * tt] as V3, l: [0.0, 0.62, 1.2] as V3, fov: 32 }, x = Math.sin(tt * 17) * sm(0.2, 0.4, tt) * (1 - sm(1.25, 1.4, tt));
  const li = faz({ pos: [0.3, 0, 1.2], ry: -0.95, ...POLO }, [[0, [P(F.alegre), { cp: 0.2, m0: [0.0, 0.32, 0.86], h0: "aberta", m1: M.quadril, h1: "punho", ny: 0.2 }]], [1.2, [F.fofo, { cp: 0.42, np: -0.05, m0: [0.3, -0.5, 0.5] }], 0.2]], (u) => ({ m0: u < 1.2 ? [0.06 + 0.12 * x, 0.32, 0.9] : [0.3, -0.5, 0.5] }));
  const he = faz({ pos: [-0.26, 0, 1.25], ry: 0.8, k: K5, ...POLO }, [[0, [P(F.vesgo), { sq: -0.08, np: 0.12 }]], [1.2, [F.tedio, { sq: 0, np: -0.15, cp: -0.12, ny: -0.2 }], 0.14]], (u) => (u < 1.2 ? { nr: 0.22 * x, hs: 0.12, tu: 1.4 * x } : { tu: 1.2 * kick(u - 1.2, 16, 5) }));
  return calcada(c, cam, <><Cinco c={c} cam={cam.p} at={he} seed={1} q={1100} /><Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={1100} /></>, { foco: [0, 0.65, 1.3], faixa: 1 }); };

// 7.5 «Ela confere se você lavou a orelha.» a luz entra por uma e sai pela outra, e vira palco para um pombo
const p5 = (c: Ctx): Saida => { const { tt } = c, on = tt > 0.72, cam = { p: [0.25 - 0.06 * tt, 0.8, 3.5 - 0.1 * tt] as V3, l: [0.22, 0.66, 1.0] as V3, fov: 34 }, y = 0.63, O: V3 = [-0.36, y, 1.42], E: V3 = [-0.02, y, 1.38], S0: V3 = [0.18, y + 0.01, 1.35], S1: V3 = [1.12, 0.72, 0.06], pi = on ? sm(0, 0.12, tt - 0.72) : 0;
  const li = faz({ pos: [-0.72, 0, 1.3], ry: 0.95, w1: undefined, w0: [[-0.46, y - 0.02, 1.44], 1], ...POLO }, [[0, [P(F.desconfia), { cp: 0.14, np: 0.02, h0: "punho", m1: M.quadril, h1: "punho" }]], [0.72, [F.espanto, { cp: 0.2, o0: 0.2 }], 0.1], [1.5, [F.sagaz, { np: -0.08, ny: 0.1 }], 0.18]]);
  const he = faz({ pos: [0.08, 0, 1.35], ry: 0.02, k: K5, ...POLO }, [[0, [P(F.tedio), { ny: 0.05, m0: M.baixo, m1: M.baixo }]], [0.72, [F.espanto, { shk: 0, o0: 1.25, o1: 1.25, sh: 0.4 }], 0.07], [1.25, [F.vesgo, { ny: 0.25 }], 0.14], [1.75, [F.tedio, { ny: 0.4 }], 0.14]]);
  const pu = tt > 1.15 ? Math.abs(Math.sin((tt - 1.15) * 8)) : 0;
  return calcada(c, cam, <><Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={900} /><Cinco c={c} cam={cam.p} at={he} seed={1} q={1100} /><Lanterna a={O} b={E} />{on ? <><Seg a={[-0.22, y, 1.41]} b={E} r={0.05} r2={0.06} c="#fff3a0" mat={emis("#fff3a0", 0.55)} noOl sh={false} /><Seg a={S0} b={S1} r={0.05} r2={0.44 * pi} c="#fff3a0" mat={emis("#fff3a0", 0.42)} noOl sh={false} /><mesh position={[S1[0], S1[1], 0.03]} material={emis("#fff6c4", 0.85)}><circleGeometry args={[0.5 * pi, 40]} /></mesh></> : null}
    <Pombo p={[1.12, 0.1 * pu, 0.55]} ry={-0.3 + 0.5 * Math.sin(c.t * 8) * (tt > 1.15 ? 1 : 0)} s={0.95} t={c.t} voa={tt > 0.75 && tt < 1.0 ? 1 : 0.5 * pu} incha={on ? 0.8 : 0} seed={2} /></>, { foco: [0, 0.65, 1.4], faixa: 1.6 }); };

// 7.6 «Ela te dá a mão para atravessar a rua.» de lado, em fila, o mesmo passo
const rua = (c: Ctx, cam: Saida["cam"], nos: React.ReactNode, o: Partial<Saida> = {}): Saida => ({ cam, luz: <LuzPraca alvo={[0, 0.8, 5.4]} r={4.4} />, faixa: 4, boke: 1.2, nevoa: ["#cfe8ff", 24, 90], nos: <Praca2 t={c.t} cam={cam.p} semMercado semCarros semEscola><FaixaPed />{nos}</Praca2>, ...o });
const CAMR: Saida["cam"] = { p: [-4.9, 1.05, 5.4], l: [0, 0.74, 5.4], fov: 32 };
const p6 = (c: Ctx): Saida => { const { tt } = c, z = 4.75 + 0.82 * tt, ph = tt * 7.4, cam = { ...CAMR, p: [-4.9 + 0.12 * tt, 1.05, 5.3 + 0.12 * tt] as V3, l: [0, 0.72, 5.3 + 0.12 * tt] as V3 }, an = anda(ph, 1.15), passo = (o: PoseP[]) => (_: number) => ({ p: { ...seq(1, [[0, [P(...o)]]]), f0: an.f0!, f1: an.f1!, p0: an.p0!, p1: an.p1!, bob: an.bob! } });
  const w = (dz: number, ry = -0.3, k?: number) => ({ pos: [0, 0, z + dz] as V3, ry, k, ...POLO }), li = passo([F.determinado, { m0: [0.1, -0.7, -0.5], h0: "punho", m1: M.quadril, h1: "punho", cp: -0.15, np: -0.1, ny: -0.15 }]), he = passo([F.tedio, { m1: [0.1, -0.25, 0.8], h1: "punho", ny: -0.35 }]), vo = passo([F.sorriso, { m0: M.tras, m1: M.tras, ny: -0.3 }]);
  return rua(c, cam, <><CarroX x={3.0} z={6.6} c="#e8453b" /><Vv c={c} d={LIA} cam={cam.p} at={() => ({ p: li(0).p, w: w(1.45) })} seed={4} q={900} /><Cinco c={c} cam={cam.p} at={() => ({ p: he(0).p, w: w(0.62, -0.3, K5) })} seed={1} q={900} /><Caramelo p={[0, 0, z - 0.18]} ry={-PI / 2 - 0.25} s={1.15} t={ph / 17} passo={1} /><Vo c={c} cam={cam.p} at={() => ({ p: vo(0).p, w: w(-1.15) })} seed={2} q={900} /></>, { foco: [0, 0.8, 5.4] }); };

// 7.7 «Três vezes, a mesma rua.» ida, volta, ida; a cada vez um a mais esperando; na terceira ele voa como bandeira
const p7 = (c: Ctx): Saida => { const { tt } = c, D = 0.66, i = Math.min(2, Math.floor(tt / D)), u = cl((tt - i * D) / D), dir = i % 2 ? -1 : 1, e = 0.5 - 0.5 * Math.cos(PI * u), z = dir > 0 ? mix(2.7, 8.1, e) : mix(8.1, 2.7, e), voa = [0, 0.45, 1][i], ry = dir > 0 ? -0.25 : PI + 0.25, h = (k: number) => Math.max(0, kick(tt - k, 24, 5));
  const li = () => ({ p: { ...seq(1, [[0, [P(F.fogo), { ny: 0 }]]]), ...corre(tt * 24, 1), [dir > 0 ? "m0" : "m1"]: [0.1, -0.05, -0.75], cp: 0.1 } as any, w: { pos: [0, 0, z + dir * 0.45] as V3, ry, ...POLO } });
  const he = () => ({ p: { ...seq(1, [[0, [P([F.espanto, F.tonto, F.gargalha][i]), { [dir > 0 ? "m1" : "m0"]: [0.05, 0.2, 1.1], h0: "punho", h1: "punho" } as any]]]), ...(voa < 1 ? { f0: corre(tt * 30, 1).f0, f1: corre(tt * 30, 1).f1 } : { f0: [0.05, 0.1 + 0.12 * Math.sin(tt * 40), -0.5] as V3, f1: [0.05, 0.1 - 0.12 * Math.sin(tt * 40), -0.5] as V3 }), pit: 1.0 * voa, np: -0.7 * voa } as any, w: { pos: [0, 0.32 * voa, z - dir * (0.42 + 0.28 * voa)] as V3, ry, k: K5, ...POLO } });
  return rua(c, CAMR, <><CarroX x={3.0} z={6.6} c="#e8453b" pula={h(0.9) + h(1.7)} /><CarroX x={3.1} z={4.2} c="#4fb4ff" u={(tt - 0.55) / 0.35} pula={h(1.3) + h(1.85)} /><Onibus x={7.4} z={5.5} u={(tt - 1.2) / 0.35} pula={h(1.75)} /><Vv c={c} d={LIA} cam={CAMR.p} at={li} seed={4} q={768} semMola /><Cinco c={c} cam={CAMR.p} at={he} seed={1} q={768} semMola /><Vo c={c} cam={CAMR.p} seed={2} q={512} at={() => ({ p: seq(tt, [[0, [P(F.sorriso), { m0: M.quadril, h0: "punho", ny: 0.3 }]], [0.7, { ny: -0.2 }, 0.15], [1.35, [F.tedio, { ny: 0.35 }], 0.15]]), w: { pos: [1.4, 0, 2.2], ry: -0.7, ...POLO } })} /></>, { borra: { dir: [0.006 * Math.sin(PI * u), 0] } }); };
export const C07: Plano[] = [{ id: "t7.1", t0: 174.5, f: p1 }, { id: "t7.2", t0: 176.6, f: p2 }, { id: "t7.3", t0: 178.95, f: p3 }, { id: "t7.4", t0: 180.6, f: p4 }, { id: "t7.5", t0: 182.42, f: p5 }, { id: "t7.6", t0: 184.95, f: p6 }, { id: "t7.7", t0: 187.12, f: p7 }];
void GEO; void TM;
