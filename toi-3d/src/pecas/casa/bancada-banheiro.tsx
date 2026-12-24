import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import type { Peca } from "../Bancada";
import { Banheira } from "../../v4/coisas-l4";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM, toonM } from "../../v4/malha";
import { Azulejos, Banheiro, BanheiraPe, BanquinhoLia, CestoVime, EspelhoBanho, PiaColuna, Prateleirinha, Toalheiro, Varalzinho } from "./banheiro";
/** conta os triângulos do lugar (sai no registro da foto) */
const Conta: React.FC = () => { const { scene } = useThree(); React.useEffect(() => { const m = new Map<string, number>(); let T = 0; scene.getObjectByName("lugar-banho")?.traverse((o) => { const q = o as THREE.InstancedMesh; if (!q.isMesh) return; const n = ((q.geometry.index?.count ?? q.geometry.attributes.position.count) / 3) * (q.isInstancedMesh ? q.count : 1); T += n; let a: THREE.Object3D | null = q; const k = []; while (a && a.name !== "lugar-banho") { if (a.name) k.push(a.name); a = a.parent; } const z = k.pop() ?? "resto"; m.set(z, (m.get(z) ?? 0) + n); }); console.log(">> triangulos", Math.round(T), [...m].map(([k, v]) => `${k}:${Math.round(v)}`).join(" ")); }, []); return null; };
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
const PiaV = () => <><TM geo={GEO.cyl} c="#ffffff" mk="skin" p={[0, 0.32, 0]} s={[0.17, 0.64, 0.17]} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[0.04, 0.68, 0]} s={[0.54, 0.22, 0.6]} /><mesh position={[0.05, 0.775, 0]} rotation={[-Math.PI / 2, 0, 0]} material={toonM("#bfe6f2", "skin")}><circleGeometry args={[0.19, 32]} /></mesh><Seg a={[-0.16, 0.74, 0]} b={[-0.16, 0.92, 0]} r={0.022} c="#d7e0f2" /><Seg a={[-0.16, 0.92, 0]} b={[-0.02, 0.9, 0]} r={0.02} c="#d7e0f2" /></>;
const EspV = () => <><Cx s={[0.66, 0.82, 0.04]} c="#ffffff" rd={0.06} /><mesh position={[0, 0, 0.024]} material={toonM("#bfeaff", "skin")}><planeGeometry args={[0.55, 0.7]} /></mesh><TM geo={GEO.sph} c="#fff0b8" p={[0, 0.53, 0.05]} s={[0.16, 0.13, 0.13]} /></>;
const ToaV = () => <><Seg a={[-0.3, 0, 0]} b={[0.3, 0, 0]} r={0.014} c="#d7e0f2" /><Cx s={[0.34, 0.62, 0.05]} p={[0.06, -0.28, 0.03]} c="#ff8fc0" rd={0.02} /><Cx s={[0.2, 0.42, 0.05]} p={[-0.2, -0.19, 0.035]} c="#38c0a8" rd={0.02} /></>;
export const PECAS: Peca[] = [
  { nome: "banheira", cx: [1.6, 0.95, 0.8], ry: 0.75, alto: 0.5, nova: ({ t }) => <BanheiraPe t={t} />, hoje: () => <Banheira p={[0, 0, 0]} s={0.86} leite={0} /> },
  { nome: "banheira-cheia", cx: [1.6, 0.95, 0.8], ry: -0.5, alto: 0.7, nova: ({ t }) => <BanheiraPe t={t} cheia={0.8} />, hoje: () => <Banheira p={[0, 0, 0]} s={0.86} leite={0.8} /> },
  { nome: "pia-banho", cx: [0.62, 0.98, 0.62], ry: 0.9, alto: 0.45, nova: ({ t }) => <PiaColuna t={t} />, hoje: PiaV },
  { nome: "espelho", cx: [0.68, 1.08, 0.1], c: [0, 0.1, 0.02], ry: 0.35, alto: 0.05, parede: true, nova: () => <EspelhoBanho luz={0.5} />, hoje: EspV },
  { nome: "banquinho", cx: [0.46, 0.26, 0.34], ry: 0.6, alto: 0.6, nova: () => <BanquinhoLia />, hoje: () => <Cx s={[0.44, 0.24, 0.32]} p={[0, 0.12, 0]} c="#ffd23f" rd={0.04} /> },
  { nome: "toalheiro", cx: [0.72, 0.72, 0.14], c: [0, -0.28, 0.01], ry: 0.4, alto: 0.1, parede: true, nova: () => <Toalheiro />, hoje: ToaV },
  { nome: "prateleira-banho", cx: [0.6, 0.34, 0.16], c: [0, 0.02, 0.08], ry: 0.3, alto: 0.25, parede: true, nova: () => <Prateleirinha /> },
  { nome: "cesto-vime", cx: [0.5, 0.56, 0.5], ry: 0.9, alto: 0.4, nova: () => <CestoVime /> },
  { nome: "banheiro-dia", cx: [2.0, 1.6, 0.4], c: [-0.2, 0.95, 9.4], ry: 2.6, alto: 0.12, parede: true, nova: ({ t }) => <><group name="lugar-banho"><Banheiro t={t} dia cam={[0.6, 1.2, 8.0]} /></group><Conta /></> },
  // de perto
  { nome: "p-ralo", cx: [0.3, 0.1, 0.2], c: [0.45, 0.25, 0], ry: -1.25, alto: 0.95, nova: ({ t }) => <BanheiraPe t={t} /> },
  { nome: "p-torneira", cx: [0.36, 0.3, 0.3], c: [0.7, 0.85, 0], ry: -0.95, alto: 0.4, nova: ({ t }) => <BanheiraPe t={t} /> },
  { nome: "p-pe", cx: [0.36, 0.3, 0.3], c: [-0.46, 0.14, 0.2], ry: -0.7, alto: 0.12, nova: ({ t }) => <BanheiraPe t={t} ry={Math.PI} /> },
  { nome: "p-costado", cx: [1.15, 0.6, 0.4], c: [-0.05, 0.4, 0.2], ry: -0.39, alto: 0.25, nova: ({ t }) => <BanheiraPe t={t} ry={Math.PI} /> },
  { nome: "p-escovas", cx: [0.34, 0.3, 0.3], c: [-0.18, 0.84, 0.15], ry: 1.25, alto: 0.4, nova: ({ t }) => <PiaColuna t={t} /> },
  { nome: "p-sabonete", cx: [0.24, 0.1, 0.2], c: [-0.2, 0.81, -0.14], ry: 1.3, alto: 0.7, nova: ({ t }) => <PiaColuna t={t} /> },
  { nome: "p-cola", cx: [0.36, 0.3, 0.3], c: [0.2, 0.72, -0.1], ry: 2.0, alto: 0.15, nova: ({ t }) => <PiaColuna t={t} /> },
  { nome: "p-prateleira", cx: [0.42, 0.3, 0.2], c: [0.0, 0.04, 0.06], ry: 0.15, alto: 0.32, parede: true, nova: () => <Prateleirinha /> },
  { nome: "p-argola", cx: [0.36, 0.3, 0.12], c: [-0.17, -0.13, 0], ry: 0.35, alto: 0.15, parede: true, nova: () => <Toalheiro /> },
  { nome: "p-bico", cx: [0.36, 0.3, 0.12], c: [0.09, -0.46, 0.02], ry: 0.3, alto: 0.05, parede: true, nova: () => <Toalheiro /> },
  { nome: "p-meias", cx: [0.7, 0.3, 0.1], c: [0, -0.1, 0.05], ry: 0.2, alto: 0.02, parede: true, nova: ({ t }) => <Varalzinho t={t} /> },
  { nome: "p-moldura", cx: [0.4, 0.3, 0.1], c: [-0.2, -0.28, 0], ry: 0.3, alto: 0.15, parede: true, nova: () => <EspelhoBanho luz={0.5} /> },
  { nome: "p-azulejo", cx: [0.7, 0.6, 0.02], c: [0, 0.85, 0], ry: 0.45, alto: 0.1, parede: true, nova: () => <Azulejos w={1.8} esp={[{ c: 5, l: 5, q: "flor" }, { c: 6, l: 5, q: "flor" }, { c: 6, l: 6, q: "flor" }, { c: 7, l: 4, q: "trinca" }]} /> },
];
