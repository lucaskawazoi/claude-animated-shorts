// VOO 1 · da serra à carteira, sem corte, o sol nascendo no caminho. Corre, espia, corre: a câmera voa entre os lugares e freia em quem importa.
// Quatro trechos, cada um escrito no SEU relógio (A começa em 0; B em 9,3; C em 17; D em 23,8). Esticar uma espiada num trecho empurra os seguintes sozinho: aqui se calcula o atraso de cada um, dos lugares dele e de tudo o que segue a hora.
import { V3, add3 } from "../../v4/num";
import type { Deixa, Folha, Parada } from "../direcao";
import * as A from "./v1a"; import * as B from "./v1b"; import * as C from "./v1c"; import * as D from "./v1d";
type Trecho = { ROTA: Parada[]; DEIXAS: Deixa[]; LEVA?: (a: number, b: number) => V3 };
const T: Trecho[] = [A, B, C, D], VAO = [0, 0.8, 1.4, 0.8]; // segundos entre a última parada de um trecho e a primeira do seguinte
/** atraso de cada trecho, em segundos */
export const ATRASO = T.reduce<number[]>((s, q, i) => { if (!i) return [0]; const p = T[i - 1].ROTA; return [...s, p[p.length - 1].t + s[i - 1] + VAO[i] - q.ROTA[0].t]; }, []);
const [, b, c, d] = ATRASO, m = (x: number) => Math.round(x * 1000) / 1000;
const FIM = m(D.ROTA[D.ROTA.length - 1].t + d);
export const VOO1: Folha = { nome: "voo1", dur: FIM, molha: 0.5, desloca: { casa: b, mercado: b, avenida: c, ponte: c, teatro: c, praca: c, escola: d },
  exp: [[0, 1.1], [0.9, 1.24], [2.4, 1.14], [6, 1.08], [9.3 + b, 1.12], [11 + b, 1], [24.5 + d, 1], [25.3 + d, 1.22], [28.2 + d, 1.05], [FIM - 1, 0.92]], horas: [[0, 5.92], [6, 6.45], [10.2 + b, 6.85], [17 + c, 7.15], [24 + d, 7.4], [FIM, 7.6]], mao: [[0, 0.3], [9 + b, 0.8], [FIM, 0.4]],
  rota: T.flatMap((q, i) => q.ROTA.map((k) => ({ ...k, t: m(k.t + ATRASO[i]) }))),
  deixas: T.flatMap((q, i) => q.DEIXAS.map((k) => ({ ...k, quando: { ...k.quando, ...(k.quando.t !== undefined ? { t: k.quando.t + ATRASO[i] } : {}), de: (k.quando.de ?? q.ROTA[0].t - 1) + ATRASO[i] } }))),
  leva: (x, y) => T.reduce<V3>((s, q, i) => { const v = q.LEVA?.(x - ATRASO[i], y - ATRASO[i]); return v ? add3(s, v) : s; }, [0, 0, 0]) };
