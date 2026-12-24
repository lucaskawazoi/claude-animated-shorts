// Bancada das aves: os três pombos, a galinha da avó, a pomba da trave do sino. «hoje» e «nova» são o mesmo componente: quem troca é a chave.
import React from "react";
import type { Peca } from "../Bancada";
import { Caixa } from "../formas";
import { PomboDorme } from "./aves";
import { Galinha } from "./galinha";
import { Pombo, Voa } from "./pombos";

const igual = (F: React.FC<{ t: number }>) => ({ nova: F, hoje: F });
export const PECAS_AVES: Peca[] = [
  { nome: "pombo-hoje", cx: [0.36, 0.46, 0.4], ry: 0.42, alto: 0.12, ...igual(({ t }) => <Pombo i={1} p={[0, 0, 0]} t={t} f={{ palp: 0.32 }} />) },
  { nome: "pombo-ontem", cx: [0.36, 0.46, 0.4], ry: 0.75, alto: 0.12, ...igual(({ t }) => <Pombo i={2} p={[0, 0, 0]} t={t} f={{ abre: 0.35, gx: -0.4 }} cab={[0, 0.2, 0]} />) },
  { nome: "pombo-amanha", cx: [0.62, 0.5, 0.5], c: [0, 0.36, 0], ry: 0.4, alto: 0.1, ...igual(({ t }) => <Voa i={0} p={[0, 0.08, 0]} t={t + 0.02} plana={0.8} f={{ sorri: 0.6, arreg: 0.3 }} incl={0.45} />) },
  { nome: "galinha", cx: [0.42, 0.64, 0.6], ry: 0.72, alto: 0.12, ...igual(({ t }) => <Galinha p={[0, 0, 0]} t={t} passo={0.4} cab={[0.1, 0, 0]} />) },
  { nome: "pomba-dorme", cx: [0.36, 0.36, 0.4], ry: 0.6, alto: 0.2, ...igual(({ t }) => <><Caixa s={[1.1, 0.12, 0.2]} p={[0, 0, 0.02]} m="madeiraCrua" c="#a8683a" /><PomboDorme p={[0, 0.06, 0]} t={t} olho={0.5} /></>) },
];
