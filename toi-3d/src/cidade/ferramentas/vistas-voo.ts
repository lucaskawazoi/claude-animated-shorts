// bun src/cidade/ferramentas/vistas-voo.ts <VOO1|VOO2|VOO3> <t,t,…>: as câmeras do voo nesses segundos, no formato das vistas de `perto.mjs`
import "./dom";
const { VOO2, VOO3 } = await import("../voos/voo2"), { VOO1 } = await import("../voos/voo1") as any, { dirige } = await import("../direcao"), { quemCom } = await import("../lugares/indice");
const F = ({ VOO1, VOO2, VOO3 } as any)[process.argv[2]], V = dirige(F, quemCom(F.desloca, F.base));
console.log(process.argv[3].split(",").map(Number).map((t: number) => { const c = V.cam(t), a = c.p.map((v: number, i: number) => v + 10 * c.dir[i]); const H = F.horas as [number, number][], j = Math.max(1, H.findIndex((h) => h[0] >= t)), [t0, h0] = H[j - 1], [t1, h1] = H[j] ?? H[H.length - 1]; return [...c.p, ...a, c.fov ?? 60, h0 + ((h1 - h0) * (t - t0)) / (t1 - t0 || 1)].map((v) => +v.toFixed(3)).join(","); }).join(";"));
process.exit(0);
