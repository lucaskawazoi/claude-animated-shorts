// só para foto rápida (perto.mjs): o vagão 1 e a ponte sem o resto do lugar
import { vagao } from "../lugares/serra-coisas";
export const vagao1 = vagao(1), vagao2 = vagao(2);
import { onibus } from "../lugares/rio-coisas";
import { dentroG } from "../../pecas/rua/dentro";
import { LUZ_TRASEIRA, traseiraOnibus } from "../../pecas/rua/onibus-tras";
export const onibusA = onibus("#ffc42e", "#e8453b"), gTraseira = () => dentroG("traseira-onibus-a", traseiraOnibus("#ffc42e", "#e8453b"), LUZ_TRASEIRA);
