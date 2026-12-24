// Luz do TP5 na arte 2: a pele tem exposição própria (`PELE`); a `Tela` zera a cada quadro e quem ilumina acerta. De dia o papel do boneco estoura: aqui ele desce e ganha volta.
import React from "react";
import { arte2 } from "../pecas/arte";
import { PELE } from "../pecas/materia";
import { Sol as SolComum } from "../v4/luz";
import type { V3 } from "../v4/num";

export const Pele5: React.FC<{ e?: number; volta?: number; quente?: number }> = ({ e = 0.74, volta = 0.9, quente = 0.25 }) => { if (arte2()) PELE.value.set(e, volta, quente); return null; };
export const Sol: React.FC<React.ComponentProps<typeof SolComum>> = (p) => <><Pele5 /><SolComum {...p} /></>;
export const dia = (alvo: V3, r = 7, o: any = {}) => <Sol alvo={alvo} r={r} {...o} />;
