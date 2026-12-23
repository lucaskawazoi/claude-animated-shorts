// bun scripts/tp8-planos.tsx <expressão> [frações=0.6] → quadros (um por plano e fração), separados por vírgula. Sem fração "lista": id, começo, duração.
import "./tp8-dom";
const { CENAS8 } = await import("../src/tp8/cenas"), { FIM8 } = await import("../src/tp8/tempo"); export {};
const [re = ".", fr = "0.6"] = process.argv.slice(2), P = [...CENAS8].sort((a, b) => a.t0 - b.t0), R = new RegExp(re), out: number[] = [];
P.forEach((p, i) => { if (!R.test(p.id)) return; const d = (P[i + 1]?.t0 ?? FIM8) - p.t0; if (fr === "lista") console.log(p.id.padEnd(9), p.t0.toFixed(2), d.toFixed(2)); else for (const f of fr.split(",")) out.push(Math.min(Math.floor((p.t0 + d) * 25) - 1, Math.max(Math.ceil(p.t0 * 25), Math.round((p.t0 + d * Number(f)) * 25)))); });
if (fr !== "lista") console.log(out.join());
