import React from "react";
import type { Peca } from "../Bancada";
import { PI, V3 } from "../../v4/num";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { Ambiente } from "../luz";
import { Caixa } from "../formas";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM } from "../../v4/malha";
import { emis } from "../../v4/coisas";
import { Chaleira, CantoFogao, Fogao, PanelaGrande, Prateleira } from "./fogao";

// ---- o desenho velho (casa7.tsx, Cozinha7), com a origem trazida para o centro da peça ----
const PanelaV: React.FC<{ t: number }> = ({ t }) => <><TM geo={GEO.cyl} c="#c33a4c" p={[0, 0.13, 0]} s={[0.36, 0.24, 0.36]} /><TM geo={GEO.torF} c="#8f2438" p={[0, 0.25, 0]} r={[PI / 2, 0, 0]} s={[0.37, 0.37, 0.4]} ol={0.6} />{[-1, 1].map((k) => <TM key={k} geo={GEO.torF} c="#8f2438" p={[k * 0.2, 0.18, 0]} s={[0.09, 0.07, 0.3]} ol={0.7} />)}<group position={[0, 0.27 + 0.012 * Math.abs(Math.sin(t * 9)), 0]} rotation={[0, 0, 0.05 * Math.sin(t * 9)]}><TM geo={GEO.sphM} c="#d95a68" s={[0.35, 0.1, 0.35]} /><TM geo={GEO.sphL} c="#3b3560" p={[0, 0.06, 0]} s={0.055} ol={0.7} /></group></>;
const ChaleiraV: React.FC = () => <><TM geo={GEO.sphM} c="#4d78d8" p={[0, 0.1, 0]} s={[0.24, 0.2, 0.24]} /><TM geo={GEO.capo} c="#4d78d8" p={[0.14, 0.13, 0]} r={[0, 0, -0.9]} s={[0.045, 0.06, 0.045]} ol={0.8} /><TM geo={GEO.torF} c="#3b3560" p={[0, 0.2, 0]} s={[0.17, 0.17, 0.4]} ol={0.8} /></>;
const FogaoV: React.FC<{ t: number }> = ({ t }) => <><Cx s={[0.86, 0.8, 0.6]} p={[0, 0.4, 0]} c="#f2efe9" rd={0.04} mk="body" /><Cx s={[0.6, 0.36, 0.03]} p={[0, 0.36, 0.31]} c="#3b3560" rd={0.03} ol={0.8} /><mesh position={[0, 0.36, 0.328]} material={emis("#ff9a52")}><planeGeometry args={[0.44, 0.2]} /></mesh><Seg a={[-0.28, 0.6, 0.35]} b={[0.28, 0.6, 0.35]} r={0.015} c="#b3bdd8" />{[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.cyl} c="#e8604f" p={[-0.28 + 0.19 * i, 0.72, 0.32]} r={[PI / 2, 0, i]} s={[0.07, 0.03, 0.07]} ol={0.6} />)}<group position={[-0.18, 0.82, 0.02]}><PanelaV t={t} /></group><group position={[0.24, 0.82, -0.02]} rotation={[0, 0.5, 0]}><ChaleiraV /></group></>;
const PrateleiraV: React.FC<{ t: number }> = ({ t }) => <><Cx s={[1.1, 0.045, 0.24]} c="#c8794a" rd={0.012} />{([["#ff8d7d", 0.16], ["#8fe0c4", 0.2], ["#ffffff", 0.13], ["#a59bf0", 0.18], ["#e8604f", 0.15]] as [string, number][]).map(([c, h], i) => <group key={i} position={[-0.42 + i * 0.205, 0.025, 0]}><TM geo={GEO.cyl} c={c} p={[0, h / 2, 0]} s={[0.13, h, 0.13]} ol={0.8} /><TM geo={GEO.cyl} c="#a8623a" p={[0, h + 0.015, 0]} s={[0.11, 0.035, 0.11]} ol={0.7} /></group>)}{[0.24, 0.19, 0.15].map((d, i) => <group key={i} position={[-0.42 + i * 0.27, -0.24, -0.03]} rotation={[0, 0, 0.03 * Math.sin(t * 1.2 + i * 2)]}><Seg a={[0, 0.24, 0]} b={[0, 0.02, 0]} r={0.013} c="#3b3560" ol={0.7} /><TM geo={GEO.cyl} c={["#8f9abb", "#d9745a", "#b3bdd8"][i]} p={[0, -d / 2, 0]} r={[PI / 2, 0, 0]} s={[d, 0.06, d]} ol={0.8} /></group>)}</>;

export const PECAS: Peca[] = [
  { nome: "fogao", cx: [1.4, 1.28, 0.66], c: [-0.26, 0.62, 0], nova: ({ t }) => <Fogao t={t} />, hoje: ({ t }) => <FogaoV t={t} />, ry: 0.42, alto: 0.3 },
  { nome: "fogao-forno", cx: [0.6, 0.5, 0.3], c: [0, 0.42, 0.3], nova: ({ t }) => <Fogao t={t} />, hoje: ({ t }) => <FogaoV t={t} />, ry: 0.25, alto: 0.16 },
  { nome: "fogao-mesa", cx: [0.8, 0.2, 0.5], c: [0, 0.82, 0.0], nova: ({ t }) => <Fogao t={t} semPanela semChaleira />, hoje: ({ t }) => <FogaoV t={t} />, ry: 0.35, alto: 0.7 },
  { nome: "fogao-noite", cx: [1.4, 1.28, 0.66], c: [-0.26, 0.62, 0], nova: ({ t }) => <Fogao t={t} />, hoje: ({ t }) => <FogaoV t={t} />, ry: 0.42, alto: 0.3, luz: "noite" },
  { nome: "panela", cx: [0.47, 0.34, 0.36], nova: ({ t }) => <PanelaGrande t={t} />, hoje: ({ t }) => <PanelaV t={t} />, ry: 0.35, alto: 0.3 },
  { nome: "chaleira", cx: [0.32, 0.28, 0.24], nova: () => <Chaleira />, hoje: () => <ChaleiraV />, ry: 0.35, alto: 0.3 },
  { nome: "prateleira", cx: [1.12, 0.72, 0.26], c: [0, -0.12, 0], nova: ({ t }) => <Prateleira t={t} />, hoje: ({ t }) => <PrateleiraV t={t} />, ry: 0.35, alto: 0.12, parede: true },
  { nome: "potes", cx: [0.6, 0.24, 0.24], c: [-0.2, 0.1, 0], nova: ({ t }) => <Prateleira t={t} />, ry: 0.2, alto: 0.2 },
  { nome: "canto-fogao", cx: [1.6, 2.1, 0.7], c: [-1.75, 1.05, -1.55], nova: ({ t }) => <CantoFogao t={t} />, ry: 0.35, alto: 0.12, luz: "noite" },
];

// ---- no lugar, com a luz do jantar: ALVO=src/pecas/cozinha/bancada-fogao.tsx src/pecas/estudio/ver.sh canto,mesa <saida.jpg> (nome@segundos muda o tempo) ----
const CAM: Record<string, { p: V3; l: V3; fov: number; faixa?: number; q?: Partial<React.ComponentProps<typeof CantoFogao>> }> = {
  canto: { p: [-0.55, 1.4, 1.75], l: [-1.68, 1.08, -1.6], fov: 34, faixa: 4 }, mesa: { p: [-1.1, 1.42, -0.72], l: [-1.6, 0.82, -1.58], fov: 34 }, bocas: { p: [-1.35, 1.3, -0.95], l: [-1.55, 0.8, -1.6], fov: 34, q: { semPanela: true, semChaleira: true } }, forno: { p: [-1.28, 0.62, -0.3], l: [-1.6, 0.42, -1.28], fov: 32 }, botoes: { p: [-1.45, 0.86, -0.72], l: [-1.66, 0.71, -1.28], fov: 30 },
  panela: { p: [-1.5, 1.2, -0.72], l: [-1.8, 0.97, -1.52], fov: 30 }, chaleira: { p: [-0.98, 1.06, -0.9], l: [-1.38, 0.93, -1.53], fov: 26 }, prateleira: { p: [-1.45, 1.78, -0.2], l: [-1.68, 1.77, -1.77], fov: 42 }, potes: { p: [-1.75, 2.04, -1.02], l: [-1.82, 1.97, -1.77], fov: 34 }, penduradas: { p: [-1.6, 1.62, -0.95], l: [-1.82, 1.6, -1.77], fov: 34 }, alho: { p: [-1.0, 1.74, -1.1], l: [-1.25, 1.64, -1.72], fov: 32 }, botijao: { p: [-1.95, 0.78, -0.5], l: [-2.27, 0.37, -1.6], fov: 38 }, tampa: { p: [-1.3, 1.22, -0.9], l: [-1.5, 1.06, -1.85], fov: 34 },
};
export const estudio = (ids: string[]) => ids.map((x) => { const [id, s0] = x.split("@"), k = CAM[id], t = Number(s0 ?? 0.4); if (!k) throw new Error("câmeras: " + Object.keys(CAM).join(" ")); const A: V3 = [-1.6, 1.0, -1.5]; return { id: x, s: (): Saida => ({ arte: 2, cam: { p: k.p, l: k.l, fov: k.fov, near: 0.01 }, foco: k.l, faixa: k.faixa ?? 0.9, boke: 0.7, ao: 0.2, luz: <><hemisphereLight args={["#cfd2ff", "#a8708c", 1.12]} /><Dir dir={[0.32, 1, 0.75]} alvo={A} c="#ffdcae" i={1.75} r={1.5} far={12} sombra /><Dir dir={[-0.2, 0.6, -1]} alvo={A} c="#8fa2ff" i={0.55} /><pointLight position={[0, 1.7, -0.1]} color="#ffb877" intensity={1.5} distance={3.6} decay={1.4} /><Ambiente a="noite" /></>,
  nos: <><Caixa s={[4, 1.8, 0.1]} p={[-0.6, 1.78, -1.95]} m="parede" c="#7d92e4" /><Caixa s={[4, 0.88, 0.1]} p={[-0.6, 0.44, -1.948]} m="madeiraPintada" c="#fdeace" /><Caixa s={[4, 0.06, 0.05]} p={[-0.6, 0.88, -1.88]} m="madeiraPintada" c="#fff6ea" /><Caixa s={[0.1, 1.8, 5]} p={[-2.65, 1.78, 0]} m="parede" c="#7d92e4" /><Caixa s={[0.1, 0.88, 5]} p={[-2.648, 0.44, 0]} m="madeiraPintada" c="#fdeace" /><Caixa s={[6, 0.1, 6]} p={[-0.6, -0.05, 0.6]} m="ceramica" c="#d9745a" /><CantoFogao t={t} {...k.q} /></> }) }; });
