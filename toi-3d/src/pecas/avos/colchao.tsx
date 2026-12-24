import React from "react";
import type { V3 } from "../../v4/num";
/** o colchão: 1,3 (x) × 2,0 (z) × 0,26 (y). `funda` = [x, z, quanto 0..1, raio] de quem está em cima; `dobra` −1..1 curva no comprimento; `onda` = segundos desde a pancada */
export const ColchaoListrado: React.FC<{ p?: V3; r?: V3; s?: number; funda?: [number, number, number, number?][]; dobra?: number; onda?: number }> = () => null;
