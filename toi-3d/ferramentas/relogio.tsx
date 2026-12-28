import { plugin } from "bun";
plugin({ name: "seq", setup(b) { b.onLoad({ filter: /src\/v4\/atuar\.ts$/ }, async (a: any) => ({ contents: (await Bun.file(a.path).text()).replace("const full: Pose[] = [];", "(globalThis as any).__seq?.(t, keys); const full: Pose[] = [];"), loader: "ts" })); } });
const THREE = await import(process.cwd()+"/node_modules/three/build/three.module.js"), React = (await import(process.cwd()+"/node_modules/react/index.js")).default;
const ctx: any = new Proxy({}, { get: (_t, k) => (k === "canvas" ? cv : k === "measureText" ? () => ({ width: 10 }) : k === "createRadialGradient" || k === "createLinearGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => {}), set: () => true });
const falso = (base: any): any => new Proxy(base, { get: (t, k) => (k in t ? t[k] : k === "getContext" ? () => ctx : typeof k === "symbol" ? undefined : () => cv), has: () => true, set: (t, k, v) => { t[k] = v; return true; } });
const cv: any = falso({ width: 1, height: 1, style: {}, nodeType: 1, ownerDocument: null, toDataURL: () => "" });
(globalThis as any).document ??= falso({ nodeType: 9, documentElement: cv, head: cv, body: cv, fonts: { add() {}, load: async () => [] }, addEventListener() {}, removeEventListener() {}, createElement: () => cv, createElementNS: () => cv, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] });
(globalThis as any).window ??= globalThis; (globalThis as any).FontFace ??= class { load() { return Promise.resolve(this); } };
const EP=process.env.EP!, R=process.cwd()+"/src/"+EP+"/", NUM=EP.replace(/[^0-9]/g,""); // de dentro do seu toi-3d: EP=tp10 apoio bun .../ferramentas/pedestres.tsx [começo do nome do plano]
const I: any = (React as any).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ?? (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
const H = { useMemo: (f: any) => f(), useCallback: (f: any) => f, useRef: (v: any) => ({ current: v }), useState: (v: any) => [typeof v === "function" ? v() : v, () => {}], useEffect() {}, useLayoutEffect() {}, useInsertionEffect() {}, useContext: (c: any) => c._currentValue, useReducer: (_: any, v: any) => [v, () => {}], useId: () => "x", useSyncExternalStore: (_: any, g: any) => g(), useImperativeHandle() {}, useDebugValue() {}, use: (c: any) => c._currentValue };
if ("H" in I) I.H = H; else I.ReactCurrentDispatcher.current = H;
// Rode de dentro do toi-3d ou do congelado. «pedido em -99» é figurante esperando a deixa: não conta.
// relogio.tsx: pose escrita no relógio errado. O `Vivo` recebe o tempo do FILME e o `Gente` o do PLANO; trocado, o boneco fica parado (TP11 14q.3, o Breno que não voava, 25/12).
// Dentro do seu toi-3d: EP=tp11 bun relogio.tsx [de s] [até s]. Acusa sequência com 2+ chaves em que o instante pedido está a mais de 25 s de todas elas.
const MM: any = await import(R + "Ep"), LL: any = MM["TODOS" + NUM], FF = MM["FIM" + NUM], de = Number(process.argv[2] ?? 0), ate = Number(process.argv[3] ?? 1e9);
let dono = "", ach = new Map<string, string>(), pediu = 0;
(globalThis as any).__seq = (t: number, ks: any[]) => { pediu++; const K = ks.map((k) => k[0]).filter((x) => x > -5); if (K.length < 2) return; const m = Math.min(...K.map((x) => Math.abs(x - t))); if (m > 25) ach.set(dono, `pedido em ${t.toFixed(1)}, chaves em ${K.slice(0, 4).map((x) => x.toFixed(1)).join(" ")}`); };
const vistos = { at: 0, f: 0 };
const anda = (e: any, t: number, prof = 0): void => { if (!e || typeof e !== "object" || prof > 60) return; if (Array.isArray(e)) { e.forEach((x) => anda(x, t, prof + 1)); return; } if (!e.props) return; const T = e.type, p = e.props, nome = typeof T === "function" ? T.name : "";
  if (p.d?.arm && typeof p.at === "function" && (nome === "Vivo" || nome === "Ator")) { /* só no boneco final: quem embrulha (V, Gente) pode converter o relógio */ vistos.at++; dono = `${p.d.id}/${p.seed ?? ""}`; try { p.at(nome === "Ator" ? 0 : p.t ?? t); } catch {} for (const v of Object.values(p)) if (v && typeof v === "object" && (v as any).props) anda(v, t, prof + 1); return; }
  if (typeof T === "function") { if (p.d?.arm && typeof p.f === "function") vistos.f++; dono = `<${nome}>`; try { anda(T(p), t, prof + 1); return; } catch {} } else if (T && typeof T === "object" && typeof T.type === "function") { try { anda(T.type(p), t, prof + 1); return; } catch {} }
  for (const v of Object.values(p)) if (v && typeof v === "object") anda(v, t, prof + 1); };
let n = 0; for (let i = 0; i < LL.length; i++) { const P = LL[i], t1 = LL[i + 1]?.t0 ?? FF, d = t1 - P.t0; if (t1 < de || P.t0 >= ate) continue; ach = new Map();
  for (const q of [0.1, 0.5, 0.9]) { const u = q * d, t = P.t0 + u; dono = "(no plano)"; let s: any; try { s = P.f({ t, tt: u, d, f: Math.round(t * 25) }); } catch { continue; } anda(s.nos, t); }
  for (const [k, v] of ach) { if (String(v).includes("em -99")) continue; n++; console.log(P.id, P.t0.toFixed(1), "·", k, "·", v); } }
console.log(n, "no relógio errado ·", LL.length, "planos ·", pediu, "poses lidas ·", vistos.at, "bonecos com at ·", vistos.f, "com f"); process.exit(0);
