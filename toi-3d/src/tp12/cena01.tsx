// 1 · Quarto · seis da manhã (0,00 a 29,93). Direção: linha/tp12/direcao.md. ESBOÇO: forma e ação; luz e segredo entram na terceira demão.
import React from "react";
import { Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { rnd } from "../v4/num";
import { GEO, desenho } from "../v4/malha";
import { DespertadorNovo } from "../pecas/oficio/despertador";
import { LIA } from "../elenco/gente";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { TapeteQ } from "../pecas/quarto/chao";
import { CasaSolta } from "../cidade/lugares/casa-dele";
import { arvore, cerca } from "../cidade/lugares/casa-coisas";
import { Peca } from "../cidade/lugares/rio-coisas";
import { CopoNovo } from "../pecas/comida/louca";
import { Quase } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { CLI, JN, MV, S6, TAP } from "../pecas/quarto/medidas";
import { P } from "../pecas/formas";
import { Corta } from "./papel";
import { cena, noBranco, noQuarto, salta } from "./util";

/** ele em cima da cama da Lia, na janela */
const NAJ: V3 = [0.98, CLI.y + 0.02, -1.42];
/** a forma funda que sete anos de sono deixam num tapete, com pelos */
const marcaT = () => desenho("marca-do-quase", 1.3, 1.1, 700, (g) => { g.save(); g.scale(1, 0.72); const q = g.createRadialGradient(0, 0, 0.08, 0, 0, 0.52); q.addColorStop(0, "rgba(60,22,44,0.72)"); q.addColorStop(0.7, "rgba(60,22,44,0.55)"); q.addColorStop(1, "rgba(70,30,50,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 0.52, 0, 7); g.fill(); g.restore(); g.lineCap = "round"; for (let i = 0; i < 130; i++) { const a = rnd(i) * 7, k = Math.sqrt(rnd(i + 200)), x = 0.5 * k * Math.cos(a), y = 0.38 * k * Math.sin(a), b = rnd(i + 90) * 6.3, l = 0.02 + 0.03 * rnd(i + 40); g.strokeStyle = i % 3 ? "rgba(255,196,96,0.95)" : "rgba(255,243,214,0.95)"; g.lineWidth = 0.0028; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * Math.cos(b), y + l * Math.sin(b), x + 1.6 * l * Math.cos(b + 0.7), y + 1.6 * l * Math.sin(b + 0.7)); g.stroke(); } });
const MarcaDele: React.FC = () => <mesh position={[TAP[0] - 0.02, 0.036, TAP[2]]} rotation={[-PI / 2, 0, 0.35]} renderOrder={4}><planeGeometry args={[1.3, 1.1]} /><meshStandardMaterial map={marcaT()} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-3} roughness={1} /></mesh>;
/** o tapete com o canto que some: `u` 0 inteiro .. 1 sumiu */
const Tapete: React.FC<{ u: number }> = ({ u }) => <Corta u={u} dir={[1, 0, -0.4]} de={-0.95} ate={1.15} jag={0.05} passo={0.2} filete={0.014}><TapeteQ /><MarcaDele /></Corta>;

const quarto = (c: Ctx, cam: any, nos: React.ReactNode, o: any = {}) => noQuarto(c, cam, nos, { nada: true, ...o, q: { janela: 1, abreCort: 1, luar: 0.4, ...(o.q ?? {}) } });

export const p01a = (c: Ctx): Saida => { const { tt, t } = c, erra = 0.9, acerta = 1.9, x = tt < acerta ? 1 : 0, cam = { p: [0.42, 0.86, -0.55] as V3, l: [0.2, 0.76, -1.5] as V3, fov: 34 }, mao = kf3(tt, [[0, [-0.55, 0.72, -1.15]], [erra - 0.2, [-0.1, 0.95, -1.3]], [erra, [-0.02, 0.66, -1.32], "in"], [1.5, [0.02, 0.98, -1.35]], [acerta, [0.2, 0.86, -1.46], "in"], [3, [0.2, 0.86, -1.46]]]);
  return noQuarto(c, cam, <><DespertadorNovo p={[0.2, 0.62, -1.46]} t={t} toca={x} aperta={0.9 * Math.exp(-(tt - acerta) * 9) * (tt > acerta ? 1 : 0)} /><group position={[0.045, 0.62, -1.34]}><Corta u={0.52} dir={[1, 0, 0.35]} de={-0.045} ate={0.045} jag={0.006} passo={0.014} filete={0.003}><CopoNovo s={1.3} liq="agua" cheio={0.6} /></Corta></group>
    <Vivo d={HP} at={() => ({ p: P0(F.dormindo, { cp: 0.5, np: 0.3, h1: "aberta" }), w: { pos: [-0.62, 0.34, -1.2], ry: 1.35, w1: [mao, 1] } })} t={t} t0={0} cam={cam.p} q={640} seed={1} /></>, { nada: true, q: { abreCort: 0.12, vaso: null }, foco: [0.2, 0.76, -1.46], faixa: 0.4, boke: 1.8 }); };
const p01b = (c: Ctx): Saida => { const { tt, t } = c, a = ease("back", cl((tt - 0.35) / 0.5)), cam = { p: [0.55, 1.55, 0.55] as V3, l: [1.2, 1.5, -1.9] as V3, fov: 38 };
  return quarto(c, cam, <><Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.dormindo, { m0: M.peito, m1: M.peito, h0: "punho", h1: "punho", sh: 0.3 }]], [0.35, [F.tedio, { m0: M.aviao, m1: M.aviao, cp: -0.2, sh: 0 }], 0.3, "back"]]), w: { pos: NAJ, ry: PI + 0.05 } })} t={tt} t0={0} cam={cam.p} q={640} seed={1} /></>, { q: { abreCort: mix(0.1, 1, a), janela: a }, foco: [1, 1.4, -1.5] }); };
/** o rosto dele visto de fora: a cara acorda por partes */
const naJanela = (caras: any[]) => (c: Ctx): Saida => { const { tt } = c, cam = { p: [1.42 - 0.03 * tt, 1.5, -3.35] as V3, l: [1.1, 1.42, -1.5] as V3, fov: 30 };
  return quarto(c, cam, <Vivo d={HP} at={(u) => ({ p: seq(u, caras as any), w: { pos: NAJ, ry: PI } })} t={tt} t0={0} cam={cam.p} q={1280} seed={1} />, { q: { frente: true }, foco: [1, 1.45, -1.6], faixa: 0.8, boke: 1.6 }); };
const apoia = { m0: [0.2, -0.32, 0.55] as V3, m1: [0.2, -0.32, 0.55] as V3, h0: "punho" as const, h1: "punho" as const };
const p01c = naJanela([[0, [F.tedio, apoia, { gy: -0.2 }]], [0.22, [F.neutro, apoia, { gy: -0.5, np: 0.1 }], 0.1], ...salta(0.5, 9, "choque")]);
const p01d = (c: Ctx): Saida => { const cam = { p: [0.45, 1.86, 0.35] as V3, l: [1.3, 1.6, -2.4] as V3, fov: 40 }; return quarto(c, cam, <Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.desconfia, apoia, { np: 0.1 }]], [0.15, [F.espanto, apoia, { np: -0.45, cp: -0.1 }], 0.2]]), w: { pos: NAJ, ry: PI + 0.1 } })} t={c.tt} t0={0} cam={cam.p} q={512} seed={1} />, { foco: [1.1, 1.5, -1.8], faixa: 6, boke: 0.6 }); };
/** a casa numa folha sem fim: a câmera foge até ela caber num dado */
/** o que sobrou do quintal: um pedaço de cerca, meia árvore (`some` leva a outra metade) e, no pé da cerca, o focinho do cachorrão do vizinho */
const Sobra: React.FC<{ t: number; some: number }> = ({ t, some }) => <><Corta u={0.5} dir={[1, 0, 0]} de={-7.8} ate={-1.2} jag={0.18} passo={0.5} filete={0.06}><Peca nome="tp12-cerca" f={(o) => cerca(o, [-7.6, 1.3], [-1.4, 1.3], "#ffb52e", 0.95)} /></Corta>
  <Quase raca={RACAS.sao} p={[-6.6, 0, 0.35]} ry={0.25} s={1.0} t={t} pose="deita" cab={[0.1, 0, 0]} />{some < 1 ? <Corta u={mix(0.42, 1, some)} dir={[1, 0, 0]} de={3.4} ate={8.6} jag={0.2} passo={0.6} filete={0.07}><Peca nome="tp12-arvore" f={(o) => arvore(o, 6.0, -0.6, 1.25, 1)} /></Corta> : null}</>;
const casaNoPapel = (c: Ctx, cam: any, some = 0) => noBranco(cam, <><CasaSolta t={c.t} acesa={0} /><Sobra t={c.t} some={some} /></>, { r: 16, alvo: [0, 1, -3], foco: 30, faixa: 80, boke: 0, chao: { linha: 3.2, margem: -9, longe: 260, sombra: 0.22 } });
export const p01e = (c: Ctx): Saida => { const u = ease("io", cl(c.tt / c.d)), D = mix(9, 74, u * u); return casaNoPapel(c, { p: [0.25 * D, 2.2 + 0.36 * D, D] as V3, l: [0, mix(3, 1.2, u), -2] as V3, fov: 34 }); };
export const p01f = (c: Ctx): Saida => { const u = cl(c.tt / c.d), cam = { p: [-0.35, mix(2.5, 1.35, u), mix(1.5, 1.35, u)] as V3, l: [0.05, 0, 0.55] as V3, fov: 38, roll: mix(0.12, 0, u) }; const b = ease("out", cl((c.tt - 2.1) / 1.7)), bx = mix(1.45, TAP[0] + 0.06, b), bz = mix(TAP[2] + 0.75, TAP[2] + 0.02, b) + 0.05 * Math.sin(b * PI), an = Math.hypot(bx - 1.45, bz - TAP[2] - 0.75) / 0.1; return quarto(c, cam, <><MarcaDele />{/* a bolinha dele chega sozinha e para no lugar dele: ninguém pega */}<group position={[bx, 0.14, bz]} rotation={[0, 0.51, 0]}><group rotation={[0.35, 0, an]}><P geo={GEO.sphM} m="borracha" c="#e8453b" s={0.2} /><P geo={GEO.sphM} m="borracha" c="#fff6e6" s={[0.066, 0.203, 0.203]} /></group></group></>, { q: { semChao: true }, foco: [0.1, 0, 0.6], alvo: [0, 0, 0.6] }); };
/** a câmera também desviou os olhos: vai com ele até a janela e volta */
const p01g = (c: Ctx): Saida => { const { tt } = c, v = sm(0.55, 0.95, tt) * (1 - sm(1.45, 1.8, tt)), cam = { p: [0.2, 1.1, 2.2] as V3, l: kf3(v, [[0, [0.24, 0.6, 0.2]], [1, [1.5, 1.5, -1.9]]]), fov: 49 }, corte = tt < 1.2 ? 0 : 0.34;
  return quarto(c, cam, <><Tapete u={corte} /><Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.neutro, B.murcho, { ny: -0.5, np: 0.4, gy: -0.7 }]], [0.5, [F.neutro, { ny: 0.7, np: -0.2, gx: 0.8, gy: 0.4 }], 0.2], [1.4, [F.susto, { ny: -0.6, np: 0.45, gx: -0.7, gy: -0.9, ...both(M.ombros) }], 0.16]]), w: { pos: [0.86, 0, -0.35], ry: 0.1 } })} t={tt} t0={0} cam={cam.p} q={768} seed={1} /></>, { q: { semChao: true, sem: ["tapete"] }, foco: v > 0.5 ? [1.5, 1.5, -1.9] : [0.5, 0.4, 0.2] }); };
const p01h = (c: Ctx): Saida => { const { tt } = c, cam = { p: [-0.55, 0.46, 2.15 - 0.05 * tt] as V3, l: [0.35, 0.52, 0.1] as V3, fov: 43 }; return quarto(c, cam, <><Tapete u={Math.min(0.42, 0.34 + 0.05 * tt)} /><Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.panico, { ag: 0.75, np: 0.35, cp: 0.35, gy: -0.8, ...both([0.3, -0.3, 0.7]) }]], [0.9, [F.determinado, { o0: 1.4, o1: 1.4 }], 0.2]]), w: { pos: [0.75, 0, -0.3], ry: -0.35 } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} vida={0.3} /></>, { q: { semChao: true, sem: ["tapete"] }, foco: [0.7, 0.7, -0.2], faixa: 1.6 }); };
/** a pálpebra: enquanto ela está fechada, some mais um pedaço */
const p01i = (c: Ctx): Saida => { const { tt } = c, cam = { p: [0.6, 0.92, 1.12 - 0.05 * tt] as V3, l: [0.76, 0.8, -0.2] as V3, fov: 31 }; return quarto(c, cam, <><Tapete u={tt < 1.2 ? 0.42 : 0.56} /><Vivo d={HP} at={(u) => { const f = sm(0.95, 1.08, u) * (1 - sm(1.3, 1.42, u)); return { p: u < 1.3 ? P0(F.determinado, { ag: 0.55, np: 0.2, cp: 0.2, o0: 1.3 * (1 - f), o1: 1.3 * (1 - f), gy: -0.6, gx: -0.3 }) : P0(F.susto, { ag: 0.55, np: 0.2, cp: 0.2, o0: 1.3 * (1 - f), o1: 1.3 * (1 - f), gy: -0.7, gx: -0.3, mo: 0.45 }), w: { pos: [0.75, 0, -0.3], ry: 0 } }; }} t={tt} t0={0} cam={cam.p} q={1280} seed={1} vida={0.2} /></>, { q: { semChao: true, sem: ["tapete"] }, foco: [0.75, 0.75, -0.1], faixa: 0.5, boke: 2 }); };
const p01j = (c: Ctx): Saida => { const u = cl(c.tt / c.d), a = mix(-0.5, 0.55, u); return casaNoPapel(c, { p: [23 * Math.sin(a), 7, 23 * Math.cos(a) - 3] as V3, l: [0, 2.1, -3] as V3, fov: 36 }, sm(2.5, 2.74, c.tt)); };
const p01k = (c: Ctx): Saida => { const { tt } = c, cam = { p: [0.1, 0.95, 2.5 - 0.06 * tt] as V3, l: [0.1, 0.45, 0.3] as V3, fov: 36 }; return quarto(c, cam, <><Tapete u={0.5} /><Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.vergonha, { ag: 0.9, cp: 0.35, np: 0.2, f0: [0.12, 0.1, 0.9], f1: [0.12, 0.1, 0.9], ...both([-0.1, -0.5, 0.75], "punho") }]], [2.2, [F.vergonha, { np: -0.05, gy: 0.2, gx: 0 }], 0.3]]), w: { pos: [-0.32, -0.2, 0.55], ry: 0.2 } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /></>, { q: { semChao: true, sem: ["tapete"] }, foco: [-0.3, 0.7, 0.6] }); };
export const CENA01 = cena([["01a", 0, p01a], ["01b", 2.86, p01b], ["01c", 4.43, p01c], ["01d", 5.33, p01d], ["01e", 6.33, p01e], ["01f", 8.74, p01f], ["01g", 13.89, p01g], ["01h", 16.56, p01h], ["01i", 19.04, p01i], ["01j", 21.91, p01j], ["01k", 25.96, p01k]]);
void LIA; void JN; void MV; void S6; void TAP; void kf;
