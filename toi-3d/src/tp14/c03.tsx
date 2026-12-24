// CENA 3, primeira parte · terça · a sala de aula (3.1 a 3.9). A pergunta sem resposta para ele no meio; quem não sabe e fica contente é o professor; quem destrava é sempre a Duda.
import React from "react";
import { voz } from "../v4/palco";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { F, PoseP, seq, soma } from "../v4/atuar";
import { Ciscos, Estalo, tremor } from "../v4/efeitos";
import { PI, V3, cl, kf, kick, mix, ring, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { luzSala } from "../v4/cena09";
import { Facho } from "../v4/cabine";
import { Glow } from "../sets";
import { LuzCara, S, pl } from "./util14";
import type { Plano14 } from "./Ep";
import { T, Tf, fala } from "./tempo";
import { Aula, DUD, ELE, Ele, GIL_P, GIL_R, NA_MESA, Passaro, TEO_L, CANARIO, aula, gilOlha, mira3, onde, poleiro, pontoClipe, rota, senta3, wGil, wGilVolta } from "./lugar03";

const cheio = { ao: 0.16 }, G_CARA: V3 = [GIL_P[0], 1.78, GIL_P[2]], CARA: V3 = [ELE[0], 1.16, ELE[1] - 0.2];
const eleW = (t = 0) => senta3(ELE, t, 2);
// ---------------- as poses dele ----------------
/** desenha no caderno, contente */
const ESCREVE: PoseP = { ...F.sorriso, ...NA_MESA, m1: [-0.1, -0.15, 0.82], h1: "pinca", np: 0.26, gy: -0.6, nr: 0.08, tu: 0.1 };
const escreve = (u: number): S => ({ p: soma(P0(ESCREVE), { m1: [0.03 * Math.sin(u * 9), 0.006 * Math.sin(u * 18), 0.02 * Math.cos(u * 7)], nr: 0.05 * Math.sin(u * 2.4), ny: 0.05 * Math.sin(u * 1.7) }), w: eleW(u) });
/** parado no meio do pensamento: bonito, de olho lá em cima, a palavra quase na boca */
const TRAVA: PoseP = { ...F.esperanca, m0: NA_MESA.m0, h0: "solta", m1: [0.5, 0.38, 0.55], h1: "pinca", mo: 0.17, mr: 0.35, mw: 0.42, gx: 0.42, gy: 0.5, np: -0.06, ny: 0.1, nr: 0.11, b0: 0.5, b1: 0.62, tu: 0.42, cp: -0.02, cy: 0 };
const travado = (): S => ({ p: P0(TRAVA), w: eleW(0) });
const PASSO = poleiro(travado());
/** as mãos do Teo no tampo, fora do caminho do passarinho */
const BAIXAS: PoseP = both([-0.02, -0.52, 0.52], "solta");
const daFrente = (c: Ctx, de: V3, a: V3, k = 0.5) => <LuzCara de={de} a={a} k={k} />;

// 3.1a · a aula vista da mesa do Teo: o professor lá na frente, e a Duda tira um clipe da nuca dele sem parar de olhar para a lousa
const PEGA = 0.86;
const a1 = (c: Ctx): Saida => { const cam: Cam = { p: [1.42, 1.44, 2.28 - 0.05 * c.tt], l: [2.02, 1.03, -0.7], fov: 41 }, alvo = pontoClipe(escreve(PEGA)), pega = c.tt > PEGA;
  const duda = (u: number): S => { const k = sm(PEGA - 0.42, PEGA - 0.04, u) * (1 - sm(PEGA + 0.1, PEGA + 0.42, u)), w = senta3(DUD, u, 7); return { p: seq(u, [[0, [F.neutro, NA_MESA, mira3(DUD, G_CARA, 0.8)]], [PEGA - 0.4, [{ cy: 0.28, cr: 0.1, h1: "pinca" }], 0.3], [PEGA + 0.1, [F.sorriso, { ...mira3(DUD, G_CARA, 0.8), cy: 0, cr: 0, m1: [0.02, 0.1, 0.7] }], 0.26], [PEGA + 0.5, [{ m1: [-0.05, -0.1, 0.74] }], 0.22]]), w: { ...w, w1: [alvo, k] } }; };
  return { cam, luz: luzSala([1.6, 0.9, -0.3], 4.2, "frente"), foco: [1.95, 1.1, 0.95], faixa: 3.2, boke: 1.2, ...cheio,
    nos: <><Aula c={c} cam={cam.p} teo={null} sem={[5, 6]} duda={duda} clipeD={pega} clipes={pega ? 5 : 4} gil={(u) => ({ p: soma(seq(u, [[0, [F.sorriso, { m1: [0.42, 0.18, 0.5], h1: "aberta", np: 0.08 }]], [0.9, [{ m1: [0.12, -0.5, 0.5], np: 0.12, ny: 0.2 }], 0.3]]), { cr: 0.03 * Math.sin(u * 3) }), w: wGil() })} /><Ele c={c} cam={cam.p} f={escreve} clipe={!pega} q={1000} /></> }; };

// 3.1b · «O que você vai ser quando crescer?»: o professor, a xícara parada no ar
const CRESC = T("3.1", "crescer") - T("3.1", "O", 1) + 0.14;
const gilPergunta = (u: number): S => ({ p: soma(seq(u, [[0, [F.sorriso, { ...gilOlha()(0).p, m1: [0.16, -0.7, 0.3], h1: "solta" }]], [0.12, [F.sorriso, { b0: 0.4, b1: 0.4, m1: [0.22, 0.0, 0.66], h1: "aberta", cp: 0.02 }], 0.26], [0.78, [{ m1: [0.36, 0.12, 0.55], nr: -0.08 }], 0.24], [CRESC, [F.esperanca, { cp: 0.16, np: 0.16, nr: 0.1, b0: 0.7, b1: 0.7, m1: [0.1, 0.02, 0.72] }], 0.26]]), { cr: 0.025 * Math.sin(u * 4) }), w: wGil() });
const a2 = (c: Ctx): Saida => { const k = sm(CRESC - 0.1, CRESC + 0.3, c.tt), cam: Cam = { p: [1.22, 1.45, -0.86 - 0.1 * k], l: [0.62, 1.52, -3.1], fov: 43 }; return { cam, luz: luzSala([0.6, 1.1, -3], 2.6, "turma"), foco: [0.62, 1.6, -2.9], faixa: 0.8, boke: 1.6, ...cheio,
  nos: <><Aula c={c} cam={cam.p} teo={null} duda={null} sem={[0, 1, 2, 3, 4, 5, 6]} gil={gilPergunta} dizGil={[T("3.1", "O", 1), Tf("3.1")]} qGil={1500} />{daFrente(c, [1.6, 2.4, 0.2], [0.6, 1.5, -3], 0.5)}</> }; };

// 3.2a · ele levanta o rosto, enche o peito, abre a boca… e para
const T32 = T("3.1", "crescer") + 0.5, PARA = T("3.2", "para") - T32;
const vaiResponder = (u: number): S => (u >= PARA + 0.12 ? travado() : { p: seq(u, [[0, [ESCREVE]], [0.1, [F.esperanca, { ...mira3(ELE, G_CARA, 0.9), np: -0.02, nr: -0.05, tu: 0.05 }], 0.2], [0.5, [F.alegre, { o0: 1, o1: 1, fe: 0, mo: 0.28, m1: [0.16, 0.12, 0.7], np: -0.1, cp: -0.08, tu: -0.1 }], 0.26], [PARA - 0.12, [TRAVA], 0.2, "out"]]), w: eleW(0) });
const a3 = (c: Ctx): Saida => { const cam: Cam = { p: [1.78, 1.26, -1.12 + 0.06 * sm(0, PARA, c.tt)], l: [1.84, 1.17, 0.75], fov: 37 }, k = c.tt - PARA;
  return { cam, luz: luzSala([1.8, 1, 0.6], 2.4, "turma"), foco: CARA, faixa: 0.55, boke: 2, ...cheio,
    nos: <><Aula c={c} cam={cam.p} turma={(i, u) => aula(i, u + c.t)} teo={(u) => ({ p: seq(u, [[0, [F.sorriso, NA_MESA, { np: 0.1 }]], [PARA + 0.16, [F.susto, { mo: 0.2, gx: -0.35, sweat: 0.4 }], 0.12]]), w: senta3(TEO_L, 0, 4, -0.03) })} duda={(u) => ({ p: seq(u, [[0, [F.neutro, NA_MESA, mira3(DUD, G_CARA, 0.7)]], [PARA + 0.12, [{ gx: 0.95, b0: 0.5, b1: 0.5 }], 0.1]]), w: senta3(DUD, 0, 7) })} />
      <Ele c={c} cam={cam.p} f={vaiResponder} vida={1 - sm(PARA - 0.2, PARA, c.tt)} k={sm(0.36, 0.72, c.tt)} luz={mix(0.9, 0.12, sm(0, 0.3, k))} q={1900} />{daFrente(c, [2.4, 2.2, -2.4], [1.9, 1.1, 0.7], 0.55)}</> }; };

// 3.2b · silêncio: o passarinho entra pela janela, pousa no lápis, estranha, e se ajeita. Ele não se mexe
const POUSA = 1.02;
const passarinho = (t: number, u: number) => { const no = u >= POUSA, k = u - POUSA, cede = no ? 0.07 + 0.09 * ring(k, 24, 7) : 0; return { cede, no, k }; };
const a4 = (c: Ctx): Saida => { const u = c.tt, { cede, k } = passarinho(c.t, u), cam: Cam = { p: [0.86, 1.3, -1.16], l: [1.52, 1.14, 0.75], fov: 35 }, onde1 = rota([-0.9, 1.9, -0.3], poleiro(travado(), cede), (u - 0.3) / (POUSA - 0.3), 0.1);
  const cab: V3 = [kf(k, [[0, 0], [0.5, 0], [0.62, 0.25, "out"], [0.95, 0.1, "io"]]), kf(k, [[0, 0], [0.22, 0], [0.32, 0.7, "out"], [0.72, 0.7], [0.82, -0.75, "out"], [1.2, -0.75], [1.3, 0, "out"]]), kf(k, [[0, 0], [0.32, 0.25, "out"], [0.72, 0.25], [0.82, -0.35, "out"], [1.3, 0, "out"]])];
  return { cam, luz: luzSala([1.7, 1, 0.6], 2.6, "turma"), foco: [1.7, 1.15, 0.5], faixa: 0.8, boke: 1.7, ...cheio,
    nos: <><Aula c={c} cam={cam.p} vidaTeo={0.3} teo={(v) => ({ p: seq(v, [[0, [F.susto, BAIXAS, { mo: 0.12, gx: 0.1, sweat: 0.5 }]], [0.5, [{ gx: 0.8, gy: 0.4 }], 0.12], [POUSA, [F.nervoso, { gx: 0.1, gy: -0.25, sh: 0.6, mw: 0.5 }], 0.14]]), w: senta3(TEO_L, 0, 4, -0.03) })}
        duda={(v) => ({ p: seq(v, [[0, [F.neutro, NA_MESA, { gx: 0.8, ny: 0.2 }]], [POUSA + 0.1, [F.neutro, { gx: 0.95, gy: -0.1, b0: 0.6, b1: 0.6, ny: 0.35 }], 0.14]]), w: senta3(DUD, 0, 7) })} turma={(i, v) => (i < 2 ? { ...F.espanto, ...NA_MESA, mo: 0.12, ...mira3(onde(i), PASSO, 1) } : aula(i, v + c.t))} />
      <Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={cede} luz={0.12} q={1600} /><Passaro p={onde1} ry={mix(1.35, 2.75, sm(0.75, 1.05, u))} t={c.t} voa={1 - sm(-0.06, 0.12, k)} cab={cab} f={{ palp: Math.abs(k - 1.12) < 0.05 ? 1 : 0, abre: k > 1.28 && k < 1.4 ? 0.7 : 0 }} pula={Math.max(0, Math.sin(cl((k - 0.5) / 0.16) * PI)) * 0.5} />{daFrente(c, [2.0, 2.2, -2.4], [1.8, 1.1, 0.7], 0.55)}</> }; };

// 3.3a · a nuca dele: a rodinha perde a força, a luz baixa. A Duda vê
const giroPara = (u: number) => 3.4 * (u - u * u * 0.36) , a5 = (c: Ctx): Saida => { const u = Math.min(c.tt, 1.38), k = sm(0.2, 1.35, c.tt), cam: Cam = { p: [2.96, 1.36, 2.06], l: [mix(1.98, 2.02, k), 1.14, 1.0], fov: mix(30, 20, k) };
  return { cam, luz: luzSala([2, 1, 0.9], 1.6, "frente"), foco: [2.03, 1.14, 1.04], faixa: 0.4, boke: 2, ao: 0.08,
    nos: <><Aula c={c} cam={cam.p} teo={null} sem={[5, 6]} duda={(v) => ({ p: seq(v, [[0, [F.neutro, NA_MESA, { ny: 0.7, cy: 0.5, gx: 0.9 }]], [0.62, [F.murcha, { ny: 0.95, cy: 0.62, gx: 0.95, mo: 0.08 }], 0.16]]), w: senta3(DUD, 0, 7) })} gil={gilOlha()} qGil={500} /><Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={0.07} porta={0.62} giro={giroPara(u)} luz={mix(0.95, 0.1, k) + 0.1 * (c.tt < 1.2 ? Math.max(0, Math.sin(c.tt * 21)) : 0) * k} q={1200} /></> }; };

// 3.3b · «você trava»: a sala inteira já conhece, e espera, cada um do seu jeito
const espera = (i: number, u: number, t: number): PoseP => { const o = mira3(onde(i), CARA, 1), s = Math.sin(t * 2.2 + i); switch (i) {
  case 2: return { ...F.tedio, ...o, m0: [-0.24, 0.08, 0.58], h0: "punho", m1: NA_MESA.m1, nr: 0.16 };
  case 3: return { ...F.nervoso, ...o, m1: [-0.3, 0.3, 0.6], h1: "punho", m0: NA_MESA.m0, sweat: 0.3 };
  case 0: return { ...F.esperanca, ...o, ...both([-0.24, 0.02, 0.6], "punho"), cp: 0.16 };
  case 1: return { ...F.dormindo, ...NA_MESA, fe: -1, np: 0.1, nr: 0.24, m0: [-0.2, 0.14, 0.58], h0: "punho", mo: 0.12 + 0.05 * s };
  case 4: return { ...F.murcha, ...o, ...NA_MESA };
  default: return { ...F.espanto, ...o, ...NA_MESA, mo: 0.1, cp: 0.1 }; } };
const a6 = (c: Ctx): Saida => { const cam: Cam = { p: [0.92 - 0.04 * c.tt, 1.5, -1.72], l: [1.34, 0.98, 0.95], fov: 44 }; return { cam, luz: luzSala([1.3, 0.8, 0.9], 3.6, "turma"), foco: [1.7, 1.1, 0.7], faixa: 2.4, boke: 1.2, ...cheio,
  nos: <><Aula c={c} cam={cam.p} q={620} turma={(i, u) => espera(i, u, u + c.t)} teo={(u) => ({ p: seq(u, [[0, [F.nervoso, { ...mira3(TEO_L, CARA, 0.8), sweat: 0.8, ...both([-0.24, 0.62, 0.34], "aberta"), sh: 0.6 }]], [0.7, [F.panico, { shk: 0, mo: 0.3, te: 0.9, gx: 0.9, gy: 0.2, ny: 0.4, np: 0 }], 0.14]]), w: senta3(TEO_L, u, 4, -0.03) })} duda={(u) => ({ p: seq(u, [[0, [F.neutro, { gx: 0.9, ny: 0.3, m0: [-0.3, 0.16, 0.6], h0: "pinca", m1: NA_MESA.m1, mo: 0.08, b0: 0.4, b1: 0.4 }]]]), w: senta3(DUD, 0, 7) })} />
    <Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={0.07} luz={0.1} q={1300} /><Passaro p={poleiro(travado(), 0.07)} ry={2.9} t={c.t} cab={[0.1, 0.55 * Math.sin(c.tt * 5), 0.2]} f={{ palp: 0.25 }} />{daFrente(c, [1.4, 2.4, -3], [1.4, 1, 0.9], 0.55)}</> }; };

// 3.4a · o Teo: o braço sobe antes dele, sorriso duro
const a7 = (c: Ctx): Saida => { const SOBE = 0.1, cam: Cam = { p: [0.98, 1.42, -0.95], l: [1.4, 1.34, 1.5], fov: 41 }; const teo = (u: number): S => ({ p: soma(seq(u, [[0, [F.nervoso, NA_MESA, { sweat: 0.8 }]], [SOBE, [F.alegre, { o0: 1.12, o1: 1.12, fe: 0, te: 0.8, mo: 0.42, sweat: 1, m0: [0.3, 0.9, 0.12], h0: "aberta", m1: [-0.05, -0.2, 0.7], cp: 0.06, np: -0.05, gx: 0.05, sh: 0.4 }], 0.16], [0.9, [{ gx: -0.55, gy: -0.25 }], 0.1], [1.25, [{ gx: 0.1, gy: 0.1, b0: 0.9, b1: 0.9 }], 0.1]]), { m0: [0.05 * Math.sin(u * 17), 0.03 * Math.sin(u * 23), 0], cr: 0.03 * Math.sin(u * 17), y: 0.22 * sm(SOBE, SOBE + 0.16, u) }), w: senta3(TEO_L, 0, 4, -0.03) });
  return { cam, luz: luzSala([1.5, 1.1, 1.3], 2.6, "turma"), foco: [1.5, 1.5, 1.6], faixa: 1.1, boke: 1.7, ...cheio, tremor: tremor(c.tt - SOBE, [[0, 0.012]]),
    nos: <><Aula c={c} cam={cam.p} teo={teo} dizTeo={[T("3.4") - 0.05, Tf("3.4", "professor")]} qTeo={1500} turma={(i, u) => (u < 0.25 + 0.05 * i ? espera(i, u, u + c.t) : { ...F.espanto, ...NA_MESA, mo: 0.14, ...mira3(onde(i), [TEO_L[0], 1.6, TEO_L[1]], 1) })} duda={(u) => ({ p: P0(F.neutro, NA_MESA, { gx: 0.9, ny: 0.3 }), w: senta3(DUD, 0, 7) })} /><Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={0.07} luz={0.1} q={1200} /><Passaro p={poleiro(travado(), 0.07)} ry={2.9} t={c.t} cab={[-0.25 * sm(0.2, 0.3, c.tt), 0.9 * sm(0.2, 0.3, c.tt), 0.15]} f={{ arreg: 0.5 }} />{daFrente(c, [1.0, 2.4, -2.6], [1.5, 1.2, 1.4], 0.55)}</> }; };

// 3.4b · o melhor amigo: já está de pé ao lado dele, braço no ombro, sorrindo para o professor pelos dois
const a8 = (c: Ctx): Saida => { const cam: Cam = { p: [1.5, 1.38, -1.36 + 0.04 * c.tt], l: [1.56, 1.25, 0.85], fov: 39 }; const teo = (u: number): S => ({ p: soma(seq(u, [[0, [F.alegre, { o0: 1.1, o1: 1.1, fe: 0, te: 0.8, mo: 0.3, sweat: 1, gx: 0.05, np: -0.04, m1: [0.2, -0.7, 0.3], h1: "solta", ag: 0.3, rol: -0.1, nr: -0.12 }]], [0.5, [F.murcha, { mc: 0.35, mo: 0, gx: -0.75, gy: -0.35, ny: -0.35, np: 0.12, sweat: 0.4, a0: 0.7, a1: 0.7, b0: 0.3, b1: 0.3 }], 0.16], [1.0, [F.sorriso, { te: 0.8, mo: 0.2, puff: 0.7, gx: 0.05, gy: 0.05, ny: 0, np: -0.04, sweat: 1, b0: 0.7, b1: 0.7 }], 0.14]]), { cr: 0.02 * Math.sin(u * 5), y: 0.02 * Math.abs(Math.sin(u * 6)) * (u < 0.4 ? 1 : 0) }), w: { pos: [1.2, 0, 0.94], ry: PI, w0: [[ELE[0] - 0.17, 0.9, ELE[1] + 0.06], 1] } });
  return { cam, luz: luzSala([1.7, 1.1, 0.9], 2.2, "turma"), foco: [1.6, 1.3, 0.7], faixa: 1.1, boke: 1.8, ...cheio,
    nos: <><Aula c={c} cam={cam.p} teo={teo} duda={(u) => ({ p: P0(F.neutro, NA_MESA, { gx: 0.9, ny: 0.3 }), w: senta3(DUD, 0, 7) })} qTeo={1700} turma={(i, u) => espera(i, u, u + c.t)} /><Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={0.07} luz={0.1} q={1600} /><Passaro p={poleiro(travado(), 0.07)} ry={2.9} t={c.t} cab={[0.1 - 0.5 * sm(0.45, 0.55, c.tt) * (1 - sm(0.95, 1.05, c.tt)), 0.5, 0.2]} f={{ palp: 0.2 }} />{daFrente(c, [1.6, 2.4, -2.6], [1.7, 1.2, 1], 0.55)}</> }; };

// 3.5a · o professor pensa; um passarinho pousa nele, e ele não estranha. «Não sei!»
const T35 = T("3.5") - 0.62, SEI = T("3.5") - T35, POUSA2 = 0.3;
const gilPensa = (u: number): S => ({ p: soma(seq(u, [[0, [F.neutro, { gy: 0.8, gx: 0.3, np: -0.08, nr: 0.1, b0: 0.3, b1: 0.55, mv: 0.4, mw: 0.36, m1: [-0.22, 0.12, 0.56], h1: "punho" }]], [SEI - 0.1, [F.alegre, { o0: 1.1, o1: 1.1, fe: 0, mo: 0.5, np: -0.06, nr: 0, gx: 0.25, gy: -0.1, b0: 0.8, b1: 0.8, cp: -0.1, sh: 0.5, m1: [0.6, 0.12, 0.42], h1: "aberta" }], 0.18], [SEI + 0.62, [F.alegre, { nr: -0.1, sh: 0.1, m1: [0.52, -0.1, 0.5] }], 0.2]]), { cr: 0.02 * Math.sin(u * 5) }), w: wGil() });
const TOPO_G = (s: number): V3 => [GIL_P[0] - 0.02, 2.13 + s, GIL_P[2] + 0.02];
const a9 = (c: Ctx): Saida => { const u = c.tt, k = u - POUSA2, cam: Cam = { p: [1.02, 1.5, -1.12], l: [0.6, 1.6, -3.1], fov: 45 }, p = rota([-0.7, 2.7, -2.2], TOPO_G(0.012 * kick(k, 26, 7)), u / POUSA2, 0.05); return { cam, luz: luzSala([0.6, 1.3, -3], 2.4, "turma"), foco: [0.62, 1.7, -2.9], faixa: 0.8, boke: 1.6, ...cheio,
  nos: <><Aula c={c} cam={cam.p} teo={null} duda={null} sem={[0, 1, 2, 3, 4, 5, 6]} gil={gilPensa} dizGil={fala("3.5", "Nao", "sei")} qGil={1600} /><Passaro e={CANARIO} p={p} ry={mix(1.2, 0.5, sm(0.15, 0.35, u))} t={c.t} voa={1 - sm(-0.05, 0.12, k)} cab={[0.35 * sm(SEI - 0.05, SEI + 0.1, u), kf(u, [[0, 0], [0.42, 0], [0.5, 0.7, "out"], [SEI, 0.7], [SEI + 0.1, -0.1, "out"]]), 0.3 * sm(0.42, 0.5, u) - 0.5 * sm(SEI, SEI + 0.12, u)]} f={{ arreg: 0.4 * sm(SEI, SEI + 0.1, u) }} />{daFrente(c, [1.5, 2.6, 0.2], [0.6, 1.6, -3], 0.55)}</> }; };

// 3.5b · «todo contente»: o professor valsa em volta da xícara e vem rir de frente para nós; lá no fundo, pequeno, ele parado com o passarinho no lápis
const RODA = 0.62, gilFeliz = (u: number): S => { const b = Math.abs(Math.sin(u * 7)); return { p: soma(seq(u, [[0, [F.alegre, { m1: [0.5, 0.05, 0.4], h1: "aberta" }]], [0.7, [F.alegre, { m1: [0.4, 0.6, 0.3], nr: 0.12 }], 0.2]]), { y: 0.03 * b, cr: 0.09 * Math.sin(u * 7), nr: 0.08 * Math.sin(u * 7), hx: 0.05 * Math.sin(u * 7) }), w: wGil() }; };
const volta = (u: number) => 0.12 + 0.62 * (1 - (1 - cl(u / RODA)) ** 2.2), gilValsa = (u: number): S => { const s = gilFeliz(u), v = 1 - cl(u / RODA); return { p: soma(s.p, { cr: -0.2 * v, ny: 0.35 * v }), w: wGilVolta(volta(u)) }; };
const a10 = (c: Ctx): Saida => { const cam: Cam = { p: [1.0, 1.66, -4.32 + 0.05 * c.tt], l: [0.36, 1.68, 0.75], fov: 42 }, u = c.tt, b = Math.abs(Math.sin(u * 7)), w = wGilVolta(volta(u)).pos, k = sm(0.85, 1.15, u); return { cam, luz: luzSala([1, 1.1, -0.9], 4.4, "turma"), foco: mix(2.2, 4.95, k), faixa: mix(0.9, 1.3, k), boke: 1.7, ...cheio,
  nos: <><Aula c={c} cam={cam.p} q={560} duda={(v) => ({ p: P0(F.neutro, NA_MESA, { gx: 0.9, ny: 0.35, np: 0.04 }), w: senta3(DUD, v, 7) })} teo={(v) => ({ p: P0(F.nervoso, NA_MESA, mira3(TEO_L, CARA, 0.8)), w: senta3(TEO_L, v, 4, -0.03) })} gil={gilValsa} qGil={1800} turma={(i, v) => ({ ...(i % 2 ? F.alegre : F.sorriso), ...NA_MESA, ...mira3(onde(i), G_CARA, 0.9), nr: 0.1 * Math.sin(v * 7 + i) })} />
    <Passaro e={CANARIO} p={[w![0] + 0.03 * Math.sin(u * 7), TOPO_G(0.02 * b)[1], w![2]]} ry={GIL_R + PI * volta(u) + 0.2} t={c.t} /><Ele c={c} cam={cam.p} f={travado} vida={0} k={1} cede={0.07} luz={0.1} q={900} /><Passaro p={poleiro(travado(), 0.07)} ry={2.7} t={c.t} cab={[0, -0.4, 0.1]} />{daFrente(c, [1.6, 2.6, -4.4], [0.6, 1.5, -2], 0.55)}</> }; };

// 3.6a · a Duda chega de lado e cochicha: a cabeça não vira, a boca vai para o canto
const ENC = 0.3, perto = (u: number, k: number): PoseP => ({ hx: 0.13 * k, cr: 0.16 * k, nr: 0.05 * k });
const a11 = (c: Ctx): Saida => { const cam: Cam = { p: [1.6, 1.28, -1.26 + 0.04 * c.tt], l: [2.02, 1.2, 0.75], fov: 39 }, chega = (u: number) => sm(0.06, ENC, u); const duda = (u: number): S => ({ p: soma(seq(u, [[0, [F.neutro, NA_MESA, { gx: 0.1, gy: 0.1 }]], [ENC - 0.04, [F.sagaz, { gx: 0.55, gy: 0, fg: 0, ms: 0.55, mx: 0.05, mc: 0.35, mw: 0.46, b0: 0.35, b1: 0.5, a0: 0, a1: 0, o0: 0.86, o1: 0.86 }], 0.14], [1.5, [{ gx: 0.95 }], 0.1]]), { ...perto(u, chega(u)), ny: 0, mo: u > 0.12 ? 0.26 * voz(u + c.t - c.tt) : 0 }), w: senta3(DUD, 0, 7) });
  return { cam, luz: luzSala([2.2, 1, 0.6], 2.2, "turma"), foco: [2.4, 1.18, 0.5], faixa: 0.8, boke: 2, ...cheio,
    nos: <><Aula c={c} cam={cam.p} duda={duda} qDuda={1800} teo={(u) => ({ p: seq(u, [[0, [F.nervoso, NA_MESA, { ...mira3(TEO_L, [DUD[0], 1.2, DUD[1]], 1) }]], [0.7, [F.esperanca, { ...both([-0.3, -0.05, 0.58], "punho") }], 0.16]]), w: senta3(TEO_L, 0, 4, -0.03) })} /><Ele c={c} cam={cam.p} f={() => { const s = travado(), e = 0.05 * ring(c.tt - ENC, 18, 6); return { p: soma(s.p, { cr: e, nr: e }), w: s.w }; }} vida={0} k={1} cede={0.07} luz={0.1} q={1700} /><Passaro p={poleiro(travado(), 0.07)} ry={2.7} t={c.t} cab={[0, 0.8 * sm(0.5, 0.6, c.tt), 0.3 * sm(0.5, 0.6, c.tt)]} />{daFrente(c, [2.6, 2.2, -2.4], [2.2, 1.1, 0.7], 0.55)}</> }; };

// 3.6b · a nuca de novo: um tranco, a rodinha pega, a luz volta inteira
const T36 = Tf("3.6", "dois", 1) + 0.22, LIGA = T("3.7") - T36 - 0.42;
const a12 = (c: Ctx): Saida => { const k = c.tt - LIGA, v = sm(0, 0.35, k), cam: Cam = { p: [2.96, 1.36, 2.06], l: [2.02, 1.14, 1.0], fov: mix(20, 18, sm(0, 0.9, c.tt)) }, pisca = c.tt > 0.3 && c.tt < 0.4 ? 0.5 : c.tt > 0.62 && c.tt < 0.7 ? 0.65 : 0; return { cam, luz: luzSala([2, 1, 0.9], 1.6, "frente"), foco: [2.03, 1.14, 1.04], faixa: 0.4, boke: 2, ao: 0.08, tremor: tremor(k, [[0, 0.012]]),
  nos: <><Aula c={c} cam={cam.p} teo={null} sem={[5, 6]} gil={gilFeliz} qGil={500} duda={(u) => ({ p: soma(seq(u, [[0, [F.neutro, NA_MESA, { ny: 0.75, cy: 0.4, gx: 0.95 }]], [LIGA + 0.12, [F.sorriso, { ny: 0.75 }], 0.14]]), perto(u, 1)), w: senta3(DUD, 0, 7) })} /><Ele c={c} cam={cam.p} f={() => ({ p: soma(travado().p, { nr: 0.07 * ring(k, 40, 8), np: 0.05 * kick(k, 34, 7) }), w: eleW(0) })} vida={0} k={1} cede={0.07} porta={mix(0.5, 0.72, v) + 0.12 * kick(k, 30, 6)} giro={giroPara(1.38) + 0.25 * kick(c.tt - 0.32, 30, 9) + (k > 0 ? 5.5 * k * k + 3 * k : 0)} luz={Math.max(0.1, pisca, v)} q={1200} /></> }; };

// 3.7a · «Quatro!»: o tranco e o grito; o passarinho sai voando, o lápis também
const GRITA = 0.1;
const quatro = (u: number): S => ({ p: soma(seq(u, [[0, [TRAVA, { ag: 0.1, cp: 0.12 }]], [GRITA - 0.06, [F.grito, { m0: [0.34, 0.86, 0.1], m1: [0.36, 0.88, 0.1], h0: "aberta", h1: "aberta", cp: -0.12, np: -0.16, nr: 0, tu: -0.3, gx: 0, gy: 0.2, mc: 0.75 }], 0.13, "back"], [GRITA + 0.5, [F.alegre, { m0: [0.42, 0.7, 0.2], m1: [0.42, 0.72, 0.2] }], 0.18]]), { y: 0.3 * Math.sin(cl((u - GRITA + 0.04) / 0.44) * PI), sq: 0.08 * ring(u - GRITA, 26, 6) }), w: { ...eleW(0) } });
const a13 = (c: Ctx): Saida => { const u = c.tt - GRITA, cam: Cam = { p: [1.84, 1.2, -1.36 + 0.1 * sm(0, 0.12, u)], l: [1.88, 1.24, 0.75], fov: 42 }, fo = rota(PASSO, [0.35, 2.7, 0.5], u / 0.8, 0.15);
  return { cam, luz: luzSala([1.9, 1, 0.7], 2.6, "turma"), foco: [1.9, 1.2, 0.6], faixa: 1.2, boke: 1.6, ...cheio, tremor: tremor(u, [[0, 0.04]]),
    nos: <><Aula c={c} cam={cam.p} duda={(v) => ({ p: soma(seq(v, [[0, [F.sagaz, NA_MESA, { gx: 0.9, fg: 0 }]], [GRITA + 0.08, [F.susto, { shk: 0, mo: 0.25, sweat: 0, hs: 0.05, m0: [0.1, 0.0, 0.6], h0: "aberta" }], 0.1], [GRITA + 0.42, [F.alegre, { mo: 0.3, ny: 0.4, blush: 0.4 }], 0.16]]), { ...perto(v, 1 - sm(GRITA, GRITA + 0.14, v)), cr: -0.14 * sm(GRITA, GRITA + 0.12, v) * (1 - sm(0.4, 0.7, v)) }), w: senta3(DUD, 0, 7) })} qDuda={1300} teo={(v) => ({ p: seq(v, [[0, [F.nervoso, NA_MESA]], [GRITA + 0.1, [F.gargalha, { ...both([0.5, 0.7, 0.2], "aberta"), np: -0.2, cp: -0.14 }], 0.16]]), w: senta3(TEO_L, 0, 4, -0.03) })} turma={(i, v) => (v < GRITA + 0.06 + 0.02 * i ? espera(i, v, v + c.t) : { ...F.susto, sweat: 0, ...mira3(onde(i), CARA, 1), ...both([0.4, 0.1, 0.4], "aberta"), cp: -0.16, y: 0.1 * Math.sin(cl((v - GRITA - 0.06) / 0.3) * PI) })} />
      <Ele c={c} cam={cam.p} f={quatro} vida={0} k={1 - sm(0.05, 0.25, u)} luz={1} diz={fala("3.7", "Quatro", "Quatro")} q={1700} /><Passaro p={fo} ry={mix(2.7, -1.9, sm(0, 0.15, u))} t={c.t} voa={sm(-0.02, 0.08, u)} f={{ arreg: 1, abre: 0.8 }} /><Estalo p={[1.9, 1.35, 1.05]} t={u} s={1.9} cam={cam.p} c="#fff3b0" tras />{daFrente(c, [2.2, 2.4, -2.8], [1.9, 1.1, 0.7], 0.55)}</> }; };

// 3.7b · a turma segura o riso; um «cai» da cadeira. Ele só acha que acertou
const CAI = 0.16, segura = (i: number, u: number, t: number): PoseP => { const b = Math.sin(t * 16 + i * 2); switch (i % 4) {
  case 0: return { ...F.alegre, mo: 0, puff: 0.9, m0: [-0.32, 0.36, 0.6], h0: "aberta", m1: NA_MESA.m1, sh: 0.5 + 0.2 * b, np: 0.14, blush: 0.6 };
  case 1: return { ...F.sorriso, puff: 1, mw: 0.3, mo: 0, gx: 0.8, gy: 0.5, ...NA_MESA, sh: 0.6 + 0.25 * b, blush: 0.8 };
  case 2: return { ...F.gargalha, mo: 0.35, np: 0.42, m0: [-0.2, -0.1, 0.62], m1: [-0.22, -0.08, 0.62], h0: "aberta", h1: "punho", sh: 0.4 + 0.3 * b };
  default: return { ...F.alegre, mo: 0, puff: 0.6, ...both([-0.28, 0.32, 0.6], "aberta"), sh: 0.6 + 0.2 * b, blush: 0.5 }; } };
/** da cadeira para o chão, de bumbum, ao lado da mesa: as pernas ficam batendo no ar */
const caiu = (v: number): Partial<S["w"]> => { const q = sm(CAI, CAI + 0.28, v), p = onde(1), x = mix(p[0], p[0] + 0.5, q), z = mix(p[1], p[1] - 0.22, q), bate = (k: number) => 0.06 * Math.abs(Math.sin(v * 14 + k)) * q; return { pos: [x, mix(0.14, -0.23, q * q) + 0.12 * Math.sin(PI * q), z], wf0: [[x + 0.12, mix(0.23, 0.13, q) + bate(0), z - 0.28], 1], wf1: [[x - 0.12, mix(0.23, 0.13, q) + bate(1.5), z - 0.28], 1] }; };
const a14 = (c: Ctx): Saida => { const cam: Cam = { p: [0.98, 1.44, -1.9], l: [0.86, 0.86, 0.9], fov: 47 }, u = c.tt, q = sm(CAI, CAI + 0.28, u); return { cam, luz: luzSala([0.9, 0.7, 0.8], 3.6, "turma"), foco: 3, faixa: 2.6, boke: 1.1, ...cheio, tremor: tremor(u - CAI - 0.28, [[0, 0.02]]),
  nos: <><Aula c={c} cam={cam.p} q={700} turma={(i, v) => (i === 1 ? [{ ...F.gargalha, m0: [0.45, 0.5 * (1 - q) - 0.1, 0.45], m1: [0.1, -0.25, 0.6], h0: "aberta", h1: "aberta", cr: 0.5 * Math.sin(PI * q) + 0.12 * Math.sin(v * 15) * q, np: -0.18 * q, sh: 0.4 }] : segura(i, v, v + c.t))} mundo={(i, v) => (i === 1 ? caiu(v) : {})}
      teo={(v) => ({ p: P0(F.dormindo, { fe: 1, mo: 0.2, mc: 0.8, np: 0.06, cp: 0.2, ...both([0.2, -0.24, 0.6], "solta"), nr: 0.24 }), w: senta3(TEO_L, 0, 4, -0.03) })} duda={(v) => ({ p: soma(P0(F.alegre, { mo: 0, mc: 0.9, mw: 0.5, m0: [-0.34, 0.34, 0.58], h0: "punho", m1: NA_MESA.m1, ny: 0.2, blush: 0.8 }), { sh: 0.5 + 0.25 * Math.sin(v * 15) }), w: senta3(DUD, 0, 7) })} />
    <Ele c={c} cam={cam.p} f={(v) => ({ p: seq(v, [[0, [F.alegre, { m0: [0.42, 0.66, 0.2], m1: [0.42, 0.68, 0.2], h0: "aberta", h1: "aberta" }]], [0.34, [F.esperanca, { ...both([-0.2, -0.1, 0.6], "solta"), ny: 0.5, gx: 0.8, np: 0.02, blush: 0.5 }], 0.2]]), w: eleW(0) })} lapis={false} q={1200} luz={1} />{daFrente(c, [1.2, 2.6, -3.2], [1, 0.8, 0.9], 0.55)}</> }; };

// 3.8a · «É sempre ela que troca a pergunta»: ela olha para ele quando ele não está olhando; ele vira, ela já não está
const VIRA = 0.98, a15 = (c: Ctx): Saida => { const cam: Cam = { p: [2.26, 1.26, -1.12], l: [2.2, 1.2, 0.75], fov: 36 }; return { cam, luz: luzSala([2.2, 1, 0.6], 2.2, "turma"), foco: [2.3, 1.18, 0.5], faixa: 0.8, boke: 2.1, ...cheio,
  nos: <><Aula c={c} cam={cam.p} qDuda={1900} turma={(i, u) => segura(i, u, u + c.t)} teo={(u) => ({ p: P0(F.sorriso, NA_MESA, { np: 0.16, gy: -0.2 }), w: senta3(TEO_L, u, 4, -0.03) })}
      duda={(u) => ({ p: seq(u, [[0, [F.sorriso, NA_MESA, { ny: 0.3, gx: 0.7, gy: -0.05, nr: 0.08, blush: 0.35, m0: [-0.24, 0.1, 0.6], h0: "punho" }]], [0.42, [F.fofo, { tears: 0, es: 1.04, ny: 0.42, gx: 0.85, mc: 0.7, blush: 0.55 }], 0.3, "sm"], [VIRA + 0.1, [F.neutro, { ny: -0.35, gx: -0.75, gy: 0.35, nr: -0.04, blush: 0.9, mc: 0.1, mw: 0.34, b0: 0.45, b1: 0.45, sh: 0.6 }], 0.13]]), w: senta3(DUD, u, 7) })} />
    <Ele c={c} cam={cam.p} q={1900} luz={1} ziper={false} f={(u) => ({ p: seq(u, [[0, [F.alegre, { o0: 0.98, o1: 0.98, fe: 0, mo: 0.16, ...NA_MESA, h1: "pinca", ny: 0.24, gx: 0.3, np: -0.06, blush: 0.3 }]], [0.5, [F.sorriso, { ny: 0.1, gx: 0.05, gy: -0.4, np: 0.12 }], 0.22], [VIRA - 0.06, [F.esperanca, { ny: -0.5, gx: -0.8, gy: 0.05, np: 0, nr: -0.08, mc: 0.9, mw: 0.62 }], 0.2]]), w: eleW(u) })} />{daFrente(c, [2.6, 2.2, -2.4], [2.2, 1.1, 0.7], 0.55)}</> }; };

// 3.8b · «ela senta do seu lado»: por trás, a cadeira dela dá um pulinho para mais perto; o ombro encosta, e fica
const PULO = 0.42, a16 = (c: Ctx): Saida => { const d = -0.1 * sm(PULO, PULO + 0.14, c.tt), e = sm(PULO + 0.1, PULO + 0.34, c.tt), cam: Cam = { p: [1.76, 1.26, 2.98 - 0.05 * c.tt], l: [2.04, 1.0, 0.75], fov: 38 }; return { cam, luz: luzSala([2.2, 0.8, 0.8], 2.4, "frente"), foco: [2.2, 0.9, 0.95], faixa: 1, boke: 1.8, ...cheio,
  nos: <><Aula c={c} cam={cam.p} teo={null} sem={[5, 6]} cadD={0.1 + d} gil={(u) => ({ p: P0(F.sorriso, { m1: [0.3, 0.5, 0.3], h1: "aberta", ny: -0.4 }), w: wGil() })} qGil={500} duda={(u) => { const w = senta3([DUD[0] + 0.1 + d, DUD[1]], 0, 7); return { p: soma(seq(u, [[0, [F.neutro, NA_MESA, { ny: -0.2 }]], [PULO - 0.1, [{ sh: 0.5 }], 0.1], [PULO + 0.2, [F.sorriso, { sh: 0.1, ny: 0.12 }], 0.2]]), { ...perto(u, 0.9 * e), y: 0.05 * Math.sin(cl((u - PULO) / 0.15) * PI) }), w }; }} />
    <Ele c={c} cam={cam.p} q={1100} luz={1} giro={c.t * 1.5} f={(u) => { const s = escreve(u), k = 0.08 * ring(u - PULO - 0.3, 16, 5) - 0.05 * e; return { ...s, p: soma(s.p, { cr: k, nr: -0.07 * e }) }; }} /></> }; };

// 3.8c · «por causa da janela»: ela mostra com o queixo, e o olho passa por ele no caminho
const a17 = (c: Ctx): Saida => { const cam: Cam = { p: [1.98 + 0.03 * c.tt, 1.28, -1.02], l: [2.3, 1.21, 0.75], fov: 35 }; return { cam, luz: luzSala([2.4, 1, 0.6], 2, "turma"), foco: [2.5, 1.2, 0.5], faixa: 0.5, boke: 2.4, ...cheio,
  nos: <><Aula c={c} cam={cam.p} qDuda={2000} duda={(u) => { const f = u < 0.62 ? 0.16 * Math.max(0, Math.sin(u * 15)) : 0; return { p: soma(seq(u, [[0, [F.neutro, NA_MESA, { ny: -0.1, gx: -0.2, sh: 0.3, b0: 0.3, b1: 0.45, mc: 0.2, mw: 0.42 }]], [0.3, [F.neutro, { ny: 0.55, gx: 0.8, gy: 0.35, np: -0.12, sh: 0.9, m0: [0.3, -0.36, 0.4], h0: "aberta", b0: 0.55, b1: 0.6, mc: 0.25 }], 0.2], [0.78, [F.fofo, { es: 1.03, tears: 0, ny: 0.5, gx: 0.72, gy: -0.12, np: 0, sh: 0.4, blush: 0.7, m0: NA_MESA.m0, h0: "solta", mc: 0.6 }], 0.24, "sm"], [1.3, [F.vergonha, { ny: -0.2, gx: -0.7, gy: 0.1, mv: 0, mc: 0.55, mw: 0.44 }], 0.12]]), { mo: f }), w: senta3(DUD, u, 7) }; }} teo={(u) => ({ p: P0(F.sagaz, NA_MESA, { ...mira3(TEO_L, [DUD[0], 1.2, DUD[1]], 1) }), w: senta3(TEO_L, u, 4, -0.03) })} />
    <Ele c={c} cam={cam.p} f={escreve} q={1100} luz={1} ziper={false} />{daFrente(c, [2.4, 2.2, -2.2], [2.4, 1.1, 0.7], 0.55)}</> }; };

// 3.9 · a janela, lá do outro lado, cheia de sol, com a cadeira vazia embaixo; os dois aqui
const a18 = (c: Ctx): Saida => { const cam: Cam = { p: [4.45, 1.86, -3.55], l: [-1.25, 0.98, 1.5], fov: 37 }; return { cam, luz: luzSala([-0.9, 0.6, 0.4], 5.4, "turma"), foco: 6, faixa: 7, boke: 0.8, ...cheio,
  nos: <><Aula c={c} cam={cam.p} q={420} sala={{ sol: 1, semMesa: true }} turma={(i, u) => aula(i, u + c.t)} duda={(u) => ({ p: soma(seq(u, [[0, [F.sorriso, NA_MESA, { ny: 0.35, gx: 0.7, blush: 0.4 }]]]), perto(u, 0.9)), w: senta3(DUD, u, 7) })} teo={(u) => ({ p: P0(F.sorriso, NA_MESA, { np: 0.2, gy: -0.5 }), w: senta3(TEO_L, u, 4, -0.03) })} />
    <Ele c={c} cam={cam.p} f={escreve} q={900} luz={1} /><Facho a={[-5.05, 2.5, 0.0]} b={[-3.75, 0.0, 0.32]} r={0.8} op={0.42} livre /><Glow p={[-3.75, 0.62, 0.35]} s={1.7} c="#ffe2a0" o={0.55} /><Ciscos p={[-3.6, 1.3, 0.2]} s={[1.4, 1.2, 1.8]} t={c.t} n={46} k={0.022} op={0.9} />{daFrente(c, [4.4, 3, -4.4], [0.6, 0.8, 0.8], 0.45)}</> }; };

export const C03: Plano14[] = [
  pl("3.1a", T("3.1") - 0.14, a1), pl("3.1b", T("3.1", "O", 1) - 0.14, a2), pl("3.2a", T32, a3), pl("3.2b", T("3.2", "lapis") - 0.06, a4), pl("3.3a", T("3.3") - 0.08, a5), pl("3.3b", T("3.3", "voce") - 0.26, a6),
  pl("3.4a", T("3.4") - 0.14, a7), pl("3.4b", T("3.4", "pergunta") + 0.02, a8), pl("3.5a", T35, a9), pl("3.5b", T("3.5", "diz") - 0.12, a10), pl("3.6a", T("3.6") - 0.16, a11), pl("3.6b", T36, a12),
  pl("3.7a", T("3.7") - GRITA, a13), pl("3.7b", T("3.7", "voce") - 0.04, a14), pl("3.8a", T("3.8") - 0.12, a15), pl("3.8b", T("3.8", "Ela", 1) - 0.06, a16), pl("3.8c", T("3.8", "diz") - 0.2, a17), pl("3.9", T("3.9") - 0.1, a18)];
