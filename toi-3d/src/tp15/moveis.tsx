// Móveis e coisas de casa que nasceram para o TP15.
import React from "react";
import { V3 } from "../v4/num";
import { Caixa } from "../pecas/formas";
/** caixote de feira virado: 0,42 × 0,18 × 0,32, para criança alcançar a pia */
export const Caixote: React.FC<{ p?: V3; r?: V3 }> = ({ p, r }) => <group position={p} rotation={r}>{[0.03, 0.09, 0.15].map((y) => [-1, 1].map((k) => <Caixa key={`${y}${k}`} s={[0.42, 0.05, 0.014]} p={[0, y, k * 0.153]} rd={0.004} torta={0.5} m="madeiraCrua" c="#e0b078" o={{ gasto: 1, sem: y + k }} />))}{[-1, 1].map((k) => <React.Fragment key={k}>{[0.03, 0.09, 0.15].map((y) => <Caixa key={y} s={[0.014, 0.05, 0.3]} p={[k * 0.2, y, 0]} rd={0.004} m="madeiraCrua" c="#d8a468" o={{ gasto: 1, sem: y * 3 + k }} />)}<Caixa s={[0.03, 0.17, 0.03]} p={[k * 0.18, 0.085, 0.13]} m="madeiraCrua" c="#c8945a" /></React.Fragment>)}{[-0.12, -0.04, 0.04, 0.12].map((z) => <Caixa key={z} s={[0.42, 0.014, 0.07]} p={[0, 0.176, z]} rd={0.004} torta={0.4} m="madeiraCrua" c="#e6ba84" o={{ gasto: 1, sem: z * 9 }} />)}</group>;
