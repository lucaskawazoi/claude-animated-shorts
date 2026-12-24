// @ts-nocheck
// Monta planos com a arte nova sem desenhar e mede o tempo de cada componente do topo: apoio bun src/tp3/ferramentas/arte2.tsx 01b 03i
import "../../cidade/ferramentas/dom";
const _e = console.error; console.error = () => {};
const React = await import("react"), { renderToStaticMarkup } = await import("react-dom/server"), { TODOS3 } = await import("../Ep3"), { FIM3 } = await import("../tempo"), { poeArte } = await import("../../pecas/arte"), { Suspensa } = await import("../suspensa");
for (const id of process.argv.slice(2)) { const i = TODOS3.findIndex((p) => p.id === id), p = TODOS3[i], d = (TODOS3[i + 1]?.t0 ?? FIM3) - p.t0, c = { t: p.t0 + d / 2, tt: d / 2, d, u: 0.5 };
  for (const a of [1, 2]) { poeArte(a); const s = p.f ? p.f(c) : p.v4(c), T = performance.now(), L = React.Children.toArray(s.nos?.type === React.Fragment ? s.nos.props.children : s.nos); if (s.cidade !== null && p.f) L.push(React.createElement(Suspensa, { cam: s.cam.p, t: c.t, hora: s.hora ?? 7, noite: 0, ...s.cidade }));
    for (const e of L) { const t0 = performance.now(); let r = ""; try { r = renderToStaticMarkup(e); } catch (x) { r = "ERRO " + String(x).slice(0, 200); } const ms = performance.now() - t0; if (ms > 60 || r.startsWith("ERRO")) console.log(id, "arte", a, e.type?.name || e.type?.displayName || String(e.type).slice(0, 30), ms.toFixed(0) + " ms", r.startsWith("ERRO") ? r : `${(r.length / 1e3).toFixed(0)} kB`); }
    console.log(id, "arte", a, "total", (performance.now() - T).toFixed(0), "ms"); } }
process.exit(0);
