// O filme inteiro no modo de quadros (arte-primeiro/ferramentas/filme/filme.sh tp11 0 147 final) e fotos de qualquer plano (ALVO=src/tp11/estudio.ts).
import { fonteVoz } from "../v4/palco";
import VOZ from "./voz.json";
import { fotosDe } from "./fotos";
import { TODOS11 } from "./Ep";
(globalThis as any).__planos = TODOS11.map((p) => [p.id, p.t0]);
fonteVoz.v = VOZ as number[];
export const estudio = fotosDe(TODOS11);
