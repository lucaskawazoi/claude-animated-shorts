import React from "react";
import type { Peca } from "../Bancada";
import { Gente } from "../arte";
import { Quase as Velho } from "./velho/quase";
import { Quase } from "./quase";
const G = (x: React.ReactNode) => <Gente.Provider value={true}>{x}</Gente.Provider>;
/** uma criança de 1,25 m, só para o olho medir */
const Regua = () => <group position={[2.9, 0, 4.4]}><mesh position={[0, 0.42, 0]} castShadow><capsuleGeometry args={[0.2, 0.5, 8, 20]} /><meshStandardMaterial color="#119070" /></mesh><mesh position={[0, 0.98, 0]} castShadow><sphereGeometry args={[0.28, 32, 24]} /><meshStandardMaterial color="#fbf6ff" /></mesh></group>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "quase-senta", cx: [1.5, 1.9, 1.3], ry: 0.35, nova: ({ t }) => G(<Quase t={t} />), hoje: ({ t }) => G(<Velho t={t} />) },
  { nome: "quase-anda", cx: [1.3, 1.7, 2.1], ry: 0.9, nova: ({ t }) => G(<Quase t={t} pose="quatro" passo={[0.8, 0.6]} f={{ abre: 0.6, sorri: 0.8 }} rabo={0.4} />), hoje: ({ t }) => G(<Velho t={t} pose="quatro" passo={[0.8, 0.6]} f={{ abre: 0.6, sorri: 0.8 }} rabo={0.4} />) },
  { nome: "quase-dorme", cx: [1.3, 1.2, 2.2], ry: 0.6, nova: ({ t }) => G(<Quase t={t} pose="deita" f={{ palp: 1, sorri: 0.5 }} cabP={[0, -0.08, 0.05]} />), hoje: ({ t }) => G(<Velho t={t} pose="deita" f={{ palp: 1, sorri: 0.5 }} cabP={[0, -0.08, 0.05]} />) },
  { nome: "quase-cara", cx: [1, 1, 0.8], c: [0, 1.22, 0.25], ry: 0.12, alto: 0.05, nova: ({ t }) => G(<Quase t={t} f={{ sorri: 0.9, abre: 0.5 }} />), hoje: ({ t }) => G(<Velho t={t} f={{ sorri: 0.9, abre: 0.5 }} />) },
  { nome: "quase-pata", cx: [0.4, 0.3, 0.3], c: [0.28, 0.12, 0.42], ry: 0.2, alto: 0.25, nova: ({ t }) => G(<Quase t={t} />), hoje: ({ t }) => G(<Velho t={t} />) },
  { nome: "quase-gigante", cx: [8, 11, 9], ry: 0.4, alto: -0.02, nova: ({ t }) => G(<><Quase t={t} s={6} f={{ sorri: 0.9, abre: 0.5 }} gasta={1} /><Regua /></>), hoje: ({ t }) => G(<><Velho t={t} s={6} f={{ sorri: 0.9, abre: 0.5 }} /><Regua /></>) },
];
