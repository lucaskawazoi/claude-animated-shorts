// TP6 · bancada da escola: as coisas da Ordem D sozinhas, com sol de recreio.
//   ALVO=src/tp6/arte/bancada-escola.tsx COLS=2 src/pecas/estudio/ver.sh banco@1,casaco@12 folha.jpg      (HOJE=1 põe o desenho velho ao lado)
import React from "react";
import type { Saida } from "../../v4/palco";
import type { Peca } from "../../pecas/Bancada";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Banco } from "../../v4/mundo";
import { Caixa } from "../../pecas/formas";
import { Ambiente } from "../../pecas/luz";
import { BancoN, TelaN } from "./escola";
import { troca } from "./troca";
import { Bandeirinha, Boneco6, CaixaBrinq, Carrinho, Casaco6, Colher, Corda6, Lancheira, Lanterna, Luva, MochilaEu, Muro6, OculosEsqui, Pipoca, Rolo, Saco, Travesseiro, Vidro } from "../cena06";

const BancoB = troca(({ p }: { p: V3 }) => <Banco p={p} />, BancoN);
type B = Omit<Peca, "nova" | "hoje"> & { ver: React.FC<{ t: number }>; baixo?: boolean };
export const PECAS: B[] = [
  { nome: "banco", cx: [2.4, 1.1, 0.8], c: [0, 0.55, 0], ry: 0.45, alto: 0.3, ver: () => <BancoB p={[0, 0, 0]} /> },
  { nome: "banco-perto", cx: [1.0, 0.7, 0.5], c: [-0.6, 0.62, 0.1], ry: 0.2, alto: 0.45, ver: () => <BancoB p={[0, 0, 0]} /> },
  { nome: "banco-baixo", cx: [2.1, 0.8, 0.8], c: [0, 0.9, 0], ry: 0.35, alto: -0.42, baixo: true, ver: () => <BancoN p={[0, 0.6, 0]} solto /> },
  { nome: "tela", cx: [1.6, 1.4, 0.3], c: [0, 1.2, 0], ry: 0.25, alto: 0.02, ver: () => <group position={[-7.8, 0, 8.4]}><TelaN /></group> },
  { nome: "casaco", cx: [0.42, 0.18, 0.36], c: [0, 0.05, 0.02], ry: 0.25, alto: 0.4, ver: () => <Casaco6 p={[0, 0, 0]} /> },
  { nome: "casaco-meio", cx: [0.7, 0.3, 0.4], c: [0.05, 0.08, 0], ry: 0.15, alto: 0.4, ver: () => <Casaco6 p={[0, 0, 0]} u={0.62} /> },
  { nome: "casaco-aberto", cx: [1.1, 0.2, 0.36], c: [0, 0.05, 0], ry: 0.15, alto: 0.5, ver: () => <Casaco6 p={[0, 0, 0]} u={0} /> },
  { nome: "casaco-fofo", cx: [0.42, 0.18, 0.36], c: [0, 0.05, 0.02], ry: -0.3, alto: 0.3, ver: () => <Casaco6 p={[0, 0, 0]} fofo={1} /> },
  { nome: "muro", cx: [2.6, 0.7, 0.5], c: [1.1, 0.28, 0], ry: 0.3, alto: 0.28, ver: () => <Muro6 p={[0, 0, 0]} /> },
  { nome: "corda", cx: [1.2, 0.4, 0.4], c: [0, 0.15, 0], ry: 0.3, alto: 0.3, ver: () => <Corda6 r={0.026} P={[[-1, 0.3, 0], [-0.4, 0.26, 0], [0.2, 0.05, 0.1], [0.5, 0.03, 0.25], [0.1, 0.03, 0.3], [-0.1, 0.05, 0.1], [0.4, 0.04, -0.05]]} /> },
  { nome: "mochila", cx: [0.8, 0.95, 0.6], c: [0, 0.5, -0.1], ry: 2.7, alto: 0.15, ver: () => <group position={[0, 0.5, 0]}><MochilaEu /></group> },
  { nome: "lancheira", cx: [0.32, 0.3, 0.2], c: [0, 0.14, 0], ry: 0.4, alto: 0.2, ver: () => <Lancheira p={[0, 0.24, 0]} /> },
  { nome: "pipoca", cx: [0.32, 0.36, 0.3], c: [0, 0.16, 0], ry: 0.3, alto: 0.4, ver: () => <Pipoca p={[0, 0, 0]} /> },
  { nome: "caixa", cx: [1.0, 0.85, 0.7], c: [0, 0.36, 0], ry: 0.35, alto: 0.32, ver: () => <CaixaBrinq p={[0, 0, 0]} /> },
  { nome: "bonecos", cx: [0.62, 0.24, 0.16], c: [0, 0.1, 0], ry: 0.1, alto: 0.12, ver: () => <>{[0, 1, 2, 3].map((i) => <Boneco6 key={i} i={i} p={[-0.22 + i * 0.145, 0.085, 0]} e={0.4} />)}</> },
  { nome: "carrinho", cx: [0.26, 0.14, 0.14], c: [0, 0.055, 0], ry: 0.55, alto: 0.35, ver: () => <Carrinho p={[0, 0, 0]} /> },
  { nome: "vidro", cx: [0.4, 0.3, 0.2], c: [0.06, 0.12, 0], ry: 0.15, alto: 0.15, ver: () => <><Vidro p={[0, 0.07, 0]} /><Colher de={[0.14, 0.05, 0.02]} ate={[0.26, 0.16, 0.04]} /></> },
  { nome: "dormir", cx: [1.6, 1.3, 0.7], c: [0, 0.6, 0], ry: 0.2, alto: 0.15, ver: () => <><Saco p={[-0.4, 0, 0]} /><Rolo p={[0.45, 0.17, 0.1]} /><Travesseiro p={[0.45, 0.62, 0]} /></> },
  { nome: "miudos", cx: [1.2, 0.5, 0.3], c: [0.05, 0.2, 0], ry: 0.05, alto: 0.12, ver: ({ t }) => <><group position={[-0.42, 0.06, 0]}><Luva /></group><group position={[0, 0, -0.1]} scale={0.5}><OculosEsqui /></group><Bandeirinha p={[0.33, 0.08, 0]} t={t} /><Lanterna p={[0.56, 0.12, 0]} /></> },
];
const foto = (q: B, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h * 1.5, d) * 0.5 + 0.02, ry = (q.ry ?? 0.4) + [0, 0, 0.35][k], el = q.alto ?? 0.2, D = (R / Math.tan((15 * Math.PI) / 180)) * [1.9, 1.05, 0.42][k] * 0.72, al: V3 = k === 2 ? [c[0] + 0.12 * w, c[1] + 0.16 * h, c[2] + 0.2 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = q.ver;
  return { arte: v, cam: { p, l: al, fov: 30, near: 0.01 }, foco: al, faixa: R * 3, boke: 0.6, ao: 0.16, sat: 0.1, luz: <><hemisphereLight args={["#e4f0ff", "#d8b890", q.baixo ? 1.5 : 1.0]} /><Dir dir={[-0.5, 1, 0.75]} alvo={c} c="#fff2dc" i={2.3} r={R * 1.7} far={R * 9} sombra mole={0.05} />{q.baixo ? <Dir dir={[0.4, -0.7, 0.8]} alvo={c} c="#ffe2c0" i={0.9} /> : null}{v === 2 ? <Ambiente a="rua" /> : null}</>,
    nos: <>{q.baixo ? null : <Caixa s={[R * 40, 0.1, R * 40]} p={[c[0], -0.05, c[2]]} m="concreto" c="#ee8a5c" />}<Caixa s={[R * 60, R * 30, 0.1]} p={[c[0], R * 15 - (q.baixo ? R * 15 : 0.05), c[2] - R * 5]} m="parede" c="#9fd0f0" /><N t={0.4} /></> }; };
/** `nome@k`: 0 de longe, 1 no meio (padrão), 2 de perto */
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = PECAS.find((p) => p.nome === nome); if (!q) throw new Error(`não achei ${nome} em: ${PECAS.map((p) => p.nome).join(" ")}`); return (ks ?? "1").split("").map(Number).flatMap((k) => (o.hoje ? [1, 2] : [2]).map((v) => ({ id: `${nome}-${v === 1 ? "hoje" : "nova"}-${k}`, s: () => foto(q, k, v as 1 | 2) }))); });
