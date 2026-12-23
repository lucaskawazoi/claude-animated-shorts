// bun src/cidade/ferramentas/olho.ts <segundo do filme> …  : onde está a câmera da CORRIDA (para emendar um voo nela, antes ou depois)
import "./dom";
const { C, RELOGIO, olho } = await import("../voos/corrida"); const f = (v: number[]) => `[${v.map((x) => +x.toFixed(2)).join(", ")}]`;
for (const s of process.argv.slice(2).map(Number)) { const o = olho(RELOGIO(s), Math.max(0, s)); console.log(`${s}: em ${f(o.p)} olha ${f(o.l)} fov ${o.fov.toFixed(1)} roll ${(o.roll ?? 0).toFixed(2)} · ele em ${f(C.pos(RELOGIO(s)))}`); }
