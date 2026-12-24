// TP2 · cena 2, trecho novo (46,72 → 62,9 s): quem já perdeu para o pote, a escola onde nada abre, e o mais fraco de todos.
// O campeão levanta tudo e a tampa não abre; quatro puxões no mesmo compasso; a tampa do ônibus é a do pote, do tamanho de uma roda; ele entra na escola atrás de uma criança de picolé;
// a chamada pula o nome dele, ele responde assim mesmo, e a mão que ficou no ar fecha em cima de uma tampa que ainda não está lá: no corte, está (b2.6).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx } from "../v4/palco";
import { Def, F, M, P, Pose, World, anda, corre, crianca, naCabeca, seq, solve } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, rnd, sm } from "../v4/num";
import { P0, S, V, W, both } from "../v4/l1-util";
import { GEO, Seg, TM } from "../v4/malha";
import { Sol } from "../v4/luz";
import { CARA_DE_AULA, Carteira, DELE, LUGAR, Sala, senta } from "../v4/lugar-sala";
import { Fora, NA_MESA, Turma, luzSala } from "../v4/cena09";
import { Ciscos, Poeira, tremor } from "../v4/efeitos";
import { Tenis } from "../v4/ator";
import { GuardaChuva } from "../pecas/campo/guarda-chuva";
import { MochilaPendurada } from "../pecas/aula/detalhes";
import { PlanoR } from "./tela";
import { COLEGAS, DUDA, Gil, HEROI, LIA } from "./gente";
import { CAMPEAO } from "./campeao";
import { NO_TETO, PlacaSaida, TampaOnibus, naTampa } from "./tampa-onibus";
import { Cantina, LuzCantina, Pedra } from "./lugar-cantina";
import { CorredorBanho, LuzCorredor } from "./lugar-banheiro";
import { Entrada } from "./lugar-entrada";
import { Eu, NaMao, Suco, TU } from "./coisas-c02";
import { AzeitonaPano, BolinhaPapel, EmbaixoDaPedra, LinhaVerde, Lista, LuzOnibus, Meia, MochilaTorta, OnibusEscola, PacoteBolacha, Picole, arco, linhaLista, noBanco } from "./coisas-02n";

const [BIA, DAVI, RAVI, CORA, LEO, MEL, GUI, YUKI, BETO] = COLEGAS;
const ABERTO: Partial<World> = { pl0: [-0.79, -0.51, 0.34], pl1: [0.79, -0.51, 0.34] };
const cam = (p: V3, l: V3, fov: number, o: Partial<Cam> = {}): Cam => ({ p, l, fov, ...o });

// ================= o campeão =================
const CZ = -0.88, ALTO = 2.28, POLO_G: Partial<World> = { pl0: [-0.95, -0.15, 0.2], pl1: [0.95, -0.15, 0.2] };
/** mãos nos dois lados da pedra que está em `r` */
const naPedra = (r: V3, y = 0.1, x = 0.4): Partial<World> => ({ w0: [[r[0] - x, r[1] + y, r[2] + 0.02], 1], w1: [[r[0] + x, r[1] + y, r[2] + 0.02], 1], ...POLO_G });
const PedraNoAr: React.FC<{ c: Ctx; r: V3; rz?: number }> = ({ c, r, rz = 0 }) => <><EmbaixoDaPedra /><group position={r} rotation={[0, 0, rz]}><Pedra t={c.t} teia={0} /></group></>;
const UUU = { ...F.grito, o0: 0.55, o1: 0.55, la: 0.3, mo: 0.62, mr: 1, mw: 0.48, mc: -0.2, b0: 0.1, b1: 0.35, a0: -0.25, a1: -0.25, te: 0, li: 0.2 } as any;
const CONCHA = { m0: [-0.3, 0.36, 0.6], m1: [-0.3, 0.36, 0.6], h0: "aberta", h1: "aberta" } as any;

// b2n.1 · talco: a palma dele levanta uma nuvem do tamanho da turma
const PALMA = 0.33;
const p1 = (c: Ctx) => { const { tt } = c, k = cam([0.42, 0.98 + 0.03 * tt, 2.05 - 0.16 * tt], [-0.02, 1.3, -0.7], 43);
  const at = (u: number): { p: Pose; w: World } => ({ p: seq(u, [[0, P(F.sorriso, { m0: [0.25, 0.1, 0.62], m1: [0.25, 0.1, 0.62], h0: "aberta", h1: "aberta", np: 0.02, cp: -0.06, sh: 0.1 })], [0.14, P({ m0: [0.42, -0.02, 0.52], m1: [0.42, -0.02, 0.52] }), 0.12, "io"], [PALMA - 0.07, P(F.alegre, { m0: [-0.5, -0.4, 0.62], m1: [-0.5, -0.4, 0.62], mo: 0.35, sh: 0.35, np: 0.04 }), 0.06, "in"], [PALMA + 0.13, P(F.determinado, { mc: 0.8, m0: [-0.42, -0.42, 0.64], m1: [-0.42, -0.42, 0.64], np: 0.2, gy: -0.7, sh: 0.2, cp: 0.05 }), 0.16]]), w: { ...W(0, CZ, 0), pl0: [-0.9, -0.4, 0.2], pl1: [0.9, -0.4, 0.2] } }), d = tt - PALMA;
  return S(k, <><Cantina c={c} cam={k} semGil sem={[1, 3, 7]} gente={(_i, u) => (u > 0.4 ? P(F.esperanca, both([0.1, -0.2, 0.7])) : null)} />
    <V c={c} d={CAMPEAO} cam={k.p} q={1500} seed={3} vida={0.6} at={at} />
    {([[BETO, -1.02, -0.22, 1.35, 5], [LEO, 1.12, -0.3, -1.3, 7]] as [Def, number, number, number, number][]).map(([d1, x, z, ry, s], i) => <V key={i} c={c} d={d1} cam={k.p} q={760} seed={s} at={(u) => ({ p: seq(u, [[0, P(F.espanto, { np: -0.42, mo: 0.2, ...both([0.12, -0.7, 0.3], "solta") })], [PALMA + 0.05, P(F.susto, { np: -0.36, shk: 0, sweat: 0, sh: 0.6, ...both([0.3, 0.1, 0.5], "aberta") }), 0.08], [PALMA + 0.3, P(F.alegre, { np: -0.4, sh: 0.2, ...both([0.1, 0.05, 0.6], "punho") }), 0.14]]), w: { ...W(x, z, ry), ...ABERTO } })} />)}
    <Poeira p={[-0.12, 1.02, -0.2]} t={d} s={0.32} n={12} c="#ffffff" dur={0.95} dir={[-0.55, -0.06, 0.5]} abre={1.5} /><Poeira p={[0.12, 1.02, -0.2]} t={d} s={0.32} n={12} c="#ffffff" dur={0.95} dir={[0.55, -0.06, 0.5]} abre={1.5} /><Poeira p={[0.02, 0.98, -0.1]} t={d - 0.03} s={0.2} n={8} c="#fff7ee" dur={0.8} dir={[0.1, -0.1, 1.1]} abre={1.6} /><Ciscos p={[0, 1.2, 0.1]} s={[1.6, 1, 1]} t={c.t} n={d > 0 ? 90 : 0} k={0.022} c="#ffffff" op={0.7 * sm(0, 0.1, d)} /></>,
    { luz: <LuzCantina alvo={[0, 1.1, -0.6]} r={2.6} />, foco: [0, 1.5, -0.6], faixa: 1.3, boke: 1.8, ao: 0.2, tremor: tremor(tt, [[PALMA, 0.035]]) }); };

// b2n.1b · agacha, abraça, e sobe tudo: a pedra, o musgo, a lousinha e o pote
const SAI = 0.26;
const sobe = (u: number): V3 => { const t = u < SAI ? 0.006 * Math.sin(u * 70) : 0; return [t, kf(u, [[SAI, 0], [SAI + 0.08, 0.04, "out"], [SAI + 0.29, 0.66, "io"], [SAI + 0.38, 0.58, "io"], [SAI + 0.58, ALTO + 0.05, "io"], [SAI + 0.72, ALTO, "io"]]), kf(u, [[SAI + 0.36, 0.03], [SAI + 0.58, CZ + 0.04, "io"]])]; };
const RODINHA: [Def, number, number, number, number][] = [[BETO, -1.34, -0.1, 0.95, 5], [LEO, 1.42, -0.16, -0.95, 7], [YUKI, -1.78, -0.85, 1.4, 2], [MEL, 1.86, -0.95, -1.35, 4]];
const p1b = (c: Ctx) => { const { tt } = c, r = sobe(tt), k = cam([0.42 - 0.1 * tt, 0.56, 3.75], [0.02, mix(1.1, 1.62, ease("io", (tt - 0.3) / 0.6)), -0.6], 44);
  const at = (u: number): { p: Pose; w: World } => { const q = sobe(u); return { p: seq(u, [[0, P(F.determinado, { ag: 0.8, cp: 0.5, np: -0.24, h0: "aberta", h1: "aberta", sh: 0.2, f0: [0.34, 0, 0.1], f1: [0.34, 0, 0.1] })], [0.1, P(F.forca, { sh: 0.6, blush: 0.5, nr: 0.05 }), 0.08], [SAI + 0.04, P(F.forca, { ag: 0.18, cp: 0.05, np: 0, blush: 0.8 }), 0.24, "io"], [SAI + 0.3, P({ ag: 0.34 }), 0.1, "io"], [SAI + 0.42, P(F.forcaUm, { ag: 0.02, cp: -0.06, np: -0.1, sh: 0.9 }), 0.14], [SAI + 0.66, P(F.alegre, { mo: 0.5, np: -0.06, sh: 0.5, blush: 0.5 }), 0.12]]), w: { ...W(0.004 * Math.sin(u * 63) * sm(0.05, 0.2, u) * (1 - sm(0.9, 1.05, u)), CZ, 0), ...naPedra(q, mix(0.36, 0.1, sm(0.5, 1.6, q[1]))) } }; };
  return S(k, <><Cantina c={c} cam={k} semPedra semGil sem={[1, 3, 5, 7]} gente={(i, u) => (u > SAI + 0.1 + 0.03 * i ? P(F.espanto, { mo: 0.6, np: -0.25 }, both(i % 2 ? [0.5, 0.2, 0.4] : [0.1, 0.15, 0.6], "aberta")) : null)} /><PedraNoAr c={c} r={r} rz={0.03 * Math.sin(tt * 22) * (r[1] > 0.02 ? 1 : 0)} />
    <V c={c} d={CAMPEAO} cam={k.p} q={1200} seed={3} vida={0.4} at={at} />
    {RODINHA.map(([d1, x, z, ry, s], i) => <V key={i} c={c} d={d1} cam={k.p} q={600} lod={i > 1 ? 1 : 0} seed={s} at={(u) => ({ p: seq(u, [[0, P(F.alegre, { np: -0.1, ...both([0.1, 0.05, 0.6], "punho") })], [SAI + 0.12 + 0.05 * i, P(F.espanto, { mo: 0.55, np: -0.5, cp: -0.12, ...both(i % 2 ? [0.55, 0.3, 0.4] : [0.2, 0.42, 0.42], "aberta") }), 0.12]]), w: { ...W(x, z, ry), ...ABERTO } })} />)}
    <Eu c={c} cam={k.p} q={700} seed={6} at={(u) => ({ p: seq(u, [[0, P(F.desconfia, { np: -0.1, ny: 0.1, ...both(M.quadril, "punho") })], [SAI + 0.3, P(F.esperanca, { np: -0.42, mo: 0.18, ...both([0.08, -0.12, 0.6], "punho") }), 0.14]]), w: { ...W(1.02, 0.42, -2.35 + 0.5), ...ABERTO } })} />
    <Poeira p={[-0.3, 0.05, 0.3]} t={tt - SAI - 0.02} s={0.2} n={9} /><Poeira p={[0.34, 0.05, 0.28]} t={tt - SAI - 0.05} s={0.18} n={9} />{[0, 1, 2, 3, 4].map((i) => { const u = tt - SAI - 0.12 - 0.05 * i; return u > 0 && u < 0.7 ? <TM key={i} geo={GEO.sphL} c={i % 2 ? "#8b7bc0" : "#5fae5a"} p={[-0.3 + 0.15 * i, Math.max(0.03, r[1] * 0.5 + 0.2 - 3.6 * u * u), 0.24 + 0.1 * rnd(i)]} s={0.035 + 0.02 * rnd(i * 3)} /> : null; })}</>,
    { luz: <LuzCantina alvo={[0, 1.2, -0.5]} r={3.2} facho={0.55} />, foco: [0, 1.4, -0.5], faixa: 2.2, boke: 1.4, ao: 0.2, tremor: tremor(tt, [[SAI + 0.05, 0.03], [SAI + 0.6, 0.025]]) }); };

// b2n.2 · lá no alto, a tampa continua fechada
const BATE1 = 0.4, BATE2 = 0.66, CIN: V3 = [0.02, 0.98, CZ + 0.5];
const p2 = (c: Ctx) => { const { tt } = c, k = cam([0.3, 1.0, 2.34 - 0.1 * tt], [0.02, 1.84, CZ], 48), r = (u: number): V3 => [0.008 * Math.sin(u * 31), ALTO - 0.05 * sm(0.5, 0.95, u) + 0.004 * Math.sin(u * 40), CZ + 0.04];
  const at = (u: number): { p: Pose; w: World } => ({ p: seq(u, [[0, P(F.alegre, { mo: 0.45, sh: 0.55, blush: 0.4, np: -0.02, h0: "aberta", h1: "aberta", f0: [0.3, 0, 0], f1: [0.3, 0, 0] })], [0.16, P(F.espanto, { o0: 1.1, o1: 1.1, gy: 1, np: -0.3, mo: 0.12, mw: 0.4, mc: 0.6, mr: 0.4 }), 0.12], [0.46, P(F.murcha, { o0: 0.85, o1: 0.85, gy: 0.2, np: -0.02, mc: -0.5, mr: 0, mo: 0, a0: 0.85, a1: 0.85 }), 0.3, "io"], [0.72, P(F.triste, { tears: 0, np: 0.12, gy: -0.5, nr: 0.05, sh: 0.3 }), 0.2, "io"]]), w: { ...W(0, CZ, 0), ...naPedra(r(u)) } });
  const vaia = (i: number, u: number) => Math.sin(u * 9 + i * 1.9);
  return S(k, <><Cantina c={c} cam={k} semPedra semGil sem={[1, 3, 5, 7]} gente={(i, u) => P(UUU, CONCHA, { np: -0.2 + 0.04 * vaia(i, u) })} /><PedraNoAr c={c} r={r(tt)} />
    <V c={c} d={CAMPEAO} cam={k.p} q={1700} seed={9} vida={0.4} at={at} />
    {([[BETO, -0.98, 0.02, 1.72, 5], [LEO, 1.06, 0.0, -1.72, 7], [YUKI, -1.62, -0.55, 1.5, 2], [MEL, 1.7, -0.62, -1.5, 4]] as typeof RODINHA).map(([d1, x, z, ry, s], i) => <V key={i} c={c} d={d1} cam={k.p} q={800} lod={i > 1 ? 1 : 0} seed={s} at={(u) => ({ p: P0(UUU, CONCHA, { np: -0.3 + 0.05 * vaia(i, u), cp: -0.06 + 0.05 * vaia(i, u), y: 0.015 * Math.abs(vaia(i, u * 1.3)) }), w: { ...W(x, z, ry), ...ABERTO } })} />)}
    {tt > 0.12 ? <BolinhaPapel p={arco([0.95, 1.2, 0.1], [CIN[0] + 0.12, CIN[1], CIN[2]], tt - 0.12, BATE1 - 0.12)} g={Math.min(tt, BATE1) + 0.3 * Math.max(0, tt - BATE1)} /> : null}{tt > 0.34 ? <AzeitonaPano p={arco([-0.9, 1.2, 0.1], CIN, tt - 0.34, BATE2 - 0.34, 0.42)} g={tt} aperta={Math.max(0, 1 - Math.abs(tt - BATE2) / 0.05)} /> : null}</>,
    { luz: <LuzCantina alvo={[0, 1.4, -0.6]} r={2.8} facho={0.55} />, foco: [0, 1.7, CZ + 0.2], faixa: 1.0, boke: 2, ao: 0.16 }); };

// b2n.2b · o chão com um cuidado enorme; e um menino que não vaiou
const TOCA = 0.42;
const p2b = (c: Ctx) => { const { tt } = c, k = cam([0.36, 1.0, 1.95 - 0.08 * tt], [0.1, 1.02, -0.5], 42), r = (u: number): V3 => [0, 0.34 * (1 - ease("out", u / TOCA)) ** 1.0, 0.0];
  const at = (u: number): { p: Pose; w: World } => ({ p: seq(u, [[0, P(F.triste, { tears: 0, ag: 0.72, cp: 0.56, np: 0.1, gy: -0.7, sh: 0.2, h0: "aberta", h1: "aberta", f0: [0.36, 0, 0.1], f1: [0.36, 0, 0.1] })], [0.08, P({ ag: 0.86, cp: 0.7 }), 0.3, "io"], [TOCA + 0.04, P(F.triste, { tears: 0.25, np: 0.02, gy: -0.1, gx: 0.3, nr: 0.08, mc: -0.55 }), 0.2, "io"]]), w: { ...W(0, CZ + 0.02, 0), ...naPedra(r(u), 0.36) } });
  return S(k, <><Cantina c={c} cam={k} semPedra semGil sem={[1, 3, 5, 7]} gente={(i) => (i % 3 ? P(F.murcha, { np: 0.1 }) : P(UUU, CONCHA))} /><PedraNoAr c={c} r={r(tt)} />
    <V c={c} d={CAMPEAO} cam={k.p} q={1700} seed={9} vida={0.4} at={at} />
    <Eu c={c} cam={k.p} q={1100} seed={6} at={(u) => { const b = Math.abs(Math.sin(PI * (u * 3.2 + 0.15))); return { p: P0(F.sorriso, { o0: 0.9, o1: 0.9, np: -0.22, ny: 0.1, nr: 0.1, m0: [-0.36 + 0.22 * b, -0.02, 0.6], m1: [-0.36 + 0.22 * b, -0.02, 0.6], h0: "aberta", h1: "aberta" }), w: { ...W(1.0, -0.34, -1.15), ...ABERTO } }; }} />
    <V c={c} d={BETO} cam={k.p} q={800} seed={5} at={(u) => ({ p: seq(u, [[0, P(UUU, CONCHA, { np: -0.1 })], [0.3, P(F.vergonha, { np: 0.12, blush: 0.6, ...both([0.06, -0.62, 0.34], "solta") }), 0.24]]), w: { ...W(-1.05, -0.2, 1.35), ...ABERTO } })} />
    <Poeira p={[0.3, 0.04, 0.3]} t={tt - TOCA} s={0.08} n={6} /><Poeira p={[-0.3, 0.04, 0.3]} t={tt - TOCA} s={0.08} n={6} /></>,
    { luz: <LuzCantina alvo={[0, 0.9, -0.5]} r={2.4} />, foco: [0.05, 1.2, -0.6], faixa: 1.1, boke: 1.9, ao: 0.18 }); };

// ================= a escola onde nada abre =================
/** o compasso do puxão, igual para todo mundo: 0 solto … 1 puxando */
const puxa = (t: number) => { const f = (((t - 50.64) / 0.42) % 1 + 1) % 1; return sm(0, 0.24, f) * (1 - sm(0.5, 0.95, f)); };
const FORCINHA = { ...F.forca, vein: 0 } as any;
const p3 = (c: Ctx) => { const { t, tt } = c, k = cam([1.12 - 0.12 * tt, 1.24, 2.5], [-2.7, 0.72, 1.18], 45), q = puxa(t), HX = -0.822;
  const bia = (u: number): { p: Pose; w: World } => { const e = puxa(t - tt + u); return { p: P0(e > 0.5 ? F.forca : FORCINHA, { pit: -0.6 - 0.1 * e, np: 0.3 - 0.35 * e, h0: "punho", h1: "punho", p0: -0.9, p1: -0.9, k0: 0.5, k1: 0.5, sh: 0.5, vein: 0, blush: 0.4 }), w: { pos: [HX, 0.36, 0.3 + 0.04 * e], ry: PI, wf0: [[HX + 0.13, 0.58, 0.35], 1], wf1: [[HX - 0.13, 0.52, 0.35], 1], w0: [[HX + 0.03, 0.93, 0.33 + 0.015 * e], 1], w1: [[HX - 0.02, 0.86, 0.33 + 0.015 * e], 1] } }; };
  const DX = -2.05, DZ = 2.7, ravi = (u: number): { p: Pose; w: World } => { const e = puxa(t - tt + u); return { p: P0(FORCINHA, { np: 0.62 - 0.42 * e, cp: 0.42 - 0.3 * e, te: 1, mo: 0.32, h0: "punho", h1: "punho", nr: 0.1 * Math.sin(u * 7) }), w: { pos: [DX, -0.2, DZ], ry: PI / 2 - 0.35, wf0: [[DX + 0.4, 0.08, DZ + 0.38], 1], wf1: [[DX + 0.56, 0.08, DZ - 0.06], 1], w0: [[DX + 0.4, 0.36, DZ + 0.3], 1], w1: [[DX + 0.5, 0.36, DZ + 0.02], 1], ...ABERTO } }; }, sr = ravi(tt), jr = solve(RAVI, sr.p, sr.w), boca = naCabeca(RAVI, jr, [0, -0.2, 0.5]), MO: V3 = [DX + 0.46, 0.02, DZ + 0.17];
  const cabo = 0.09 * Math.sin(((t - 50.64) / 0.84) * 2 * PI), CX = -3.45, CMZ = 1.75, par = (s: 1 | -1) => (u: number): { p: Pose; w: World } => { const e = 0.09 * Math.sin(((t - tt + u - 50.64) / 0.84) * 2 * PI) * s, g = e > 0 ? 0 : 1; return { p: P0(g ? F.forca : F.furia, { pit: -0.2 - 0.9 * Math.max(0, -e), cp: 0.1, h0: "punho", h1: "punho", sh: 0.4, vein: 0, np: 0.1, f0: [0.3, 0, 0.12], f1: [0.3, 0, -0.1] }), w: { ...W(CX, CMZ - s * 0.44 + s * e, s > 0 ? 0 : PI), w0: [[CX - s * 0.06, 0.66, CMZ - s * 0.16 + s * e], 1], w1: [[CX + s * 0.06, 0.6, CMZ - s * 0.16 + s * e], 1], ...ABERTO } }; };
  const GX = -5.0, GZ = 1.3, UX = GX + 0.42;
  return S(k, <><CorredorBanho t={t} cam={k.p} janelas dentro={false} semBand vivo={null} />
    <V c={c} d={BIA} cam={k.p} q={900} seed={3} vida={0.4} at={bia} />
    <V c={c} d={RAVI} cam={k.p} q={900} seed={5} vida={0.4} at={ravi} /><group position={MO} rotation={[0.25 * q, PI / 2 - 0.35, 0.1 * q]}><group scale={0.86}><MochilaPendurada c="#4d8df0" i={3} /></group></group><Seg a={boca} b={[MO[0] - 0.03, 0.37, MO[2]]} r={0.011} c="#ffd23f" ol={0.5} />
    {([[CORA, 1, 2], [GUI, -1, 8]] as [Def, 1 | -1, number][]).map(([d1, s, sd]) => <V key={sd} c={c} d={d1} cam={k.p} q={600} seed={sd} vida={0.4} at={par(s)} />)}<PacoteBolacha p={[CX, 0.63, CMZ + cabo]} estica={0.4 + 0.5 * Math.abs(cabo) / 0.09} r={[0.1 * Math.sin(t * 8), 0, 0]} />
    <Gil c={c} cam={k.p} q={640} seed={4} at={(u) => { const e = puxa(t - tt + u); return { p: P0(F.tedio, { np: 0.2, gy: -0.3, h0: "punho", h1: "punho", sh: 0.12 + 0.3 * e, bags: 0.6 }), w: { ...W(GX, GZ, PI / 2), w0: [[UX, 0.99, GZ + 0.03], 1], w1: [[UX - 0.01, 1.22 - 0.05 * e, GZ - 0.02], 1], ...ABERTO } }; }} /><GuardaChuva p={[UX + 0.04, 0.86, GZ]} r={[0, 0, -0.08]} s={0.95} k={0} abre={0.02 + 0.03 * q} /></>,
    { luz: <LuzCorredor alvo={[-2.0, 0.7, 1.6]} r={3.6} dir={[0.35, 0.95, 0.85]} />, foco: [-1.9, 0.8, 1.6], faixa: 3.4, boke: 1.1, ao: 0.2 }); };

// ================= a tampa do ônibus =================
const ON0 = 52.2, TR = 0.27, DG = 1.25, G0 = 5.7, LX = 0.48, LZ = -3.345, LY = 1.745;
/** a rosca anda em puxadas: gira enquanto a mão segura, para enquanto ela volta */
const volta = (t: number) => { const n = Math.max(0, (t - ON0) / TR), k = Math.floor(n), f = n - k; return { g: G0 + DG * (k + ease("io", cl(f / 0.66))), h: f < 0.66 ? mix(0.5, -0.5, ease("io", f / 0.66)) : mix(-0.5, 0.5, ease("io", (f - 0.66) / 0.34)), solta: f < 0.66 ? 0 : Math.sin(PI * cl((f - 0.66) / 0.34)) }; };
const desceT = (t: number) => (volta(t).g / (2 * PI)) * 0.2;
/** a Lia em pé no encosto, de meia, cantarolando */
const liaGira = (t0: number, k: any[]) => (u: number): { p: Pose; w: World } => { const v = volta(t0 + u), d = desceT(t0 + u), baixa = sm(0.2, 0.56, d), a = (s: number) => PI / 2 + s * 0.4 + v.h * 1.0; return { p: { ...seq(u, [[0, P(F.sorriso, { h0: "aberta", h1: "aberta", sh: 0.45, np: -0.2, ny: 0.3 })], ...k]), ag: mix(0.2, 0.62, baixa), cp: mix(0.06, 0.34, baixa), pit: 0.1, cy: -0.1 * v.h }, w: { pos: [LX, LY, LZ], ry: -PI / 2 + 0.36, w0: [naTampa(NO_TETO, d, a(1), 0.05 * v.solta), 1], w1: [naTampa(NO_TETO, d, a(-1), 0.05 * v.solta), 1], al0: 1.85, al1: 1.85, pl0: [-0.55, -1, 0.05], pl1: [0.55, -1, 0.05] } }; };
const LiaBus: React.FC<{ c: Ctx; k: Cam; q: number; ks: any[] }> = ({ c, k, q, ks }) => <V c={c} d={LIA} cam={k.p} q={q} seed={3} vida={0.5} at={liaGira(c.t - c.tt, ks)} pes={[<Meia key={0} />, <Meia key={1} c="#ff7fae" />]} />;
/** os tênis dela, um do lado do outro no banco: quem sobe no encosto tira o tênis */
const TenisNoBanco: React.FC = () => <group position={[0.52, 1.1, -2.98]} rotation={[0, 0.25, 0]}>{[-1, 1].map((s) => <group key={s} position={[s * 0.052, 0.04, 0.02 * s]} scale={LIA.k}><Tenis d={LIA} lod={0} pe={s as 1} /></group>)}</group>;
const Passageiros: React.FC<{ c: Ctx; k: Cam; quem: number[] }> = ({ c, k, quem }) => { const d = desceT(c.t), foge = sm(0.24, 0.5, d), T0 = c.t - c.tt; const G: [Def, World, (u: number) => Pose, number][] = [
  [DAVI, { ...noBanco(DAVI, 1, -1, 1, 0.1, c.t), pos: [-0.6 - 0.14 * foge, noBanco(DAVI, 1, -1, 1).pos[1], noBanco(DAVI, 1, -1, 1).pos[2]] }, () => P0(F.tedio, { rol: 0, cr: -0.34 * foge, nr: -0.2 * foge, np: 0.3, gy: -0.5, m0: [-0.2, -0.3, 0.6], m1: [-0.2, -0.3, 0.6] }), 2],
  [CORA, noBanco(CORA, 0, 1, 0, 0.2, c.t), (u) => P0(F.sorriso, { ny: 0.5, np: 0.02, nr: 0.06 * Math.sin((T0 + u) * 3), ...both([0, -0.6, 0.45], "solta") }), 4],
  [BETO, noBanco(BETO, 2, 1, 1, 0, c.t), (u) => P0(F.prosa, { np: -0.1, ny: -0.4, nr: 0.05 * Math.sin((T0 + u) * 5), m1: [0.3, 0.1, 0.6], h1: "aberta" }), 6],
  [RAVI, noBanco(RAVI, 2, -1, 1, 0, c.t), (u) => P0(F.dormindo, { np: 0.1 + 0.05 * Math.sin((T0 + u) * 2.2), nr: 0.4, ...both([0, -0.6, 0.45], "solta") }), 8]];
  return <>{G.map(([d1, w, p, s], i) => (quem.includes(i) ? <V key={i} c={c} d={d1} cam={k.p} q={i < 2 ? 800 : 512} lod={i < 2 ? 0 : 1} seed={s} at={(u) => ({ p: p(u), w: { ...w, ...ABERTO } })} /> : null))}</>; };
// b2n.4 · quase no teto: a tampa do pote, do tamanho de uma roda
const p4 = (c: Ctx) => { const { t, tt } = c, v = volta(t), k = cam([0.12, 2.3 - 0.05 * tt, -2.06], [0.17, 2.3 - 0.06 * tt, -3.27], 50, { near: 0.02 });
  return S(k, <OnibusEscola t={t}><TampaOnibus p={NO_TETO} gira={v.g} /><PlacaSaida p={[0.0, 2.5, -4.22]} /><TenisNoBanco /><LiaBus c={c} k={k} q={1700} ks={[[0.5, P({ np: -0.1, ny: 0.42, gx: 0.4, nr: 0.1, mv: 0.4 }), 0.2], [1.02, P(F.alegre, { mo: 0.3, nr: -0.08, ny: 0.3 }), 0.16]]} /><Passageiros c={c} k={k} quem={[2, 3]} /></OnibusEscola>,
    { luz: <LuzOnibus />, foco: [0.2, 2.35, -3.2], faixa: 0.9, boke: 1.6, ao: 0.16 }); };
// b2n.4b · meio metro de rosca, e ela continua
const p4b = (c: Ctx) => { const { t, tt } = c, v = volta(t), k = cam([-0.16, 1.74, -0.98 - 0.1 * tt], [0.1, 1.98, -3.3], 51, { near: 0.02 });
  return S(k, <OnibusEscola t={t}><TampaOnibus p={NO_TETO} gira={v.g} /><PlacaSaida p={[0.0, 2.5, -4.22]} /><TenisNoBanco /><LiaBus c={c} k={k} q={1100} ks={[[0, P({ mv: 0.5, nr: 0.12, gx: 0.2, np: 0.05 })], [0.45, P(F.alegre, { mo: 0.3, nr: -0.12, np: 0.1 }), 0.18], [0.95, P(F.sorriso, { nr: 0.1, ny: 0.55, gx: 0.7, np: 0.06 }), 0.18]]} /><Passageiros c={c} k={k} quem={[0, 1, 2, 3]} /></OnibusEscola>,
    { luz: <LuzOnibus />, foco: [0.1, 2.1, -3.2], faixa: 1.6, boke: 1.3, ao: 0.18 }); };

// ================= a porta =================
const PICOLE: Def = { ...crianca(MEL, 0.72), id: "mel-picole", top: "#ffd23f", topD: "#e39a1c", legs: "#4fb4ff" } as Def;
/** ponto na folha da porta: `x` da dobradiça, `y`, com ela aberta `ab` */
const naFolha = (ab: number, x: number, y: number, dz = 0.09): V3 => { const z = 0.02 + dz; return [-0.65 + x * Math.cos(ab) + z * Math.sin(ab), y, -0.06 - x * Math.sin(ab) + z * Math.cos(ab)]; };
const EMP = 1.06, abreP = (u: number) => kf(u, [[EMP, 0], [EMP + 0.3, 1.32, "out"], [1.76, 1.3], [2.06, 0.86, "in"], [2.3, 0, "in"]]);
const linha = (u: number, L: [number, number, number][]): V3 => { let i = 0; while (i + 2 < L.length && u >= L[i + 1][0]) i++; const [a, x0, z0] = L[i], [b, x1, z1] = L[i + 1], k = ease("io", cl((u - a) / (b - a))); return [mix(x0, x1, k), 0, mix(z0, z1, k)]; };
const CAM5 = (u: number) => cam([1.42 - 0.12 * u, 0.86, 3.0 - 0.06 * u], [0.13, 0.71, 0.08], 36);
const p5 = (c: Ctx) => { const { tt } = c, k = CAM5(tt), ab = abreP(tt), VE = 0.6, OLHA = 1.3, VAI = 1.62;
  // a pequena: vem da direita, empurra com uma mão, some lá dentro
  const passoP = (u: number): V3 => { const L: [number, number, number][] = [[0.42, 2.0, 0.95], [0.98, 0.52, 0.42], [1.2, 0.42, 0.24], [1.75, 0.3, -1.6], [2.4, 0.1, -3.2]]; return linha(u, L); };
  const pic = (u: number): { p: Pose; w: World } => { const p = passoP(u), an = u < 0.98 ? 1 : u > 1.2 ? 1 : 0.25, ry = kf(u, [[0.9, -1.15], [1.08, -PI + 0.15, "io"]]), e = sm(EMP - 0.12, EMP, u) * (1 - sm(EMP + 0.26, EMP + 0.36, u)), b = anda(u * 17, 0.62 * an), lambe = Math.sin(u * 8); return { p: { ...P0(F.sorriso, b, { o0: 0.9, o1: 0.9, m1: [-0.12, 0.2 + 0.03 * lambe, 0.62], h1: "punho", h0: "aberta", np: 0.02, ny: u < 0.98 ? 0.35 : 0, mo: u < 0.98 ? 0.18 : 0 }) }, w: { pos: p, ry, w0: [naFolha(abreP(u), 1.1, 0.42), e], ...ABERTO } }; };
  // ele: empurra de costas; vê; dá licença; olha para nós; entra no último palmo
  const eu = (u: number): { p: Pose; w: World } => { const f = 1 - sm(VE - 0.04, VE + 0.06, u), r = corre(u * 20, 0.85), pos = u < VAI ? linha(u, [[VE + 0.04, 0.1, 0.63], [VE + 0.34, -0.42, 0.44]]) : linha(u, [[VAI, -0.42, 0.44], [1.84, 0.4, 0.22], [2.1, 0.44, -1.0], [2.34, 0.2, -1.9]]), an = sm(VAI, VAI + 0.05, u);
    const p = seq(u, [[0, P(F.forca, { vein: 0, blush: 0.6, np: 0.1, sh: 0.6, h0: "aberta", h1: "aberta", pit: -0.6, cp: 0.2, ag: 0.12 })], [0.3, P(F.forcaUm, { nr: 0.12, blush: 0.7 }), 0.1], [VE, P(F.espanto, { o0: 1.02, o1: 1.02, mo: 0, mr: 0, mc: 0.2, es: 1, ny: 0.62, np: 0.06, gx: 0.6, pit: 0, cp: 0, sh: 0.2, nr: 0, blush: 0.3 }), 0.12], [VE + 0.2, P(F.sorriso, { ny: 0.5, gx: 0.6, np: 0.1, m0: [0.02, -0.72, -0.34], m1: [0.02, -0.72, -0.34], h0: "solta", h1: "solta" }), 0.14], [EMP + 0.06, P(F.prosa, { ny: 0.3, gx: 0.6, np: 0 }), 0.12], [OLHA, P(F.sagaz, { ny: -0.12, gx: 0.25, gy: 0.05, np: 0.05, nr: 0.1, mc: 0.75 }), 0.12], [VAI, P(F.sagaz, { cy: 0, sh: 0.5, sq: 0.04, nr: 0.02, m0: [-0.02, -0.7, 0.3], m1: [-0.02, -0.7, 0.3], h0: "aberta", h1: "aberta", ny: 0.5 }), 0.12]]);
    const a = anda(u * 24, 0.5), corpo = f > 0.02 ? { f0: r.f0!.map((q, i) => q * f + (i === 2 ? 0.34 * f : 0)) as V3, f1: r.f1!.map((q, i) => q * f + (i === 2 ? 0.34 * f : 0)) as V3, p0: r.p0! * f, p1: r.p1! * f, x: 0.012 * f * Math.sin(u * 60) } : an > 0.02 ? { f0: a.f0, f1: a.f1, p0: a.p0, p1: a.p1, bob: a.bob } : {};
    return { p: { ...p, ...corpo } as Pose, w: { pos, ry: kf(u, [[VE, 0], [VE + 0.25, 0.3, "io"], [VAI, 0.3], [VAI + 0.2, 0.75, "io"], [VAI + 0.36, -0.95, "io"]]), w0: [[pos[0] - 0.3, 0.42, 0.1], f], w1: [[pos[0] + 0.3, 0.42, 0.1], f], ...ABERTO } }; }, s = eu(tt), sp = pic(tt);
  return S(k, <Entrada t={c.t} abre={ab} treme={tt < VE ? 0.003 * Math.sin(tt * 55) : 0}>
    {tt < 2.36 ? <><Eu c={c} cam={k.p} q={1500} seed={8} vida={0.5} at={eu} /><MochilaTorta d={HEROI} s={{ p: { ...s.p, tu: TU }, w: s.w }} t={c.t} seed={8} vida={0.5} bal={0.16 * Math.sin(tt * 20) * (1 - sm(VE, VE + 0.4, tt)) + 0.1 * Math.sin(tt * 9)} /></> : null}
    {tt > 0.4 && tt < 2.3 ? <><V c={c} d={PICOLE} cam={k.p} q={1000} seed={4} at={pic} /><NaMao d={PICOLE} s={sp} i={1} t={c.t} seed={4} dy={0.0} r={[-0.25, 0, 0.12]}><Picole s={0.95} /></NaMao></> : null}
    {[0.05, 0.2, 0.34, 0.48].map((a, i) => <Poeira key={i} p={[0.05 + 0.12 * (i % 2), 0.02, 0.85]} t={tt - a} s={0.1} dir={[0, 0.1, 0.5]} />)}<Poeira p={[0.35, 0.02, 0.1]} t={tt - 2.3} s={0.1} dir={[0, 0.1, 0.5]} /></Entrada>,
    { luz: <Sol alvo={k.l} r={3} dir={[-0.55, 0.9, 0.75]} />, foco: [0.1, 0.8, 0.35], faixa: 1.6, boke: 1.4, ao: 0.14, vin: 0.2, tremor: tremor(tt, [[2.3, 0.03]]) }); };

// ================= a chamada =================
const CIMA = { m1: [0.24, 0.94, 0.08], h1: "aberta" } as any, ESPERA = { m1: [0.34, 0.24, 0.42], h1: "aberta" } as any;
const mira = (n: V3) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...n), new THREE.Vector3(), new THREE.Vector3(0, 1, 0)));
const [EX, EZ] = LUGAR(DELE);
/** o professor com a prancheta: `L` = centro dela no mundo, `n` = para onde a folha olha. A caneta risca a linha `lin` */
const GilLe: React.FC<{ c: Ctx; k: Cam; q: number; pos: V3; ry: number; L: V3; n: V3; lin: (u: number) => number; pula?: number; /** a prancheta fica do lado direito dele */ esp?: boolean }> = ({ c, k, q, pos, ry, L, n, lin, pula = -1, esp }) => { const E = esp ? -1 : 1, Q = mira(n), pt = (x: number, y: number, z: number): V3 => { const a = new THREE.Vector3(x, y, z).applyQuaternion(Q); return [L[0] + a.x, L[1] + a.y, L[2] + a.z]; }, li = lin(c.tt), pena = (u: number): V3 => pt(0.085 * E, linhaLista(lin(u)) + 0.006 * Math.sin(u * 40), 0.004), a = pena(c.tt), b = pt(0.15 * E, linhaLista(li) - 0.06, 0.12);
  return (<><Gil c={c} cam={k.p} q={q} seed={4} at={(u) => ({ p: P0(F.tedio, { np: 0.34, gy: -0.7, ny: 0.12, h0: "pinca", h1: "pinca", sh: 0.05, nr: 0.03 * Math.sin(u * 3) }), w: { pos, ry, [esp ? "w0" : "w1"]: [pt(-0.13 * E, -0.12, -0.035), 1], [esp ? "w1" : "w0"]: [pt(0.17 * E, linhaLista(lin(u)) - 0.1, 0.13), 1], ...ABERTO } })} /><Lista p={L} q={Q} feito={Math.ceil(li)} pula={pula} /><Seg a={a} b={b} r={0.009} c="#2f6fe0" /></>); };
// b2n.6 · as mãos sobem como tecla de piano
const ORD = [0, 1, 2, 3, 4, 5], TOCA0 = 0.1, NOTA = 0.13;
const nota = (i: number) => { const k = ORD.indexOf(i); return k < 0 ? 99 : TOCA0 + NOTA * k; };
const p6 = (c: Ctx) => { const { tt } = c, k = cam([0.12 - 0.08 * tt, 1.72, -4.12], [-0.3 - 0.12 * tt, 0.98, 0.4], 50);
  return S(k, <><Sala t={c.t} fora={<Fora t={c.t} />} semFrente semMesa semOsso />
    <Turma c={c} cam={k} sem={[]} lod={1} q={420} at={(i, x) => seq(x, [[0, P(CARA_DE_AULA(i), NA_MESA, { np: 0.02 })], [nota(i), P(F.alegre, CIMA, { m0: NA_MESA.m0, nr: 0.08, np: -0.06, y: 0.03 }), 0.12], [nota(i) + 0.46, P(F.sorriso, NA_MESA, { nr: 0, y: 0 }), 0.18]])} />
    <Eu c={c} cam={k.p} q={760} seed={2} at={(u) => ({ p: seq(u, [[0, P(F.sorriso, NA_MESA, { gx: 0.5, np: 0.02 })], [0.75, P(F.esperanca, { gx: 0, np: -0.04 }), 0.16], [0.86, P(F.alegre, ESPERA, { o0: 1, o1: 1, fe: 0, mo: 0.2 }), 0.2]]), w: { ...senta(EX, EZ, PI, { t: c.t }), ...ABERTO } })} />
    <GilLe c={c} k={k} q={640} esp pos={[1.02, 0.18, -3.0]} ry={-0.12} L={[0.42, 1.36, -2.7]} n={[-0.16, 0.62, -1]} lin={(u) => { const n = Math.max(0, (u - TOCA0) / NOTA); return Math.min(6, Math.floor(n) + ease("io", cl(((n % 1) - 0.6) / 0.4))); }} /></>,
    { luz: luzSala([-0.4, 0.9, 0], 4.6, "turma"), foco: [-0.6, 0.9, -0.4], faixa: 3.4, boke: 1.1, ao: 0.18 }); };
// b2n.6b · a caneta passa, e quem levanta a mão é o de trás
const PASSA = 0.4, ATRAS = 0.56;
const p6b = (c: Ctx) => { const { tt } = c, k = cam([-0.55, 1.32, -1.12 + 0.05 * tt], [-1.68, 1.1, 1.0], 37);
  return S(k, <><Sala t={c.t} fora={<Fora t={c.t} />} semFrente semMesa semOsso />
    <Turma c={c} cam={k} sem={[0, 1, 2, 3, 4]} lod={1} q={512} at={(i, x) => (i === 11 ? seq(x, [[0, P(F.neutro, NA_MESA, { np: 0.05 })], [ATRAS, P(F.alegre, CIMA, { m0: NA_MESA.m0, mo: 0.5, np: -0.08, nr: -0.08, y: 0.04 }), 0.12], [ATRAS + 0.55, P(F.sorriso, { np: 0 }), 0.16]]) : P0(CARA_DE_AULA(i), NA_MESA, { np: 0.04 + 0.03 * Math.sin(x * 3 + i), ny: i === 7 ? 0.4 : 0 }))} />
    <Eu c={c} cam={k.p} q={1600} seed={7} vida={0.7} at={(u) => ({ p: seq(u, [[0, P(F.alegre, ESPERA, { o0: 1.05, o1: 1.05, fe: 0, mo: 0.22, m0: NA_MESA.m0, h0: "solta", np: -0.06, gy: 0.4, gx: 0.3, b0: 0.6, b1: 0.6 })], [PASSA, P({ m1: [0.34, 0.4, 0.36], np: -0.1, mo: 0.3 }), 0.12], [ATRAS + 0.04, P(F.desconfia, { o0: 0.95, o1: 0.95, mc: 0.35, gx: -0.8, gy: 0.1, ny: -0.12, np: -0.02, mo: 0, b0: 0.2, b1: 0.6 }), 0.14], [ATRAS + 0.44, P(F.prosa, { o0: 0.8, o1: 0.8, gx: 0.35, gy: 0.35, ny: 0.06, mc: 0.3, m1: [0.35, 0.3, 0.38] }), 0.18]]), w: { ...senta(EX, EZ, PI, { t: c.t }), ...ABERTO } })} />
    <GilLe c={c} k={k} q={640} pos={[-1.62, 0.02, -0.66]} ry={-0.1} L={[-1.2, 1.14, -0.44]} n={[0.25, 1, -0.7]} pula={6} lin={(u) => 6 + ease("io", cl((u - PASSA + 0.08) / 0.1)) + ease("io", cl((u - ATRAS - 0.1) / 0.12)) * 0.12} /></>,
    { luz: luzSala([EX, 0.9, EZ - 0.2], 2.8, "turma"), foco: [EX, 1.15, EZ - 0.2], faixa: 0.8, boke: 2, ao: 0.12 }); };
// b2n.7 · «presente». A mão fica no ar, fecha e gira uma tampa que ainda não está lá
const FALA: [number, number] = [60.9, 61.42];
const p7 = (c: Ctx) => { const { tt } = c, k = cam([-1.32, 1.24, -1.02 + 0.13 * ease("io", tt / 2.2)], [-1.98, 1.08, EZ], 38.5), PEGA = 1.62;
  const torce = (u: number) => 0.45 * Math.sin((u - PEGA - 0.1) * 8.5) * sm(PEGA + 0.12, PEGA + 0.3, u);
  const eu = (u: number): { p: Pose; w: World } => ({ p: { ...seq(u, [[0, P(F.prosa, ESPERA, { o0: 0.82, o1: 0.82, m0: NA_MESA.m0, h0: "solta", mc: 0.12, ms: 0.3, gx: 0.3, gy: 0.3, np: 0, b0: 0, b1: 0.35, tu: TU })], [0.3, P({ gx: -0.35, gy: -0.1, o0: 0.7, o1: 0.7, nr: 0.05 }), 0.12], [0.46, P(F.sagaz, CIMA, { o0: 0.95, o1: 0.95, fg: 0, gx: 0.25, gy: 0.25, np: -0.06, nr: -0.06, mc: 0.55, y: 0.03, tu: 0.6 }), 0.18], [1.06, P(F.sorriso, { o0: 0.72, o1: 0.72, ms: 0.95, mc: 0.72, mw: 0.52, b1: 0.6, b0: 0.05, gx: 0.15, gy: 0, nr: 0.07, np: 0 }), 0.18], [PEGA, P(F.sagaz, { o0: 0.66, o1: 0.7, fg: 0.4, mc: 0.62, m1: [0.5, 0.42, 0.52], h1: "punho", gx: 0.5, gy: -0.05, nr: 0.1, y: 0 }), 0.24, "io"]]), w1: torce(u) }, w: { ...senta(EX, EZ, PI, { t: c.t }), ...ABERTO } });
  return S(k, <><Sala t={c.t} fora={<Fora t={c.t} />} semFrente semMesa semOsso />
    <Turma c={c} cam={k} sem={[0, 1, 2, 3, 4, 10]} lod={1} q={420} at={(i, x) => P0(CARA_DE_AULA(i), NA_MESA, { np: 0.05 + 0.03 * Math.sin(x * 3 + i) })} />
    {(() => { const w = { ...senta(-3.5, 2.4, PI - 0.45, { t: c.t }), ...ABERTO }, at = (u: number) => ({ p: seq(u, [[0, P(F.tedio, { np: 0.05, m1: [-0.34, 0.12, 0.6], h1: "punho", m0: NA_MESA.m0, mw: 0.3 })], [0.62, P(F.espanto, { o0: 1.05, o1: 1.05, mo: 0.06, mw: 0.25, ny: -0.25, gx: -0.5 }), 0.14], [1.4, P(F.sagaz, { ny: -0.25, gx: -0.5, mc: 0.5 }), 0.2]]), w }); return <><Carteira p={[-3.5, 0, 2.4]} ry={PI - 0.45} i={10} /><V c={c} d={DUDA} cam={k.p} q={800} seed={6} at={at} /><NaMao d={DUDA} s={at(tt)} i={1} t={c.t} seed={6} dy={0.05}><Suco s={1.05} /></NaMao></>; })()}
    <Eu c={c} cam={k.p} q={2048} seed={11} vida={0.8} diz={FALA} at={(u) => ({ p: { ...seq(u, [[0, P(F.prosa, ESPERA, { o0: 0.82, o1: 0.82, m0: NA_MESA.m0, h0: "solta", mc: 0.12, ms: 0.3, gx: 0.3, gy: 0.3, np: 0, b0: 0, b1: 0.35, tu: TU })], [0.3, P({ gx: -0.35, gy: -0.1, o0: 0.7, o1: 0.7, nr: 0.05 }), 0.12], [0.46, P(F.sagaz, CIMA, { o0: 0.95, o1: 0.95, fg: 0, gx: 0.25, gy: 0.25, np: -0.06, nr: -0.06, mc: 0.55, y: 0.03, tu: 0.6 }), 0.18], [1.06, P(F.sorriso, { o0: 0.72, o1: 0.72, ms: 0.95, mc: 0.72, mw: 0.52, b1: 0.6, b0: 0.05, gx: 0.15, gy: 0, nr: 0.07, np: 0 }), 0.18], [PEGA, P(F.sagaz, { o0: 0.66, o1: 0.7, fg: 0.4, mc: 0.62, m1: [0.5, 0.42, 0.52], h1: "punho", gx: 0.5, gy: -0.05, nr: 0.1, y: 0 }), 0.24, "io"]]), w1: torce(u) }, w: { ...senta(EX, EZ, PI, { t: c.t }), ...ABERTO } })} /></>,
    { luz: luzSala([EX, 1.0, EZ], 1.8, "turma"), foco: [EX, 1.15, EZ - 0.24], faixa: 0.55, boke: 2.4, ao: 0.08 }); };

export const C02N: PlanoR[] = [{ id: "b2n.1", t0: 46.72, f: p1 }, { id: "b2n.1b", t0: 47.5, f: p1b }, { id: "b2n.2", t0: 48.86, f: p2 }, { id: "b2n.2b", t0: 49.84, f: p2b }, { id: "b2n.3", t0: 50.6, f: p3 }, { id: "b2n.4", t0: 52.2, f: p4 }, { id: "b2n.4b", t0: 53.72, f: p4b }, { id: "b2n.5", t0: 55.2, f: p5 }, { id: "b2n.6", t0: 57.6, f: p6 }, { id: "b2n.6b", t0: 58.86, f: p6b }, { id: "b2n.7", t0: 60.4, f: p7 }];
