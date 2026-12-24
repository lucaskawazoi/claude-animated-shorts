// A planta do balcão, que cresceu até o toldo, e a espada de brinquedo na pedra.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** `u` 0 = brotinho, 1 = hoje (1,45 m de planta num vaso de 0,40) */
export const PlantaNova: React.FC<{ p?: V3; u?: number; t: number }> = ({ p = [-1.0, 0, -2.95] }) => (<group position={p}><Caixa s={[0.4, 0.4, 0.4]} p={[0, 0.2, 0]} m="barro" c="#4f60dd" /></group>);
export const EspadaPedraNova: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><Caixa s={[0.4, 0.25, 0.4]} p={[0, 0.125, 0]} m="pedra" c="#8f9ac0" /></group>);
