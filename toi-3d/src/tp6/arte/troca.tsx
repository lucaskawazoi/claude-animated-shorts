// TP6 · com a arte nova, a peça nova; as duas têm as mesmas medidas e props. `mao` = o que a mão segura leva contorno
import React from "react";
import { NaMao, arte2 } from "../../pecas/arte";
export const troca = <P extends object>(A: React.FC<P>, N: React.FC<any>, mao = false): React.FC<P> => (p) => (!arte2() ? <A {...p} /> : mao ? <NaMao><N {...p} /></NaMao> : <N {...p} />);
