// CENA 16 · de manhã, a vida voltou ao tamanho certo: um chinelo que não combina e uma lâmpada nova.
// O segredo: enquanto a mãe troca a lâmpada, alguém no canto do cabide está medindo a altura (a 17.3 conta o resto).
import { SemChinelo } from "./medos-arte3";
import React from "react";
import { seq, soma } from "../v4/atuar";
import { M } from "../v4/cena-util";
import { F } from "./caras8";
import { PI, V3, cl, kf, mix, mix3, sm, win } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { MAE } from "../elenco/adultos";
import { Mae } from "../elenco/objetos-adultos";
import type { SaidaC } from "../cidade/cena";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { Bolinhas, ChineloVerde, EscadaAbre, LampadaNova, Mariposa, VERDE } from "./coisas-c10";
import { EscuroF } from "./coisas-c03";
import { BEIRA, Banho8, Corredor8, Lampada, Quarto8 } from "./lugar-casa";
import { Aranha } from "./medos";
import { T } from "./tempo";
import { L, LIAM, LiaCh, S, deDia, mao, pc } from "./util8";

const r = (c: Ctx, t: number) => t - (c.t - c.tt), ROSA = "#ff8fc0";
/** ela na beira da cama; `pe` = onde está o pé esquerdo (o da meia) */
const naBeira = (p: any, pe: V3, p1 = 0): S => ({ p: { ...p, ag: 0.86, f0: [0.05, -0.3, 0.62], f1: [0.05, -0.3, 0.62], p1 }, w: { pos: [BEIRA[0], BEIRA[1] - 0.03, 0.72], ry: -PI / 2, wf0: [[0.94, 0.2, 0.645], 1], wf1: [pe, 1] } });
const NOAR: V3 = [0.93, 0.25, 0.8];
const Dela: React.FC<{ c: Ctx; cam: Cam; f: (u: number) => S; q: number; verde: boolean }> = ({ c, cam, f, q, verde }) => <><LiaCh c={c} cam={cam} q={q} f={f} pes={[ROSA, verde ? VERDE : null]} />{verde ? <Bolinhas d={LIAM} s={f(c.tt)} i={1} /> : null}</>;

// 16.1 · a aranha empurra um chinelo dela até o pé que ficou sem
const g1 = (c: Ctx): SaidaC => { const u = c.tt, a = r(c, T("16.1", "empresta")) - 0.35, k = sm(a, a + 0.5, u), x = mix(-0.35, 0.02, sm(0, 0.8, u)), cam: Cam = { p: [0.42, 0.72, 2.75 - 0.04 * u], l: [0.6, 0.6, 0.72], fov: 38 }; return deDia(cam, <><Quarto8 t={c.t} hora="manha" /><SemChinelo.Provider value={0}><Aranha p={[x, 0, 0.72]} ry={PI / 2 - 0.25} s={0.52} t={c.t} ol={[0.1, mix(0.5, -0.4, sm(a - 0.2, a, u))]} ab={1} br={0.7} bo={0.25} /></SemChinelo.Provider><ChineloVerde p={[mix(x + 0.43, 0.76, k), 0.002, 0.8]} ry={-PI / 2} s={1.6} />
  <Dela c={c} cam={cam} q={1700} verde={false} f={(v) => naBeira(seq(v, [[0, [F.neutro, { ny: 0.4, gx: -0.2, gy: -0.3, o0: 0.9, o1: 0.9, mc: 0.3, m0: [0.16, -0.62, 0.36], m1: [0.16, -0.62, 0.36], h0: "aberta", h1: "aberta" }]], [a, [F.espanto, { np: 0.2, gy: -0.7, mo: 0.12, ny: 0.35 }], 0.14], [a + 0.55, [F.esperanca, { np: 0.18, gy: -0.7, ny: 0.35 }], 0.2]]), [NOAR[0], NOAR[1] + 0.02 * Math.sin(v * 5), NOAR[2]])} /></>, { alvo: [0.6, 0.4, 0.8], r: 1.5, foco: [0.7, 0.5, 0.75], faixa: 1.2 }); };
// …rente ao chão: um rosa, um verde de bolinha
const g1b = (c: Ctx): SaidaC => { const u = c.tt, dedo = 0.5 * Math.max(0, Math.sin((u - 0.3) * 10)) * win(u, 0.3, 1.0, 0.05), cam: Cam = { p: [0.22, 0.4, 1.42], l: [0.92, 0.29, 0.74], fov: 29 }; return deDia(cam, <><Quarto8 t={c.t} hora="manha" /><Dela c={c} cam={cam} q={600} verde f={(v) => naBeira(P0(F.sorriso), [NOAR[0] - 0.02, NOAR[1] + 0.03 * sm(0.1, 0.3, v), NOAR[2]], -dedo)} /></>, { alvo: [0.85, 0.2, 0.76], r: 0.9, foco: [0.92, 0.29, 0.76], faixa: 0.5, boke: 2 }); };
// «Não combina.»: as duas olham para o pé, tombam a cabeça para o mesmo lado, e se olham
const g1c = (c: Ctx): SaidaC => { const u = c.tt, a = 0.3, b = r(c, T("16.1", "combina")) + 0.22, cam: Cam = { p: [0.36, 0.8, 2.62], l: [0.6, 0.66, 0.72], fov: 40 }, tom = 0.24 * sm(a, a + 0.25, u); return deDia(cam, <><Quarto8 t={c.t} hora="manha" /><group position={[0.02, 0, 0.72]} rotation={[tom * 0.7, 0, 0]}><SemChinelo.Provider value={0}><Aranha p={[0, 0, 0]} ry={PI / 2 - 0.25} s={0.52} t={c.t * 0.6} ol={[mix(0.1, 0.3, sm(b, b + 0.15, u)), mix(-0.8, 0.5, sm(b, b + 0.12, u))]} ab={0.95} br={0.75} bo={mix(0.05, 0.35, sm(b, b + 0.15, u))} /></SemChinelo.Provider></group>
  <Dela c={c} cam={cam} q={1800} verde f={(v) => naBeira(seq(v, [[0, [F.neutro, { np: 0.26, gy: -0.8, gx: -0.1, ny: 0.3, mc: 0.1, m0: [0.16, -0.62, 0.36], m1: [0.16, -0.62, 0.36], h0: "aberta", h1: "aberta" }]], [a, [F.desconfia, { np: 0.24, gy: -0.8, nr: 0.24, ny: 0.3 }], 0.2], [b, [F.alegre, { np: 0.04, ny: 0.25, nr: 0.1, mo: 0.35 }], 0.16]]), [mix(NOAR[0], 0.86, sm(0, 0.25, v)), 0.3 + 0.012 * Math.sin(v * 6), 0.8], -0.35)} /></>, { alvo: [0.6, 0.4, 0.8], r: 1.5, foco: [0.7, 0.55, 0.75], faixa: 1.2 }); };

// 16.2 · a mãe na escada, enfim. No canto do cabide, alguém olha para cima com muito interesse
const POSM: V3 = [0.24, 0.36, 4.76], BOCAL: V3 = [0, 2.03, 5.0];
const g2 = (c: Ctx): SaidaC => { const u = c.tt, a = r(c, T("16.2", "enfim")), cam: Cam = { p: [-0.42, 0.86, 7.3], l: [0.1, 1.3, 5.0], fov: 47 }, sobe = sm(0.1, 0.7, u), G: V3 = [BOCAL[0], mix(1.45, BOCAL[1], sobe), BOCAL[2] - 0.04 * (1 - sobe)], gira = 0.5 * Math.sin(Math.max(0, u - 0.7) * 13) * cl((u - 0.7) * 5), at = L(c, (v) => { const so = sm(0.1, 0.7, v), g: V3 = [BOCAL[0], mix(1.45, BOCAL[1], so), BOCAL[2] - 0.04 * (1 - so)]; return { p: seq(v, [[0, [F.sorriso, { np: -0.1, gy: 0.5, m1: M.baixo, h1: "aberta" }]], [0.5, [F.determinado, { np: -0.42, gy: 0.9, sh: 0.3 }], 0.2], [a + 0.5, [F.alegre, { np: -0.38, mo: 0.35 }], 0.2]]), w: { pos: POSM, ry: -0.12, w0: [[g[0] - 0.07, g[1] - 0.11, g[2] - 0.05], 1] } }; });
  return deDia(cam, <><Corredor8 t={c.t} tom="#ffffff" vazio porta={2.95} sem="fundo,lampada" /><Quarto8 t={c.t} hora="manha" /><EscadaAbre p={[POSM[0], 0, POSM[2]]} h={0.36} /><Lampada t={0} sem mariposa={false} p={[0, 2.02, 5]} /><LampadaNova p={[G[0], G[1] - 0.02, G[2]]} r={[0, gira, 0]} acesa={u > a + 0.45} />{u > a + 0.45 ? <pointLight position={[0, 1.9, 5.3]} color="#fff0b0" intensity={4} distance={3} /> : null}<Mae at={at} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1500} seed={2} />
    <EscuroF p={[0.52, 0, 6.3]} ry={-PI / 2 - 0.55} s={0.56} t={c.t} enc={0.35} manga={6} ol={[-0.75, 0.75]} ab={1} br={0.5} fe={0.35 * sm(a + 0.5, a + 0.8, u)} m0={[-0.5, 0.95, 0.35]} m1={[0.5, 0.95, 0.35]} h0="punho" h1="punho" /></>, { alvo: [0, 1, 5.3], r: 2.2, foco: [0, 1.5, 4.9], faixa: 1.8, boke: 1.3 }); };
// …e quem morava na lâmpada muda de casa: pantufa, malinha, moldura do quadro
const g2b = (c: Ctx): SaidaC => { const u = c.tt, k = sm(0.3, 1.45, u), p: V3 = [mix(0.14, -0.86, k), mix(2.0, 1.87, k) + 0.1 * Math.sin(PI * k) + 0.02 * Math.sin(u * 9) * (1 - k), mix(4.98, 5.6, k)], cam: Cam = { p: [0.42, 1.8, 4.28], l: [-0.34, 1.95, 5.2], fov: 34 }; return deDia(cam, <><Corredor8 t={c.t} tom="#ffffff" vazio sem="lampada,frente" /><Banho8 t={c.t} luz={0} cam={cam.p} /><Lampada t={c.t} acesa={1} mariposa={false} p={[0, 2.02, 5]} /><Mariposa p={p} ry={PI - 0.2 + 0.4 * win(u, 0.05, 0.6, 0.15)} t={k < 1 ? c.t : 0} s={1.9} /></>, { alvo: [-0.3, 1.8, 5.2], r: 1.2, foco: [p[0], p[1], p[2]], faixa: 0.6, boke: 1.8 }); };

export const C16: Plano8[] = [
  pc("16.1", T("16.1") - 0.2, g1), pc("16.1b", T("16.1", "chinelo") - 0.12, g1b), pc("16.1c", T("16.1", "Não") - 0.14, g1c), pc("16.2", T("16.2") - 0.2, g2), pc("16.2b", T("16.2", "lâmpada") - 0.1, g2b)];
void MAE; void soma; void kf; void mao;
