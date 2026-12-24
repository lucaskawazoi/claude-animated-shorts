import React from "react";
import type { V3 } from "../../v4/num";
/** O PONTO onde não passa mais ônibus: origem no chão, no meio da frente, +z = rua. Dois postes em x ±1,15 (z −0,4), teto de 2,7 x 1,25 torto a y 2,38, vidro de fundo em z −0,44 (y 0,9 a 2,0), banco com assento a y 0,47 (2,1 m, z −0,14), placa redonda no poste em x 1,75 com o ônibus desenhado (sem letra) */
export const PontoVelho: React.FC<{ p?: V3; ry?: number; t: number }> = () => null;
