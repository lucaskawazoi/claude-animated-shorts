// Câmera dos planos na cidade, sem desenhar nada: passa por dentro de parede? está embaixo do chão? tem prédio tapando o alvo?  bun scripts/tp6-camera.tsx [regex do plano]
import "../src/cidade/ferramentas/dom";
import type { V3 } from "../src/v4/num";
const { caixas } = await import("../src/cidade/alturas"), { alto } = await import("../src/cidade/terreno") as any, { TODOS6 } = await import("../src/tp6/Ep6") as any, { FIM6 } = await import("../src/tp6/t6") as any;
const C = caixas(), rx = new RegExp(`^(${process.argv[2] ?? ".*"})$`);
const dentro = (p: V3, sem: (c: any) => boolean) => C.find((c: any) => { if (sem(c)) return false; const a = p[0] - c.p[0], b = p[2] - c.p[2], k = Math.cos(c.ry), s = Math.sin(c.ry); return Math.abs(p[1] - c.p[1]) < c.s[1] / 2 && Math.abs(a * k - b * s) < c.s[0] / 2 && Math.abs(a * s + b * k) < c.s[2] / 2; }) as any;
let ruins = 0, n = 0;
TODOS6.forEach((p: any, i: number) => { if (!p.cidade || !rx.test(p.id)) return; n++; const d = (TODOS6[i + 1]?.t0 ?? FIM6) - p.t0, casa = (c: any) => (p.sem ?? []).includes(c.nome) || ((p.sem ?? []).includes("casa-dele") && Math.hypot(c.p[0] + 172, c.p[2] + 72) < 9); const M: string[] = [];
  for (let q = 0; q <= 10; q++) { const tt = d * (0.02 + 0.096 * q); let S: any; try { S = p.f({ t: p.t0 + tt, tt, d, f: Math.round((p.t0 + tt) * 25) }); } catch (e) { M.push(`erro ${(e as Error).message.slice(0, 60)}`); break; }
    const em = p.lugar ? p.lugar.em : (v: V3) => v, P = em(S.cam.p) as V3, L = em(S.cam.l) as V3, a = dentro(P, casa); if (a) M.push(`${(q / 10).toFixed(1)}: DENTRO de ${a.nome} ${a.p.map((v: number) => v.toFixed(0))}`); else if (P[1] < alto(P[0], P[2]) - 0.05) M.push(`${(q / 10).toFixed(1)}: embaixo do chão ${P[1].toFixed(1)} < ${alto(P[0], P[2]).toFixed(1)}`);
    else for (let u = 0.03; u < 0.8; u += 0.03) { const r = P.map((v, j) => v + (L[j] - v) * u) as V3, b = dentro(r, casa); if (b) { M.push(`${(q / 10).toFixed(1)}: tapado a ${(100 * u).toFixed(0)}% por ${b.nome} ${b.p.map((v: number) => v.toFixed(0))}`); break; } } }
  if (M.length) { ruins++; console.log(p.id, "·", M.slice(0, 3).join(" · "), M.length > 3 ? `(+${M.length - 3})` : ""); } });
console.log(`${n} planos na cidade, ${ruins} com aviso`); process.exit(0);
