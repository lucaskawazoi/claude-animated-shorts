// TP2 · b4.34x · a câmera sai de costas pela janela da cantina e a cidade inteira aparece: só duas luzes acesas, na escola. Faltam as outras.
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { Cidade } from "../cidade/fundo";
import { Sol } from "../v4/luz";
import { V3, ease, mix, mix3, sm } from "../v4/num";
import { Halo, ROSA } from "./fios";
const JAN: V3 = [160.65, 2.2, -36.5], FIM: V3 = [252, 60, 34];
export const recuo = (c: Ctx): Saida => { const { t, tt, d } = c, u = Math.min(1, tt / d), e = 0.012 * u + 0.988 * ease("io", u) ** 1.7, q = mix3([JAN[0], 2.3, JAN[2] + 1.7], FIM, e), p: V3 = [q[0], q[1] + 9 * Math.sin(Math.PI * Math.min(1, e * 1.4)) * (1 - e), q[2] + 16 * Math.sin(Math.PI * e)], l = mix3([JAN[0], 2.2, JAN[2]], [50, 2, -22], sm(0.05, 0.95, e)), cam: Cam = { p, l, fov: mix(46, 40, u) }, D = Math.hypot(p[0] - JAN[0], p[1] - JAN[1], p[2] - JAN[2]), cai = sm(0.35, 1.1, tt), ton = (a: number, b: number) => Math.round(mix(a, b, cai)).toString(16).padStart(2, "0");
  return { cam, luz: <Sol alvo={[0, 0, 0]} r={40} dir={[-0.4, 0.9, 0.5]} />, ao: 0, vin: mix(0.2, 0.42, cai), foco: JAN, faixa: Math.max(4, D * 2), boke: 0.6, borra: { zoom: 0.03 * Math.sin(Math.PI * Math.min(1, u * 1.15)) }, nos: <><Cidade t={t} cam={p} hora={12} luz={0} em={[0, 0, 0]} sem={[]} tinta={`#${ton(255, 92)}${ton(255, 104)}${ton(255, 168)}`} />
    <Halo p={[JAN[0] + 0.35, JAN[1] + 0.1, JAN[2] + 0.35]} s={0.5 + 0.055 * D} cam={p} c="#ffd040" op={0.95} o={20} /><Halo p={[JAN[0] - 0.35 - 0.02 * D, JAN[1] - 0.1 + 0.012 * D, JAN[2] + 0.35]} s={0.4 + 0.045 * D} cam={p} c={ROSA} op={0.95} o={20} /></> }; };
