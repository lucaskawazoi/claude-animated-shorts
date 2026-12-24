// O BEBÊ DA ÚLTIMA JANELA (TP10): rosto inventado, nenhuma criança real de base. Olho grande e baixo, quase sem sobrancelha, bochecha e queixo dando o volume,
// nariz de bolinha, orelha para fora, um fiapo de cabelo com uma mecha só. Sem dente: quando ri ou chora aparece a gengiva.
//   BEBE_RUA                                     a ficha (senta, engatinha, vai no lugar de qualquer `Def`; mesmas medidas do bebê do TP2)
//   caraBebe({ olho, gx, gy, bocejo, choro, enche, bochecha, ri, pende })   a cara em números, para misturar com o corpo
//   <BebeSentado p cara t cam />                 no parapeito: `p` = ponto do assento, olha para +z
//   <BebeManta p r s cara t cam />               enrolado: 0,75 m do pé da trouxa ao alto da cabeça, origem no meio do rosto
import React from "react";
import * as THREE from "three";
import { Def, F, Pessoa, Pose, PoseP, World } from "../../v4/atuar";
import { PI, V3, cl, mix, sm } from "../../v4/num";
import { Vivo } from "../../v4/palco";
import { P0 } from "../../v4/util-l2";
import { HEROI } from "../../elenco/gente";
import { Couro, Tufo, cascoG, linhaCurta, pele } from "../../elenco/cabelo/topo";
import { Rosto, cara, proprio, vai } from "../../elenco/rosto/traco";
import { Nariz, Orelhas, cabeca } from "../../elenco/rosto/volume";
import { Cano, P, superficie } from "../formas";
import { mat } from "../materia";
import { peDeMeia } from "../roupa/pijama";
import { pijamaDe } from "../roupa/pijamas";

// ---------------- rosto ----------------
const LOIRO = "#8a5228", LOIRO_E = "#5c3416";
const ROSTO: Rosto = {
  olho: { th: 0.37, y: 0.055, w: 0.112, h: 0.15, ci: 0.004, co: 0.01, pico: -0.05, cheio: 1, fundo: 0.86, fcheio: 1, irx: 0.099, iry: 0.14, ix: -0.02, iy: -0.012, cor: "#8a5a32", lc: 0.02, lb: 0, feliz: [0.85, 0.2] },
  sobr: { l: 0.07, g: [0.007, 0.012, 0.005], arco: 0.012, pico: 0.5, y: -0.2, x: 0.02, cor: "#c08a58", mov: 0.9 },
  boca: { w: 0.78, lw: 0.02, afina: 0.6, arco: 0.0016, y: 0.0, canto: [0.012, 0], dente: { h: 0 }, min: 0.045 },
  rubor: [0.78, 0.2, 0.17, 0.105, 0.72],
  jeito: (c, w) => { const chora = sm(0.45, 0.85, c.mo) * sm(-0.2, -0.6, c.mc), boceja = sm(0.3, 0.58, c.mo) * sm(0.35, 0.6, c.mr) * (1 - chora), quieto = (1 - w.ri) * (1 - w.su) * (1 - w.tr) * (1 - sm(0.05, 0.2, c.mo));
    c.te = 0; c.fg = 0; c.li = Math.max(c.li, 0.75); c.boch = Math.max(w.ri, 0.9 * chora, 0.5 * boceja, c.boch); c.lb = Math.max(c.lb, 0.35 * chora);
    // parado ele encara: boca pequena e fechada, o beiço de baixo para a frente, como quem está julgando
    c.mw *= 1 - 0.25 * quieto; c.mc -= 0.2 * quieto; c.beico = 0.8 * quieto;
    // chora com o rosto inteiro: olho espremido, boca quadrada, a língua treme
    vai(c, "ap", 1, chora * (1 - sm(0.1, 0.3, Math.max(c.o0, c.o1)))); vai(c, "mw", 1.05, chora); vai(c, "mr", 0.12, chora); c.my += 0.35 * Math.max(chora, 0.7 * boceja) + 0.3 * w.gar; c.a0 += 0.35 * chora; c.a1 += 0.35 * chora; },
};
const casca = cabeca({ l: 1.04, cima: 0.98, baixo: 0.93, z: 1.0, fino: 0, quina: 0.22, boch: [0.082, -0.6, 0.52], queixo: [0.026, -1.04, 0.3], papo: 0.06, testa: 0.026, abre: 0.045 });
const jeito = cara(ROSTO), /** enrolado, a orelha fica dentro do capuz */ ENROLADO = "bebe-manta";
/** a cabeça obedece à cara dele (a bochecha sobe quando ele chora) */
let ult: Pose | null = null, viva: Pose;
const forma: NonNullable<Pessoa["forma"]> = (x, y, z, p, o) => { if (p !== ult) { ult = p; const c = jeito(p); viva = { ...p, mc: Math.max(p.mc, c.boch * 0.9) } as Pose; } casca(x, y, z, viva, o); const inc = cl(p.puff) * 0.035; if (inc) { const b = Math.exp(-(((Math.abs(Math.atan2(x, z)) - 0.8) / 0.4) ** 2) - (((y + 0.42) / 0.26) ** 2)); o[0] += x * inc * 2 * b; o[2] += z * inc * 2 * b; } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} n={{ y: -0.128, p: [0.074, 0.062, 0.062], sobe: 0.25, ol: [0.5, 0.6], risco: [0.024, 0.007] }} />
  {d?.id.startsWith(ENROLADO) ? null : <Orelhas lod={lod} o={{ x: 0.545, y: -0.09, s: [0.07, 0.19, 0.14], abano: 0.7 }} />}</>); };

// ---------------- cabelo: penugem rente e a mecha ----------------
const semCabelo: { d?: Def } = {};
const cabeloDe = (cor: string): NonNullable<Pessoa["Cabelo"]> => ({ sx, sz, tu, lod }) => { const d = semCabelo.d!, S = pele(d), b: V3 = [sx * 0.16, 0.07 * cl(tu, -0.3, 1.2), sz * 0.12]; return (<>
  <Couro g={cascoG("bebe", S, { polo: [2.8, 0.95], linha: linhaCurta({ testa: 0.86, bico: 0.05, costeleta: 0.3, nuca: -0.18 }), n: 24, torce: 0.8, alto: 0.03, relevo: 0.01, ponta: 0.045, sem: 9 })} c={cor} lod={lod} />
  <Tufo S={S} P={[[-0.12, 1.2, -0.03], [-0.1, 1.2, 0.1], [0.1, 1.1, 0.185], [0.36, 0.98, 0.16], [0.4, 0.9, 0.085], [0.24, 0.94, 0.07]]} w={0.145} th={0.055} c={cor} lod={lod} bal={b} ponta="fina" /></>); };
const Cabelo = cabeloDe(LOIRO);

// ---------------- roupa: macacão amarelo com pezinho ----------------
const AM = "#ffd98a", AM_E = "#f2a65a", MAC = { ...pijamaDe({ k: "bebe-rua", c: AM, c2: "#fff3d6", e: AM_E, d: "#fff6e8", estampa: "nuvem", bt: "#ffffff" }), Sobre: undefined, dobra: [0.2, 0.55, 0.6] as [number, number, number] };
export const BEBE_RUA: Def = { ...HEROI, id: "bebe-rua", k: 0.44, leg: 0.24, torso: 0.46, arm: 0.44, sh: 0.2, hip: 0.13, aR: 0.078, lR: 0.096, girth: 0.78, depth: 0.88, headK: 1.24, foot: 0.09, hand: 0.86, kind: "pj", top: AM, topD: AM_E, legs: AM, shoe: AM, shoeD: AM_E, hood: false, cord: undefined, segredos: false, nos: false, manga: undefined, paint: undefined, hair: "topo", hairC: LOIRO, hairD: LOIRO_E,
  pessoa: { ...HEROI.pessoa!, forma, perfil: 0.4, Cabelo, Extras, Peito: undefined, Barra: undefined, roupa2: MAC, Gola: MAC.Gola, Pe: peDeMeia("bebe-rua", [["#fff3d6", AM, AM_E], ["#fff3d6", AM, AM_E]]) },
  face: { ...HEROI.face, ey: 0.055, my: 0.262, plaster: false, blush: 0, lashes: false, bags: 0, pesada: undefined, wr: false, nose: undefined, brow: "#c08a58", proprio: proprio(ROSTO) } };
semCabelo.d = BEBE_RUA;
const BEBE_ENROLADO: Def = { ...BEBE_RUA, id: ENROLADO };
/** o herói recém-nascido: cabelo roxo e olho verde, os dele */
const BEBE_HEROI: Def = { ...BEBE_ENROLADO, id: ENROLADO + "-heroi", hairC: HEROI.hairC, hairD: HEROI.hairD, pessoa: { ...BEBE_ENROLADO.pessoa!, Cabelo: cabeloDe(HEROI.hairC) }, face: { ...BEBE_ENROLADO.face, brow: HEROI.hairC, proprio: proprio({ ...ROSTO, olho: { ...ROSTO.olho, cor: "#1f9c8c" }, sobr: { ...ROSTO.sobr, cor: HEROI.hairC } }) } };

// ---------------- a cara em números ----------------
export type CaraBebe = { /** pálpebra: 0 dorme, 0,5 pesa, 1 encara, 1,2 arregala */ olho?: number; /** para onde olha, −1..1 (gy + = para cima) */ gx?: number; gy?: number; /** 0..1 cada um; o choro ganha do bocejo */ bocejo?: number; choro?: number; ri?: number; /** 0..1 prende o ar, bochecha de balão */ enche?: number; /** 0..1 a mais de vermelho */ bochecha?: number; /** 0..1 a cabeça pende de sono */ pende?: number };
export const caraBebe = ({ olho = 1, gx = 0, gy = 0, bocejo = 0, choro = 0, ri = 0, enche = 0, bochecha = 0, pende = 0 }: CaraBebe): PoseP => { const b = cl(bocejo) * (1 - cl(choro)), c = cl(choro), a = olho * (1 - sm(0.15, 0.7, b)) * (1 - sm(0.1, 0.55, c));
  return { ...F.neutro, o0: a, o1: a, gx, gy, fe: a < 0.1 ? (c > 0.2 || b > 0.3 ? 0 : -1) : 0, mo: Math.max(0.6 * b, 0.86 * c, 0.5 * cl(ri)), mr: mix(0.62 * b, 0.15, c), mc: mix(0.9 * cl(ri), -0.62, c), mw: mix(mix(mix(0.55, 0.64, cl(ri)), 1.12, b), 1.05, c), a0: 0.45 * b + 0.8 * c, a1: 0.45 * b + 0.8 * c, b0: 0.8 * b + 0.15 * c - 0.2 * enche, b1: 0.8 * b + 0.15 * c - 0.2 * enche, li: 0.6 + 0.4 * c, tears: 0.8 * sm(0.5, 1, c), puff: cl(enche), blush: cl(bochecha), np: -0.22 * b - 0.14 * c + 0.27 * cl(pende), nr: 0.15 * cl(pende), tu: 0.5 * c + 0.3 * b }; };

type BP = { p?: V3; cara?: CaraBebe; /** corpo por cima (mãos `h0`/`h1`: "solta" · "aberta" · "punho") */ pose?: PoseP; t?: number; /** posição da câmera no mundo: acerta o perfil */ cam?: V3; q?: number; s?: number; seed?: number };
/** sentado: `p` = ponto do assento; os pés para a frente. `ry` gira para onde olha */
export const BebeSentado: React.FC<BP & { ry?: number; /** alvo das mãos no mundo; sem isto elas ficam no assento */ maos?: [V3, V3] }> = ({ p = [0, 0, 0], ry = 0, cara: a = {}, pose, t = 0, cam = [0, 1, 4], q = 1200, s = 1, seed = 3, maos }) => { const d = BEBE_RUA, k = d.k * s, em = (x: number, y: number, z: number): V3 => [p[0] + (x * Math.cos(ry) + z * Math.sin(ry)) * s, p[1] + y * s, p[2] + (-x * Math.sin(ry) + z * Math.cos(ry)) * s], M = maos ?? [em(-0.15, 0.035, 0.12), em(0.15, 0.035, 0.12)], chuta = (i: number) => 0.02 * Math.sin(t * 2.1 + i * 2.2);
  const w: World = { pos: [p[0], p[1] + 0.075 * s - (d.foot + d.leg * 0.985) * k, p[2]], ry, k, wf0: [em(-0.085, 0.05 + chuta(0), 0.19), 1], wf1: [em(0.085, 0.05 + chuta(1), 0.19), 1], w0: [M[0], 1], w1: [M[1], 1] };
  return <Vivo d={d} at={() => ({ p: P0(caraBebe(a), { f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], p0: -0.7, p1: -0.7, t0: 0.35, t1: 0.35, pp: -0.06, cp: 0.05 }, pose ?? {}), w })} t={t} t0={0} cam={cam} q={q} seed={seed} vida={(a.olho ?? 1) > 0.6 ? 0.6 : 0} semMola />; };

// ---------------- enrolado na manta ----------------
// unidades do boneco (cabeça = 1,24); origem no meio da cabeça; fundo da trouxa em −1,65
const TAU = 2 * PI, FU = -1.68, TO = -0.55, S = 0.33;
const PERF: [number, number][] = [[0, 0.02], [0.035, 0.2], [0.13, 0.4], [0.3, 0.55], [0.52, 0.605], [0.72, 0.59], [0.88, 0.53], [1, 0.44]];
const raioM = (v: number) => { let i = 0; while (i < PERF.length - 2 && v > PERF[i + 1][0]) i++; const [a, b] = [PERF[i], PERF[i + 1]], q = PERF[i - 1] ?? a, r = PERF[i + 2] ?? b, h = b[0] - a[0], x = cl((v - a[0]) / h), m0 = ((b[1] - q[1]) / (b[0] - q[0] || 1)) * h, m1 = ((r[1] - a[1]) / (r[0] - a[0] || 1)) * h; return (2 * x ** 3 - 3 * x * x + 1) * a[1] + (x ** 3 - 2 * x * x + x) * m0 + (3 * x * x - 2 * x ** 3) * b[1] + (x ** 3 - x * x) * m1; };
/** a beira que passa por cima: desce do ombro direito da tela até o pé, do outro lado (ângulo a partir de +z) */
const beira = (v: number) => mix(-0.75, 0.62, cl(v) ** 0.85);
/** ponto da trouxa: `a` = ângulo (0 = frente), `v` = 0 fundo … 1 pescoço */
const trouxa = (a: number, v: number, fora = 0): V3 => { let d = a - beira(v); while (d > PI) d -= TAU; while (d < -PI) d += TAU; const cima = d < 0 ? 0.05 * sm(-1.7, -0.02, d) : 0.05 * sm(0.3, 0, d), frente = sm(1.9, 0.5, Math.abs(d)), dobra = (d < 0 ? 0.021 * Math.sin((d * 7 + (1 - v) * 9) * (1 + 0.15 * Math.sin(d * 3))) * sm(0, -0.3, d) * sm(-2.6, -1.2, d) : 0.014 * Math.sin(d * 8 - v * 12) * sm(0.05, 0.4, d)) * (0.45 + 0.55 * sm(0.05, 0.4, v)), pe = 0.05 * Math.exp(-(((v - 0.2) / 0.13) ** 2)) * Math.max(0, Math.cos(a)) ** 2, mao = 0.035 * Math.exp(-(((v - 0.68) / 0.12) ** 2) - (((a + 0.5) / 0.4) ** 2)), R = raioM(v) + cima + dobra + pe + mao + fora;
  return [Math.sin(a) * R, mix(FU, TO, v) + 0.02 * Math.sin(a * 2 + 1) * v, Math.cos(a) * R * 0.84 + 0.05 * Math.sin(v * PI)]; };
/** o capuz da manta: casca atrás da cabeça, aberta na frente; `f` = volta em torno do rosto (0 = alto), `w` = 0 na beira … 1 atrás */
const aberto = (f: number) => { const c = Math.cos(f), s = Math.abs(Math.sin(f)); return c > 0 ? mix(1.36, 1.13, c ** 1.5) - 0.02 * s : mix(1.36, 1.02, (-c) ** 1.4); };
const capuz = (f: number, w: number, fora = 0): V3 => { const th = mix(aberto(f), PI, w), R = 0.735 + 0.03 * Math.exp(-(((w - 0.03) / 0.05) ** 2)) + 0.012 * Math.sin(f * 7 + w * 9) * sm(0, 0.2, w) * (1 - w) + 0.035 * sm(0.2, 0.7, w) * Math.max(0, Math.cos(f)) + fora, s = Math.sin(th); return [Math.sin(f) * s * R, Math.cos(f) * s * R * 0.99, Math.cos(th) * R]; };
const MANTA = "#8fd0ff", BARRA = "#fff6e8";
/** `cam` no mundo; `giro` do grupo entra na conta para o perfil sair certo */
export const BebeManta: React.FC<BP & { r?: V3; c?: string; barra?: string; /** com o cabelo e o olho do herói */ heroi?: boolean }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, cara: a = {}, pose, t = 0, cam = [0, 1, 4], q = 1200, seed = 3, c = MANTA, barra = BARRA, heroi }) => { const d = heroi ? BEBE_HEROI : BEBE_ENROLADO, k = S * s, olha = new THREE.Vector3(...cam).applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(k, k, k)).invert()).toArray() as V3, res = 1 + 0.008 * Math.sin(t * 2.1), pano = mat("moletom", c, { nf: 1.1, cf: 0.5, m: 0.5, gasto: 0 }), fita = mat("moletom", barra, { m: 0.4, gasto: 0 });
  return (<group position={p} rotation={r} scale={k}>
    <Vivo d={d} soCabeca at={() => ({ p: P0(caraBebe({ ...a, pende: 0.5 * (a.pende ?? 0) }), pose ?? {}), w: { pos: [0, -(d.foot + d.leg * 0.95 + d.torso + 0.48 * d.headK + d.neck), 0], ry: 0, k: 1 } })} t={t} t0={0} cam={olha} q={q} seed={seed} vida={(a.olho ?? 1) > 0.6 ? 0.5 : 0} semMola />
    <group scale={[res, 1, res]}><P geo={superficie("bebe-trouxa", (u, v) => trouxa((u - 0.5) * TAU, v), 140, 70)} m={pano} traco={0.6} /><P geo={superficie("bebe-capuz", (u, w) => capuz((1 - u) * TAU, w), 72, 26, 0.03)} m={pano} traco={0.9} />
      <Cano pts={Array.from({ length: 26 }, (_, i) => { const v = 0.03 + (0.965 * i) / 25; return trouxa(beira(v) - 0.012, v, 0.004); })} d={0.05} seg={90} m={fita} /><Cano fecha pts={Array.from({ length: 28 }, (_, i) => capuz((i / 28) * TAU, 0.004, -0.008))} d={0.078} seg={140} m={fita} /></group>
  </group>); };
export const CORES_MANTA = { MANTA, BARRA };
