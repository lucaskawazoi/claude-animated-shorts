// Os quadros da companhia do ar, para o estúdio: ALVO=src/pecas/comida/lugar.tsx src/pecas/estudio/ver.sh geral,guiche,crianca,porta,banco saida.jpg
import React from "react";
import type { Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { dePlanos } from "../estudio/planos";
import { Ambiente } from "../luz";
import { Vivo } from "../../v4/palco";
import { F } from "../../v4/cena-util";
import type { Def, PoseP } from "../../v4/cena-util";
import { P0 } from "../../v4/util-l2";
import { HEROI, LIA } from "../../elenco/gente";
import { SalaAr } from "./ar-sala";
import { DEGRAU } from "./ar-planta";
import { comMedidorNovo } from "./vestir";
/** a luz da sala: fim de tarde pela janela da esquerda, globos quentes em cima */
export const LuzAr: React.FC = () => <><hemisphereLight args={["#ffeccf", "#a9785a", 0.62]} /><Dir dir={[-1, 0.66, 0.75]} alvo={[-0.4, 0.6, -0.4]} c="#ffdca6" i={3.1} r={4.8} far={18} sombra mole={0.12} /><Dir dir={[0.7, 0.5, 0.8]} alvo={[0, 1, 0]} c="#9fb4ff" i={0.5} /><pointLight position={[-1.8, 2.5, 0.2]} color="#ffd49a" intensity={2.6} distance={6} /><pointLight position={[1.8, 2.5, 0.2]} color="#ffd49a" intensity={2.6} distance={6} /><pointLight position={[0, 2.4, -3.2]} color="#ffc98a" intensity={2.6} distance={4} /><Ambiente a="manha" /></>;
const q = (id: string, i: number, p: V3, l: V3, fov: number, o: Partial<Saida> = {}): Plano => ({ id, t0: i, f: () => ({ cam: { p, l, fov, near: 0.02 }, foco: l, faixa: 3.2, boke: 0.6, ao: 0.35, luz: <LuzAr />, nos: <SalaAr fita={id === "guiche" ? 1.5 : 0} frente={id !== "geral"} />, ...o }) });
const pessoa = (d: Def, pos: V3, ry: number, ex: PoseP, cam: V3, seed: number) => { const g = { p: P0({ ...ex, sweat: 0, tears: 0 }), w: { pos, ry } }; return <Vivo key={seed} d={d} at={() => g} t={2} t0={0} cam={cam} q={1800} seed={seed} semMola vida={0} />; };
/** dois irmãos com o medidor, para ver escala e contraste */
const irmaos = (i: number): Plano => ({ id: "irmaos", t0: i, f: () => { const p: V3 = [1.5, 1.1, 1.0], l: V3 = [0.42, 0.78, -1.5]; return { cam: { p, l, fov: 38, near: 0.02 }, foco: l, faixa: 3, boke: 0.6, ao: 0.3, luz: <LuzAr />, nos: <><SalaAr frente k={0.75} esconde={["bancos"]} />{pessoa(comMedidorNovo(LIA, { k: 0.95, dono: "lia", adesivo: true, fenda: 1, sem: 2 }), [DEGRAU.p[0] + 0.05, DEGRAU.y, DEGRAU.p[2]], 0.55, F.gargalha, p, 1)}{pessoa(comMedidorNovo(HEROI, { k: 0.12, dono: "ele" }), [0.95, 0, -1.35], -0.05, F.panico, p, 2)}</> }; } });
export const TODOS: Plano[] = [q("geral", 0, [2.6, 1.75, 3.6], [-0.35, 1.2, -1.6], 48), q("guiche", 1, [0.95, 1.5, -0.2], [0, 1.35, -2.6], 44, { faixa: 1.2 }), q("crianca", 2, [-0.6, 0.8, 0.1], [0.1, 1.75, -2.6], 58), q("porta", 3, [-1.6, 1.35, 0.6], [3.6, 1.25, 0.5], 42), q("banco", 4, [-3.1, 1.1, 2.3], [-0.9, 0.5, 0.5], 46), irmaos(5)];
export const estudio = dePlanos(TODOS);
