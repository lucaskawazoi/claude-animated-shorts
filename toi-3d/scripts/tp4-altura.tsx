// altura do rosto e do topo de cada um, em pé e sentado no muro
import "./tp4-dom";
const { HEROI, TEO, LIA, DUDA } = await import("../src/elenco/gente"); const { AVO, MAE, GIL, NORA } = await import("../src/elenco/adultos"); const { seq } = await import("../src/v4/atuar"); const { naCara } = await import("../src/tp4/util4"); export {};
for (const [n, d] of Object.entries({ HEROI, TEO, LIA, DUDA, AVO, MAE, GIL, NORA })) for (const ag of [0.05, 0.96]) { const p = seq(1, [[0, [{ ag, f0: [0.1, 0, 0.5], f1: [0.1, 0, 0.5] }]]]) as any, w = { pos: [0, 0, 0] as [number, number, number], ry: 0 }; console.log(n.padEnd(6), ag, "queixo/centro/topo", [[0, -0.5, 0], [0, 0, 0.5], [0, 0.5, 0]].map((o) => naCara(d as any, { p, w }, o as any)[1].toFixed(2)).join(" ")); }
