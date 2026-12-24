import React from "react";
import type { Peca } from "../Bancada";
import type { Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM } from "../../v4/malha";
import { Caixa } from "../formas";
import { Geladeira, Pinguim, Pudim, PuxadorSolto } from "./geladeira";
import { LuzCozinha } from "./luz";

/** o desenho velho (tp7/casa7.tsx, `Cozinha7`), na origem da peça */
const Velha: React.FC = () => <><Cx s={[0.78, 1.72, 0.62]} p={[0, 0.88, 0]} c="#9adfc8" rd={0.09} mk="body" /><Cx s={[0.79, 0.02, 0.02]} p={[0, 1.22, 0.315]} c="#5fae98" rd={0.004} noOl /><Seg a={[-0.3, 1.32, 0.35]} b={[-0.3, 1.6, 0.35]} r={0.018} c="#e6eefa" /><Seg a={[-0.3, 0.9, 0.35]} b={[-0.3, 1.14, 0.35]} r={0.018} c="#e6eefa" />{([[0.06, 1.46, 0.05], [-0.03, 1.0, -0.08], [0.18, 0.74, 0.1]] as const).map(([x, y, r], k) => <group key={k} position={[x, y, 0.322]} rotation={[0, 0, r]}><Cx s={[0.3, 0.22, 0.002]} p={[0, 0, 0]} c={["#fffdf4", "#eaf6ff", "#fff0f4"][k]} noOl /><TM geo={GEO.sphL} c={["#e8604f", "#4d78d8", "#48a96a"][k]} p={[0, 0.095, 0.01]} s={[0.04, 0.04, 0.02]} ol={0.6} /></group>)}</>;
const N = (a: Partial<React.ComponentProps<typeof Geladeira>> = {}) => { const C: React.FC<{ t: number }> = ({ t }) => <Geladeira t={t} {...a} />; return C; };
export const PECAS: Peca[] = [
  { nome: "geladeira", cx: [0.78, 1.95, 0.62], c: [0, 0.98, 0], ry: -0.42, alto: 0.14, nova: N(), hoje: Velha },
  { nome: "geladeira-aberta", cx: [1.1, 1.9, 0.9], c: [0.08, 0.92, 0.1], ry: -0.3, alto: 0.12, nova: N({ abre: 0.8, abreCong: 0.62 }), hoje: Velha },
  { nome: "gel-puxador", cx: [0.24, 0.42, 0.1], c: [-0.24, 1.06, 0.32], ry: -0.35, alto: 0.1, nova: N() },
  { nome: "gel-torto", cx: [0.24, 0.42, 0.1], c: [-0.24, 1.06, 0.32], ry: -0.35, alto: 0.1, nova: N({ pux: 0.6 }) },
  { nome: "gel-sem", cx: [0.24, 0.42, 0.1], c: [-0.24, 1.06, 0.32], ry: -0.35, alto: 0.1, nova: N({ pux: null }) },
  { nome: "puxador", cx: [0.08, 0.34, 0.06], nova: () => <PuxadorSolto p={[0, 0.17, 0]} /> },
  { nome: "gel-pe", cx: [0.4, 0.3, 0.2], c: [-0.26, 0.13, 0.24], ry: -0.55, alto: 0.12, nova: N() },
  { nome: "gel-topo", cx: [0.6, 0.42, 0.4], c: [-0.02, 1.78, 0.1], ry: -0.3, alto: 0.12, nova: N() },
  { nome: "gel-papel", cx: [0.6, 0.5, 0.2], c: [0.1, 0.98, 0.32], ry: 0.3, alto: 0.05, nova: N() },
  { nome: "gel-lado", cx: [0.4, 0.7, 0.62], c: [0.3, 1.25, 0.2], ry: 1.1, alto: 0.1, nova: N() },
  { nome: "gel-esq", cx: [0.3, 0.8, 0.5], c: [-0.36, 1.0, 0.1], ry: -0.95, alto: 0.06, nova: N() },
  { nome: "gel-dentro", cx: [0.7, 0.7, 0.4], c: [0, 0.72, 0.1], ry: -0.12, alto: 0.1, nova: N({ abre: 0.95 }) },
  { nome: "pudim", cx: [0.24, 0.1, 0.24], nova: () => <Pudim ry={0.4} /> },
  { nome: "pinguim", cx: [0.15, 0.24, 0.15], nova: () => <Pinguim /> },
];
/** a geladeira no canto dela, com a luz do filme: ALVO=src/pecas/cozinha/bancada-geladeira.tsx ver.sh noite,dia,meio,aberta,perto folha.jpg */
const CENAS: Record<string, { p: V3; l: V3; fov: number; dia?: number; abre?: number; cong?: number }> = {
  noite: { p: [0.5, 1.2, 1.5], l: [1.78, 0.98, -1.4], fov: 38 }, dia: { p: [0.5, 1.2, 1.5], l: [1.78, 0.98, -1.4], fov: 38, dia: 1 }, meio: { p: [0.72, 1.12, 0.55], l: [1.8, 1.1, -1.35], fov: 34 }, perto: { p: [1.32, 1.12, -0.35], l: [1.78, 1.04, -1.25], fov: 34 }, aberta: { p: [0.9, 1.22, 1.0], l: [2.0, 0.92, -1.4], fov: 42, abre: 0.84, cong: 0 }, cong: { p: [1.1, 1.62, 0.1], l: [1.95, 1.44, -1.4], fov: 36, cong: 0.8 },
};
export const estudio = (ids: string[]) => ids.map((id) => { const q = CENAS[id]; if (!q) throw new Error(`não há cena ${id}: ${Object.keys(CENAS).join(" ")}`); const alvo: V3 = [1.9, 0.95, -1.4]; return { id, s: (): Saida => ({ arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.02 }, foco: q.l, faixa: 1.6, boke: 0.8, ao: 0.6, luz: <LuzCozinha alvo={alvo} r={1.9} dia={q.dia ?? 0} />, nos: <><Caixa s={[5.2, 0.1, 6]} p={[0, -0.05, 0.8]} m="granilite" c="#d9a58a" /><Caixa s={[5.2, 1.9, 0.1]} p={[0, 1.82, -1.95]} m="parede" c="#7d92e4" /><Caixa s={[5.2, 0.88, 0.1]} p={[0, 0.44, -1.945]} m="madeiraPintada" c="#f7e6cc" /><Caixa s={[0.1, 2.7, 6]} p={[2.65, 1.35, 0.8]} m="parede" c="#7d92e4" /><Caixa s={[2.28, 0.05, 0.56]} p={[0.1, 0.8, -1.63]} m="madeira" c="#c8794a" /><Caixa s={[2.2, 0.76, 0.5]} p={[0.1, 0.39, -1.63]} m="madeiraPintada" c="#f7ead8" /><Geladeira p={[1.98, 0, -1.56]} t={0.4} abre={q.abre} abreCong={q.cong} /></> }) }; });
