// @ts-nocheck
// Onde cada plano começa e acaba (segundos e quadros): ~/.local/bin/bun src/tp3/ferramentas/tempos.tsx [de s] [até s]
import "../../cidade/ferramentas/dom";
const { TODOS3 } = await import("../Ep3"), { FIM3 } = await import("../tempo"), [a = 0, b = 1e9] = process.argv.slice(2).map(Number);
TODOS3.forEach((p, i) => { const t1 = TODOS3[i + 1]?.t0 ?? FIM3; if (t1 > a && p.t0 < b) console.log(p.id, p.t0.toFixed(2), t1.toFixed(2), Math.ceil(p.t0 * 25), Math.ceil(t1 * 25) - 1); });
