import "./medidas";
// O mapa como mesa, UMA peça para todos os capítulos do ECR3. Os capítulos 7, 8 e 9 ABREM num mapa e os anteriores
// mergulham nele por um portal: com a câmera em [0, 0], z = 0, o que `mapa()` mostra é exatamente a pintura
// `cen-<mapa>.jpg` (a «janela» de mapas.json), então portal e capítulo casam no pixel. Os lugares vêm de mapas.json
// (calculados pela mesma conta do desenho: ecr3-garbo/pedidos/mapas.py), nunca «a olho».
//   layers: [...mapa("mapa-europa"), …]                       a mesa escura e a folha (sem desfoque)
//   pino("mapa-europa", "madrid")                             → ponto de MUNDO no plano MAPA_D
//   mapaW("mapa-europa", px, py)                              → idem para qualquer px da imagem
//   portal: portal("cen-mapa-europa", x, y, d, hp)            (kit) no capítulo que mergulha no mapa
import React from "react";
import type { Layer } from "../../ponzi/motor";
import { F } from "../kit";
import type { V2 } from "../camadas";
import MAPAS from "./mapas.json";

export type Mapa = "mapa-europa" | "mapa-atlantico";
export const MAPA_D = 20;
type Dados = { w: number; h: number; janela: number[]; pinos: Record<string, number[]> };
const dados = (m: Mapa) => (MAPAS as Record<string, Dados>)[m];
// px de tela (câmera em z = 0) por px da imagem: a janela enche a altura padrão de um cenário (1400)
export const mapaS = (m: Mapa) => 1400 / dados(m).janela[3];
export const mapaW = (m: Mapa, px: number, py: number): V2 => {
  const [x0, y0, jw, jh] = dados(m).janela, s = mapaS(m);
  return [((px - x0 - jw / 2) * s * MAPA_D) / F, ((py - y0 - jh / 2) * s * MAPA_D) / F];
};
export const pino = (m: Mapa, lugar: string): V2 => {
  const p = dados(m).pinos[lugar]; if (!p) throw new Error(`sem pino «${lugar}» em ${m}`);
  return mapaW(m, p[0], p[1]);
};
export const mapa = (m: Mapa, extra: Partial<Layer> = {}): Layer[] => {
  const { w, h, janela: [x0, y0, jw, jh] } = dados(m), s = mapaS(m);
  return [
    // a mesa por baixo da folha (3900 px: o teto de uma camada HTML é ≈ 4000)
    { html: <div style={{ width: "100%", height: "100%", background: "radial-gradient(ellipse at 50% 45%, #3a2817, #1c1209)" }} />, w: 3900, h: 3900, x: 0, y: 0, d: MAPA_D + 0.5, sharp: true, ...extra },
    { src: `${m}.jpg`, x: (w / 2 - x0 - jw / 2) * s, y: (h / 2 - y0 - jh / 2) * s, h: h * s, d: MAPA_D, sharp: true, ...extra },
  ];
};
