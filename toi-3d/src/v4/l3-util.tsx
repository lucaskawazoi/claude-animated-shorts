// atalhos do lote 3 (os mesmos nomes do lote 2, sem puxar a cozinha junto)
import React from "react";
import { Sol } from "./luz";
import { V3 } from "./num";
export { P0, W, both, mundo, quica } from "./util-l2";
export const LuzRua: React.FC<{ alvo: V3; r?: number }> = ({ alvo, r = 2 }) => <Sol alvo={alvo} r={r} />;
