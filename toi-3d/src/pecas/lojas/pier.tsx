// O PÍER: zero na margem, no nível do tablado; avança para −z.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const PierLago: React.FC<{ p?: V3; ry?: number; comp?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[2.3, 0.12, 6]} p={[0, [2.3, 0.12, 6][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
