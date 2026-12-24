import React from "react";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** a bola: mesma assinatura de `Bola` (v4/mundo) */
export const BolaNova: React.FC<{ p: V3; r?: number; giro?: V3; sq?: number; dir?: V3 }> = ({ p, r = 0.125 }) => <Caixa s={[r * 2, r * 2, r * 2]} rd={r * 0.9} p={p} m="couro" />;
void PI;
