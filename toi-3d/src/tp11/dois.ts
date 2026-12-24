// Os 2 primeiros minutos sozinhos (cenas 1 a 4): o render deles não para quando outra cena está em obra. ALVO=src/tp11/dois.ts …/filme.sh tp11 0 147 final
import { fonteVoz } from "../v4/palco";
import VOZ from "./voz.json";
import TEMPOS from "./tempos.json";
import { cena } from "./util";
import { fotosDe } from "./fotos";
import { CENA01 } from "./cena01";
import { CENA02 } from "./cena02";
import { CENA03 } from "./cena03";
import { CENA04 } from "./cena04";
const T = [...CENA01, ...CENA02, ...CENA03, ...CENA04, ...cena([["5a", (TEMPOS.cenas as Record<string, number>)["5"], () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null })]])];
(globalThis as any).__planos = T.map((p) => [p.id, p.t0]);
fonteVoz.v = VOZ as number[];
export const estudio = fotosDe(T);
