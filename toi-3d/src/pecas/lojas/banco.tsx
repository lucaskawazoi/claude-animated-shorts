// O BANCO DO LAGO: zero no chão, no meio; quem senta olha para +z. Tampo a 0,46 m.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const BancoLago: React.FC<{ p?: V3; ry?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[1.9, 0.46, 0.5]} p={[0, [1.9, 0.46, 0.5][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
