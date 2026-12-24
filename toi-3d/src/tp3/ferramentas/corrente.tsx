// @ts-nocheck
// Corrente da cena 11: a que distância a mão de cada um fica da roupa de quem está na frente, e que `x` fecha. ~/.local/bin/bun src/tp3/ferramentas/corrente.tsx [busca]
import "../../cidade/ferramentas/dom"; import * as THREE from "three";
const { __elo: { ELOS, elo } } = await import("../cena11"), { solve, W3 } = await import("../../v4/atuar"), { defDe } = await import("../rua3");
const V = (a) => new THREE.Vector3(...a), gap = (i, g) => { const D = defDe(ELOS[i].d), r = elo(i)(g), j = solve(D, r.p, r.w); return Math.max(...[0, 1].map((m) => V(W3(j, j.wri[m])).distanceTo(V((m ? r.w.w1 : r.w.w0)[0])))); };
const cab = (i, g) => { const f = (n) => { const r = elo(n)(g), D = defDe(ELOS[n].d), j = solve(D, r.p, r.w); return [V(W3(j, j.head)), 0.5 * D.headK * D.k]; }, [a, ra] = f(i), [b, rb] = f(i - 1); return a.distanceTo(b) - ra - rb; };
const G = [0, 0.4, 0.9, 1.3, 2.1, 5.2].map((x) => ELOS[10].t0 + 0.5 + x);
// procura x: o maior espaço em que a mão ainda alcança em todos os instantes
if (process.argv[2]) for (let i = 1; i < ELOS.length; i++) for (let q = 1.2; q > 0.4; q -= 0.01) { ELOS[i].x = ELOS[i - 1].x + q; if (Math.max(...G.map((g) => gap(i, g))) < 0.2 * defDe(ELOS[i].d).k) break; }
ELOS.forEach((e, i) => i && console.log(i, e.x.toFixed(2), "passo", (e.x - ELOS[i - 1].x).toFixed(2), "mão", G.map((g) => (100 * gap(i, g)).toFixed(0)).join(" "), "cm · cabeças", (100 * Math.min(...G.map((g) => cab(i, g)))).toFixed(0), "cm"));
