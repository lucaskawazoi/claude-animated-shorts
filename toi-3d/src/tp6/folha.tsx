// TP6 · folha de desenho do monstro: um quadro por vista, sobre fundo de noite e de dia.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { P0, both } from "../v4/util-l2";
import { HEROI } from "../tp2b/gente";
import { Sol } from "../v4/luz";
import { LuzQuarto, Quarto } from "../v4/quarto";
import { Bicho, BichoP, CARA } from "./bicho";

const CARAS = Object.keys(CARA);
const liso = (cor: string, L: Partial<BichoP>[], cam: Cam, dx = 1.25): Saida => ({ cam, luz: <Sol alvo={[0, 0.6, 0]} r={3.5} dir={[-0.5, 0.9, 1]} />, foco: 5, faixa: 9, boke: 0, ao: 0.1, sat: 0.12, vin: 0,
  nos: (<><mesh position={[0, 0, -3]}><planeGeometry args={[40, 24]} /><meshBasicMaterial color={cor} toneMapped={false} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 12]} /><meshToonMaterial color={cor} /></mesh>{L.map((b, i) => <Bicho key={i} k={1} meia={0.2} p={[(i - (L.length - 1) / 2) * dx, 0, 0]} {...b} />)}</>) });
const VISTAS: (() => Saida)[] = [
  () => liso("#8fd8ff", CARAS.slice(0, 4).map((c) => ({ cara: CARA[c] })), { p: [0, 0.95, 5.2], l: [0, 0.62, 0], fov: 32 }),
  () => liso("#2b2f86", CARAS.slice(4).map((c) => ({ cara: CARA[c], orelha: [0.2, 0.1] as [number, number] })), { p: [0, 0.95, 5.2], l: [0, 0.62, 0], fov: 32 }),
  () => liso("#ffd27a", [{ ry: 0.7 }, { ry: 1.57 }, { ry: 2.6 }, { ry: 0, m0: [-0.5, 0.95, 0.15], m1: [0.5, 0.95, 0.15], h0: "gancho", h1: "gancho", cara: CARA.ruge, orelha: [1, 1] }], { p: [0, 0.95, 5.2], l: [0, 0.62, 0], fov: 32 }),
  // o tamanho na noite cem: os dois iguais, no quarto
  () => { const cam: Cam = { p: [0.5, 0.95, 2.9], l: [0.35, 0.7, -0.4], fov: 36 }, h = { p: P0(F.desconfia, { ...both([0.4, -0.2, 0.5], "punho"), ny: 0.5 }), w: { pos: [-0.2, 0, -0.2] as [number, number, number], ry: 0.6 } }; return { cam, luz: <LuzQuarto hora="noite" alvo={[0.3, 0.7, -0.4]} />, foco: 3.2, faixa: 3, boke: 1, nos: (<><Quarto t={1} hora="noite" /><Vivo d={HEROI} at={() => h} t={1} t0={0} cam={cam.p} q={1200} seed={1} semMola vida={0} /><Bicho k={1} p={[1.0, 0, -0.2]} ry={-0.6} cara={CARA.mau} t={1} /></>) }; },
];
export const N_FOLHA6 = VISTAS.length;
export const Folha6: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), i = Math.min(fr, VISTAS.length - 1); return <AbsoluteFill><Tela s={VISTAS[i]()} chave={`f6${i}`} w={width} h={height} /></AbsoluteFill>; };
