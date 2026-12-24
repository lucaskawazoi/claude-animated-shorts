// CENA 15 · Manhã. Silêncio, névoa, sol baixo. É a primeira luz diferente do filme inteiro.
import React from "react";
import { respira } from "./gente10";
import type { Ctx, Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, M, PoseP, corre, seq, soma } from "../v4/atuar";
import { V3, ease, kick, mix, sm } from "../v4/num";
import { GEO } from "../v4/malha";
import { Bicicleta } from "../pecas/dobro/bicicleta";
import { HEROI } from "../elenco/gente";
import { Cx, TM } from "./pecas10";
import type { Plano10 } from "./ep10";
import { em, ln, palavra } from "./tempo";
import { CampoSonho, luzSonho } from "./cena03";
import { PortaFora } from "../pecas/fora/parede";
import { Carta10, Dupla, Q10, S10, TAMPO, Voltas10, Vem, X_PERTO, naBeira, no } from "./lago10";
import { altoMargem } from "../pecas/lojas/margem";

const aqui = (c: Ctx, s: number) => s - (c.t - c.tt);
const manha = (c: Ctx, q: Q10): Saida => naBeira(c, { hora: "manha", ...q, beira: { acesas: 0, poste: 0, ...q.beira } });
/** o que a noite deixou: cinco cartas viradas para cima no lugar dele (a mão que ganhava), o monte, a xícara */
const Resto: React.FC = () => (<>{[0, 1, 2, 3, 4].map((i) => <Carta10 key={i} p={[-0.62 + 0.075 * i, TAMPO + 0.012 + 0.002 * i, 1.6 + 0.012 * Math.sin(i * 2)]} r={[-Math.PI / 2, 0, 0.12 - 0.05 * i]} vira k={i * 3 + 2} />)}{[0, 1, 2].map((i) => <Carta10 key={i} p={[-0.12 + 0.03 * i, TAMPO + 0.012 + 0.003 * i, 1.5]} r={[-Math.PI / 2, 0, i]} vira={i === 2} k={1} />)}</>);
/** ele acordado no banco, embrulhado */
const eu = (keys: Parameters<typeof seq>[1], o: Parameters<typeof no>[2] = {}) => no("neto", (u) => seq(u, keys), { x: X_PERTO, gira: 0.05, balanca: 0, ...o });
const LA: PoseP = { m0: M.barriga, m1: M.barriga, h0: "solta", h1: "solta", tu: 0.2 };
const Embrulho: React.FC<{ s: S10 }> = ({ s }) => <Voltas10 s={s} v={4} />;

// 15a · «No sonho, alguém bate na porta. Dessa vez, dá tempo de chegar.» · a porta da 03e, sozinha num campo branco. A batida: a porta pula. Ele corre, e o chão, que antes esticava, desta vez deixa. A mão chega.
const PORTA: V3 = [0, 0, -3];
const Porta: React.FC<{ abre?: number; bate?: number }> = ({ abre = 0, bate = 0 }) => <group position={PORTA} rotation={[0, 0, 0.012 * bate]}><PortaFora capacho={false} porta={abre} dentro="#fff0b8" /></group>;
const sonho = (cam: Saida["cam"], nos: React.ReactNode, abre = 0): Saida => ({ cam, foco: [0, 1, -2.6], faixa: 4, boke: 0.6, arte: 2, vin: 0, nevoa: ["#ffe6ee", 8, 40], luz: <>{luzSonho}{abre > 0 ? <pointLight position={[0, 1.2, -2.6]} color="#ffdf8a" intensity={14 * abre} distance={9} /> : null}</>, nos: <><CampoSonho />{nos}</> });
const a15 = (c: Ctx): Saida => { const { tt } = c, b1 = aqui(c, palavra(15, 1, "bate")), va = aqui(c, ln(15, 2).a) - 0.25, bt = [b1, b1 + 0.22, b1 + 0.44].reduce((s, b) => s + (tt > b ? kick(tt - b, 40, 16) : 0), 0), X = (u: number) => mix(2.6, -2.32, ease("io", (u - va) / 1.55)), cam = { p: [2.1, 1.25, mix(3.4, 0.9, ease("io", (tt - va) / 1.8))] as V3, l: [0.1, 1.05, mix(0.6, -2.8, ease("io", (tt - va) / 1.6))] as V3, fov: 40 };
  const at = (u: number): S10 => { const z = X(u), v = u - va; return { p: v < 0 ? seq(u, [[0, [F.dormindo, { ny: 0.2, tu: 0.5 }]], [b1 + 0.05, [F.espanto, { np: -0.05, tu: 0, sh: 0.5 }], 0.1], [va - 0.2, [F.esperanca, { ag: 0.3, pit: 0.12, m0: M.tras, m1: M.segura }], 0.16]]) : v < 1.45 ? soma(seq(v, [[0, [F.alegre, corre(z * 7, 1), { o0: 1, o1: 1, fe: 0 }]]]), {}) : seq(v, [[1.45, [F.esperanca, { m1: [0.05, 0.2, 0.8], h1: "aberta", pit: 0.05 }]], [1.7, [F.esperanca, { h1: "punho", mc: 1 }], 0.1]]), w: { pos: [0.24, 0, z], ry: Math.PI, ...(v > 1.3 ? { w1: [[0.38, 1.02, -2.9], sm(1.3, 1.55, v)] as [V3, number] } : {}) } }; };
  return sonho(cam, <><Porta bate={bt} /><Vivo d={HEROI} at={(t) => { const x = at(t); return { ...x, p: respira(x.p, t) }; }} t={tt} t0={0} cam={cam.p} q={1100} seed={1} /></>); };
// (o campo é o mesmo do sonho da cena 3: é a mesma porta, e agora ela abre)
// 15b · «Você abre.» · por trás dele: a luz entra pela fresta, cresce, toma o quadro inteiro. Atrás da porta não tem uma pessoa: tem um lago com sol.
const b15 = (c: Ctx): Saida => { const { tt, d } = c, ab = ease("out", tt / 0.8), cam = { p: [0.1, 1.3, mix(-0.9, -1.75, ease("in", tt / d))] as V3, l: [0, 1.15, -4] as V3, fov: 42 }; const s = sonho(cam, <><Porta abre={ab} /><Vivo d={HEROI} at={() => ({ p: seq(0, [[0, [F.esperanca, { tu: 0 }]]]), w: { pos: [0.24, 0, -2.3], ry: Math.PI - 0.1, w1: [[-0.5 + 0.833 * Math.cos(1.5 * ab), 0.96, -2.87 - 0.833 * Math.sin(1.5 * ab)], 1 - sm(0.3, 0.6, ab)] } })} t={tt} t0={0} cam={cam.p} q={900} seed={1} /></>, ab); return { ...s, dom: <div style={{ position: "absolute", inset: 0, background: "#fff4cf", opacity: sm(d * 0.35, d * 0.92, tt) }} /> }; };
// 15c · «É a quarta-feira.» · o branco vira luz; o seu olho, em cheio, no mesmo tamanho da 14l. Ele abre um, a luz dói, abre o outro. A boca faz que sim.
const c15 = (c: Ctx): Saida => { const { tt } = c, cam = { p: [0.02, 1.5, 0.28] as V3, l: [0.02, 1.4, 1.5] as V3, fov: 30 }, e = eu([[0, [F.dormindo, LA, { nr: -0.35, cr: -0.14, mo: 0.03 }]], [0.75, [F.dormindo, { o0: 0.4, o1: 0, fe: -1, lb: 0.4, mo: 0 }], 0.25], [1.25, [F.neutro, { o0: 0.8, o1: 0.62, gx: 0.2, gy: 0.3, mw: 0.36, mc: 0.2 }], 0.25], [1.65, [F.espanto, { o0: 1.15, o1: 1.15, mo: 0.08, nr: -0.1, gy: 0.4 }], 0.2]]);
  return { ...manha(c, { cam, foco: [0.05, 1.42, 1.36], faixa: 0.4, boke: 2, k: 1.15, nos: <><Dupla c={c} cam={cam} eu={e} q={[2000, 300]} /><Embrulho s={e(tt)} /></> }), dom: <div style={{ position: "absolute", inset: 0, background: "#fff4cf", opacity: 1 - sm(0, 0.7, tt) }} /> }; };
// 15d · «Os cachecóis estão em cima de você. As cartas estão no banco, no meio do jogo.» · de frente, vista da água, com névoa no pé: ele inteiro, um pacote de lã com topete. Olha para um lado: as cartas. A mão sai do pacote e quase toca nelas.
const d15 = (c: Ctx): Saida => { const { tt, d } = c, ca = aqui(c, palavra(15, 5, "cartas")), cam = { p: [mix(-0.5, -0.36, tt / d), 1.5, mix(-1.7, -1.5, tt / d)] as V3, l: [-0.16, 1.05, 1.6] as V3, fov: 38 }, e = eu([[0, [F.neutro, LA, { gy: -0.7, np: 0.25, ny: 0 }]], [0.7, [F.sorriso, { m0: [-0.2, -0.16, 0.5], m1: [-0.2, -0.16, 0.5], h0: "aberta", h1: "aberta", gy: -0.8 }], 0.3], [ca - 0.15, [F.neutro, { ny: 0.6, gx: 0.8, gy: -0.6, np: 0.2 }], 0.3], [ca + 0.6, [F.sorriso, { m0: [0.55, -0.66, 0.4], h0: "aberta" }], 0.35]]);
  return manha(c, { cam, foco: [0, 1.25, 1.45], faixa: 1, boke: 1.4, nos: <><Resto /><Dupla c={c} cam={cam} eu={e} q={[1600, 300]} /><Embrulho s={e(tt)} /></> }); };
// 15e · «E o lugar dele está vazio.» · em cheio: a madeira polida pelo lugar dele, as cinco cartas viradas para cima (a mão que ganhava, ninguém comenta). Ao fundo, fora de foco, onde a bicicleta estava, só a marca do pneu na terra.
const e15 = (c: Ctx): Saida => { const { tt, d } = c, cam = { p: [mix(0.32, 0.22, tt / d), 1.24, 0.72] as V3, l: [-0.5, 0.7, 1.66] as V3, fov: 34 }; return manha(c, { cam, foco: [-0.46, 0.72, 1.6], faixa: 0.4, boke: 2, nos: <Resto /> }); };
// 15f · «Você não se mexe.» · plano aberto, por trás, parado: um menino num banco comprido demais, um lago inteiro, névoa. Quatro segundos de vento. Nada acontece. Só um cachecol que levanta a ponta. A câmera não se mexe.
const f15 = (c: Ctx): Saida => { const cam = { p: [0.5, 1.75, 6.6] as V3, l: [-0.1, 1.4, -6] as V3, fov: 38 }, e = eu([[0, [F.neutro, LA, { np: 0.05 }]]]); return manha(c, { cam, foco: [0, 1.2, 1.6], faixa: 6, boke: 0.7, nos: <><Resto /><Dupla c={c} cam={cam} eu={e} q={[500, 300]} /><Embrulho s={e(c.tt)} /></> }); };
// ---------------- ele vem ----------------
// 15g · «E aí, do outro lado do lago:» (o apito, antes da fala) · o mesmo quadro parado. Do outro lado, um pontinho verde na beira do cais. O apito, curto. A cabeça dele sobe.
const LONGE_Z = -43.6;
const g15 = (c: Ctx): Saida => { const { tt } = c, ap = aqui(c, ln(15, 9).a) - 0.95, cam = { p: [0.5, 1.75, 6.6] as V3, l: [-0.1, 1.4, -6] as V3, fov: mix(38, 30, ease("io", (tt - ap) / 1.4)) }, e = eu([[0, [F.neutro, LA, { np: 0.05 }]], [ap + 0.08, [{ np: -0.14, ny: 0.1, sh: 0.4, tu: 0 }], 0.12]]), x = -9 + 2.6 * tt; return manha(c, { cam, foco: [0, 1.2, 1.6], faixa: 40, boke: 0.5, nos: <><Resto /><Dupla c={c} cam={cam} eu={e} q={[500, 300]} /><Embrulho s={e(tt)} /><Vem pao c={c} cam={cam.p} p={[x, 0.62, LONGE_Z]} ry={Math.PI / 2} s={x} q={260} /></> }); };
// 15h · «Está tudo bem.» · o seu rosto em cheio: a cara de quem ouviu a frase que uma cidade inteira usava para dormir. O ar que estava preso desde a 14l sai todo. O olho enche.
const h15 = (c: Ctx): Saida => { const { tt, d } = c, cam = { p: [mix(0.1, 0.06, tt / d), 1.48, 0.1] as V3, l: [0.05, 1.42, 1.5] as V3, fov: 32 }, e = eu([[0, [F.espanto, LA, { sh: 0.6, mo: 0.1, np: -0.05 }]], [0.35, [F.fofo, { es: 1, sh: -0.2, tears: 0.6, mc: 0.7, mw: 0.46, a0: 0.7, a1: 0.7, mo: 0.06, br: 0.08 }], 0.4]]); return manha(c, { cam, foco: [0.06, 1.45, 1.34], faixa: 0.4, boke: 2, k: 1.1, nos: <><Dupla c={c} cam={cam} eu={e} q={[2000, 300]} /><Embrulho s={e(tt)} /></> }); };
// 15i · «Ele vem pela beira, de bicicleta, com um saco de pão no guidão.» · lateral, a câmera anda com ele pela nossa margem; a taboa passa na frente da lente, dois patos saem do caminho com educação. Ele acena sem parar de pedalar.
const i15 = (c: Ctx): Saida => { const { tt } = c, x = -7.4 + 2.05 * tt, z = 2.75, cam = { p: [x + 0.7, 1.2, -1.15] as V3, l: [x + 0.12, 1.15, 2.6] as V3, fov: 40 }; return manha(c, { cam, foco: [x, 1.35, z], faixa: 1.2, boke: 1.4, beira: { chorao: false, pier: false }, nos: <><Resto /><Vem pao c={c} cam={cam.p} p={[x, altoMargem(x, z), z]} ry={Math.PI / 2} s={x} acena={tt > 1.1 && tt < 2.3 ? 1 : 0} q={1300} /></> }); };
// 15j · «Dormiu, hein?» · ele freia do lado do banco, o pé no chão, migalha no bigode (o pão já tem uma mordida). Você já está em pé em cima do banco.
const PX = -1.3, PZ = 1.75;
const j15 = (c: Ctx): Saida => { const { tt, d } = c, cam = { p: [mix(0.62, 0.52, tt / d), 1.5, -0.5] as V3, l: [-0.8, 1.42, 1.75] as V3, fov: 38 }, e = no("neto", (u) => seq(u, [[0, [F.fofo, LA, { es: 1, ny: 0.75, gx: 0.6, tears: 0.6 }]], [d - 0.5, [F.alegre, { fe: 0, o0: 1, o1: 1, ny: 0.8, m0: M.aviao, m1: M.aviao, h0: "aberta", h1: "aberta" }], 0.2]]), { x: X_PERTO, gira: 0.5, balanca: 0 }); return manha(c, { cam, foco: [-1, 1.5, 1.7], faixa: 1, boke: 1.3, nos: <><Resto /><Dupla c={c} cam={cam} eu={e} q={[1200, 300]} /><Embrulho s={e(tt)} /><Vem pao c={c} cam={cam.p} p={[PX, altoMargem(PX, PZ), PZ]} ry={Math.PI / 2 - 0.35} s={0} q={1800} diz={[ln(15, 11).a, ln(15, 11).b]} /></> }); };
// 15k · «E você abraça ele do jeito que o carteiro abraça. Comprido.» · os dois inteiros, contra o lago cheio de sol. O pacote de lã bate no cardigã; o avô perde o equilíbrio, ganha, e o abraço fica. As pontas dos cachecóis assentam. Ninguém solta até o fim do plano: a câmera sai devagar para trás e deixa os dois lá.
const k15 = (c: Ctx): Saida => { const { tt, d } = c, u0 = 0.32, k = sm(0, u0, tt), bal = kick(tt - u0, 7, 3), cam = { p: [mix(0.4, 0.9, tt / d), mix(1.45, 1.6, tt / d), mix(4.6, 5.6, ease("io", tt / d))] as V3, l: [-0.62, 1.15, 1] as V3, fov: 36 }, y = altoMargem(-0.8, 2.3), V: S10 = { p: soma(seq(tt, [[0, [F.espanto, { m0: M.aviao, m1: M.aviao, h0: "aberta", h1: "aberta", mo: 0.3 }]], [u0 + 0.1, [F.alegre, { cp: 0.3, np: 0.25, ny: -0.4, mo: 0.05, m0: [-0.3, -0.24, 0.6], m1: [-0.3, -0.36, 0.6] }], 0.3]]), { cr: 0.12 * bal }), w: { pos: [-1.0, y, 2.35], ry: 1.35 } }, E: S10 = { p: soma(seq(tt, [[0, [F.alegre, { m0: M.aviao, m1: M.aviao, h0: "aberta", h1: "aberta", f0: [0, 0.3, -0.3], f1: [0, 0.2, -0.5], pit: 0.2 }]], [u0, [F.dormindo, { mo: 0, mc: 0.9, mw: 0.5, m0: [-0.4, 0, 0.7], m1: [-0.4, -0.1, 0.7], pit: 0.12, ny: 0.5, nr: 0.2, sh: 0.4 }], 0.12]]), { cr: 0.08 * bal }), w: { pos: [mix(0.14, -0.4, k), mix(TAMPO, y, k) + 0.3 * Math.sin(Math.PI * k), mix(1.75, 2.35, k)], ry: -1.5 } };
  return manha(c, { cam, foco: [-0.75, 1.3, 2.35], faixa: 1.4, boke: 1.2, nos: <><Resto /><Bicicleta p={[PX - 0.35, altoMargem(PX, 1.7), 1.72]} r={[0.32, 0.25 + Math.PI / 2, 0]} /><Dupla c={c} cam={cam} vo={() => V} eu={() => E} q={[1000, 1000]} /><Embrulho s={E} /></> }); };
const LA8 = em(15, 8, 0, -0.35);
export const C15: Plano10[] = [
  { id: "15a", t0: em(15, 1, 0, -0.45), f: a15 }, { id: "15b", t0: em(15, 3, 0, -0.1), f: b15 }, { id: "15c", t0: em(15, 4, 0, -0.55), f: c15 }, { id: "15d", t0: em(15, 5, 0, -0.1), f: d15 }, { id: "15e", t0: em(15, 6, 0, -0.1), f: e15 }, { id: "15f", t0: em(15, 7, 0, -0.5), f: f15 },
  { id: "15g", t0: LA8, f: g15 }, { id: "15h", t0: em(15, 9, 0, -0.1), f: h15 }, { id: "15i", t0: em(15, 10, 0, -0.15), f: i15 }, { id: "15j", t0: em(15, 11, 0, -0.15), f: j15 }, { id: "15k", t0: em(15, 12, 0, -0.05), f: k15 } ];
