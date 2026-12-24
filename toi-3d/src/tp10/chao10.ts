// O chão de verdade da avenida: asfalto a 0,02, rampa da ponte e as travessias elevadas (a calçada atravessa a rua a 0,15). Quem confere pé contra chão é `linha/tp10/pes.tsx`.
import { sm } from "../v4/num";
import { pisoAv } from "../cidade/mapa";
/** altura do piso da avenida em x (pista, z ≈ −2,6): a bicicleta sobe e desce na travessia */
export const yAv = (x: number) => pisoAv(x) + 0.02 + 0.13 * [[-181, -171], [-123, -113]].reduce((m, [a, b]) => Math.max(m, sm(a - 0.5, a, x) * (1 - sm(b, b + 0.5, x))), 0);
