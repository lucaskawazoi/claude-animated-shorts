// medidas do gigante em pé e prédios em volta do fim da avenida (só conferência): bun scripts/tp8-gig.tsx
import "./tp8-dom";
const { REST, solve } = await import("../src/v4/atuar"), { GIG, KGIG } = await import("../src/tp8/gigante"), { LOTES, andares } = await import("../src/cidade/quarteirao"), { rnd } = await import("../src/cidade/obra"); export {};
const j = solve(GIG, REST, { pos: [0, 0, 0], ry: 0, k: KGIG }), f = (v: { clone: () => any }) => v.clone().applyMatrix4(j.root).toArray().map((n: number) => n.toFixed(1)).join(",");
console.log("KGIG", KGIG, "quadril", f(j.pel), "pescoço", f(j.neck), "cabeça", f(j.head), "tornozelos", j.ank.map(f).join(" | "), "ombros", j.sho.map(f).join(" | "));
for (const l of LOTES) if (l.x > -270 && l.x < -176 && Math.abs(l.z) < 26) console.log("lote", l.x.toFixed(1), l.z.toFixed(1), "w", l.w.toFixed(1), "d", l.d.toFixed(1), "ry", l.ry.toFixed(1), "andares", andares(l.x, l.z, rnd(l.s * 2.3)).toFixed(2), l.rua);
