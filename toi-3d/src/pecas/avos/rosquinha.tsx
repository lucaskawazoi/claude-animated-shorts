import React from "react";
import type { V3 } from "../../v4/num";
/** A ROSQUINHA GIGANTE da barraca, em pé no plano XY, centro na origem: raio do meio 0,72, tubo 0,36 (2,16 de diâmetro), cobertura rosa para +z. No filme vai com `s` 1,4 e amassa por eixo. `giro` = rola em z; `faltam` = dois buracos onde havia confeito; `digital` 0..1 = marca de dedo gigante na cobertura */
export const RosquinhaGigante: React.FC<{ s?: V3 | number; giro?: number; faltam?: boolean; digital?: number }> = () => null;
