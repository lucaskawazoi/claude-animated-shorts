// Os 2 primeiros minutos do TP15 v12 no estúdio e no modo filme (máquina de apoio e nuvem): ALVO=src/tp15v12/estudio.ts
import { FIM1512, TODOS1512 } from "./Ep";
import { fotosDe } from "../tp15/fotos";
(globalThis as any).__planos = TODOS1512.map((p) => [p.id, p.t0]); // o modo filme pergunta à página
export const estudio = fotosDe(TODOS1512 as any, FIM1512);
