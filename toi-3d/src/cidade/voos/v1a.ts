// VOO 1, trecho 0 a 8,5 s · a serra, o trem, a garganta, o riacho, o lago e a pegada. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude tempo, lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
  { t: 0, em: [20, 165, -500], olha: [-20, 100, -440], fov: 52, nota: "o bico da serra" },
  { t: 1.0, em: [-8, 122, -480], olha: [-46, 70, -440] },
  { t: 2.2, em: [-52, 70, -445], olha: [-120, 52, -424], nota: "encosta no trem" },
  { t: 3.4, em: [-112, 58, -423], olha: [-164, 42, -392], nota: "por dentro do vagão" },
  { t: 4.4, em: [-168, 44, -392], olha: [-206, 24, -322], nota: "sai pela janela" },
  { t: 5.6, em: [-206, 26, -322], olha: [-206, 5, -230], nota: "riacho" },
  { t: 7.0, em: [-206, 6, -208], olha: [-180, 0, -165], nota: "espia a boca do túnel" },
  { t: 7.8, em: [-172, 1.0, -160], olha: [-180, 3, -120], nota: "rente ao lago" },
  { t: 8.5, em: [-184, 9, -114], olha: [-190, 0, -100], nota: "a pegada, do alto" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
];
