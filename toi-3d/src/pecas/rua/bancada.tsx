// As peças da rua, uma por uma, na bancada. São as mesmas funções que a cidade chama (`Obra`): mudou lá, mudou aqui.
import React from "react";
import type { Peca } from "../Bancada";
import { arte2 } from "../arte";
import { useTexturas } from "../materia";
import { Fixo } from "../../cidade/malhas";
import { poeHora } from "../../cidade/materia";
import { Obra } from "../../cidade/obra";
import { banco, carro, hidrante, lixeira, canteiro } from "../../cidade/miudeza";
import { casinha, poste, predio } from "../../cidade/quarteirao";
import { arvore } from "../../cidade/lugares/casa-coisas";
import { peca2 } from "./varal";
import { banca, bancoPraca, bebedouro, bicicletario, caixaCorreio, floreira, frade, lixeiraQuadrada, parquimetro, placaRedonda } from "./mobilia";
type F = (o: Obra) => void;
const Da: React.FC<{ n: string; f: F }> = ({ n, f }) => { useTexturas(arte2()); poeHora(15, 0, {}); return <Fixo nome={`bancada-${n}`} f={f} cam={[0, 1, 6]} perto={1e6} traco={1e6} />; };
const pc = (nome: string, cx: Peca["cx"], f: F, velha = false, k: Partial<Peca> = {}): Peca => ({ nome: `rua-${nome}`, cx, nova: () => <Da n={nome} f={f} />, hoje: velha ? () => <Da n={nome} f={f} /> : undefined, luz: "rua", ...k });
export const PECAS: Peca[] = [
  pc("poste", [1.6, 6, 1.6], (o) => poste(o, 0, 0), true), pc("banco", [1.6, 0.9, 0.7], banco, true), pc("banco-praca", [1.7, 1, 0.8], (o) => bancoPraca(o, "#e08a3c")),
  pc("hidrante", [0.5, 0.8, 0.5], hidrante, true), pc("lixeira", [0.6, 0.95, 0.6], (o) => lixeira(o), true), pc("lixeira-tampa", [0.7, 1.1, 0.7], (o) => lixeiraQuadrada(o, "#3fae6a")),
  pc("canteiro", [2.4, 0.9, 1.2], (o) => canteiro(o, 2.2, 1, 3), true), pc("floreira", [1.2, 0.9, 0.6], floreira), pc("frade", [0.35, 1, 0.35], (o) => frade(o, 1)), pc("placa-caracol", [0.8, 2.9, 0.4], placaRedonda),
  pc("correio", [0.7, 1.4, 0.6], caixaCorreio), pc("bebedouro", [0.6, 1.1, 0.6], bebedouro), pc("parquimetro", [0.4, 1.5, 0.4], parquimetro), pc("banca", [2.1, 2.4, 1.3], banca), pc("bicicletario", [2.2, 1.1, 1.8], bicicletario),
  pc("carro", [3.2, 1.6, 1.6], (o) => carro(o, "#e8453b", 3), true), pc("carro-branco", [3.2, 1.6, 1.6], (o) => carro(o, "#f7f5ff", 7), true), pc("arvore", [3.6, 4.8, 3.6], (o) => arvore(o, 0, 0, 1, 0, "#62bd4e"), true), pc("laranjeira", [3.6, 4.8, 3.6], (o) => arvore(o, 0, 0, 1, 1, "#4fae52", "#ff8a3c"), true),
  pc("varal", [2.6, 0.95, 0.2], (o) => { o.barra([-1.35, 0.93, 0], [1.35, 0.93, 0], 0.008, "#e9e2f2"); ["#e8453b", "#2f7df0", "#ffc42e", "#38c06a", "#8a55dd"].forEach((c, i) => o.em([-1.05 + i * 0.53, 0.92, 0], 0, () => peca2(i, c)(o))); }, false, { parede: false, alto: 0.1 }),
  pc("casinha", [8, 7, 7], (o) => casinha(o, 7, 6, 2, "#f2b04a", 5), true), pc("predio", [11, 17, 9], (o) => predio(o, 10, 8, 5, "#79b4d6", 9), true),
];
