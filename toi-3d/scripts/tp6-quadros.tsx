// TP6: quadros do filme para fotografar. bun scripts/tp6-quadros.tsx "1a:.2,.6 1b" (fração do plano; sem fração = 0,55) · sem argumento = lista os planos com início e duração
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
const { TODOS6 } = await import("../src/tp6/Ep6") as any, { FIM6 } = await import("../src/tp6/t6") as any;
const fim = (i: number) => TODOS6[i + 1]?.t0 ?? FIM6, a = process.argv[2];
if (!a) TODOS6.forEach((p: any, i: number) => console.log(p.id.padEnd(6), p.t0.toFixed(2).padStart(8), (fim(i) - p.t0).toFixed(2).padStart(6), p.cidade ? "cidade" : ""));
else { const q: number[] = []; for (const x of a.split(/\s+/)) { const [id, fr] = x.split(":"); TODOS6.forEach((p: any, i: number) => { if (p.id === id || (id.endsWith("*") && p.id.startsWith(id.slice(0, -1)))) for (const f of (fr ?? ".55").split(",").map(Number)) q.push(Math.round((p.t0 + f * (fim(i) - p.t0)) * 25)); }); } console.log(q.join(",")); }
process.exit(0);
export {};
