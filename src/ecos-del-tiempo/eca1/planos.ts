// Junta os capítulos da amostra do ECA1 (sem registerRoot, para o conferidor de bordas poder importar).
import "./medidas";
import { SHOTS_A } from "./filme-a";
import { SHOTS_B } from "./filme-b";

export const SHOTS = [...SHOTS_A, ...SHOTS_B].sort((a, b) => a.a - b.a);
