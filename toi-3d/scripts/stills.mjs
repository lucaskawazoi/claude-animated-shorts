// Quadros parados das batidas (sem filme): node scripts/stills.mjs <pasta-saida> [quadros=0,1,2,3,4,5] [escala=1]
// COMP=ToiFilm: quadros do filme (nome = f<quadro>.jpg), para conferir planos sem renderizar o filme na VM.
// WebGL por software (swangle) na VM; só quadros parados aqui. O filme da etapa B vai à nuvem (regra do hub).
import fs from "node:fs";
import path from "node:path";
const T = process.env.REMOTION_TMP || path.join(process.env.HOME, ".cache/toi-3d-stills", String(process.pid));
fs.mkdirSync(T, { recursive: true }); process.env.TEMP = process.env.TMP = process.env.TMPDIR = T;
const { bundle } = await import("@remotion/bundler");
const { renderStill, selectComposition } = await import("@remotion/renderer");
const [out, framesArg = "0,1,2,3,4,5", scaleArg = "1"] = process.argv.slice(2);
const NAMES = ["1-placa", "2-relogio", "3-sala", "4-olhos", "5-pagina", "6-professor"];
fs.mkdirSync(out, { recursive: true });
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome";
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), enableCaching: false });
process.on("exit", () => { fs.rmSync(serveUrl, { recursive: true, force: true }); fs.rmSync(T, { recursive: true, force: true }); });
const COMP = process.env.COMP || "ToiBeats";
const composition = await selectComposition({ serveUrl, id: COMP, browserExecutable, chromiumOptions });
for (const f of framesArg.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: path.join(out, COMP === "ToiBeats" ? `${NAMES[f]}.jpg` : `f${String(f).padStart(3, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 92, scale: Number(scaleArg),
    browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => { if (l.type === "error" || l.type === "warning") console.log(`[${l.type}]`, l.text.slice(0, 300)); } });
  console.log("quadro", f, COMP === "ToiBeats" ? NAMES[f] : "", ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
