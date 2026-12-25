// 10 · Praça, dia mil: a mesma praça da abertura, com a descida até as patas de trás. ESBOÇO
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { tremor } from "../v4/efeitos";
import { Ambiente } from "../pecas/luz";
import { Dir } from "../v4/luz";
import type { SaidaC } from "../cidade/cena";
import { HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { GilE } from "../elenco/objetos-adultos";
import { comum } from "../v4/gente-fila";
import { MochilaLia } from "../elenco/objetos";
import { Confete } from "../pecas/festa/festa";
import { PataQ, QUASE, Quase as Cao } from "../pecas/cachorro/quase";
import { mat } from "../pecas/materia";
import { Caixa, P } from "../pecas/formas";
import { GEO } from "../v4/malha";
import { Povo, Quase, Quem, feliz, seco } from "./capa";
import { Colo } from "./colo";
import { CID, COM_COLO, Ele, MIL, praca, roda, segura } from "./cena01";
import { SENHORA, Turba, fixa } from "./coisas07";
import { LapisP, Pagina, pontaRisco } from "./coisas04";
import { IRIS } from "./escada";
import { Pedra } from "./cena03";
import { Plano13, TAM, cena, fala } from "./util";

const GILP: V3 = [1.5, 0, 2.5];
/** as duas patas de trás no chão (contas do `Colo` com s = MIL) */
export const PES: V3 = [-6.7, 0.3, -1.9];
const Gil: React.FC<{ t: number; cam: V3; keys: any[]; w?: any; q?: number }> = ({ t, cam, keys, w = {}, q = 1400 }) => <GilE at={(u: number) => ({ p: seq(u, keys as any), w: { pos: GILP, ry: PI + 0.45, ...w } })} t={t} t0={0} cam={cam} q={q} seed={4} />;
export const ESCREVE = { m0: [0.02, -0.28, 0.6] as V3, h0: "aberta" as const, m1: [-0.02, -0.18, 0.62] as V3, h1: "pinca" as const, np: 0.25, gy: -0.6 };
/** o lápis no papel, em cheio: folha deitada na prancheta */
export const papel = (c: Ctx, risca: number, alto: number, nos?: React.ReactNode, quebra = 0): Saida => { const q = pontaRisco(risca), cam: Cam = { p: [q[0] + 0.03, 0.17, q[2] + 0.2], l: [q[0] - 0.005, 0.012, q[2] - 0.005], fov: 26 };
  return { arte: 2, vin: 0.35, ao: 0.3, cam, foco: [q[0], 0.01, q[2]], faixa: 0.05, boke: 1.4, fundo: "#f4d9a8", luz: <><hemisphereLight args={["#fff2dc", "#d8a06c", 1.3]} /><Dir dir={[-0.5, 0.75, 0.3]} alvo={[0, 0, 0]} c="#ffe9c4" i={2.2} r={0.4} far={4} sombra mole={0.3} /><Ambiente a="manha" i={0.4} /></>, nos: <><Caixa p={[q[0], -0.2, q[2]]} s={[3, 0.04, 3]} m="concreto" c="#b9a79c" /><Pagina risca={risca} /><LapisP p={[q[0], q[1] + alto, q[2]]} r={[-0.5 + 0.05 * Math.sin(c.t * 31) * (risca > 0 ? 0 : 1), 0, -0.45]} />{quebra ? <P geo={GEO.sphL} p={[q[0] + 0.012 * quebra, 0.012 + 0.03 * quebra - 0.03 * quebra * quebra, q[2] - 0.02 * quebra]} s={[0.004, 0.003, 0.003]} m="borracha" c="#2b2a38" /> : null}{nos}</> } as Saida; };
const cima = { ...F.espanto, ...seco, np: -0.35, gy: 0.75 };

const p10b1 = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.62 - 0.03 * c.tt, 0.32, 1.65], l: [0.02, 0.32, 0.5], fov: 24 }; return praca(c, cam, COM_COLO(c, cam.p, {}, { ag: 0.24 + 0.02 * Math.sin(c.tt * 31) }), { foco: [0.1, 0.3, 0.6], faixa: 0.6, boke: 2 }); };
const p10b2 = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.5, 1.3, 0.7], l: [1.35, 1.32, 2.4], fov: 36 }; return praca(c, cam, <><Gil t={c.tt} cam={cam.p} keys={[[0, [F.nervoso, seco, ESCREVE, { np: -0.15, gy: 0.4, m1: [0.05, 0.1, 0.72] }]]]} /><LapisP p={[1.38, 1.0 + 0.004 * Math.sin(c.tt * 23), 1.9]} r={[0.5, 0, -2.5]} s={1.5} /></>, { foco: [1.38, 1.05, 1.95], faixa: 0.5, boke: 1.8, livre: 5 }); };
const p10b3 = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.25, 1.1, 2.7 - 0.1 * c.tt], l: [0, 1.0, 0.5], fov: 34 }; return praca(c, cam, COM_COLO(c, cam.p, {}, { np: 0.02, gy: 0.05, mo: 0, b0: -0.35, b1: -0.35 }), { foco: [0, 1.0, 0.7], faixa: 1.2, boke: 1.5 }); };
/** a senhora do ponto grita; atrás dela a praça vira */
const p10c = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.6, 1.35, 2.2], l: [2.5, 1.0, 5.2], fov: 34 }, u = c.tt;
  return praca(c, cam, <><Vivo d={SENHORA} at={(v) => ({ p: { ...seq(v, [[0, [F.espanto, seco, { np: -0.25, gy: 0.6 }]], [0.15, [F.alegre, seco, { np: -0.2, m0: [0.25, 0.95, 0.2], m1: [0.25, 0.95, 0.2], h0: "punho", h1: "aberta", ag: 0.1 }], 0.2, "back"]]), mo: v < 1.7 ? 0.2 + 0.35 * Math.abs(Math.sin(v * 10)) : 0.2 }, w: { pos: [2.2, 0.08 * Math.abs(Math.sin(v * 7)), 4.6], ry: PI + 0.45 } })} t={u} t0={0} cam={cam.p} q={1500} seed={8} /></>, { foco: [2.2, 1.0, 4.6], faixa: 1.4, boke: 1.4, pula: 0.1 * sm(0.6, 1.2, u), livre: 4 }); };
/** papel picado; a Íris no ombro da oitava série */
const p10c2 = (c: Ctx): SaidaC => { const u = c.tt, pula = 0.24, cam: Cam = { p: [1.9, 1.25, 11.2 - 0.25 * u], l: [-0.2, 2.6, 0], fov: 46 }, P8: [number, number][] = [[-2.62, 5.6], [-1.8, 5.7]];
  return praca(c, cam, <>{COM_COLO(c, cam.p, { rabo: 1 })}{P8.map(([x, z], i) => <Vivo key={i} d={{ ...comum(i + 5), k: 0.68 } as any} at={(v) => ({ p: P0(F.alegre, seco, { ...both([0.22, 0.95, 0.12], "aberta"), np: -0.1 }), w: { pos: [x, pula * 0.5 * Math.abs(Math.sin(v * 7)), z], ry: PI - 0.4 } })} t={u} t0={0} cam={cam.p} q={700} seed={i + 3} />)}
    <Vivo d={IRIS} at={(v) => ({ p: P0(F.alegre, seco, { f0: [0.05, 0.5, 0.5], f1: [0.05, 0.5, 0.5], m0: [0.4, 0.9, 0.2], m1: [0.4, 0.95, 0.2], h0: "punho", h1: "punho" }), w: { pos: [-2.2, 1.12 + pula * 0.5 * Math.abs(Math.sin(v * 7)), 5.6], ry: PI - 0.4 } })} t={u} t0={0} cam={cam.p} q={900} seed={6} /><Povo G={roda(8, (i) => ({ ...F.alegre, ...seco, mo: 0.55 + 0.16 * Math.sin(u * 9 + i * 1.9), np: -0.3, gy: 0.6, ...both([0.4, 0.9, 0.2], i % 2 ? "punho" : "aberta") })) as Quem[]} cam={cam.p} t={c.t} /><Confete p={[0, 3.2, 5]} r={5.5} t={c.t} n={420} s={0.07} /></>, { foco: [0, 2, 1], faixa: 14, pula }); };
/** a ponta encosta e amassa a fibra */
const p10d = (c: Ctx): Saida => papel(c, 0, 0.055 * (1 - ease("io", cl((c.tt - 0.5) / 1.1))), null);
/** a pedra da coleção quica duas vezes; a cabeça dela some no pé do quadro */
const p10e = (c: Ctx): SaidaC => { const u = c.tt, a = fala("10e", 1), b = fala("10e", 2), cai = u - 1.7, y = cai < 0 ? 0.62 : cai < 0.32 ? 0.62 - 5.6 * cai * cai : cai < 0.72 ? 1.4 * (cai - 0.32) * (0.72 - cai) * 5 * 0.45 + 0.04 : cai < 0.98 ? 1.4 * (cai - 0.72) * (0.98 - cai) * 4 * 0.4 + 0.04 : 0.04, px = -1.58 + 0.34 * cl(Math.max(0, cai) / 1.1), LP: V3 = [-1.75, 0, 2.2], d = sm(a + 0.1, a + 0.75, u);
  const cam: Cam = { p: [-1.35, 0.78, 4.35], l: [-1.6, 0.66, 2.2], fov: 30 };
  return praca(c, cam, <><Vivo d={LIA} at={(v) => ({ p: seq(v, [[0, [F.alegre, seco, { np: -0.3, gy: 0.6, m0: M.alto, m1: M.altoV, h0: "aberta", h1: "aberta" }]], [cai < 0 ? 9 : 2.15, [F.espanto, seco, { mo: 0.08, np: 0.25, gy: -0.8, ny: -0.35, gx: -0.5, ...both(M.baixo, "solta") }], 0.18], [a + 0.1, [F.neutro, seco, { ag: 0.95, pit: 0.75, k0: 0.6, k1: 0.6, np: 0.35, gy: -0.8, m1: [0.1, -0.85, 0.35], m0: [0.1, -0.7, 0.35], h1: "pinca" }], 0.5, "io"]] as any), w: { pos: [LP[0], -0.34 * d, LP[2]], ry: 2.5 } })} t={u} t0={0} cam={cam.p} q={1600} seed={3} costas={<MochilaLia pedras={cai < 0 ? 5 : 4} pula={u < 1.7 ? Math.abs(Math.sin(u * 7)) : 0} />} /><Pedra p={[px, y, 2.62]} s={0.13} r={[0.2 + 6 * Math.max(0, cai), 0.4, 3 * Math.max(0, Math.min(cai, 1.2))]} />
    {COM_COLO(c, cam.p)}</>, { foco: [-1.6, 0.6, 2.4], faixa: 1.2, boke: 1.6, livre: 4, pula: u < a ? 0.2 : 0, tremor: tremor(u, [[1.7 + 0.32, 0.012]]) }); };
/** A DESCIDA: do rosto dele, pelo joelho, pela barriga, até as duas patas na pontinha */
const p10f = (c: Ctx): SaidaC => { const u = ease("io", cl((c.tt - 0.25) / (c.d - 1.3))), cam: Cam = { p: kf3(u, [[0, [0.35, 1.45, 3.0]], [0.3, [0.1, 0.55, 3.3]], [0.62, [-3.0, 0.75, 3.6]], [1, [-6.0, 0.6, 3.3]]]), l: kf3(u, [[0, [0, 1.28, 0.4]], [0.3, [-0.1, 0.35, 0.4]], [0.62, [-3.3, 0.9, -1.0]], [1, [PES[0] + 0.1, 0.62, PES[2]]]]), fov: kf(u, [[0, 34], [1, 42]]) };
  return praca(c, cam, <>{COM_COLO(c, cam.p, { treme: 1.6 * sm(0.4, 0.9, u), rabo: 0 })}<Vivo d={LIA} at={() => ({ p: P0(F.espanto, seco, { ag: 0.95, pit: 0.8, k0: 0.6, k1: 0.6, np: -0.25, nr: 0.35, mo: 0.05, m0: [0.12, -0.5, 0.5], m1: [0.12, -0.5, 0.5], h0: "aberta", h1: "aberta" }), w: { pos: [-3.7, -0.3, 1.0], ry: -2.2 } })} t={c.tt} t0={0} cam={cam.p} q={1200} seed={3} /></>, { foco: u < 0.35 ? [0, 0.9, 0.7] : u < 0.7 ? [-3, 0.9, 0] : PES, faixa: mix(2, 3.4, u), boke: 1.2, livre: 3.5 }); };
/** disfarçando */
const p10g = (c: Ctx): SaidaC => { const v = sm(0.5, 0.9, c.tt), cam: Cam = { p: [1.1, 3.1, 7.6], l: [1.1, 3.4, 1.6], fov: 26 };
  return praca(c, cam, COM_COLO(c, cam.p, { olha: [mix(-0.15, 0.6, v), mix(-0.15, 0.25, v), 1], f: { ...feliz, abre: 0, sorri: 0.2 * (1 - v), gx: mix(-0.3, 0.95, v), gy: mix(-0.3, 0.6, v), sb: 0.8, si: 0.5 * v }, rabo: 0 }), { foco: [1.1, 3.4, 1.8], faixa: 3, boke: 1 }); };
/** cinco luas lisas; no asfalto, cinco riscos */
const p10h = (c: Ctx): SaidaC => { const x = PES[0] + 0.1, cam: Cam = { p: [x - 0.7 + 0.1 * c.tt, 0.85, 2.0], l: [x, 0.3, -0.35], fov: 32 }; return praca(c, cam, <><Colo s={MIL} t={c.t} treme={1.4} />{[0, 1, 2, 3, 4].map((i) => <P key={i} geo={GEO.capo} p={[x - 0.42 + 0.21 * i, 0.012, 0.85 + 0.06 * Math.abs(i - 2)]} r={[PI / 2, 0, 0.06 * (i - 2)]} s={[0.022, 0.5, 0.012]} m="borracha" c="#e8e2f2" />)}</>, { foco: [x, 0.3, -0.2], faixa: 1.4, boke: 1.6, livre: 5 }); };
/** as noites, do outro lado: ele de olho fechado, feliz, e as duas patas na pontinha */
const noite = (i: number) => (c: Ctx): SaidaC => { const k = [500, 640, 780, 920][i], s = TAM(k), cam: Cam = { p: [-0.9 * s - 1.4, 0.75, -1.35 * s - 2.2], l: [-0.75 * s, 0.4 * s, -0.2 * s], fov: 44 }; return praca(c, cam, <><Colo s={s} t={c.t} f={{ ...feliz, palp: 1 }} treme={1.2} /><Ele t={c.tt} cam={cam.p} q={800} o={{ ...F.sorriso, ...segura(c.tt), sweat: 0, o0: 0.05, o1: 0.05, ag: 0 }} /></>, { foco: [-0.8 * s, 0.4, -0.3 * s], faixa: 6, semMil: true }); };
/** ele solta um braço; nada muda. Solta o outro; nada cai */
const p10j = (c: Ctx): SaidaC => { const u = c.tt, a = 1.2, b = 2.4, cam: Cam = { p: [0.5, 1.15, 4.4 - 0.12 * u], l: [0, 1.25, 0.4], fov: 40 }, pe = sm(3.3, 4.6, u); void pe;
  return praca(c, cam, <><Colo s={MIL} t={c.t} olha={[0.5, 0.2, 1]} f={{ ...feliz, abre: 0, sorri: 0, gx: 0.8, gy: 0.4 }} rabo={0} /><Vivo d={HEROI} at={(v) => ({ p: seq(v, [[0, [F.forca, segura(v), { np: -0.05 }]], [a, [F.desconfia, { ag: 0.05, sh: 0.2, m0: [0.55, 0.72, 0.1], h0: "aberta", m1: [0.42, -0.35, 0.4], h1: "aberta", ny: 0.4, gx: 0.5, gy: 0.4 }], 0.45], [b, [F.espanto, { mo: 0.05, ag: 0, sh: 0, m0: [0.42, -0.35, 0.4], h0: "aberta", m1: [0.42, -0.35, 0.4], h1: "aberta", ny: 0, np: -0.35, gy: 0.9 }], 0.45], [3.6, [F.murcha, { np: 0.2, gy: -0.5, ...both([0.12, -0.5, 0.45], "aberta") }], 0.5]] as any), w: { pos: [0, 0, 0.5], ry: 0.05 } })} t={u} t0={0} cam={cam.p} q={1500} seed={1} /></>, { foco: [0, 1.1, 0.7], faixa: 3, boke: 1.1 }); };
/** os dois rostos: um é do tamanho da pupila do outro */
const p10k = (c: Ctx): SaidaC => { const u = c.tt, cam: Cam = { p: [4.9 - 0.12 * u, 1.35, 5.8], l: [1.35, 2.6, 0.9], fov: 49 }, v = sm(0.8, 1.6, u);
  return praca(c, cam, <><Colo s={MIL} t={c.t} olha={[mix(0.4, -0.15, v), mix(0.15, -0.55, v), 1]} f={{ abre: 0, sorri: 0, sb: 1, si: 0.8, gx: mix(0.8, -0.2, v), gy: mix(0.4, -0.8, v) }} rabo={0} /><Vivo d={HEROI} at={(t) => ({ p: seq(t, [[0, [F.murcha, { np: -0.3, gy: 0.7, ...both([0.2, 0.1, 0.55], "aberta") }]], [1.7, [F.murcha, { np: -0.35, gy: 0.9, o0: 0.75, o1: 0.75, ...both([0.25, 0.45, 0.5], "aberta") }], 0.4]] as any), w: { pos: [0, 0, 0.5], ry: 0.5 } })} t={u} t0={0} cam={cam.p} q={1200} seed={1} /></>, { foco: [0.4, 2.2, 1.2], faixa: 4, boke: 0.9 }); };
const p10l = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.45, 1.3, 0.75], l: [1.45, 1.5, 2.5], fov: 32 }; return praca(c, cam, <Gil t={c.tt} cam={cam.p} q={1800} keys={[[0, [F.neutro, ESCREVE, { np: -0.05, gy: 0.2 }]], [0.5, [F.neutro, ESCREVE, { np: 0.28, ny: 0.45, gx: 0.6, gy: -0.6, a0: 0.35, a1: 0.35 }], 0.5]]} />, { foco: [1.5, 1.1, 2.4], faixa: 0.8, boke: 1.6, livre: 5 }); };
/** fim de mês, na fila: ele olha para baixo, vê, e olha para cima. Três meses, o quadro abre de um para o outro */
const mes = (m: number) => (c: Ctx): SaidaC => { const u = c.tt, dia = [530, 700, 880][m], s = TAM(dia), baixo = [0.35, 0.3, 0.2][m], alto = [1.7, 1.2, 1.0][m], cam: Cam = [{ p: [0.4, 1.4, 0.7], l: [1.5, 1.48, 2.5], fov: 37 }, { p: [2.9, 1.0, 6.6], l: [0.55, 1.15, 0.8], fov: 40 }, { p: [3.4, 1.5, 10.5], l: [-2.6, 1.8, 0], fov: 50 }][m] as Cam;
  return praca(c, cam, <>{m ? <><Colo s={s} t={c.t} treme={m === 2 ? 1.3 : 0} f={{ ...feliz, gx: 0.9, gy: 0.6, abre: 0 }} olha={[0.5, 0.2, 1]} /><Ele t={u} cam={cam.p} q={800} /></> : null}<Gil t={u} cam={cam.p} q={1300} keys={[[0, [F.neutro, ESCREVE, { np: 0, gy: 0 }]], [baixo, [F.neutro, ESCREVE, { np: 0.35, ny: 0.4, gx: 0.6, gy: -0.8 }], 0.3], [baixo + alto, [F.mentira, seco, ESCREVE, { np: -0.45, gy: 1, ny: 0, gx: 0 }], 0.35]]} w={m ? { pos: [1.9, 0, 2.6], ry: PI + 0.6 } : {}} /></>, { foco: [1.5, 1.1, 2.4], faixa: [1, 5, 9][m], boke: 1, livre: 5, semMil: true }); };
const p10m4 = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.55, 1.5, 0.85], l: [1.47, 1.56, 2.5], fov: 30 }; return praca(c, cam, <Gil t={c.tt} cam={cam.p} q={1800} keys={[[0, [F.mentira, seco, ESCREVE, { np: -0.45, gy: 1 }]], [fala("10m", 1) - fala("10m", 1) + 0.9, [F.mentira, seco, ESCREVE, { np: -0.4, gy: 1, mo: 0.35, mr: 0.7 }], 0.12], [1.25, [F.mentira, seco, ESCREVE, { np: -0.2, gy: 0.4, mo: 0 }], 0.2]]} />, { foco: [1.5, 1.15, 2.4], faixa: 0.8, boke: 1.6, semMil: true }); };
const p10n = (c: Ctx): SaidaC => { const u = c.tt, tr = sm(1.6, 2.4, u), cam: Cam = { p: [0.78 + 0.02 * u, 1.56, 1.05 + 0.05 * u], l: [1.47, 1.62, 2.5], fov: 31 }; return praca(c, cam, <GilE at={() => ({ p: P0(F.neutro, seco, ESCREVE, { np: 0.02, gy: -0.1, a0: 0.4 + 0.2 * tr, a1: 0.4 + 0.2 * tr, mc: -0.35 * tr + 0.06 * Math.sin(u * 23) * tr * (1 - sm(3.0, 3.3, u)), mw: 0.5 - 0.15 * sm(3.0, 3.4, u) }), w: { pos: GILP, ry: PI + 0.45 } })} t={u} t0={0} cam={cam.p} q={2000} seed={4} />, { foco: [1.48, 1.2, 2.4], faixa: 0.6, boke: 1.9, livre: 5 }); };
/** mil olhos */
const p10o = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.6, 1.25, 1.2], l: [0.2, 1.1, 8], fov: 40 }; return praca(c, cam, <Povo G={[...roda(11, () => ({ ...F.neutro, ...seco, np: -0.05, gy: 0.1 })), [TEO, [-1.6, 0, 4.6], PI - 0.3, { ...F.nervoso, ...seco }], [TURMA[4], [2.4, 0, 4.9], PI + 0.4, { ...F.nervoso, ...seco }]] as Quem[]} cam={cam.p} t={c.t} />, { foco: [0, 1.1, 6], faixa: 6, livre: 3 }); };
const p10o2 = (c: Ctx): Saida => { const k = cl((c.tt - 0.1) / 1.45), a = Math.floor(k * 20) / 20 < 0.45 ? k * 1.9 : k; return papel(c, cl(a) * 0.98 + 0.02, 0, null, c.tt > 1.6 ? cl((c.tt - 1.6) / 0.25) : 0); };
const p10o3 = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.92, 1.56, 1.25], l: [1.48, 1.58, 2.5], fov: 34 }; return praca(c, cam, <Gil t={c.tt} cam={cam.p} q={1900} keys={[[0, [F.neutro, ESCREVE, { a0: 0.5, a1: 0.5 }]], [0.1, [F.neutro, ESCREVE, { a0: 0.5, a1: 0.5, mo: 0.3, np: 0.1 }], 0.1], [0.8, [F.neutro, ESCREVE, { a0: 0.5, a1: 0.5, mo: 0, mc: -0.3 }], 0.15]]} />, { foco: [1.48, 1.2, 2.4], faixa: 0.6, boke: 1.8, livre: 5 }); };
/** ele se abaixa até a altura do menino e olha nos olhos: está dizendo a verdade, e ninguém ouve */
const p10p = (c: Ctx): SaidaC => { const u = c.tt, b = fala("10p", 1), cam: Cam = { p: mix3([1.9, 1.4, -0.4], [0.2, 1.3, 0.35], ease("io", cl((u - b + 0.6) / 1.2))), l: [0.85, 1.42, 1.9], fov: 36 }; return praca(c, cam, <><Gil t={u} cam={cam.p} q={1800} w={{ pos: [0.95, 0, 1.95], ry: PI + 0.45 }} keys={[[0, [F.neutro, ESCREVE, { mo: 0.1, np: 0.1, gy: -0.3 }]], [0.4, [F.neutro, ESCREVE, { mo: 0.3, gy: -0.3 }], 0.15], [1.6, [F.neutro, ESCREVE, { mo: 0.12, gy: -0.3 }], 0.15], [b - 0.2, [F.sorriso, { ag: 0.45, pit: 0.25, np: 0.05, gy: -0.15, gx: 0, mo: 0, mc: 0.12, a0: 0.45, a1: 0.45, ...both([0.05, -0.55, 0.45], "aberta") }], 0.5]]} /><Vivo d={HEROI} at={(v) => ({ p: seq(v, [[0, [F.murcha, { np: 0, gy: 0.4 }]], [b + 0.3, [F.murcha, { np: 0.2, gy: -0.6 }], 0.4]] as any), w: { pos: [0, 0, 0.5], ry: 0.55 } })} t={u} t0={0} cam={cam.p} q={900} seed={1} /></>, { foco: [0.95, 1.1, 1.9], faixa: 1, boke: 1.5, livre: 5 }); };
/** do alto: mil rostos virados para nós, e um só para baixo */
const p10q = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.2, 11.5, 9.5 - 0.3 * c.tt], l: [0, 0.6, 4.2], fov: 40 }; return praca(c, cam, <>{COM_COLO(c, cam.p, { rabo: 0, f: { ...feliz, abre: 0, sorri: 0, palp: 0.3 } }, { ...F.murcha, np: 0.45, gy: -0.9 })}<Povo G={roda(20, () => ({ ...cima, np: -0.55, gy: 1 })) as Quem[]} cam={cam.p} t={c.t} /></>, { foco: [0, 1, 4], faixa: 14, boke: 0.6 }); };
const mix3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
const p10a = (c: Ctx): SaidaC => { const cam: Cam = { p: [1.6 - 0.06 * c.tt, 1.5, 13.3 - 0.4 * c.tt], l: [0.2, 3.7, 0], fov: 46 }; return praca(c, cam, <>{COM_COLO(c, cam.p)}<Povo G={[[GilE, [2.6, 0, 3.0], -2.4, { ...F.neutro, ...seco, np: -0.2, gy: 0.4 }], ...roda(10, () => cima)] as Quem[]} cam={cam.p} t={c.t} /></>, { foco: [0, 2.4, 0.6] }); };
const NOITE: Partial<Plano13> = { ...CID, hora: 21.5 }, M8 = fala("10m", 1);
export const CENA10: Plano13[] = cena(([["10a", p10a, CID], ["10b", p10b1, CID], ["10b.2", p10b2, { ...CID, em: 1.75 }], ["10b.3", p10b3, { ...CID, em: fala("10b", 1) - 0.15 }], ["10c", p10c, CID], ["10c.2", p10c2, { ...CID, em: fala("10c", 1) - 0.5 }], ["10d", p10d as any], ["10e", p10e, CID], ["10f", p10f, CID], ["10g", p10g, CID], ["10h", p10h, CID],
  ["10i", noite(0), NOITE], ["10i.2", noite(1), { ...NOITE, em: 0.38 }], ["10i.3", noite(2), { ...NOITE, em: 0.72 }], ["10i.4", noite(3), { ...NOITE, em: 1.05 }], ["10j", p10j, CID], ["10k", p10k, CID], ["10l", p10l, CID], ["10m", mes(0), CID], ["10m.2", mes(1), { ...CID, hora: 16.8, em: 2.9 }], ["10m.3", mes(2), { ...CID, hora: 10.5, em: 4.9 }], ["10m.4", p10m4, { ...CID, em: M8 - 0.2 }],
  ["10n", p10n, CID], ["10o", p10o, CID], ["10o.2", p10o2 as any, { em: fala("10o", 1) - 0.1 }], ["10o.3", p10o3, { ...CID, em: fala("10o", 2) - 0.1 }], ["10p", p10p, CID], ["10q", p10q, CID]] as [string, (c: Ctx) => any, any][]).map(([id, f, o]) => [id, fixa(f), o]));
void THREE; void Turba; void Quase; void Cao; void PataQ; void QUASE; void mat;
