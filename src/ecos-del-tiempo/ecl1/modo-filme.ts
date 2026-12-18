// Modo filme (EdtEcl1Filme1a4, filme1a4.tsx): quando os blocos entram no filme contínuo, cada composição de bloco desenha só a
// IMAGEM — sem a legenda dela (o filme tem uma legenda única), sem o título de capítulo e sem entrar do preto; `saida` diz se o
// bloco ainda escurece no fim (só o último, que é o fim do filme). Fora do filme o valor é null e as composições antigas
// (EdtEcl1Real, EdtEcl1Cap1..3) ficam exatamente como eram.
import { createContext } from "react";
export const ModoFilme = createContext<{ saida: boolean } | null>(null);
