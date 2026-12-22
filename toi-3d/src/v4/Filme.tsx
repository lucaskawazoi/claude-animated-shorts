// Os primeiros 2 min da v4: a lista de planos das cenas 1–4 (cada cena num arquivo).
import React from "react";
import { Filme } from "./palco";
import { CENA1 } from "./cena1";
import { CENA2 } from "./cena2";
import { CENA3 } from "./cena3";
import { CENA4 } from "./cena4";
export const V4_FIM = 133.96;
export const V4Filme: React.FC<{ leve?: boolean }> = ({ leve }) => <Filme planos={[...CENA1, ...CENA2, ...CENA3, ...CENA4]} fim={V4_FIM} leve={leve} />;
