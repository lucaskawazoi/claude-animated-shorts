// 15 · O sítio, a despedida. Aqui a câmera mostra tudo: a pata de trás, a ponta do pé, quem finge força. Zero em C0 (no meio do vale), +z para a câmera. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { F, M, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { PI, V3, add3, cl, ease, kf3, mix, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { Poeira, tremor } from "../v4/efeitos";
import { DUDA, HEROI } from "../elenco/gente";
import { CaoMorro } from "../pecas/cachorro/morro";
import { Quase } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { Colo } from "./colo";
import { feliz, seco } from "./capa";
import { Fig, Gente } from "./coisas04";
import { Galope } from "./coisas07";
import { Saco } from "./coisas11";
import { Cinturao } from "./cena07";
import { MIL } from "./cena13";
import { acordados } from "./cena14";
import { AZ, CAES, CaoV, Canudo, PINGO, PINGO_P, PINGO_S, Vida, chaoVale, deitaCanudo, naTerra, noVale } from "./vale";
import { Plano13, cena, dito, fala } from "./util";

/** o meio do vale: o zero da despedida */
const C0 = naTerra(0, 8), aqui = (q: V3): V3 => add3(q, C0), chao = (x: number, z: number) => chaoVale(x, z + C0[2]) - C0[1], H15 = 6.75;
/** o Canudo deitado à direita, com a cara baixa, olhando */
const CANUDO_D: V3[] = [[19, 0, -8], [27, 0, -13], [36, 0, -12], [44, 0, -17], [52, 0, -14], [60, 0, -19], [67, 0, -16]];
type O15 = Partial<Saida> & { hora?: number; r?: number; alvo?: V3; semCanudo?: boolean; vida?: (i: number, b: CaoV) => Vida; clareira?: V3; perto?: number[] };
/** plano no meio do vale, com a câmera e as pessoas no espaço de C0 */
const sitio = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O15 = {}): Saida => { const { hora = H15, r = 12, alvo = [0, 1.2, 0.4] as V3, semCanudo, vida = acordados, clareira, perto = [0, 1, 4], foco, ...s } = o, C: Cam = { ...cam, p: aqui(cam.p), l: aqui(cam.l) };
  return noVale(c, C, <group position={C0}>{nos}</group>, { hora, r, alvo: aqui(alvo), foco: aqui((foco as V3) ?? cam.l), faixa: 5, boke: 1, ...s, vale: { vida, perto, clareira, foco: [C0[0] + alvo[0], C0[2] + alvo[2]], raio: 13, semCanudo, canudo: semCanudo ? undefined : <Canudo espinha={deitaCanudo(CANUDO_D, [14.5, 4.6, -5.5])} t={c.t} cam={C.p} f={{ sorri: 0.9, gx: -0.5 }} rabo={0.5} /> } }); };
const K = HEROI.k, EU0: V3 = [0, 0, 0.5], CAI: PoseP = both(M.baixo, "solta");
const eu = (ks: any, o: Partial<Fig> = {}): Fig => ({ d: HEROI, p: EU0, ry: 0.05, ks, q: 1300, seed: 1, ...o });
const duda = (p: V3, ry: number, ks: any, o: Partial<Fig> = {}): Fig => ({ d: DUDA, p, ry, ks, q: 900, seed: 2, ...o });
const Cinto: React.FC<{ p?: V3; placa?: number }> = ({ p = EU0, placa = 0.85 }) => <Cinturao c={[p[0], p[1] + 0.38, p[2]]} r={0.21} voltas={2} placa={placa} />;

// ---------------- 15a · aqui, ele é pequeno ----------------
/** começa nele, grande como sempre; a câmera se afasta, e o que parecia parede é o focinho do Pingo */
const QP: V3 = naTerra(9, -231);
const p15a = (c: Ctx): Saida => { const { tt } = c, b = fala("15a", 1), u = ease("io", cl((tt - b + 0.55) / 1.35)), cam: Cam = { p: kf3(u, [[0, [QP[0] + 3.5, 4.6, QP[2] + 17.5]], [1, [QP[0] - 13, 5.2, QP[2] + 62]]]), l: kf3(u, [[0, [QP[0] + 0.4, 4.9, QP[2]]], [1, [QP[0] + 5, 18.5, QP[2] - 14]]]), fov: mix(38, 46, u) }, sobe = sm(b - 0.1, b + 0.5, tt);
  const F0 = QP[2] + 6, can: V3[] = [[-19, 0, F0 - 9], [-31, 0, F0 - 15], [-42, 0, F0 - 12], [-53, 0, F0 - 18], [-64, 0, F0 - 15], [-74, 0, F0 - 21], [-84, 0, F0 - 18]];
  return noVale(c, cam, <><Quase p={QP} ry={0.15} s={MIL} t={c.t} pose="senta" rabo={0.9} f={{ ...feliz, abre: 0.6, gy: 0.7 * sobe, gx: -0.4 * sobe }} cab={[-0.34 * sobe, 0.2 - 0.35 * sobe, 0.12 * Math.sin(tt * 2)]} topete={0.5} ore={[0.3 * sobe, 0.3 * sobe]} />
    <Quase p={PINGO_P} ry={0.12} s={PINGO_S} t={c.t * 0.5} pose="deita" raca={PINGO} f={{ sorri: 0.5, gy: -0.7, gx: -0.12, palp: 0.32, baixo: 0.3 }} cab={[0.06, 0, 0.02]} rabo={0} /></>,
    { hora: H15, r: 46, alvo: [QP[0], 8, QP[2]], foco: [QP[0], 6, QP[2]], faixa: 70, boke: 0.7, vale: { semPingo: true, vida: (i, b) => (Math.hypot(b.p[0] - 6, b.p[2] - QP[2] - 12) < 70 ? { some: true } : acordados(i, b)), perto: [], foco: [QP[0], QP[2] + 16], raio: 14, canudo: <Canudo espinha={deitaCanudo(can, [-13.5, 6.4, F0 - 6])} t={c.t} cam={cam.p} f={{ sorri: 1, gx: 0.5, gy: 0.2 }} rabo={1} /> } }); };

// ---------------- 15b · corre, rola, abana, e não quebra nada ----------------
const semUmSete = (i: number, b: CaoV): Vida => (i === 1 || i === 7 ? { some: true } : acordados(i, b));
const p15b = (c: Ctx): Saida => { const u = c.tt, x = -15 + 15.5 * u, cam: Cam = { p: [x + 5.5, 1.9, 15], l: [x + 1.2, 4.0, 0], fov: 43 };
  return sitio(c, cam, <><Galope p={[x, chao(x, 0), 0]} ry={PI / 2} s={MIL} tt={u + 0.2} t={c.t} v={15.5} f={{ ...feliz, abre: 0.9 }} /><Galope p={[x - 3.5, chao(x - 3, -8), -8.5]} ry={PI / 2 + 0.08} s={6.6} tt={u + 0.55} t={c.t + 3} v={15.5} raca={RACAS.farofa} f={{ sorri: 1, abre: 0.8 }} /><Galope p={[x - 13, chao(x - 12, -3), -3]} ry={PI / 2 - 0.05} s={6} tt={u} t={c.t + 7} v={15.5} raca={RACAS.pirata} f={{ sorri: 1, abre: 0.9 }} />
    {[0, 1, 2].map((i) => { const T = u - 0.27 * i; return <Poeira key={i} p={[-13 + 15.5 * 0.27 * i, 0.1, 0.6]} t={T} s={1.1} n={7} c="#cfe6a0" dur={0.6} />; })}</>, { semCanudo: true, vida: semUmSete, perto: [0, 4], r: 18, alvo: [x, 2, 0], foco: [x, 4, 0], faixa: 9 }); };
/** de costas no capim, meia volta e de novo */
const p15b2 = (c: Ctx): Saida => { const u = c.tt, g = PI * (0.62 + 1.0 * ease("io", cl(u / 0.78))), h = 0.36 * MIL, cam: Cam = { p: [-3.5, 1.6, 13.5], l: [0.5, 2.6, 0], fov: 46 };
  return sitio(c, cam, <><group position={[-0.7 - 1.1 * (g - 1.1 * PI), h, 0]} rotation={[0, 0.5, 0]}><group rotation={[0, 0, g]}><Quase p={[0, -h, 0]} ry={0} s={MIL} t={c.t} pose="deita" rabo={1} f={{ ...feliz, abre: 1, palp: 0.4 }} maos={[[-0.36, 0.9 + 0.1 * Math.sin(u * 17), 0.5], [0.36, 0.86 - 0.1 * Math.sin(u * 17), 0.42]]} cab={[-0.3, 0, 0.2]} ore={[0.9, 0.9]} topete={-0.5} /></group></group><Poeira p={[0, 0.2, 1.5]} t={u} s={1.4} n={9} c="#cfe6a0" dur={0.8} />
    <Quase p={[-8.5, chao(-8, -16), -16]} ry={0.6} s={6} t={c.t + 3} raca={RACAS.farofa} pose="senta" rabo={1} f={{ sorri: 1, abre: 0.7 }} cab={[0.2, 0.2, 0.25 * Math.sin(u * 5)]} /></>, { semCanudo: false, vida: semUmSete, perto: [0], foco: [0, 2, 0.5], faixa: 6, clareira: [C0[0], C0[2], 3.2], tremor: tremor(u, [[0.35, 0.03]]) }); };
/** o rabo bate no vizinho feito tambor. O vizinho abre um olho, e volta a dormir */
const p15b3 = (c: Ctx): Saida => { const u = c.tt, cam: Cam = { p: [2.6, 2.3, 13.2], l: [1.9, 3.3, 0], fov: 48 }, b = (k: number) => u - 0.21 * k;
  return sitio(c, cam, <><Quase p={[-1.6, 0, 0.5]} ry={PI + 0.55} s={MIL} t={c.t} pose="quatro" rabo={1} raboBate={0.9} f={feliz} cab={[-0.1, 0.9, 0]} passo={[u * 15, 0.12]} topete={0.4} /><CaoMorro p={[6.2, 0, -0.5]} ry={-0.5} s={5.6} t={c.t} raca={RACAS.preto} acorda={0.5 * sm(0.15, 0.3, u) * (1 - sm(0.55, 0.7, u))} rabo={0} f={{ gx: -0.6, sorri: 0.3 }} seed={2} />{[0, 1, 2, 3].map((k) => <Poeira key={k} p={[3.2, 3.9, 1.8]} t={b(k)} s={0.6} n={6} c="#fff0d8" dur={0.4} />)}</>, { vida: semUmSete, perto: [0], semCanudo: true, foco: [1, 3, 1], faixa: 6 }); };
/** passa o galope; ele agarra o poste que não existe, por costume, e olha para as mãos */
const p15b4 = (c: Ctx): Saida => { const u = c.tt, cam: Cam = { p: [0.55, 1.0, 3.6], l: [0.22, 0.86, 0.5], fov: 33 }, pega = 1 - sm(0.62, 0.95, u), px = 0.42, bal = 0.02 * Math.sin(u * 38) * (1 - sm(0.3, 0.6, u));
  return sitio(c, cam, <><Galope p={[-9 + 26 * u, 0, -9]} ry={PI / 2} s={MIL} tt={u} t={c.t} v={15} f={feliz} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.forca, seco, { pit: -0.06, rol: 0.16, ag: 0.2, cp: -0.05, h0: "punho", h1: "punho", ny: -0.3 }]], [0.5, [F.espanto, seco, { mo: 0.08, rol: 0.05, ag: 0.05, ny: 0.15, np: 0.12, gy: -0.5, gx: 0.2 }], 0.16], [0.85, [F.vergonha, { blush: 0.5, gy: -0.6, gx: 0.2, h0: "aberta", h1: "aberta", rol: 0 }], 0.2]], { ry: 0.3, w: (v: number) => { const k = 1 - sm(0.62, 0.95, v); return { w0: [[px + bal - 0.05, 0.62, 0.86], Math.max(k, 0.001)], w1: [[px + bal + 0.02, 1.02, 0.86], Math.max(k, 0.001)] }; }, q: 1500 }),
    duda([-0.72, 0, 0.05], 0.5, [[0, [F.sorriso, CAI, { ny: 0.5, gx: 0.5 }]], [0.62, [F.sagaz, CAI, { ny: 0.45, gx: 0.6, np: 0.05 }], 0.2]])]} /><Cinto /></>, { vida: semUmSete, perto: [0], semCanudo: true, foco: [0.2, 0.9, 0.6], faixa: 1.6, boke: 1.4, tremor: tremor(u, [[0.05, 0.012]]), ar: 0.4 * pega } as any); };
/** o vale inteiro, e um morrinho que corre em roda: cabe */
const p15b5 = (c: Ctx): Saida => { const u = c.tt, w = 0.62 * u + 0.3, R = 13, q: V3 = [R * Math.sin(w) + 1, 0, -30 + 0.7 * R * Math.cos(w)], cam: Cam = { p: [0.95 - 0.1 * u, 1.62, 3.3], l: [0.35, 1.95, -12], fov: 40 };
  return sitio(c, cam, <><Galope p={[q[0], chao(q[0], q[2]), q[2]]} ry={w + PI / 2} s={MIL} tt={u + 0.3} t={c.t} v={11} f={feliz} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.sorriso, CAI, { ny: 0.1 }]], [0.75, [F.murcha, CAI, { sh: -0.35, np: 0.12, cp: 0.12 }], 0.5]], { p: [-0.35, 0, 0.4], ry: PI, q: 1300 }), duda([0.42, 0, 0.1], PI + 0.1, [[0, [F.sorriso, CAI]], [1.0, [F.murcha, CAI, { ny: 0.75, gx: 0.6 }], 0.35]], { q: 1100 })]} /></>, { vida: acordados, perto: [0, 1, 4], foco: [0, 1.5, -8], faixa: 26, boke: 0.8, r: 26, alvo: [0, 1, -10] }); };

// ---------------- 15c · você já sabe ----------------
const p15c = (c: Ctx): Saida => { const cam: Cam = { p: [0.34, 1.0, 1.95 - 0.05 * c.tt], l: [0.03, 0.97, 0.5], fov: 27 };
  return sitio(c, cam, <><Gente t={c.tt} cam={cam.p} L={[eu([[0, [F.murcha, CAI, { mc: -0.2, ny: 0.35, gx: 0.6, gy: 0.05 }]], [0.55, [F.neutro, { mc: -0.35, mw: 0.36, np: 0.1, cp: 0.05, gy: -0.1, o0: 0.55, o1: 0.55, la: 0 }], 0.28], [0.95, [F.neutro, { mc: -0.1, mw: 0.4, np: -0.05, cp: -0.03, ny: 0.1, gx: 0.1, tears: 0.15, la: 0 }], 0.24], [1.4, [F.murcha, { mc: 0.05, np: 0.28, gy: -0.9, gx: 0.05, ny: 0 }], 0.3]], { q: 2000 })]} /><Cinto /></>, { foco: [0.03, 1.0, 0.72], faixa: 0.6, boke: 1.8, perto: [0, 4] }); };

// ---------------- 15d · o cinturão muda de dono ----------------
/** a tira sai: uma volta, duas */
const p15d = (c: Ctx): Saida => { const u = c.tt, v = 2 * (1 - ease("io", cl((u - 0.15) / 1.15))), pt = kf3(cl((u - 0.05) / 1.3), [[0, [0.3, 0.44, 0.86]], [0.5, [0.56, 0.62, 0.92]], [1, [0.6, 0.86, 0.86]]]), cam: Cam = { p: [-0.55, 0.95, 3.3], l: [0.2, 0.82, 0.5], fov: 33 };
  return sitio(c, cam, <><Quase p={[4.3, 0, -13]} ry={-0.3} s={MIL} t={c.t} pose="deita" f={{ ...feliz, abre: 0.1, sb: 0.7, gy: -0.6, gx: -0.3 }} cab={[0.12, -0.1, 0.18]} rabo={0.4} topete={0.4} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.determinado, { la: 0.3, np: 0.26, gy: -0.7, gx: 0.3, h1: "punho", h0: "pinca" }]], [1.15, [F.sorriso, { np: 0.02, gy: 0, gx: 0.3, ny: 0.3, cp: -0.04 }], 0.25]], { w: { w1: [pt, 1], w0: [[-0.16, 0.42, 0.78], 1 - sm(0.9, 1.2, u)] }, q: 1500 })]} /><Cinturao c={[EU0[0], 0.38, EU0[2]]} r={0.21} voltas={Math.max(0.06, v)} ponta={pt} placa={0} /></>, { foco: [0.1, 0.85, 0.7], faixa: 1.4, boke: 1.3 }); };
/** a pata que ele dá, com a unha gasta para a câmera: `N` = o meio da unha */
const DA = 0.2, N: V3 = [0.34, 0.8, 0.72], dono = (sobe: number): V3 => [N[0] - 2.27, 0, N[2] - 7.97 + 0 * sobe], pata = (sobe: number, mexe = 0, fora = 0): [V3 | null, V3 | null] => [null, [0.37 + fora, DA + sobe, 1.3 + mexe]];
const Anel: React.FC<{ p: V3; s?: number; r?: V3 }> = ({ p, s = 1, r = [PI / 2 - 0.1, 0, 0] }) => <group position={p} rotation={r} scale={s}><Cinturao c={[0, 0, 0]} r={0.125} voltas={3} placa={0.7} /></group>;
const p15d2 = (c: Ctx): Saida => { const u = c.tt, e = ease("io", cl((u - 0.25) / 0.85)), A: V3 = [N[0], N[1], N[2] + mix(0.42, -0.03, e)], cam: Cam = { p: [1.35, 1.15, 3.7], l: [0.05, 1.27, 0.3], fov: 36 }, sai = sm(1.15, 1.4, u);
  return sitio(c, cam, <><Quase p={dono(0)} ry={0} s={MIL} t={c.t} pose="deita" gasta={0.55} maos={pata(0)} f={{ ...feliz, abre: 0.15, sb: 0.8, gy: -0.8, gx: 0.5, iris: 1.2, semRisco: true } as any} cab={[0.16, 0.24, 0.1 + 0.08 * e]} rabo={0.5} topete={0.5} /><Anel p={A} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.sorriso, { np: 0.12, gy: -0.4, cp: 0.12, h0: "aberta", h1: "aberta" }]], [1.2, [F.sorriso, { np: -0.12, gy: 0.5, ny: -0.35, gx: -0.4, cp: 0 }], 0.3]], { p: [N[0] - 0.62, 0, N[2] + 0.42], ry: PI / 2 - 0.35, w: { w0: [[A[0] + 0.02, A[1] - 0.17, A[2] + 0.1], 1 - sai], w1: [[A[0] - 0.17, A[1] + 0.06, A[2] + 0.12], 1 - sai] }, q: 1500 })]} /></>, { foco: [0.1, 0.95, 0.9], faixa: 1.4, boke: 1.2 }); };
/** a fivela dourada, na unha gasta de tanto ficar na ponta do pé */
const p15d3 = (c: Ctx): Saida => { const u = c.tt, m = 0.012 * Math.sin(u * 16) * sm(0.35, 0.5, u) * (1 - sm(0.95, 1.1, u)), cam: Cam = { p: [N[0] + 0.55 - 0.1 * u, N[1] + 0.5, N[2] + 1.5], l: [N[0] - 0.02, N[1] - 0.02, N[2] - 0.2], fov: 30 };
  return sitio(c, cam, <><Quase p={dono(0)} ry={0} s={MIL} t={c.t} pose="deita" gasta={0.55} maos={pata(m)} f={feliz} cab={[-0.2, 0, 0]} rabo={0.5} /><Anel p={[N[0], N[1] + m * MIL, N[2] - 0.03]} /></>, { foco: [N[0], N[1], N[2]], faixa: 0.5, boke: 1.6 }); };
/** ele olha a própria pata, de longe, de perto, de cabeça torta: ficou bom */
const PF = 0.4, PZ = 0.16; const p15d4 = (c: Ctx): Saida => { const u = c.tt, y = 0.27 * ease("back", cl(u / 0.4)), vira = sm(0.55, 0.8, u), cam: Cam = { p: [2.3, 1.9, 7.6], l: [0.1, 2.3, -1.5], fov: 41 }, A: V3 = [N[0] + PF * MIL, N[1] + y * MIL, N[2] - 0.03 + PZ * MIL];
  return sitio(c, cam, <><Quase p={dono(0)} ry={0} s={MIL} t={c.t} pose="deita" gasta={0.55} maos={pata(y, PZ, PF)} f={{ ...feliz, abre: 0.5 * vira, sb: 0.9, gx: 0.75, gy: -0.15, iris: 1.25 }} cab={[0.02, 0.45, mix(-0.12, 0.26, vira)]} rabo={1} topete={0.8} ore={[0.3, 0.3]} /><Anel p={A} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.sorriso, CAI, { np: -0.3, gy: 0.7 }]], [0.75, [F.alegre, both([0.1, -0.5, 0.4], "aberta"), { np: -0.3 }], 0.2]], { p: [N[0] + 0.95, 0, N[2] + 0.75], ry: PI + 0.75, q: 1000 }), duda([N[0] + 1.75, 0, N[2] + 0.2], PI + 1.0, [[0, [F.sorriso, CAI, { np: -0.3, gy: 0.6 }]], [0.95, [F.gargalha, both([0.1, -0.5, 0.4], "aberta"), { np: -0.2 }], 0.2]])]} /></>, { foco: [0, 2, -1], faixa: 7, boke: 0.9 }); };

// ---------------- 15e · abre os braços ----------------
const ABRE: PoseP = both([0.86, 0.34, 0.3], "aberta");
const p15e = (c: Ctx): Saida => { const u = c.tt, cam: Cam = { p: [-0.7, 1.15, 5.3 - 0.12 * u], l: [0.05, 0.98, 0.5], fov: 33 };
  return sitio(c, cam, <Gente t={u} cam={cam.p} L={[eu([[0, [F.murcha, CAI, { np: 0.18, gy: -0.6 }]], [0.35, [F.neutro, CAI, { np: 0, mc: 0.1, cp: -0.05 }], 0.25], [0.62, [F.sorriso, ABRE, { cp: -0.14, tears: 0.12 }], 0.5]], { q: 1600 }), duda([1.45, 0, -0.9], -0.35, [[0, [F.sorriso, CAI, { ny: -0.4 }]], [1.0, [F.murcha, both([-0.1, -0.35, 0.55], "punho"), { np: 0.12, tears: 0.3 }], 0.35]])]} />, { foco: [0, 1, 0.7], faixa: 1.6, boke: 1.4 }); };
/** «e ele vem, na mesma hora»: por cima dos braços abertos dele */
const p15e2 = (c: Ctx): Saida => { const u = c.tt, freia = 1.55, x = cl(u / freia), z = mix(-42, -5.4, x * (1.55 - 0.55 * x)), para = sm(freia - 0.3, freia + 0.15, u), cam: Cam = { p: [0.75, 1.5, 4.6 + 0.8 * para], l: [0.05, mix(2.35, 4.25, para), -6], fov: mix(40, 50, para) };
  return sitio(c, cam, <>{u < freia + 0.05 ? <Galope p={[-0.1, 0, z]} ry={0} s={MIL} tt={u} t={c.t} v={24} f={{ ...feliz, abre: 0.9 }} cab={[0.1, 0, 0]} /> : <Quase p={[-0.1, 0, z]} ry={0} s={MIL} t={c.t} pose="senta" rabo={1} f={{ ...feliz, gy: -0.6, sb: 1 }} cab={[0.3, 0, 0.1]} topete={-0.6 + 1.2 * sm(freia, freia + 0.4, u)} ore={[0.7 * (1 - sm(freia, freia + 0.4, u)), 0.7 * (1 - sm(freia, freia + 0.4, u))]} />}{[0, 1, 2, 3].map((k) => <Poeira key={k} p={[k % 2 ? 1.3 : -1.5, 0.15, -4 + 0.8 * k]} t={u - freia + 0.12 - 0.05 * k} s={1.3} n={8} c="#d8e8b0" dur={0.7} dir={[0, 0, 0.6]} />)}
    <Gente t={u} cam={cam.p} L={[eu(seqU([[0, [F.sorriso, ABRE, { cp: -0.1 }]], [freia, [F.alegre, ABRE, { pit: -0.12, cp: -0.16, np: -0.3 }], 0.14], [freia + 0.35, [F.sorriso, ABRE, { pit: 0, np: -0.35 }], 0.3]]), { ry: PI, q: 1200 })]} /></>, { foco: [0, 2, -3], faixa: 9, boke: 0.9, tremor: tremor(u, [[0.35, 0.01], [0.7, 0.016], [1.05, 0.024], [freia, 0.05]]), r: 20, clareira: [C0[0], C0[2] + 0.5, 2.2], semCanudo: true }); };
function seqU(ks: any[]) { return (u: number) => seq(u, ks); }
/** o mesmo pedido da caminha, do sofá e da avenida: as duas patas da frente no ar */
const p15e3 = (c: Ctx): Saida => { const u = c.tt, a = ease("back", cl((u - (dito("15e", "levanta") - fala("15e", 2))) / 0.6)), cam: Cam = { p: [4.6, 0.8, 5.4], l: [-0.2, 3.4, -2.6], fov: 49 };
  const maos: [V3, V3] = [[mix(-0.17, -0.36, a), mix(0.1, 0.96, a), mix(0.42, 0.74, a)], [mix(0.17, 0.36, a), mix(0.1, 0.98, a), mix(0.42, 0.74, a)]];
  return sitio(c, cam, <><Quase p={[-0.1, 0.06 * a, -5.4]} ry={0} s={MIL} t={c.t} pose="senta" rabo={0.9} maos={maos} cab={[0.26, 0, 0.14 * a]} f={{ ...feliz, sorri: 1, abre: 0.35, sb: 1, si: -0.6 * a, gy: -0.7, iris: 1.25 }} topete={0.6} /><Gente t={u} cam={cam.p} L={[eu([[0, [F.sorriso, ABRE, { np: -0.42, gy: 0.8 }]], [0.75, [F.sorriso, both([0.62, 0.66, 0.24], "aberta"), { np: -0.5, gy: 1, tears: 0.15 }], 0.35]], { ry: PI, q: 1100 })]} /></>, { foco: [0, 2.4, -2], faixa: 7, semCanudo: true, r: 14, clareira: [C0[0], C0[2] + 0.5, 2.2] }); };
/** de lado, sem esconder: as patas de trás no chão, na ponta dos pés; o menino embaixo, de braço para cima */
const DESCANSA = (y: number) => mix(0.62, 1.02, y);
const noColo = (u: number, o: PoseP = {}): PoseP => ({ ...both([0.55, 0.72, 0.1], "aberta"), ag: 0.1 + 0.008 * Math.sin(u * 23), sh: 0.4, np: -0.06, ...o });
const p15e4 = (c: Ctx): Saida => { const u = c.tt, y = ease("io", cl((u - 0.15) / 1.0)), cam: Cam = { p: [-1.6, 1.25, 15.2], l: [-1.15, 3.0, -0.4], fov: 38 };
  return sitio(c, cam, <><Colo s={MIL} t={c.t} y={DESCANSA(y)} treme={0.5 * (1 - y)} gasta={1} f={{ ...feliz, abre: 0.4, gy: -0.3 }} olha={[-0.3, -0.25, 1]} /><Gente t={u} cam={cam.p} L={[eu((v: number) => ({ ...seq(v, [[0, [F.sorriso]], [1.1, [F.sorriso, { ny: 0.4, gx: 0.6, np: -0.2, gy: 0.5 }], 0.3]]), ...noColo(v, { ag: mix(0.34, 0.1, y) }) }), { q: 1000 })]} /></>, { foco: [-1, 2.5, 0], faixa: 9, boke: 0.7, r: 13, perto: [0, 1], clareira: [C0[0] - 3, C0[2] - 0.5, 5.4] }); };

// ---------------- 15f · os dois fingem ----------------
const FINGE: PoseP = { ...F.sorriso, o0: 0, o1: 0, fe: 0, sweat: 0, mc: 0.55, mw: 0.5, a0: 0.45, a1: 0.45, b0: 0.1, b1: 0.1 };
const p15f = (c: Ctx): Saida => { const u = c.tt, cam: Cam = { p: [-0.42, 1.12, 2.75 - 0.05 * u], l: [0.22, 1.16, 0.5], fov: 33 };
  return sitio(c, cam, <><Colo s={MIL} t={c.t} f={{ palp: 1, sorri: 1 }} olha={[-0.35, -0.35, 1]} rabo={0.3} /><Gente t={u} cam={cam.p} L={[eu((v: number) => ({ ...seq(v, [[0, [F.sorriso, { np: -0.05, gy: 0.4 }]], [0.7, [FINGE, { np: 0.05, nr: 0.12 }], 0.3], [1.5, [FINGE, { mo: 0.22, te: 1, mw: 0.7, a0: -0.2, a1: -0.2, la: 0.3, nr: 0.05 }], 0.2], [2.45, [FINGE, { mo: 0, te: 0, la: 0, tears: 0.25, nr: 0.16 }], 0.3]]), ...noColo(v, { sh: 0.4 + 0.25 * sm(1.4, 1.6, v) * (1 - sm(2.4, 2.6, v)), ag: 0.12 + 0.014 * Math.sin(v * 31) * sm(1.4, 1.6, v) }) }), { q: 2000 })]} /></>, { foco: [0, 1.1, 0.75], faixa: 1, boke: 1.6, clareira: [C0[0] - 3, C0[2] - 0.5, 5.4] }); };
/** «ele finge que saiu do chão»: a cara dele, de olho fechado; lá embaixo, a ponta do pé acha o chão de novo */
const p15f2 = (c: Ctx): Saida => { const u = c.tt, cam: Cam = { p: [0.9, 2.7, 9.0 - 0.15 * u], l: [2.0, 3.3, 0], fov: 42 };
  return sitio(c, cam, <><Colo s={MIL} t={c.t} y={1.02 + 0.03 * sm(0.3, 0.7, u)} f={{ palp: 1, sorri: 1, sb: 0.4 }} olha={[mix(-0.2, -0.4, sm(0.2, 1, u)), mix(-0.1, -0.3, sm(0.2, 1, u)), 1]} rabo={0.25} /><Gente t={u} cam={cam.p} L={[eu((v: number) => ({ ...seq(v, [[0, [FINGE, { nr: 0.16, tears: 0.25 }]]]), ...noColo(v) }), { q: 1000 })]} /></>, { foco: [2, 2.6, 1.4], faixa: 4, boke: 1.1, semCanudo: true, clareira: [C0[0] - 3, C0[2] - 0.5, 5.4] }); };

// ---------------- 15g · a última, sem corte ----------------
/** o vão entre a ponta dos pés dele e o menino: é por ali que o sol nasce */
const VAO: V3 = [-3.3, 0, -0.5], SD: V3 = [Math.sin(AZ), 0, -Math.cos(AZ)];
const p15g = (c: Ctx): Saida => { const { tt } = c, D = mix(17.6, 15.4, ease("io", cl(tt / c.d))), hora = 6.62 + 0.13 * tt, cam: Cam = { p: [VAO[0] - SD[0] * D, 0.62, VAO[2] - SD[2] * D], l: [-0.2, mix(2.75, 2.55, cl(tt / c.d)), -0.6], fov: 34 }, P = aqui(cam.p), res = 0.012 * Math.sin(tt * 1.5);
  // quem está na frente do sol sai do caminho
  const livre = (b: CaoV) => { const x = b.p[0] - P[0], z = b.p[2] - P[2], f = x * SD[0] + z * SD[2]; return f > 0 && Math.abs(x * SD[2] - z * SD[0]) < b.s * 1.5 + 0.05 * f; };
  return sitio(c, cam, <><Colo s={MIL} t={c.t} y={1.02 + res} f={{ palp: 1, sorri: 1 }} olha={[-0.4, -0.35, 1]} rabo={0.22 * (1 - sm(1, 3, tt))} /><Gente t={tt} cam={cam.p} L={[eu((v: number) => ({ ...seq(v, [[0, [FINGE, { nr: 0.14, tears: 0.2 }]], [3.2, [FINGE, { nr: 0.2, np: 0.06, tears: 0.45, mc: 0.35 }], 0.8]]), ...noColo(v, { cp: 0.02 * Math.sin(v * 1.5) }) }), { q: 1200 })]} /></>, { hora, foco: [-1, 2, 0], faixa: 11, boke: 0.6, r: 13, alvo: [-1, 1.5, 0], semCanudo: true, perto: [0, 1], clareira: [C0[0] - 3, C0[2] - 0.5, 5.4],
    vida: (i, b) => (livre(b) ? { some: true } : { pose: 2 - 2 * ease("io", cl((tt - 2.6 - 1.6 * ((i * 0.37) % 1)) / 0.9)), acorda: 1, abana: 0.15, ry: Math.atan2(-b.p[0], 8 - b.p[2]), manto: 0 }) }); };

// ---------------- 15h · fica bem ----------------
/** a boca e a orelha, como na cozinha, no dia um */
const p15h = (c: Ctx): Saida => { const { tt } = c, f0 = fala("15h", 0), sopra = sm(f0, f0 + 0.15, tt) * (1 - sm(1.7, 2.1, tt)), cam: Cam = { p: [0.95, 1.1, 3.2], l: [0.22, 1.12, 0.3], fov: 31 };
  return sitio(c, cam, <><Quase p={[-3.75, -0.1, -5.6]} ry={0} s={MIL} t={c.t} pose="deita" f={{ palp: 1 - 0.55 * sm(1.6, 2.0, tt), sorri: 0.5, gx: 0.9 }} cab={[0.05, 0, -0.1]} ore={[0, 0.05 - 0.12 * (0.5 + 0.5 * Math.sin(tt * 13)) * (0.5 + 0.5 * Math.sin(tt * 2.1)) * sopra]} rabo={0} topete={0.2} /><Gente t={tt} cam={cam.p} L={[eu([[0, [F.sorriso, { o0: 0.4, o1: 0.4, mc: 0.1, np: 0.02, gx: -0.5, cp: 0.12, m0: [0.3, 0.15, 0.62], m1: [-0.1, 0.05, 0.62], h0: "aberta", h1: "aberta" }]], [f0, [{ mo: 0.2, mr: 0.5, mw: 0.35 }], 0.1], [f0 + 0.42, [{ mo: 0.1 }], 0.08], [f0 + 0.6, [{ mo: 0.28 }], 0.1], [f0 + 1.0, [{ mo: 0, mc: 0.35, o0: 0.1, o1: 0.1, tears: 0.4 }], 0.25]], { p: [0.5, 0, 0.25], ry: -PI / 2 + 0.95, q: 2000 })]} /></>, { foco: [0.1, 1.1, 0.25], faixa: 1, boke: 1.6, semCanudo: true }); };

const E = fala("15e", 1) - 0.1, E3 = fala("15e", 2) - 0.06;
export const CENA15: Plano13[] = cena([["15a", p15a], ["15b", p15b], ["15b.2", p15b2, { em: 0.86 }], ["15b.3", p15b3, { em: 1.66 }], ["15b.4", p15b4, { em: 2.44 }], ["15b.5", p15b5, { em: fala("15b", 1) - 0.12 }], ["15c", p15c],
  ["15d", p15d], ["15d.2", p15d2, { em: 1.5 }], ["15d.3", p15d3, { em: fala("15d", 1) - 0.08 }], ["15d.4", p15d4, { em: fala("15d", 1) + 1.05 }], ["15e", p15e], ["15e.2", p15e2, { em: E }], ["15e.3", p15e3, { em: E3 }], ["15e.4", p15e4, { em: dito("15e", "fica") - 0.12 }], ["15f", p15f], ["15f.2", p15f2, { em: fala("15f", 1) - 0.1 }], ["15g", p15g], ["15h", p15h]]);
void K; void CAES;
