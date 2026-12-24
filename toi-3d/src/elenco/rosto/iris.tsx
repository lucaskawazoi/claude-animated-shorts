// A ÍRIS · a melhor da escola há seis anos, e está morrendo de tédio. Serena Williams (o queixo, e o olho de antes do saque), Formiga (a calma de quem já jogou sete Copas), Maria Bethânia (a sobrancelha grossa que manda na sala).
// Nenhuma é ela. Parada, a boca vai para um canto e mastiga nada: já sabe como acaba. Quando o jogo é de verdade o olho acende inteiro, e é a única hora em que ela mostra os dentes. Nada de cílio, batom ou rubor: é uma atleta de treze anos.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { ell } from "../../paint";
import { V3, cl, mix, sm } from "../../v4/num";
import { GEO, TM, useTubo } from "../../v4/malha";
import { Fio } from "../../pecas/cabelo";
import { Couro, Pele, Tufo, cascoG, fioM, macia, pele } from "../cabelo/topo";
import { Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, sardas, vai } from "./traco";

const LIMAO = "#b6e12c", COBRE = "#6e3420", COBRE_E = "#56281a", SARDA = "#c4703c";
const forma = cabeca({ l: 1.0, cima: 1.01, baixo: 1.05, z: 0.98, fino: 0.06, de: 0.3, quina: 0.34, maca: [0.014, -0.2], cova: [0.014, -0.52], queixo: [0.03, -1.05, 0.3], furo: 0.009, abre: 0.05 });
export const ROSTO: Rosto = {
  cabe: 1.04,
  olho: { limpo: true, th: 0.33, y: 0.004, w: 0.107, h: 0.078, ci: -0.032, co: -0.04, pico: 0.06, cheio: 0.95, fundo: 2.0, fcheio: 0.95, irx: 0.084, iry: 0.114, iy: 0.004, cor: "#8fc41c", lc: 0.031, lb: 0.009, reta: 0.8, feliz: [1.7, 0] },
  sobr: { l: 0.2, g: [0.044, 0.05, 0.02], arco: 0.02, pico: 0.64, y: -0.17, x: 0.012, cai: 0.0, cor: "#4a2014", mov: 0.6, e: { y: -0.162 } },
  boca: { w: 1.02, lw: 0.028, afina: 0.3, labio: [0.044, 0.05, 0.0095], canto: [0.024, 0], dente: { h: 1.5, n: 8 } },
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), acesa = cl(c.fire + sm(0.4, 0.75, c.la) * cl(c.mc * 2)), calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - acesa) * (1 - sm(0.15, 0.5, c.mv)) * (1 - sm(0.2, 0.6, c.mr)), quieta = calma * cala * (1 - sm(0.15, 0.4, Math.abs(c.ms)));
    // parada: pálpebra a três quartos, a boca foi passear no canto da bochecha
    c.o0 *= 1 - 0.23 * calma; c.o1 *= 1 - 0.23 * calma; c.mx += 0.2 * quieta; vai(c, "mw", 0.4, quieta); c.ms += 0.36 * quieta; c.mc -= 0.1 * quieta; c.b0 -= 0.04 * calma; c.b1 += 0.12 * calma; c.a0 += 0.05 * calma; c.a1 += 0.05 * calma;
    // sorriso: dentes todos, de um canto ao outro, e o olho acende
    const ri = w.ri * (1 - w.gar); vai(c, "mo", 0.27, ri * cala); vai(c, "te", 0.95, ri * cala); vai(c, "mw", 0.84, ri); vai(c, "mc", 0.92, ri); vai(c, "ms", 0.22, ri); if (c.o0 > 0.3) c.o0 *= 1 + 0.06 * ri; if (c.o1 > 0.3) c.o1 *= 1 + 0.06 * ri; c.lb += 0.16 * ri; c.b0 += 0.05 * ri; c.b1 += 0.45 * ri; c.a0 -= 0.12 * ri; c.a1 -= 0.05 * ri;
    // gargalhada: o maior sorriso do filme. É a primeira vez que ela se diverte
    c.mw *= 1 + 0.16 * w.gar; c.mo *= 1 + 0.12 * w.gar; vai(c, "te", 0.6, w.gar * (1 - sm(0.7, 0.9, c.te)));
    // antes da largada (determinado, fogo): dente à mostra, sobrancelha no chão, olho inteiro
    c.o0 = mix(c.o0, Math.max(c.o0, 1.02), acesa * p0); c.o1 = mix(c.o1, Math.max(c.o1, 1.02), acesa * p1); vai(c, "mo", 0.32, acesa * cala); vai(c, "te", 0.95, acesa * cala); vai(c, "mw", 0.86, acesa);
    // susto: «opa». O olho abre todo e a boca murcha num canto; o corpo já ia correr
    c.shk *= 0.42; vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0.36, w.su); vai(c, "mr", 0.8, w.su); vai(c, "mw", 0.56, w.su); vai(c, "mc", 0.12, w.su); vai(c, "b0", 0.85, w.su); vai(c, "b1", 0.98, w.su); vai(c, "a0", 0.12, w.su); vai(c, "a1", 0.12, w.su);
    // raiva: bufa. Dente de um lado só, e o queixo vai na frente
    vai(c, "mo", 0.2, w.ra * cala); vai(c, "te", 0.95, w.ra * cala); vai(c, "mw", 0.62, w.ra * cala); vai(c, "mc", -0.5, w.ra); vai(c, "ms", 0.75, w.ra * cala); vai(c, "la", 0.8, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra); vai(c, "a0", -0.8, w.ra); vai(c, "a1", -0.8, w.ra); vai(c, "b0", -0.72, w.ra); vai(c, "b1", -0.6, w.ra);
    // mentira («nem estava valendo»): olha o teto, boca de quem assobia sem som
    vai(c, "gx", -0.55, w.me); vai(c, "gy", 1.0, w.me); vai(c, "o0", 0.98, w.me); vai(c, "o1", 0.98, w.me); vai(c, "ms", -0.9, w.me); vai(c, "mc", -0.25, w.me); vai(c, "mw", 0.66, w.me); c.mx -= 0.05 * w.me; vai(c, "b0", 0.75, w.me); vai(c, "b1", 0.75, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.1, w.me);
    // vergonha: alguém elogiou. Não sabe onde guardar o sorriso
    vai(c, "gx", 0.8, w.ve); vai(c, "gy", -0.75, w.ve); vai(c, "o0", 0.88, w.ve); vai(c, "o1", 0.88, w.ve); vai(c, "mv", 0, w.ve); vai(c, "aperta", 0.18, w.ve); vai(c, "mc", 0.75, w.ve); vai(c, "ms", 0.2, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.6, w.ve); vai(c, "a1", 0.6, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO), P0 = proprio(ROSTO);
/** sardas: seis, contadas, e não iguais dos dois lados [ângulo, embaixo do olho, raio] */
const SARDAS: [number, number, number][] = [[-0.4, 0.168, 0.0125], [-0.27, 0.196, 0.0105], [-0.54, 0.2, 0.01], [0.38, 0.146, 0.012], [0.52, 0.172, 0.01], [0.63, 0.142, 0.009]];
const olhos: Proprio["olhos"] = (g, d, f, t, S) => { g.fillStyle = SARDA; for (const [x, y, r] of SARDAS) { const yy = d.ey + y - 0.02 * cl(f.mc), q = S(x, yy); g.beginPath(); ell(g, q.x + 0.02 * f.gx, yy, r * q.c, r * 0.9); g.fill(); } P0.olhos(g, d, f, t, S); };

// ---------------- o cabelo: risca no meio, puxado com força, e duas tranças ----------------
const NASCE: [number, number] = [2.1, 0.02];
const couroDe = (a: number) => macia(a, [[0, 0.7], [0.3, 0.71], [0.62, 0.66], [0.9, 0.52], [1.12, 0.34], [1.38, 0.2], [1.62, 0.16], [1.8, -0.14], [2.05, -0.42], [2.6, -0.54], [3.15, -0.52]]);
const metadeG = (S: Pele, s: number, longe: boolean) => cascoG(`iris${s}${longe}`, S, { polo: [s * NASCE[0], NASCE[1]], linha: (az) => (az * s > -0.05 ? couroDe(Math.abs(az)) : 9), n: longe ? 16 : 26, alto: 0.036, relevo: 0.012, ponta: 0.012, sem: s > 0 ? 3 : 7, cheio: (az, el) => 0.012 * sm(0.5, 1.2, el) });
const Y = new THREE.Vector3(0, 0, 1);
/** trança de três: cada mecha vai de um lado ao outro (sen a) passando por cima e por baixo (sen 2a). A raiz fica; o resto é corda */
const Tranca: React.FC<{ s: number; S: Pele; c: string; sx: number; sz: number; tu: number; lod: number }> = ({ s, S, c, sx, sz, tu, lod }) => { const n = lod > 1 ? 22 : 66, m = lod > 1 ? 8 : 12, t0 = useTubo(n, m), t1 = useTubo(n, m), t2 = useTubo(n, m), r0 = useTubo(12, m), r1 = useTubo(12, m), r2 = useTubo(12, m), tb = [t0, t1, t2], rb = [r0, r1, r2];
  const L = 0.8, pts: THREE.Vector3[][] = [[], [], []], p = S(s * (NASCE[0] + 0.02), NASCE[1] - 0.03, 0.012), T = new THREE.Vector3(), Bn = new THREE.Vector3(), N = new THREE.Vector3(), sus = cl(tu, -0.4, 1.3);
  for (let i = 0; i < n; i++) { const u = i / (n - 1), th = 1.2 * (1 - sm(0, 0.36, u)) - 0.2 * sm(0.45, 1, u) + 1.25 * sus * (0.3 + 0.7 * u); T.set(s * Math.sin(th) + sx * 1.1 * u, -Math.cos(th), -0.5 * (1 - sm(0.06, 0.6, u)) + sz * 1.0 * u).normalize(); if (i) p.addScaledVector(T, L / (n - 1)); Bn.crossVectors(T, Y).normalize(); N.crossVectors(Bn, T).normalize();
    const A = 0.056 * (0.35 + 0.65 * sm(0, 0.14, u)) * (1 - 0.28 * sm(0.5, 1, u)) * (1 - 0.6 * sm(0.93, 1, u)), D = 0.03 * sm(0, 0.12, u) * (1 - 0.6 * sm(0.93, 1, u)); for (let k = 0; k < 3; k++) { const a = Math.PI * 2 * (2.7 * u + k / 3) * s; pts[k].push(p.clone().addScaledVector(Bn, A * Math.sin(a)).addScaledVector(N, D * Math.sin(2 * a))); } }
  tb.forEach((q, k) => q.set(pts[k], (u) => { const g = (0.8 + 0.2 * sm(0, 0.2, u)) * (1 - 0.24 * sm(0.5, 1, u)) * (1 - 0.35 * sm(0.94, 1, u)); return [0.053 * g, 0.044 * g]; }, new THREE.Vector3(0, 0, 1)));
  const fim = p.clone(), QT = new THREE.Quaternion().setFromUnitVectors(Y, T); rb.forEach((q, k) => { const x = k - 1, P: THREE.Vector3[] = []; for (let i = 0; i < 12; i++) { const u = i / 11; P.push(fim.clone().addScaledVector(T, -0.02 + 0.2 * u * (1 - 0.14 * Math.abs(x))).addScaledVector(Bn, x * (0.018 + 0.05 * u - 0.02 * u * u)).addScaledVector(N, (k === 1 ? 0.016 : -0.006) * (1 - u)).add(new THREE.Vector3(sx * 0.08 * u * u, 0, sz * 0.08 * u * u))); } q.set(P, (u) => { const g = (0.55 + 0.45 * sm(0, 0.35, u)) * (u > 0.45 ? Math.max(0.05, Math.cos(((u - 0.45) / 0.55) * 1.5) ** 0.8) : 1); return [0.046 * g, 0.042 * g]; }, new THREE.Vector3(0, 0, 1)); });
  const mat = lod > 1 ? undefined : fioM(c); return (<>{tb.map((q, k) => <TM key={k} geo={q.g} c={c} mat={mat} ol={0.85} pz={1.1} />)}{rb.map((q, k) => <TM key={`r${k}`} geo={q.g} c={c} mat={mat} ol={0.8} />)}
    {/* o elástico verde-limão, duas voltas */}{[-0.012, 0.018].map((q, i) => <TM key={`e${i}`} geo={GEO.tor} c={LIMAO} p={[fim.x + T.x * q, fim.y + T.y * q, fim.z + T.z * q] as V3} q={QT} s={[0.128 - 0.008 * i, 0.112 - 0.008 * i, 0.2]} ol={0.6} pz={1.5} />)}</>); };
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod }) => { const c = React.useContext(Fio) || COBRE, S = pele(vestida), b: V3 = [sx * 0.2, 0.04 * tu, sz * 0.16];
  return (<>{/* o fundo escuro da risca: por ela nunca se vê a cabeça */}<TM geo={cascoG("iris-fundo", S, { polo: [Math.PI, 1.2], linha: (az) => couroDe(Math.abs(az)) + 0.05, n: 14, alto: 0.018, relevo: 0, ponta: 0, sem: 1 })[0]} c={COBRE_E} ol={1.5} />
    {[-1, 1].map((s) => <Couro key={s} g={metadeG(S, s, lod > 1)} c={c} lod={lod} />)}{[-1, 1].map((s) => <Tranca key={`t${s}`} s={s} S={S} c={c} sx={sx} sz={sz} tu={tu} lod={lod} />)}
    {/* o que o treino soltou: uma mecha de um lado, dois fiapos do outro */}
    {lod > 1 ? null : <><Tufo S={S} P={[[-0.02, 0.84, 0.02], [-0.22, 0.78, 0.07], [-0.5, 0.56, 0.062], [-0.68, 0.3, 0.03]]} w={0.085} th={0.024} c={c} ol={0.75} lod={lod} bal={b} /><Tufo S={S} P={[[0.0, 0.82, 0.02], [-0.1, 0.76, 0.06], [-0.3, 0.6, 0.06], [-0.42, 0.44, 0.04]]} w={0.05} th={0.018} c={c} ol={0.7} lod={lod} bal={b} /><Tufo S={S} P={[[0.8, 0.62, 0.02], [0.86, 0.56, 0.05], [0.96, 0.38, 0.045], [0.94, 0.24, 0.03]]} w={0.034} th={0.012} c={c} ol={0.5} lod={lod} bal={b} /></>}</>); };

const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.6 * cl(c.boch)} fun={1.3 * w.ra} n={{ y: -0.118, p: [0.092, 0.2, 0.074], osso: [[0.085, 0.01, 0], [0.05, 0.018, 0.018], [0.018, 0.028, 0.036], [-0.012, 0.042, 0.06], [-0.034, 0.045, 0.058], [-0.052, 0.034, 0.03], [-0.052, 0.018, 0]], aresta: 1, ol: [0, 0.86], risco: [0.031, 0.0078] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.06, s: [0.07, 0.18, 0.14], abano: 0.3 }} /></>); };
const vestida = { pessoa: { forma } } as unknown as Def;
export const vestir = (d: Def): Def => ({ ...d, hairC: COBRE, hairD: COBRE_E, pessoa: { ...d.pessoa!, forma, Extras, Cabelo }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, blush: 0, freckles: undefined, brow: "#4a2014", proprio: { ...P0, olhos, marcas: (g, d, f, t, S) => { P0.marcas!(g, d, f, t, S); sardas(g, SARDAS, SARDA, S, d.ey); } } } });
