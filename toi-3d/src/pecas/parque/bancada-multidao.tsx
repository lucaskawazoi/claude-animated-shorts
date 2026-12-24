import React from "react";
import type { Peca } from "../Bancada";
import { Saida, Vivo } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { F, M } from "../../v4/atuar";
import type { Def } from "../../v4/atuar";
import { P0, both } from "../../v4/l1-util";
import { GEO, Seg, TM, desenho } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
import { V3 } from "../../v4/num";
import { MOTORISTA, PREFEITO } from "../../cidade/moradores";
import { comum } from "../../v4/gente-fila";
import { NaMao } from "../arte";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { Boina, Bolinha, Bolsa, Caixote, Carteira, Cartola, Chapeu, Escada, Peruca } from "./multidao";

const E = 0.56; // o tamanho da cabeça de adulto no filme
const O: V3 = [0, 0, 0];
const Na: React.FC<{ y: number; r?: V3; x?: number; children: React.ReactNode }> = ({ y, r = O, x = 0, children }) => <group position={[x, y, 0]} rotation={r} scale={E}><NaMao>{children}</NaMao></group>;
const PREF: Def = { ...PREFEITO, id: "prefeito5", kind: "pj", paint: "listras", top: "#9fc4ff", topD: "#5f86d8", legs: "#9fc4ff", hair: "nenhum", hood: false, cord: undefined } as Def;
const CALVO: Def = { ...MOTORISTA, id: "calvo5", hair: "nenhum", paint: undefined, top: "#c98a4a", topD: "#8a5a2a" } as Def;
const Gente: React.FC<{ d: Def; t: number; x?: number; ry?: number; topo: React.ReactNode }> = ({ d, t, x = 0, ry = 0.15, topo }) => <Vivo d={d} at={() => ({ p: P0(F.sorriso, { ...both(M.baixo, "solta") }), w: { pos: [x, 0, 0], ry } })} t={t} t0={0} cam={[1.2, 1.1, 3]} q={1024} semMola vida={0} cabeca={topo} />;
// ---- o de hoje, copiado para comparar ----
const xad = () => desenho("boina-xadrez", 1, 1, 300, (g) => { g.fillStyle = "#8a6a4a"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(250,226,180,0.5)"; for (let i = 0; i < 7; i++) { g.fillRect(-0.5 + i / 7, -0.5, 0.03, 1); g.fillRect(-0.5, -0.5 + i / 7, 1, 0.03); } });
const VCartola = () => <><TM geo={GEO.cyl} c="#2f2750" p={[0, 0.02, 0]} s={[1.02, 0.05, 1.02]} /><TM geo={GEO.cyl} c="#3b3264" p={[0, 0.3, 0]} s={[0.64, 0.56, 0.64]} /><TM geo={GEO.cyl} c="#ffd23f" p={[0, 0.1, 0]} s={[0.662, 0.11, 0.662]} noOl /></>;
const VPeruca = () => <><TM geo={GEO.sph} c="#6a3f22" p={[0, 0, -0.06]} s={[0.98, 0.52, 0.94]} />{[[-0.28, 0.02, 0.34, 0.7], [-0.02, 0.08, 0.42, 0.95], [0.26, 0.04, 0.36, 0.75]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#7d4c2a" : "#6a3f22"} p={[x, y, z]} r={[0.3, 0, -0.5]} s={[0.4 * k, 0.24 * k, 0.26]} />)}</>;
const VBoina = () => <><TM geo={GEO.sph} c="#ffffff" map={xad()} p={[0, 0.06, -0.04]} s={[1.08, 0.34, 1.06]} /><TM geo={GEO.sph} c="#6f5138" p={[0, -0.02, 0.44]} r={[0.25, 0, 0]} s={[0.66, 0.07, 0.42]} /><TM geo={GEO.sphL} c="#6f5138" p={[0, 0.24, -0.04]} s={0.09} /></>;
const VBolsa = () => <group position={[0, 0.42, 0]}><TM geo={GEO.torF} c="#a8232f" p={[0, -0.08, 0]} s={[0.2, 0.24, 0.6]} /><Cx s={[0.36, 0.25, 0.13]} p={[0, -0.29, 0]} c="#e23b4a" rd={0.05} mk="body" /><Cx s={[0.37, 0.1, 0.14]} p={[0, -0.21, 0]} c="#c22d3b" rd={0.04} mk="body" /><TM geo={GEO.sph} c="#ffd23f" p={[0, -0.26, 0.075]} s={0.055} /></group>;
const VEscada = () => <>{[-0.2, 0.2].map((x) => <Seg key={x} a={[x, 0, 0]} b={[x * 0.8 + 0.06, 1.95, 0]} r={0.032} c="#c98a4a" />)}{[0.25, 0.55, 0.85, 1.45, 1.72].map((y, i) => <Seg key={y} a={[-0.2 + 0.02 * i, y, 0]} b={[0.21, y + (i === 2 ? 0.09 : i === 3 ? -0.06 : 0), 0]} r={0.024} c="#e0a860" />)}</>;
const VPar = () => <><group position={[-0.62, 0.05, 0]} scale={E}><VCartola /></group><group position={[0, 0.16, 0]} scale={E}><VPeruca /></group><group position={[0.62, 0.08, 0]} scale={E}><VBoina /></group></>;
const G = (y: number): V3 => [0, y, 0];
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const MULTIDAO: Peca[] = [
  { nome: "cartola", cx: [0.6, 0.42, 0.5], c: G(0.18), ry: 0.3, alto: 0.2, nova: () => <Na y={0.02}><Cartola p={O} r={O} /></Na>, hoje: () => <Na y={0.02}><VCartola /></Na> },
  { nome: "cartola-dentro", cx: [0.6, 0.5, 0.5], c: G(0.3), ry: 0.2, alto: 0.1, nova: () => <Na y={0.42} r={[-1.95, 0, 0.2]}><Cartola p={O} r={O} /></Na> },
  { nome: "cartola-lado", cx: [0.6, 0.42, 0.5], c: G(0.18), ry: 1.25, alto: 0.5, nova: () => <Na y={0.02}><Cartola p={O} r={O} /></Na> },
  { nome: "peruca", cx: [0.62, 0.4, 0.6], c: G(0.2), ry: 0.3, alto: 0.16, nova: () => <Na y={0.215}><Peruca p={O} r={O} /></Na>, hoje: () => <Na y={0.18}><VPeruca /></Na> },
  { nome: "peruca-costas", cx: [0.62, 0.4, 0.6], c: G(0.2), ry: 3.6, alto: 0.25, nova: () => <Na y={0.215}><Peruca p={O} r={O} /></Na> },
  { nome: "peruca-dentro", cx: [0.62, 0.6, 0.6], c: G(0.36), ry: 0.1, alto: 0.05, nova: () => <Na y={0.4} r={[-1.5, 0, 0.2]}><Peruca p={O} r={O} /></Na> },
  { nome: "boina", cx: [0.64, 0.3, 0.7], c: G(0.1), ry: 0.4, alto: 0.35, nova: () => <Na y={0.09}><Boina p={O} r={O} /></Na>, hoje: () => <Na y={0.09}><VBoina /></Na> },
  { nome: "boina-dentro", cx: [0.64, 0.5, 0.6], c: G(0.3), ry: 0.1, alto: 0.05, nova: () => <Na y={0.32} r={[-1.5, 0, 0.1]}><Boina p={O} r={O} /></Na> },
  { nome: "na-cabeca", cx: [1.7, 1.0, 0.7], c: [0, 1.05, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <><Gente d={PREF} t={t} x={-0.72} topo={<><Peruca /><Cartola /></>} /><Gente d={PREF} t={t} x={0} topo={<Peruca />} /><Gente d={CALVO} t={t} x={0.72} topo={<Boina />} /></>, hoje: ({ t }) => <><Gente d={PREF} t={t} x={-0.72} topo={<><group position={[0, 0.3, -0.02]}><VPeruca /></group><group position={[0.02, 0.44, -0.02]} rotation={[-0.06, 0, -0.07]}><VCartola /></group></>} /><Gente d={PREF} t={t} x={0} topo={<group position={[0, 0.3, -0.02]}><VPeruca /></group>} /><Gente d={CALVO} t={t} x={0.72} topo={<group position={[0.02, 0.4, 0]} rotation={[0.14, 0, -0.08]}><VBoina /></group>} /></> },
  { nome: "cabeca-pref", cx: [0.72, 0.72, 0.6], c: [0, 1.42, 0], ry: 0.25, alto: 0.05, nova: ({ t }) => <Gente d={PREF} t={t} topo={<><Peruca /><Cartola /></>} /> },
  { nome: "cabeca-peruca", cx: [0.72, 0.72, 0.6], c: [0, 1.36, 0], ry: 0.25, alto: 0.05, nova: ({ t }) => <Gente d={PREF} t={t} topo={<Peruca />} /> },
  { nome: "cabeca-boina", cx: [0.72, 0.72, 0.6], c: [0, 1.36, 0], ry: 0.25, alto: 0.05, nova: ({ t }) => <Gente d={CALVO} t={t} topo={<Boina />} /> },
  { nome: "escada-mao", cx: [0.5, 0.62, 0.3], c: [0, 1.45, 0], ry: -0.4, alto: 0.05, nova: () => <NaMao><Escada p={[0, 0.01, 0]} /></NaMao> },
  { nome: "chapeus", cx: [1.6, 0.5, 0.7], c: G(0.2), ry: 0.3, alto: 0.25, nova: () => <><Na x={-0.64} y={0.05}><Chapeu k={0} c="#6a4a34" seed={0} /></Na><Na x={0} y={0.07} r={[0, 0.2, 0]}><Chapeu k={1} c="#2f7fd0" seed={1} /></Na><Na x={0.62} y={0.04}><Chapeu k={2} c="#d8433a" seed={2} /></Na></> },
  { nome: "chapeu-feltro", cx: [0.7, 0.3, 0.7], c: G(0.1), ry: 0.4, alto: 0.3, nova: () => <Na y={0.05}><Chapeu k={0} c="#6a4a34" seed={0} /></Na> },
  { nome: "chapeu-bone", cx: [0.6, 0.3, 0.7], c: G(0.1), ry: 0.4, alto: 0.3, nova: () => <Na y={0.07}><Chapeu k={1} c="#2f7fd0" seed={1} /></Na> },
  { nome: "chapeu-gorro", cx: [0.6, 0.4, 0.6], c: G(0.17), ry: 0.4, alto: 0.2, nova: () => <Na y={0.04}><Chapeu k={2} c="#d8433a" seed={2} /></Na> },
  { nome: "bolsa", cx: [0.4, 0.48, 0.2], c: G(0.23), ry: 0.4, alto: 0.12, nova: ({ t }) => <NaMao><Bolsa p={[0, 0.422, 0]} t={t} /></NaMao>, hoje: () => <VBolsa /> },
  { nome: "bolsa-aberta", cx: [0.42, 0.5, 0.26], c: G(0.23), ry: 0.5, alto: 0.7, nova: ({ t }) => <NaMao><Bolsa p={[0, 0.422, 0]} t={t} abre={1} /></NaMao> },
  { nome: "bolsa-lado", cx: [0.4, 0.48, 0.2], c: G(0.23), ry: -1.0, alto: 0.12, nova: ({ t }) => <NaMao><Bolsa p={[0, 0.422, 0]} t={t} /></NaMao> },
  { nome: "escada", cx: [0.9, 1.95, 0.4], c: G(0.98), ry: 0.35, alto: 0.08, nova: () => <NaMao><Escada p={[0, 0.01, 0]} /></NaMao>, hoje: () => <VEscada /> },
  { nome: "escada-corda", cx: [0.5, 0.62, 0.3], c: G(1.0), ry: 0.4, alto: 0.12, nova: () => <NaMao><Escada p={[0, 0.01, 0]} /></NaMao> },
  { nome: "escada-pe", cx: [0.5, 0.5, 0.3], c: G(0.2), ry: 0.5, alto: 0.15, nova: () => <NaMao><Escada p={[0, 0.01, 0]} /></NaMao> },
  { nome: "escada-costas", cx: [0.5, 0.9, 0.3], c: G(1.5), ry: 3.7, alto: 0.05, nova: () => <NaMao><Escada p={[0, 0.01, 0]} /></NaMao> },
  { nome: "cnh", cx: [0.25, 0.17, 0.05], c: G(0.09), ry: 0.25, alto: 0.12, nova: () => <NaMao><Carteira p={[0, 0.09, 0]} /></NaMao> },
  { nome: "cnh-verso", cx: [0.25, 0.17, 0.05], c: G(0.09), ry: 3.4, alto: 0.12, nova: () => <NaMao><Carteira p={[0, 0.09, 0]} /></NaMao> },
  { nome: "peruca-nuca", cx: [0.34, 0.22, 0.2], c: [0, 0.1, -0.2], ry: 3.3, alto: 0.1, nova: () => <Na y={0.215}><Peruca p={O} r={O} /></Na> },
  { nome: "peruca-falha", cx: [0.34, 0.22, 0.2], c: [-0.14, 0.25, 0.12], ry: -0.55, alto: 0.4, nova: () => <Na y={0.215}><Peruca p={O} r={O} /></Na> },
  { nome: "cabeca-chapeus", cx: [1.6, 0.8, 0.6], c: [0, 1.28, 0], ry: 0.1, alto: 0.05, nova: ({ t }) => <>{([[-0.66, 0, "#6a4a34", 0, 3], [0, 1, "#2f7fd0", 1, 8], [0.66, 2, "#d8433a", 2, 14]] as [number, number, string, number, number][]).map(([x, k, c, s, i]) => <Gente key={k} d={k === 2 ? { ...comum(i), k: 0.6 } : k ? PREF : CALVO} t={t} x={x} topo={<Chapeu k={k} c={c} seed={s} p={[0, 0.36, -0.02]} r={[-0.12, 0, 0.05]} />} />)}</> },
  { nome: "caixote", cx: [0.8, 0.43, 0.66], ry: 0.6, alto: 0.4, nova: () => <Caixote p={O} /> },
  { nome: "bolinha", cx: [0.16, 0.16, 0.16], c: G(0.075), ry: 0.4, alto: 0.3, nova: () => <NaMao><Bolinha p={[0, 0.075, 0]} /></NaMao> },
  { nome: "multidao-longe", cx: [2.2, 0.6, 0.7], c: G(0.25), ry: 0.2, alto: 0.2, nova: () => <><Na x={-0.8} y={0.02}><Cartola p={O} r={O} longe /></Na><Na x={-0.1} y={0.18}><Peruca p={O} r={O} longe /></Na><Na x={0.6} y={0.09}><Boina p={O} r={O} longe /></Na></>, hoje: VPar },
];
// Estúdio só desta bancada: ALVO=src/pecas/parque/bancada-multidao.tsx src/pecas/estudio/ver.sh cartola@12h,bolsa@1 folha.jpg · 0 longe, 1 meio, 2 colado, h = o de hoje no meio
const plano = (q: Peca, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = (q.ry ?? 0.5) + [0, 0, 0.35][k], el = q.alto ?? 0.32, fov = 30, D = (R / Math.tan((fov * Math.PI) / 360)) * [2.6, 1.25, 0.5][k], al: V3 = k === 2 ? [c[0] + 0.1 * w, c[1] + 0.12 * h, c[2] + 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = v === 2 ? q.nova : q.hoje ?? (() => null);
  return { arte: v, cam: { p, l: al, fov, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a={q.luz ?? "neutro"} /> : null}</>,
    nos: <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, Math.cos(ry) < 0 ? R * 3.6 : -R * 3.6]} m="parede" c="#dcb98f" /><N t={0.4} /></> }; };
export const estudio = (ids: string[]) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = MULTIDAO.find((p) => p.nome === nome); if (!q) throw new Error("não achei " + nome); return (ks ?? "1").split("").map((k) => ({ id: `${nome}-${k}`, s: () => (k === "h" ? plano(q, 1, 1) : plano(q, Number(k), 2)) })); });
