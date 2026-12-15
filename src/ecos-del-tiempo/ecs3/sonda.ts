// Sonda sem render: onde cai cada pessoa (cabeça, pé) e cada texto do mundo na tela, nos tempos pedidos.
// Uso: bun src/ecos-del-tiempo/ecs3/sonda.ts [t1 t2 …]   (sem tempos: a cada 0,5 s, só o que parece problema)
import { SHOTS } from "./filme";
import { FRAME, camAt, naTela } from "../vertical/motor";
import { DIM } from "../vertical/kit";

const ts = process.argv.slice(2).map(Number);
const todos = ts.length === 0;
const tempos = todos ? Array.from({ length: Math.ceil(70.2 / 0.5) }, (_, i) => i * 0.5) : ts;
for (const t of tempos) {
  const S = SHOTS.find((s) => t >= s.a && t < s.b) ?? SHOTS[SHOTS.length - 1];
  const cam = camAt(S.cam, t);
  const linhas: string[] = [];
  for (const L of S.layers) {
    if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t > L.to) || L.fatia) continue;
    const p = naTela(L, t, cam);
    if (!p) continue;
    const H = 2 * FRAME.H2, W = 2 * FRAME.W2;
    if (L.base && L.src) {
      const k = L.src.replace(/\.png$/, ""), m = DIM[k];
      if (!m) continue;
      const w = p.h * (m.w / m.h), topo = p.sy - p.h, cab = topo + (m.head?.[1] ?? 0.2) * p.h, x0 = p.sx - w / 2, x1 = p.sx + w / 2;
      if (x1 < 0 || x0 > W || p.sy < 0 || topo > H) continue;
      const fora = [cab < 0.08 * H ? "CABEÇA ALTA" : "", p.sy > H && cab > 0.66 * H ? "SÓ PÉS?" : "", cab > 0.6 * H && cab < 0.78 * H ? "cabeça na legenda" : ""].filter(Boolean).join(" ");
      if (!todos || fora) linhas.push(`  ${k.padEnd(22)} cabeça y=${(cab / H * 100).toFixed(0)}% pé y=${(p.sy / H * 100).toFixed(0)}% x=${(x0 / W * 100).toFixed(0)}–${(x1 / W * 100).toFixed(0)}% ${fora}`);
    } else if (L.html && L.sharp && (L.from !== undefined)) {
      const y = p.sy / H, x = p.sx / W;
      if (y < -0.2 || y > 1.2 || x < -0.3 || x > 1.3) continue;
      const fora = y > 0.64 && y < 0.78 ? "NA LEGENDA" : y < 0.08 ? "ALTO DEMAIS" : "";
      if (!todos || fora) linhas.push(`  html(from ${L.from})`.padEnd(24) + ` y=${(y * 100).toFixed(0)}% x=${(x * 100).toFixed(0)}% alt=${(p.h / H * 100).toFixed(0)}% ${fora}`);
    }
  }
  if (linhas.length) console.log(`${t.toFixed(2)} s · plano ${SHOTS.indexOf(S) + 1} · z=${cam[3].toFixed(2)}\n${linhas.join("\n")}`);
}
