import React from "react";
import type { V3 } from "../../v4/num";
/** a mangueira do quintal: origem no pé; `t` = vento; `quebra` 0..1 = o galho dele (FORQ → PONTA) desce e pende por uma lasca; `treme` 0..1 = sacudida; `semGalho` = depois do tombo */
export const Mangueira: React.FC<{ p?: V3; ry?: number; t: number; quebra?: number; treme?: number; semGalho?: boolean }> = () => null;
/** uma manga: cabo de `fio` metros para cima do ponto p; corpo ≈ 0,2 × 0,27 */
export const Manga: React.FC<{ p: V3; s?: number; r?: V3; fio?: number }> = () => null;
/** a mudinha da última cena: 1,1 m, com estaca e um laço da cor do moletom (#17a38f) */
export const Muda: React.FC<{ p?: V3; t: number }> = () => null;
