// Sonda sem render: onde cada boneco cai na tela (1920×1080) em cada instante, e erro de conta no plano.
// Uso: bun scripts/sonda.tsx <plano> <tt1,tt2,…> [so=heroi,lia-vb]   → x,y da cabeça (raio em px), mãos e pés; «FORA» = cabeça cortada
import * as THREE from "three";
import { readFileSync } from "node:fs";
// ponytail: os dublês de navegador são os do maos.tsx (linhas 4–8), lidos de lá para não haver duas cópias
const g: any = globalThis; new Function("globalThis", "React", readFileSync(new URL("./maos.tsx", import.meta.url), "utf8").split("\n").slice(3, 8).join("\n").replace(/: any/g, "").replace(/\(globalThis as any\)/g, "globalThis").replace(/_t, k/g, "_t, k").replace(/(\w+): number/g, "$1"))(g, null);
const { solve } = await import("../src/v4/atuar"), { TODOS: EP } = await import("../src/v4/Ep"), { mundo } = await import("../src/v4/util-l2");
const [id, ts, so] = [process.argv[2], (process.argv[3] ?? "0.1").split(",").map(Number), process.argv[4]?.split(",")], i = EP.findIndex((p: any) => p.id === id); if (i < 0) throw new Error("sem plano " + id);
const pl = EP[i], d = (EP[i + 1]?.t0 ?? 1026.6) - pl.t0; console.log(`${id} t0 ${pl.t0} dura ${d.toFixed(2)}`);
const anda = (e: any, f: (p: any) => void) => { if (!e || typeof e !== "object") return; if (Array.isArray(e)) { e.forEach((x) => anda(x, f)); return; } if (!e.props) return; f(e.props); for (const v of Object.values(e.props)) if (v && typeof v === "object") anda(v, f); };
for (const tt of ts) { const s: any = pl.f({ t: pl.t0 + tt, tt, d, f: Math.round((pl.t0 + tt) * 25) }), q = new THREE.PerspectiveCamera(s.cam.fov, 16 / 9, 0.001, 900); q.position.set(...(s.cam.p as [number, number, number])); q.lookAt(...(s.cam.l as [number, number, number])); q.updateMatrixWorld();
  const px = (v: THREE.Vector3) => { const n = v.clone().project(q); return [Math.round((n.x + 1) * 960), Math.round((1 - n.y) * 540)]; }, dist = (v: THREE.Vector3) => v.distanceTo(q.position); console.log(`tt ${tt}  cam ${s.cam.p.map((x: number) => +x.toFixed(4))} → ${s.cam.l.map((x: number) => +x.toFixed(4))}`);
  const b = (p: any) => { if (typeof p.at !== "function" || !p.d?.arm) return; if (so && !so.includes(p.d.id)) return; const r = p.at(p.t ?? tt), j = solve(p.d, r.p, r.w), k = r.w.k ?? p.d.k, w = (v: THREE.Vector3) => v.clone().applyMatrix4(j.root), h = w(j.head), R = 0.5 * (p.d.headK ?? 1) * k, rp = (R / (dist(h) * Math.tan((s.cam.fov * Math.PI) / 360))) * 540, [x, y] = px(h);
    console.log(`  ${p.d.id.padEnd(10)} cabeça ${x},${y} r${Math.round(rp)}${x - rp < 0 || x + rp > 1920 || y - rp < 0 || y + rp > 1080 ? " FORA" : ""} · mãos ${[0, 1].map((m) => px(new THREE.Vector3(...mundo(j, m))).join(",")).join(" ")} · pés ${[0, 1].map((m) => px(w(j.ank[m])).join(",")).join(" ")} · cabeça no mundo ${[h.x, h.y, h.z].map((v) => +v.toFixed(4))}`); };
  anda(s.nos, b); }
