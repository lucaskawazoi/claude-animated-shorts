// JANELA e CORTINA (arte 2)
import React from "react";
import * as V from "./velho";
export const CortinaQ: React.FC<React.ComponentProps<typeof V.Cortina6>> = (p) => <V.Cortina6 {...p} />;
import { Janela } from "../../v4/quarto";
export const JanelaQ: React.FC<React.ComponentProps<typeof Janela>> = (p) => <Janela {...p} />;
