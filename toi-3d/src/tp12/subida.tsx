// As falas que faltam (a subida do herói, `linha/tp12/escada`): dois planos de prova. Entram no filme só depois do «sim» do Lucas ao modelo. ESBOÇO
import React from "react";
import { Cam, Ctx, Plano, Saida, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { PI, V3, cl, kf, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { TAP } from "../pecas/quarto/medidas";
import { P } from "../pecas/formas";
import { Quase } from "../pecas/cachorro/quase";
import { cabeca } from "../pecas/cachorro/velho/cabeca";
import { RACAS } from "../pecas/cachorro/racas";
import { Carrinho, Dentadura, empurra } from "./coisas12";
import { Rua } from "./cena11";
import { AVESSO, noBranco, noQuarto } from "./util";

/** a mesma forma da cabeça dele (`pecas/cachorro/quase.tsx`): só para achar onde fica a boca */
const CAB = cabeca({ id: "q2-cab-quase", s: [1.02, 0.94, 0.94], b: [[0, -0.24, 0.5, 0.46], [0.27, -0.33, 0.27, 0.28], [-0.27, -0.33, 0.27, 0.28], [0, -0.62, 0.16, 0.3], [0.95, -0.42, 0.13, 0.45], [-0.95, -0.42, 0.13, 0.45], [0.38, 0.52, 0.1, 0.26], [-0.38, 0.52, 0.1, 0.26], [0, 0.26, -0.1, 0.2]] });
const S = 0.72;
/** careta 1: o Quase sorri com os dentes de outra pessoa. Sério, corte, careta parada, corte */
export const dentadura = (c: Ctx): Saida => { const { tt, t } = c, B = CAB.sup(0, -0.42, 0.03), cam: Cam = { p: [TAP[0] + 0.12, 0.66, TAP[2] + 2.05 - 0.05 * tt], l: [TAP[0], 0.74, TAP[2] + 0.2], fov: 34 }, abre = 0.022 + 0.02 * Math.max(0, Math.sin(tt * 9)) * sm(0.8, 1, tt);
  return noQuarto(c, cam, <group position={[TAP[0], 0.02, TAP[2]]} scale={S}><Quase s={1} t={t} f={{ sorri: 1, abre: 0.75, sb: 0.9, si: -0.3 }} ore={[0.25, 0.25]} topete={0.6} rabo={0.8} /><group position={[0, 1.24 + 0.012 * Math.sin(t * 1.7), 0.13]}><Dentadura p={B.p} q={B.q} s={1.12} abre={abre} /></group></group>, { foco: [TAP[0], 0.8, TAP[2] + 0.45], faixa: 0.7, boke: 1.6 }); };
/** o buraco na rua: ele não freia, e a rua nasce no ar, debaixo da roda */
export const buraco = (c: Ctx): Saida => { const { tt, t } = c, z = -7 * tt, y = kf(tt, [[0, 0], [0.55, 0], [1.05, 1.05, "out"], [1.7, 0.1, "in"], [4, 0]]), e = empurra(t, z), ar = y > 0.12, cam: Cam = { p: [6.4, 0.9, z - 3.2], l: [-0.6, 1.25, z - 0.4], fov: 48 }, novo = z - (tt > 1 ? 1.4 : -20);
  return noBranco(cam, <><Rua z={-4.2} fim={14} />{tt > 1 ? <Rua z={novo} fim={-10.4} /> : null}<Carrinho p={[0, y + (ar ? 0 : 0.03 * Math.abs(Math.sin(t * 13))), z]} lev={1} anda={-z} />
    <Vivo d={AVESSO} at={() => ({ p: [...e.p, ar ? F.grito : F.determinado, ...(ar ? [P0(F.grito, { p0: 0.5, p1: -0.6 })] : [])] as any, w: { ...e.w, pos: [0, y, z + 1.32] as V3, w0: [[-0.27, 0.6 + y, z + 0.98], 1], w1: [[0.27, 0.6 + y, z + 0.98], 1] } })} t={tt} t0={0} cam={cam.p} q={1024} seed={1} />
    {[["canudo", -9, 2.6, -9], ["farofa", -7.5, 1.4, -15], ["dalmata", -11, 4.2, -3], ["caramelo", -10, 3.4, -20]].map(([r, x, yy, dz], i) => <group key={i} position={[x as number, 0, dz as number]}><Quase raca={RACAS[r as keyof typeof RACAS]} p={[0, (yy as number) + 0.25 * Math.max(0, Math.sin(cl((tt - 0.7 - i * 0.06) / 0.5) * PI)), 0]} s={1.5} ry={PI / 2} t={t} pose="quatro" cab={[0.1, 0, 0]} ore={[0.6, 0.6]} f={{ sb: 0.9, abre: 0.4, sorri: 0 }} /><P geo={GEO.cyl} p={[0, (yy as number) - 0.12, 0]} s={[3.4, 0.2, 3.4]} m="concreto" c="#d9d2c6" /></group>)}</>, { alvo: [-2, 1, z], r: 18, foco: [0, 1, z], faixa: 26, boke: 0.5, chao: { y: -1.6, linha: 2.4, longe: 200 } }); };
export const SUBIDA: Plano[] = [{ id: "n1", t0: 24, f: dentadura }, { id: "n2", t0: 28, f: buraco }];
