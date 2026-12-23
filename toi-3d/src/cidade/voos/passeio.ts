// O passeio de domingo: VOO 2 + CORRIDA + VOO 3, três filmes colados sem corte no mesmo relógio do mundo (o VOO 2 começa no segundo 60).
import { emenda } from "./emenda"; import * as E from "./v2a"; import * as F from "./v2b";
export const J = emenda([E, F], [0, 0.5]);
/** segundo do mundo em que a CORRIDA começa */
export const BASE = Math.round((60 + J.fim) * 1000) / 1000;
