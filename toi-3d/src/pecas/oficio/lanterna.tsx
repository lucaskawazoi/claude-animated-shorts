import React from "react";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** lanterna de mão de `a` (meio do cabo) apontada para `b`: mesma assinatura de `Lanterna` (tp2/coisas-praca3) */
export const LanternaNova: React.FC<{ a: V3; b: V3; acesa?: boolean }> = ({ a }) => <Caixa s={[0.24, 0.07, 0.07]} p={a} m="metalPintado" c="#e8453b" />;
void PI;
