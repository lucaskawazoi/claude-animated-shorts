// Junta os capítulos da amostra do ECA1 e encaixa as fotos antigas (sem registerRoot, para o conferidor poder importar).
import "./medidas";
import { SHOTS_A } from "./filme-a";
import { SHOTS_B } from "./filme-b";
import { inserirFotos } from "./fotos";
import type { Foto } from "./fotos";

// foco = ponto da foto para onde a câmera avança (fração da imagem)
export const FOTOS: Foto[] = [
  { src: "foto-viejo-retrato.jpg", a: 29.3, b: 31.6, rot: -1.4, foco: [0.75, 0.2] },   // «Ahora me llaman Martín.»
  { src: "foto-insignia.jpg", a: 43.4, b: 46.2, rot: 1.1, foco: [0.68, 0.47] },        // «Tres hombres traje vivos para ganarme esto.»
  { src: "foto-manos.jpg", a: 46.92, b: 48.34, rot: -0.8, foco: [0.51, 0.67] },        // «El cuarto lo tuve en las manos.»
  { src: "foto-mechon.jpg", a: 101.75, b: 104.7, rot: 1.3, foco: [0.7, 0.28] },        // «A los dieciocho, me llegaba a media espalda.»
  { src: "foto-carga.jpg", a: 119.15, b: 122.3, rot: -1.2, foco: [0.86, 0.13] },       // «Cargaba las mantas, las flechas y el agua…»
];
export const SHOTS = inserirFotos([...SHOTS_A, ...SHOTS_B], FOTOS);
