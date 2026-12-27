// Só a abertura (cenas 1 a 3), para fotografar enquanto as outras ainda estão sendo escritas: ALVO=src/tp15/estudio-abre.ts
import { CENA01 } from "./cena01";
import { CENA02 } from "./cena02";
import { CENA03 } from "./cena03";
import { CENA07 } from "./cena07";
import { CENA19 } from "./cena19";
import { fotosDe } from "./fotos";
const T = [...CENA01, ...CENA02, ...CENA03, ...CENA07, ...CENA19];
(globalThis as any).__planos = T.map((p) => [p.id, p.t0]);
export const estudio = fotosDe(T, 1e9);
