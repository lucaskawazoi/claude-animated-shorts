// bun src/cidade/ferramentas/contas.ts: quantos triângulos e lotes tem a cidade, sem desenhar
import { Obra } from "../obra"; import { ARV, LOTES, bairro, ruas } from "../quarteirao"; import { chao, pico, pinheiros } from "../terreno";
for (const [n, f] of Object.entries({ chao: (o: Obra) => { chao(o); pico(o); }, ruas, bairro })) { const t = performance.now(), o = new Obra(n, n === "chao" ? 160 : 72); f(o); console.log(n, o.tri(), `${(performance.now() - t).toFixed(0)} ms`, "paredes", o.paredes.length); }
console.log("lotes", LOTES.length, "pinheiros", pinheiros().length, "árvores", ARV.length);
