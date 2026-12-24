// TP5 · cena 16 · «Posso abrir?» · a cidade em roda, os dois no meio. Você de costas para nós até o fim: o único rosto é o da Lia, com o sol nela.
// Coordenadas de `CASA5` (praça): você em z 2,95 virado para +z (oeste, a roda atrás dela); a Lia em z 3,75 virada para o sol.
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { Vivo } from "./vivo5";
import type { SaidaC } from "../cidade/cena";
import { F, Pose, PoseP, World, seq, soma, solve } from "../v4/cena-util";
import { W3 } from "../v4/atuar";
import { PI, V3, add3, cl, ease, kf, mix, mix3, sm } from "../v4/num";
import { LEMBRA } from "../v4/efeitos";
import { AMIGO } from "../elenco/teo";
import { DUDA, Def5, HEROI, LIA, TEO } from "./gente5";
import { Pombo } from "./coisas-1";
import { em, palavra } from "./tempo";
import { At, Ele, P5, sopra } from "./cena01";
import { C04 } from "./cena04";
import { CasaFora } from "./lugar-fora5";
import { ELE16, Frente, LIA16, MAO16, PRACA, PoDeVidro, Povo, liaFecha } from "./cena15";
import type { Plano5 } from "./ep5";

const T = (n: number, d = 0, u = 0) => em(16, n, u, d);
/** centro da cabeça de alguém, no lugar do plano */
export const cabecaDe = (d: Def5, at: At, t: number): V3 => { const s = at(t), j = solve(d, s.p, s.w); return W3(j, j.head); };
const espalha = (i: number): PoseP => ({ ...[F.fofo, F.espanto, F.neutro][i % 3], blush: 0.2, tears: 0.15, m0: [-0.1, -0.02, 0.45], m1: [-0.1, 0.03, 0.48], h0: "aberta", h1: "aberta", nr: 0.05 * ((i % 5) - 2) });
/** a roda de gente: a frente em volta, o povo atrás, o pó de vidro no ar */
const Roda: React.FC<{ c: Ctx; cam: Cam; pose?: (i: number) => PoseP; r?: number; a0?: number; a1?: number; n?: number; q?: number; casa?: boolean }> = ({ c, cam, pose = espalha, r = 3.1, a0 = -1.6, a1 = 1.6, n = 140, q, casa }) => <><Frente c={c} cam={cam} meio={[0, 0, 3.4]} r={r} a0={a0} a1={a1} pose={pose} q={q} /><Povo c={c} cam={cam} n={n} meio={[0, 0, 3.4]} raio={[r + 0.9, 11]} />{casa ? <CasaFora t={c.t} cai={9} pano={null} /> : null}<PoDeVidro p={[0, 1.6, 3]} t={c.t} n={70} s={[7, 3, 5]} /></>;

// ---------- a Lia, do começo ao fim da cena (uma pose só, contínua)
const VE = T(5);
export const lia16: At = (q) => { const f = liaFecha(q), chega = sm(T(19), T(19, 0.9), q), z = mix(LIA16[2], 3.42, chega); return { p: seq(q, [[T(1) - 4, [f.p]], [T(1), [{ mo: 0.12, nr: 0.1, b0: 0.3, b1: 0.3 }], 0.2], [T(1, 0.9), [{ mo: 0, nr: 0.06 }], 0.15],
    [VE, [{ fe: 0, o0: 0.55, o1: 0, mw: 0.24, nr: 0.05 }], 0.3], [VE + 1.25, [{ o1: 0.7, o0: 1.0 }], 0.3], [T(6), [F.neutro, { o0: 1.06, o1: 1.06, gx: -0.12, gy: 0.35, mw: 0.22, mc: 0.05, np: -0.1 }], 0.3], [T(6, 0.75), [{ gx: 0.3, gy: 0.05, nr: 0.06 }], 0.35], [T(6, 1.5), [{ gx: -0.25, gy: -0.2, nr: -0.05 }], 0.35], [T(6, 2.15), [{ gx: 0, gy: 0.1, nr: 0 }], 0.3],
    [T(8), [F.neutro, { mo: 0.12, mw: 0.3, np: -0.08, gy: 0.1 }], 0.12], [T(8, 0.6), [{ mo: 0 }], 0.1], [T(10), [F.desconfia, { fg: 0, gx: 0.5, gy: 0.8, nr: 0.16, mv: 0.35, puff: 0.4, m0: [-0.24, 0.12, 0.52], h0: "punho" }], 0.25], [T(11, -0.05), [F.neutro, { gx: 0, gy: 0.1, nr: 0, puff: 0, mv: 0, mo: 0.1, sh: 1, m0: [0.45, -0.25, 0.45], h0: "aberta", b0: 0.5, b1: 0.5 }], 0.2, "back"], [T(11, 0.75), [{ sh: 0.1, mo: 0.08 }], 0.2], [T(12), [{ mo: 0, m0: [0.12, -0.7, 0.12], h0: "solta", b0: 0.2, b1: 0.2, np: 0.02 }], 0.3],
    [T(17), [F.neutro, { gy: 0.15, np: -0.08, nr: 0.08 }], 0.4], [T(18, 0.5), [F.espanto, { o0: 1.22, o1: 1.22, mo: 0.02, mw: 0.2, np: -0.1, gy: 0.2 }], 0.5], [T(19, 0.4), [{ o0: 1.1, o1: 1.1, np: -0.2, gy: 0.4 }], 0.4], [T(20), [{ mo: 0.12, mw: 0.3 }], 0.12], [T(20, 0.8), [{ mo: 0 }], 0.1], [T(22), [F.desconfia, { fg: 0, gy: 0.4, np: -0.2, nr: 0.2, o0: 0.8, o1: 1.0, mv: 0.2 }], 0.3], [T(22, 0.9), [{ nr: -0.18, gx: 0.2 }], 0.3], [T(23), [F.neutro, { nr: 0.04, mo: 0.12, np: -0.18, gy: 0.35, mc: 0.1 }], 0.15], [T(23, 1.9), [F.sorriso, { np: -0.18, gy: 0.35, mc: 0.9, blush: 0.7, tears: 0.5 }], 0.4]]), w: { pos: [0, 0, z], ry: PI, w1: [MAO16, 1 - sm(T(19, 0.9), T(20), q)] } }; };
/** você, de costas: a cabeça conta tudo */
export const ele16: At = (q) => ({ p: { ...seq(q, [[T(1) - 4, [F.nervoso, { sweat: 0, m1: [0.14, -0.9, 0.1], h1: "solta", np: 0.1 }]], [T(2, 0.7), [{ m1: [-0.05, 0.75, 0.15], h1: "aberta" }], 0.3], [T(2, 1.7), [{ m1: [0.14, -0.9, 0.1], h1: "solta", sh: 0.5 }], 0.35], [T(3, 1.9), [{ m1: [-0.25, 0.1, 0.72], h1: "aberta" }], 0.5, "sm"], [T(4, -0.55), [{ m1: [0.0, -0.45, 0.4] }], 0.5, "sm"], [T(4, 0.4), [{ m1: [0.14, -0.9, 0.1], h1: "solta", sh: 0.2 }], 0.4], [T(6), [{ sh: 0.6, np: 0.02 }], 0.6], [T(12), [F.triste, { np: 0.62, cp: 0.22, sh: 0, ag: 0.06, m1: [0.14, -0.95, 0.05] }], 0.6, "sm"], [T(14), [{ np: 0.5 }], 0.6], [T(14, 0.9), [{ np: -0.02, cp: 0.02, ag: 0 }], 1.5, "sm"], [T(17), [{ np: -0.02, sh: -0.05, cp: -0.04 }], 0.5], [T(19), [{ np: 0.16, cp: 0.08 }], 0.8]]), tu: kf(q, [[T(1), 0.35], [T(12), 0.35], [T(12, 0.7), 1, "sm"], [T(14, 0.9), 1], [T(14, 2.3), 0.3, "sm"], [T(17), 0.2], [T(17, 0.8), -0.15, "back"]]) + 0.05 * Math.sin(q * 9) }, w: { pos: ELE16, ry: 0, w0: [MAO16, 1 - sm(T(19, 0.9), T(20), q)] } });
const Lia: React.FC<{ c: Ctx; cam: Cam; at?: At; q?: number }> = ({ c, cam, at = lia16, q = 1500 }) => <Vivo d={LIA} at={at} t={c.t} t0={c.t - c.tt - 1} cam={cam.p} q={q} seed={2} />;
const HL = (t: number, at: At = lia16) => cabecaDe(LIA, at, t), HE = (t: number, at: At = ele16) => cabecaDe(HEROI, at, t);
/** o rosto dela em cheio, com o ombro dele na beira do quadro */
const rosto = (c: Ctx, z: number, fov: number, o: { dx?: number; dy?: number; roda?: number; nos?: React.ReactNode; pose?: (i: number) => PoseP; semEle?: boolean } = {}): SaidaC => { const H = HL(c.t), cam: Cam = { p: [H[0] + (o.dx ?? -0.34), H[1] + 0.03 + (o.dy ?? 0), H[2] - z], l: [H[0], H[1] - 0.03, H[2]], fov }; return { cam, foco: add3(H, [0, 0, -0.2]), faixa: 0.55, boke: 1.9, nos: <><Lia c={c} cam={cam} q={2000} /><Roda c={c} cam={cam} pose={o.pose} n={110} />{o.nos}</> }; };

// 16a · «"Posso abrir?", a Lia pergunta.» · o rosto dela, de olho fechado, de frente para o sol; a mão dela aperta a dele. Atrás, a cidade parada.
const p16a: P5 = (c) => rosto(c, 1.45 - 0.05 * c.tt, 34);
// 16b · «Você está sem o saco, na frente da cidade inteira.» · baixo, atrás dele: a roda de gente fecha o horizonte e a roda-gigante sobe por cima de todos; a mão dele procura o saco na cabeça e só acha o topete.
const p16b: P5 = (c) => { const { t, tt } = c, cam: Cam = { p: [0.75 - 0.12 * tt, 0.62, 0.55 + 0.1 * tt], l: [0.05, 1.5, 3.8], fov: 56 }; return { cam, foco: [0, 0.9, 3], faixa: 2, boke: 0.8, nos: <><Ele c={c} cam={cam} at={ele16} /><Lia c={c} cam={cam} /><Roda c={c} cam={cam} a0={-1.45} a1={1.45} n={170} /></> }; };
// 16c · «Se ela abrir os olhos, vai ver outra pessoa, como todo mundo.» · a mão dele sobe até quase tapar os olhos dela, para por um palmo de distância, e treme.
const p16c: P5 = (c) => { const { t, tt } = c, H = HL(t), cam: Cam = { p: [H[0] - 0.62 + 0.04 * tt, H[1] + 0.1, H[2] - 1.35], l: [H[0] + 0.02, H[1] - 0.05, H[2] - 0.15], fov: 38 }; return { cam, foco: add3(H, [0, 0, -0.2]), faixa: 0.8, boke: 1.6, nos: <><Lia c={c} cam={cam} q={1900} /><Ele c={c} cam={cam} at={(q) => { const s = ele16(q), k = sm(T(3, 1.7), T(3, 2.4), q) * (1 - sm(T(4, -0.6), T(4, -0.1), q)); return { p: s.p, w: { ...s.w, w1: [add3(HL(q), [0.05, 0.03 + 0.006 * Math.sin(q * 26), -0.44]), k] } }; }} /><Roda c={c} cam={cam} n={100} /></> }; };
// 16d · (silêncio) «Pode.» · só as duas mãos dadas, no sol. A dele fecha.
const p16d: P5 = (c) => { const { t, tt } = c, cam: Cam = { p: [MAO16[0] - 0.75, MAO16[1] + 0.16, MAO16[2] - 0.35 + 0.02 * tt], l: add3(MAO16, [0.02, 0.0, 0.02]), fov: 33 }; return { cam, foco: MAO16, faixa: 0.45, boke: 2, nos: <><Ele c={c} cam={cam} at={ele16} q={300} /><Lia c={c} cam={cam} q={300} /><Roda c={c} cam={cam} n={60} /></> }; };
// 16e · «Ela abre um olho, depois o outro.» · em cheio; o sol acende um, depois o outro. Ninguém respira.
const p16e: P5 = (c) => rosto(c, 0.98 - 0.02 * c.tt, 30, { dx: -0.14 });
// 16f · «E olha para você, sem pressa nenhuma.» · nenhum espanto: ela estuda, como estuda pedra. O topete, a orelha, o queixo.
const p16f: P5 = (c) => rosto(c, 1.12 + 0.07 * c.tt, 33, { dx: -0.2 });
// ---------- o Teo e a Duda
const TE: V3 = [-1.05, 0, 4.35], DU: V3 = [-1.72, 0, 4.3];
const Dupla: React.FC<{ c: Ctx; cam: Cam; teo: At; duda?: At; q?: number }> = ({ c, cam, teo, duda, q = 1400 }) => <><Vivo d={TEO} at={teo} t={c.t} t0={c.t - c.tt - 1} cam={cam.p} q={q} seed={3} /><Vivo d={DUDA} at={duda ?? ((v) => ({ p: seq(v, [[0, [F.neutro, { m0: [-0.2, 0.18, 0.5], m1: [-0.2, 0.18, 0.52], h0: "aberta", h1: "aberta", gx: -0.5 }]]]), w: { pos: DU, ry: PI - 0.4 } }))} t={c.t} t0={c.t - c.tt - 1} cam={cam.p} q={q} seed={4} /></>;
// 16g · «"Quem é, Lia?", o Teo pergunta. "Quem você está vendo?"» · o Teo passa entre dois adultos, de celular erguido… e abaixa o celular. Ao lado, a Duda, com o papel dobrado na mão.
const p16g: P5 = (c) => { const { t, tt } = c, cam: Cam = { p: [-1.05, 1.02, 2.5 + 0.05 * tt], l: [-1.32, 0.94, 4.3], fov: 38 }; return { cam, foco: [-1.2, 1, 4.2], faixa: 0.9, boke: 1.5, nos: <><Dupla c={c} cam={cam} teo={(q) => { const v = q - t + tt; return { p: soma(AMIGO.mania.abaixa(v), { ny: -0.2, gx: -0.4, mo: v < 1.1 || v > 1.7 ? 0.13 * Math.abs(Math.sin(v * 13)) : 0 }), w: { pos: TE, ry: PI - 0.35 } }; }} /><Roda c={c} cam={cam} n={110} /></> }; };
// 16h · «"Um menino."» · a Lia, sem tirar os olhos dele.
const p16h: P5 = (c) => rosto(c, 1.25, 33);
// 16i · «"Que menino?"» · a cidade inteira se inclina um palmo, na mesma hora; o Teo mais que todos.
const p16i: P5 = (c) => { const { t, tt } = c, k = ease("back", cl((tt - 0.12) / 0.3)), cam: Cam = { p: [-0.35, 1.1, 1.5], l: [-0.55, 1.05, 4.6], fov: 50 }; return { cam, foco: [-0.8, 1, 4.4], faixa: 2, boke: 0.8, nos: <><Dupla c={c} cam={cam} teo={() => ({ p: seq(0, [[0, [F.espanto, { ag: 0.02 + 0.2 * k, cp: 0.26 * k, np: 0.02, mo: 0.18 * Math.abs(Math.sin(tt * 14)), m1: [0.05, -0.8, 0.3], h1: "punho" }]]]), w: { pos: TE, ry: PI - 0.35 } })} /><Lia c={c} cam={cam} /><Roda c={c} cam={cam} a0={-1.7} a1={1.7} pose={(i) => ({ ...espalha(i), cp: 0.3 * k, np: -0.05, nr: 0.22 * k * (i % 2 ? 1 : -1) })} n={150} /></> }; };
// 16j · «Ela pensa.» · bochecha cheia, olho no céu.
const p16j: P5 = (c) => rosto(c, 1.25 + 0.03 * c.tt, 33, { dx: -0.26 });
// 16k · «"Não sei. Nunca vi esse menino."» · ela sobe os ombros até a orelha.
const p16k: P5 = (c) => rosto(c, 1.4, 35, { dx: -0.3 });
// 16l · «Você olha para o chão.» · atrás dele: a cabeça cai; o topete cai depois.
const costas = (c: Ctx, o: { d?: number; h?: number; dx?: number; fov?: number; n?: number } = {}): SaidaC => { const H = HE(c.t), cam: Cam = { p: [H[0] + (o.dx ?? 0.42), H[1] + (o.h ?? 0.12), H[2] - (o.d ?? 1.5)], l: [0.02, 0.92, 3.3], fov: o.fov ?? 38 }; return { cam, foco: [0, 0.95, 2.95], faixa: 0.9, boke: 1.5, nos: <><Ele c={c} cam={cam} at={ele16} q={900} /><Lia c={c} cam={cam} /><Roda c={c} cam={cam} n={120} /></> }; };
const p16l: P5 = (c) => costas(c, { d: 1.6 - 0.05 * c.tt });
// 16m · «Mais um que não é você.» · o chão: a sombra comprida dele, de topete caído, e a dela, de maria-chiquinha torta, de mãos dadas. A dela não solta.
const p16m: P5 = (c) => { const { t, tt } = c, cam: Cam = { p: [-1.35 + 0.1 * tt, 1.9, 2.2], l: [0.25, 0.05, 4.4], fov: 42, roll: -0.05 }; return { cam, foco: [0.1, 0.2, 3.7], faixa: 2, boke: 0.7, nos: <><Ele c={c} cam={cam} at={ele16} q={300} /><Lia c={c} cam={cam} q={500} /><Pombo p={[1.05, 0, 4.7]} ry={-1.8} s={1.1} t={t} cab={[0.4 * Math.max(0, Math.sin(tt * 5)), 0, 0]} seed={2} /></> }; };
// 16n · «E, bem devagar, você levanta a cabeça.» · a câmera, que vinha rodeando, para. O topete sobe um dedo de cada vez.
const p16n: P5 = (c) => costas(c, { d: 1.5 - 0.12 * ease("out", cl(c.tt / 1.2)), dx: mix(0.75, 0.3, ease("out", cl(c.tt / 1.1))), h: 0.04, fov: 36 });
/** um plano da cena 4, lembrado agora */
const lembra = (id: string, off: number, zoom = 0): P5 => (c) => { const i = C04.findIndex((p) => p.id === id), p = C04[i], d = (C04[i + 1]?.t0 ?? p.t0 + 3) - p.t0, tt = Math.min(off + c.tt * 0.8, d - 0.02), s = p.f({ ...c, t: p.t0 + tt, tt, d }); return { ...s, cam: { ...s.cam, fov: s.cam.fov * (1 - zoom * (c.tt / c.d)) }, filtro: LEMBRA.filtro, vin: 0.12 }; };
// 16o · «Porque só existe um menino que a Lia nunca viu.» · de dentro do saco, como ele viu: dois furos, e a Lia do lado de lá, encostando a orelha no papel.
const p16o = lembra("04f3", 0.0, 0.1);
// 16p · «Ele mora com ela, e está sempre de saco.» · os dois no café da manhã, dois sorrisos com o mesmo buraco; e o saco atrás da cortina.
const p16p = lembra("04g3", 0.1, 0.06), p16p2 = lembra("04h2", 0.05, 0.05);
// 16q · «É de você que ela sente falta.» · atrás dele: os ombros descem; o topete fica em pé de uma vez.
const p16q: P5 = (c) => costas(c, { d: 1.3 - 0.06 * c.tt, dx: 0.36, h: 0.02, fov: 36 });
// 16r · «"Lia. Sou eu."» · o rosto dela: nada… e os olhos crescem, bem devagar.
const p16r: P5 = (c) => rosto(c, 1.1 - 0.06 * c.tt, 31, { dx: -0.16 });
// 16s · «Ela chega mais perto.» · de lado, por trás do ombro dele: ela vem, na ponta do pé, até o nariz quase encostar.
const p16s: P5 = (c) => { const { t, tt } = c, H = HE(t), cam: Cam = { p: [H[0] + 0.62, H[1] + 0.1, H[2] - 1.05], l: [0.02, H[1] - 0.12, 3.25], fov: 40 }; return { cam, foco: [0, 0.95, 3.3], faixa: 0.9, boke: 1.6, nos: <><Ele c={c} cam={cam} at={ele16} q={800} /><Lia c={c} cam={cam} q={1700} at={(q) => { const s = lia16(q), k = sm(T(19), T(19, 0.9), q); return { ...s, w: { ...s.w, pos: [0, 0.05 * sm(T(19, 0.8), T(19, 1.2), q), (s.w.pos as V3)[2]] }, p: soma(s.p, { y: 0.03 * Math.abs(Math.sin(k * 9)) }) }; }} /><Roda c={c} cam={cam} n={110} /></> }; };
// 16t · «"Você é assim?"» · a mão dela põe no topete, que ela conhece; e desce, aberta, pelo rosto dele, que nós não vemos: a palma e a manga estão no caminho.
const toca: At = (q) => { const s = lia16(q), H = HE(q), v = q - T(20), y = kf(v, [[-0.2, 0.0], [0.15, 0.0], [0.55, -0.1, "sm"], [1.2, -0.2, "sm"]]); return { p: { ...s.p, ny: 0, np: -0.16 }, w: { ...s.w, w1: undefined, al0: 1.55, w0: [add3(H, [0.27, y, 0.05]), sm(-0.35, 0, v)] } }; };
const p16t: P5 = (c) => { const { t, tt } = c, H = HL(t, toca), cam: Cam = { p: [H[0] + 0.95, H[1] + 0.34, H[2] - 0.92], l: [0.0, H[1] - 0.0, H[2] - 0.28], fov: 38 }; return { cam, foco: [0, H[1], H[2] - 0.2], faixa: 0.7, boke: 1.7, nos: <><Ele c={c} cam={cam} at={ele16} q={800} /><Lia c={c} cam={cam} at={toca} q={1700} /><Roda c={c} cam={cam} n={100} /></> }; };
// 16u · «"Eu não sei", você diz. "Como eu sou?"» · por trás das maria-chiquinhas: a cabeça dela tapa o rosto dele; só o topete, por cima, treme na pergunta.
const p16u: P5 = (c) => { const { t, tt } = c, H = HL(t), cam: Cam = { p: [H[0] + 0.02, H[1] + 0.06, H[2] + 0.98], l: [0, H[1] + 0.06, 2.9], fov: 40 }; return { cam, foco: [0, H[1], H[2]], faixa: 0.8, boke: 1.4, nos: <><Ele c={c} cam={cam} q={600} at={(q) => { const s = ele16(q); return { p: { ...s.p, tu: 0.1 + 0.12 * Math.sin(q * 17), nr: 0 }, w: s.w }; }} /><Lia c={c} cam={cam} q={900} at={(q) => { const s = lia16(q); return { p: { ...s.p, nr: 0.04 * Math.sin((q - t + tt) * 3) }, w: { ...s.w, pos: [0, 0.07, 3.3] } }; }} /><Roda c={c} cam={cam} a0={PI - 1.2} a1={PI + 1.2} n={60} casa /></> }; };
// 16v · «Ela olha mais um pouco.» · cabeça para um lado, cabeça para o outro.
const p16v: P5 = (c) => rosto(c, 1.0, 32, { dx: -0.12 });
// 16w · «"Eu achei que você era mais feio."» · séria até o ponto final. Atrás, a Duda solta um riso pelo nariz.
const p16w: P5 = (c) => { const v = c.tt; return rosto(c, 1.12, 34, { dx: -0.22, nos: <Vivo d={DUDA} t={c.t} t0={c.t - c.tt - 1} cam={[0, 1, 2]} q={900} seed={4} at={() => ({ p: soma(seq(v, [[0, [F.neutro, { m0: [-0.2, 0.0, 0.5], m1: [-0.2, 0.0, 0.52], gx: 0.3 }]], [1.75, [F.sorriso, { fe: 1, puff: 0.7, mv: 0.7, m1: [-0.26, 0.38, 0.52], h1: "punho", np: 0.12 }], 0.12]]), { sh: v > 1.75 ? 0.4 * Math.abs(Math.sin(v * 14)) : 0 }), w: { pos: [0.62, 0, 4.7], ry: PI + 0.15 } })} /> }); };
// ---------- o abraço
const AB = T(24, -0.08);
const liaAb: At = (q) => { const v = q - AB, k = ease("io", cl(v / 0.28)), up = 0.2 * ease("back", cl((v - 0.42) / 0.5)); return { p: soma(seq(v, [[-1, [F.sorriso, { blush: 0.7, tears: 0.5, np: -0.18 }]], [0, [F.alegre, { m0: [0.6, 0.25, 0.6], m1: [0.6, 0.25, 0.6], h0: "aberta", h1: "aberta" }], 0.12], [0.24, [F.sorriso, { fe: 1, mc: 1, blush: 0.9, tears: 0.9, m0: [-0.24, 0.12, 0.72], m1: [-0.24, 0.12, 0.72], h0: "aberta", h1: "aberta", nr: 0.3, np: -0.05, cp: 0.04 }], 0.16]]), {}), w: { pos: [0.02, up, mix(3.42, 3.27, k)], ry: PI } }; };
/** o primeiro abraço em que os braços dele também fecham */
const eleAb: At = (q) => { const v = q - AB; return { p: { ...seq(v, [[-1, [F.neutro, { m0: [0.14, -0.9, 0.1], m1: [0.14, -0.9, 0.1], np: 0.12 }]], [0.12, [{ cp: -0.12, m0: [0.7, -0.1, 0.3], m1: [0.7, -0.1, 0.3], h0: "aberta", h1: "aberta" }], 0.12], [0.62, [F.alegre, { fe: 1, tears: 1, cp: -0.06, np: 0.18, nr: -0.26, m0: [-0.3, -0.18, 0.66], m1: [-0.24, -0.3, 0.66], h0: "aberta", h1: "aberta", ag: 0.03 }], 0.4, "sm"]]), tu: -0.1 + 0.08 * Math.sin(q * 11) }, w: { pos: [0, 0, 2.95], ry: 0 } }; };
// 16x · «E te abraça.» · atrás dele: os bracinhos dela fecham no moletom, que amassa como nos outros abraços; os pés dela saem do chão.
const p16x: P5 = (c) => { const { t, tt } = c, cam: Cam = { p: [0.85, 0.98, 1.35 + 0.05 * tt], l: [0.02, 0.8, 3.1], fov: 38 }; return { cam, foco: [0, 0.9, 3], faixa: 0.9, boke: 1.5, nos: <><Ele c={c} cam={cam} at={eleAb} q={800} /><Lia c={c} cam={cam} at={liaAb} q={1600} /><Roda c={c} cam={cam} n={120} /></> }; };
// 16y · «Esse abraço é seu.» · a câmera dá a volta por trás dele e sobe: os braços dele, que nunca tinham abraçado ninguém de volta, fecham. A cidade tira o chapéu.
const p16y: P5 = (c) => { const { t, tt } = c, u = ease("sm", cl(tt / (c.d + 0.2))), a = mix(0.32, -0.5, u), R = mix(1.9, 3.1, u), cam: Cam = { p: [R * Math.sin(a), mix(1.0, 1.75, u), 3.05 - R * Math.cos(a)], l: [0, mix(0.82, 0.95, u), 3.15], fov: 42 }; return { cam, foco: [0, 0.9, 3], faixa: 1.4, boke: 1.1, nos: <><Ele c={c} cam={cam} at={eleAb} q={800} /><Lia c={c} cam={cam} at={liaAb} q={1300} /><Roda c={c} cam={cam} n={170} pose={(i) => ({ ...(i % 2 ? F.fofo : F.alegre), tears: 0.5, mo: 0.03, m0: [-0.16, -0.05, 0.45], m1: [-0.12, 0.0, 0.48], h0: "aberta", h1: "aberta" })} /></> }; };
void mix3; export type { Pose, World };

const M = { ...PRACA, hora: 7.0 } as const;
export const C16: Plano5[] = [
  { id: "16a", t0: T(1, -0.35), f: p16a, ...M }, { id: "16b", t0: T(2, -0.1), f: p16b, ...M }, { id: "16c", t0: T(3, -0.1), f: p16c, ...M }, { id: "16d", t0: T(3, 0.3, 1), f: p16d, ...M }, { id: "16e", t0: T(5, -0.1), f: p16e, ...M }, { id: "16f", t0: T(6, -0.1), f: p16f, ...M }, { id: "16g", t0: T(7, -0.12), f: p16g, ...M }, { id: "16h", t0: T(8, -0.1), f: p16h, ...M }, { id: "16i", t0: T(9, -0.12), f: p16i, ...M },
  { id: "16j", t0: T(10, -0.1), f: p16j, ...M }, { id: "16k", t0: T(11, -0.1), f: p16k, ...M }, { id: "16l", t0: T(12, -0.12), f: p16l, ...M }, { id: "16m", t0: T(13, -0.1), f: p16m, ...M }, { id: "16n", t0: T(14, -0.12), f: p16n, ...M }, { id: "16o", t0: T(15, -0.05), f: p16o }, { id: "16p", t0: T(16, -0.1), f: p16p }, { id: "16p2", t0: palavra(16, 16, "e está") - 0.1, f: p16p2 }, { id: "16q", t0: T(17, -0.1), f: p16q, ...M },
  { id: "16r", t0: T(18, -0.1), f: p16r, ...M }, { id: "16s", t0: T(19, -0.1), f: p16s, ...M }, { id: "16t", t0: T(20, -0.2), f: p16t, ...M }, { id: "16u", t0: T(21, -0.12), f: p16u, ...M }, { id: "16v", t0: T(22, -0.1), f: p16v, ...M }, { id: "16w", t0: T(23, -0.1), f: p16w, ...M }, { id: "16x", t0: T(24, -0.12), f: p16x, ...M }, { id: "16y", t0: T(25, -0.12), f: p16y, ...M }];
