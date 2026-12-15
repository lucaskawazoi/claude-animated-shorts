// Os capítulos do Short. Quem coordena acrescenta aqui; o montador não edita. Cada um exporta SHOTS, NUMS e CLARAO.
import type { Shot } from "../quempaga/motor";
import type { NumDef } from "./pecas";
import * as C1 from "./eo1";
import * as C2 from "./eo2";
import * as C3 from "./eo3";
import * as C4 from "./eo4";
export type Capitulo = { SHOTS: Shot[]; NUMS: NumDef[]; CLARAO?: number[] };
const CAPS: Capitulo[] = [C1, C2, C3, C4];
export default CAPS;
