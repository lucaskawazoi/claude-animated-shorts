// A mesinha redonda do professor Gil, o banco giratório e a caneca.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** centro em [1.42, 0, 0.18], topo em y 0,72, 0,92 de diâmetro; banco em z -0,58, topo em y 0,365; caneca em [0.3, 0.72, 0.12] */
export const MesaGilNova: React.FC = () => (<group position={[1.42, 0, 0.18]}><Caixa s={[0.9, 0.05, 0.9]} p={[0, 0.695, 0]} rd={0.02} m="madeira" c="#ffc42e" /></group>);
void (0 as unknown as V3);
