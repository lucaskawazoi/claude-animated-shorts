// Lista os planos do episódio em JSON: [id, t0, t1]. Uso: bun scripts/planos.tsx > planos.json
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
const { TODOS, EP_FIM } = await import("../src/v4/Ep");
console.log(JSON.stringify(TODOS.map((p, i) => [p.id, p.t0, TODOS[i + 1]?.t0 ?? EP_FIM])));
export {};
