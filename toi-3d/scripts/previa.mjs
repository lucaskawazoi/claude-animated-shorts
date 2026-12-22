// Prévia em movimento (na nuvem): node scripts/previa.mjs <COMP> <de s> <até s> <saida.mp4> [conc=14]. Lista de quadros parados: QUADROS=10,20 node scripts/previa.mjs <COMP> 0 0 <pasta>
import fs from "node:fs"; import path from "node:path";
const [comp, a, b, out, conc = "8"] = process.argv.slice(2);
const T = path.join(process.env.HOME, ".cache/previa", String(process.pid)); fs.mkdirSync(T, { recursive: true }); process.env.TMPDIR = process.env.TEMP = process.env.TMP = T;
const { bundle } = await import("@remotion/bundler"); const { renderMedia, renderStill, selectComposition, openBrowser } = await import("@remotion/renderer");
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome", chromiumOptions = { gl: process.env.GL || "swangle" };
const t0 = Date.now(), serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), enableCaching: true });
process.on("exit", () => { fs.rmSync(serveUrl, { recursive: true, force: true }); fs.rmSync(T, { recursive: true, force: true }); });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions }); console.log("pacote", ((Date.now() - t0) / 1000).toFixed(0) + "s");
const erro = (l) => { if (l.type === "error" && !/WebGL|swiftshader/i.test(l.text)) console.log("[erro]", l.text.slice(0, 400)); };
if (process.env.QUADROS) {
  fs.mkdirSync(out, { recursive: true }); const fila = process.env.QUADROS.split(",").map(Number), esc = Number(process.env.ESCALA || 1);
  await Promise.all(Array.from({ length: Math.min(Number(conc), fila.length) }, async () => { const br = await openBrowser("chrome", { browserExecutable, chromiumOptions }); for (let f; (f = fila.shift()) !== undefined;) await renderStill({ composition, serveUrl, frame: f, output: path.join(out, `f${String(f).padStart(4, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 90, scale: esc, puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 240000, onBrowserLog: erro }).catch((e) => console.log("FALHOU", f, String(e).slice(0, 300))); await br.close({ silent: true }); }));
} else {
  // N navegadores com faixas pequenas numa fila (a GPU por software é um processo por navegador): 8 × 2 abas em 16 vCPUs
  const { execFileSync } = await import("node:child_process"); const fps = composition.fps, A = Math.round(Number(a) * fps), B = Math.min(composition.durationInFrames, Math.round(Number(b) * fps)), N = Number(conc), passo = Math.max(6, Math.ceil((B - A) / (N * 4))), fila = [];
  for (let i = A; i < B; i += passo) fila.push([i, Math.min(B, i + passo) - 1]); const partes = fila.map(([i]) => path.join(T, `p${String(i).padStart(6, "0")}.mp4`)); let feitos = 0;
  await Promise.all(Array.from({ length: N }, async () => { const br = await openBrowser("chrome", { browserExecutable, chromiumOptions });
    for (let f; (f = fila.shift());) { await renderMedia({ composition, serveUrl, codec: "h264", crf: Number(process.env.CRF || 20), pixelFormat: "yuv420p", muted: true, outputLocation: path.join(T, `p${String(f[0]).padStart(6, "0")}.mp4`), frameRange: f, concurrency: Number(process.env.ABAS || 2), puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 240000, imageFormat: "jpeg", jpegQuality: Number(process.env.JPG || 90), onBrowserLog: erro }); feitos++; if (feitos % 8 === 0) console.log("faixas", feitos, "de", partes.length, ((Date.now() - t0) / 1000).toFixed(0) + "s"); }
    await br.close({ silent: true }); }));
  fs.writeFileSync(path.join(T, "l.txt"), partes.map((x) => `file '${x}'`).join("\n")); fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true }); execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(T, "l.txt"), "-c", "copy", out]);
}
console.log("pronto", out, ((Date.now() - t0) / 1000).toFixed(0) + "s"); process.exit(0);
