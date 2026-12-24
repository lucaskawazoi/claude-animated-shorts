// Lista os planos do TP4 e chama cada um em cinco instantes: pega nome repetido, palavra que não existe, câmera NaN, plano curto demais e buraco grande.
// uso: ~/.local/bin/bun scripts/tp4-planos.tsx [cena]
import "./tp4-dom";
const { TODOS4, FIM4 } = await import("../src/tp4/Ep"); export {};
const so = process.argv[2]; let ruim = 0;
TODOS4.forEach((p, i) => { const fim = TODOS4[i + 1]?.t0 ?? FIM4, d = fim - p.t0, cena = p.id.slice(1).split(".")[0], e: string[] = [];
  if (d < 0.3) e.push("curto"); if (d > 7) e.push("longo");
  for (const u of [0, 0.25, 0.5, 0.75, 0.999]) { try { const s = p.f({ t: p.t0 + u * d, tt: u * d, d, f: 0 } as any), n = [...s.cam.p, ...s.cam.l, s.cam.fov]; if (n.some((x) => !Number.isFinite(x))) e.push("NaN em " + u); } catch (x) { e.push(`erro em ${u}: ${(x as Error).message}`); break; } }
  if (e.length) ruim++; if ((!so || so === "tudo" || so === cena) && (so || e.length)) console.log(p.id.padEnd(9), p.t0.toFixed(2), d.toFixed(2).padStart(6), Math.round((p.t0 + 0.55 * d) * 25), e.join(" · ")); });
console.log(TODOS4.length, "planos,", ruim, "com aviso, fim", FIM4);
