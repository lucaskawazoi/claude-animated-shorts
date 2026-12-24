import React from "react";
import type { V3 } from "../../v4/num";
/** instrumentos da banda da cidade. Encaixe: o ajudante preenche. */
export const CornetaNova: React.FC<{ p?: V3; r?: V3; s?: number; /** pistões, 0 solto .. 1 apertado */ aperta?: [number, number, number] }> = () => null;
export const TamborNovo: React.FC<{ p?: V3; r?: V3; s?: number; /** pele afundada pela batida, 0..1 */ bate?: number }> = () => null;
