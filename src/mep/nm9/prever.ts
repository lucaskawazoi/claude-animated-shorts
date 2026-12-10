// Pré-visão da geometria sem o Remotion (montador A+B): para cada tempo, onde cada camada cai na tela (naTela do motor).
// Uso (na raiz do palco): bun src/mep/nm9/prever.ts src/mep/nm9/a-porta.tsx SHOTS_A 0,3,5.5 > /tmp/x.json
// Depois: uv run -q --with pillow python -I src/mep/nm9/prever.py /tmp/x.json <saida.jpg>
import { FRAME, camAt, naTela } from "../motor";
import type { Shot } from "../motor";
import { DIM } from "../kit";

const { pathToFileURL } = await import("node:url");
const mod = await import(pathToFileURL(process.argv[2]).href);
const shots = mod[process.argv[3]] as Shot[];
const ts = process.argv[4].split(",").map(Number);
const out = ts.map((t) => {
  const S = shots.find((s, i) => t >= s.a && (t < s.b || i === shots.length - 1))!;
  const cam = camAt(S.cam, t), lt = S.clock ? S.clock(t) : t;
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const L = [...S.layers].sort((p, q) => q.d - p.d).flatMap((l, i) => {
    if ((l.from !== undefined && lt < l.from) || (l.to !== undefined && lt > l.to)) return [];
    const p = naTela(l, lt, cam);
    if (!p) return [];
    let src = l.src;
    for (const [at, s] of l.swap ?? []) if (lt >= at) src = s;
    const key = src?.replace(/\.(png|jpg)$/, "");
    const a = l.html ? (l.w ?? l.h) / l.h : l.cover ?? l.fatia?.a ?? (key && DIM[key] ? DIM[key].w / DIM[key].h : 1);
    const blur = l.sharp ? 0 : Math.min(18, Math.abs(1 / p.dist - 1 / Math.max(0.3, focus - cam[3])) * 60);
    return [{ i, src: l.html ? null : src, html: !!l.html, sx: p.sx, sy: p.sy, h: p.h, w: p.h * a, base: !!l.base, flip: !!l.flip, d: l.d, blur, rot: p.m.rot ?? 0 }];
  });
  return { t, shot: shots.indexOf(S), cam, W: 2 * FRAME.W2, H: 2 * FRAME.H2, L };
});
console.log(JSON.stringify(out));
