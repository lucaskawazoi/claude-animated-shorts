// «Nesse mundo» 9 · plano C (a sala): o que está no quadro no corte (T_BC = 17,40, câmera em [0, 0], z = 0).
// O plano B termina num mergulho pelo janelão: janelaL(SALA, C_NO_CORTE, …) tem de mostrar exatamente o 1º quadro de C.
// Posições e tamanhos em px da pintura cen-sala (1024×1536); NÃO mudam depois de publicados (só a pose, depois do corte).
// v2 (T_BC 16,75 → 17,40): a tia já está no lugar dela no corte (o balão dela entra em 17,42); o rótulo «…MARROM.» saiu.
// Quem não está aqui entra depois do corte, fora do quadro (o tio, o Robson disfarçando).
import { cena, figP } from "../camadas";
import type { Fig } from "../camadas";

// a sala fatiada (public/mep/prof/cen-sala-p0…p4). O prof.json dá 40 · 27,15 · 16 · 9,16 · 6; aqui a profundidade vai
// comprimida (lente mais longa) para a câmera ainda poder chegar perto do fundo (convidados, Kombi) sem atravessar a sala.
// v2: as fatias de CHÃO (p1…p4) ficam todas na mesma profundidade: com a câmera andando, fatias de chão em d diferentes
// rasgavam o piso numa linha horizontal. Em z = 0 qualquer ds dá a mesma imagem (a Janela do plano B só usa nome, W, H e h).
export const SALA = cena("cen-sala", [20, 12, 12, 12, 12], 1024, 1536);
// d de quem pisa em cada fatia: fundo/janela p0; o resto da sala (chão de p1 a p4) num plano só, em 12. As figuras ficam
// na frente desse plano por camada (ordem), na d onde pisam no piso pintado (o chão não tem mais paralaxe interna).
export const D_P0 = 19.95, D_P1 = 12, D_P2 = 12, D_P3 = 12;

// os quatro convidados sentados olhando o teto, no fundo, entre o braço do sofá e o rack (pé em y 845)
export const CONVIDADOS: Fig = figP(SALA, "convidados-teto", 610, 845, D_P1, 246);
// a TV de 70″ no suporte da parede da direita
export const TV: Fig = figP(SALA, "tv-70", 880, 513, D_P2, 145);
// a Kombi do carreto parada do outro lado da rua, vista pelo vidro da direita do janelão (p0)
export const KOMBI: Fig = figP(SALA, "kombi-dia", 515, 568, D_P0, 82);
// o quadro do palhaço na parede do fundo, à direita do janelão (p0)
export const PALHACO: Fig = figP(SALA, "quadro-palhaco", 705, 405, D_P0, 105);
// a tia na frente do sofá, de bacia no peito (fala logo depois do corte)
export const TIA_F: Fig = figP(SALA, "neide-bacia", 280, 1100, D_P3, 534);

export const C_NO_CORTE: Fig[] = [PALHACO, KOMBI, TV, CONVIDADOS, TIA_F];
