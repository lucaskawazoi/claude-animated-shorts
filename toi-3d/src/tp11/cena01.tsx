// 1 · A torre, domingo, 10h15. Tudo o que anda aqui (ponteiro, punho dela, chave, pombos, pipoca) é função de S(t), os segundos do relógio da torre: quando a mão dele fecha, S anda para trás e a cena inteira desfaz sozinha.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { Ease, PI, V3, cl, ease, kf, kf3, mix, mix3, ns, ring, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { blend } from "../v4/atuar";
import type { SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { MAE } from "../elenco/adultos";
import { AvoE, ChaveInglesa, GilE, Mae } from "../elenco/objetos-adultos";
import { NOIVA, VIZINHO, comum } from "../v4/gente-fila";
import { PalcoLargo, Queda } from "./torre";
import { RelogioGrande, pega } from "../pecas/torre/relogio";
import { Pombo, Voa } from "../pecas/bichos/pombos";
import { Ave, PATO } from "../pecas/bichos/aves";
import { SacoPipoca } from "../pecas/servico/miudezas";
import { CaminhaoBombeiro } from "../pecas/lojas/bombeiro";
import { qMao } from "../v4/mao-gigante";
import { MaoFecha, SEM_MAO_H, fecha } from "./coisas-02";
import { A, NA_TORRE, REL, RR, W, Z, cena, comFala } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
// ---------------- o relógio da cena
/** o instante do TIC (dez e dezesseis) e o da mão fechada */
export const TIC = W("1.5", "andar"), FECHA = W("1.6", "mão") + 0.2, VOLTA: [number, number] = [FECHA + 0.2, FECHA + 1.62];
const s0 = (t: number) => 60 + (t - TIC);
/** segundos do relógio depois das 10h15: 60 = o TIC. Na volta, os quatro segundos ruins desfazem devagar e o resto do minuto some num giro */
export const S = (t: number) => (t < VOLTA[0] ? s0(Math.min(t, FECHA + 0.05)) : t > VOLTA[1] ? s0(t) - 60 : kf(t, [[VOLTA[0], s0(FECHA + 0.05)], [VOLTA[0] + 0.98, 59.4, "io"], [VOLTA[1], s0(VOLTA[1]) - 60, "io"]] as [number, number, Ease?][]));
export const tic = (s: number) => (s < 0 ? -1 : s < 60 ? 0.35 * ring(s, 34, 9) * cl(9 - s) : 1 + 0.35 * ring(s - 60, 34, 9));
/** onde o punho dela segura: escorrega dois palmos depois do TIC */
const fr = (s: number) => mix(0.6, 0.81, ease("in", cl((s - 60.72) / 0.5)));
/** a mão dela no mundo da torre */
export const G = (s: number): V3 => { const p = pega(RR, 15 + tic(s), fr(s)); return [REL[0] + p[0], REL[1] + p[1] + 0.03, REL[2] + p[2] + 0.05]; };
const KM = MAE.k ?? 0.58;
export const balanca = (t: number, s: number) => 0.045 * Math.sin(t * 1.55) + (s > 60 ? 0.05 * ring(s - 60, 8, 1.4) + 0.16 * (s > 61.22 ? Math.exp(-(s - 61.22) * 1.1) * Math.sin((s - 61.22) * 6.5) : 0) : 0);
type M1 = { t: number; cam: V3; q?: number; /** poses por cima da cara de tédio, no relógio do filme */ k?: [number, PoseP | PoseP[], number?, Ease?][]; livre?: PoseP; /** o relógio da cena (as cenas 13 a 15 têm o seu) */ Sf?: (t: number) => number; /** [segundo em que ela pula do andaime, de onde] */ salta?: [number, V3]; ganha?: number; /** onde a mão dela segura, em vez do ponteiro (cena 15: a mão dele) */ em?: (t: number) => V3; /** 1 = balança solta, sem o susto do TIC */ /** a boca segue a voz do filme */ diz?: [number, number]; calma?: boolean };
export const PENDE: PoseP = { ...F.tedio, ...seco, bags: 0.5, o0: 0.55, o1: 0.62, b0: -0.12, b1: 0.45, gx: -0.7, gy: -0.1, ny: -0.3, nr: 0.12, np: 0.02, m1: [0.12, 0.99, 0.1], h1: "punho", m0: [0.5, -0.42, 0.32], h0: "aberta", cr: 0.16, sh: 0.25, rol: 0.07, f0: [0.1, 0.06, 0.16], f1: [-0.04, 0.02, -0.08], p0: 0.7, p1: 0.9 };
/** ela, pendurada por uma mão, com cara de quem já esteve ali */
export const Pendura: React.FC<M1> = ({ t, cam, q = 1024, k = [], livre = {}, Sf = S, salta, em, calma, diz }) => {
  const at = (u: number) => { const s = calma ? Math.min(59, Sf(u)) : Sf(u), g = em ? em(u) : G(s), a = balanca(u, s), cai = cl((s - 60.72) / 0.25) * Math.exp(-Math.max(0, s - 61.3) * 0.55), L: V3 = [-0.6 * KM, -2.6 * KM, 0], c = Math.cos(a), se = Math.sin(a), pe = (f: number) => cai * Math.sin(u * 15 + f);
    const p = seq(u, [[-9, [PENDE, livre]], ...(k as any)]), pula = (x: V3): V3 => { if (!salta) return x; const j = cl((u - salta[0]) / 0.34), m = mix3(salta[1], x, j); return [m[0], m[1] + 0.5 * Math.sin(PI * j), m[2]]; }; return { p: { ...p, rol: p.rol - a * 0.4, f0: [p.f0[0], p.f0[1] + 0.16 * cl(pe(0)), p.f0[2] + 0.26 * pe(0)] as V3, f1: [p.f1[0], p.f1[1] + 0.16 * cl(pe(PI)), p.f1[2] + 0.26 * pe(PI)] as V3 }, w: { pos: pula([g[0] + L[0] * c - L[1] * se, g[1] + L[0] * se + L[1] * c, g[2] + 0.17]), ry: -0.12, k: KM, w1: [g, salta ? cl((u - salta[0] - 0.16) / 0.12) : 1] as [V3, number] } }; };
  const s = Sf(t); return <Mae at={diz ? comFala(at, diz[0], diz[1]) : at} t={t} t0={0} cam={cam} q={q} seed={2} vida={0.5} a={() => ({ vida: 0.5, chave: false, solta: 0.45 })} ol={s > 1 ? 1 : 1} />; };
/** o que cai do cinto dela até a praça: a chave inglesa */
export const CHAVE_CAI = 61.32;
export const Chave: React.FC<{ s: number }> = ({ s }) => { if (s < CHAVE_CAI) return null; const u = s - CHAVE_CAI, y = Math.max(0.05, 8.35 - 4.9 * u * u), noChao = y <= 0.05, g = noChao ? 1.35 : u; return <ChaveInglesa p={[0.95 + 0.28 * g, y, 0.75 + 0.62 * g]} r={noChao ? [PI / 2, 0.4, 0] : [g * 5.2, 0.4 + g * 1.3, g * 3.1]} s={1.15} />; };
export const Mostrador: React.FC<{ t: number; s?: number; gira?: boolean; portinha?: number }> = ({ t, s: s1, gira, portinha }) => { const s = s1 ?? S(t), seg = Math.floor(s) + ease("back", cl((s - Math.floor(s)) / 0.16)) - 1; return <RelogioGrande p={REL} r={RR} h={10 + (15 + tic(s)) / 60} m={15 + tic(s)} portinha={portinha} seg={gira || (s1 === undefined && t > VOLTA[0] && t < VOLTA[1]) ? s : seg + 1 > 60 && s < 60 ? 59 : seg} />; };

// ---------------- os pombos: um no telhado, os outros revoam com o TIC
const POUSO: V3 = [-1.28, 10.98, 0.42];
/** quanto do voo já passou: 0 pousado */
const foge = (s: number, i: number) => cl((s - 60.05 - 0.05 * i) / 2.6);
export const Pombos: React.FC<{ s: number; t: number; so?: boolean; /** sem o do telhado (o plano traz o seu) */ sem0?: boolean }> = ({ s, t, so, sem0 }) => (<>{Array.from({ length: so ? 1 : 7 }, (_, i) => { if (sem0 && !i) return null; const u = foge(s, i), base: V3 = i === 0 ? POUSO : [-1.95 - 0.42 * ((i * 7) % 5) - 0.12 * i, 8.02, 0.55 + 0.3 * (i % 2)], x = rnd(i * 3 + 1) - 0.5; if (u >= 1) return null; if (u <= 0) return <Pombo key={i} i={(i % 3) as 0} p={base} ry={0.5 + x} t={t + i} s={0.3} cab={[0.25, 0.5 * Math.sin(t * 1.3 + i * 2), 0]} />;
  const d: V3 = [(x * 9 - 2) * u, 2.6 * Math.sin(u * 1.9) + 1.2 * u, 9 * u + 2 * u * u]; return <Voa key={i} i={(i % 3) as 0} p={[base[0] + d[0], base[1] + d[1], base[2] + d[2]]} ry={Math.atan2(x * 9 - 2, 9)} t={t} s={0.3} incl={0.5} />; })}</>);

// ---------------- a praça: quem tem nome na frente, a cidade atrás. O zero é o pé da torre; todos olham para −z
/** altura da pedra da praça (pes.tsx): abaixo disso o tênis some */
export const PEDRA = 0.055, ELE: V3 = [0, PEDRA, 11];
type Um = { id: string; d?: any; C?: React.FC<any>; p: V3; ry?: number; f: (s: number, t: number) => PoseP; a?: any; extra?: (t: number, s: number) => React.ReactNode };
const cima: PoseP = { np: -0.42, gy: 0.75 }, susto = (s: number, i: number) => sm(60.1 + 0.06 * i, 60.35 + 0.06 * i, s);
const pasmo = (i: number, base: PoseP): Um["f"] => (s) => { const k = susto(s, i); return blend(P0(F.neutro, seco, cima, base), P0(F.susto, seco, cima, { m0: [0.3, -0.05, 0.6], m1: [0.3, -0.05, 0.6], h0: "aberta", h1: "aberta", sh: 0.4 }), sm(0.1, 0.9, k)); };
const SACO: V3 = [-1.17, 0.66, 9.62];
export const GENTE: Um[] = [
  { id: "teo", d: TEO, p: [-1.25, 0, 10.0], ry: PI + 0.1, f: (s) => { const b: PoseP = { m1: [0.05, -0.32, 0.72], h1: "pinca", m0: [-0.06, -0.3, 0.72], h0: "aberta" }; return blend(P0(F.neutro, seco, cima, { mo: 0.18 }, b), P0(F.susto, cima, b), sm(0.1, 0.9, susto(s, 1))); }, extra: (_t, s) => <SacoPipoca p={SACO} r={[-0.15, 0.3, 0]} s={1.5} cheio={0.95} cai={cl((s - 60.2) / 1.5)} soltas={3} chao={-0.44} /> },
  { id: "gil", C: GilE, p: [-2.15, 0, 11.7], ry: PI - 0.15, f: pasmo(2, { np: 0.12, gy: -0.6, m0: [0.02, -0.3, 0.62], m1: [0.1, -0.16, 0.66], h0: "aberta", h1: "pinca" }), a: () => ({ caderno: 1, caneta: true }) },
  { id: "avo", C: AvoE, p: [1.55, 0, 11.5], ry: PI + 0.12, f: pasmo(3, { m0: [0.02, -0.2, 0.6], m1: [0.02, -0.2, 0.6] }), a: () => ({ rolo: 0.9 }) },
  { id: "duda", d: DUDA, p: [1.2, 0, 9.9], ry: PI - 0.2, f: pasmo(4, { m0: [-0.3, -0.35, 0.5], m1: [-0.3, -0.35, 0.5], o0: 0.75, o1: 0.75 }) },
  { id: "lia", d: LIA, p: [-0.75, 0, 12.6], ry: PI, f: pasmo(0, {}) },
  { id: "noiva", d: NOIVA, p: [2.9, 0, 12.6], ry: PI + 0.2, f: pasmo(5, { m0: [-0.1, -0.35, 0.6], m1: [-0.1, -0.35, 0.6] }) },
  { id: "vizinho", d: VIZINHO, p: [-3.5, 0, 12.9], ry: PI - 0.2, f: pasmo(6, {}) },
  { id: "t4", d: TURMA[4], p: [0.85, 0, 13.0], ry: PI + 0.1, f: pasmo(2, {}) }, { id: "t6", d: TURMA[6], p: [-2.9, 0, 9.4], ry: PI - 0.3, f: pasmo(1, {}) }, { id: "t7", d: TURMA[7], p: [2.6, 0, 10.4], ry: PI + 0.3, f: pasmo(3, {}) },
];
/** quem está em volta olha para ela lá em cima, apreensivo: ninguém ri com a mãe de alguém pendurada (24/12) */
const OLHAM: PoseP[] = [{ ...F.neutro, mo: 0.08, b0: 0.35, b1: 0.35 }, { ...F.espanto, o0: 1.06, o1: 1.06, es: 1, mo: 0.16 }, { ...F.nervoso, sweat: 0, gx: 0 }, { ...F.neutro, mc: -0.3, b0: 0.45, b1: 0.45, a0: 0.4, a1: 0.4 }, { ...F.neutro, mc: -0.12, b0: 0.2, b1: 0.6 }].map((f) => ({ ...f, ...seco, ...cima }));
const NM = 120;
/** a cidade: meia-lua funda, com corredor livre em volta dele e da câmera */
const lugarDe = (i: number): [V3, number] => { const f = Math.floor(i / 15), c = (i % 15) - 7, x = c * 1.22 + 0.55 * (rnd(i * 3) - 0.5) + (f % 2) * 0.6, z = 14.2 + f * 1.15 + 0.5 * (rnd(i * 7) - 0.5); return [[x, 0, z], PI + Math.atan2(x, z) + 0.25 * (rnd(i * 5) - 0.5)]; };
export const Largo: React.FC<{ t: number; s: number; cam: V3; sem?: string[]; q?: number; livre?: number; /** até quantos metros a multidão é boneco inteiro */ perto?: number; /** corredor sem ninguém, de [x, z] na inclinação dada (o que a câmera precisa ver ao fundo) */ furo?: [number, number, number]; k?: Record<string, PoseP>; /** pontos do caminho da câmera: quem está a menos de `livre` de um deles fica fora do plano inteiro, em vez de sumir no meio (1b, 14r) */ evita?: V3[]; /** o alvo da câmera: quem ficou fora do quadro não entra (de perto, cada um é boneco inteiro, e cem deles travam a foto) */ l?: V3 }> = ({ t, s, cam, sem = [], q = 768, livre = 1.6, perto = 8.2, furo, k = {}, l, evita = [] }) => (<group position={[0, PEDRA, 0]}>
  {GENTE.map((g, i) => { const D = Math.min(...[cam, ...evita].map((e) => Math.hypot(g.p[0] - e[0], g.p[2] - e[2]))); if (sem.includes(g.id) || (D < livre && cam[1] < 3)) return null; const at = () => ({ p: P0({ ...g.f(s, t), ...(k[g.id] ?? {}) }), w: { pos: g.p, ry: g.ry ?? PI } }), o = { at, t, t0: 0, cam, q: cam[1] > 5 ? 512 : q, seed: i + 3, vida: 0.7 };
    return <React.Fragment key={g.id}>{g.C ? <g.C {...o} a={g.a ? (u: number) => g.a(u) : undefined} /> : <Vivo d={g.d} {...o} semMola />}{g.extra?.(t, s)}</React.Fragment>; })}
  <Multidao n={NM} t={t} cam={cam} caras={OLHAM} v={0.01} perto={cam[1] < 3 ? perto : 0} semente={11} anda={(i) => { const [p, ry] = lugarDe(i); if (l && cam[1] < 3) { const u = [p[0] - cam[0], p[2] - cam[2]], v = [l[0] - cam[0], l[2] - cam[2]]; if ((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]) + 1e-6) < 0.62) return null; } return (cam[1] < 3 && [cam, ...evita].some((e) => Math.hypot(p[0] - e[0], p[2] - e[2]) < livre + 0.6)) || (furo && Math.abs((p[0] - furo[0]) / (p[2] - furo[1]) - furo[2] + 0.13) < 0.2) ? null : { p: [p[0], 0.015 * Math.abs(Math.sin(t * 2 + i)), p[2]], ry: ry + 0.1 * ns(t * 0.6, i), fase: 0, anda: 0 }; }} />
</group>);
/** ele: olho lá em cima, a mão direita pronta na frente do peito */
export const PRONTO: PoseP = { ...F.determinado, ...seco, mc: 0.1, ms: 0.2, np: -0.44, gy: 0.9, m0: [0.02, 0.02, 0.66], h0: "aberta", m1: [0.24, -0.72, 0.2], h1: "solta", sh: 0.2, cp: 0.04 };
export const Ele: React.FC<{ t: number; cam: V3; q?: number; k?: any[]; ry?: number; mao1?: React.ReactNode; /** a mão direita vira a <MaoFecha semManga> neste ponto */ alvo?: V3 }> = ({ t, cam, q = 1400, k = [], ry = PI, mao1, alvo }) => <Vivo d={alvo ? SEM_MAO_H : HEROI} at={(u) => { const p = seq(u, [[-9, [PRONTO]], ...k]); return alvo ? { p: { ...p, h0: "nenhuma" as any }, w: { pos: ELE, ry, w0: [alvo, 1] as [V3, number], pl0: [0.6, -0.8, 0.1] as V3 } } : { p, w: { pos: ELE, ry } }; }} t={t} t0={0} cam={cam} q={q} seed={1} mao1={mao1} />;

/** o conjunto: relógio, ela, andaime, pombos, praça */
export const quadro = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { semTorre?: boolean; semLargo?: boolean; sem?: string[]; mae?: Partial<M1>; largo?: any; livre?: number; perto?: number; evita?: V3[]; furo?: [number, number, number]; soPombo?: boolean; sem0?: boolean; Sf?: (t: number) => number; gira?: boolean; portinha?: number; /** o palco e o andaime caído já vêm; false tira */ chao?: boolean } = {}): SaidaC => { const { semTorre, semLargo, sem, mae, largo, livre, perto, evita, furo, soPombo, sem0, Sf = S, gira, portinha, chao = true, ...r } = o, s = Sf(c.t);
  return { arte: 2, cam, ao: 0.2, vin: 0.12, ...r, nos: <>{semTorre ? null : <><Mostrador t={c.t} s={Sf === S ? undefined : s} gira={gira} portinha={portinha} /><Pendura t={c.t} cam={cam.p} Sf={Sf} {...mae} />{chao ? <Queda u={9} t={c.t} /> : null}<Pombos s={s} t={c.t} so={soPombo} sem0={sem0} /><Chave s={s} /></>}{semLargo || !chao ? null : <PalcoLargo t={c.t} />}{semLargo ? null : <Largo t={c.t} s={s} cam={cam.p} l={cam.l} sem={sem} livre={livre} perto={perto} evita={evita} furo={furo} k={largo} />}{nos}</> }; };
/** um caminho de câmera: [segundo do plano, posição, alvo, lente] */
export const via = (tt: number, L: [number, V3, V3, number, Ease?][]): Cam => ({ p: kf3(tt, L.map(([a, p, , , e]) => [a, p, e])), l: kf3(tt, L.map(([a, , l, , e]) => [a, l, e])), fov: kf(tt, L.map(([a, , , f, e]) => [a, f, e])) });

// ---------------- os planos
/** do punho e do tédio até a praça lá embaixo */
const a = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [1.28, 9.2, 2.05], [0.78, 9.16, 0.5], 27], [0.8, [1.36, 9.25, 2.25], [0.76, 9.12, 0.5], 28, "io"], [2.8, [6.2, 13.4, 16.5], [0.3, 6.2, 2.4], 47, "io"]]);
  return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={400} />, { foco: G(S(c.t)), faixa: 7, boke: 0.7, mae: { q: 1500, k: [[0.15, { gy: -0.35, gx: -0.2 }, 0.3], [1.0, { gx: 0.3, gy: 0.1 }, 0.25]] }, sombra: { p: [0.6, 8.4, 0.4], r: 5 } }); };
const b = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.75, 1.42, 17.6], [0.1, 5.3, 0], 46], [1.5, [0.55, 1.5, 17.0], [0.1, 5.5, 0], 45, "io"]]); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={600} />, { livre: 2, evita: [[0.75, 0, 17.6], [0.65, 0, 17.3], [0.55, 0, 17]], foco: [0, 6, 1], faixa: 22, boke: 0.6, sombra: { p: [0, 5, 6], r: 14 } }); };
export const FRENTE = (c: Ctx): Cam => via(c.tt, [[0, [0.35, 9.0, 6.0], [0.05, 8.98, 0], 40], [2.2, [0.35, 9.02, 5.5], [0.1, 8.95, 0], 40, "io"]]);
const cc = (c: Ctx): SaidaC => { const cam = FRENTE(c); return quadro(c, cam, null, { semLargo: true, foco: [0.6, 9, 0.4], faixa: 3, sombra: { p: [0.3, 8.8, 0.3], r: 4 }, mae: { q: 1400 } }); };
/** o vermelho chega ao doze */
const d = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-0.62, 10.15, 1.85], [-0.2, 10.3, 0.3], 30], [1.3, [-0.3, 10.2, 1.6], [-0.05, 10.42, 0.3], 27, "io"]]); return quadro(c, cam, null, { semLargo: true, foco: [-0.05, 10.4, 0.35], faixa: 0.7, boke: 1.6, sombra: { p: [0, 10.6, 0.3], r: 2 } }); };
const e = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.5, 1.02, 8.55], [-0.02, 0.98, 11], 31], [1.8, [0.42, 1.0, 8.95], [-0.02, 1.0, 11], 30, "io"]]); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={2048} k={[[A("1.4") + 1.5, [{ o0: 0.55, o1: 0.55, b0: 0.25, b1: 0.25 }], 0.2]]} />, { semTorre: true, livre: 1.9, foco: [0, 1.1, 10.8], faixa: 1.3, boke: 1.5, sombra: { p: [0, 1, 11], r: 4 } }); };
/** TIC: o ponteiro desce um minuto; ela olha a mão; a mão vai */
const f = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [1.75, 9.55, 3.0], [0.85, 9.1, 0.4], 34], [0.75, [1.7, 9.5, 2.8], [0.88, 9.08, 0.4], 34, "io"], [1.9, [1.85, 9.25, 2.9], [1.05, 8.9, 0.4], 35, "io"]]);
  return quadro(c, cam, null, { semLargo: true, foco: [1, 9, 0.5], faixa: 1.6, sombra: { p: [0.9, 8.8, 0.3], r: 3 }, mae: { q: 1800, k: [[TIC + 0.12, { gx: 0.75, gy: 0.8, ny: 0.25, np: -0.25, b1: 0.75 }, 0.16], [TIC + 0.62, { o0: 0.72, o1: 0.78, mo: 0.12 }, 0.12], [TIC + 0.95, { gx: 0.1, gy: -0.4, np: 0.1, m0: [0.75, 0.25, 0.35] }, 0.14]] }, tremor: S(c.t) > 60 && S(c.t) < 60.25 ? [0.012 * Math.sin(c.t * 90), 0.014 * Math.cos(c.t * 77), 0] as any : undefined }); };
export const DE_CIMA: [number, V3, V3, number, Ease?][] = [[0, [1.05, 11.75, 0.8], [0.9, 6.0, 2.7], 56], [1.4, [1.0, 11.95, 0.85], [0.8, 6.0, 3.2], 58, "io"]];
const g = (c: Ctx): SaidaC => { const cam = via(c.tt, DE_CIMA); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={400} />, { foco: [1.1, 7, 1], faixa: 12, mae: { q: 1400, k: [[TIC + 0.95, { gx: 0.1, gy: -0.8, np: 0.35, m0: [0.75, 0.25, 0.35], o0: 0.7, o1: 0.7 }, 0.1]] }, sombra: { p: [0.8, 6, 3], r: 7 } }); };
/** o punho dele na frente do peito: a mesma mão da macro e a que enche o quadro na passagem para a cena 2 */
export const PUNHO: V3 = [0.13, 0.9, 10.38], QP = qMao([-0.1, 1, 0.06], [0.22, 0.05, 1]);
/** do lado do rosto, nunca na frente dele; e a câmera que vê os dois */
export const AO_LADO: V3 = [0.42, 0.84, 10.56], CAM_H = (c: Ctx): Cam => via(c.tt, [[0, [0.05, 1.0, 9.42], [0.1, 1.0, 10.6], 33], [1.2, [0.05, 0.99, 9.55], [0.1, 0.99, 10.6], 32, "io"]]);
/** a mão fecha, palma para nós, a cara dele ao lado */
const h = (c: Ctx): SaidaC => { const u = fecha(c.t, W("1.6", "mão")), cam = CAM_H(c); return quadro(c, cam, <><Ele alvo={AO_LADO} t={c.t} cam={cam.p} q={2048} k={[[-8, { m0: [0.2, -0.8, 0.1] }, 0.1], [FECHA - 0.16, { ag: 0.06, sh: 0.45, b0: -0.4, b1: -0.4, o0: 0.55, o1: 0.55 }, 0.16, "in"]]} /><MaoFecha semManga u={u.u} estala={u.est} p={AO_LADO} q={QP} s={0.105} /></>, { semTorre: true, livre: 2.2, perto: 10, foco: [0.2, 1, 10.6], faixa: 0.5, boke: 1.8, sombra: { p: [0, 0.9, 10.6], r: 2 } }); };
/** a praça de cima, de trás para a frente: a chave sobe, os pombos voltam de ré, a câmera refaz o caminho e para no relógio */
const i1 = (c: Ctx): SaidaC => { const u = c.t, ini = 1.4, cam = u < VOLTA[0] ? via(ini, DE_CIMA) : via(u - VOLTA[0], [[0, DE_CIMA[1][1], DE_CIMA[1][2], 54], [0.72, DE_CIMA[0][1], DE_CIMA[0][2], 50, "io"], [1.42, [0.35, 9.0, 6.0], [0.05, 8.98, 0], 40, "io"]]); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={400} />, { foco: [0.9, 8, 1], faixa: 12, mae: { q: 1200 }, rastro: 0.9, sombra: { p: [0.8, 6, 3], r: 7 } }); };
const j = (c: Ctx): SaidaC => { const cam = FRENTE(c), k = Z("1.7") - 0.1; return quadro(c, cam, null, { semLargo: true, foco: [0.6, 9, 0.4], faixa: 3, sombra: { p: [0.3, 8.8, 0.3], r: 4 }, mae: { q: 1400, k: [[A("1.7") + 0.5, { puff: 0.9, sh: 0.5, gy: 0.5 }, 0.3], [k, { puff: 0, sh: 0, gy: -0.3, o0: 0.4, o1: 0.45, mo: 0.2, np: 0.14 }, 0.3]] } }); };
/** o pombo pousa de rabo na beira do telhado e pisca */
const k = (c: Ctx): SaidaC => { const u = cl(c.tt / 0.95), pousa = ease("out", u), cam = via(c.tt, [[0, [-0.55, 11.55, 2.5], [-1.2, 11.3, 0.4], 30], [1.9, [-0.7, 11.4, 2.2], [-1.25, 11.18, 0.4], 28, "io"]]), v: V3 = mix3([0.4, 12.4, 2.6], POUSO, pousa);
  return quadro(c, cam, u < 1 ? <Voa i={0} p={v} ry={0.55} t={c.t} s={0.3} incl={0.5 * (1 - u)} plana={u > 0.8 ? 1 : 0} /> : <Pombo i={0} p={POUSO} ry={0.55} t={c.t} s={0.3} cab={[0.1, 0.5 * sm(1.25, 1.4, c.tt) - 0.8 * sm(1.6, 1.72, c.tt), 0.25 * sm(1.25, 1.4, c.tt)]} />, { semLargo: true, sem0: true, foco: POUSO, faixa: 1, boke: 1.3, sombra: { p: POUSO, r: 2 } }); };
/** a pipoca volta para o saco; o Teo oferece, sem saber de nada */
const l = (c: Ctx): SaidaC => { const u = 1 - ease("in", cl((c.tt - 0.15) / 1.0)), dá = sm(1.3, 1.55, c.tt), cam = via(c.tt, [[0, [-0.55, 0.95, 7.95], [-1.2, 0.78, 9.8], 30], [1.8, [-0.6, 0.98, 8.2], [-1.2, 0.8, 9.8], 29, "io"]]), p: V3 = [SACO[0] + 0.14 * dá, SACO[1] + 0.05 * dá, SACO[2] - 0.16 * dá];
  return quadro(c, cam, <><Ele t={c.t} cam={cam.p} q={700} /><Vivo d={TEO} at={(q) => ({ p: seq(q, [[-9, [F.neutro, seco, cima, { m1: [0.0, -0.32, 0.72], h1: "aberta", m0: [0.0, -0.3, 0.72], h0: "aberta" }]], [c.t - c.tt + 1.25, [F.sorriso, seco, { np: 0, ny: 0.35, gy: 0, gx: 0.5, m1: [0, -0.26, 0.9], m0: [0, -0.24, 0.9] }], 0.25]]), w: { pos: [-1.25, 0, 10.0], ry: PI + 0.1 } })} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1800} seed={4} /><SacoPipoca p={p} r={[-0.15, 0.3, 0]} s={1.5} cheio={0.95} cai={u} soltas={4} chao={-0.44} /></>, { semTorre: true, sem: ["teo"], livre: 1.5, foco: [-1.2, 0.8, 9.8], faixa: 0.8, boke: 1.5, sombra: { p: [-1, 1, 10], r: 4 } }); };
/** a plateia inteira, calma */
const m = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [-4.6, 1.35, 8.7], [-3.4, 1.05, 13], 34], [3.6, [3.4, 1.35, 8.4], [2.6, 1.05, 13], 34, "io"]]); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={1024} />, { semTorre: true, livre: 1.2, foco: [mix(-2.6, 2, c.tt / c.d), 1.1, 11.7], faixa: 2.6, boke: 1, sombra: { p: [0, 1, 11.5], r: 7 }, largo: { gil: { np: 0.3, gy: -0.7 }, avo: { ...OLHAM[4], np: -0.2 }, noiva: OLHAM[3], t7: { ...OLHAM[3], o0: 1.06, o1: 1.06 }, duda: { ...F.tedio, np: -0.2, m0: [-0.3, -0.35, 0.5], m1: [-0.3, -0.35, 0.5] } } }); };
const n = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.12, 1.12, 9.35], [-0.02, 1.1, 11], 27], [1.1, [0.1, 1.12, 9.5], [-0.02, 1.1, 11], 25.5, "out"]]); return quadro(c, cam, <Ele t={c.t} cam={cam.p} q={2048} k={[[A("1.10") + 0.35, { gx: 0.55, np: -0.1, gy: 0.05 }, 0.12], [A("1.10") + 0.75, { gx: -0.5 }, 0.12]]} />, { semTorre: true, livre: 1.8, foco: [0, 1.15, 10.8], faixa: 0.7, boke: 1.7, sombra: { p: [0, 1, 11], r: 3 } }); };
/** a câmera sobe a torre e acha o olho dela */
export const OLHA: PoseP = { gx: -0.15, gy: -0.75, ny: -0.1, np: 0.24, nr: 0.05, o0: 0.68, o1: 0.7 };
const o = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.3, 1.6, 7.6], [0.2, 5.2, 0], 44], [1.05, [1.0, 8.5, 2.6], [0.72, 9.05, 0.5], 32, "io"], [1.7, [1.0, 8.55, 2.5], [0.72, 9.07, 0.5], 31, "out"]]); return quadro(c, cam, null, { semLargo: true, foco: [0.8, 8.7, 0.6], faixa: 2, rastro: 0.7, mae: { q: 2048, livre: OLHA }, sombra: { p: [0.8, 8.5, 0.4], r: 4 } }); };
/** «Os patos!»: a mão livre mostra o tamanho do absurdo */
const p = (c: Ctx): SaidaC => { const t1 = A("1.12"), cam = via(c.tt, [[0, [1.35, 8.75, 3.2], [0.52, 8.98, 0.5], 33], [2.1, [1.25, 8.8, 2.95], [0.52, 8.98, 0.5], 32, "io"]]); return quadro(c, cam, null, { semLargo: true, foco: [0.8, 8.6, 0.6], faixa: 2, mae: { q: 2048, diz: [t1 - 0.05, W("1.12", "ela") - 0.1], livre: OLHA, k: [[t1 + 0.05, [F.grito, seco, { np: 0.16, gy: -0.7, gx: -0.15, m0: [0.95, 0.35, 0.3], h0: "aberta", sh: 0.5 }], 0.13], [t1 + 0.72, [F.bravo, seco, { np: 0.2, gy: -0.7, m0: [0.7, -0.05, 0.55], h0: "aberta", mo: 0.1 }], 0.2], [t1 + 1.35, [F.tedio, seco, { np: 0.22, gy: -0.7, nr: 0.16, m0: [0.55, -0.35, 0.4], h0: "aberta" }], 0.25]] }, sombra: { p: [0.8, 8.5, 0.4], r: 4 } }); };
/** atrás dele, na avenida: sete patos em fila, e o caminhão esperando */
const AV = 30.7, FURO: [number, number, number] = [0.5, 7.6, -0.24];
const q = (c: Ctx): SaidaC => { const cam = via(c.tt, [[0, [0.5, 1.2, 7.6], [-1.52, 1.02, 16], 18.5], [2.3, [0.42, 1.2, 7.9], [-1.52, 1.02, 16], 17.5, "io"]]), t1 = A("1.12") + 3.35;
  return quadro(c, cam, <><Ele t={c.t} cam={cam.p} q={2048} k={[[t1 - 1.15, { gx: -0.5, gy: 0.3, np: -0.16, m0: [0.1, -0.7, 0.3] }, 0.2], [t1, [F.tedio, seco, { np: 0.04, o0: 0, o1: 0, fe: 0, mc: -0.3 }], 0.14], [t1 + 0.62, [F.tedio, seco, { np: 0.0, gy: 0, o0: 0.5, o1: 0.5 }], 0.2]]} />
    <CaminhaoBombeiro p={[-10.9, 0.02, AV + 0.5]} ry={PI / 2} luzes={0.5 + 0.5 * Math.sin(c.t * 9)} gira={c.t * 7} sino={0.5 * Math.sin(c.t * 7)} />{Array.from({ length: 7 }, (_, n) => <Ave key={n} e={PATO} p={[-7.7 + 0.35 * c.tt + (n ? 0.45 : 0) + (n ? (6 - n) * 0.4 : 2.95), 0.03 + 0.035 * Math.abs(Math.sin(c.t * 9 + n * 1.3)), AV - 1.0 + 0.1 * Math.sin(n * 2)]} ry={PI / 2 + 0.7} s={n ? 0.5 : 0.95} t={c.t + n * 0.3} seed={n} />)}</>, { semTorre: true, livre: 3.4, perto: 13, furo: FURO, foco: [0, 1.1, 10.9], faixa: 26, boke: 0.5, sem: ["duda", "teo", "t4", "avo", "t7", "noiva", "lia", "gil"], sombra: { p: [-2, 1, 18], r: 16 } }); };
/** por cima do ombro dela; e o mergulho até o punho dele, que enche o quadro */
const r = (c: Ctx): SaidaC => { const v = c.d - 0.95, cam = via(c.tt, [[0, [1.45, 9.55, -0.0 + 0.62], [0.05, 0.6, 11.0], 40], [v, [1.38, 9.45, 0.7], [0.0, 0.7, 11.0], 34, "io"], [c.d, [PUNHO[0] + 0.01, PUNHO[1] + 0.05, PUNHO[2] - 0.36], [PUNHO[0], PUNHO[1] + 0.03, PUNHO[2]], 34, "in"]]); return quadro(c, cam, <><Ele alvo={PUNHO} t={c.t} cam={cam.p} q={2048} k={[[-8, { m0: [0.2, -0.8, 0.1], np: -0.42 }, 0.1]]} /><MaoFecha semManga u={1} p={PUNHO} q={QP} s={0.095} /></>, { livre: 0.4, foco: [0, 0.8, 10.8], faixa: 14, boke: 0.6, rastro: 1, mae: { q: 1200, livre: OLHA }, sombra: { p: [0, 1, 11], r: 7 } }); };

/** o que daqui não se vê não entra (cada quadro cai pela metade). SEMC = olhando a torre e a escola; PRACA = olhando a praça e a avenida; RUA = a calçada, de baixo */
const LONGE = ["transito", "passeio", "lago", "casa", "casa-dele", "mercado", "ponte", "teatro", "soltos", "estacao-plataforma", "passeio-oeste", "vida"];
export const SEMC: any = { ...NA_TORRE, semGente: ["escola", "passeio-leste"], sem: [...LONGE, "avenida", "praca"] }, PRACA: any = { ...NA_TORRE, semGente: ["escola", "passeio-leste", "avenida", "praca"], sem: LONGE }, RUA: any = { ...SEMC, sem: ["transito", "avenida", ...LONGE] };
export const CENA01 = cena([["1a", 0, a, SEMC], ["1b", A("1.2") - 0.14, b, SEMC], ["1c", A("1.3") - 0.12, cc, SEMC], ["1d", A("1.4") - 0.08, d, SEMC], ["1e", W("1.4", "vão") - 0.06, e, PRACA], ["1f", A("1.5") - 0.1, f, SEMC], ["1g", TIC + 1.28, g, SEMC], ["1h", A("1.6") - 0.1, h, PRACA], ["1i", FECHA + 0.08, i1, PRACA], ["1j", VOLTA[1], j, SEMC], ["1k", A("1.8") - 0.12, k, SEMC], ["1l", W("1.8", "A") - 0.1, l, PRACA], ["1m", A("1.9") - 0.12, m, PRACA], ["1n", A("1.10") - 0.12, n, PRACA], ["1o", A("1.11") - 0.1, o, SEMC], ["1p", A("1.12") - 0.08, p, SEMC], ["1q", W("1.12", "Dessa") - 0.1, q, RUA], ["1r", A("1.13") - 0.12, r, PRACA]]);
void B; void M;
