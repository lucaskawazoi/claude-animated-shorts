// A MARGEM: faixa de terra e grama que desce na água; zero na linha da água, terra em +z, água em −z.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const MargemLago: React.FC<{ p?: V3; ry?: number; w?: number; sem?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[6, 0.05, 3]} p={[0, [6, 0.05, 3][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
