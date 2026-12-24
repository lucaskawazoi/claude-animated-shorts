// O conversível da mãe do Teo, que ficava em bloco liso: carroceria do bairro (`cascoL`), roda de verdade, para-brisa riscado, e o que a família larga no banco. Mesmo tamanho, eixo e volante do `Conversivel` da v4; frente em +x, chão em y = 0.
import { M, Obra, mescla } from "../../cidade/obra";
import { V3 } from "../../v4/num";
import { PT, leque, mancha } from "./casas";
import { mochila } from "./esquina";
import { Massa, poe } from "./fachada";
import { cascoL, farolL, rodaL } from "./veiculo";

const C = "#38b4a6", O3: V3 = [0, 0, 0];
export const carroMae = (o: Obra) => {
  cascoL(o, C, { L: 3.5, cab: [-1.0, 0.44], teto: false, e: 2.1, faixa: "#fff3dc", volante: 0.3 }); ([[1.05, 1], [1.05, -1], [-1.05, 1], [-1.05, -1]] as [number, number][]).forEach(([x, l], i) => rodaL(o, [x, 0.32, l * 0.66], 0.32, 0.2, l, { aro: i === 2 ? "#c9c3d6" : "#fff3dc", s: i * 1.7 }));
  // banco de trás: mochila do treino, bola e a toalha que escapou por cima da porta
  o.em([-0.72, 0.62, -0.26], 0.5, () => mochila(o, "#ff8a3c", 1)); const t = new Massa(); t.malha(7, 12, (i, j) => { const v = j / 12, s = v * 0.75, x = -0.72 - (i / 7 - 0.5) * 0.3 + 0.012 * Math.sin(v * 9), a = Math.min(1, Math.max(0, (s - 0.24) / 0.1)); return { p: [x, 0.845 - (a > 0 ? (s - 0.24) * a : 0) + 0.012 * Math.sin(i * 1.6), 0.42 + Math.min(s, 0.24 + 0.06 * a) + 0.012 * Math.sin(i * 1.9 + v * 5)], u: i * 0.05, v: s }; }); poe(o, t, "#ff8fb4", { m: M.listra, k: [0, 0] }, O3, () => 1.1);
  // folha seca no capô e passarinho que mirou bem
  const f = new Massa(); leque(f, [[1.2, 0.822, 0.2], [1.26, 0.824, 0.27], [1.36, 0.822, 0.3], [1.3, 0.824, 0.2]], [0, 1, 0]); poe(o, f, "#d9803a", { m: M.folha, ...PT }); const c = new Massa(); mancha(c, 0.07, 0.06, 3, (u, v) => [-1.42 + u, 0.812, -0.22 - v], [0, 1, 0], 11, 0.35); poe(o, c, mescla("#ffffff", C, 0.12), PT);
};
/** o farol que arregala na buzinada, por cima do farol do carro */
export const farolMae = (o: Obra) => farolL(o, [0, 0, 0], 0.13, "#fff3dc", { k: [0, 1.5] }, "#fff3c4", 0.07);
