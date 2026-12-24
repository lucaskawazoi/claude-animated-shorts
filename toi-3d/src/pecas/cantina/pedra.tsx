// A pedra onde mora o pote que ninguém abre: pedra, lasca, musgo, florzinha.
import React from "react";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
/** base 0,82 de largura, topo plano de 0,44 em y 0,42 (o pote mora ali). O pote, a lousinha e a teia vêm de fora */
export const PedraNova: React.FC<{ t: number }> = () => (<Caixa s={[0.7, 0.42, 0.7]} p={[0, 0.21, 0]} m="pedra" c="#a79ad0" />);
void (0 as unknown as V3);
