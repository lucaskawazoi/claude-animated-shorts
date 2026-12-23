// onde fica a fachada sólida ao longo de um raio: bun scripts/tp4-parede.tsx x z dx dz
import "./tp4-dom";
const { teto } = await import("../src/cidade/alturas"); export {};
const [x, z, dx, dz] = process.argv.slice(2).map(Number); let ant = teto(x, z); for (let i = 0; i < 400; i++) { const a = x + dx * i * 0.1, b = z + dz * i * 0.1, h = teto(a, b); if (Math.abs(h - ant) > 0.3) console.log(a.toFixed(2), b.toFixed(2), ant.toFixed(2), "→", h.toFixed(2)); ant = h; }
