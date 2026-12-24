// A ÚLTIMA RUA (cenas 7, 8 e 13): a casa do bebê, encaixada numa rua de verdade da cidade. Coordenada do LUGAR (`lugar: RB`): a rua corre em x, a casa fica em −z, a janela olha para +z.
import React from "react";
import type { Ctx, Cam } from "../v4/palco";
import { F, Pose, PoseP, seq } from "../v4/atuar";
import { V3 } from "../v4/num";
import { ancora } from "../cidade/mapa";
import { MAE_BEBE } from "../cidade/moradores";
import { CasaBebe as Casa } from "../pecas/servico/bebe";
import { BebeSentado, CaraBebe } from "../pecas/servico/bebe-gente";
import { Gente10 } from "./gente10";
export const RB = ancora([84, 0.02, -60], 0);
/** a mesma rua com o zero em cima da travessia elevada e da calçada (0,145): cenas 8 e 17, em que todo mundo está de pé na travessia (x até 1). No asfalto (x > 1), y = −0,125 */
export const RB8 = ancora([84, 0.145, -60], 0);
/** bocejo: olho fecha, boca em pé */
export const BOC = { o0: 0.04, o1: 0.04, fe: 0, mo: 1, mr: 1, mc: 0, mw: 0.5, te: 0, b0: 0.95, b1: 0.95, a0: 0.5, a1: 0.5, np: -0.2 };
export const ZF = -4.0, JB: V3 = [0, 2.0, ZF], SENTA: V3 = [0, 1.52, ZF + 0.12];
/** a cara do bebê em números, e o corpo por cima (`pose`: ny, np, nr, punho…) */
export type CB = CaraBebe & { pose?: PoseP };
export type JanB = { c: Ctx; cam: Cam; /** 0..1 a luz do quarto */ luz?: number; bebe: (u: number) => CB; mae?: ((u: number) => Pose) | null; q?: number; wMae?: (u: number) => any };
/** a casa de verdade (pecas/servico), o bebê sentado no parapeito e a mãe dormindo em pé atrás dele */
export const CasaBebe: React.FC<JanB> = ({ c, cam, luz = 1, bebe, mae = () => seq(0, [[0, [F.dormindo, { np: 0.2, nr: 0.15 }]]]), q = 1200, wMae }) => { const { pose, ...cara } = bebe(c.tt); return (<>
  <group position={[0, 0, ZF]}><Casa t={c.t} luz={luz} /></group><BebeSentado p={SENTA} cara={cara} pose={pose} t={c.t} cam={cam.p} q={q} />
  {mae ? <Gente10 c={c} cam={cam} q={q} G={[[MAE_BEBE, [0.16, 0.72, ZF - 0.5], -0.1, mae, wMae ?? (() => ({ w0: [[-0.17, 1.72, ZF - 0.05], 1], w1: [[0.2, 1.72, ZF - 0.05], 1] }))]]} /> : null}</>); };
