import React from "react";
import type { Peca } from "../Bancada";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { Bilheteria, CarrinhoPipoca, VaralLuz, Gondola, Gondolas, RODA_M, Roda, RodaAro, RodaPe } from "./roda";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const RODA: Peca[] = [
  { nome: "gondola", cx: [1.8, 2.45, 1.6], c: [0, 1.32, 0], ry: 0.6, nova: ({ t }) => <Gondola n={0} t={t} p={[0, 2.08, 0]} />, luz: "noite" },
  { nome: "roda-aro", cx: [22, 22, 3], c: [0, RODA_M.HUB, 0], ry: 0.4, alto: 0.02, nova: ({ t }) => <><group position={[0, RODA_M.HUB, 0]}><RodaAro t={t} /></group><Gondolas t={t} /></>, luz: "noite" },
  { nome: "roda-pe", cx: [7.4, 2.6, 6], c: [0, 1.0, 0.8], ry: 0.45, alto: 0.3, nova: ({ t }) => <RodaPe t={t} />, luz: "noite" },
  { nome: "gondola-lado", cx: [1.8, 2.45, 1.6], c: [0, 1.32, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Gondola n={8} t={t} p={[0, 2.08, 0]} />, luz: "noite" },
  { nome: "gondola-costas", cx: [1.8, 2.45, 1.6], c: [0, 1.32, 0], ry: -2.2, alto: 0.12, nova: ({ t }) => <Gondola n={5} t={t} p={[0, 2.08, 0]} />, luz: "noite" },
  { nome: "roda-cubo", cx: [3.4, 4.2, 3], c: [0, 12.7, 1.1], ry: 0.5, alto: 0.0, nova: ({ t }) => <Roda t={t} />, luz: "noite" },
  { nome: "roda-gira0", cx: [25, 25, 7], c: [0, 12.6, 0], ry: 0.12, alto: 0.02, nova: () => <Roda t={3} />, luz: "noite" },
  { nome: "roda-gira1", cx: [25, 25, 7], c: [0, 12.6, 0], ry: 0.12, alto: 0.02, nova: () => <Roda t={4.2} />, luz: "noite" },
  { nome: "roda-gira2", cx: [25, 25, 7], c: [0, 12.6, 0], ry: 0.12, alto: 0.02, nova: () => <Roda t={5.4} />, luz: "noite" },
  { nome: "roda-ferrugem", cx: [2.6, 2.4, 1.6], c: [-1.2, 3.4, 1.4], ry: 0.3, alto: 0.02, nova: ({ t }) => <Roda t={t} />, luz: "noite" },
  { nome: "roda-escada", cx: [2.6, 1.7, 1.6], c: [0.4, 0.95, 2.4], ry: 0.4, alto: 0.25, nova: ({ t }) => <Roda t={t} />, luz: "noite" },
  { nome: "roda-inteira", cx: [25, 25, 7], c: [0, 12.6, 0], ry: 0.5, alto: 0.03, nova: ({ t }) => <Roda t={t} />, luz: "noite" },
  { nome: "roda-longe", cx: [25, 25, 7], c: [0, 12.6, 0], ry: 0.5, alto: 0.03, nova: ({ t }) => <Roda t={t} longe />, luz: "noite" },
  { nome: "roda-chegada", cx: [6.5, 5, 4], c: [0.4, 2.0, 1.2], ry: 0.35, alto: 0.06, nova: ({ t }) => <Roda t={t} />, luz: "noite" },
  { nome: "bilheteria", cx: [3.8, 5, 3.8], c: [0, 2.4, 0.2], ry: 0.4, alto: 0.12, nova: ({ t }) => <Bilheteria t={t} />, luz: "noite" },
  { nome: "bilheteria-janela", cx: [1.9, 1.6, 0.8], c: [0, 1.45, 1.1], ry: 0.35, alto: 0.2, nova: ({ t }) => <Bilheteria t={t} />, luz: "noite" },
  { nome: "varal-luz", cx: [4.4, 3.2, 0.5], ry: 0.35, alto: 0.05, nova: ({ t }) => <VaralLuz a={[-2, 2.75, 0]} b={[2, 2.85, 0]} t={t} />, luz: "noite" },
  { nome: "carrinho-pipoca", cx: [2.4, 2.9, 1.4], c: [0, 1.45, 0], ry: 0.45, alto: 0.12, nova: ({ t }) => <CarrinhoPipoca t={t} />, luz: "noite" },
  { nome: "carrinho-vidro", cx: [1.5, 1.2, 0.9], c: [0.05, 1.8, 0.2], ry: 0.4, alto: 0.15, nova: ({ t }) => <CarrinhoPipoca t={t} />, luz: "noite" },
  { nome: "carrinho-embaixo", cx: [1.5, 1.0, 1.2], c: [-0.1, 0.42, 0], ry: 0.15, alto: 0.06, nova: ({ t }) => <CarrinhoPipoca t={t} />, luz: "noite" },
  { nome: "carrinho-saco", cx: [2.4, 5.2, 2.2], c: [0, 2.6, 0], ry: 0.45, alto: 0.1, nova: ({ t }) => <CarrinhoPipoca t={t} saco />, luz: "noite" },
];
// Estúdio só da roda (não compila as outras famílias): ALVO=src/pecas/parque/bancada-roda.tsx src/pecas/estudio/ver.sh gondola@12,roda-cubo@1 folha.jpg · o enquadramento é o de `Bancada.tsx`
const plano = (q: Peca, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = (q.ry ?? 0.5) + [0, 0, 0.35][k], el = q.alto ?? 0.32, fov = 30, D = (R / Math.tan((fov * Math.PI) / 360)) * [2.6, 1.25, 0.42][k], al: V3 = k === 2 ? [c[0] + 0.18 * w, c[1] + 0.2 * h, c[2] + 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = v === 2 ? q.nova : q.hoje ?? (() => null);
  return { arte: v, cam: { p, l: al, fov, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a={q.luz ?? "neutro"} /> : null}</>,
    nos: <>{q.parede ? <Caixa s={[R * 40, R * 40, 0.1]} p={[c[0], c[1], c[2] - d / 2 - 0.05]} m="parede" c="#e9cfa8" rs /> : <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /></>}<N t={0.4} /></> }; };
export const estudio = (ids: string[]) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = RODA.find((p) => p.nome === nome); if (!q) throw new Error("não achei " + nome); return (ks ? ks.split("").map(Number) : [0, 1, 2]).map((k) => ({ id: `${nome}-${k}`, s: () => plano(q, k, 2) })); });
