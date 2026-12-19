// ECS8: o quadro 0 (= o último quadro, laço) e o mesmo quadro desenhado dentro do portal que volta a ele. Do coordenador:
// o capítulo A abre com mar0() e o D termina mergulhando num portal com <MarNaFoto /> e um plano final com mar0().
// O mar aberto ao meio-dia e a balsa pequena no meio, Velasco sentado nela (plano aberto: o rosto não se lê, como o quadro 0
// do Empty M), balançando com a onda. Com clock: () => 0 no plano do laço, o balanço congela no estado de t = 0.
import "./medidas";
import React from "react";
import type { Layer, Mv } from "./motor";
import { cena, fatias, nitido, FONT } from "../vertical/camadas";
import { L, PecaImg } from "./pecas";
import type { Pc } from "./pecas";

export const CEN_MAR = cena("cen-mar", [40, 40, 12.18, 8.02, 6], 1024, 1536);
// a balsa com Velasco: pé da imagem na água livre (x ≈ 250–800, y ≈ 900–1250), entre a fatia do meio (8,02) e a espuma (6)
export const VEL0: Pc = { src: "velasco-sentado", px: 512, py: 1000, ph: 220, d: 7.4, base: true };
const balanco = (t: number): Mv => ({ dy: 5 * Math.sin(t * 1.7), rot: 2 * Math.sin(t * 1.15 + 0.6) });
export const mar0 = (): Layer[] => [FONT, ...nitido(fatias(CEN_MAR)), L(CEN_MAR, VEL0, { mv: balanco })];
// dentro do portal: o mesmo Velasco na pintura (a Janela desenha o cen-mar.jpg inteiro por baixo)
export const MarNaFoto: React.FC = () => <PecaImg p={VEL0} />;
