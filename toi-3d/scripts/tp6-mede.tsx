// TP6: altura e alcance de cada um, sem renderizar. bun scripts/tp6-mede.tsx
import * as THREE from "three";
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
const { solve, F } = await import("../src/v4/atuar") as any, { P0 } = await import("../src/v4/util-l2") as any, E = await import("../src/elenco/gente") as any;
for (const n of ["HEROI", "LIA", "DUDA", "TEO", "MAE", "AVO", "GIL"]) { const d = E[n], j = solve(d, P0(F.neutro), { pos: [0, 0, 0], ry: 0 }), q = (v: any) => v.clone().applyMatrix4(j.root).toArray().map((x: number) => +x.toFixed(2)); console.log(n, "k", d.k, "headK", d.headK, "cabeça", q(j.head), "topo≈", +(q(j.head)[1] + 0.5 * d.headK * d.k).toFixed(2), "ombro", q(j.sho[1]), "braço", d.arm * d.k); }
console.log(Object.keys(F).join(" "));
