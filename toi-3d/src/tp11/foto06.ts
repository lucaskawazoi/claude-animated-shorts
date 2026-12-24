import React from "react";
import { fotosDe } from "./fotos";
import { CENA06 } from "./cena06";
import { Aperto, MesaDomino } from "./coisas-06";
import { LuzCara } from "./coisas-04";
const T = (id: string, t0: number, o: any, cam?: any): any => ({ id, t0, f: () => ({ arte: 2, vin: 0.2, ao: 0.1, cam: cam ?? { p: [0.0, 1.16, 0.92], l: [-0.05, 0.79, 0.04], fov: 29 }, foco: [-0.08, 0.78, 0.05], faixa: 0.4, boke: 1.4, luz: React.createElement(React.Fragment, null, React.createElement("hemisphereLight", { args: ["#fff0dc", "#d8906c", 1.25] }), React.createElement(LuzCara, { de: [-1.5, 3, 3], a: [0, 0.8, 0], k: 1.6 })), nos: React.createElement(React.Fragment, null, React.createElement(MesaDomino), React.createElement(Aperto, { p: [-0.08, 0.78, 0.05], junta: 1, ap: 0, ...o })) }) });
export const estudio = fotosDe([...CENA06, T("x1", 900, { junta: 0.35 }), T("x2", 902, {}), T("x3", 904, { fa: 0.3, fb: 0.8, des: 0.45, ap: 1 }), T("x4", 906, { fa: 0.9, fb: 0.3 }, { p: [0.1, 0.9, 1.0], l: [-0.05, 0.79, 0.04], fov: 28 })]);
