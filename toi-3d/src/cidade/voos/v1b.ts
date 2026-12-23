// VOO 1, trecho 9,3 a 15,6 s · quintal do Hajrudin, rua de casa, esquina dos patos, varal, mercado, rosquinha. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude tempo, lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
  { t: 9.3, em: [-164, 3.4, -84], olha: [-164, 1.4, -60], nota: "quintal do Hajrudin" },
  { t: 10.2, em: [-164, 1.4, -57], olha: [-140, 1.6, -57] },
  { t: 11.6, em: [-122, 1.4, -56], olha: [-117, 1.6, -30], nota: "esquina dos patos" },
  { t: 13.0, em: [-118, 1.8, 4], olha: [-116, 1.6, 26], nota: "varal" },
  { t: 14.4, em: [-112, 2.0, 32], olha: [-104, 2.4, 22], nota: "barracas" },
  { t: 15.6, em: [-97, 3.4, 8], olha: [-70, 6, -2], nota: "rosquinha" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
];
