import React from "react";
import type { V3 } from "../../v4/num";
/** o despertador de corda da casa. Encaixe: o ajudante preenche. */
export const DespertadorNovo: React.FC<{ p?: V3; r?: V3; s?: number; /** hora marcada */ h?: number; m?: number; /** segundos do filme (ponteiro fino e tremida) */ t?: number; /** 0 quieto .. 1 tocando (martelo entre os sinos, corpo pulando) */ toca?: number; /** 0..1 a mão em cima: sinos calados, corpo achatado */ aperta?: number }> = () => null;
