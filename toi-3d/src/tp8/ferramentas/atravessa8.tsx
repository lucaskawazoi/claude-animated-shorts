// CÓPIA de scripts/mao-atravessa.tsx para o TP8
// bun scripts/mao-atravessa.tsx <saida.json> [de] [até] [passo]: sem desenhar nada, percorre os planos, acha cada boneco e mede se a mão de um entrou na cabeça ou no
// tronco de OUTRO, se duas cabeças se fundem e se o braço some dentro do PRÓPRIO tronco (conserto: `src/v4/cotovelos.ts`). Só aponta: metade é natural (multidão, mesa na frente). `solve` já impede a mão de entrar no próprio corpo; entre bonecos ninguém conferia, e em movimento sobrava «braço sem mão».
import fs from "node:fs";
const nada: any = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : nada), apply: () => nada, set: () => true, construct: () => nada });
const tela: any = new Proxy({}, { get: (_t, k) => (k === "measureText" ? () => ({ width: 10 }) : k === "getImageData" || k === "createImageData" ? (...a: number[]) => { const w = a.length > 2 ? a[2] : a[0], h = a.length > 2 ? a[3] : a[1]; return { data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h }; } : () => nada), set: () => true });
const el = () => ({ getContext: () => tela, width: 1, height: 1, style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, toDataURL: () => "" });
const G: any = globalThis; G.document = { createElement: el, createElementNS: el, body: el(), head: el(), documentElement: el(), querySelector: () => null, getElementById: () => null, addEventListener() {}, removeEventListener() {}, fonts: { load: () => Promise.resolve([]), add() {}, ready: Promise.resolve() } }; G.window = G; G.addEventListener ??= () => {}; G.HTMLCanvasElement ??= class {}; G.Path2D ??= class { constructor() { return nada; } }; G.location ??= { href: "", search: "", pathname: "/", origin: "" };
const React = (await import("react")).default as any, THREE = await import("three");
React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher.current = { useMemo: (f: any) => f(), useCallback: (f: any) => f, useRef: (v: any) => ({ current: v }), useState: (v: any) => [typeof v === "function" ? v() : v, () => {}], useReducer: (_r: any, v: any) => [v, () => {}], useContext: (c: any) => c._currentValue, useEffect() {}, useLayoutEffect() {}, useInsertionEffect() {}, useImperativeHandle() {}, useId: () => "x", useDebugValue() {}, useSyncExternalStore: (_s: any, g: any) => g(), useTransition: () => [false, () => {}], useDeferredValue: (v: any) => v };
const { TODOS8: TODOS } = await import("../../tp8/Ep") as any, { FIM8: EP_FIM } = await import("../../tp8/tempo"), { Vivo } = await import("../../v4/palco"), { Ator } = await import("../../v4/ator"), { solve, viva } = await import("../../v4/atuar"), { comPolo } = await import("../../v4/cotovelos"); let plano = "";
const [saida, de = "0", ate = String(Math.round(EP_FIM * 25) - 1), passo = "1"] = process.argv.slice(2);
// ROSTO=1: em vez de só medir mãos, desenha o rosto de cada um e acusa conta inválida (NaN), que é o que deixa o plano branco
const ROSTO = !!process.env.ROSTO, ruins = new Map<string, Set<string>>(), num = (v: any) => typeof v !== "number" || Number.isFinite(v), cheio = (v: any): boolean => (Array.isArray(v) ? v.every(cheio) : num(v)); let F8: any = null, TT = 0;
if (ROSTO) { const { FaceTex } = await import("../../v4/rosto"); (await import("../../pecas/arte")).poeArte(2); const g: any = new Proxy({}, { get: (_t, k) => (k === "measureText" ? () => ({ width: 10 }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : typeof k === "string" && k.startsWith("create") ? (...a: any[]) => { if (!cheio(a)) throw new Error("conta inválida: " + k + " " + a.join(",").slice(0, 60)); if (k === "createRadialGradient" && (a[2] < 0 || a[5] < 0)) throw new Error("raio negativo: " + a.join(",").slice(0, 60)); return { addColorStop() {} }; } : (...a: any[]) => { if (!cheio(a)) throw new Error("conta inválida: " + String(k)); if (k === "arc" && a[2] < 0) throw new Error("raio negativo: arc"); if (k === "ellipse" && (a[2] < 0 || a[3] < 0)) throw new Error("raio negativo: ellipse"); }), set: () => true }); const ce = G.document.createElement; G.document.createElement = (...a: any[]) => { const q = ce(...a); q.getContext = () => g; return q; }; F8 = new (FaceTex as any)(256); }
const rosto = (d: any, p: any, t: number) => { const poe = (m: string) => { const k = `${plano} ${d.id} ${m}`; ruins.set(k, (ruins.get(k) ?? new Set()).add(TT.toFixed(2))); }; const r = Object.entries(p).filter(([, v]) => !cheio(v)).map(([k]) => k); if (r.length) poe("pose inválida em " + r.join()); if (d.face) try { F8.draw(d.face, p, t, "#ffffff"); } catch (e: any) { poe(String(e?.message ?? e).slice(0, 90)); } };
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
    if (P.soCabeca) return 0; const s = T === Vivo ? P.at(P.t) : { p: P.p, w: P.w }; if (T === Vivo) s.w = comPolo(plano, P.d.id, s.w); const p = T === Vivo ? viva(s.p, P.t, P.seed ?? 0, P.vida ?? 1) : s.p, j = solve(P.d, p, s.w), e = new V3(); if (ROSTO) rosto(P.d, p, P.t); M.clone().multiply(j.root).decompose(new V3(), new THREE.Quaternion(), e);
    achados.push({ id: P.d.id, j, M: M.clone().multiply(j.root), k: (e.x + e.y + e.z) / 3, d: P.d, tam: 0, n: achados.length }); return 1;
  }
  if (uteis && !uteis.has(T)) return 0;
  let r: any; try { r = T(P); } catch (err: any) { falhas.set(T.name || "?", String(err?.message ?? err).slice(0, 90)); return 0; }
  const a = anda(r, M); if (a) visto.add(T); return a;
};
const cena = (pl: any, f: number, d: number) => { achados = []; plano = pl.id; const t = (TT = f / 25), c = { t, tt: t - pl.t0, d, f }; const s = pl.f(c); anda(s.nos, new THREE.Matrix4()); return s; };
const R: any[] = [], t00 = Date.now(); let nq = 0;
for (let i = 0; i < TODOS.length; i++) {
  const pl: any = TODOS[i], fim = i + 1 < TODOS.length ? TODOS[i + 1].t0 : EP_FIM, a = Math.ceil(pl.t0 * 25 - 1e-6), b = Math.ceil(fim * 25 - 1e-6) - 1, d = fim - pl.t0;
  if (b < Number(de) || a > Number(ate)) continue;
  uteis = null; visto = new Set(); for (const f of new Set([a, Math.round(a + (b - a) * 0.25), Math.round((a + b) / 2), Math.round(a + (b - a) * 0.75), b])) { try { cena(pl, f, d); } catch (e: any) { falhas.set("plano " + pl.id, String(e?.message ?? e).slice(0, 90)); } } uteis = visto;
  for (let f = Math.max(a, Number(de)); f <= Math.min(b, Number(ate)); f += Number(passo)) {
    let s: any; try { s = cena(pl, f, d); } catch { continue; } nq++;
    const L = achados; if (!L.length) continue; const cam = new THREE.PerspectiveCamera(s.cam.fov, 16 / 9, 0.001, 5000); cam.position.set(...(s.cam.p as [number, number, number])); cam.lookAt(...(s.cam.l as [number, number, number])); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const tela2 = (p: any, r: number) => { const q = p.clone().project(cam), z = p.distanceTo(cam.position); return { x: Math.round(960 + 960 * q.x), y: Math.round(540 - 540 * q.y), px: Math.round((540 * r) / (z * Math.tan((s.cam.fov * Math.PI) / 360))), frente: q.z < 1 }; };
    const C = L.map((o) => ({ o, c: o.j.head.clone().applyMatrix4(o.M), R: 0.5 * o.d.headK * o.k, inv: o.M.clone().invert() }));
    // braço que some dentro do PRÓPRIO tronco, na metade virada para a câmera: lê como toco no ombro e braço saindo da barriga
    for (const A of C) for (const m of [0, 1]) { const J = A.o.j, D = A.o.d, ax = J.neck.clone().sub(J.pel), qi = J.qc.clone().invert(), cl = cam.position.clone().applyMatrix4(A.inv), meio = J.pel.clone().addScaledVector(ax, 0.7), cd = cl.sub(meio).applyQuaternion(qi); cd.y = 0; cd.normalize(); const n = 28; let dentro = 0, px = 0, py = 0;
      for (let q = 5; q <= n; q++) { const v = q / n, P = v < 0.5 ? J.sho[m].clone().lerp(J.elb[m], v * 2) : J.elb[m].clone().lerp(J.wri[m], v * 2 - 1), u = P.clone().sub(J.pel).dot(ax) / ax.lengthSq(); if (u < 0 || u > 1) continue; const rr = D.girth * (u < 0.55 ? 0.425 : 0.425 - 0.42 * (u - 0.55)), Dt = P.sub(J.pel.clone().addScaledVector(ax, u)).applyQuaternion(qi), en = Math.hypot(Dt.x / rr, Dt.z / (rr * D.depth)); if ((1 - en) * rr < D.aR * 0.8) continue; if (Dt.x * cd.x + Dt.z * cd.z < -0.02) continue; dentro++; const w = Dt.applyQuaternion(J.qc).add(J.pel).addScaledVector(ax, u).applyMatrix4(A.o.M), tl = tela2(w, 0.1); px += tl.x; py += tl.y; }
      const fr = dentro / (n - 4), tl = tela2(A.o.j.sho[m].clone().applyMatrix4(A.o.M), D.aR * A.o.k); if (fr > 0.12 && tl.frente && tl.px > 7 && px / dentro > 0 && px / dentro < 1920 && py / dentro > 0 && py / dentro < 1080) R.push([f, pl.id, "braço no próprio corpo", A.o.id, m, +fr.toFixed(2), Math.round(px / dentro), Math.round(py / dentro), tl.px]); }
    for (const A of C) for (const B of C) { if (A === B) continue;
      if (A.o.n < B.o.n) { const dist = A.c.distanceTo(B.c), m = Math.min(A.R, B.R), ent = (A.R + B.R - dist) / m, tl = tela2(A.R < B.R ? A.c : B.c, m); if (ent > 0.3 && tl.frente && tl.px > 24 && tl.x > -60 && tl.x < 1980 && tl.y > -60 && tl.y < 1140) R.push([f, pl.id, "cabeças", A.o.id, B.o.id, +ent.toFixed(2), tl.x, tl.y, tl.px]); }
      for (const m of [0, 1]) { const hk = A.o.d.hand ?? 1; if (hk < 0.2) continue; const T = A.o.j.wri[m].clone().sub(A.o.j.elb[m]).normalize(), h = A.o.j.wri[m].clone().addScaledVector(T, 0.09 * hk).applyMatrix4(A.o.M), r = 0.085 * hk * A.o.k, tl = tela2(h, r);
        if (!tl.frente || tl.px < 5 || tl.x < 0 || tl.x > 1920 || tl.y < 0 || tl.y > 1080) continue;
        const e = (B.R - h.distanceTo(B.c)) / r; if (e > 0.35) { R.push([f, pl.id, "mão na cabeça", A.o.id, B.o.id, +e.toFixed(2), tl.x, tl.y, tl.px]); continue; }
        const q = h.clone().applyMatrix4(B.inv), J = B.o.j, D = B.o.d, ax = J.neck.clone().sub(J.pel), u = Math.max(0, Math.min(1, q.clone().sub(J.pel).dot(ax) / ax.lengthSq())), rr = D.girth * (u < 0.55 ? 0.425 : 0.425 - 0.42 * (u - 0.55)), Dt = q.sub(J.pel.clone().addScaledVector(ax, u)).applyQuaternion(J.qc.clone().invert()), en = Math.hypot(Dt.x / rr, Dt.z / (rr * D.depth)), fundo = ((1 - en) * rr * B.o.k) / r;
        if (Math.abs(Dt.y) < 0.12 && en < 1 && fundo > 0.35) R.push([f, pl.id, "mão no corpo", A.o.id, B.o.id, +fundo.toFixed(2), tl.x, tl.y, tl.px]); } }
  }
}
const GR = new Map<string, number[]>(); for (const [f, pl, que, a, b, v, , , px] of R) { const k = `${pl} ${que} ${a}/${b}`, g = GR.get(k); if (!g) GR.set(k, [f, f, 1, v * px]); else { g[1] = f; g[2]++; g[3] = Math.max(g[3], v * px); } }
for (const [k, g] of [...GR].filter(([, g]) => g[2] * Number(passo) >= 4).sort((x, y) => y[1][3] - x[1][3]).slice(0, 40)) console.log(k, `${g[0]}-${g[1]}`, g[2]);
fs.writeFileSync(saida, JSON.stringify(R)); console.log("quadros", nq, "achados", R.length, ((Date.now() - t00) / 1000).toFixed(0) + "s"); if (falhas.size) console.log("sem expandir:", [...falhas].map(([a, b]) => `${a}: ${b}`).join(" | ").slice(0, 1500));
if (ROSTO) for (const [k, v] of ruins) console.log("ROSTO", k, "·", [...v].slice(0, 8).join(" "), v.size); process.exit(0);
