// O filme no estúdio e no modo filme (ferramentas/filme/filme.sh): ALVO=src/tp15/estudio.ts src/pecas/estudio/ver.sh 01a@0.8,02c@s1.2 folha.jpg
import { FIM15, TODOS15 } from "./Ep";
import { fotosDe } from "./fotos";
(globalThis as any).__planos = TODOS15.map((p) => [p.id, p.t0]); // o modo filme pergunta à página
export const estudio = fotosDe(TODOS15, FIM15);
