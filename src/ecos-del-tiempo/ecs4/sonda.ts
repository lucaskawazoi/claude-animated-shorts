// Sonda (ecs4): caixa de cada camada na tela num instante, sem render. Uso: bun src/ecos-del-tiempo/ecs4/sonda.ts <s> [<s>…]
// Mostra x0–x1, y0–y1 em px do quadro 1080×1920 (faixa segura 192–1536; legenda 1267–1459). Fatias e poeira ficam de fora.
// (Caixa sem o giro da peça; com escala do mv.)
import "./medidas";
import { camAt, naTela } from "../vertical/motor";
import { DIM } from "../vertical/kit";
import { SHOTS } from "./filme";

for (const a of process.argv.slice(2)) {
  const t = Number(a);
  SHOTS.forEach((S, n) => {
    if (t < S.a - (S.fade ?? 0.27) / 2 || t > S.b + 0.2) return;
    const cam = camAt(S.cam, t), lt = S.clock ? S.clock(t) : t;
    console.log(`t=${t} plano ${n + 1} cam=[${cam.slice(1, 4).map((v) => (v as number).toFixed(1)).join(", ")}]`);
    S.layers.forEach((L, i) => {
      if (L.fatia) return;
      if ((L.from !== undefined && lt < L.from) || (L.to !== undefined && lt > L.to)) return;
      const p = naTela(L, lt, cam);
      if (!p) return;
      const m = DIM[(L.src ?? "").replace(/\.(png|jpg)$/, "")];
      const asp = L.html ? (L.w ?? L.h) / L.h : L.cover ?? (m ? m.w / m.h : 1);
      const h = p.h, w = h * asp, y0 = L.base ? p.sy - h : p.sy - h / 2;
      const nome = L.src ?? `html#${i}`;
      console.log(`  ${nome.padEnd(44)} x ${Math.round(p.sx - w / 2)}–${Math.round(p.sx + w / 2)}  y ${Math.round(y0)}–${Math.round(y0 + h)}  o=${(p.m.o ?? 1).toFixed(2)} s=${(p.m.s ?? 1).toFixed(2)}`);
    });
  });
}
