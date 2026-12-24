// A ESTAÇÃO em metros, no eixo do lugar (o mesmo da cidade: `casaDe("estacao")`): ponha tudo dentro de <group position={[-72, 0, -122]}>. x = 0 é o meio do trilho; −z é o norte (de onde o trem vem); +x leste.
// Plataforma oeste (a do filme): piso em y 1,1; beira do trilho em x −3; fundo (gramado) em x −9,8; de z −19 (norte) a +11 (porta do prédio, em z 10,5).
import type { V3 } from "../../v4/num";
export const PISO = 1.1, BEIRA = -3, FUNDO = -9.8, Z0 = -19, Z1 = 11;
/** pilares: x −8,6, z a cada 6 m; a viga sobe do pilar (y 5,5) até a cumeeira sobre o trilho (x 0, y 8,4); beiral em x −10, y 5,05 */
export const PILAR_X = -8.6, PILARES = [-16, -10, -4, 2, 8], TOPO_PILAR = 5.5, BEIRAL: [number, number] = [-10, 5.05], CUMEEIRA: [number, number] = [0, 8.5];
/** o banco do filme: de costas para o gramado, olha para +x (o trilho). Assento em y 0,47 do piso; 1,5 m de largura (ao longo de z) */
export const BANCO: V3 = [-7.6, PISO, -13], BANCOS_Z = [-13, -1, 11];
/** o relógio de coluna: mostrador com centro a 3,2 m do piso e 1 m de diâmetro (não mude: a rosquinha apoia nele) */
export const RELOGIO: V3 = [-5.4, PISO, -6.6];
export const MUNDO: V3 = [-72, 0, -122];
