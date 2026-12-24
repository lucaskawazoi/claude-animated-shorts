// O guarda de rua do TP4: levanta você na feira (6.8) e para a rua inteira por sua causa (10.5b). O mesmo homem, de bigode branco.
import { MAQUINISTA } from "../cidade/moradores";
import { vesteOficio } from "../pecas/roupa/oficios";
export const GUARDA = { ...vesteOficio(MAQUINISTA, "guarda"), id: "tp4-guarda", capC: "#27345f", capD: "#161f3d" };
