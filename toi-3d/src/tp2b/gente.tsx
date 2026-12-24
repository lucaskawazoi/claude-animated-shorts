// TP2 «mais FORTE a cada pessoa que ACREDITA em você» · o elenco novo do episódio. Herói, Teo, Lia, Nora, Gil, avó e turma vêm da v4 sem mexer.
import "./caras";
import { Def } from "../v4/atuar";
import React from "react";
import { V } from "../v4/l1-util";
import { AdGilCtx } from "../elenco/gil-corpo";
import { corpoTurma } from "../elenco/turma-corpo";
import { vestir as rosto } from "../elenco/rosto/quem";
import { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, NORA0, TEO, TURMA, TURMA_ANTES } from "../elenco/gente";
export { TURMA };
export { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, NORA0, TEO };
/** a turma sem a Duda */
export const COLEGAS: Def[] = TURMA.filter((_, i) => i !== 2);
/** a professora de ginástica que agora dá xadrez: agasalho azul, rabo de cavalo, ombro largo. O apito vai em `cabeca`/`corpo` */
export const PROFA: Def = rosto("profa", { ...TURMA_ANTES[6], id: "profa", pessoa: corpoTurma("profa"), k: 0.62, leg: 0.96, torso: 1.0, sh: 0.4, arm: 1.0, aR: 0.105, lR: 0.112, girth: 1.02, neck: 0.05, top: "#2f7df0", topD: "#1c4fa8", legs: "#1c4fa8", shoe: "#ffffff", shoeD: "#ff8a1f", band: "#ff8a1f", hairC: "#3a1d14", hairD: "#5f3524", paint: "faixa", face: { ...TURMA_ANTES[6].face, blush: 0.2, brow: "#3a1d14", bw: 0.05 } });
/** o professor Gil do elenco, com a mesma chamada do `Gil` da v4 (`cab.tufos` arrepia, `cab.bigode` sobe os lados) */
export const Gil: React.FC<Omit<React.ComponentProps<typeof V>, "d" | "cabeca"> & { cab?: any }> = ({ cab, ...r }) => <AdGilCtx.Provider value={cab ?? SEM}><V {...r} d={GIL} /></AdGilCtx.Provider>;
const SEM = {};
