// O pó do filme: na arte 2, o tufo de verdade; no esboço, a nuvenzinha da v4.
import React from "react";
import { arte2 } from "../pecas/arte";
import { PoeiraNova } from "../pecas/estacao/vapor";
import { Poeira as Hoje } from "../v4/efeitos";
export const Poeira: typeof Hoje = (x) => (arte2() ? <PoeiraNova {...x} /> : <Hoje {...x} />);
