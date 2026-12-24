// bun src/cidade/ferramentas/curva-passeio.ts > curva.json: VOO2 + CORRIDA + VOO3 num relógio só, para `som.py`. Deixas do voo 3 ganham "3:" na frente; cada pé que bate na corrida vira "pe0", "pe1"…
import "./dom";
const { VOO2, VOO3 } = await import("../voos/voo2"), { dirige } = await import("../direcao"), { quemCom } = await import("../lugares/indice"), { C, DUR, RELOGIO, olho } = await import("../voos/corrida");
const curva: number[][] = [], deixas: any = {}; let fim = 0;
const voo = (F: any, pre: string) => { const Q = quemCom(F.desloca, F.base), V = dirige(F, Q);
  for (let t = 0; t < F.dur; t += 0.02) { const a = V.val(t - 0.03), b = V.val(t + 0.03); curva.push([+(fim + t).toFixed(2), +(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / 0.06).toFixed(2), +((b.yaw - a.yaw) / 0.06).toFixed(3)]); }
  for (const [k, t] of Object.entries(V.H) as [string, number][]) { if (t > F.dur) continue; const c = V.cam(t), d = Q[k.split(".")[0]](t).map((v: number, i: number) => v - c.p[i]), L = Math.hypot(...d) || 1; deixas[pre + k] = { t: +(fim + t).toFixed(2), pan: +((d[0] * -c.dir[2] + d[2] * c.dir[0]) / L).toFixed(2) }; }
  deixas[pre + "comeca"] = { t: +fim.toFixed(2), pan: 0 }; fim += F.dur; };
voo(VOO2, "");
{ const p = (f: number) => olho(RELOGIO(f), f).p; for (let f = 0; f < DUR; f += 0.02) { const a = p(Math.max(0, f - 0.03)), b = p(f + 0.03); curva.push([+(fim + f).toFixed(2), +Math.min(60, Math.hypot(...a.map((v: number, i: number) => b[i] - v)) / 0.06).toFixed(2), 0]); }
  const quando = (m: number) => { let f = 0; while (f < DUR && RELOGIO(f) < m) f += 0.01; return f; }; C.batidas.forEach((b: any, i: number) => { deixas["pe" + i] = { t: +(fim + quando(b.t)).toFixed(2), pan: 0, f: b.f }; }); C.A.filter((a: any) => a.salta !== undefined).forEach((a: any, i: number) => { deixas["pulo" + i] = { t: +(fim + quando(a.t)).toFixed(2), pan: 0 }; }); deixas.corrida = { t: +fim.toFixed(2), pan: 0 }; fim += DUR; }
voo(VOO3, "3:");
console.log(JSON.stringify({ dur: +fim.toFixed(2), curva, deixas }));
