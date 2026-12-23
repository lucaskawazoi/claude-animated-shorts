// VOO 1 · da serra à carteira, sem corte, o sol nascendo no caminho (5h55 → 7h30). A rota sai do mapa da diretora (`enderecos.json` → voo1), afinada aqui.
import type { Folha } from "../direcao";
import * as A from "./v1a"; import * as B from "./v1b"; import * as C from "./v1c"; import * as D from "./v1d";
export const VOO1: Folha = { nome: "voo1", dur: 30, molha: 0.5, horas: [[0, 5.92], [6, 6.45], [10.2, 6.85], [17, 7.15], [24, 7.4], [30, 7.6]], mao: [[0, 0.3], [9, 0.8], [30, 0.5]],
  rota: [...A.ROTA, ...B.ROTA, ...C.ROTA, ...D.ROTA], deixas: [...A.DEIXAS, ...B.DEIXAS, ...C.DEIXAS, ...D.DEIXAS] };
