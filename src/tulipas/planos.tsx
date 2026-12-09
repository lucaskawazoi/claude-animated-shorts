// Junta os capítulos do longo «tulipas». Cada capN.tsx exporta seus planos com tempos absolutos (palavras.json).
import type { Shot } from "../ponzi/motor";
import { CAP0 } from "./cap0";
import { CAP1 } from "./cap1";
import { CAP2 } from "./cap2";
import { CAP3 } from "./cap3";
import { CAP4 } from "./cap4";
import { CAP5A } from "./cap5a";
import { CAP5B } from "./cap5b";
import { CAP6 } from "./cap6";
export const SHOTS: Shot[] = [...CAP0, ...CAP1, ...CAP2, ...CAP3, ...CAP4, ...CAP5A, ...CAP5B, ...CAP6];
