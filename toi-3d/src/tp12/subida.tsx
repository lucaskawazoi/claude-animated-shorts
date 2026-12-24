// As falas novas (a subida do herói, `linha/tp12/escada`). Os tempos são os do relógio NOVO (`linha/tp12/voz/tempos2.json`). Cena 3 aqui; cena 6 em `subida6.tsx`; o resto em `subidab.tsx`
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { F, M } from "../v4/cena-util";
import { seq } from "../v4/atuar";
import { TURMA } from "../elenco/gente";
import { PomboDorme } from "../pecas/bichos/aves";
import { PI, V3, cl, ease, kf, mix, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { TAP } from "../pecas/quarto/medidas";
import { Cano, P } from "../pecas/formas";
import { Quase } from "../pecas/cachorro/quase";
import { cabeca } from "../pecas/cachorro/velho/cabeca";
import { RACAS } from "../pecas/cachorro/racas";
import { Carrinho, Dentadura, empurra } from "./coisas12";
import { Rua } from "./cena11";
import { AVESSO, Plano12, cena, noBranco, noQuarto } from "./util";
import { SUBIDA6 } from "./subida6";
import { SUBIDAB } from "./subidab";

/** a mesma forma da cabeça dele (`pecas/cachorro/quase.tsx`): só para achar onde fica a boca */
const CAB = cabeca({ id: "q2-cab-quase", s: [1.02, 0.94, 0.94], b: [[0, -0.24, 0.5, 0.46], [0.27, -0.33, 0.27, 0.28], [-0.27, -0.33, 0.27, 0.28], [0, -0.62, 0.16, 0.3], [0.95, -0.42, 0.13, 0.45], [-0.95, -0.42, 0.13, 0.45], [0.38, 0.52, 0.1, 0.26], [-0.38, 0.52, 0.1, 0.26], [0, 0.26, -0.1, 0.2]] });
const S = 0.72;
/** careta 1: o Quase sorri com os dentes de outra pessoa. Sério, corte, careta parada, corte */
export const dentadura = (c: Ctx): Saida => { const { tt, t } = c, B = CAB.sup(0, -0.42, 0.03), cam: Cam = { p: [TAP[0] + 0.12, 0.66, TAP[2] + 2.05 - 0.05 * tt], l: [TAP[0], 0.74, TAP[2] + 0.2], fov: 34 }, abre = 0.022 + 0.02 * Math.max(0, Math.sin(tt * 9)) * sm(0.8, 1, tt);
  return noQuarto(c, cam, <group position={[TAP[0], 0.02, TAP[2]]} scale={S}><Quase s={1} t={t} f={{ sorri: 1, abre: 0.75, sb: 0.9, si: -0.3 }} ore={[0.25, 0.25]} topete={0.6} rabo={0.8} /><group position={[0, 1.24 + 0.012 * Math.sin(t * 1.7), 0.13]}><Dentadura p={B.p} q={B.q} s={1.12} abre={abre} /></group></group>, { foco: [TAP[0], 0.8, TAP[2] + 0.45], faixa: 0.7, boke: 1.6 }); };
/** o buraco na rua: ele não freia, e a rua nasce no ar, debaixo da roda */
export const buraco = (c: Ctx): Saida => { const { tt, t } = c, z = -7 * tt, y = kf(tt, [[0, 0], [0.55, 0], [1.05, 1.05, "out"], [1.7, 0.1, "in"], [4, 0]]), e = empurra(t, z), ar = y > 0.12, cam: Cam = { p: [6.4, 0.9, z - 3.2], l: [-0.6, 1.25, z - 0.4], fov: 48 }, novo = z - (tt > 1 ? 1.4 : -20);
  return noBranco(cam, <><Rua z={-4.2} fim={14} />{tt > 1 ? <Rua z={novo} fim={-10.4} /> : null}<Carrinho p={[0, y + (ar ? 0 : 0.03 * Math.abs(Math.sin(t * 13))), z]} lev={1} anda={-z} />
    <Vivo d={AVESSO} at={() => ({ p: P0(...e.p, ar ? F.grito : F.determinado, ar ? { p0: 0.5, p1: -0.6 } : {}), w: { ...e.w, pos: [0, y, z + 1.32] as V3, w0: [[-0.27, 0.6 + y, z + 0.98], 1], w1: [[0.27, 0.6 + y, z + 0.98], 1] } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} />
    {[["canudo", -9, 2.6, -9], ["farofa", -7.5, 1.4, -15], ["dalmata", -11, 4.2, -3], ["caramelo", -10, 3.4, -20]].map(([r, x, yy, dz], i) => <group key={i} position={[x as number, 0, dz as number]}><Quase raca={RACAS[r as keyof typeof RACAS]} p={[0, (yy as number) + 0.25 * Math.max(0, Math.sin(cl((tt - 0.7 - i * 0.06) / 0.5) * PI)), 0]} s={1.5} ry={PI / 2} t={t} pose="quatro" cab={[0.1, 0, 0]} ore={[0.6, 0.6]} f={{ sb: 0.9, abre: 0.4, sorri: 0 }} /><P geo={GEO.cyl} p={[0, (yy as number) - 0.12, 0]} s={[3.4, 0.2, 3.4]} m="concreto" c="#d9d2c6" /></group>)}</>, { alvo: [-2, 1, z], r: 18, foco: [0, 1, z], faixa: 26, boke: 0.5, chao: { y: -1.6, linha: 2.4, longe: 200 } }); };

// ------------------------------------------------ 3 · o campeão do esconde-esconde
/** o poste fino do pátio: o mesmo na segunda, na terça e na quarta */
export const POSTE: V3 = [150, 0, -29.9];
export const Poste: React.FC = () => <group position={POSTE}><Cano pts={[[0, 0, 0], [0.004, 1.6, 0], [0, 3.4, 0]]} d={0.09} m="metalPintado" c="#3f8f6a" /><P geo={GEO.cyl} p={[0, 0.05, 0]} s={[0.2, 0.1, 0.2]} m="concreto" c="#c9c0b2" /><P geo={GEO.sphM} p={[0, 3.44, 0]} s={0.13} m="metalPintado" c="#e8b13a" /></group>;
/** a câmera do esconderijo; volta igual nas cenas 6 e 7 */
export const camPoste = (tt = 0): Cam => ({ p: [150.75, 1.0, -26.85 - 0.05 * tt], l: [150.02, 0.86, -30], fov: 34 });
/** ele atrás do poste: inteiro à vista, certo de que sumiu */
export const Escondido: React.FC<{ c: Ctx; cam: Cam; L?: any[]; q?: number }> = ({ c, cam, L = [[0, [F.determinado]]], q = 896 }) => <Vivo d={AVESSO} at={(u) => ({ p: seq(u, L.map(([a, p, ...r]) => [a, [both([0.06, 0.3, 0.6], "aberta"), { f0: [0.03, 0, 0], f1: [0.03, 0, 0] }, ...p], ...r]) as any), w: { pos: [150.02, 0.05, -30.32], ry: 0.06 } })} t={c.tt} t0={0} cam={cam.p} q={q} seed={1} />;
const p03x1 = (c: Ctx): SaidaC => { const { tt } = c, cam = camPoste(tt); return { arte: 2, cam, exp: 1.12, foco: [150, 0.9, -30.1], faixa: 1.6, nos: <><Poste /><Escondido c={c} cam={cam} L={[[0, [F.determinado, { gx: 0 }]], [0.7, [F.determinado, { gx: -0.8 }], 0.12], [1.35, [F.determinado, { gx: 0.8 }], 0.12], [2.05, [F.sagaz ?? F.sorriso, { gx: 0, o0: 0.55, o1: 0.55 }], 0.2]]} />
  {/* quem conta, longe, já desistiu de contar */}<Vivo d={TURMA[3]} at={(u) => ({ p: P0(F.neutro, both(M.lado, "aberta")), w: { pos: [153.6 + 0.9 * u, 0.05, -35.5], ry: PI / 2 } })} t={tt} t0={0} cam={cam.p} q={256} seed={7} /></> }; };
/** dois anos: a mesma câmera, e o dia vira noite com ele no mesmo lugar; um pombo se muda para o topete */
const p03x2 = (c: Ctx): SaidaC => { const { tt } = c, cam = camPoste(2.7 + tt), pousa = ease("out", cl((tt - 0.25) / 0.3)); return { arte: 2, cam, exp: 1.18, foco: [150, 0.9, -30.1], faixa: 1.6, nos: <><Poste /><Escondido c={c} cam={cam} L={[[0, [F.determinado, { o0: 0.55, o1: 0.55 }]], [0.5, [F.determinado, { gy: 0.8, b0: 0.5, b1: 0.5 }], 0.12], [1.2, [F.determinado, { gy: 0 }], 0.15]]} /><PomboDorme p={[150.05 + 0.5 * (1 - pousa), 1.27 + 0.9 * (1 - pousa), -30.32]} s={0.62} t={tt} /></> }; };
/** de trás dele: a turma inteira, longe, indo embora com a bola */
const p03x3 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [149.2, 1.5, -32.5 - 0.12 * tt], l: [151.0, 0.75, -20], fov: 44 }; return { arte: 2, cam, exp: 1.15, foco: [150, 0.9, -30.2], faixa: 9, nos: <><Poste /><Vivo d={AVESSO} at={(u) => ({ p: seq(u, [[0, [F.determinado, both([0.06, 0.3, 0.6], "aberta")]], [0.75, [F.murcha, both([0.06, 0.1, 0.5], "aberta"), { ny: 0.25, np: 0.12 }], 0.35]]), w: { pos: [150.02, 0.05, -30.32], ry: 0.06 } })} t={tt} t0={0} cam={cam.p} q={768} seed={1} /><PomboDorme p={[150.05, 1.27, -30.32]} s={0.62} t={tt} />
  {[0, 1, 3, 4, 5, 6].map((k, i) => <Vivo key={k} d={TURMA[k]} at={(u) => { const f = u * 8 + i * 1.7; return { p: P0(F.alegre, { f0: [0.06, 0.18 * Math.max(0, Math.sin(f)), 0.28 * Math.cos(f)], f1: [0.06, 0.18 * Math.max(0, -Math.sin(f)), -0.28 * Math.cos(f)] }), w: { pos: [149.6 + (i % 3) * 0.85 + 0.2 * Math.sin(i * 5), i > 3 ? 0.14 : 0.11, -21.5 + Math.floor(i / 3) * 1.1 + 0.9 * u], ry: 0.1 * Math.sin(i * 3) } }; }} t={tt} t0={0} cam={cam.p} q={256} seed={i + 11} />)}</> }; };
const PATIO = { cidade: true, semGente: ["escola"] };
export const CENA03X = cena([["03x1", 93.7, p03x1, { ...PATIO, hora: 12.2 }], ["03x2", 96.45, p03x2, { ...PATIO, hora: (tt) => mix(12.2, 19.2, ease("io", cl(tt / 1.7))) }], ["03x3", 98.42, p03x3, { ...PATIO, hora: 17.6 }]]);
/** tudo o que nasceu no relógio novo */
export const SUBIDA12: Plano12[] = [...CENA03X, ...SUBIDA6, ...SUBIDAB];
