// Conferidor de bordas do blocos 5–6 (cap45.tsx, dentro do EdtEcl1Filme1a6), quadro a quadro, sem renderizar. Acusa: fatia do fundo (p0) que não
// cobre o quadro; fatia da frente (p1…p3) com pintura encostada num lado (bordas-cap3.json, de vertical/fatias.py bordas) e
// esse lado dentro do quadro. Uso: bun src/ecos-del-tiempo/ecl1/confere-cap45.ts
import { setFrame } from "../../ponzi/motor";
import B1 from "./bordas-cap1.json";
import B2 from "./bordas-cap2.json";
import B45 from "./bordas-cap45.json";
import { DS, PLANOS_CAP45, fotoCam, proj } from "./cap45";

setFrame(1920, 1080, "edt/ecl1/");
const BD = { ...B1, ...B2, ...B45 } as Record<string, number[]>, LADO = ["cima", "direita", "baixo", "esquerda"], achados: string[] = [];
for (const p of PLANOS_CAP45) {
  if (!p.foto) continue;
  const ds = p.inteira ? [p.plano!] : p.plano !== undefined ? DS[p.foto].map(() => p.plano!) : DS[p.foto], fade = p.fade ?? 0;
  let ultimo = "";
  for (let f = Math.ceil((p.a - fade / 2) * 30); f < p.b * 30 + 15; f++) {
    const t = f / 30, c = fotoCam(p, t)!;
    ds.forEach((d, i) => {
      const q = proj(c, 768, 512, d), w = 2100 * q.k, h = 1400 * q.k, L = q.x - w / 2, R = q.x + w / 2, T = q.y - h / 2, Bo = q.y + h / 2;
      const dentro = [T, 1920 - R, 1080 - Bo, L]; // > 0 = esse lado da fatia aparece dentro do quadro
      const bd = i === 0 ? [1, 1, 1, 1] : BD[`${p.foto}-p${i}`] ?? [1, 1, 1, 1];
      const l = dentro.map((px, j) => (px > 0.5 && bd[j] > 0.02 ? `${LADO[j]} ${Math.round(px)} px` : "")).filter(Boolean);
      if (l.length) { const k = `${p.id} p${i} ${l.map((x) => x.split(" ")[0]).join(",")}`; if (k !== ultimo) { achados.push(`${t.toFixed(2)} s plano ${p.id} p${i}: ${l.join(", ")}`); ultimo = k; } }
    });
  }
}
// paralaxe × anel preenchido: o fatiador preenche 60 px da foto atrás de cada borda; uma fatia que anda mais que isso em relação
// a uma de trás mostra o fundo borrado (fantasma da pessoa). Maior deslocamento relativo por plano, nos cantos da foto visível.
const anel: string[] = [];
for (const p of PLANOS_CAP45) {
  if (!p.foto || p.plano !== undefined) continue;
  const ds = DS[p.foto];
  let pior = 0, quando = 0;
  for (let f = Math.ceil(p.a * 30); f < p.b * 30; f++) {
    const t = f / 30, c = fotoCam(p, t)!;
    for (let i = 1; i < ds.length; i++) for (let j = 0; j < i; j++) {
      if (Math.abs(ds[i] - ds[j]) < 0.01) continue;
      for (const [px, py] of [[0, 117], [1536, 117], [0, 907], [1536, 907], [768, 512]]) {
        const a = proj(c, px, py, ds[i]), b = proj(c, px, py, ds[j]), m = Math.hypot(a.x - b.x, a.y - b.y) / (1400 / 1024) / a.k;
        if (m > pior) { pior = m; quando = t; }
      }
    }
  }
  anel.push(`plano ${p.id} (${p.foto}): ${pior.toFixed(0)} px da foto em ${quando.toFixed(2)} s${pior > 60 ? "  ← passa do anel de 60 px" : ""}`);
}
console.log(anel.join("\n"));
console.log(achados.length ? achados.join("\n") : "blocos 5–6: nenhuma borda à mostra");
process.exit(achados.length ? 1 : 0);
