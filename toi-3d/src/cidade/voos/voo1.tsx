// VOO 1 · da serra à carteira, sem corte, o sol nascendo no caminho (5h55 → 7h30). A rota sai do mapa da diretora (`enderecos.json` → voo1), afinada aqui.
import { V3, add3 } from "../../v4/num";
import type { Folha } from "../direcao";
import * as A from "./v1a"; import * as B from "./v1b"; import * as C from "./v1c"; import * as D from "./v1d";
export const VOO1: Folha = { nome: "voo1", dur: 30, molha: 0.5, exp: [[24.5, 1], [25.3, 1.4], [28.2, 1.3], [29, 1.06]], horas: [[0, 5.92], [6, 6.45], [10.2, 6.85], [17, 7.15], [24, 7.4], [30, 7.6]], mao: [[0, 0.3], [9, 0.8], [30, 0.5]],
  rota: [...A.ROTA, ...B.ROTA, ...C.ROTA, ...D.ROTA], leva: (a, b) => [A, B, C, D].map((m) => (m as { LEVA?: (a: number, b: number) => V3 }).LEVA?.(a, b)).reduce<V3>((s, v) => (v ? add3(s, v) : s), [0, 0, 0]), deixas: [...A.DEIXAS, ...B.DEIXAS, ...C.DEIXAS, ...D.DEIXAS] };
