// ONDE as coisas do TP7 ficam, em metros do mundo (x leste, y cima, z sul). Planos de cidade SEM `lugar` usam estes números direto.
import type { V3 } from "../v4/num";
import { pisoAv } from "../cidade/mapa";
/** quintal da casa: pé da mangueira, a ponta do galho onde ele estava (y 3,12) e o colchão embaixo dela */
export const MANG: V3 = [-160, 0, -86], COLCHAO1: V3 = [-157.9, 0, -85.25];
/** ladeira = rampa leste da ponte: x 31 (alto, 6,96 m) até 91 (chão). Pista de z −7,3 a 1,7 (meio −2,8); calçada norte z −8,1, sul z 2,6 (0,25 mais altas) */
export const pista = (x: number, z = -2.8): V3 => [x, pisoAv(x), z], calcS = (x: number, z = 2.6): V3 => [x, pisoAv(x) + 0.25, z], calcN = (x: number, z = -8.1): V3 => [x, pisoAv(x) + 0.25, z];
/** a barraca da rosquinha no alto (leste: segunda, terça e quinta; oeste: sexta) */
export const BARRACA_L: V3 = [35, pisoAv(35), 0.9], BARRACA_O: V3 = [-35, pisoAv(35), -6.4];
export const COLCHAO2: V3 = [43, pisoAv(43) + 0.25, 2.7];
/** pé da ladeira: a poça na pista, junto da calçada sul; o banco do avô na calçada norte, de frente para ela */
export const POCA: V3 = [94.5, 0.02, 0.3], BANCO9: V3 = [94, 0.25, -8.5];
export const CHAFARIZ: V3 = [84.5, 0.1, 8.6], PORTAO: V3 = [150, 0, -34];
/** ponto onde não passa mais ônibus: beira da rua t-oeste-1, virado para o leste */
export const PONTOV: V3 = [-180.6, 0, 40];
/** sexta: rampa oeste (x −31 → −91), rua x −88 (z −8 → −90), largo, porta da estação */
export const PORTA_EST: V3 = [-72, 0, -107.3];
/** plataforma oeste: piso 1,1; vai de x −81,8 a −75 (beira do trilho) e de z −141 a −111 */
export const PISO_P = 1.1, BANCO_P: V3 = [-79.6, 1.1, -135], RELOGIO_P: V3 = [-77.4, 1.1, -128.6], TRILHO_X = -72;
