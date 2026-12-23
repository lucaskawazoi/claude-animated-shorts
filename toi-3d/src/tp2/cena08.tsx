// TP2 · cena 8 (199,08 a 213,28 s): o balão da Lia sobe até o último galho da mangueira; a mão da avó lembra o caminho; «Aham».
import React from "react";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, PoseP, anda, solve } from "../v4/cena-util";
import { PI, V3, cl, mix, sm } from "../v4/num";
import { LIA } from "../v4/elenco";
import { V as Vv } from "../v4/l1-util";
import { Seg } from "../v4/malha";
import { Passarinho } from "../v4/coisas";
import { Pombo } from "../v4/coisas-l1";
import { Folhinha } from "../v4/efeitos";
import { Cinco, Vo } from "./gente";
import { trilho } from "./util";
import { A, Balao, CidadeLonge, Farfalha, POLO, UltimoGalho, faz, naPraca, palma } from "./coisas-praca3";
void POLO; void solve;
const K5 = 0.38, JAN = { escura: true, cortina: 0.8, vidro: 0.09 };

// 8.1 «Na volta, o balão da Lia escapa…» os três voltando; o barbante escorrega; o pulo que não chega
const p1 = (c: Ctx): Saida => { const { tt } = c, foge = 0.95, x = (u: number) => mix(1.5, 0.15, cl(u / 1.15)), cam = A.cam([-0.1, 1.05 + 0.3 * sm(1.1, 2, tt), 7.6], [0.0, 1.0 + 0.55 * sm(1.0, 1.9, tt), 3], 34), an = (u: number, k: number) => (u < 1.1 ? { f0: anda(u * k, 1).f0, f1: anda(u * k, 1).f1, bob: anda(u * k).bob } : {});
  const li = faz((u) => A.w(x(u) - 0.55, 3.5, -0.85 + 0.6 * sm(foge, foge + 0.2, u)), [[0, [P(F.alegre), { m1: [0.2, 0.35, 0.5], h1: "punho" }]], [foge, [F.susto, { m1: [0.4, 0.7, 0.3], h1: "aberta", np: -0.3 }], 0.08], [foge + 0.25, [F.panico, { m0: [0.55, 0.95, 0.0], m1: [0.55, 0.95, 0.0], h0: "aberta", h1: "aberta", np: -0.4, y: 0.6 }], 0.18], [foge + 0.62, [F.triste, { y: 0, ag: 0.2, np: -0.5 }], 0.14]], (u) => an(u, 12));
  const s = li(Math.min(tt, foge)), m = palma(LIA, s, 1), so = Math.max(0, tt - foge), b: V3 = [m[0] + 0.1 * Math.sin(so * 5), m[1] + 0.95 * so + 0.8 * so * so, m[2]];
  return naPraca(c, cam, <><A.G><UltimoGalho /></A.G><Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={900} /><Balao p={b} s={0.9} fio={0.62} bal={0.12 * Math.sin(c.t * 4)} />
    <Cinco c={c} cam={cam.p} seed={1} q={900} at={faz((u) => ({ ...A.w(x(u) + 0.25, 3.2, -0.8), k: K5 }), [[0, [P(F.sorriso), { ny: 0.1 }]], [foge + 0.15, [F.espanto, { np: -0.5 }], 0.12]], (u) => an(u, 12.6))} /><Vo c={c} cam={cam.p} seed={2} q={900} at={faz((u) => A.w(x(u) + 1.05, 2.9, -0.75), [[0, [P(F.sorriso), { ny: 0.1 }]], [foge + 0.25, [F.espanto, { np: -0.35 }], 0.14]], (u) => an(u, 9.5))} /></>, { foco: 4.4, faixa: 3, alvo: A.v(0, 1, 3), r: 3.6, praca: { janela: JAN } }); };

// 8.2 a subida: a câmera pega o elevador do balão, passa pela janela e chega ao último galho, onde já moram outros
const p2 = (c: Ctx): Saida => { const { tt } = c, B = (u: number) => trilho(u, [[-0.3, [-0.5, 1.7, 3.6]], [0.9, [-0.9, 4.4, 5.0]], [1.8, [-1.0, 7.4, 5.4]], [2.7, [-1.4, 10.6, 3.9]], [3.3, [-1.5, 12.75, 1.9]], [3.65, [-1.42, 12.72, 1.32]], [5, [-1.42, 12.75, 1.32]]]), b = B(tt), cam = { p: A.v(...trilho(tt, [[-0.3, [0.2, 1.6, 8.6]], [0.9, [-1.6, 3.9, 10.4]], [1.8, [-3.9, 6.4, 11.2]], [2.7, [-2.8, 9.8, 9.6]], [3.5, [-1.6, 12.9, 6.2]], [5, [-1.35, 13.25, 5.0]]])), l: A.v(...trilho(tt, [[-0.3, [-0.4, 2.0, 3]], [0.9, [-1.4, 4.4, 3]], [1.8, [-2.2, 7.0, 2.6]], [2.7, [-1.6, 10.6, 2.6]], [3.5, [-1.25, 13.05, 1.2]], [5, [-1.2, 13.2, 1.2]]])), fov: 36, near: 0.03, far: 700 }, pr = sm(3.2, 3.6, tt);
  return naPraca(c, cam, <><A.G><UltimoGalho>{pr > 0.5 ? <Seg a={[-1.42, 12.86, 1.12]} b={[-1.3, 12.6, 1.2]} r={0.012} c="#fff6e0" noOl /> : null}</UltimoGalho><Balao p={b} s={0.9} fio={0.62} bal={0.14 * Math.sin(c.t * 4) + 0.25 * pr} /><Farfalha p={[-1.4, 12.8, 1.5]} u={tt - 3.3} s={0.6} /><Pombo p={[-0.62, 13.42, 1.15]} ry={0.4 - 1.2 * sm(3.4, 3.6, tt)} s={0.8} t={c.t} voa={tt > 3.32 && tt < 3.6 ? 1 : 0} seed={3} /><CidadeLonge /><Passarinho p={[-3.6 + 1.6 * tt, 8.3 + 0.3 * Math.sin(tt * 3), 6]} ry={1.4} s={1.5} t={c.t} voa={1} /></A.G></>, { foco: b[1] > 0 ? A.v(...b) : 5, faixa: 9, boke: 0.9, alvo: A.v(-1, b[1], 2), r: 6, praca: { janela: JAN } }); };

// 8.3 «A sua avó olha para a árvore.» a mão sobe sozinha
const p3 = (c: Ctx): Saida => { const { tt } = c, cam = A.cam([-1.15 + 0.05 * tt, 1.35, 3.7 - 0.1 * tt], [-0.62, 1.42, 0.2], 34), h = sm(0.75, 1.85, tt);
  return naPraca(c, cam, <Vo c={c} cam={cam.p} seed={2} q={1100} bal={0.2 * Math.sin(c.t * 2)} at={faz(A.w(-1.12, 0.55, PI / 2 - 0.55, 0.38), [[0, [P(F.sorriso), { np: -0.2, ny: -0.15 }]], [0.3, [F.esperanca, { np: -0.55, cp: -0.12, mo: 0.12 }], 0.35, "io"], [1.7, [F.esperanca, { np: -0.45, mc: 0.9 }], 0.3]], () => ({ m0: [mix(0.16, 0.0, h), mix(-0.95, 0.34, h), mix(0.08, 0.86, h)] as V3, h0: "aberta" as const }))} />, { foco: A.v(-1.0, 1.5, 0.7), faixa: 1.4, boke: 2, alvo: A.v(-0.6, 1.3, 0.4), r: 2.4, praca: { janela: JAN } }); };
// 8.4 «Na sua idade, eu subia até o último galho.» ela sobe no ar, mão por mão; a janela lá atrás
const p4 = (c: Ctx): Saida => { const { tt } = c, cam = A.cam([0.35, 1.0, 6.5 - 0.1 * tt], [-0.35, 1.02, 3], 34), s = tt * 7, so = sm(0.55, 0.8, tt) * (1 - sm(2.05, 2.25, tt)), sobe = (k: number): V3 => [mix(0.12, 0.62, so), mix(-0.4, 0.42 + 0.42 * Math.sin(s + k), so), 0.4];
  return naPraca(c, cam, <><Vo c={c} cam={cam.p} seed={2} q={1000} diz={[207.92, 210.58]} at={faz(A.w(-0.15, 3.0, 0.12), [[0, [P(F.prosa), { np: 0.05, h0: "punho", h1: "punho" }]], [0.55, [F.alegre, { np: -0.12 }], 0.15], [1.4, [F.esperanca, { np: -0.4 }], 0.2], [2.1, [F.alegre, { np: -0.1, y: 0.05 }], 0.16]], (u) => ({ m0: u > 2.1 ? M.altoV : sobe(0), m1: u > 2.1 ? M.altoV : sobe(PI), h0: u > 2.1 ? "aberta" : "punho", h1: u > 2.1 ? "aberta" : "punho", cr: 0.08 * Math.sin(s) * so }))} />
    <Cinco c={c} cam={cam.p} seed={1} q={768} at={faz({ ...A.w(0.78, 3.5, -0.75), k: K5 }, [[0, [P(F.sorriso), { np: -0.25 }]], [0.9, [F.espanto, { np: -0.4 }], 0.15], [2.1, [F.esperanca, { np: -0.45 }], 0.2]])} /><Vv c={c} d={LIA} cam={cam.p} seed={6} q={768} at={faz(A.w(-1.15, 3.6, -0.35), [[0, [P(F.murcha), { np: -0.35, ny: 0.4, gy: 0.6 }]], [1.5, [F.triste, { np: 0.1, ny: 0 }], 0.3]])} /></>, { foco: A.v(-0.1, 1.1, 3.2), faixa: 2, alvo: A.v(0, 1, 3), r: 2.8, praca: { janela: JAN } }); };
// 8.5 «Aham» sem olhar: o barbante que sobrou; atrás, a mão da avó desce devagar
const p5 = (c: Ctx): Saida => { const { tt } = c, cam = A.cam([-0.72, 0.86, 5.75 - 0.08 * tt], [-0.58, 0.74, 3.6], 32), li = faz(A.w(-0.85, 3.7, 0.18), [[0, [P(F.murcha), { np: 0.22, m1: [-0.1, 0.06, 0.74], h1: "punho", gy: -0.5, tears: 0.2 }]], [0.95, [F.tedio, { np: 0.2, ny: -0.15, gx: -0.4, gy: -0.3 }], 0.2], [1.9, [F.murcha, { np: 0.24 }], 0.2]]), m = palma(LIA, li(tt), 1);
  return naPraca(c, cam, <><Vv c={c} d={LIA} cam={cam.p} at={li} diz={[210.7, 211.6]} seed={6} q={1200} /><Seg a={m} b={[m[0] - 0.02 * Math.sin(c.t * 3), m[1] - 0.26, m[2] - 0.02]} r={0.007} c="#fff6e0" noOl />
    <Vo c={c} cam={cam.p} seed={2} q={768} at={faz(A.w(0.15, 2.3, -0.2), [[0, [P(F.alegre), { np: -0.1, m1: M.altoV, h1: "aberta" }]], [1.15, [F.sorriso, { m1: [0.35, 0.1, 0.4], ny: -0.4 }], 0.5, "io"], [1.75, [F.murcha, { m1: M.baixo, np: 0.05, la: -0.2, mc: 0.05 }], 0.6, "io"]] as [number, PoseP[], number?, any?][])} /></>, { foco: A.v(-0.85, 0.85, 4.0), faixa: 1, boke: 1.9, alvo: A.v(-0.5, 0.9, 3.2), r: 2.2, praca: { janela: JAN } }); };
export const C08: Plano[] = [{ id: "t8.1", t0: 199.0, f: p1 }, { id: "t8.2", t0: 201.0, f: p2 }, { id: "t8.3", t0: 205.55, f: p3 }, { id: "t8.4", t0: 207.8, f: p4 }, { id: "t8.5", t0: 210.65, f: p5 }];
void Folhinha;
