// Bancada das aves: os três pombos, a galinha da avó, a pomba da trave do sino. «hoje» e «nova» são o mesmo componente: quem troca é a chave.
import React from "react";
import type { Peca } from "../Bancada";
import { Caixa } from "../formas";
import { Ave, PATO, PINTINHO, PomboDorme } from "./aves";
import { Galinha } from "./galinha";
import { Pombo, Voa } from "./pombos";

const igual = (F: React.FC<{ t: number }>) => ({ nova: F, hoje: F });
export const PECAS_AVES: Peca[] = [
  { nome: "pombo-hoje", cx: [0.36, 0.46, 0.4], ry: 0.42, alto: 0.12, ...igual(({ t }) => <Pombo i={1} p={[0, 0, 0]} t={t} f={{ palp: 0.32 }} />) },
  { nome: "pombo-ontem", cx: [0.36, 0.46, 0.4], ry: 0.75, alto: 0.12, ...igual(({ t }) => <Pombo i={2} p={[0, 0, 0]} t={t} f={{ abre: 0.35, gx: -0.4 }} cab={[0, 0.2, 0]} />) },
  { nome: "pombo-amanha", cx: [0.62, 0.5, 0.5], c: [0, 0.36, 0], ry: 0.4, alto: 0.1, ...igual(({ t }) => <Voa i={0} p={[0, 0.08, 0]} t={t + 0.02} plana={0.8} f={{ sorri: 0.6, arreg: 0.3 }} incl={0.45} />) },
  { nome: "galinha", cx: [0.42, 0.64, 0.6], ry: 0.72, alto: 0.12, ...igual(({ t }) => <Galinha p={[0, 0, 0]} t={t} passo={0.4} cab={[0.1, 0, 0]} />) },
  { nome: "pomba-dorme", cx: [0.36, 0.36, 0.4], ry: 0.6, alto: 0.2, ...igual(({ t }) => <><Caixa s={[1.1, 0.12, 0.2]} p={[0, 0, 0.02]} m="madeiraCrua" c="#a8683a" /><PomboDorme p={[0, 0.06, 0]} t={t} olho={0.5} /></>) },
  { nome: "pombo-tapa", cx: [0.36, 0.46, 0.4], ry: 0.3, alto: 0.12, ...igual(({ t }) => <Pombo i={1} p={[0, 0, 0]} t={t} tapa={1} f={{ arreg: 0.3 }} />) },
  { nome: "aves-pose", cx: [1.5, 0.55, 0.4], ry: 0.12, alto: 0.14, ...igual(({ t }) => <><Pombo i={1} p={[-0.66, 0, 0]} t={t} tapa={1} f={{ palp: 0.4 }} /><Pombo i={2} p={[-0.18, 0, 0]} t={t} asas={[0.75, 0.75]} f={{ palp: 1 }} /><Pombo i={0} p={[0.3, 0, 0]} t={t} asas={[0, 0.4]} f={{ abre: 0.9, arreg: 0.6 }} /><Ave e={PATO} p={[0.68, 0, 0]} s={0.24} t={t} ry={-0.35} f={{ abre: 0.3 }} /></>) },
  { nome: "galinha-pose", cx: [1.6, 0.7, 0.5], ry: 0.12, alto: 0.14, ...igual(({ t }) => <><Galinha p={[-0.62, 0, 0]} ry={0.5} t={t} brava={1} asa={0.9} bico={1} cab={[0.1, 0.1, 0]} /><Galinha p={[0, 0, 0]} ry={-0.6} t={t} choca cab={[0.3, 0.2, 0.1]} /><Galinha p={[0.52, 0, 0]} ry={1.2} t={t} passo={1.1} anda={1} /><Ave e={PINTINHO} p={[0.24, 0, 0.3]} s={0.09} ry={-0.3} t={t} /><Ave e={PINTINHO} p={[0.36, 0, 0.26]} s={0.09} ry={0.5} t={t + 1} f={{ abre: 0.8 }} /></>) },
  { nome: "aves-leve", cx: [1.5, 0.6, 0.4], ry: 0.12, alto: 0.14, ...igual(({ t }) => <>{([0, 1, 2] as const).map((i) => <Pombo key={i} i={i} p={[-0.62 + 0.36 * i, 0, 0]} t={t} leve />)}<Galinha p={[0.52, 0, 0]} ry={0.9} t={t} leve /></>) },
];
