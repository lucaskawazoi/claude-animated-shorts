import React from "react";
import type { V3 } from "../../v4/num";
/** balde e regador da casa. Encaixe: o ajudante preenche. */
export const BaldeNovo: React.FC<{ p?: V3; r?: V3; s?: number; /** cor do que tem dentro; sem cor = vazio */ cheio?: string; /** 0 = alça deitada na borda, 1 = em pé (na mão) */ alca?: number }> = () => null;
export const RegadorNovo: React.FC<{ p?: V3; r?: V3; s?: number }> = () => null;
