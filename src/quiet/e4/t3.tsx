// Trecho 3 da abertura do ep. 4 (esqueleto: quem monta este trecho reescreve este arquivo inteiro).
import type { Shot } from "../../ponzi/motor";
import type { CartaoReal } from "../pecas";
import type { Dia } from "./dia";

export const SHOTS: Shot[] = [];
export const CARTOES: CartaoReal[] = [];
export const DIAS: Dia[] = [];
// cartão do título (props de Titulo em ../pecas); null enquanto o trecho não está montado
export const TITULO: { txt: string; amarela?: string; from: number; to: number; y?: number; tam?: number } | null = null;
