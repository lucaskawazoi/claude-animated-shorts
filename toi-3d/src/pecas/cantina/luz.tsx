// A luz da cantina na arte 2: hora, motivo e o que as coisas refletem.
import React from "react";
import { Sol } from "../../v4/luz";
import { mix } from "../../v4/num";
import type { LuzP } from "../../tp2b/lugar-cantina";
import { Ambiente } from "../luz";
export const LuzNova: React.FC<LuzP> = ({ alvo, r = 3.4, hora = "manha", k = 1, dir = [-0.55, 1, 0.75] }) => (<><Sol alvo={alvo} r={r} dir={dir} i={2.3 * k} amb={1.3 * mix(1, k, 0.6)} cor={hora === "manha" ? "#fff2dc" : "#ffdba0"} ceu={hora === "manha" ? "#dbe4ff" : "#ffe9d6"} chao="#d8a890" /><Ambiente a="manha" /></>);
