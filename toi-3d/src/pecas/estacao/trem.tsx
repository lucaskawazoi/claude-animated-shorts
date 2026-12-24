import React from "react";
/** O TREM no eixo do carro (o mesmo da cidade): +x = frente, y 0 = topo do trilho, z = largura. Vagão 6,3 m (engate a cada 6,8), 2,5 de largura; piso em y 0,86; janela de y 1,52 a 2,82, centros em x −2,02 · 0 · 2,02, 1,5 de largura; beiral do teto em y 3,1. */
export const MED = { LV: 6.3, PASSO: 6.8, LOCO: 7, PISO: 0.86, J0: 1.52, J1: 2.82, TETO: 3.1, W: 2.5, JX: [-2.02, 0, 2.02], JL: 1.5 };
/** `cor` 0 = verde-água, 1 = azul, 2 = o último, com a varanda (azul) */
export const Vagao: React.FC<{ cor?: 0 | 1 | 2; t?: number }> = () => null;
/** a varanda do último vagão: de x −3,15 a −4,05, piso em y 0,86; é nela que o avô põe o pé para ir embora. `degrau` 0..1 desdobra o estribo para o lado +z ou −z (`lado`) */
export const VarandaVagao: React.FC<{ degrau?: number; lado?: 1 | -1 }> = () => null;
/** `roda` = metros andados (gira as rodas e a biela) */
export const Locomotiva: React.FC<{ roda?: number; t?: number }> = () => null;
