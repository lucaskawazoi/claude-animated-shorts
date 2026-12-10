// «Nesse mundo» 9 · plano C (a sala): o que está no quadro no corte (T_BC = 16,75, câmera em [0, 0], z = 0).
// O plano B termina num mergulho pelo janelão: janelaL(SALA, C_NO_CORTE, …) tem de mostrar exatamente o 1º quadro de C.
// Posições e tamanhos em px da pintura cen-sala (1024×1536); NÃO mudam depois de publicados (só a pose, depois do corte).
// Quem não está aqui entra depois do corte, fora do quadro (a tia irrompe pela esquerda em 17,42; o tio atrás da mesa).
import { cena, figP } from "../camadas";
import type { Fig } from "../camadas";

// a sala fatiada (public/mep/prof/cen-sala-p0…p4). O prof.json dá 40 · 27,15 · 16 · 9,16 · 6; aqui a profundidade vai
// comprimida (lente mais longa; a p4, só chão e ponta da mesa, colada na p3 para a beirada direita não aparecer na TV) para a câmera ainda poder chegar perto do fundo (convidados, Kombi) sem atravessar a sala.
// Em z = 0 qualquer ds dá a mesma imagem (a Janela do plano B só usa nome, W, H e h).
export const SALA = cena("cen-sala", [20, 15, 12, 9.5, 9.2], 1024, 1536);
// d de quem pisa em cada fatia (fatias.py ponto): fundo/janela p0, chão do fundo p1, chão do meio p2, chão da frente p3
export const D_P0 = 19.95, D_P1 = 15, D_P2 = 12, D_P3 = 9.5;

// os quatro convidados sentados olhando o teto, no fundo, entre o braço do sofá e o rack (pé em y 845, chão p1)
export const CONVIDADOS: Fig = figP(SALA, "convidados-teto", 610, 845, D_P1, 246);
// a TV de 70″ no suporte da parede da direita (na d da parede da frente, p2, para não sumir atrás dela)
export const TV: Fig = figP(SALA, "tv-70", 880, 513, D_P2, 145);
// a Kombi do carreto parada do outro lado da rua, vista pelo vidro da direita do janelão (p0)
export const KOMBI: Fig = figP(SALA, "kombi-dia", 515, 568, D_P0, 82);
// o quadro do palhaço na parede do fundo, à direita do janelão (p0)
export const PALHACO: Fig = figP(SALA, "quadro-palhaco", 705, 405, D_P0, 105);

export const C_NO_CORTE: Fig[] = [PALHACO, KOMBI, TV, CONVIDADOS];
