// TP6 · o quarto dos dois irmãos: casca. As peças moram em `src/pecas/quarto` (novas) e `velho.tsx` (o desenho simples, sem `arte: 2`); as cenas chamam sempre os mesmos nomes.
import React from "react";
import * as THREE from "three";
import { PI, mix } from "../v4/num";
import type { V3 } from "../v4/num";
import { Vivo } from "../v4/palco";
import { F, PoseP } from "../v4/cena-util";
import { P0 } from "../v4/util-l2";
import { arte2 } from "../pecas/arte";
import * as V from "../pecas/quarto/velho";
import { Quarto } from "../pecas/quarto/quarto";
import { CamaDele } from "../pecas/quarto/cama-dele";
import { BercoQ, CamaDaLia } from "../pecas/quarto/cama-dela";
import { CortinaQ } from "../pecas/quarto/janela";
import { Mesinha, PetalaQ, VasoAvo } from "../pecas/quarto/mesinha";
import { LustreQ, RabiscoQ } from "../pecas/quarto/prateleira";
import { GuardaQ } from "../pecas/quarto/guarda";
import { PortaQ } from "../pecas/quarto/porta";
import { TapeteQ } from "../pecas/quarto/chao";
import { LID, Pantufa } from "./gente6";
import { troca } from "./arte/troca";
export * from "../pecas/quarto/velho";

/** com a arte nova, a peça nova; as duas têm as mesmas medidas e props */
const { CLI } = V;
export const CamaEle = troca(V.CamaEle, CamaDele), CamaLia = troca(V.CamaLia, CamaDaLia), Berco = troca(V.Berco, BercoQ), Cortina6 = troca(V.Cortina6, CortinaQ), MesaVaso = troca(V.MesaVaso, Mesinha), Vaso6 = troca(V.Vaso6, VasoAvo), Petala = troca(V.Petala, PetalaQ), Lustre = troca(V.Lustre, LustreQ), Guarda = troca(V.Guarda, GuardaQ), Porta6 = troca(V.Porta6, PortaQ), Tapete6 = troca(V.Tapete6, TapeteQ), Rabisco = troca(V.Rabisco, RabiscoQ);
const Sala = troca(V.Quarto6, Quarto);
/** o quarto inteiro, com as pantufas da Lia no chão */
export type Quarto6P = V.Quarto6P & { /** quanto do luar entra (arte nova) */ luar?: number };
export const Quarto6: React.FC<Quarto6P> = (q) => <><Sala {...q} />{(q.ano ?? 1) && !q.semChao ? PANT : null}</>;
const PANT = <><Pantufa p={[0.72, 0.048, -0.62]} r={[0, 2.4, 0]} k={0.46} /><Pantufa p={[0.93, 0.048, -0.7]} r={[0, 2.9, 0]} k={0.46} /></>;

/** a Lia na cama dela. `vira` 0 = de barriga para cima · 1 = virada para a janela (de costas para o quarto) */
export const LiaCama: React.FC<{ t: number; cam: V3; vira?: number; cara?: PoseP; q?: number; pula?: number; solta?: number; dx?: number }> = ({ t, cam, vira = 1, cara = F.dormindo, q = 1024, pula = 0, solta = 0, dx = 0 }) => { const r = 0.012 * Math.sin(t * 1.55), a = vira * 1.42, Y = CLI.y + 0.2 + pula, X = CLI.p[0] + 0.08 + dx, Zc = CLI.p[2] - 0.02, C = new THREE.Vector3(cam[0], cam[1] - Y, cam[2] - Zc).applyAxisAngle(new THREE.Vector3(1, 0, 0), a);
  const mz = mix(0.38, 0.3, vira), p = P0(cara, { fx: -PI / 2, np: 0.16, nr: 0.06, m0: [0.3, -0.6, mz], m1: [0.3, -0.6, mz], h0: "solta", h1: "solta", f0: [0.02, 0.24, 0.2], f1: [0.02, 0.1, 0.12] }), cH = (LID.foot + LID.leg) * LID.k;
  return (<><group position={[0, Y, Zc]} rotation={[-a, 0, 0]}><Vivo d={LID} at={() => ({ p, w: { pos: [X, -cH, 0], ry: -PI / 2 } })} t={t} t0={0} cam={[C.x, C.y, C.z]} q={q} seed={2} semMola vida={0} /></group>
    <CamaLia puxa={-0.02} cs={[[mix(0.0, -0.03, vira), -0.26, mix(0.0, -0.05, vira), 0.12, mix(0.24, 0.2, vira), mix(0.31, 0.33, vira) + r + pula], [mix(-0.09, 0.02, vira), 0.12, mix(-0.09, 0.1, vira), 0.52, 0.12, 0.2 + 0.6 * r], [mix(0.1, -0.06, vira), 0.14, mix(0.1, -0.02, vira), 0.56, 0.12, 0.17]]} /></>); };
