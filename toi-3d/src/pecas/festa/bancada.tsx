import React from "react";
import * as THREE from "three";
import type { Peca } from "../Bancada";
import { NaMao } from "../arte";
import { Balao, Baloes, Bandeiras, Bandeirolas, Chapeu, Confete, Copo, Corneta, Enfeites, Linha, PanoVento, Toldo } from "./festa";
import { P } from "../formas";
const PI = Math.PI;
/** conta os triângulos da peça (sai no recado do estúdio) */
const Conta: React.FC<{ q: string; children: React.ReactNode }> = ({ q, children }) => { const r = React.useRef<THREE.Group>(null); React.useLayoutEffect(() => { let n = 0, d = 0; r.current?.traverse((o: any) => { if (!o.isMesh) return; const g = o.geometry as THREE.BufferGeometry, k = g.index ? g.index.count / 3 : (g.attributes.position?.count ?? 0) / 3; n += k * (o.isInstancedMesh ? o.count : 1); d++; }); console.log(`>> tri ${q}: ${Math.round(n)} em ${d}`); }); return <group ref={r}>{children}</group>; };
const L1: Linha[] = [{ a: [-1.5, 1.05, 0], b: [1.5, 1.1, 0], n: 7, barriga: 0.16 }, { a: [-1.5, 0.62, -0.5], b: [1.5, 0.55, -0.5], n: 7, barriga: 0.14 }], Fio: React.FC = () => <>{L1.map((l, k) => <P key={k} geo={new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 15 }, (_, i) => { const u = i / 14; return new THREE.Vector3(l.a[0] + (l.b[0] - l.a[0]) * u, l.a[1] + (l.b[1] - l.a[1]) * u - 4 * l.barriga! * u * (1 - u), l.a[2]); })), 60, 0.006, 6)} m="corda" c="#fff6df" />)}</>;
const Band = () => <><Bandeiras L={L1} t={0.6} cam={[0, 1, 9]} s={0.32} /><Fio /></>, Bol = () => <Baloes p={[0, 0, 0]} t={0.4} />, Tol = () => <Toldo p={[0, 0.62, 0.7]} s={[1.75, 1.7, 1.28]} t={0.4} bate={0.16} />, Pan = () => <><PanoVento a={[-1.75, 1.45, 0]} b={[-0.75, 1.45, 0]} h={1.2} t={0.7} est="xadrez" /><PanoVento a={[-0.55, 1.45, 0]} b={[0.45, 1.45, 0]} h={1.1} t={0.7} est="bola" /><PanoVento a={[0.65, 1.45, 0]} b={[1.75, 1.45, 0]} h={1.0} t={0.7} est="flor" /></>;
/** `t0..t2` = um chapéu de cada cor de frente; `boca` = deitado, com o avesso à vista; `mao` = com o contorno de coisa segurada */
export const PECAS: Peca[] = [
  { nome: "chapeu0", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: 0.2, alto: 0.12, hoje: () => <Chapeu cor={0} />, nova: () => <Chapeu cor={0} /> },
  { nome: "chapeu1", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: 0.1, alto: 0.12, hoje: () => <Chapeu cor={1} />, nova: () => <Chapeu cor={1} /> },
  { nome: "chapeu2", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: -0.1, alto: 0.12, hoje: () => <Chapeu cor={2} />, nova: () => <Chapeu cor={2} /> },
  { nome: "chapeu-emenda", cx: [0.24, 0.2, 0.24], c: [-0.06, 0.12, 0.08], ry: -0.75, alto: 0.1, nova: () => <Chapeu cor={0} /> },
  { nome: "chapeu-boca", cx: [0.42, 0.4, 0.42], c: [0, 0.18, 0.1], ry: 0.35, alto: 0.25, nova: () => <Chapeu cor={0} p={[0, 0.17, 0.2]} r={[-PI / 2 - 0.33, 0, 0]} /> },
  { nome: "chapeus", cx: [0.85, 0.6, 0.5], c: [0, 0.27, 0], ry: 0.1, alto: 0.25, hoje: () => <><Chapeu p={[-0.42, 0, 0]} cor={0} /><Chapeu p={[0, 0, -0.1]} cor={1} /><Chapeu p={[0.42, 0, 0]} cor={2} /></>, nova: () => <><Chapeu p={[-0.42, 0, 0]} cor={0} /><Chapeu p={[0, 0, -0.1]} cor={1} /><Chapeu p={[0.42, 0, 0]} cor={2} /></> },
  { nome: "chapeu-mao", cx: [0.42, 0.42, 0.3], c: [0, 0.07, 0], ry: 0.1, alto: 0.1, parede: true, nova: () => <NaMao><Chapeu p={[-0.18, 0, 0]} s={0.4} cor={0} elastico /><Corneta p={[0.12, 0.1, 0]} s={0.4} r={[0, 0.9, 0]} cor={0} abre={0.55} /><Corneta p={[0.12, -0.1, 0]} s={0.4} r={[0, 0.9, 0]} cor={2} /></NaMao> },
  { nome: "cornetas", cx: [0.27, 0.2, 0.25], c: [0.0, 0.06, 0.0], ry: 0.0, alto: 0.42, nova: () => <><Corneta p={[-0.21, 0.02, 0.13]} r={[0, 1.2, 0]} cor={0} abre={0} /><Corneta p={[-0.2, 0.045, -0.0]} r={[-0.04, PI / 2 - 0.1, 0]} cor={1} abre={0.55} /><Corneta p={[-0.22, 0.09, -0.13]} r={[-0.05, PI / 2 - 0.03, 0]} cor={2} abre={1} /><Corneta p={[0.05, 0.02, 0.12]} r={[0, PI / 2 + 0.5, 0]} cor={2} abre={0} /></> },
  { nome: "corneta0", cx: [0.09, 0.08, 0.09], c: [0.045, 0.035, 0], ry: 0.1, alto: 0.35, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2 - 0.35, 0]} cor={0} /> },
  { nome: "corneta1", cx: [0.09, 0.08, 0.09], c: [0.045, 0.035, 0], ry: 0.1, alto: 0.35, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2 - 0.35, 0]} cor={1} /> },
  { nome: "p-rolo", cx: [0.07, 0.06, 0.05], c: [0.06, 0.05, 0], ry: 0.0, alto: 0.12, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2, 0]} cor={0} /> },
  { nome: "p-dentes", cx: [0.035, 0.03, 0.035], c: [-0.022, 0.028, 0], ry: -0.35, alto: 0.55, nova: () => <Corneta p={[-0.04, 0.02, 0]} r={[0, PI / 2, 0]} cor={0} /> },
  { nome: "p-lingua", cx: [0.1, 0.05, 0.05], c: [0.14, 0.03, 0], ry: 0.1, alto: 0.5, nova: () => <Corneta p={[0, 0.035, 0]} r={[-0.05, PI / 2, 0]} cor={0} abre={0.8} /> },
  { nome: "p-pena", cx: [0.09, 0.07, 0.06], c: [0.4, 0.05, 0], ry: 0.1, alto: 0.4, nova: () => <Corneta p={[0, 0.06, 0]} r={[-0.05, PI / 2, 0]} cor={2} abre={1} /> },
  { nome: "p-brigadeiro", cx: [0.1, 0.09, 0.05], c: [0.075, 0.045, 0.165], ry: 0.4, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-durex", cx: [0.12, 0.09, 0.05], c: [0.165, 0.045, 0.08], ry: 1.1, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-grampo", cx: [0.1, 0.09, 0.05], c: [-0.155, 0.05, 0.1], ry: -0.95, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-no", cx: [0.06, 0.06, 0.05], c: [-0.185, 0.028, 0.01], ry: -1.3, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-pom0", cx: [0.17, 0.17, 0.1], c: [0, 0.48, 0], ry: 0.2, alto: 0.05, nova: () => <Chapeu cor={0} /> },
  { nome: "p-pom1", cx: [0.17, 0.17, 0.1], c: [0, 0.48, 0], ry: 0.2, alto: 0.05, nova: () => <Chapeu cor={1} /> },
  { nome: "p-poca", cx: [0.24, 0.2, 0.1], c: [-0.04, 0.1, 0.15], ry: -0.3, alto: 0.12, nova: () => <Chapeu cor={1} /> },
  { nome: "p-estrela", cx: [0.24, 0.2, 0.1], c: [0.02, 0.15, 0.13], ry: 0.15, alto: 0.12, nova: () => <Chapeu cor={2} /> },
  { nome: "bandeiras", cx: [1.5, 1.0, 0.6], c: [0, 0.7, -0.1], ry: 0.15, alto: 0.03, luz: "rua", hoje: Band, nova: () => <Conta q="bandeiras"><Band /></Conta> },
  { nome: "p-band", cx: [0.5, 0.42, 0.1], c: [-0.43, 0.72, 0], ry: 0.2, alto: 0.0, luz: "rua", nova: Band },
  { nome: "bandeirolas", cx: [1.0, 0.5, 0.2], c: [0, 0.42, 0], ry: 0.2, alto: 0.02, hoje: () => <Bandeirolas a={[-0.9, 0.7, 0]} b={[0.9, 0.74, 0]} n={7} t={1} />, nova: () => <Bandeirolas a={[-0.9, 0.7, 0]} b={[0.9, 0.74, 0]} n={7} t={1} /> },
  { nome: "enfeites", cx: [1.5, 0.9, 0.6], c: [-1.65, 1.95, -1.55], ry: 0.15, alto: 0.02, hoje: () => <Enfeites t={0.4} />, nova: () => <Conta q="enfeites"><Enfeites t={0.4} /></Conta> },
  { nome: "baloes", cx: [1.0, 1.5, 0.9], c: [0, 2.25, 0], ry: 0.3, alto: 0.04, hoje: Bol, nova: () => <Conta q="baloes"><Bol /></Conta> },
  { nome: "p-baloes", cx: [0.75, 0.75, 0.6], c: [0, 2.7, 0], ry: 0.3, alto: 0.0, nova: Bol },
  { nome: "p-peso", cx: [0.32, 0.3, 0.32], c: [0, 0.15, 0], ry: 0.5, alto: 0.35, nova: Bol },
  { nome: "balao", cx: [0.6, 0.5, 0.3], c: [0, 0.42, 0], ry: 0, alto: 0.05, nova: () => <><Balao p={[-0.22, 0.5, 0]} s={0.4} c="#ff5f6d" ate={[-0.2, 0, 0]} k={0.4} /><Balao p={[0.16, 0.42, 0.05]} s={0.28} c="#4fb4ff" murcha ate={[0.1, 0, 0.1]} r={[0.1, 0.5, 0.25]} /></> },
  { nome: "p-umbigo", cx: [0.14, 0.13, 0.1], c: [0, 0.3, 0], ry: 0.2, alto: 0.0, nova: () => <Balao p={[0, 0.5, 0]} s={0.4} c="#ffd23f" ate={[0, 0, 0]} /> },
  { nome: "copo-festa", cx: [0.13, 0.14, 0.13], c: [0, 0.07, 0], ry: 0.3, alto: 0.42, hoje: () => <Copo />, nova: () => <Conta q="copo"><Copo /></Conta> },
  { nome: "copos", cx: [0.27, 0.14, 0.2], c: [0, 0.06, 0], ry: 0.1, alto: 0.5, nova: () => <><Copo p={[-0.12, 0, 0]} r={[0, 0.4, 0]} /><Copo p={[0.02, 0.055, 0.06]} r={[0.2, 0.3, PI / 2 + 0.1]} /><NaMao><Copo p={[0.17, 0, -0.02]} r={[0, -1.1, 0]} /></NaMao></> },
  { nome: "p-batom", cx: [0.075, 0.06, 0.05], c: [0.02, 0.112, 0.045], ry: 0.45, alto: 0.42, nova: () => <Copo /> },
  { nome: "toldo-festa", cx: [1.5, 0.8, 1.3], c: [0, 0.5, 0.1], ry: 0.45, alto: 0.5, luz: "rua", hoje: Tol, nova: () => <Conta q="toldo"><Tol /></Conta> },
  { nome: "p-toldo", cx: [0.6, 0.4, 0.5], c: [0.3, 0.55, 0.05], ry: 0.35, alto: 0.6, luz: "rua", nova: Tol },
  { nome: "toldo-frente", cx: [1.1, 0.5, 0.4], c: [0, 0.6, 0.7], ry: 0.25, alto: 0.1, luz: "rua", nova: Tol },
  { nome: "panos", cx: [2.2, 1.35, 0.5], c: [0, 0.85, 0], ry: 0.2, alto: 0.05, luz: "rua", hoje: Pan, nova: () => <Conta q="panos"><Pan /></Conta> },
  { nome: "p-pano", cx: [0.75, 0.6, 0.3], c: [-0.95, 0.95, 0], ry: 0.25, alto: 0.05, luz: "rua", nova: Pan },
  { nome: "confete", cx: [0.62, 0.1, 0.5], c: [0, 0.0, 0], ry: 0.2, alto: 0.6, nova: () => <Conta q="confete"><Confete n={320} r={0.9} t={0.4} /></Conta> },
  { nome: "p-confete", cx: [0.16, 0.05, 0.14], c: [0.05, 0.0, 0.1], ry: 0.2, alto: 0.5, nova: () => <Confete n={320} r={0.9} t={0.4} /> },
  { nome: "conta-chapeu", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: 0.2, alto: 0.12, nova: () => <Conta q="chapeu0"><Chapeu cor={0} /></Conta> },
];
