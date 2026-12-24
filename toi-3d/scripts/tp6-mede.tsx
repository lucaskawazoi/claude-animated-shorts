// TP6: quadros do filme para fotografar. bun scripts/tp6-quadros.tsx "1a:.2,.6 1b" (fração do plano; sem fração = 0,55) · sem argumento = lista os planos com início e duração
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
// mede onde ficam cabeça, ombros e mãos numa pose: bun scripts/tp6-mede.tsx
const { segura } = await import("../src/tp6/cena13") as any, { solve, F } = await import("../src/v4/cena-util") as any, { EU } = await import("../src/tp6/gente6") as any;
const f = (v: any) => [v.x, v.y, v.z].map((n: number) => n.toFixed(2)).join(" ");
for (const uma of [0, 1]) { const S = segura({ uma, poses: [[0, [F.forca, { m1: [0.42, 0.72, 0.2], h1: "punho" }]]] })(0.5), j = solve(EU, S.p, S.w); for (const k of ["pel", "neck", "head"]) console.log(uma, k, f(j[k].clone().applyMatrix4(j.root))); j.wri.forEach((w: any, i: number) => console.log("punho", i, f(w.clone().applyMatrix4(j.root)))); j.sho.forEach((w: any, i: number) => console.log("ombro", i, f(w.clone().applyMatrix4(j.root)))); }
process.exit(0);
export {};
