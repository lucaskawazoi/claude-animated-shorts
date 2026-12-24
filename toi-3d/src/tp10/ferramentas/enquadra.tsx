// @ts-nocheck
// EP=tp10 bun src/tp10/ferramentas/enquadra.tsx [plano…]: sem desenhar, diz onde cai a cabeça de cada um (x%,y%, altura %) e acusa câmera dentro de cabeça e rosto cortado pela borda. Nasceu do scripts/mao-atravessa.tsx
import fs from "node:fs";
const nada: any = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : nada), apply: () => nada, set: () => true, construct: () => nada });
const tela: any = new Proxy({}, { get: (_t, k) => (k === "measureText" ? () => ({ width: 10 }) : k === "getImageData" || k === "createImageData" ? (...a: number[]) => { const w = a.length > 2 ? a[2] : a[0], h = a.length > 2 ? a[3] : a[1]; return { data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h }; } : () => nada), set: () => true });
const el = () => ({ getContext: () => tela, width: 1, height: 1, style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, toDataURL: () => "" });
const G: any = globalThis; G.document = { createElement: el, createElementNS: el, body: el(), head: el(), documentElement: el(), querySelector: () => null, getElementById: () => null, addEventListener() {}, removeEventListener() {}, fonts: { load: () => Promise.resolve([]), add() {}, ready: Promise.resolve() } }; G.window = G; G.addEventListener ??= () => {}; G.HTMLCanvasElement ??= class {}; G.Path2D ??= class { constructor() { return nada; } }; G.location ??= { href: "", search: "", pathname: "/", origin: "" };
const React = (await import("react")).default as any, THREE = await import("three");
React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher.current = { useMemo: (f: any) => f(), useCallback: (f: any) => f, useRef: (v: any) => ({ current: v }), useState: (v: any) => [typeof v === "function" ? v() : v, () => {}], useReducer: (_r: any, v: any) => [v, () => {}], useContext: (c: any) => c._currentValue, useEffect() {}, useLayoutEffect() {}, useInsertionEffect() {}, useImperativeHandle() {}, useId: () => "x", useDebugValue() {}, useSyncExternalStore: (_s: any, g: any) => g(), useTransition: () => [false, () => {}], useDeferredValue: (v: any) => v };
const { TODOS, EP_FIM } = process.env.EP === "tp10" ? await import("../../tp10/Ep").then(async (m: any) => ({ TODOS: m.TODOS10, EP_FIM: (await import("../../tp10/tempo")).FIM10 })) : process.env.EP === "porta" ? await import("../../elenco/porta").then((m: any) => ({ TODOS: m.PLANOSP, EP_FIM: m.FIMP })) : process.env.EP === "tp2b" ? await import("../../tp2b/Ep").then((m: any) => ({ TODOS: m.TODOSB, EP_FIM: m.FIMB })) : process.env.EP === "tp2" ? await import("../../tp2/Ep").then((m: any) => ({ TODOS: m.TODOS2, EP_FIM: m.FIM2 })) : await import("../../v4/Ep"), { Vivo } = await import("../../v4/palco"), { Ator } = await import("../../v4/ator"), { solve, viva } = await import("../../v4/atuar"), { comPolo } = await import("../../v4/cotovelos"); let plano = "";
const quer = process.argv.slice(2);
type A = { id: string; j: any; M: any; k: number; d: any; tam: number; n: number };
const V3 = THREE.Vector3, falhas = new Map<string, string>();
const local = (P: any) => { const m = new THREE.Matrix4(); if (P.matrix) return P.matrix; const p = P.position ?? [0, 0, 0], r = P.rotation ?? [0, 0, 0], s = P.scale ?? 1, q = P.quaternion ?? new THREE.Quaternion().setFromEuler(new THREE.Euler(...((Array.isArray(r) ? r : [r.x, r.y, r.z]) as [number, number, number]))); return m.compose(Array.isArray(p) ? new V3(...(p as [number, number, number])) : p, Array.isArray(q) ? new THREE.Quaternion(...(q as [number, number, number, number])) : q, typeof s === "number" ? new V3(s, s, s) : Array.isArray(s) ? new V3(...(s as [number, number, number])) : s); };
let achados: A[] = [], uteis: Set<any> | null = null, visto = new Set<any>();
const anda = (n: any, M: any): number => {
  if (n == null || typeof n !== "object") return 0; if (Array.isArray(n)) { let s = 0; for (const x of n) s += anda(x, M); return s; }
  const T = n.type, P = n.props ?? {};
  if (T === undefined) return 0;
  if (typeof T === "string") return anda(P.children, P.position || P.rotation || P.scale || P.quaternion || P.matrix ? M.clone().multiply(local(P)) : M);
  if (typeof T === "symbol") return anda(P.children, M);
  if (typeof T === "object") { if (T.type) return anda({ type: T.type, props: P }, M); if (T.render) { try { return anda(T.render(P, null), M); } catch { return 0; } } return anda(P.children, M); }
  if (T === Vivo || T === Ator) {
    if (P.soCabeca) return 0; const s = T === Vivo ? P.at(P.t) : { p: P.p, w: P.w }; if (T === Vivo) s.w = comPolo(plano, P.d.id, s.w); const p = T === Vivo ? viva(s.p, P.t, P.seed ?? 0, P.vida ?? 1) : s.p, j = solve(P.d, p, s.w), e = new V3(); M.clone().multiply(j.root).decompose(new V3(), new THREE.Quaternion(), e);
    achados.push({ id: P.d.id, j, M: M.clone().multiply(j.root), k: (e.x + e.y + e.z) / 3, d: P.d, tam: 0, n: achados.length }); return 1;
  }
  if (uteis && !uteis.has(T)) return 0;
  let r: any; try { r = T(P); } catch (err: any) { falhas.set(T.name || "?", String(err?.message ?? err).slice(0, 90)); return 0; }
  const a = anda(r, M); if (a) visto.add(T); return a;
};
const cena = (pl: any, f: number, d: number) => { achados = []; plano = pl.id; const t = f / 25, c = { t, tt: t - pl.t0, d, f }; const s = pl.f(c); anda(s.nos, new THREE.Matrix4()); return s; };
let ruins = 0; process.env.EP = "tp10";
for (let i = 0; i < TODOS.length; i++) { const pl: any = TODOS[i]; if (quer.length && !quer.some((q) => pl.id.startsWith(q))) continue; const d = (TODOS[i + 1]?.t0 ?? EP_FIM) - pl.t0, av = new Map<string, string>(); let lin = "";
  for (const u of [0.06, 0.35, 0.65, 0.94]) { let s: any; try { s = cena(pl, (pl.t0 + d * u) * 25, d); } catch (e: any) { av.set("ERRO", String(e?.message ?? e).slice(0, 160)); continue; }
    const k = s.cam, q = new THREE.PerspectiveCamera(k.fov, 16 / 9, 0.001, 5000); q.position.set(...(k.p as [number, number, number])); q.lookAt(...(k.l as [number, number, number])); if (k.roll) q.rotateZ(k.roll); q.updateMatrixWorld(); q.updateProjectionMatrix(); const vis: string[] = [];
    for (const a of achados) { const h = a.j.head.clone().add(new V3(0, 0.04, 0).applyQuaternion(a.j.qh)).applyMatrix4(a.M), ds = h.distanceTo(q.position), n = h.clone().project(q), al = 0.475 * a.k / (ds * Math.tan((k.fov * Math.PI) / 360)); if (ds < 0.5 * a.k) { av.set(`câmera dentro da cabeça de ${a.id}`, u.toFixed(2)); continue; } if (n.z > 1) continue;
      const x = n.x, y = n.y, L = al * 9 / 16; if (Math.abs(x) > 1 + L || Math.abs(y) > 1 + al) continue; vis.push(`${a.id} ${Math.round(50 + 50 * x)},${Math.round(50 - 50 * y)} ${Math.round(al * 50)}%${process.env.ALT ? ` olho ${h.y.toFixed(2)} dist ${ds.toFixed(2)}` : ""}`);
      // medido nas fotos de 24/12: os olhos ficam na junta da cabeça + 0,04; a boca, 0,8 raio abaixo
      const P = ["heroi", "velho", "avo", "teo", "duda", "lia", "nora", "tadeu", "medico10", "gil8", "bebe-rua"].includes(a.id), bota = (m: string) => av.set(m, `${av.get(m) ? av.get(m) + " " : ""}${u}`);
      if (al > 0.2 && P) { if (y - 0.8 * al < -1 && y + 0.9 * al > -1) bota(`${a.id}: boca ou olhos cortados embaixo`); if (y + 0.12 * al > 1 && y - 0.9 * al < 1) bota(`${a.id}: olhos cortados em cima`); if (Math.abs(x) + 0.3 * L > 1 && Math.abs(x) - 0.75 * L < 1) bota(`${a.id}: rosto cortado do lado`); } if (al > 1.25 && P) bota(`${a.id}: cabeça maior que a tela (${Math.round(al * 50)}%)`); }
    lin += ` | ${vis.join(" · ") || "ninguém"}`; }
  if (av.size) ruins++; if (av.size || quer.length) console.log(pl.id, pl.t0.toFixed(1), d.toFixed(2) + " s", quer.length ? lin : "", [...av].map(([a, b]) => `✗ ${a} (${b})`).join(" ")); }
console.log(ruins, "planos com aviso"); if (falhas.size) console.log([...falhas].map(([a, b]) => `falha ${a}: ${b}`).join("\n")); process.exit(0);
