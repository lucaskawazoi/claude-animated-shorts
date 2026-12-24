// A MANGUEIRA e o QUINTAL (metros). Origem = pé da mangueira. A copa, o galho e a forquilha são os do filme: a chuva da última cena desenha a árvore por estes pontos.
import type { V3 } from "../../v4/num";
/** onde o galho do menino nasce e a ponta onde ele estava pendurado */
export const FORQ: V3 = [0.3, 2.5, 0.2], PONTA: V3 = [2.1, 3.12, 0.75];
/** centros e raios (diâmetro) das nove massas de folha */
export const COPA: V3[] = [[0, 4.7, -0.3], [1.5, 4.5, -0.6], [-1.6, 4.4, -0.2], [0.7, 5.5, -0.5], [-0.8, 5.4, -0.7], [-0.9, 3.9, 0.7], [2.5, 3.95, -0.4], [-2.4, 3.7, -0.5], [0.5, 4.0, 1.0]], RCOPA = [2.4, 2.1, 2.2, 1.8, 1.9, 1.5, 1.5, 1.5, 1.4];
/** tronco: do pé [0, −0,1, 0] por [−0,34, 1,4, 0,05] até a forca [0,12, 2,75, 0,02]; raio 0,62 no pé (raiz), 0,4 a meio, 0,23 em cima. Mangas penduradas: [x, y, z, comprimento do cabo] */
export const MANGAS: [number, number, number, number][] = [[-1.5, 3.55, 0.75, 0.42], [-0.5, 3.3, 1.15, 0.36], [0.35, 3.35, 1.45, 0.5], [2.2, 3.62, 1.7, 0.4], [-2.4, 3.15, 0, 0.34], [1.1, 3.9, 0.75, 0.3]];
