import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import type { Peca } from "../Bancada";
import type { Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { Dir } from "../../v4/luz";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { JanelaCozinha } from "./janela";
/** a parede da bancada tapa o quintal: some com ela (só aqui) */
export const SemFundo: React.FC = () => { const { scene } = useThree(); React.useLayoutEffect(() => { scene.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || (m.material as THREE.Material).type === "ShaderMaterial") return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox!; if (b.max.x - b.min.x > 24) m.visible = false; }); }); return null; };
/** parede azul da cozinha com o vão da janela, para a foto */
export const ParedeFoto: React.FC<{ p?: V3; baixo?: number }> = ({ p = [0, 0, 0], baixo = -0.95 }) => <group position={p}>{([[0, 0.93, 7, 0.8], [0, (baixo - 0.53) / 2, 7, -baixo - 0.53 || 0.01], [-2.175, 0, 2.65, 1.06], [2.175, 0, 2.65, 1.06]] as number[][]).map(([x, y, w, h], i) => <Caixa key={i} s={[w, Math.abs(h), 0.14]} p={[x, y, -0.07]} rd={0.0002} m="parede" c="#5f68b8" />)}</group>;
const J: React.FC<{ t: number; dia?: number; chuva?: number; tt?: number }> = ({ t, tt, ...r }) => <><SemFundo /><ParedeFoto /><JanelaCozinha t={tt ?? t} {...r} /></>;
export const PECAS: Peca[] = [
  { nome: "janela", cx: [2.0, 1.45, 0.4], c: [0, 0.02, 0.1], parede: true, ry: 0.12, alto: -0.04, luz: "noite", nova: ({ t }) => <J t={t} /> },
  { nome: "janela-dia", cx: [2.0, 1.45, 0.4], c: [0, 0.02, 0.1], parede: true, ry: -0.25, alto: 0.02, luz: "manha", nova: ({ t }) => <J t={t} dia={1} /> },
  { nome: "janela-chuva", cx: [2.0, 1.45, 0.4], c: [0, 0.02, 0.1], parede: true, ry: 0.12, alto: -0.04, luz: "noite", nova: () => <J t={0} tt={23.4} chuva={1} /> },
  { nome: "parapeito", cx: [0.62, 0.42, 0.3], c: [0.45, -0.46, 0.12], parede: true, ry: -0.25, alto: 0.22, luz: "noite", nova: ({ t }) => <J t={t} /> },
  { nome: "muda", cx: [0.3, 0.42, 0.3], c: [-0.62, -0.45, 0.12], parede: true, ry: 0.2, alto: 0.16, luz: "noite", nova: ({ t }) => <J t={t} /> },
];
/** olho de filme: a parede do fundo inteira, com a luz da cozinha. ALVO=src/pecas/cozinha/bancada-janela.tsx ver.sh noite,chuva,dia,perto … */
const CAM: Record<string, { p: V3; l: V3; fov: number; dia?: number; chuva?: number; t?: number; foco?: V3; boke?: number; faixa?: number }> = {
  noite: { p: [0.2, 1.35, 2.2], l: [0.05, 1.42, -1.9], fov: 30 }, chuva: { p: [0.2, 1.35, 2.2], l: [0.05, 1.42, -1.9], fov: 30, chuva: 1, t: 31 }, dia: { p: [-0.5, 1.35, 2.2], l: [0.05, 1.42, -1.9], fov: 30, dia: 1 }, diachuva: { p: [-0.5, 1.35, 2.2], l: [0.05, 1.42, -1.9], fov: 30, dia: 1, chuva: 1, t: 12 },
  perto: { p: [0.5, 1.15, 0.1], l: [0.15, 1.5, -1.9], fov: 34 }, pertochuva: { p: [0.5, 1.15, 0.1], l: [0.15, 1.5, -1.9], fov: 34, chuva: 1, t: 31 }, vidro: { p: [0.35, 1.5, -1.0], l: [0.5, 1.52, -1.9], fov: 34, chuva: 1, t: 31 }, dedo: { p: [-0.45, 1.5, -1.05], l: [-0.56, 1.42, -1.9], fov: 34, chuva: 1, t: 31 }, trinco: { p: [0.25, 1.62, -1.25], l: [0.02, 1.58, -1.9], fov: 34 }, filme: { p: [0.05, 1.25, 1.0], l: [0.05, 1.45, -1.9], fov: 34, foco: [0, 1.2, -0.7], boke: 1.3, faixa: 0.9 }, filmechuva: { p: [0.05, 1.25, 1.0], l: [0.05, 1.45, -1.9], fov: 34, foco: [0, 1.2, -0.7], boke: 1.3, faixa: 0.9, chuva: 1, t: 31 },
};
export const Fundo: { El: React.FC<{ t: number }> } = { El: () => null };
export const estudio = (ids: string[]) => ids.map((id) => { const q = CAM[id], t = q.t ?? 3.2; return { id, s: (): Saida => ({ arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.004 }, foco: q.foco ?? q.l, faixa: q.faixa ?? 3, boke: q.boke ?? 0.4, ao: 0.3, luz: <><hemisphereLight args={["#cfd2ff", "#a8708c", 1.12]} /><Dir dir={[0.32, 1, 0.75]} alvo={[0, 1.2, -1.4]} c="#ffdcae" i={q.dia ? 1.2 : 1.75} r={1.9} far={12} sombra /><Dir dir={[-0.2, 0.6, -1]} alvo={[0, 1.2, -1.4]} c="#8fa2ff" i={0.55} /><pointLight position={[0, 1.7, -0.1]} color="#ffb877" intensity={q.dia ? 0.4 : 1.5} distance={3.6} decay={1.4} /><Ambiente a={q.dia ? "manha" : "noite"} /></>, nos: <><Caixa s={[9, 0.1, 6]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><ParedeFoto p={[0, 1.7, -1.9]} baixo={-1.7} /><JanelaCozinha p={[0, 1.7, -1.9]} t={t} dia={q.dia} chuva={q.chuva} /><Fundo.El t={t} /></> }) }; });
