import React from "react";
import type { Peca } from "../Bancada";
import { Banco } from "../../v4/mundo";
import { AguaDia } from "../../v4/lugar-parque";
import { Poste7 } from "../../v4/lugar-rua";
import { BancoLago } from "./banco";
import { PosteLago } from "./poste";
import { AguaLago } from "./agua";
import { PierLago } from "./pier";
import { ChoraoLago, MargemLago } from "./margem";
import { BalcaoPadaria, CestoPao, FornoLenha } from "./padaria";
import { Estetoscopio, MaletaMedico, MesinhaMedico, PlantaVizinha } from "./medico";
import { Torno } from "../formas";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "banco-lago", cx: [1.95, 0.98, 0.7], nova: () => <BancoLago />, hoje: () => <Banco p={[0, 0, 0]} /> },
  { nome: "poste-lago", cx: [0.8, 3.5, 0.8], nova: () => <PosteLago aceso={1} />, hoje: () => <Poste7 p={[0, 0, 0]} aceso={1} cam={[0, 2, 8]} /> },
  { nome: "agua-lago", cx: [6, 0.4, 5], alto: 0.24, luz: "rua", nova: ({ t }) => <AguaLago t={t + 3} x={[-3, 3]} z={[-2.5, 2.5]} p={[0, 0.2, 0]} />, hoje: ({ t }) => <AguaDia y={0.2} x={[-3, 3]} z={[-2.5, 2.5]} t={t + 3} /> },
  { nome: "pier-lago", cx: [2.6, 1.8, 6], c: [0, 0.3, -3], alto: 0.4, luz: "rua", nova: ({ t }) => <><PierLago p={[0, 0.555, 0]} comp={6} /><AguaLago t={t + 3} x={[-7, 7]} z={[-9, 1]} beira={null} p={[0, 0.1, 0]} /></> },
  { nome: "margem-lago", cx: [6, 1.4, 4], c: [0, 0.3, 0.4], alto: 0.4, luz: "rua", nova: () => <MargemLago w={6} /> },
  { nome: "chorao-lago", cx: [4.6, 5, 4], luz: "rua", nova: ({ t }) => <ChoraoLago t={t} /> },
  { nome: "balcao-padaria", cx: [2.3, 1.4, 0.9], nova: () => <BalcaoPadaria /> },
  { nome: "forno-lenha", cx: [2.1, 2.2, 1.8], nova: ({ t }) => <FornoLenha abre={1} fogo={1} t={t} /> },
  { nome: "cesto-pao", cx: [0.65, 0.5, 0.45], nova: () => <CestoPao /> },
  { nome: "maleta-medico", cx: [0.42, 0.32, 0.26], nova: () => <MaletaMedico abre={0.8} /> },
  { nome: "estetoscopio", cx: [0.52, 0.42, 0.4], c: [0.03, 0.15, 0], nova: () => <><Estetoscopio modo="solto" p={[0.15, 0, 0.17]} /><group position={[-0.1, 0.375, -0.2]}><Torno pts={[[0, -0.17], [0.12, -0.15], [0.112, -0.05], [0.105, 0], [0.105, 0.05], [0, 0.06]]} rd={0.02} p={[0, 0, 0.11]} m="algodao" c="#e9dcc6" /><Torno pts={[[0, -0.375], [0.106, -0.375], [0.112, -0.2], [0.105, -0.1], [0.075, -0.058], [0, -0.04]]} rd={0.03} s={[1.75, 1, 1]} p={[0, 0, 0.11]} m="algodao" c="#f3ece0" /><Estetoscopio modo="colar" /></group></> },
  { nome: "planta-vizinha", cx: [0.95, 1.36, 0.9], nova: ({ t }) => <PlantaVizinha t={t} /> },
  { nome: "mesinha-medico", cx: [0.46, 0.66, 0.46], c: [0, 0.38, 0], nova: ({ t }) => <MesinhaMedico t={t} /> },
];
void React;
