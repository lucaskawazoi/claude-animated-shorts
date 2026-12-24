import React from "react";
import { PI, V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** caixa de ferramenta da mãe: `abre` 0..1 */
export const CaixaFerramenta: React.FC<{ p?: V3; r?: V3; s?: number; abre?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.45, 0.2, 0.2]} p={[0, 0.1, 0]} m="metalPintado" c="#e8453b" /></group>;
/** martelo de carpinteiro, cabo para baixo: origem na ponta do cabo, 0,33 de comprimento */
export const MarteloNovo: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.03, 0.33, 0.03]} p={[0, 0.165, 0]} m="madeira" c="#c8794a" /></group>;
void PI;
