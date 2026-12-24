// O POSTE DO LAGO: zero no pé. aceso 0..1; luz de verdade só com luz.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const PosteLago: React.FC<{ p?: V3; ry?: number; aceso?: number; luz?: boolean }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[0.3, 3.4, 0.3]} p={[0, [0.3, 3.4, 0.3][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
