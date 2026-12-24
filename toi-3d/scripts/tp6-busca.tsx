// acha lugar de câmera com vista livre: bun scripts/tp6-busca.tsx x,y,z[;x,y,z…] (alvos) xmin,xmax zmin,zmax "alturas" [passo] [tirar casa-dele]
import "../src/cidade/ferramentas/dom";
import type { V3 } from "../src/v4/num";
const { caixas } = await import("../src/cidade/alturas"), { alto } = await import("../src/cidade/terreno") as any;
const [al, X, Z, H, ps] = process.argv.slice(2), A = al.split(";").map((s) => s.split(",").map(Number) as V3), [x0, x1] = X.split(",").map(Number), [z0, z1] = Z.split(",").map(Number), st = Number(ps ?? 2), C = caixas().filter((c: any) => !(c.nome === "casa-dele") && Math.hypot(c.p[0] + 172, c.p[2] + 72) >= 9);
const dentro = (p: V3) => C.find((c: any) => { const a = p[0] - c.p[0], b = p[2] - c.p[2], k = Math.cos(c.ry), s = Math.sin(c.ry); return Math.abs(p[1] - c.p[1]) < c.s[1] / 2 + 0.3 && Math.abs(a * k - b * s) < c.s[0] / 2 + 0.5 && Math.abs(a * s + b * k) < c.s[2] / 2 + 0.5; });
for (const h of H.split(" ").map(Number)) { const L: [number, string][] = []; for (let x = x0; x <= x1; x += st) for (let z = z0; z <= z1; z += st) { const P: V3 = [x, alto(x, z) + h, z]; if (dentro(P)) continue; if (A.every((T) => { for (let u = 0.02; u < 0.85; u += 0.02) if (dentro(P.map((v, j) => v + (T[j] - v) * u) as V3)) return false; return true; })) L.push([Math.hypot(P[0] - A[0][0], P[2] - A[0][2]), `${x},${z}`]); } L.sort((a, b) => b[0] - a[0]); console.log("altura", h, "·", L.length, "lugares · mais longe:", L.slice(0, 14).map((l) => `${l[1]}(${l[0].toFixed(0)})`).join(" ")); }
process.exit(0);
