// O balcão da dona Nora: corpo, tampo, trilho de bandeja, toldo, panelão, tigela de laranja, sineta. (As prateleiras são de outra peça.)
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** corpo 4,1 × 0,72 × 0,5 centrado em [-3.25, , -3.3]; tampo com topo em y 0,79; toldo com a beira em y 2,27, z -3,05 */
export const BalcaoNora: React.FC<{ t: number; cam: V3 }> = () => (<><Caixa s={[4.1, 0.72, 0.5]} p={[-3.25, 0.36, -3.3]} m="madeiraPintada" c="#ff6fa3" /><Caixa s={[4.25, 0.07, 0.64]} p={[-3.25, 0.755, -3.3]} m="granilite" c="#fff6e2" /></>);
