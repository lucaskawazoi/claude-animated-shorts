// BANCADA do avô: segundo n = vista n; à esquerda o menino (V5), à direita o avô. Composição VELHO.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F } from "../v4/atuar";
import { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { HEROI } from "../elenco/gente";
import { VELHO } from "./velho-corpo";
type V = { rosto?: boolean; ry: number; at?: any; perto?: boolean };
const VISTAS: V[] = [{ rosto: true, ry: 0, at: F.neutro }, { rosto: true, ry: 0.5, at: F.alegre }, { rosto: true, ry: 1.57, at: F.neutro }, { rosto: true, ry: Math.PI, at: F.neutro }, { rosto: true, ry: -0.35, at: F.espanto }, { rosto: true, ry: 0.2, at: { ...F.vergonha } }, { ry: 0.3, at: {} }, { ry: -0.6, at: { m0: [-0.3, -0.2, 0.7], m1: [0.1, 0.35, 0.6], h0: "aberta", h1: "aberta" } }, { ry: 1.57, at: {} }, { ry: Math.PI, at: {} }];
export const FIMV7 = VISTAS.length;
const f = (v: V) => (c: Ctx): Saida => { const cam: Cam = v.rosto ? { p: [0, 1.25, 4.2], l: [0, 1.25, 0], fov: 17 } : { p: [0, 1.1, 6.9], l: [0, 0.88, 0], fov: 17 };
  return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={2.4} />, faixa: 9, boke: 0, ao: 0.16, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh>
    {[HEROI, VELHO].map((d, i) => <Vivo key={d.id} d={d} at={() => ({ p: P0(v.at), w: { pos: [(i ? 1 : -1) * 0.42, i || !v.rosto ? 0 : 0.18, 0] as V3, ry: v.ry } })} t={c.tt} t0={0} cam={cam.p} q={1600} seed={3} vida={0} semMola />)}</>) }; };
const PL: Plano[] = VISTAS.map((v, i) => ({ id: `velho-${i}`, t0: i, f: f(v) }));
export const BancaVelho: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PL} fim={FIMV7} {...p} />;
