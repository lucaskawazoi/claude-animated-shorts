// PROVA da mesinha, do vaso e do chinelo: closes de 12 a 60 cm. ENTRADA=src/pecas/quarto/prova-mesinha.tsx, composição MESINHA, um segundo por tomada (+40 = hoje)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Filme, Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { LuzQuarto } from "../../v4/quarto";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import * as V from "./velho";
import { ChineloAvo, Mesinha, PetalaQ, VasoAvo } from "./mesinha";

const PI = Math.PI, conj = <><Mesinha p={[0, 0, 0]} /><VasoAvo p={[0, 0.625, 0]} /></>, velho = <><V.MesaVaso p={[0, 0, 0]} /><V.Vaso6 p={[0, 0.625, 0]} /></>;
const chin = <><ChineloAvo r={[-PI / 2, 0, 0]} p={[0, 0.0135, 0]} /><ChineloAvo r={[PI / 2, 0, 0.3]} p={[0.2, 0.05, 0]} /></>;
const costas = <><Mesinha p={[0, 0, 0]} /><VasoAvo p={[0, 0.625, 0]} r={[0, PI, 0]} petalas={6} /></>;
type T = [string, V3, V3, number, React.ReactNode, boolean?];
const TAKES: T[] = [
  ["conjunto", [0.75, 1.05, 1.9], [0, 0.62, 0], 34, conj], // 0
  ["vaso", [0.18, 0.95, 0.85], [0.01, 0.87, 0], 36, conj],
  ["curativo", [0.1, 0.83, 0.33], [0.015, 0.755, 0.08], 32, conj],
  ["flor", [0.06, 1.2, 0.33], [0.012, 1.155, 0.02], 36, conj],
  ["miolo", [0.05, 1.21, 0.15], [0.012, 1.158, 0.03], 32, conj],
  ["tampo", [0.12, 1.0, 0.42], [0.05, 0.62, 0.08], 34, conj], // 5
  ["barra", [-0.42, 0.72, 0.28], [-0.19, 0.605, 0.02], 34, conj],
  ["pe-calco", [0.42, 0.12, 0.42], [0.18, 0.04, 0.1], 30, conj],
  ["travessa", [0.05, 0.42, 0.62], [0, 0.17, 0.09], 32, conj],
  ["costas", [0.05, 0.86, 0.42], [0, 0.78, 0.05], 36, costas],
  ["chinelo", [0.12, 0.42, 0.28], [0.08, 0, 0], 36, chin], // 10
  ["chinelo-tira", [-0.13, 0.1, 0.12], [-0.01, 0.015, -0.06], 36, chin],
  ["chinelo-sola", [0.24, 0.2, -0.02], [0.2, 0.05, -0.05], 40, chin],
  ["pe-do-vaso", [-0.08, 0.7, 0.26], [0, 0.66, 0.06], 34, conj],
  ["petala", [0.05, 0.1, 0.13], [0, 0.01, 0], 36, <><PetalaQ p={[0, 0.012, 0]} r={[-PI / 2, 0, 0.6]} /><PetalaQ p={[0.07, 0.012, -0.05]} r={[-PI / 2, 0.2, 2]} s={0.9} /></>],
  ["boca", [0.1, 1.1, 0.2], [0, 0.9, 0], 32, <><Mesinha p={[0, 0, 0]} /><VasoAvo p={[0, 0.625, 0]} petalas={3} /></>], // 15
  ["filme", [0.35, 1.05, 0.95], [0, 0.8, 0], 36, conj, true],
  ["filme-chinelo", [0.02, 0.32, 0.3], [0.04, 0.02, 0], 40, chin, true],
];
const faz = ([, p, l, fov, nos, filme]: T, v: 1 | 2, i: number): Saida => ({ arte: v, cam: { p, l, fov, near: 0.004 }, luz: filme ? <><LuzQuarto hora="noite" alvo={l} r={1.4} /><Ambiente a="abajur" /></> : <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={l} c="#ffe6c4" i={2.2} r={0.7} far={5} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={l} c="#8fa2ff" i={0.7} /><Ambiente a="noite" /></>,
  nos: <><Caixa s={[8, 0.1, 8]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[12, 6, 0.1]} p={[0, 3, -1.4]} m="parede" c={filme ? "#8f86d8" : "#dcb98f"} />{v === 2 || i > 9 ? nos : velho}</> });
export const PLANOS: Plano[] = [2, 1].flatMap((v) => TAKES.map((q, i) => ({ id: `${q[0]}-${v}`, t0: (v === 2 ? 0 : 40) + i, f: () => faz(q, v as 1 | 2, i) })));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PLANOS} fim={80} lista={lista} />, conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => <><Composition id="MESINHA" component={Ep as any} durationInFrames={2000} fps={25} width={1920} height={1080} /><Composition id="MESINHAlista" component={Ep as any} calculateMetadata={conta} durationInFrames={1} fps={25} width={1920} height={1080} /></>);
