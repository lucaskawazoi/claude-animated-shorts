// Os capítulos do Short de quarta (16/12, a caixa do casaco). Quem coordena acrescenta aqui; o montador não edita.
import type { Shot } from "../quempaga/motor";
import type { NumDef } from "./pecas";
import * as C1 from "./eq1";
import * as C2 from "./eq2";
export type Capitulo = { SHOTS: Shot[]; NUMS: NumDef[]; CLARAO?: number[] };
const CAPS: Capitulo[] = [C1, C2];
export default CAPS;
