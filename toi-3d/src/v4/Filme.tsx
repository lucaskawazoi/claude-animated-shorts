// Os primeiros 2 min da v4: a lista de planos das cenas 1–4 (cada cena num arquivo).
import React from "react";
import { Filme } from "./palco";
import { CENA1 } from "./cena1";
export const V4_FIM = 36.52;
export const V4Filme: React.FC<{ leve?: boolean }> = ({ leve }) => <Filme planos={CENA1} fim={V4_FIM} leve={leve} />;
