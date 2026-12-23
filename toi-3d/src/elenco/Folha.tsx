// O elenco do TOPETE · folha de conferência: cada pessoa de frente, a três quartos, de costas e o rosto em cheio (composição ELENCO; segundo n = pessoa n).
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { V3 } from "../v4/num";
import { P0, W } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import { Def } from "../v4/atuar";
import { DUDA, HEROI, LIA, TEO } from "./gente";
import { Jeito } from "./jeito";
import { VOCE } from "./heroi";
import { IRMA } from "./lia";
import { AMIGO } from "./teo";
import { FILA } from "./duda";
export const QUEM: Def[] = [HEROI, LIA, TEO, DUDA];
const folha = (d: Def) => (c: Ctx): Saida => { const H = d.k * (d.foot + d.leg + d.torso + 1), cam: Cam = { p: [0.35, H * 0.62, 5.2], l: [0.35, H * 0.5, 0], fov: 21 };
  return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={2.6} />, faixa: 9, boke: 0, ao: 0.12, nos: (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><meshToonMaterial color="#ffd9a8" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#ffb872" /></mesh>
    {([[-1.25, 0.1], [-0.45, 0.75], [0.35, 3.3]] as const).map(([x, ry], i) => <Vivo key={i} d={d} at={() => ({ p: P0(i === 1 ? F.sorriso : F.neutro), w: W(x, 0, ry) })} t={c.t} t0={0} cam={cam.p} q={1024} seed={i} />)}
    <Vivo d={d} at={() => ({ p: P0(F.neutro), w: { pos: [1.42, H * 0.42 - 1.5 * (d.foot + d.leg + d.torso + 0.42 * d.headK) , -0.4] as V3, ry: -0.12, k: 1.5 } })} t={c.t} t0={0} cam={cam.p} q={2048} seed={5} /></>) }; };
/** os gestos de uma pessoa lado a lado: em cima andar, espera, ouve, ri, mente; embaixo vergonha, orgulho e as manias */
const gestos = (J: Jeito) => (c: Ctx): Saida => { const u = c.tt, G: ((u: number) => any)[] = [(u) => ({ ...P0(F.neutro), ...J.anda(u * 0.9 * J.passo) }), J.espera, J.ouve, J.ri, J.mente, J.vergonha, J.orgulho, ...Object.values(J.mania)], cam: Cam = { p: [0, 1.75, 9.4], l: [0, 1.55, 0], fov: 23 };
  return { cam, luz: <Sol alvo={[0, 1.6, 0]} r={3.6} />, faixa: 20, boke: 0, ao: 0.12, nos: (<><mesh position={[0, 3, -1.6]}><planeGeometry args={[30, 16]} /><meshBasicMaterial color="#ffb872" /></mesh>{[0, 1.78].map((y) => <mesh key={y} position={[0, y - 0.03, 0]} receiveShadow><boxGeometry args={[9, 0.06, 1.6]} /><meshToonMaterial color="#ffd9a8" /></mesh>)}
    {G.slice(0, 10).map((g, i) => <Vivo key={i} d={J.d} at={(x) => ({ p: g(x), w: { pos: [-2.5 + (i % 5) * 1.25, i < 5 ? 1.78 : 0, 0] as V3, ry: i === 0 ? 0.9 : 0.25 } })} t={u} t0={0} cam={cam.p} q={768} seed={i} vida={0.5} />)}</>) }; };
export const PLANOS: Plano[] = [...QUEM.map((d, i) => ({ id: `el-${d.id}`, t0: i, f: folha(d) })), ...[VOCE, IRMA, AMIGO, FILA].map((J, i) => ({ id: `ge-${J.d.id}`, t0: 4 + i * 4, f: gestos(J) }))];
export const FIME = 20;
export const FolhaElenco: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PLANOS} fim={FIME} {...p} />;
