// A bandeja de quem almoça: prato feito, gelatina, colher.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** origem no tampo; quem come está em +z local. 0,40 × 0,27. `i` = varia cor, comida e marcas; `treme` 0..1 sacode a gelatina e a colher */
export const BandejaNova: React.FC<{ p: V3; ry?: number; i?: number; t: number; treme?: number; semColher?: boolean }> = ({ p, ry = 0, i = 0 }) => (<group position={p} rotation={[0, ry, 0]}><Caixa s={[0.4, 0.018, 0.27]} p={[0, 0.009, 0]} m="plastico" c={["#ff7f6e", "#4fb4f5", "#ffc42e", "#8f6fe0"][i % 4]} /></group>);
