// Conferidor de bordas do ECL1 (16:9, motor ../../ponzi/motor), quadro a quadro, sem renderizar. Adaptado de ../vertical/confere.ts.
// Acusa: fatia da frente (prof/cen-*-pN.png, N ≥ 1) com pintura encostada num lado (bordas.json) e esse lado dentro do quadro;
// fundo que precisou ampliar para cobrir o quadro (p0 ou cenário inteiro cen-*.jpg): as camadas por cima descolam dele
// (no cenário inteiro, o texto pintado na parede escorregaria). Ignora o trecho em que uma camada opaca cobre o quadro.
// Uso: bun src/ecos-del-tiempo/ecl1/confere.ts
import { FRAME, camAt, setFrame } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import BORDAS from "./bordas.json";
import { SHOTS } from "./filme";
import { PLANOS_REAL } from "./real";

setFrame(1920, 1080, "edt/ecl1/");
const F = 10, LADO = ["cima", "direita", "baixo", "esquerda"];
const naTela = (L: Layer, t: number, cam: Key) => {
  const [, cx, cy, cz] = cam;
  const m = L.mv?.(t) ?? {};
  const d = L.d, dist = d - cz;
  if (dist < 0.25) return null;
  const s = F / dist, wx = ((L.x + (m.dx ?? 0)) * d) / F, wy = ((L.y + (m.dy ?? 0)) * d) / F, { W2, H2 } = FRAME;
  let sx = W2 + (wx - cx) * s, sy = H2 + (wy - cy) * s, h = ((L.h * d) / F) * s * (m.s ?? 1), k = 1;
  if (L.cover) {
    const w = h * L.cover, Lx = sx - w / 2, Rx = sx + w / 2, Ty = sy - h / 2, By = sy + h / 2;
    k = Math.max(1, Lx > 0 ? W2 / (W2 - Lx) : 1, Rx < 2 * W2 ? W2 / (Rx - W2) : 1, Ty > 0 ? H2 / (H2 - Ty) : 1, By < 2 * H2 ? H2 / (By - H2) : 1);
  }
  return { sx, sy, h, k };
};
const B = BORDAS as Record<string, number[]>;
const achados: string[] = [];
SHOTS.forEach((S: Shot, n) => {
  let atual = "";
  for (let f = Math.ceil(S.a * 30); f < S.b * 30; f++) {
    const t = f / 30, cam = camAt(S.cam, t);
    for (const L of S.layers) {
      if (!L.src || (L.from !== undefined && t < L.from) || (L.to !== undefined && t > L.to)) continue;
      const fat = /prof\/(cen-[a-z-]+-p(\d))\.png$/.exec(L.src), inteiro = /^cen-[a-z-]+\.jpg$/.test(L.src);
      if (!fat && !inteiro) continue;
      const p = naTela(L, t, cam);
      if (!p) continue;
      let o = "";
      if (inteiro || fat![2] === "0") { if (p.k > 1.002) o = `${L.src} ampliado ×${p.k.toFixed(3)}`; }
      else {
        const w = p.h * 1.5, { W2, H2 } = FRAME, bd = B[fat![1]];
        if (p.sx + w / 2 < 0 || p.sx - w / 2 > 2 * W2 || p.sy + p.h / 2 < 0 || p.sy - p.h / 2 > 2 * H2) continue;
        const dentro = [p.sy - p.h / 2, 2 * W2 - (p.sx + w / 2), 2 * H2 - (p.sy + p.h / 2), p.sx - w / 2];
        const l = dentro.map((px, i) => (px > 2 && bd[i] > 0.02 ? `${LADO[i]} ${Math.round(px)} px` : "")).filter(Boolean);
        if (l.length) o = `${fat![1]} beirada à mostra: ${l.join(", ")}`;
      }
      if (o) { const chave = `S${n + 1} ${o.replace(/[\d.]+ px|×[\d.]+/g, "")}`; if (chave !== atual) { achados.push(`${t.toFixed(2)} s  S${n + 1}: ${o}`); atual = chave; } }
    }
  }
});
console.log(achados.length ? achados.join("\n") : "nenhuma borda à mostra");
// EdtEcl1Real (real.tsx): a câmera sobre o clipe/fundo parado tem de cobrir o quadro inteiro em todo quadro
const real: string[] = [];
for (const p of PLANOS_REAL) {
  if (!p.cam) continue;
  for (let f = Math.ceil(p.a * 30); f < p.b * 30; f++) {
    const c = p.cam(f / 30);
    if (c.s < 1 || c.x > 0.01 || c.y > 0.01 || c.x + c.s * 1920 < 1919.99 || c.y + c.s * 1080 < 1079.99) { real.push(`${(f / 30).toFixed(2)} s ${p.id}: borda do clipe à mostra`); break; }
  }
}
console.log("EdtEcl1Real:", real.length ? real.join("\n") : "nenhuma borda à mostra");
process.exit(achados.length || real.length ? 1 : 0);
