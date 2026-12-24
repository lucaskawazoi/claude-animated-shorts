// TAPETE DE TRAPO e BRINQUEDOS DO CHÃO (arte 2)
import React from "react";
import * as V from "./velho";
export const TapeteQ: React.FC<React.ComponentProps<typeof V.Tapete6>> = (p) => <V.Tapete6 {...p} />;
/** bola, caminhão, blocos: posições do quarto */
export const BrinquedosQ: React.FC<{ ano?: 0 | 1 }> = () => null;
