import React from "react";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** coleira: anel de raio `r` no plano do chão, fivela atrás, medalha na frente (+z). Origem no centro do anel */
export const ColeiraNova: React.FC<{ p?: V3; r?: V3; raio?: number; larg?: number; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.26, 0.04, 0.26]} m="couro" c="#e2352f" /></group>;
/** guia de `a` até `b`, com barriga `folga` */
export const GuiaNova: React.FC<{ a: V3; b: V3; folga?: number; d?: number }> = ({ a }) => <Caixa s={[0.05, 0.02, 0.2]} p={a} m="couro" c="#e2352f" />;
void PI;
