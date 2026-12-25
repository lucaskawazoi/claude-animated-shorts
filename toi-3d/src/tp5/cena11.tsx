// TP5 · cena 11 · a casa dos espelhos, em silêncio. Direção em `topete-ep2/linha/tp5/direcao.md`. A pose é uma só (`gesto`), no tempo do filme: ele e as cem Lias são o mesmo relógio.
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "./vivo5";
import { F, Pose, PoseP, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, mix3, rnd, sm } from "../v4/num";
import { Ciscos } from "../v4/efeitos"; import { Poeira } from "./poeira5";
import { HEROI, LIA } from "./gente5";
import { Pano } from "./espelho";
import { PAINEIS, Painel, lugarDe } from "./lugar-espelhos";
import { Palpebra, imagens, livre, sala, vidro } from "./espelhos-util";
import { em, ln } from "./tempo";
import type { Plano5 } from "./ep5";

const T = (n: number, d = 0, u = 0) => em(11, n, u, d);
const TAPA: PoseP = { m0: [-0.14, 0.62, 0.52], m1: [-0.14, 0.62, 0.52], h0: "aberta", h1: "aberta", np: 0.24, sh: 0.7, ag: 0.22, sweat: 0 };
const MAO: PoseP = { m1: [0.72, 0.62, 0.34], h1: "aberta" };
/** o que ele faz do pano caído até a mão no vidro */
export const gesto = (t: number): Pose => seq(t, [
  [T(3) - 1, [F.nervoso, TAPA, { o0: 0, o1: 0 }]],
  [T(8, 0.12), [F.desconfia, TAPA, { o0: 0, o1: 1, m1: [0.2, 0.36, 0.55], ny: 0.06, nr: 0.05 }], 0.3],
  [T(9, 0.1), [F.espanto, { o0: 1.1, o1: 1.1, m0: [0.1, 0.1, 0.5], m1: [0.14, 0.05, 0.5], h0: "aberta", h1: "aberta", sh: 0.5, ag: 0.1, sweat: 0, mo: 0.2 }], 0.35],
  [T(9, 0.75), [F.susto, { nr: 0.34, ny: 0.1, mo: 0.1, sweat: 0 }], 0.22, "back"], [T(9, 1.55), [F.susto, { nr: -0.34, ny: -0.1, mo: 0.1, sweat: 0 }], 0.24, "back"],
  [T(10, 0.95), [F.espanto, { nr: 0.1, m0: [0.24, -0.72, 0.16], h0: "solta", m1: [0.62, 0.98, 0.1], h1: "pinca", mo: 0.12, gx: 0.5, sweat: 0 }], 0.24],
  [T(10, 2.3), [F.susto, { nr: 0, m1: [0.3, 0.1, 0.4], m0: [0.24, -0.72, 0.16], h0: "solta", h1: "aberta", mo: 0.3, sweat: 0 }], 0.24],
  [T(11, 0.35), [F.susto, MAO, { mo: 0.05, sh: 0.2, sweat: 0 }], 0.34, "antic"],
  [T(12, 0.75), [F.espanto, { m1: [0.86, 0.6, 0.3], mo: 0.1, sweat: 0 }], 0.14], [T(12, 1.05), [F.espanto, { m1: [0.58, 0.64, 0.36], mo: 0.1, sweat: 0 }], 0.16], [T(12, 1.35), [F.espanto, MAO, { mo: 0.1, sweat: 0 }], 0.16],
  [T(13, 0.4), [F.triste, { m1: [0.2, -0.35, 0.3], h1: "solta", np: 0.12, tears: 0, sweat: 0 }], 0.6],
  [T(14, 0.3), [F.triste, { m1: [0.05, 0.1, 0.92], h1: "aberta", np: -0.02, tears: 0.25, sweat: 0 }], 0.7],
  [T(15, 0.8), [F.triste, { m1: [0.05, 0.1, 0.92], h1: "aberta", np: 0.02, nr: 0.08, tears: 0.7, mc: -0.3, sweat: 0 }], 0.6]]);
const lias = (t: number) => imagens("l", LIA, gesto, t);
/** o pó baixa enquanto ele está de olho fechado */
const po = (t: number) => mix(0.93, 0, sm(T(7, 0.9), T(9, 0.4), t));
/** onde ele está: no meio; em «A Lia mora na mesma casa» anda até o vidro da frente */
const FRENTE = PAINEIS[0], VID = -FRENTE.r;
const zDele = (t: number) => mix(0, VID + 0.52, ease("io", cl((t - T(14)) / 1.7)));
const ele = (t: number) => { const z = zDele(t), anda = cl((t - T(14)) / 1.7) > 0 && cl((t - T(14)) / 1.7) < 1, p = gesto(t), f = z * 7; return { p: anda ? { ...p, f0: [0.02, 0.12 * Math.max(0, Math.sin(f)), 0.2 * Math.cos(f)] as V3, f1: [0.02, 0.12 * Math.max(0, -Math.sin(f)), -0.2 * Math.cos(f)] as V3 } : p, w: { pos: [0, 0, z] as V3, ry: PI } }; };
const Ele: React.FC<{ c: Ctx; cam: Cam; at?: (t: number) => any }> = ({ c, cam, at = ele }) => <Vivo d={HEROI} at={at} t={c.t} t0={c.t - c.tt - 1} cam={cam.p} q={600} seed={1} />;
const vL = (p: Painel, i: number) => vidro("l", p, i, i === 0 ? { d0: Math.max(0.05, 0.52 - 0.2) } : {});
const nada = (p: Painel, i: number) => vidro(undefined, p, i, { fundo: "#46549c", longe: "#c4d3f8", curva: 0.3, po: 1 });
/** ele está ali, mas o pó só deixa ver um vulto */
const vulto = (t: number) => (p: Painel, i: number) => ({ ...vL(p, i), po: po(t) });
/** os panos ficam no chão, na frente de cada espelho */
const chao = (p: Painel) => (p.inc ? null : 1.3);
/** o pano que ainda está no lugar treme de leve; caído = 1.3 */
const ordem = (p: Painel, i: number) => ((p.a / (2 * PI) + 1 - 0.02) % 1) * 1.5 + 0.22 * Math.floor(p.r / 2) + 0.05 * rnd(i * 5);
const caidos = (t: number) => (p: Painel, i: number) => (p.inc ? (t - T(3, 0.2) - ordem(p, i) > 0 ? 1.3 : 0) : cl((t - T(3, 0.2) - ordem(p, i)) / 0.85, 0, 1.3));
// 11a · «Lá dentro, não tem barulho nenhum.» Fantasmas de pano em toda volta. Ele entra de costas para nós, freia, escuta: só o próprio peito subindo. A câmera chega com ele e continua um pouco mais, porque é o lugar que importa. Um pombo de pó gira no facho.
const p11a = (c: Ctx): Saida => { const { tt } = c, k = ease("out", cl(tt / 0.75)), z = mix(4.4, 0.9, k), cam: Cam = { p: [0.5 - 0.1 * tt, 0.95 + 0.1 * tt, 4.7 - 0.42 * tt], l: [0, 1.25, -1.6], fov: 58 }, f = z * 6;
  const at = (t: number) => { const u = t - (c.t - c.tt); return { p: seq(u, [[0, [F.panico, { pit: 0.2, m0: [0.2, -0.4, 0.5], m1: [0.2, -0.6, -0.4], h0: "punho", h1: "punho", sweat: 0 }]], [0.62, [F.nervoso, { pit: -0.12, ag: 0.2, m0: [0.55, -0.4, 0.3], m1: [0.55, -0.4, 0.3], h0: "aberta", h1: "aberta", sh: 0.8, sweat: 0 }], 0.16, "back"], [1.05, [F.nervoso, { pit: 0, ag: 0.08, m0: [0.3, -0.7, 0.2], m1: [0.3, -0.7, 0.2], sh: 0.5 + 0.25 * Math.sin(u * 11), ny: 0.5 * Math.sin(u * 2.4), sweat: 0 }], 0.24]]), w: { pos: [0, 0, z] as V3, ry: PI } }; };
  const p = at(c.t); if (k < 0.98) { p.p.f0 = [0.02, 0.16 * Math.max(0, Math.sin(f)), 0.3 * Math.cos(f)]; p.p.f1 = [0.02, 0.16 * Math.max(0, -Math.sin(f)), -0.3 * Math.cos(f)]; }
  return sala(c, cam, { v: nada, pano: () => 0, menos: (p) => livre(cam, 2.6)(p) || (p.r < 4 && Math.cos(p.a) < -0.2), feixes: 1.5, nos: <><Vivo d={HEROI} at={() => p} t={c.t} t0={0} cam={cam.p} q={600} seed={1} semMola />{tt > 0.5 ? <Poeira p={[0, 0.03, 0.8]} t={tt - 0.55} s={0.3} c="#8f8ad0" /> : null}</> }); };
// 11b · «Você se enrola num pano» · de lado e de costas: a mão agarra a barra, puxa para cima dos ombros; o pano vem, vem mais, não acaba, e estica o vizinho.
const PUXA = 0.55;
const p11b = (c: Ctx): Saida => { const { tt } = c, u = cl((tt - PUXA) / 0.9), cam: Cam = { p: [1.75 - 0.12 * tt, 1.05, 0.35], l: [-0.25, 0.75, -1.75], fov: 46 }, q = PAINEIS[0], x = 0.1, z = -1.55;
  const at = (t: number) => { const w = t - (c.t - c.tt), g: V3 = [mix(-0.05, 0.25, ease("io", cl((w - PUXA) / 0.7))), mix(0.85, 1.12, ease("io", cl((w - PUXA) / 0.7))), mix(-2.5, -1.5, ease("io", cl((w - PUXA) / 0.7)))]; return { p: seq(w, [[0, [F.nervoso, { ag: 0.12, np: 0.1, sh: 0.6, sweat: 0 }]], [PUXA, [F.forca, { ag: 0.3, pit: -0.18, sh: 0.8, sweat: 0 }], 0.16], [PUXA + 0.8, [F.nervoso, { ag: 0.5, np: 0.35, sh: 1, sweat: 0 }], 0.3]]), w: { pos: [x, 0, mix(z - 0.4, z, ease("io", cl((w - PUXA) / 0.7)))] as V3, ry: PI + 0.25, al0: 1.25, al1: 1.25, w0: [[g[0] - 0.22, g[1], g[2]], sm(0.1, 0.4, w)] as [V3, number], w1: [[g[0] + 0.24, g[1], g[2]], sm(0.1, 0.4, w)] as [V3, number] } }; };
  return sala(c, cam, { v: nada, pano: (p, i) => (i === 0 ? cl(u * 0.62) : 0), menos: (p) => livre(cam, 1.2)(p), nos: <Vivo d={HEROI} at={at} t={c.t} t0={0} cam={cam.p} q={700} seed={1} /> }, { foco: [x, 0.9, z], faixa: 2.4 }); void q; };
// 11c · «E esse pano puxa outro, e outro, e outro.» · a câmera no meio gira junto com a onda: cada pano que cai puxa o do lado, em espiral; poeira prata sobe onde caem.
const p11c = (c: Ctx): Saida => { const { t, tt } = c, u = cl((tt - 0.1) / (c.d - 0.15)), a = mix(-0.5, 5.4, ease("sm", u)), cam: Cam = { p: [-Math.sin(a) * 1.5, 1.25 + 0.5 * u, Math.cos(a) * 1.5], l: [Math.sin(a) * 3, 1.0 + 0.35 * u, -Math.cos(a) * 3], fov: 62, roll: 0.05 * Math.sin(u * PI) };
  return sala(c, cam, { v: nada, pano: caidos(t), feixes: 1.4, menos: (p) => livre(cam, 0.9, 0.5)(p), nos: <>{PAINEIS.map((p, i) => { const q = t - T(3, 0.2) - ordem(p, i) - 0.5; return q > 0 && q < 0.7 && !p.inc ? <Poeira key={i} p={[lugarDe(p)[0][0] * 0.86, 0.05, lugarDe(p)[0][2] * 0.86]} t={q} s={0.42} n={7} c="#aab4ee" /> : null; })}</> }, { borra: { dir: [0.008, 0] } }); };
// 11d · «São cem espelhos.» · de cima: a estrela de vidro inteira, vazia, e ele pequeno no monte de pano, com a cara nas mãos.
const p11d = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.8 + 0.12 * tt, 5.6 + 0.12 * tt, 4.3], l: [0, 0.35, -0.7], fov: 58 }; return sala(c, cam, { img: lias(c.t), v: vulto(c.t), pano: chao, menos: (p) => p.inc > 0 && Math.cos(p.a) < 0.35, feixes: 1.2, r: 7, nos: <Ele c={c} cam={cam} /> }, { faixa: 12 }); };
// 11e · «Você fecha os olhos na hora, igual na colher.» · de dentro: o espelho mais perto começa a escurecer com uma forma, e as pálpebras batem antes.
const p11e = (c: Ctx): Saida => { const { tt } = c, f = 0.38, cam: Cam = { p: [0, 0.98, -0.75], l: [0, 1.0, -3], fov: 48 }, a = 1 - ease("in", cl((tt - f) / 0.12)); return sala(c, cam, { img: lias(c.t), v: vulto(c.t), pano: chao, menos: () => false }, { dom: <Palpebra a={a} /> }); };
// 11f · no escuro dos olhos fechados: o que ele imagina, em giz, com as manchas de luz que a gente vê quando aperta os olhos. A colher de cabeça para baixo; depois três olhos e dois narizes; depois tudo cai, e só fica o topete, sem ninguém embaixo.
const G = (d: string, c2: string, k: React.Key, u: number, w = 13) => (u <= 0 ? null : <path key={k} d={d} fill="none" stroke={c2} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl(u)} />);
/* mechas curvas de lado a lado: em zigue-zague de duas pontas lia como a letra M */ const topete = "M 772 470 C 752 415 752 365 700 330 C 775 312 822 328 852 352 C 846 300 822 252 775 218 C 872 222 930 262 954 312 C 964 266 958 222 934 178 C 1030 214 1082 282 1092 348 C 1112 326 1122 300 1124 268 C 1172 330 1178 400 1150 470", rosto = "M 960 390 C 760 390 720 540 730 640 C 745 780 850 850 960 850 C 1070 850 1175 780 1190 640 C 1200 540 1160 390 960 390 Z";
const Giz: React.FC<{ t: number; e: number; a: number; b: number }> = ({ t, e, a, b }) => { const s = Math.floor(t * 8), j = `translate(${4 * (rnd(s) - 0.5)} ${4 * (rnd(s + 9) - 0.5)}) rotate(${0.9 * (rnd(s + 4) - 0.5)} 960 560)`, cai = (k: number) => { const u = Math.max(0, b * 1.1 - 0.05 - 0.09 * k); return `translate(${(k % 2 ? 60 : -60) * u} ${1500 * u * u}) rotate(${(k % 2 ? 1 : -1) * 70 * u} 960 640)`; }, pisca = Math.sin(t * 2.6) > 0.93 ? 0.1 : 1, sc = 1 - cl(a * 4), fec = b > 0.02 ? 0.55 : 1;
  return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080, background: "#170f2e" }}><defs><filter id="giz"><feTurbulence baseFrequency={0.9} numOctaves={2} seed={s % 4} /><feDisplacementMap in="SourceGraphic" scale={8} /></filter><filter id="fof"><feGaussianBlur stdDeviation={46} /></filter></defs>
    <g filter="url(#fof)">{Array.from({ length: 11 }, (_, i) => { const v = t * (0.16 + 0.1 * rnd(i)) + i * 1.7, x = 960 + 900 * Math.sin(v + i) * (0.45 + 0.6 * rnd(i * 3)), y = 540 + 470 * Math.cos(v * 1.3 + i * 2.1), R = 70 + 130 * rnd(i * 7); return <ellipse key={i} cx={x} cy={y} rx={R * (1 + 0.3 * Math.sin(t * 2 + i))} ry={R * 0.7} fill={["#5a3fb0", "#8a3f8f", "#2f5fae", "#3f8f8a"][i % 4]} opacity={0.34 + 0.16 * Math.sin(t * 1.9 + i * 2)} />; })}</g>
    <g transform="translate(960 560) scale(1.38) translate(-960 -565)"><g transform={j} filter="url(#giz)">
      {sc > 0 ? <g opacity={sc} transform={`rotate(${-9 + 3 * Math.sin(t * 3)} 960 560)`}>{G("M 960 330 C 1110 330 1130 480 1090 580 C 1060 655 1010 680 985 700 L 985 960 C 985 990 935 990 935 960 L 935 700 C 910 680 860 655 830 580 C 790 480 810 330 960 330 Z", "#f3ead8", "co", e * 1.6, 12)}<g transform="rotate(180 960 500) translate(960 500) scale(0.42) translate(-960 -560)">{G(topete, "#8f86ff", "ct", e * 3 - 1.5, 24)}{G(rosto, "#ffb27a", "cr", e * 3 - 1.8, 20)}{G("M 930 600 q 30 -60 60 0 q 0 40 -30 60 M 958 730 l 4 4", "#ffd66a", "ci", e * 3 - 2.1, 24)}</g></g> : null}
      {a > 0 ? <>{G(topete, "#8f86ff", 1, a * 4, 14)}<g opacity={fec}>{G(rosto, "#f3ead8", 2, a * 2.4 - 0.2, b > 0.02 ? 8 : 12)}</g>
        {[[850, 560], [960, 515], [1070, 560]].map(([x, y], i) => <g key={i} transform={cai(i)}>{G(`M ${x + 44} ${y} A 44 ${48 * pisca} 0 1 1 ${x + 43} ${y - 6 * pisca}`, "#7fc0ff", 10 + i, a * 4 - 1.2 - 0.35 * i, 11)}{a * 4 - 1.6 - 0.35 * i > 0.6 ? <ellipse cx={x + 14 * Math.sin(t * 2.2 + i * 2)} cy={y + 6} rx={15} ry={16 * pisca} fill="#f3ead8" /> : null}</g>)}
        <g transform={cai(3)}>{G("M 905 640 q 18 40 40 0", "#ffb27a", 20, a * 4 - 2.3)}</g><g transform={cai(4)}>{G("M 978 640 q 18 40 40 0", "#ffb27a", 22, a * 4 - 2.5)}</g><g transform={cai(5)}>{G("M 830 735 l 32 28 l 34 -30 l 34 32 l 34 -32 l 34 30 l 34 -28", "#ff6a5e", 21, a * 4 - 2.8, 14)}{G("M 950 768 q 8 62 40 52 q 26 -14 12 -58", "#ff9ab0", 23, a * 4 - 3.2, 11)}</g></> : null}</g></g></svg>; };
const p11f = (c: Ctx): Saida => { const e = cl((c.t - T(5) - 0.65) / 1.3), a = cl((c.t - T(6) + 0.15) / 1.1), b = cl((c.t - T(7) + 0.05) / 1.0); return { cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <Giz t={c.t} e={e} a={a} b={b} /> }; };
// 11g · «Você abre um olho.» · de dentro: uma fresta só, à direita, e nela uma Lia com um olho aberto, do mesmo jeito.
const p11g = (c: Ctx): Saida => { const { tt } = c, b = 0.62 * ease("back", cl((tt - 0.12) / 0.35)) * (tt > c.d - 0.3 ? 1 + 2.5 * cl((tt - c.d + 0.3) / 0.3) : 1), cam: Cam = { p: [0.02, 0.86, -1.5 + 0.04 * tt], l: [-0.06, 0.8, -4], fov: 40 }; return sala(c, cam, { img: lias(c.t), v: (p, i) => vidro("l", p, i, i === 0 ? { d0: 0.55 } : {}), menos: () => false }, { dom: <Palpebra a={0} b={cl(b)} />, foco: [0, 0.8, -3.2], faixa: 3 }); };
// 11h · «Nos cem espelhos, não tem menino nenhum.» · A CENA FORTE: a câmera sai de costas de um espelho, passa por ele e para com as cem. Elas tombam a cabeça para um lado e para o outro, junto com ele.
const p11h = (c: Ctx): Saida => { const { tt } = c, u = ease("io", cl(tt / (c.d - 0.25))), cam: Cam = { p: [mix(0.02, 0.55, u) + 1.15 * Math.sin(u * PI), mix(0.92, 1.75, u), mix(-1.3, 3.5, u)], l: mix3([0, 0.86, -3.4], [0, 1.12, -1.2], u), fov: mix(42, 62, u) };
  return sala(c, cam, { img: lias(c.t), v: vL, pano: chao, menos: (p, i) => livre(cam, 1.2, 0.35)(p) && i !== 0, feixes: 1.2, nos: <Ele c={c} cam={cam} /> }, { foco: 3.4, faixa: 7 }); };
// 11i · «Tem uma menina de oito anos, de maria-chiquinha torta.» · em cheio, uma só: ela pega a chiquinha (ele, o topete), larga assustada.
const p11i = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.32 - 0.03 * tt, 0.95, -1.2 - 0.05 * tt], l: [0.02, 0.88, -3.2], fov: 38 }; return sala(c, cam, { img: lias(c.t), v: (p, i) => vidro("l", p, i, i === 0 ? { d0: 0.3 } : {}), menos: () => false }, { foco: [0, 0.9, -3.0], faixa: 1.6, boke: 1.6 }); };
// 11j · «Você levanta a mão.» · por cima do ombro dele: a mão sobe devagar, com medo.
const p11j = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.62, 1.25, 1.75 - 0.1 * tt], l: [-0.25, 1.0, -1.6], fov: 44 }; return sala(c, cam, { img: lias(c.t), v: vL, pano: chao, menos: (p, i) => i !== 0 && livre(cam, 1.0)(p), nos: <Ele c={c} cam={cam} /> }, { foco: [0, 0.9, -2.9], faixa: 3.4, boke: 1.3 }); };
// 11k · «Cem Lias levantam a mão.» · volta de câmera por trás dele, um quarto de giro; o aceno corre a sala inteira no mesmo quadro.
const p11k = (c: Ctx): Saida => { const { tt } = c, u = cl(tt / c.d), a = mix(-0.55, 0.62, ease("sm", u)), R = 2.55, cam: Cam = { p: [Math.sin(a) * R, 1.35 + 0.35 * u, Math.cos(a) * R], l: [-Math.sin(a) * 1.4, 1.22, -Math.cos(a) * 1.4], fov: 62 }; return sala(c, cam, { img: lias(c.t), v: vL, pano: chao, menos: (p) => livre(cam, 1.0, 0.45)(p), feixes: 1.3, nos: <Ele c={c} cam={cam} /> }, { foco: 4, faixa: 8 }); };
// 11l · «A regra também vale para você.» · de cima, girando devagar: ele abaixa a mão, e as cem abaixam.
const p11l = (c: Ctx): Saida => { const { tt } = c, a = 0.5 + 0.09 * tt, cam: Cam = { p: [Math.sin(a) * 3.2, 4.6 - 0.12 * tt, Math.cos(a) * 3.2], l: [0, 0.55, -0.5], fov: 60 }; return sala(c, cam, { img: lias(c.t), v: vL, pano: chao, menos: (p) => (p.inc > 0 && Math.cos(p.a + a) < 0.3) || livre(cam, 1.4, 0.4)(p), r: 7, nos: <Ele c={c} cam={cam} /> }, { faixa: 12 }); };
// 11m · «A Lia mora na mesma casa que você.» · de lado, no nível do chão dele: ele anda até o vidro e encosta a mão.
const VZ = VID + 0.03, TOCA: V3 = [0.27, 0.7, VZ + 0.09];
/** a mesma mão, vista de dentro do vidro */
const liasToca = (t: number) => imagens("l", LIA, gesto, t, { w: (u) => ({ w1: [[-TOCA[0], TOCA[1], 0.42], sm(0.35, 1, cl((u - T(14)) / 1.7))] as [V3, number] }) });
const eleToca = (t: number) => { const s = ele(t), k = sm(0.35, 1, cl((t - T(14)) / 1.7)); return { p: s.p, w: { ...s.w, w1: [TOCA, k] as [V3, number] } }; };
const p11m = (c: Ctx): Saida => { const { tt } = c, z = zDele(c.t), cam: Cam = { p: [1.3 - 0.05 * tt, 1.12, mix(0.9, -0.72, ease("io", cl(tt / 1.8)))], l: [-0.02, 0.88, mix(-1.6, -2.7, ease("io", cl(tt / 1.8)))], fov: 42 }; void z; return sala(c, cam, { img: liasToca(c.t), pano: chao, v: (p, i) => vidro("l", p, i, i === 0 ? { d0: Math.max(0.08, -VID + zDele(c.t) - 0.3), n: 5 } : {}), menos: (p, i) => i !== 0 && livre(cam, 0.9)(p), nos: <Ele c={c} cam={cam} at={eleToca} /> }, { foco: [0, 0.9, VID], faixa: 2.2, boke: 1.5 }); };
// 11n · «E é dela que você mais sente falta.» · em cheio, a mão dele e a dela, palma com palma, com o vidro no meio; atrás da mão, o rosto dela com a cara dele, cheio de água.
const p11n = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.66 - 0.03 * tt, 1.0, VID + 0.82 - 0.03 * tt], l: [0.25, 0.84, VID - 0.1], fov: 33 }; return sala(c, cam, { img: liasToca(c.t), pano: chao, v: (p, i) => vidro("l", p, i, i === 0 ? { d0: 0.09, n: 5, em: [-0.02, 0.02] } : {}), menos: (p, i) => i !== 0 && livre(cam, 0.7)(p), nos: <Ele c={c} cam={cam} at={eleToca} /> }, { foco: [0, 0.92, VID], faixa: 1.0, boke: 2 }); };
void Ciscos; void kf; void ln;

export const C11: Plano5[] = [
  { id: "11a", t0: T(1, -0.3), f: p11a }, { id: "11b", t0: T(2, -0.05), f: p11b }, { id: "11c", t0: T(3, -0.05), f: p11c }, { id: "11d", t0: T(4, -0.1), f: p11d }, { id: "11e", t0: T(5, -0.05), f: p11e }, { id: "11f", t0: T(5, 0.56), f: p11f },
  { id: "11g", t0: T(8, -0.1), f: p11g }, { id: "11h", t0: T(9, -0.02), f: p11h }, { id: "11i", t0: T(10, 0.35), f: p11i }, { id: "11j", t0: T(11, -0.05), f: p11j }, { id: "11k", t0: T(12, 0.05), f: p11k }, { id: "11l", t0: T(13, 0.05), f: p11l }, { id: "11m", t0: T(14, -0.05), f: p11m }, { id: "11n", t0: T(15, 0.1), f: p11n }];
