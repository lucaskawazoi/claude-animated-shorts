// A mesa e as cadeiras da cozinha na bancada. `hoje` = o desenho velho (`MesaJantar`, `CadeiraC` e `Jogo` de `src/tp7/casa7.tsx`; copiados aqui: a peça não importa filme; o velho da mesa inteira está nas fotos de `arte-primeiro/pecas/cozinha`).
import React from "react";
import type { Peca } from "../Bancada";
import { LUGAR, Quem } from "./planta";
import { Cx, chaoM } from "../../v4/mundo";
import { Seg, desenho } from "../../v4/malha";
import { CadeiraCozinha, CestaPao, JogoAmericano, MesaCozinha, MesaNua, PaoFrances } from "./mesa";

const Velha: React.FC<{ q: Quem; livros?: boolean }> = ({ q, livros }) => <group position={[0, 0, -0.05]}>{[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[k * 0.17, 0, 0.16]} b={[k * 0.17, 0.3, 0.16]} r={0.02} c="#a8623a" /><Seg a={[k * 0.18, 0, -0.17]} b={[k * 0.17, 0.92, -0.22]} r={0.02} c="#a8623a" /></React.Fragment>)}<Cx s={[0.42, 0.045, 0.4]} p={[0, 0.32, 0]} c={LUGAR[q].c} rd={0.018} mk="body" />{[0.56, 0.72, 0.87].map((y) => <Cx key={y} s={[0.36, 0.07, 0.024]} p={[0, y, -0.2]} c="#c8794a" rd={0.01} ol={0.8} />)}{livros ? <>{[["#4d78d8", 0.1], ["#e8604f", -0.15], ["#48a96a", 0.05]].map(([c, r], i) => <Cx key={i} s={[0.32, 0.055, 0.27]} p={[0, 0.372 + 0.057 * i, 0]} r={[0, r as number, 0]} c={c as string} rd={0.01} mk="body" ol={0.8} />)}</> : null}</group>;
const jogoV = (c: string) => desenho(`c7-jogo-${c}`, 0.52, 0.4, 700, (g) => { g.fillStyle = c; g.fillRect(-0.26, -0.2, 0.52, 0.4); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 0.006; g.setLineDash([0.02, 0.014]); g.strokeRect(-0.24, -0.18, 0.48, 0.36); g.setLineDash([]); });
/** traz a cadeira do lugar dela para o meio da bancada, de frente */
const Aqui: React.FC<{ q: Quem; children: React.ReactNode }> = ({ q, children }) => { const L = LUGAR[q]; return <group rotation={[0, -L.ry, 0]}><group position={[-L.x, 0, -L.z]}>{children}</group></group>; };
const cad = (q: Quem, nome: string, ry: number, livros = false): Peca => ({ nome, cx: [0.46, 0.74, 0.5], c: [0, 0.45, -0.05], ry, nova: () => <Aqui q={q}><CadeiraCozinha q={q} livros={livros} /></Aqui>, hoje: () => <Velha q={q} livros={livros} /> });
const Jogos: React.FC = () => <>{(["eu", "vo", "avo", "lia", "mae"] as Quem[]).map((q, i) => { const L = LUGAR[q], x = [-0.57, 0, 0.57, -0.3, 0.3][i], z = i < 3 ? -0.22 : 0.24; return <group key={q} position={[x, -0.52, z]}><group rotation={[0, -L.ry, 0]}><group position={[-L.prato[0], 0, -L.prato[2]]}><JogoAmericano q={q} /></group></group></group>; })}</>;
export const PECAS: Peca[] = [
  { nome: "mesajantar", cx: [2.16, 0.9, 1.7], c: [0, 0.45, 0], ry: 0.35, alto: 0.42, luz: "noite", nova: ({ t }) => <MesaCozinha t={t} /> },
  { nome: "mesanua", cx: [2.16, 0.53, 1.1], ry: 0.35, alto: 0.5, nova: () => <MesaNua /> },
  { nome: "mesagaveta", cx: [0.3, 0.3, 0.42], c: [-1.0, 0.42, 0.03], ry: -1.0, alto: 0.16, nova: () => <MesaNua /> },
  { nome: "mesaposta", cx: [0.62, 0.3, 0.4], c: [0.02, 0.56, 0.12], ry: 0.3, alto: 0.6, luz: "noite", nova: ({ t }) => <MesaCozinha t={t} semCadeira={["mae"]} /> },
  { nome: "mesaraio", cx: [0.34, 0.26, 0.2], c: [-0.42, 0.42, 0.5], ry: -0.25, alto: 0.02, nova: () => <group rotation={[0, Math.PI, 0]}><MesaNua /></group> },
  cad("eu", "cadeiraeu", 0.55), cad("vo", "cadeiravo", 0.55), cad("avo", "cadeiraavo", -0.5), cad("lia", "cadeiralia", 0.55, true), cad("mae", "cadeiramae", 0.5),
  { nome: "cadeiramaecostas", cx: [0.46, 0.74, 0.5], c: [0, 0.52, 0.05], ry: 0.4, nova: () => <group rotation={[0, Math.PI, 0]}><Aqui q="mae"><CadeiraCozinha q="mae" /></Aqui></group>, hoje: () => <group rotation={[0, Math.PI, 0]}><Velha q="mae" /></group> },
  { nome: "jogos", cx: [1.7, 0.06, 0.9], ry: 0.2, alto: 0.75, nova: () => <Jogos />, hoje: () => <>{(["eu", "vo", "avo", "lia", "mae"] as Quem[]).map((q, i) => <mesh key={q} position={[[-0.57, 0, 0.57, -0.3, 0.3][i], 0.002, i < 3 ? -0.22 : 0.24]} rotation={[-Math.PI / 2, 0, 0]} material={chaoM("#ffffff", jogoV(LUGAR[q].c))} receiveShadow><planeGeometry args={[0.52, 0.4]} /></mesh>)}</> },
  { nome: "cestapao", cx: [0.36, 0.13, 0.28], ry: 0.35, alto: 0.55, nova: () => <><CestaPao /><PaoFrances p={[0.27, 0, 0.12]} r={[0, 0.5, 0]} i={2} /><PaoFrances p={[-0.26, 0, 0.14]} r={[0, -0.7, 0]} i={1} meio /></> },
];
