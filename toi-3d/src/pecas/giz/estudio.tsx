// A calha pela câmera do filme (TP4, cena 4: `palcoGiz`), com a mesma luz de dia e um boneco de 1 m para dar a escala.
//   ALVO=src/pecas/giz/estudio.tsx src/pecas/estudio/ver.sh balanca,sobe,contam,juntos,chao,chaod,perto-e,perto-m,perto-d x.jpg      (HOJE=1 junta o de hoje; nome de peça da bancada também vale)
import React from "react";
import { G } from "../../paint";
import type { Saida } from "../../v4/palco";
import { PI, V3, mix } from "../../v4/num";
import { GEO, TM } from "../../v4/malha";
import { dia } from "../../v4/l1-util";
import { Carteira, GIZ, giz } from "../../v4/lugar-sala";
import { estudio as daBancada } from "../Bancada";
import { Calha, Estrela, Gangorra, ponta } from "./index";

const CAM: Record<string, { p: V3; l: V3; fov: number; a: number; alvo?: V3 }> = {
  balanca: { p: [0, 1.5, 5.6], l: [0, 1.42, 0], fov: 34, a: 0.1 }, sobe: { p: [-0.55, 0.98, 3.95], l: [0.14, 1.86, 0.3], fov: 48, a: -0.12, alvo: [0.4, 1.2, 0.3] }, contam: { p: [-0.12, 1.7, 5.6], l: [-0.02, 1.56, 0.2], fov: 35, a: 0 },
  juntos: { p: [ponta(-1, 0.05)[0] + 0.24, 1.32, 2.75], l: [ponta(-1, 0.05)[0] + 0.24, 1.17, 0.3], fov: 37, a: 0.05 },
  chao: { p: [-1.6, 0.95, 2.3], l: [-1.75, 0.2, -0.9], fov: 40, a: 0.05, alvo: [-1.7, 0.2, -0.5] }, chaod: { p: [1.7, 0.95, 2.2], l: [2.0, 0.2, -0.9], fov: 40, a: 0.05, alvo: [2, 0.2, -0.5] },
  "perto-e": { p: [-1.05, 1.2, 2.0], l: [-1.3, 0.78, 0.46], fov: 34, a: 0.05, alvo: [-1.3, 0.8, 0.46] }, "perto-d": { p: [1.05, 1.3, 2.0], l: [1.25, 0.86, 0.46], fov: 34, a: 0.05, alvo: [1.3, 0.8, 0.46] }, "perto-m": { p: [0.25, 0.98, 1.5], l: [0, 0.76, 0.46], fov: 32, a: 0.05, alvo: [0, 0.76, 0.6] } };
const circ = (x: number, y: number, r: number) => Array.from({ length: 27 }, (_, i) => [x + r * Math.cos((i / 26) * 2 * PI), y + r * Math.sin((i / 26) * 2 * PI)] as [number, number]);
const pares = (g: G, Y: (y: number) => number) => { [GIZ.azul, GIZ.branco, GIZ.laranja, GIZ.amarelo].forEach((c, i) => { const x = 3.05 - 0.78 * i, y = Y(2.72 - 0.16 * (i % 2)); giz(g, c, 0.03, circ(-x, y, 0.235)); giz(g, [GIZ.rosa, GIZ.verde, GIZ.azul, GIZ.laranja][i], 0.03, circ(x, y, 0.235)); }); giz(g, "#ffffff", 0.02, Array.from({ length: 40 }, (_, k) => { const q = mix(-0.62, 0.62, k / 39); return [q, Y(2.95 - 0.9 * q * q)] as [number, number]; })); };
const Boneco: React.FC<{ p: V3; c: string }> = ({ p, c }) => <group position={p}><TM geo={GEO.cyl} c={c} p={[0, 0.3, 0]} s={[0.26, 0.5, 0.22]} /><TM geo={GEO.sphL} c="#f2b48c" p={[0, 0.78, 0]} s={0.42} /></group>;
const plano = (k: string): Saida => { const { a, alvo = [0, 0.9, 0.2], ...cam } = CAM[k]; return { cam, luz: <>{dia(alvo, 3.6, { dir: [-0.5, 1.0, 0.85], i: 2.2, amb: 1.75, cor: "#fff3d6", ceu: "#e4ecff" })}</>, nos: <><Calha t={1} pinta={pares} /><Carteira p={[0, 0, 0]} ry={0} i={1} vazia raio /><Gangorra a={a} /><Boneco p={ponta(-1, a)} c="#4aa3df" /><Boneco p={ponta(1, a)} c="#38b089" />{k === "juntos" ? <Estrela p={[-0.7, 1.5, 0.4]} s={0.12} /> : null}</>, vin: 0.34, foco: alvo, faixa: 3, boke: 1.2 }; };
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((id) => (CAM[id] ? (o.hoje ? [1, 2] : [2]).map((v) => ({ id: `${id}-${v === 1 ? "hoje" : "nova"}`, s: (): Saida => ({ ...plano(id), arte: v as 1 | 2 }) })) : daBancada([id], o)));
