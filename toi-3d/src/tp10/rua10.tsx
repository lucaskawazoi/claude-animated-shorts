// A ÚLTIMA RUA (cenas 7, 8 e 13): a casa do bebê, encaixada numa rua de verdade da cidade. Coordenada do LUGAR (`lugar: RB`): a rua corre em x, a casa fica em −z, a janela olha para +z.
import React from "react";
import * as THREE from "three";
import type { Ctx, Cam } from "../v4/palco";
import { Def, F, Pose, seq } from "../v4/atuar";
import { V3, mix } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { ancora } from "../cidade/mapa";
import { MAE_BEBE } from "../cidade/moradores";
import { BEBE } from "../tp2/gente";
import { P } from "../pecas/formas";
import { Gente10, senta10 } from "./gente10";
export const RB = ancora([84, 0.02, -60], 0);
const BX = new THREE.BoxGeometry(1, 1, 1);
/** o bebê da última janela: o corpo do bebê da casa, outro cabelo, outra roupa, sem curativo */
export const BEBE10: Def = { ...BEBE, id: "bebe10", hair: "topo", hairC: "#8a5228", hairD: "#5c3416", top: "#ffd98a", topD: "#f2a65a", face: { ...BEBE.face, plaster: false, blush: 0.6 } } as Def;
/** bocejo: olho fecha, boca em pé */
export const BOC = { o0: 0.04, o1: 0.04, fe: 0, mo: 1, mr: 1, mc: 0, mw: 0.5, te: 0, b0: 0.95, b1: 0.95, a0: 0.5, a1: 0.5, np: -0.2 };
export const ZF = -4.0, JB: V3 = [0, 2.0, ZF], SENTA: V3 = [0, 1.52, ZF + 0.12];
export type JanB = { c: Ctx; cam: Cam; /** 0..1 a luz do quarto */ luz?: number; bebe: (u: number) => Pose; mae?: ((u: number) => Pose) | null; q?: number; wMae?: (u: number) => any };
export const CasaBebe: React.FC<JanB> = ({ c, cam, luz = 1, bebe, mae = () => seq(0, [[0, [F.dormindo, { np: 0.2, nr: 0.15 }]]]), q = 1200, wMae }) => { const T = c.t - c.tt, L = new THREE.Color("#2a2450").lerp(new THREE.Color("#ffcf86"), luz); void T; return (<>
  {[[-1.6, 2.1, 2.1, 4.2], [1.6, 2.1, 2.1, 4.2], [0, 0.72, 1.1, 1.44], [0, 3.4, 1.1, 1.6]].map(([x, y, w, h], i) => <P key={i} geo={BX} m="gesso" c="#d98aa0" p={[x, y, ZF]} s={[w, h, 0.24]} />)}<Cx s={[5.5, 0.16, 0.6]} p={[0, 4.24, ZF + 0.12]} c="#8a4a5e" rd={0.03} />
  {[[0, 1.45, 1.3, 0.09, 0.42], [0, 2.6, 1.24, 0.1, 0.3], [-0.58, 2.02, 0.09, 1.16, 0.3], [0.58, 2.02, 0.09, 1.16, 0.3]].map(([x, y, w, h, d], i) => <Cx key={i} s={[w, h, d]} p={[x, y, ZF + 0.02]} c="#fff3dc" rd={0.015} />)}{[-1, 1].map((k) => <Cx key={k} s={[0.5, 1.12, 0.05]} p={[k * 0.88, 2.02, ZF + 0.16]} c="#3f9f8c" rd={0.02} />)}
  <mesh position={[0, 2.2, ZF - 1.5]}><planeGeometry args={[4, 4]} /><meshBasicMaterial color={L} /></mesh>{[[-0.7, 2.5, "#8fd0ff"], [0.55, 2.7, "#ff9fc0"]].map(([x, y, k], i) => <TM key={i} geo={GEO.sph} c={k as string} p={[x as number, (y as number) + 0.02 * Math.sin(c.t * 1.3 + i), ZF - 1.1]} s={0.18} />)}
  {luz > 0.02 ? <><pointLight position={[0.1, 2.35, ZF - 0.45]} color="#ffc070" intensity={3.2 * luz} distance={3} decay={1.4} /><pointLight position={[0, 2.2, ZF + 1.3]} color="#ffc880" intensity={3.2 * luz} distance={5} decay={1.6} /></> : null}
  <Gente10 c={c} cam={cam} q={q} G={[[BEBE10, SENTA, 0, (u) => senta10(BEBE10, SENTA, 0, bebe(u)).p, (u) => { const w = senta10(BEBE10, SENTA, 0, bebe(u), { pe: 0.16, t: u, chao: 1.46 }).w; return { ...w, w0: [[-0.13, 1.54, ZF + 0.3], 1], w1: [[0.13, 1.54, ZF + 0.3], 1] }; }], ...(mae ? [[MAE_BEBE, [0.16, 0.72, ZF - 0.5], -0.1, mae, wMae ?? (() => ({ w0: [[-0.17, 1.72, ZF - 0.05], 1], w1: [[0.2, 1.72, ZF - 0.05], 1] }))] as any] : [])]} /></>); };
void mix;
