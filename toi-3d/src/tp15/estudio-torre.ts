// Estúdio só dos planos da torre e do pátio final (14 a 17). ALVO=src/tp15/estudio-torre.ts src/pecas/estudio/ver.sh 14l@0.4 saida.jpg
import { fotosDe } from "./fotos";
import { CENA14 } from "./cena14";
import { CENA15 } from "./cena15";
import { CENA16 } from "./cena16";
import { CENA17 } from "./cena17";
export const estudio = fotosDe([...CENA14, ...CENA15, ...CENA16, ...CENA17].sort((a, b) => a.t0 - b.t0), 1e9);
