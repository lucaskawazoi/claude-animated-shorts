import React from "react";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../formas";
import type { Def } from "../../v4/atuar";
/** o tênis de todo mundo: mesma origem e mesmas medidas de `Tenis` (v4/ator). `pe` −1 esquerdo, +1 direito */
export const TenisNovo: React.FC<{ d: Def; lod: number; pe?: 1 | -1 }> = () => <Caixa s={[0.2, 0.2, 0.36]} p={[0, -0.02, 0.07]} m="algodao" c="#fff2d8" />;
void PI; export type _ = V3;
