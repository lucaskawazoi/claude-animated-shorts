// MESINHA, PANINHO, VASO DA AVÓ e MARGARIDA (arte 2)
import React from "react";
import * as V from "./velho";
export const Mesinha: React.FC<React.ComponentProps<typeof V.MesaVaso>> = (p) => <V.MesaVaso {...p} />;
export const VasoAvo: React.FC<React.ComponentProps<typeof V.Vaso6>> = (p) => <V.Vaso6 {...p} />;
export const PetalaQ: React.FC<React.ComponentProps<typeof V.Petala>> = (p) => <V.Petala {...p} />;
/** chinelo vermelho da avó: 1 de comprimento em y (dedos em +y), sola em −z; `s` em metros (0,27) */
export const ChineloAvo: React.FC<{ p?: [number, number, number]; r?: [number, number, number]; q?: import("three").Quaternion; s?: number }> = () => null;
