import React from "react";
import type { Peca } from "../Bancada";
import { Caixa, Torno } from "../formas";
export const PECAS: Peca[] = [
  { nome: "teste", cx: [0.6, 0.5, 0.4], nova: () => <><Caixa s={[0.5, 0.04, 0.35]} p={[0, 0.3, 0]} m="madeira" c="#c8794a" /><Caixa s={[0.06, 0.28, 0.06]} p={[-0.2, 0.14, 0]} m="madeiraPintada" c="#4fae9a" /><Torno pts={[[0, 0], [0.06, 0], [0.075, 0.12], [0.07, 0.12], [0.055, 0.01], [0, 0.01]]} p={[-0.1, 0.32, 0]} m="esmalte" c="#c33a4c" /><Torno pts={[[0, 0], [0.05, 0], [0.055, 0.1], [0.05, 0.1], [0.045, 0.01], [0, 0.01]]} p={[0.1, 0.32, 0.03]} m="aluminio" c="#d5dae2" /></> },
];
