// ECS9: o quadro 0 (= o último quadro, laço) e o mesmo quadro desenhado dentro do portal que volta a ele. Do coordenador:
// o capítulo A abre com hoy0() e o D termina voltando ao quadro 0 (portal com <HoyNaFoto /> ou recuo) e um plano final com hoy0().
// Bellas Artes de hoje visto da calçada do Eje Central: a escada que DESCE da calçada até a faixa rebaixada junto à base, e a
// visitante de costas no alto da escada (plano aberto: o rosto não se lê, como o quadro 0 do Empty M). Com clock: () => 0 no
// plano do laço, tudo congela no estado de t = 0.
import "./medidas";
import React from "react";
import type { Layer, Mv } from "./motor";
import { cena, fatias, nitido, FONT } from "../vertical/camadas";
import { L, PecaImg } from "./pecas";
import type { Pc } from "./pecas";

// profundidades = prof/cen-hoy-eje-prof.json (do fundo à frente)
export const CEN_HOY = cena("cen-hoy-eje", [40, 24.56, 16.19, 11.79, 6.0], 1024, 1536);
// a visitante descendo a escada, de frente (pés no degrau em (450, 1240): fatia p3, d = 11,79 por fatias.py ponto)
export const VIS0: Pc = { src: "visita-frente-1", px: 450, py: 1240, ph: 260, d: 11.79, base: true };
const respira = (t: number): Mv => ({ dy: 1.5 * Math.sin(t * 1.3) });
export const hoy0 = (): Layer[] => [FONT, ...nitido(fatias(CEN_HOY)), L(CEN_HOY, VIS0, { mv: respira })];
// dentro do portal: a mesma visitante na pintura (a Janela desenha o cen-hoy-eje.jpg inteiro por baixo)
export const HoyNaFoto: React.FC = () => <PecaImg p={VIS0} />;
