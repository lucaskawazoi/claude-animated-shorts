// Parede da frente: a porta vaivém de duas folhas e o mural das medalhas de colher.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** já vem no lugar: parede em z 4,95 olhando para -z. Folhas de 1,0 × 2,1 em x local -1,6 ∓ 0,52; mural 2,0 × 1,1 em [1.5, 1.75]. `abre` = giro de cada folha (rad) */
export const FrenteNova: React.FC<{ abre?: [number, number] }> = () => (<group position={[0, 0, 4.95]} rotation={[0, Math.PI, 0]}>{[-1, 1].map((s) => <Caixa key={s} s={[1.0, 2.1, 0.08]} p={[-1.6 + s * 0.52, 1.05, 0]} m="madeiraPintada" c="#8f6fe0" />)}<Caixa s={[2.0, 1.1, 0.06]} p={[1.5, 1.75, 0]} m="cortica" c="#e3b06a" /></group>);
void (0 as unknown as V3);
