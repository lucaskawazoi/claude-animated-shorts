// @ts-nocheck
// O que cada plano do TP3 usa: apoio ~/.local/bin/bun src/tp3/ferramentas/inventario.tsx → JSON { componente: [ids dos planos] } e bonecos por plano
import "../../cidade/ferramentas/dom";
const usados = new Map<string, Set<string>>(), gente = new Map<string, Set<string>>(); let atual = "";
const anota = (t: any) => { const n = typeof t === "function" ? t.name || t.displayName : t?.type?.name; if (n && atual) (usados.get(n) ?? usados.set(n, new Set()).get(n)!).add(atual); };
for (const m of ["react/jsx-dev-runtime", "react/jsx-runtime"]) { const r = require(m); for (const k of ["jsx", "jsxs", "jsxDEV"]) if (r[k]) { const o = r[k]; r[k] = (t: any, ...a: any[]) => { anota(t); return o(t, ...a); }; } }
const R = require("react"), ce = R.createElement; R.createElement = (t: any, ...a: any[]) => { anota(t); return ce(t, ...a); };
const { renderToStaticMarkup } = await import("react-dom/server"), { TODOS3 } = await import("../Ep3"), { FIM3 } = await import("../tempo"), { defDe } = await import("../rua3");
console.error = () => {}; const P = TODOS3; const res: any = {};
for (let i = 0; i < P.length; i++) { const p = P[i], t1 = P[i + 1]?.t0 ?? FIM3; if (p.id.startsWith("vazia")) continue; atual = p.id; const d = t1 - p.t0;
  for (const u of [0.15, 0.6, 0.92]) { const c = { t: p.t0 + d * u, tt: d * u, d, u }; globalThis.BONS = []; try { const s = p.f ? p.f(c) : p.v4!(c); renderToStaticMarkup(ce(R.Fragment, null, s.nos)); if (p.f && s.cidade !== null) (usados.get("CIDADE") ?? usados.set("CIDADE", new Set()).get("CIDADE")!).add(p.id); } catch (e) { res.erro = (res.erro ?? []).concat(p.id + " " + String(e).slice(0, 80)); }
    for (const b of globalThis.BONS) { const id = defDe(b.d).id; (gente.get(id) ?? gente.set(id, new Set()).get(id)!).add(p.id); } } }
res.planos = P.filter((p) => !p.id.startsWith("vazia")).length; res.comp = Object.fromEntries([...usados].map(([k, v]) => [k, [...v]])); res.gente = Object.fromEntries([...gente].map(([k, v]) => [k, [...v]]));
await Bun.write(process.argv[2] ?? "/dev/stdout", JSON.stringify(res));
