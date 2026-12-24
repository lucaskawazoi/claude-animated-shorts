// Mesa comprida da cantina com os dois bancos presos.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** mesma pegada da `MesaC`: tampo 2,55 × 0,72 com o topo em y 0,66; bancos de 0,26 em z ±0,62, topo em y 0,355 */
export const MesaComprida: React.FC<{ p: [number, number]; c?: string }> = ({ p, c = "#35c4b0" }) => (<group position={[p[0], 0, p[1]]}><Caixa s={[2.55, 0.05, 0.72]} p={[0, 0.635, 0]} m="plasticoBrilho" c={c} />{[-1, 1].map((s) => <Caixa key={s} s={[2.45, 0.05, 0.26]} p={[0, 0.33, s * 0.62]} m="madeira" c="#ffc42e" />)}</group>);
void (0 as unknown as V3);
