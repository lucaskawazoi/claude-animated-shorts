// VOO 1 · da serra à carteira, sem corte, o sol nascendo no caminho. Corre, espia, corre: a câmera voa entre os lugares e freia em quem importa.
// Quatro trechos, cada um escrito no SEU relógio (A começa em 0; B em 9,3; C em 17; D em 23,8). Esticar uma espiada num trecho empurra os seguintes sozinho: aqui se calcula o atraso de cada um, dos lugares dele e de tudo o que segue a hora.
import type { Folha } from "../direcao";
import { emenda } from "./emenda";
import * as A from "./v1a"; import * as B from "./v1b"; import * as C from "./v1c"; import * as D from "./v1d";
const J = emenda([A, B, C, D], [0, 0.8, 1.4, 0.8]);
/** atraso de cada trecho, em segundos */
export const ATRASO = J.atraso;
const [, b, c, d] = ATRASO, FIM = J.fim;
export const VOO1: Folha = { nome: "voo1", dur: FIM, molha: 0.5, sem: ["transito"], desloca: { casa: b, mercado: b, avenida: c, ponte: c, teatro: c, praca: c, escola: d },
  exp: [[0, 1.1], [0.9, 1.24], [2.4, 1.14], [6, 1.08], [9.3 + b, 1.12], [11 + b, 1], [24.5 + d, 1], [25.3 + d, 1.22], [28.2 + d, 1.05], [FIM - 1, 0.92]], horas: [[0, 5.92], [6, 6.45], [10.2 + b, 6.85], [17 + c, 7.15], [24 + d, 7.4], [FIM, 7.6]], mao: [[0, 0.3], [9 + b, 0.8], [FIM, 0.4]],
  rota: J.rota, deixas: J.deixas, leva: J.leva };
