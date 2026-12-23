// bun src/cidade/ferramentas/curva.ts VOO1 > curva.json: velocidade e giro da câmera a 50 por segundo e a hora de cada deixa, para o som nascer da mesma folha
import "./dom";
const { VOO1 } = await import("../voos/voo1"), { dirige } = await import("../direcao"), { quemCom } = await import("../lugares/indice");
const FOLHA = ({ VOO1 } as any)[process.argv[2] ?? "VOO1"], QUEM = quemCom(FOLHA.desloca), V = dirige(FOLHA, QUEM), P: any[] = []; for (let t = 0; t <= V.f.dur; t += 0.02) { const a = V.val(t - 0.03), b = V.val(t + 0.03), c = V.cam(t); P.push([+t.toFixed(2), +(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / 0.06).toFixed(2), +((b.yaw - a.yaw) / 0.06).toFixed(3), ...c.p.map((v: number) => +v.toFixed(2))]); }
const Q: any = {}; for (const [k, t] of Object.entries(V.H)) { const c = V.cam(Math.max(0, Math.min(V.f.dur, t))), w = QUEM[k.split(".")[0]](t), d = w.map((v: number, i: number) => v - c.p[i]), L = Math.hypot(...d) || 1, r = [-c.dir[2], 0, c.dir[0]]; Q[k] = { t: +t.toFixed(2), dist: +L.toFixed(1), pan: +((d[0] * r[0] + d[2] * r[2]) / L).toFixed(2) }; }
console.log(JSON.stringify({ dur: V.f.dur, curva: P, deixas: Q }));
