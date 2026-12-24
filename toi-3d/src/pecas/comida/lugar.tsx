// Os quadros da companhia do ar, para o estúdio: ALVO=src/pecas/comida/lugar.tsx src/pecas/estudio/ver.sh geral,guiche,crianca,porta,banco saida.jpg
import React from "react";
import type { Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { dePlanos } from "../estudio/planos";
import { Ambiente } from "../luz";
import { SalaAr } from "./ar-sala";
/** a luz da sala: fim de tarde pela janela da esquerda, globos quentes em cima */
export const LuzAr: React.FC = () => <><hemisphereLight args={["#ffeccf", "#a9785a", 0.62]} /><Dir dir={[-1, 0.66, 0.75]} alvo={[-0.4, 0.6, -0.4]} c="#ffdca6" i={3.1} r={4.8} far={18} sombra mole={0.12} /><Dir dir={[0.7, 0.5, 0.8]} alvo={[0, 1, 0]} c="#9fb4ff" i={0.5} /><pointLight position={[-1.8, 2.5, 0.2]} color="#ffd49a" intensity={2.6} distance={6} /><pointLight position={[1.8, 2.5, 0.2]} color="#ffd49a" intensity={2.6} distance={6} /><pointLight position={[0, 2.4, -3.2]} color="#ffc98a" intensity={2.6} distance={4} /><Ambiente a="manha" /></>;
const q = (id: string, i: number, p: V3, l: V3, fov: number, o: Partial<Saida> = {}): Plano => ({ id, t0: i, f: () => ({ cam: { p, l, fov, near: 0.02 }, foco: l, faixa: 3.2, boke: 0.6, ao: 0.35, luz: <LuzAr />, nos: <SalaAr fita={id === "guiche" ? 1.5 : 0} frente={id !== "geral"} />, ...o }) });
export const TODOS: Plano[] = [q("geral", 0, [2.6, 1.75, 3.6], [-0.35, 1.2, -1.6], 48), q("guiche", 1, [0.95, 1.5, -0.2], [0, 1.35, -2.6], 44, { faixa: 1.2 }), q("crianca", 2, [-0.6, 0.8, 0.1], [0.1, 1.75, -2.6], 58), q("porta", 3, [-1.6, 1.35, 0.6], [3.6, 1.25, 0.5], 42), q("banco", 4, [-3.1, 1.1, 2.3], [-0.9, 0.5, 0.5], 46)];
export const estudio = dePlanos(TODOS);
