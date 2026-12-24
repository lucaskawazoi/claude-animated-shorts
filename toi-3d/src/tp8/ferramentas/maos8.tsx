// CÓPIA de scripts/maos.tsx para o TP8
// Varre os planos da v4 sem renderizar e aponta mão abaixo da sola (braço que «some no chão») e mão tapando o próprio rosto.
// Uso: bun scripts/maos.tsx [de] [ate]   (segundos do filme)
import * as THREE from "three";
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
const { solve, W3 } = await import("../../v4/atuar"), { TODOS8: EP } = await import("../../tp8/Ep") as any, { mundo } = await import("../../v4/util-l2");
const de = Number(process.argv[2] ?? 0), ate = Number(process.argv[3] ?? 1e9), fim = 950, achou = new Map<string, string[]>();
const anda = (e: any, f: (p: any, tipo: any) => void) => { if (!e || typeof e !== "object") return; if (Array.isArray(e)) { e.forEach((x) => anda(x, f)); return; } if (!e.props) return; f(e.props, e.type); for (const v of Object.values(e.props)) if (v && typeof v === "object") anda(v, f); };
for (let i = 0; i < EP.length; i++) { const pl = EP[i], t1 = EP[i + 1]?.t0 ?? fim, d = t1 - pl.t0; if (t1 < de || pl.t0 > ate) continue;
  for (const u of [0.08, 0.3, 0.5, 0.7, 0.94]) { const tt = d * u; let s: any; try { s = pl.f({ t: pl.t0 + tt, tt, d, f: Math.round((pl.t0 + tt) * 25) }); } catch (e) { const k = `${pl.id} ERRO ${(e as Error).message.slice(0, 80)}`; achou.set(k, [...(achou.get(k) ?? []), (pl.t0 + tt).toFixed(2)]); continue; }
    const cam = s.cam, C = new THREE.Vector3(...cam.p), dir = new THREE.Vector3(...cam.l).sub(C).normalize();
    anda(s.nos, (p) => { if (typeof p.at !== "function" || !p.d?.arm || p.t === undefined) return; let r: any; try { r = p.at(p.t); } catch { return; } if (!r?.p?.m0 || !r.w) return; const j = solve(p.d, r.p, r.w), k = r.w.k ?? p.d.k, sola = Math.min(W3(j, j.ank[0])[1], W3(j, j.ank[1])[1]) - p.d.foot * k * 0.9, hd = new THREE.Vector3(...W3(j, j.head)), R = 0.5 * (p.d.headK ?? 1) * k;
      const v = hd.clone().sub(C), z = v.dot(dir); if (z < 0.05) return; const h = z * Math.tan((cam.fov * Math.PI) / 360); if (R / h < 0.045) return; // pequeno demais para se ler
      if (Math.abs(r.p.fx) > 0.5 || Math.abs(r.p.fz) > 0.5) return;
      for (const m of [0, 1]) { const q = new THREE.Vector3(...mundo(j, m)); if (q.y < sola + 0.05 * k && Math.abs(W3(j, j.ank[0])[1] - W3(j, j.ank[1])[1]) < 0.12 * k) { const c = `${pl.id} mão ${m} de ${p.d.id} abaixo da sola`; achou.set(c, [...(achou.get(c) ?? []), (pl.t0 + tt).toFixed(2)]); }
        const zq = q.clone().sub(C).dot(dir); if (zq < 0.02 || zq > z + 0.02) continue; const face = hd.clone().addScaledVector(new THREE.Vector3(0, -0.12, 0.45).applyQuaternion(j.qh).applyMatrix4(new THREE.Matrix4().extractRotation(j.root)), k), n = (x: THREE.Vector3) => x.clone().project(PC(cam)); const a = n(q), b = n(face), dist = Math.hypot((a.x - b.x) * 1.78, a.y - b.y) * h; if (dist < 0.24 * k) { const c = `${pl.id} mão ${m} de ${p.d.id} na frente do rosto`; achou.set(c, [...(achou.get(c) ?? []), (pl.t0 + tt).toFixed(2)]); } } }); } }
function PC(cam: any) { const q = new THREE.PerspectiveCamera(cam.fov, 16 / 9, 0.01, 900); q.position.set(...(cam.p as [number, number, number])); q.lookAt(...(cam.l as [number, number, number])); q.updateMatrixWorld(); return q; }
for (const [k, v] of achou) console.log(k, "·", v.join(" "));
console.log(`${achou.size} achados em ${EP.length} planos`);
