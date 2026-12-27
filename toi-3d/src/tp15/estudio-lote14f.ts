// Estúdio dos planos da torre longe da mesa e da cena 18. ALVO=src/tp15/estudio-lote14f.ts src/pecas/estudio/ver.sh 14g@0.5,18g@0.9 saida.jpg
import { fotosDe } from "./fotos";
import { PLANOS as FORA } from "./torre-fora";
import { PLANOS as P18 } from "./cena18";
export const estudio = fotosDe([...FORA, ...P18].sort((a, b) => a.t0 - b.t0), 1e9);
