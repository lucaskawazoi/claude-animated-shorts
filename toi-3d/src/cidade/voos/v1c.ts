// VOO 1, trecho 17 a 23 s · a avenida entre dois ônibus, a Lia, a ponte por baixo, o teatro, a avenida leste. A PRIMEIRA e a ÚLTIMA parada são fronteira com o vizinho: não mude tempo, lugar nem olhar delas; no meio, a rota é de quem dirige o trecho.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
  { t: 17.0, em: [-60, 6.2, -2.8], olha: [-20, 10, -2.8], nota: "entre dois ônibus" },
  { t: 18.2, em: [-22, 9.8, -2.8], olha: [0, 6, 4], nota: "a Lia na última janela" },
  { t: 19.2, em: [0, 1.6, 8], olha: [24, 6, 18], nota: "mergulho: a luzinha apaga" },
  { t: 20.4, em: [34, 9, 26], olha: [52, 14, 44], nota: "sobe para o teatro" },
  { t: 21.6, em: [47, 15, 44], olha: [70, 10, 26], nota: "as seis notas" },
  { t: 23.0, em: [92, 6, 12], olha: [140, 2, -16], nota: "avenida leste" },
];
/** quem age e quando. `dist` = a câmera chegou a tantos metros */
export const DEIXAS: Deixa[] = [
];
