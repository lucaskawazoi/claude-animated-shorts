// bun scripts/cotovelo.tsx 25.7+25.9,lia-tunel,1 [28.8:24145-24180,dorry,2 …]: procura o polo do cotovelo que mais mostra o braço (plano[:quadros][+plano…],boneco,braço; 2 = os dois,
// espelhados), para pôr em `src/v4/cotovelos.ts`. Quem acusa o braço escondido é `mao-atravessa.tsx`. O número não vê o que o cotovelo tapa: tire uma foto antes de aceitar.
import fs from "node:fs";
const nada: any = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : nada), apply: () => nada, set: () => true, construct: () => nada });
const tela: any = new Proxy({}, { get: (_t, k) => (k === "measureText" ? () => ({ width: 10 }) : k === "getImageData" || k === "createImageData" ? (...a: number[]) => { const w = a.length > 2 ? a[2] : a[0], h = a.length > 2 ? a[3] : a[1]; return { data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h }; } : () => nada), set: () => true });
const el = () => ({ getContext: () => tela, width: 1, height: 1, style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, toDataURL: () => "" });
const G: any = globalThis; G.document = { createElement: el, createElementNS: el, body: el(), head: el(), documentElement: el(), querySelector: () => null, getElementById: () => null, addEventListener() {}, removeEventListener() {}, fonts: { load: () => Promise.resolve([]), add() {}, ready: Promise.resolve() } }; G.window = G; G.addEventListener ??= () => {}; G.HTMLCanvasElement ??= class {}; G.Path2D ??= class { constructor() { return nada; } }; G.location ??= { href: "", search: "", pathname: "/", origin: "" };
const React = (await import("react")).default as any, THREE = await import("three");
React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher.current = { useMemo: (f: any) => f(), useCallback: (f: any) => f, useRef: (v: any) => ({ current: v }), useState: (v: any) => [typeof v === "function" ? v() : v, () => {}], useReducer: (_r: any, v: any) => [v, () => {}], useContext: (c: any) => c._currentValue, useEffect() {}, useLayoutEffect() {}, useInsertionEffect() {}, useImperativeHandle() {}, useId: () => "x", useDebugValue() {}, useSyncExternalStore: (_s: any, g: any) => g(), useTransition: () => [false, () => {}], useDeferredValue: (v: any) => v };
const { TODOS, EP_FIM } = await import("../src/v4/Ep"), { Vivo } = await import("../src/v4/palco"), { Ator } = await import("../src/v4/ator"), { solve, viva } = await import("../src/v4/atuar"), { comPolo } = await import("../src/v4/cotovelos"); let plano = "";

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
    achados.push({ id: P.d.id, j, M: M.clone().multiply(j.root), k: (e.x + e.y + e.z) / 3, d: P.d, tam: 0, n: achados.length, M0: M, p, w: s.w } as any); return 1;
  }
  if (uteis && !uteis.has(T)) return 0;
  let r: any; try { r = T(P); } catch (err: any) { falhas.set(T.name || "?", String(err?.message ?? err).slice(0, 90)); return 0; }
  const a = anda(r, M); if (a) visto.add(T); return a;
};
const cena = (pl: any, f: number, d: number) => { achados = []; plano = pl.id; const t = f / 25, c = { t, tt: t - pl.t0, d, f }; const s = pl.f(c); anda(s.nos, new THREE.Matrix4()); return s; };

const dirs: number[][] = []; for (let i = 0; i < 90; i++) { const y = 0.55 - (1.5 * (i + 0.5)) / 90, r = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push([+(r * Math.cos(a)).toFixed(2), +y.toFixed(2), +(r * Math.sin(a)).toFixed(2)]); }
const medida = (o: any, w: any, m: number, cam: any, E0?: any) => { const j = solve(o.d, o.p, w), D = o.d, M = o.M0.clone().multiply(j.root), ax = j.neck.clone().sub(j.pel), qi = j.qc.clone().invert(), cl = cam.position.clone().applyMatrix4(M.clone().invert()); let v = 0; const n = 22, at0 = 4; const cad: string[] = [];
  const dentro = (P: any, mn: number) => { const u = P.clone().sub(j.pel).dot(ax) / ax.lengthSq(); if (u < 0 || u > 1.02) return false; const rr = D.girth * (u < 0.55 ? 0.425 : 0.425 - 0.42 * (u - 0.55)), Dt = P.clone().sub(j.pel.clone().addScaledVector(ax, u)).applyQuaternion(qi); return (1 - Math.hypot(Dt.x / rr, Dt.z / (rr * D.depth))) * rr > mn; };
  for (let q = at0; q <= n; q++) { const x = q / n, P = x < 0.5 ? j.sho[m].clone().lerp(j.elb[m], x * 2) : j.elb[m].clone().lerp(j.wri[m], x * 2 - 1), dir = cl.clone().sub(P).normalize(); let oc = dentro(P, D.aR * 0.7); for (let k = 1; !oc && k < 16; k++) oc = dentro(P.clone().addScaledVector(dir, k * 0.06), 0.02) && k * 0.06 > D.aR; const h = P.clone().sub(j.head).length() < 0.5 * D.headK - 0.02; if (!oc && !h) v++; cad.push(h ? "c" : oc ? "." : "#"); }
  return { v: v / (n - at0 + 1), j, cad: cad.join("") }; };


// um polo comum para vários planos (25.7+25.9) e, com braço 2, os dois braços espelhados
for (const arg of process.argv.slice(2)) { const [pls, id, ms] = arg.split(","), braços = ms === "2" ? [0, 1] : [Number(ms)], Q: any[] = [];
  for (const pid of pls.split("+")) { const [pp, jan] = pid.split(":"), i = TODOS.findIndex((p: any) => p.id === pp), pl: any = TODOS[i]; if (!pl) { console.log("sem plano", pp); continue; } const fim = i + 1 < TODOS.length ? TODOS[i + 1].t0 : EP_FIM; let a = Math.ceil(pl.t0 * 25 - 1e-6), b = Math.ceil(fim * 25 - 1e-6) - 1; const d = fim - pl.t0; if (jan) { const [x, y] = jan.split("-").map(Number); a = Math.max(a, x); b = Math.min(b, y); }
    const quais = new Set<number>(); for (let k = 0; k <= 7; k++) quais.add(Math.round(a + ((b - a) * k) / 7));
    for (const f of quais) { uteis = null; let s: any; try { s = cena(pl, f, d); } catch { continue; } const cam = new THREE.PerspectiveCamera(s.cam.fov, 16 / 9, 0.001, 5000); cam.position.set(...(s.cam.p as [number, number, number])); cam.lookAt(...(s.cam.l as [number, number, number])); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      const o: any = achados.find((x) => x.id === id); if (!o) continue; for (const m of braços) Q.push({ pp, f, o, cam, m, b: medida(o, o.w, m, cam) }); } }
  if (!Q.length) { console.log(arg, "não achado"); continue; }
  const L: any[] = [], N = Q.length; for (const v of dirs) { let sv = 0, dE = 0, alto = 0, mn = 1; for (const q of Q) { const vv = q.m === 0 ? [-v[0], v[1], v[2]] : v, r = medida(q.o, { ...q.o.w, ["pl" + q.m]: vv }, q.m, q.cam); sv += r.v; mn = Math.min(mn, r.v); dE += r.j.elb[q.m].distanceTo(q.b.j.elb[q.m]) / q.o.d.arm; alto += Math.max(0, r.j.elb[q.m].y - r.j.sho[q.m].y + 0.05); } L.push({ v, V: sv / N, mn, dE: dE / N, alto: alto / N, nota: (2 * sv) / N + 0.5 * mn - 0.3 * (dE / N) - (2 * alto) / N }); }
  L.sort((x, y) => y.nota - x.nota); const w = Q.slice().sort((x, y) => x.b.v - y.b.v)[0], t = L[0], tv = w.m === 0 ? [-t.v[0], t.v[1], t.v[2]] : t.v;
  console.log(`${pls} ${id} b${ms}: visível ${(Q.reduce((s, q) => s + q.b.v, 0) / N).toFixed(2)}→${t.V.toFixed(2)} pior ${t.mn.toFixed(2)} dE ${t.dE.toFixed(2)} | b1 [${t.v}] b0 [${-t.v[0]},${t.v[1]},${t.v[2]}] | 2º [${L[1].v}] ${L[1].V.toFixed(2)} 3º [${L[2].v}] ${L[2].V.toFixed(2)} | ${w.pp} q${w.f} b${w.m} ${w.b.cad} → ${medida(w.o, { ...w.o.w, ["pl" + w.m]: tv }, w.m, w.cam).cad}`); }
process.exit(0);
