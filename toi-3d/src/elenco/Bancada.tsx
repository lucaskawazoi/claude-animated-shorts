// BANCADA do elenco: segundo n = vista n; à esquerda como a pessoa era até 23/12 16h, à direita como ficou. Composições DUDA, TEO, LIA, HEROI, GIL, NORA, MAE, AVO.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { Def, F } from "../v4/atuar";
import { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { Jeito } from "./jeito";
import * as G from "./gente";
import { PROFA } from "../tp2b/gente";
import { FILA } from "./duda";
import { AMIGO } from "./teo";
import { IRMA } from "./lia";
import { VOCE } from "./heroi";
import { TURNO } from "./mae";
import { VO } from "./avo";
import { PROFESSOR } from "./gil";
import { CANTINA } from "./nora";
import { AvoE, GilE, Mae, NoraE } from "./objetos-adultos";
type V = { cam: Cam; dx: number; ry: number; at?: (u: number) => any };
const par = (a: Def, b: Def, v: V, C: React.FC<any> = Vivo) => (c: Ctx): Saida => ({ cam: v.cam, luz: <Sol alvo={[0, 0.8, 0]} r={2.2} />, faixa: 9, boke: 0, ao: 0.16, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh>
  {[a, b].map((d, i) => <C key={d.id} d={d} at={(u: number) => ({ p: P0((v.at ?? (() => F.neutro))(u)), w: { pos: [(i ? 1 : -1) * v.dx, 0, 0] as V3, ry: v.ry } })} t={c.tt} t0={0} cam={v.cam.p} q={1600} seed={3} vida={0.4} />)}</>) });
const vistas = (d: Def, J: Jeito): V[] => { const CH = d.k * (d.foot + d.leg + d.torso + 0.47), z = d.k / 0.53, H = CH + 0.3, rosto = (ry: number, at?: V["at"]): V => ({ cam: { p: [0, CH + 0.02, 3.4 * z], l: [0, CH, 0], fov: 14 }, dx: 0.36 * z, ry, at }), corpo = (ry: number, at?: V["at"]): V => ({ cam: { p: [0, H * 0.56, 3.75 * H], l: [0, H * 0.46, 0], fov: 18 }, dx: 0.62 * z, ry, at });
  return [rosto(0), rosto(0.55, () => F.alegre), rosto(1.57), rosto(-1.2, () => ({ ...F.tedio, bags: 0 })), rosto(Math.PI), rosto(0.2, () => ({ ...F.espanto })), corpo(0.25), corpo(1.57, (u) => J.anda((u + 0.3) * 3)), corpo(-0.5, J.espera), { ...corpo(0.3, () => ({ m0: [-0.3, -0.2, 0.7], m1: [-0.1, 0.0, 0.75], h0: "aberta", h1: "solta" })), cam: { p: [0, CH * 0.92, 2.6 * z], l: [0, CH * 0.66, 0], fov: 22 }, dx: 0.42 * z }, { ...corpo(0.7), cam: { p: [0, 0.35, 2.2], l: [0, 0.12, 0], fov: 22 }, dx: 0.36 }, corpo(0.3, (u) => J.ri(u + 0.5)), rosto(0.35, () => ({ ...F.furia })), rosto(-0.4, () => ({ ...F.vergonha, sh: 1 }))]; };
export const FIMD = 14;
/** a turma em fila: 0 a 2 = rostos (frente, três quartos rindo, perfil), 3 = corpo; 4 a 7 = os outros cinco; 8 a 11 = os cinco primeiros como eram */
const fila = (ds: Def[], rosto: boolean, ry: number, at: (u: number) => any) => (c: Ctx): Saida => { const n = ds.length, passo = rosto ? 0.56 : 0.78, cam: Cam = rosto ? { p: [0, 1.0, 5.4], l: [0, 0.78, 0], fov: 17 } : { p: [0, 0.8, 7], l: [0, 0.55, 0], fov: 17 }; return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={3.2} />, faixa: 9, boke: 0, ao: 0.16, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#8fd3c8" /></mesh>{ds.map((d, i) => <Vivo key={d.id} d={d} at={(u: number) => ({ p: P0(at(u)), w: { pos: [(i - (n - 1) / 2) * passo, 0, 0] as V3, ry } })} t={c.tt} t0={0} cam={cam.p} q={1600} seed={3 + i} vida={0.4} />)}</>) }; };
const daTurma = (ds: Def[]) => [fila(ds, true, 0, () => F.neutro), fila(ds, true, 0.6, () => F.alegre), fila(ds, true, 1.57, () => F.neutro), fila(ds, false, 0.25, () => ({}))];
const NOVOS = [...G.TURMA.filter((_, i) => i !== 2), PROFA], VELHOS = [...G.TURMA0.filter((_, i) => i !== 2), { ...PROFA, pessoa: undefined }];
const BTURMA: Plano[] = [NOVOS.slice(0, 5), NOVOS.slice(5), VELHOS.slice(0, 5)].flatMap(daTurma).map((f, i) => ({ id: `ba-turma-${i}`, t0: i, f }));
const banca = (a: Def, b: Def, J: Jeito, C?: React.FC<any>): Plano[] => vistas(b, J).map((v, i) => ({ id: `ba-${b.id}-${i}`, t0: i, f: par(a, b, v, C) }));
export const BANCAS: Record<string, Plano[]> = { TURMA: BTURMA, DUDA: banca(G.DUDA0, G.DUDA, FILA), TEO: banca(G.TEO0, G.TEO, AMIGO), LIA: banca(G.LIA0, G.LIA, IRMA), HEROI: banca(G.HEROI0, G.HEROI, VOCE), MAE: banca(G.MAE0, G.MAE, TURNO, Mae), AVO: banca(G.AVO0, G.AVO, VO, AvoE), GIL: banca(G.GIL0, G.GIL, PROFESSOR, GilE), NORA: banca(G.NORA0, G.NORA, CANTINA, NoraE) };
export const Bancada: React.FC<{ quem: string; leve?: boolean; lista?: number[] }> = ({ quem, ...p }) => <Filme planos={BANCAS[quem]} fim={FIMD} {...p} />;
