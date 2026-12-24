// A PADARIA: BalcaoPadaria (vitrine), FornoLenha, CestoPao. Zero no chão; cliente em +z.
import React from "react";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
export const BalcaoPadaria: React.FC<{ p?: V3; ry?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[2.2, 1.1, 0.7]} p={[0, [2.2, 1.1, 0.7][1] / 2, 0]} m="madeira" c="#c8794a" /></group>;
export const FornoLenha: React.FC<{ p?: V3; ry?: number; /** porta aberta 0..1 */ abre?: number; fogo?: number; t?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[1.9, 1.9, 1.6]} p={[0, 0.95, 0]} m="tijolo" c="#c8694a" /></group>;
export const CestoPao: React.FC<{ p?: V3; ry?: number; sem?: number }> = ({ p = [0, 0, 0], ry = 0 }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[0.6, 0.4, 0.4]} p={[0, 0.2, 0]} m="palha" c="#d8a860" /></group>;
