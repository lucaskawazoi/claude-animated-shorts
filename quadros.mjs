// Quadros parados de conferência num processo só (um bundle): node quadros.mjs <saida-dir> t1 t2 ... (segundos)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [out, ...ts] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/tulipas/index.tsx") });
const composition = await selectComposition({ serveUrl, id: "Tulipas" });
for (const t of ts) {
  const frame = Math.round(Number(t) * 30);
  await renderStill({ composition, serveUrl, output: `${out}/q-${String(t).padStart(6, "0")}.jpg`, frame, imageFormat: "jpeg", jpegQuality: 80, scale: 0.5 });
  process.stdout.write(".");
}
console.log(" ok");
