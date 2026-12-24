import React from "react";
import type { V3 } from "../../v4/num";
/** O ALTO-FALANTE da plataforma: corneta de lata, preso ao pilar por trás (−z), a boca para +z, 0,48 de diâmetro. `fala` 0..1 = treme e solta as ondas */
export const AltoFalante: React.FC<{ p?: V3; ry?: number; fala?: number; t: number }> = () => null;
/** O BROCHE da senhora: disco de 1 m no eixo z (use `s` 0,12), moldura de latão e o retrato pintado dele: um homem de quepe de ferroviário, de costas para nada, sorrindo de boca fechada */
export const Broche: React.FC<{ p: V3; r?: V3; s?: number }> = () => null;
