// A casca da sala: piso, paredes (azulejo embaixo, pintura com frutas em cima), rodapé e o janelão com os vasos.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** x ±5,6 · z de -4,6 a 5,0 · altura 4,5. Vão do janelão na parede do fundo: x 0,95 a 5,0, y 0,98 a 2,86. Porta e mural são de outra peça */
export const CascaCantina: React.FC<{ t: number; hora: "manha" | "recreio" }> = () => (<><Caixa s={[11.2, 0.1, 9.6]} p={[0, -0.05, 0.2]} m="granilite" c="#ffdfb4" /><Caixa s={[6.55, 4.5, 0.1]} p={[-2.325, 2.25, -4.65]} m="parede" c="#ffcf9e" /></>);
void (0 as unknown as V3);
