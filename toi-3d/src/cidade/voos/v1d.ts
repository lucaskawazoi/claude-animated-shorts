// VOO 1, trecho 24,4 a 29,6 s · o portão, a porta pesada, o corredor, o pote da cantina, a sala, a carteira. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude tempo, lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
  { t: 24.4, em: [146, 1.2, -20], olha: [150, 1.4, -34], fov: 54, nota: "o portão pesado" },
  { t: 25.4, em: [150, 1.4, -36], olha: [152, 1.4, -41.5], nota: "a porta pesada" },
  { t: 26.6, em: [159, 1.5, -41.5], olha: [162, 1.2, -44], nota: "cantina: o pote" },
  { t: 28.0, em: [142, 1.5, -41.5], olha: [138, 1.3, -45], nota: "a sala" },
  { t: 29.6, em: [139, 1.2, -43.6], olha: [138.4, 1.1, -46], fov: 40, nota: "a carteira, o topete", pousa: 0 },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
];
