// A ÁGUA DO LAGO: retângulo x, z em metros, nível y. Função pura de t.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const AguaLago: React.FC<{ p?: V3; ry?: number; t?: number; x?: [number, number]; z?: [number, number]; hora?: "dia" | "tarde" | "noite" | "estrelas" | "manha" }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[4, 0.05, 4]} p={[0, [4, 0.05, 4][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
