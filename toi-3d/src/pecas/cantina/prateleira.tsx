// Prateleiras de trás do balcão e o relógio de garfo e colher.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** duas tábuas de 4,0 × 0,3 com topo em y 1,445 e 2,005, centro em x -3,1, z -4,44 */
export const PrateleirasNora: React.FC<{ t: number; cam: V3 }> = () => (<group position={[0, 0, -4.44]}>{[1.42, 1.98].map((y) => <Caixa key={y} s={[4.0, 0.05, 0.3]} p={[-3.1, y, 0]} m="madeira" c="#c57f42" />)}</group>);
/** relógio de parede, 0,92 m: garfo = hora, colher = minuto */
export const RelogioTalher: React.FC<{ p?: V3; s?: number; h?: number; m?: number }> = ({ p = [-0.12, 2.72, -4.54], s = 1 }) => (<group position={p} scale={s}><Caixa s={[0.9, 0.9, 0.08]} rd={0.04} m="plastico" c="#ff7f3f" /></group>);
