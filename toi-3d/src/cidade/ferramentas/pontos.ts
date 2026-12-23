// bun src/cidade/ferramentas/pontos.ts [hora]: confere `../pontos.ts` sem desenhar (câmera dentro de parede, alvo tapado, pé enterrado ou no ar) e imprime a linha de vistas do `ver.sh`
import "./dom"; import { V3 } from "../../v4/num";
const { caixas, teto } = await import("../alturas"), { PONTOS } = await import("../pontos"), C = caixas(), h = process.argv[2] ?? "12"; let ruim = 0;
const dentro = (p: V3) => C.find((c) => { const a = p[0] - c.p[0], b = p[2] - c.p[2], k = Math.cos(c.ry), s = Math.sin(c.ry); return Math.abs(p[1] - c.p[1]) < c.s[1] / 2 && Math.abs(a * k - b * s) < c.s[0] / 2 && Math.abs(a * s + b * k) < c.s[2] / 2; });
const diz = (...x: unknown[]) => { ruim++; console.error("⚠️", ...x); };
for (const [n, q] of Object.entries(PONTOS)) { for (const k of ["aberta", "media"] as const) { const { p, l } = q[k]; for (let i = 0; i <= 30; i++) { const u = (i / 30) * 0.86, r: V3 = [0, 1, 2].map((j) => p[j] + (l[j] - p[j]) * u) as V3, c = dentro(r); if (c) { diz(n, k, i ? `tapada a ${(u * 100).toFixed(0)}% do caminho` : "DENTRO de", c.nome, c.p.map((v) => v.toFixed(1)).join(",")); break; } } const y = teto(p[0], p[2]); if (p[1] < y && !dentro(p)) diz(n, k, `altura ${p[1]} sob o teto ${y.toFixed(2)} (normal se for por dentro)`); }
  q.marcas.forEach((a, i) => { const c = dentro([a.p[0], a.p[1] + 0.6, a.p[2]]); if (c) diz(n, "marca", i, "dentro de", c.nome); const y = teto(a.p[0], a.p[2]); if (Math.abs(y - a.p[1]) > 0.25) diz(n, "marca", i, `pé em ${a.p[1]}, chão em ${y.toFixed(2)}`); }); }
console.error(`${Object.keys(PONTOS).length} lugares, ${ruim} avisos`);
const v = (k: "aberta" | "media") => Object.values(PONTOS).map((q) => [...q[k].p, ...q[k].l, q[k].fov, h].join(",")).join("; ");
console.log(v("aberta")); console.log(v("media"));
