// TP6 · bancada da cena 7: as coisas que só aparecem em plano de cidade, sozinhas, com luz de rua à noite.
//   ALVO=src/tp6/arte/bancada.tsx COLS=2 src/pecas/estudio/ver.sh gela@1,caixa@12 folha.jpg      (HOJE=1 põe o desenho velho ao lado)
import { Gato6 } from "./gato";
import React from "react";
import type { Saida } from "../../v4/palco";
import type { Peca } from "../../pecas/Bancada";
import { Dir } from "../../v4/luz";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../../pecas/formas";
import { Ambiente } from "../../pecas/luz";
import { VELHINHO } from "../../cidade/moradores";
import { Andaime7, Antena7, Base7, BebeRede, CS7, Caixa7, Corda7, CorpoL7, Dorme7, Estatua7, Gela7, Giz7, GizMao7, Lencol7, Lua7, Maquina7, Mourao7, Pombo7, Poste77, PosteRua7, Pudim7, Varal7 } from "../cena07";
import { Pedra } from "../cena13";

const CAM: V3 = [0, 1, 6], PP: V3[] = [[-3.4, 1.2, 0], [-1.6, 1.8, 0], [0.8, 3.0, 0.2], [3.2, 3.2, 0]];
/** a mesma casca do filme serve para hoje e para a nova: quem decide é a chave da arte */
type B = Omit<Peca, "nova" | "hoje"> & { ver: React.FC<{ t: number }>; ceu?: boolean };
const Alto: React.FC<{ children?: React.ReactNode }> = ({ children }) => <group position={[0, 6.5, 0]}>{children}</group>;
export const PECAS: B[] = [
  { nome: "pedra", cx: [5.6, 1.6, 4.4], c: [-1.65, 6.3, 0], ry: 0.5, alto: 0.34, ver: () => <Alto><Pedra t={0.4} racha={0.8} /></Alto> },
  { nome: "pedra-beira", cx: [1.7, 0.8, 1.6], c: [0.55, 6.55, -0.4], ry: 0.35, alto: 0.3, ver: () => <Alto><Pedra t={0.4} racha={1} /></Alto> },
  { nome: "pedra-baixo", cx: [3.4, 3.4, 3], c: [0.2, 4.7, 0], ry: 0.7, alto: 0.02, ver: () => <Alto><Pedra t={0.4} /></Alto> },
  { nome: "pedra-chao", cx: [2.4, 0.9, 2], c: [-0.8, 6.6, -1.2], ry: 3.5, alto: 0.2, ver: () => <Alto><Pedra t={0.4} /></Alto> },
  { nome: "gato", cx: [0.6, 0.55, 0.6], c: [0, 0.24, 0], ry: 0.4, alto: 0.15, ver: ({ t }) => <><Gato6 p={[-0.02, 0, 0]} t={t} /></> },
  { nome: "gela", cx: [1.1, 1.8, 0.95], ry: -0.45, alto: 0.14, ver: () => <Gela7 esp amassa={1} /> },
  { nome: "gela-aberta", cx: [1.1, 1.8, 1.0], ry: -0.12, alto: 0.12, ver: () => <Gela7 esp abre={1.05} amassa={1} bal={0.5} /> },
  { nome: "gela-porta", cx: [0.9, 1.2, 0.3], c: [0.3, 1.0, 0.4], ry: -0.7, alto: 0.1, ver: () => <Gela7 esp abre={0.9} amassa={1} /> },
  { nome: "gela-pe", cx: [0.7, 0.5, 0.4], c: [-0.15, 0.3, 0.3], ry: -0.6, alto: 0.12, ver: () => <Gela7 esp amassa={1} /> },
  { nome: "gela-corda", cx: [1.1, 1.8, 0.95], ry: 0.65, alto: 0.12, ver: () => <Gela7 amassa={1} cordas /> },
  { nome: "pudim", cx: [0.66, 0.34, 0.5], c: [0, 0.14, 0], ry: 0.2, alto: 0.32, ver: () => <Pudim7 bal={0} /> },
  { nome: "pudim-treme", cx: [0.66, 0.34, 0.5], c: [0, 0.14, 0], ry: 0.2, alto: 0.24, ver: () => <Pudim7 bal={0.95} /> },
  { nome: "antena", cx: [1.1, 2.3, 0.3], ry: 0.3, alto: 0.06, ver: () => <Antena7 a={[0, 0, 0]} b={[0.05, 2.25, 0]} /> },
  { nome: "antena-perto", cx: [0.7, 0.7, 0.2], c: [0, 1.6, 0], ry: 0.35, alto: 0.12, ver: () => <Antena7 a={[0, 0, 0]} b={[0, 2.25, 0]} /> },
  { nome: "caixa", cx: [2.2, 1.7, 2.2], c: [0, 0.8, 0], ry: 0.45, alto: 0.32, ver: () => <><Base7 p={[0, -0.03, 0]} /><Caixa7 p={[0, 0.42, 0]} onda={0.05} /></> },
  { nome: "caixa-voa", cx: [2.2, 1.6, 2.2], c: [0, 0.75, 0], ry: 0.5, alto: 0.5, ver: () => <Caixa7 p={[0, 0.25, 0]} r={[0.12, 0, 0.3]} onda={0.42} gira={0.5} /> },
  { nome: "caixa-perto", cx: [1.0, 0.8, 0.8], c: [0.5, 0.4, 0.7], ry: 0.75, alto: 0.12, ver: () => <Caixa7 p={[0, 0, 0]} onda={0.05} /> },
  { nome: "poste", cx: [7, 4.2, 2], c: [0.2, 2.1, 0], ry: 0.15, alto: 0.08, ver: () => <Poste77 cam={CAM} op={0.8} P={PP} /> },
  { nome: "poste-raiz", cx: [1.9, 1.6, 1.4], c: [-3.0, 1.2, 0], ry: -0.25, alto: 0.1, ver: () => <Poste77 cam={CAM} op={0} P={PP} /> },
  { nome: "poste-luz", cx: [1.9, 1.4, 1.4], c: [2.9, 3.1, 0], ry: 0.35, alto: -0.1, ver: () => <Poste77 cam={CAM} op={0.8} P={PP} /> },
  { nome: "poste-rua", cx: [1.6, 5.9, 1.9], c: [0, 2.9, 0.6], ry: 1.1, alto: 0.02, ver: () => <PosteRua7 /> },
  { nome: "varal", cx: [8.6, 2.2, 0.6], c: [0, 1.6, 0], ry: 0.1, alto: -0.02, ver: ({ t }) => <Varal7 a={[-4.3, 2.7, 0]} b={[4.3, 2.7, 0]} t={t} pecas={[{ u: 0.14, k: 0, c: "#ff8a2a" }, { u: 0.3, k: 4, c: "#ff7fae" }, { u: 0.42, k: 2, c: "#e8354a" }, { u: 0.55, k: 1, c: "#8a55dd" }, { u: 0.71, k: 3, c: "#38c06a" }, { u: 0.86, k: 4, c: "#ffffff" }]} /> },
  { nome: "varal-sopro", cx: [5, 2.4, 1], c: [0, 1.9, 0], ry: 0.35, alto: -0.05, ver: ({ t }) => <Varal7 a={[-4.3, 2.9, 0]} b={[4.3, 2.9, 0]} t={t} sopro={0.75} pisa={[0.5, 0.5]} pecas={[{ u: 0.26, k: 3, c: "#79d4f0" }, { u: 0.7, k: 2, c: "#e8354a" }, { u: 0.8, k: 1, c: "#4a6fc4" }]} /> },
  { nome: "varal-perto", cx: [1.5, 1, 0.3], c: [0, 1.9, 0], ry: 0.3, alto: 0.02, ver: ({ t }) => <Varal7 a={[-4.3, 2.5, 0]} b={[4.3, 2.5, 0]} t={t} pecas={[{ u: 0.44, k: 4, c: "#ff7fae" }, { u: 0.57, k: 0, c: "#ffd23f" }]} /> },
  { nome: "dorme", cx: [1.6, 1.5, 2.2], c: [0, 0.65, 0.1], ry: 0.7, alto: 0.3, ver: ({ t }) => <Dorme7 d={VELHINHO} p={[0, 0, 0]} ry={0} t={t} cam={[3, 2, 4]} c="#e8453b" gato /> },
  { nome: "rede", cx: [4.4, 2.6, 1.5], c: [0, 1.4, 0], ry: 0.25, alto: 0.3, ver: ({ t }) => <><BebeRede a={[-2.1, 2.35, 0]} b={[2.1, 2.35, 0]} t={t} bal={0.25} />{[-1, 1].map((k) => <Mourao7 key={k} a={[k * 2.1, 0, 0]} b={[k * 2.1, 2.5, 0]} />)}</> },
  { nome: "rede-bebe", cx: [1.6, 1, 1], c: [-0.15, 1.75, 0.1], ry: 0.2, alto: 0.75, ver: ({ t }) => <BebeRede a={[-2.1, 2.35, 0]} b={[2.1, 2.35, 0]} t={t} bal={0.25} /> },
  { nome: "giz", cx: [3, 0.1, 1.4], c: [0, 0.03, 9.1], ry: 0.15, alto: 0.4, ver: () => <><group position={[-CS7[0], 0, -CS7[2]]}><Giz7 a0={-0.6} a1={0.17} /></group><GizMao7 p={[1.62, 0.3, 9.1]} r={[0.3, 0, 0.2]} /></> },
  { nome: "lencol", cx: [2.5, 2, 0.5], c: [0, 1.3, 0], ry: 0.3, alto: 0.05, ver: ({ t }) => <><Lencol7 m={[2.4, 1.9]} ei={0.22} f={(u, v) => [(u - 0.5) * 2.4, 2.3 - 0.1 * 4 * u * (1 - u) - v * 1.85, 0.12 * Math.sin(u * 7 + t) * v + 0.22 * v * v]} /><Corda7 a={[-2, 2.33, 0]} b={[2, 2.33, 0]} r={0.03} /></> },
  { nome: "estatua", cx: [2.6, 5.9, 2.6], c: [0, 2.85, 0], ry: 0.12, alto: -0.12, ver: () => <><Estatua7 p={[0, 0, 0]} ry={PI - 0.12} /><Pombo7 p={[-0.02, 5.44, 0]} ry={PI - 0.3} vira={0} s={1.5} /><Pombo7 p={[0.95, 2.3, 0.55]} ry={2.6} vira={0.3} s={1.3} /></> },
  { nome: "estatua-costas", cx: [2.2, 2.6, 1.6], c: [0.1, 4.1, 0], ry: 0.25, alto: -0.1, ver: () => <><Estatua7 p={[0, 0, 0]} ry={PI - 0.12} /><Pombo7 p={[-0.02, 5.44, 0]} ry={PI - 0.3} vira={2.5} s={1.5} /></> },
  { nome: "andaime", cx: [1, 1.2, 3.4], c: [0, 0.4, 0], ry: -1.0, alto: 0.25, ver: () => <Andaime7 p={[0, 0, 0]} teto={5} /> },
  { nome: "maquina", cx: [0.36, 0.36, 0.2], c: [0, 0.27, 0], ry: 0.35, alto: 0.15, ver: () => <Maquina7 p={[0, 0.3, 0]} r={[0, 0, 0]} /> },
  { nome: "lanterna", cx: [0.34, 0.46, 0.2], c: [0, 0.33, 0], ry: 0.4, alto: 0.15, ver: () => <CorpoL7 a={[0, 0.3, 0]} b={[0.8, 1.2, 0.6]} /> },
  { nome: "lua", cx: [120, 70, 4], c: [0, 0, 0], ry: 0, alto: 0, ceu: true, ver: () => <Lua7 cam={[0, 0, 400]} az={0} el={0} r={5} d={400} /> },
];
const foto = (q: B, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h * 1.5, d) * 0.5 + 0.02, ry = (q.ry ?? 0.4) + [0, 0, 0.35][k], el = q.alto ?? 0.2, D = (R / Math.tan((15 * Math.PI) / 180)) * [1.9, 1.05, 0.42][k] * 0.72, al: V3 = k === 2 ? [c[0] + 0.12 * w, c[1] + 0.16 * h, c[2] + 0.2 * d] : c, p: V3 = q.ceu ? [0, 0, 400] : [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = q.ver;
  return { arte: v, cam: { p, l: al, fov: 30, near: 0.01 }, foco: al, faixa: R * 3, boke: 0.6, ao: 0.16, luz: <><hemisphereLight args={["#9fb0ff", "#6a5688", 0.95]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe2bc" i={1.9} r={R * 1.7} far={R * 9} sombra mole={0.2} /><Dir dir={[0.9, 0.35, -0.5]} alvo={c} c="#8fa2ff" i={1.1} />{v === 2 ? <Ambiente a="noite" /> : null}</>,
    nos: <>{q.ceu ? <Caixa s={[3000, 3000, 1]} p={[0, 0, -300]} m="liso" c="#2a2a80" o={{ em: "#26267a", ei: 0.6 }} /> : <><Caixa s={[R * 40, 0.1, R * 40]} p={[c[0], -0.05, c[2]]} m="asfalto" c="#8a80b8" /><Caixa s={[R * 60, R * 30, 0.1]} p={[c[0], R * 15 - 0.05, c[2] - R * 4]} m="parede" c="#5a58b0" /></>}<N t={0.4} /></> }; };
/** `nome@k`: 0 de longe, 1 no meio (padrão), 2 de perto */
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = PECAS.find((p) => p.nome === nome); if (!q) throw new Error(`não achei ${nome} em: ${PECAS.map((p) => p.nome).join(" ")}`); return (ks ?? "1").split("").map(Number).flatMap((k) => (o.hoje ? [1, 2] : [2]).map((v) => ({ id: `${nome}-${v === 1 ? "hoje" : "nova"}-${k}`, s: () => foto(q, k, v as 1 | 2) }))); });
