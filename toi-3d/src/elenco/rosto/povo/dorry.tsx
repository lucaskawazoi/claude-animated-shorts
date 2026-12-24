// O DORRY · discute há cinquenta anos o mesmo lance de dominó e ri antes de ganhar. Costinha (o olho que apronta), Chacrinha (a bochecha que sobe com a festa), Ronald Golias (o queixo que chega primeiro).
// Nenhum é ele. O que sobrou é uma gaveta: larga, baixa, sempre meio aberta, com um espanador em cima de cada olho e uma escova embaixo do nariz. O outro lado da conversa é o Brogy: comprido, fino e desconfiado.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { V3, cl, mix, rnd, sm } from "../../../v4/num";
import { TM, fioLiso, useTubo } from "../../../v4/malha";
import { careta } from "../../../v4/careta";
import { gau } from "../../panos";
import { Forma, Nariz, Orelhas, V, cabeca, desvio, dirc, peleDe } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

// ---------------- pelo de verdade (bigode, sobrancelha, suíça): mechas que assentam na pele de quem usa ----------------
/** uma mecha: `cam(q)` vai da raiz (0) à ponta (1) em [ângulo, altura, quanto sai da pele]; `ini`/`fim` = grossura na raiz e na ponta (0 = agulha, 1 = reta), `pico` = onde é mais cheia */
export type MechaP = { cam: (q: number) => V3; w: number; th: number; ini?: number; pico?: number; fim?: number; cor?: string };
const NM = 13, Mecha: React.FC<{ m: MechaP; pele: ReturnType<typeof peleDe>; p: Pose; cor: string; ol: number; puxa: (q: number, az: number) => number; sx: number; gordo: number }> = ({ m, pele, p, cor, ol, puxa, sx, gordo }) => { const tb = useTubo(NM, 12), pico = m.pico ?? 0.35, ini = m.ini ?? 0.6, fim = m.fim ?? 0, meio = m.cam(0.5);
  const pts = Array.from({ length: NM }, (_, i) => { const q = i / (NM - 1), [a, e, f] = m.cam(q); return pele(puxa(q, a), e, f, p).add(V(sx * 0.03 * q * q, 0, 0)); });
  return <TM geo={tb.set(pts, (u) => { const f = u < pico ? ini + (1 - ini) * Math.sin(((u / pico) * Math.PI) / 2) : mix(fim, 1, Math.max(0, Math.cos((((u - pico) / (1 - pico)) * Math.PI) / 2)) ** 0.85); return [Math.max(0.003, m.w * 0.5 * f * gordo), Math.max(0.003, m.th * 0.5 * (0.3 + 0.7 * f))]; }, dirc(meio[0], meio[1]))} c={m.cor ?? cor} mat={fioLiso(m.cor ?? cor)} ol={ol} pz={0} />; };
/** todas as mechas de um lado, espelhadas: `fios(lado)` com lado −1 = esquerda da tela. De perfil elas escorregam junto com a boca */
export const Pelos: React.FC<{ forma: Forma; p: Pose; az: number; lod: number; cor: string; sx?: number; ol?: number; /** quanto acompanha o rosto de perfil */ anda?: number; fios: (lado: number) => MechaP[] }> = ({ forma, p, az, lod, cor, sx = 0, ol = 0.55, anda = 0.55, fios }) => { const pele = peleDe(forma), ds = desvio(az, 0.38), longe = lod > 1;
  return (<>{[-1, 1].map((s) => <React.Fragment key={s}>{fios(s).map((m, j) => (longe && j % 2 ? null : <Mecha key={j} m={m} pele={pele} p={p} cor={cor} ol={ol} sx={sx} gordo={longe ? 1.5 : 1} puxa={(q, a) => s * a + ds * (s === Math.sign(az) ? anda : anda * 0.35)} />))}</React.Fragment>)}</>); };

const base = cabeca({ l: 1.05, cima: 0.96, baixo: 0.93, z: 0.99, fino: -0.02, de: 0.2, quina: 0.72, boch: [0.03, -0.3, 0.5], queixo: [0.02, -0.86, 0.6], papo: 0.03, abre: 0.07 });
/** a gaveta: do lábio para baixo o queixo avança inteiro, e na raiva avança mais */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += (0.04 + 0.022 * pesos(p).ra) * gau(az, 0.62) * gau(el + 0.88, 0.2); } };
export const ROSTO: Rosto = {
  olho: { th: 0.325, y: 0.0, w: 0.084, h: 0.098, ci: 0.006, co: -0.006, pico: 0.15, cheio: 0.85, fundo: 0.78, fcheio: 0.8, irx: 0.066, iry: 0.092, ix: 0, cor: "#8a6a34", lc: 0.026, lb: 0.008, saco: [0.026, 0.009, 0.7], feliz: [1.05, 0.2], d: { h: 0.094 } },
  sobr: { l: 0, g: [0, 0, 0], arco: 0, pico: 0.5, y: 0, cor: "#fff" }, // a dele é um espanador de verdade, embaixo
  aba: -0.185, fio: { l: 0.21, g: [0.05, 0.062, 0.03], arco: 0.024, pico: 0.45, y: -0.176, x: 0.01, cai: 0.02, cor: "#d6d2e2", tipo: "tufo" },
  boca: { w: 1.42, lw: 0.027, afina: 0.45, y: 0.05, canto: [0.034, 0], dente: { h: 0.9, n: 7, vao: 0.018, falha: 0.03 } },
  linhas: [
    { par: true, w: 0.0095, p: [[0.42, 0.14], [0.56, 0.2], [0.6, 0.29], [0.55, 0.36]], q: (f) => 0.7 + 0.3 * f.boch }, // a bochecha pousa na gaveta
    { w: 0.009, p: [[-0.3, 0.408], [0, 0.424], [0.3, 0.408]], q: () => 0.8 },
    { par: true, w: 0.008, p: [[0.62, -0.005], [0.7, -0.02], [0.77, -0.045]], q: (f) => 0.6 + 0.4 * f.boch }, { par: true, w: 0.008, p: [[0.62, 0.03], [0.71, 0.03], [0.79, 0.02]], q: (f) => 0.7 + 0.3 * f.boch }, { par: true, w: 0.008, p: [[0.61, 0.062], [0.69, 0.075], [0.76, 0.08]], q: (f) => 0.4 + 0.6 * f.boch },
  ],
  rubor: [0.72, 0.17, 0.12, 0.07, 0.42],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: já viu a pedra que falta e está se segurando
    c.mc += 0.85 * calma; c.ms += 0.4 * calma; c.o1 *= 1 - 0.16 * calma; c.lb = Math.max(c.lb, 0.16 * calma); c.boch = Math.max(c.boch, 0.35 * calma); c.b1 += 0.35 * calma; c.gx += 0.12 * calma;
    // sorriso: a risada sai antes de ele ganhar
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.34 * abre); c.te = Math.max(c.te, 0.5 * w.ri); vai(c, "mw", 0.86, abre); vai(c, "o0", 0.62, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o1", 0.5, w.ri * sm(0.1, 0.4, c.o1)); vai(c, "lb", 0.5, w.ri * sm(0.1, 0.4, c.o0)); c.b0 += 0.2 * w.ri; c.b1 += 0.5 * w.ri; c.boch = w.ri;
    // susto: a gaveta cai
    vai(c, "shk", 0.35, w.su); vai(c, "mo", 0.62, w.su); vai(c, "mr", 0.3, w.su); vai(c, "mw", 0.72, w.su); vai(c, "te", 0, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su);
    // raiva: o queixo vem na frente e o espanador tapa o olho
    vai(c, "mc", -0.75, ra); vai(c, "mw", 0.8, ra); vai(c, "ms", 0, ra); vai(c, "o0", 0.72, ra); vai(c, "o1", 0.72, ra); vai(c, "b0", -0.5, ra); vai(c, "b1", -0.5, ra);
    // mentira: segura o riso com a boca fechada e olha para a pedra do outro
    vai(c, "gx", -0.95, w.me); vai(c, "gy", -0.25, w.me); vai(c, "mc", 0.55, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.62, w.me); c.aperta = 0.75 * w.me; vai(c, "o0", 0.95, w.me); vai(c, "o1", 1.05, w.me); vai(c, "b0", 0.1, w.me); vai(c, "b1", 1.05, w.me); vai(c, "a0", 0.2, w.me);
    // vergonha: perdeu, e o espanador vira telhado
    vai(c, "gx", 0.45, w.ve); vai(c, "gy", -0.9, w.ve); vai(c, "o0", 0.6, w.ve); vai(c, "o1", 0.6, w.ve); vai(c, "mv", 0.25, w.ve); vai(c, "mc", 0.25, w.ve); vai(c, "ms", 0.5, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); c.blush *= 1 - 0.35 * w.ve; },
};
const jeito = cara(ROSTO), BR = ["#e3e7f3", "#c3cae0"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), abre = 0.1 * w.ri + 0.12 * w.su;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.098, p: [0.15, 0.11, 0.13], asa: [0.066, 0.076, -0.014], sobe: 0.2, ol: [0.5, 0.88], risco: [0.044, 0.0062] }} />
    <Orelhas lod={lod} o={{ x: 0.535, y: -0.08, s: [0.09, 0.25, 0.175], abano: 0.6, lobo: 0.1 }} />
    {/* bigode de escova: pelos curtos em duas camadas, cada um de um comprimento, penteados para fora e para baixo */}
    <Pelos forma={forma} p={p} az={az} lod={lod} cor={BR[0]} sx={sx} ol={0.42} fios={(s) => [0, 1].flatMap((k) => Array.from({ length: 7 }, (_, j) => { const u = j / 6, a0 = 0.03 + 0.068 * j + 0.03 * k, L = (k ? 0.13 : 0.2) * (1 - 0.42 * u) * (0.86 + 0.34 * rnd(j * 7 + k * 31 + s)); return { cor: BR[(j + k) % 3 === 0 ? 1 : 0], w: 0.066 - 0.012 * u, th: 0.05, ini: 0.85, pico: 0.3, fim: 0.1, cam: (q) => [a0 * (1 + abre) + (0.02 + 0.17 * u + 0.03 * k) * q, -0.378 - 0.035 * u + 0.03 * k - L * q + (0.1 * w.ri + 0.05 * w.su - 0.05 * w.ra - 0.05 * w.ve) * u, 0.026 + 0.018 * k + 0.03 * Math.sin(q * 2.3) - 0.01 * u] as V3 }; }))} />
    {/* sobrancelha de espanador: penas que varrem para fora, por cima do aro; embaixo de boné ela para na aba */}
    {careta(p) ? null : <Pelos forma={forma} p={p} az={az} lod={lod} cor={BR[0]} sx={sx} ol={0.42} anda={0.42} fios={(s) => { const b = s < 0 ? c.b0 : c.b1, a = s < 0 ? c.a0 : c.a1, teto = d?.hair === "bone" ? 0.03 : 0.2, sobe = 0.17 * b, y0 = 0.2 + (sobe > teto ? teto + 0.1 * Math.tanh((sobe - teto) / 0.1) * (teto > 0.1 ? 1 : 0.2) : sobe) + 0.04 * c.gy; return Array.from({ length: 8 }, (_, j) => { const u = j / 7, a0 = 0.13 + 0.27 * u, ang = mix(1.35, -0.1, u ** 0.7) + 0.25 * (rnd(j * 9 + s) - 0.5), L = 0.13 + 0.09 * u + 0.05 * rnd(j * 5 + s); return { cor: BR[j % 3 === 1 ? 1 : 0], w: 0.058, th: 0.044, ini: 0.8, pico: 0.3, fim: 0.02, cam: (q) => { const da = a0 + Math.cos(ang) * L * q, X = da - 0.33; return [da + s * c.gx * 0.05, y0 - 0.03 * u + Math.sin(ang) * L * 0.62 * q - 0.05 * q * q - Math.tan(cl(a, -1.1, 1.1) * 0.5) * X * 0.9, 0.02 + 0.045 * Math.sin(q * 1.9)] as V3; } }; }); }} />}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
