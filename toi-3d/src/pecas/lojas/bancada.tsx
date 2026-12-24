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
import { CaminhaoBombeiro } from "./bombeiro";
import { CabideBombeiro, CanecaBombeiro, MesaTelefone, PosteDescer, Quartel, SinoAlarme } from "./quartel";
import { BalcaoPadaria, CestoPao, FornoLenha } from "./padaria";
import { ApitoVigia, BaldeVigia, BaralhoCaixa, BilheteVigia, CartaVigia, ChapeuFesta, CornetaVigia, LanternaBici, LequeVigia, MonteVigia, PlacarPedras } from "./vigia";
import { Caixa } from "../formas";
/** mesinha baixa do vigia, só para a foto: tampo em y = 0,2 */
const Mesinha: React.FC<{ w?: number; d?: number }> = ({ w = 0.52, d = 0.36 }) => <group position={[0, 0.2, 0]}>{[-1, 0, 1].map((k) => <Caixa key={k} s={[w, 0.022, d / 3 - 0.003]} rd={0.004} torta={0.1} p={[0.003 * k, -0.011, (k * d) / 3]} m="madeira" c={["#b9713f", "#c57c46", "#b06a3a"][k + 1]} o={{ sem: 0.3 * k + 0.4 }} />)}{[-1, 1].map((k) => <Caixa key={k} s={[0.03, 0.18, d - 0.04]} rd={0.004} p={[k * (w / 2 - 0.05), -0.112, 0]} m="madeira" c="#9c5c34" />)}</group>;
import { Estetoscopio, MaletaMedico, MesinhaMedico, PlantaVizinha } from "./medico";
import { Torno } from "../formas";
import { BatenteCozinha, RISCO } from "./batente";
import { BolaCaida, Casquinha, VitrineSorvete } from "./sorveteria";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
const PI2 = Math.PI / 2;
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
  { nome: "caminhao-bombeiro", cx: [2.2, 2.6, 5.6], luz: "rua", nova: () => <CaminhaoBombeiro luzes={0.6} vira={0.35} /> },
  { nome: "carta-vigia", cx: [0.29, 0.1, 0.02], c: [0, 0.205, 0], ry: 0.12, alto: 0.1, parede: true, nova: () => <>{[0, 1, 2, 3, 6].map((k, i) => <CartaVigia key={k} vira={i !== 4} k={k} dobra={i === 3 ? 0.5 : 0} p={[-0.21 + 0.092 * i + (i > 2 ? 0.03 : 0), 0.3 + 0.004 * (i % 2), 0.004]} r={[0, 0, 0.04 * ((i % 3) - 1)]} />)}<LequeVigia n={7} vira p={[-0.15, 0.115, 0.03]} /><LequeVigia n={7} vira cai={0.45} p={[0.03, 0.125, 0.07]} /><LequeVigia n={6} abre={0.7} p={[0.2, 0.11, 0.03]} /></> },
  { nome: "mao-vigia", cx: [0.32, 0.1, 0.1], c: [-0.03, 0.21, 0], alto: 0.62, nova: () => <><Mesinha /><group position={[0, 0.2, 0]}><LequeVigia n={6} vira p={[0.06, 0.007, 0.15]} r={[-PI2, 0, 0.1]} /><MonteVigia p={[-0.055, 0, 0.02]} r={[0, 0.12, 0]} /><BaralhoCaixa p={[-0.175, 0, 0.06]} r={[0, 0.35, 0]} /><ChapeuFesta p={[-0.13, 0, -0.1]} /><BilheteVigia abre={0.93} p={[0.045, 0.003, -0.09]} r={[-PI2, 0, -0.25]} /><BilheteVigia abre={0} p={[0.2, 0.001, -0.1]} r={[-PI2, 0, 0.3]} /><CartaVigia vira k={8} p={[0.205, 0.0015, 0.05]} r={[-PI2, 0, -0.3]} /></group></> },
  { nome: "balde-vigia", cx: [0.42, 0.1, 0.1], c: [0.05, 0.22, 0], ry: 0.35, alto: 0.6, nova: ({ t }) => <><BaldeVigia t={t + 2} p={[-0.08, 0, 0.04]} r={[0, 0.42, 0]} /><BaldeVigia t={t} alca={0} p={[0.3, 0, -0.16]} r={[0, -1.5, 0]} /></> },
  { nome: "chao-vigia", cx: [0.4, 0.06, 0.1], c: [-0.01, 0.02, 0], alto: 0.6, ry: 0.25, nova: () => <PlacarPedras /> },
  { nome: "metal-vigia", cx: [0.36, 0.1, 0.1], c: [0, 0.23, 0], alto: 0.5, nova: () => <><Mesinha w={0.62} d={0.42} /><group position={[0, 0.2, 0]}><group position={[-0.1, 0, -0.04]} rotation={[0, PI2 * 2 - 0.45, 0]}><CornetaVigia mesa p={[0, 0.045, 0]} r={[0.154, 0, PI2]} /></group><LanternaBici aceso={1} p={[0.21, 0.0835, -0.06]} r={[0, PI2 * 2 - 0.3, 0]} /><ApitoVigia p={[0.12, 0.0125, 0.085]} r={[0, 0.25, 0]} /></group></> },
  { nome: "maleta-medico", cx: [0.42, 0.32, 0.26], nova: () => <MaletaMedico abre={0.8} /> },
  { nome: "estetoscopio-lojas", cx: [0.52, 0.42, 0.4], c: [0.03, 0.15, 0], nova: () => <><Estetoscopio modo="solto" p={[0.15, 0, 0.17]} /><group position={[-0.1, 0.375, -0.2]}><Torno pts={[[0, -0.17], [0.12, -0.15], [0.112, -0.05], [0.105, 0], [0.105, 0.05], [0, 0.06]]} rd={0.02} p={[0, 0, 0.11]} m="algodao" c="#e9dcc6" /><Torno pts={[[0, -0.375], [0.106, -0.375], [0.112, -0.2], [0.105, -0.1], [0.075, -0.058], [0, -0.04]]} rd={0.03} s={[1.75, 1, 1]} p={[0, 0, 0.11]} m="algodao" c="#f3ece0" /><Estetoscopio modo="colar" /></group></> },
  { nome: "planta-vizinha", cx: [0.95, 1.36, 0.9], nova: ({ t }) => <PlantaVizinha t={t} /> },
  { nome: "mesinha-medico", cx: [0.46, 0.66, 0.46], c: [0, 0.38, 0], nova: ({ t }) => <MesinhaMedico t={t} /> },
  { nome: "casquinha", cx: [0.3, 0.27, 0.1], nova: () => <><Casquinha p={[-0.11, 0, 0]} /><Casquinha p={[0, 0, 0]} sabores={["chocolate", "creme"]} derrete={0.75} r={[0, 1.2, 0]} /><Casquinha p={[0.1, 0, 0.01]} sabores={["morango"]} semBola r={[0, 0, -0.06]} /></> },
  { nome: "bola-caida", cx: [0.72, 0.13, 0.26], nova: () => <><BolaCaida p={[-0.24, 0, 0]} u={0} /><BolaCaida u={0.45} p={[0.02, 0, 0]} /><BolaCaida u={1} p={[0.3, 0, 0]} sabor="morango" /></> },
  { nome: "vitrine-sorvete", cx: [2.2, 1.35, 0.85], nova: () => <VitrineSorvete /> },
  { nome: "poste-descer", cx: [2, 5.8, 2], c: [0, 2.6, 0], alto: 0.1, nova: () => <PosteDescer /> },
  { nome: "mesa-telefone", cx: [1.3, 0.85, 1.3], alto: 0.55, nova: ({ t }) => <MesaTelefone t={t} toca={0} /> },
  { nome: "caneca-bombeiro", cx: [0.18, 0.11, 0.12], nova: () => <CanecaBombeiro r={[0, -0.7, 0]} /> },
  { nome: "cabide-bombeiro", cx: [2.5, 2.1, 0.8], c: [0, 1.05, 0.4], ry: 0.3, alto: 0.12, parede: true, nova: () => <CabideBombeiro /> },
  { nome: "sino-alarme", cx: [0.7, 1.3, 0.4], c: [-0.05, -0.4, 0.2], ry: 0.6, alto: 0.05, parede: true, nova: ({ t }) => <SinoAlarme t={t} bate={0.4} /> },
  { nome: "batente-cozinha", cx: [1.5, 2.3, 0.3], c: [0, 1.15, 0], ry: 0.35, alto: 0.05, nova: () => <BatenteCozinha parede={[1.1, 1.1]} /> },
  { nome: "batente-risco", cx: [0.3, 0.34, 0.1], c: [RISCO[0] - 0.02, RISCO[1] + 0.05, RISCO[2]], ry: -0.2, alto: 0.03, nova: () => <BatenteCozinha parede={[1.1, 1.1]} novo={1} /> },
  { nome: "quartel", cx: [9, 4.8, 7], ry: -0.5, alto: 0.28, nova: ({ t }) => <Quartel t={t} sem={["frente", "esq", "teto", "fora"]} /> },
];
void React;
