// 1 · Praça, dia mil (é a capa) · 10 · a mesma praça, com a descida. Direção: linha/tp13/direcao.md. ESBOÇO: forma e ação; luz e segredo entram na terceira demão.
import React from "react";
import { Cam, Ctx, Vivo } from "../v4/palco";
import { F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { P, superficie } from "../pecas/formas";
import { rnd } from "../v4/num";
import { tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { AVO, MAE } from "../elenco/adultos";
import { GilE } from "../elenco/objetos-adultos";
import { NOIVA, VIZINHO, comum } from "../v4/gente-fila";
import { Lapis } from "../v4/lugar-sala";
import { Quase } from "../pecas/cachorro/quase";
import { Colo } from "./colo";
import { Povo, Quem, feliz, forca, seco } from "./capa";
import { BASE, CALADOS, Turba, fixa } from "./coisas07";
import { Cinturao } from "./cena07";
import { PRACA, Plano13, TAM, cena, fala } from "./util";

export const MIL = TAM(1000), CID: Partial<Plano13> = { cidade: true, hora: 8.2, lugar: PRACA, sem: ["transito", "passeio"], semGente: ["roda", "mercado", "praca", "passeio-leste"] };
/** a força dele, no meio da praça: braços por baixo, joelho tremendo */
/** a boca faz força junto com o braço: parada, a cara lia como foto (boca.tsx) */
export const segura = (u: number) => ({ ...forca, mo: 0.46 + 0.13 * Math.sin(u * 3.1) + 0.06 * Math.sin(u * 7.7 + 1), np: -0.1, cp: 0.1, ag: 0.2 + 0.015 * Math.sin(u * 27), sh: 0.6, ...both([0.55, 0.72, 0.1], "aberta") });
export const Ele: React.FC<{ t: number; cam: V3; q?: number; o?: any }> = ({ t, cam, q = 1024, o = {} }) => <Vivo d={HEROI} at={(u) => ({ p: { ...seq(u, [[0, [F.forca, segura(u), o]]]) }, w: { pos: [0, 0, 0.5], ry: 0.05 } })} t={t} t0={0} cam={cam} q={q} seed={1} />;
/** a roda de gente: quem tem nome na frente, a praça atrás. `cara(i)` dá a pose */
export const roda = (n: number, cara: (i: number) => any, vao = 0): Quem[] => Array.from({ length: n }, (_, i) => { const a = mix(-1.25, 1.25, (i + 0.5) / n) + 0.05 * rnd(i), r = 7.2 + 1.3 * (i % 2) + 0.4 * rnd(i + 9), x = Math.sin(a) * r, z = Math.cos(a) * r - 1; return [comum(i), [x, 0, z] as V3, a + PI, cara(i), { k: 0.5 + 0.08 * rnd(i + 3) }] as Quem; }).filter((q) => Math.abs(q[1][0]) > vao);
/** a praça cheia: meia-lua de gente na frente e dos lados (barata, repetida); a frente da câmera fica livre pelo `livre` */
export const MILGENTE = (i: number): [V3, number] => { const f = i % 5, a = mix(-2.05, 2.05, (Math.floor(i / 5) + 0.5 * rnd(i)) / 19), r = 9.4 + 1.25 * f + 0.5 * rnd(i + 5), x = Math.sin(a) * r, z = Math.cos(a) * r - 1; return [[x, 0, z], a + PI]; };
export const praca = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { pula?: number; semMil?: boolean; livre?: number; /** ninguém da multidão à direita deste x: figurante simples cortado pela borda do quadro */ borda?: number } = {}): SaidaC => { const { pula = 0, semMil, livre = 3.2, borda = 99, ...s } = o, k0 = BASE.v ?? cam.p; return { arte: 2, cam, foco: [0, 1.1, 0.6], faixa: 14, boke: 0.8, sombra: { p: [0, 1, 0], r: 9 }, nos: <>{nos}{semMil ? null : <Turba n={95} t={c.t} cam={k0} perto={BASE.v ? 10 : 0} caras={CALADOS} pula={pula} onde={(i) => { const q = MILGENTE(i), dx = q[0][0] - k0[0], dz = q[0][2] - k0[2]; return q[0][0] > borda || Math.hypot(dx, dz) < livre || (k0[2] > 6 && (q[0][2] > k0[2] - 4 || Math.abs(q[0][0]) < 2.4 + 0.25 * q[0][2])) ? null : q; }} />}</>, ...s }; };
export const COM_COLO = (c: Ctx, cam: V3, p: Partial<React.ComponentProps<typeof Colo>> = {}, ele: any = {}) => <><Colo s={MIL} t={c.t} {...p} /><Ele t={c.tt} cam={cam} o={ele} />{/* o cinturão do campeão (07n), frouxo, duas voltas */}<Cinturao c={[0, 0.44, 0.5]} r={0.255} voltas={2} placa={0.6} /></>;

/** do tênis ao focinho: a câmera sobe e não para de subir */
const p01a = (c: Ctx): SaidaC => { const u = ease("io", cl(c.tt / Math.min(c.d, 4.2))), cam: Cam = { p: kf3(u, [[0, [0.35, 0.28, 2.1]], [0.45, [0.5, 1.0, 3.6]], [1, [1.6, 1.5, 13.5]]]), l: kf3(u, [[0, [0, 0.14, 0.5]], [0.4, [0, 1.0, 0.4]], [1, [0.2, 3.9, 0]]]), fov: mix(28, 46, Math.min(1, u * 1.6)) };
  return praca(c, cam, <>{COM_COLO(c, cam.p)}<Povo G={[[GilE, [2.9, 0, 2.6], -2.2, { ...F.neutro, ...seco, np: -0.2, gy: 0.4 }], ...roda(12, () => ({ ...F.espanto, ...seco, np: -0.3, gy: 0.6 }), 2.9)] as Quem[]} cam={cam.p} t={c.t} /></>, { foco: u < 0.5 ? [0, 0.6, 0.6] : [0, 2.4, 0.6] }); };
const p01b = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.62, 0.17, 1.85], l: [0.04, 0.16, 0.5], fov: 20 }; return praca(c, cam, COM_COLO(c, cam.p), { foco: [0.1, 0.3, 0.6], faixa: 0.6, boke: 2 }); };
/** a língua: um tapete que sai da boca lá em cima e deita no topete dele */
const Lingua: React.FC<{ t: number }> = ({ t }) => <P geo={superficie("tp13-lingua", (u, v) => { const a = (u - 0.5) * 2, [y, z] = v < 0.55 ? [mix(2.25, 1.24, v / 0.55), mix(-1.0, 0.2, Math.pow(v / 0.55, 0.8))] : [1.24 - 0.16 * Math.pow((v - 0.55) / 0.45, 2), mix(0.2, 0.86, (v - 0.55) / 0.45)], l = 0.52 * (1 - 0.5 * Math.pow(Math.max(0, v - 0.8) / 0.2, 2)); return [a * l, y - 0.14 * a * a - 0.03 * Math.exp(-a * a * 60), z]; }, 40, 60, 0.07)} p={[0.02, 0.012 * Math.sin(t * 2.3), 0]} m="borracha" c="#ff7f93" />;
const p01c = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.7, 1.12, 3.5 - 0.06 * c.tt], l: [0.05, 1.3, 0.2], fov: 42 }, u = sm(0.1, 0.5, c.tt), g = (c.tt * 0.9) % 1;
  return praca(c, cam, <><Quase p={[0.05, -1.5, -7.6]} s={MIL} t={c.t} pose="quatro" f={{ ...feliz, abre: 0.85 }} cab={[0.12, 0.05, 0.04]} /><Lingua t={c.t} /><Ele t={c.tt} cam={cam.p} q={1400} o={{ ...F.tedio, ...segura(c.tt), hs: 0.14 * u, tu: -0.4, np: 0.06, gy: 0.5, gx: 0.1 }} />
    <P geo={GEO.sphL} p={[0.3, 1.02 - 1.0 * g * g, 0.98]} s={[0.05, 0.08, 0.05]} m="vidro" c="#bfe8ff" /></>, { foco: [0, 1.1, 0.8], faixa: 2.2, boke: 1.2 }); };
const p01d = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.8 - 0.04 * c.tt, 1.42, -0.8], l: [0.55, 1.12, 2.7], fov: 34 };
  return praca(c, cam, <><Ele t={c.tt} cam={cam.p} q={512} o={both([0.1, -0.85, 0.05], "aberta")} /><Povo G={[[GilE, [0.95, 0, 2.7], PI + 0.25, { ...F.neutro, ...seco, np: -0.05, gy: 0.2, m1: [0.05, 0.12, 0.8], h1: "pinca", m0: [0.1, -0.45, 0.6], h0: "aberta" }], ...roda(20, (i) => ({ ...[F.nervoso, F.espanto][i % 2], ...seco, np: -0.3, gy: 0.7 }))] as Quem[]} cam={cam.p} t={c.t} /><Lapis p={[0.62, 1.42, 2.2]} r={[0.5, 0, 2.7]} s={1.3} /></>, { foco: [0.7, 1.35, 2.3], faixa: 0.9, boke: 1.8, livre: 12.5 }); };
const p01e = (c: Ctx): SaidaC => { const cam: Cam = { p: [0.9 - 0.08 * c.tt, 1.7, 8.4 - 0.15 * c.tt], l: [0.95, 2.6, 0.3], fov: 42 };
  return praca(c, cam, COM_COLO(c, cam.p, { rabo: 1 }, { gy: 0.3, gx: 0.2 }), { foco: [0.6, 2, 0.8], faixa: 6, borda: 8.5 }); };
/** o olho dele, do tamanho do menino, olha para o lado */
const p01e2 = (c: Ctx): SaidaC => { const d = sm(0.35, 0.8, c.tt), cam: Cam = { p: [0.45, 1.9, 6.6 - 0.12 * c.tt], l: [1.2, 2.3, 0.8], fov: 40 };
  return praca(c, cam, COM_COLO(c, cam.p, { olha: [mix(-0.1, 0.55, d), mix(-0.1, 0.05, d), 1], f: { ...feliz, sorri: 1 - d, abre: 0.75 * (1 - d), gx: 0.95 * d, gy: 0.4 * d, sb: d }, rabo: 0.5 * (1 - d) }, { gy: 0.6, gx: 0.4, np: -0.2 }), { foco: [1.2, 2.6, 1], faixa: 5, livre: 7.5, borda: 8.5 }); };
/** os adultos olham para cima, juntos; as crianças olham para eles */
const p01f = (c: Ctx): SaidaC => { const cam: Cam = { p: [0, 1.35, 0.9], l: [0, 1.25, 6], fov: 42 }, cima = (i: number) => (u: number) => ({ p: seq(u, [[0, [F.nervoso, seco]], [0.35 + 0.05 * i, [F.mentira, seco, { np: -0.75, gy: 1 }], 0.25]]) });
  const A: [any, number, number][] = [[MAE, -1.5, 4.4], [VIZINHO, -0.5, 4.8], [AVO, 0.78, 4.45], [comum(10), 1.75, 4.8]], K: [any, number, number][] = [[TEO, -1.75, 3.8], [LIA, 0.02, 3.6], [TURMA[4], 1.8, 3.9]];
  return praca(c, cam, <>{A.map(([d, x, z], i) => { const at = (u: number) => ({ ...cima(i)(u), w: { pos: [x, 0, z] as V3, ry: PI } }); return typeof d === "function" ? React.createElement(d, { key: i, at, t: c.tt, t0: 0, cam: cam.p, q: 900, seed: i }) : <Vivo key={i} d={d} at={at} t={c.tt} t0={0} cam={cam.p} q={900} seed={i + 2} />; })}
    {K.map(([d, x, z], i) => <Vivo key={`k${i}`} d={d} at={(u) => ({ p: seq(u, [[0, [F.neutro, { gy: 0.3 }]], [0.8, [F.desconfia, { ny: x < 0 ? -0.7 : 0.7, np: -0.25, gy: 0.5 }], 0.25]]), w: { pos: [x, 0, z] as V3, ry: PI } })} t={c.tt} t0={0} cam={cam.p} q={768} seed={i + 9} />)}<Povo G={roda(10, () => ({ ...F.mentira, ...seco, np: -0.5, gy: 1 }))} cam={cam.p} t={c.t} /></>, { foco: [0, 1.4, 4.5], faixa: 3, livre: 11 }); };
const p01g = (c: Ctx): SaidaC => { const cam: Cam = { p: [-0.5, 0.17, 1.6], l: [-0.03, 0.19, 0.5], fov: 23 }, preto = c.tt > 0.62 && c.tt < 0.74; return praca(c, cam, COM_COLO(c, cam.p, {}, { ag: 0.2 + 0.16 * sm(0.55, 0.62, c.tt) }), { foco: [0.1, 0.3, 0.6], faixa: 0.5, boke: 2, tremor: tremor(c.tt, [[0.62, 0.03]]), ...(preto ? { dom: <div style={{ position: "absolute", inset: 0, background: "#000" }} /> } : {}) } as any); };
/** ele encolhe até caber na sombra de um bolso */
const p01h = (c: Ctx): SaidaC => { const u = ease("io", cl((c.tt - 0.5) / (c.d - 1))), s = mix(MIL, TAM(1), 1 - (1 - u) ** 3), /* encolhe em cima das mãos dele, desce pelo lado e chega ao colo: nem atravessa o corpo, nem tapa o rosto */ onde = (k: number): V3 => kf3(k, [[0, [0, 0.9, -1.4]], [0.42, [0.05, 1.28, 0.25]], [0.7, [0.6, 0.78, 0.72]], [1, [0, 0.4, 0.98]]]), tU = (v: number) => ease("io", cl((v - 0.5) / (c.d - 1))), cam: Cam = { p: kf3(u, [[0, [1.6, 1.6, 12]], [1, [0.25, 1.0, 2.1]]]), l: kf3(u, [[0, [0, 3.4, 0]], [1, [0, 0.76, 0.55]]]), fov: mix(46, 37, u) };
  return praca(c, cam, <><Quase p={onde(u)} s={s} t={c.t} pose="senta" f={{ ...feliz, sorri: 1 }} rabo={0.6} topete={0.5} idade={0} /><Vivo d={HEROI} at={(v) => { const D = onde(tU(v)), k = 0.001 + sm(0.3, 0.45, tU(v)) * (1 - sm(0.86, 1, tU(v))); return { p: seq(v, [[0, [F.forca, segura(v)]], [1.3, [F.sorriso, { sweat: 0, line: 0, cp: 0, ag: 0, pit: 0, sh: 0, np: 0.24, gy: -0.7, m0: [-0.12, -0.42, 0.6], m1: [-0.12, -0.42, 0.6], h0: "aberta", h1: "aberta", nr: 0.03 * Math.sin(v * 3) }], 0.6]]), w: { pos: [0, 0, 0.5], ry: 0.05, w0: [[D[0] + 0.15, D[1] + 0.14, D[2] - 0.02], k], w1: [[D[0] - 0.15, D[1] + 0.14, D[2] - 0.02], k] } }; }} t={c.tt} t0={0} cam={cam.p} q={1400} seed={1} /></>, { foco: [0, mix(2, 0.95, u), 0.6], faixa: mix(10, 1.4, u) }); };
export const CENA01 = cena([["01a", p01a, CID], ["01b", fixa(p01b), CID], ["01c", fixa(p01c), CID], ["01d", fixa(p01d), CID], ["01e", fixa(p01e), CID], ["01e.2", fixa(p01e2), { ...CID, em: fala("01e", 1) - 0.1 }], ["01f", fixa(p01f), CID], ["01g", fixa(p01g), CID], ["01h", p01h, CID]]);
void DUDA; void M; void kf;
