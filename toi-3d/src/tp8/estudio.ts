import { fonteVoz } from "../v4/palco";
import { dePlanos } from "../pecas/estudio/planos";
import VOZ from "./voz.json";
import { TODOS8 } from "./Ep";
export const estudio = dePlanos(TODOS8 as any, () => { fonteVoz.v = VOZ as number[]; });
