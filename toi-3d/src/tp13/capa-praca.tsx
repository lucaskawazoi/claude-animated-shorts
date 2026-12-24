// A capa na praça de verdade (cidade, arte 2): a mesma composição que o Lucas aprovou na Estação 1 (msg 5091), com a roda-gigante atrás. Quadro 0 com o rótulo, 1 sem.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { Ctx } from "../v4/palco";
import { F } from "../v4/cena-util";
import { PI, V3, mix, rnd } from "../v4/num";
import { both } from "../v4/util-l2";
import { Rotulo } from "../v4/capa";
import { FilmeCidade, PlanoC, SaidaC } from "../cidade/cena";
import { HEROI } from "../elenco/gente";
import { Bebe, Povo, Quem, forca, povo, seco } from "./capa";
import { Turba } from "./coisas07";
import { PRACA } from "./util";
void seco; void F;
const G: Quem[] = [[HEROI, [-0.75, 0, 2.1], 0.05, { ...forca, np: -0.06, ...both([0.66, 0.6, -0.02], "aberta"), sh: 0.4, tu: 0.1 }, { k: 1.32 }], ...povo.map((q) => [q[0], [q[1][0], 0, q[1][2]] as V3, q[2], q[3], q[4]] as Quem)];
const longe = (i: number): [V3, number] => { const l = i % 2 ? 1 : -1, x = l * mix(5.5, 15, rnd(i * 3.1)); return [[x, 0, -3 - 9 * rnd(i * 1.7)], Math.atan2(-x, 3)]; };
const f = (rotulo: boolean) => (c: Ctx): SaidaC => ({ arte: 2, cam: { p: [0, 1.55, 10.2], l: [0, 2.62, 0], fov: 34 }, foco: [0, 2, 0.8], faixa: 6.4, boke: 2.4, sat: 0.4, contraste: 0.15, vin: 0.08, ar: 1.9, sombra: { p: [0, 1.5, 0.5], r: 8 }, nos: <><Bebe alto={[0, 0.5, -0.87]} z={0.16} /><Povo G={G} cam={[0, 1.55, 10.2]} t={3} /><Turba n={40} t={3 + 0 * c.t} cam={[0, 1.55, 10.2]} onde={longe} /></>, dom: rotulo ? <Rotulo x={60} y={215} num="1000" un="kg" tom="verm" s={0.95} rot={-5} /> : null });
const P = { cidade: true, hora: 9.4, lugar: PRACA, sem: ["transito", "passeio"], semGente: ["roda", "mercado", "praca", "passeio-leste"] };
/** começa em 4 s: em 0,5 uma folha no vento tapava a boca do Teo */
export const PLANOS = [{ id: "capa0", t0: 4, f: f(true), ...P }, { id: "capa1", t0: 5, f: f(false), ...P }] as unknown as PlanoC[];
export const CapaPraca: React.FC = () => <FilmeCidade planos={PLANOS} fim={6} lista={[4.5, 5.5]} key={useCurrentFrame()} hora={9.4} />;
void PI;
