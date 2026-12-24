// Filme da abertura (ToiFilm) num trecho de quadros: node scripts/render-film.mjs <saida.mp4> <de> <até>
// COMP=V5Emocoes: outra composição (padrão ToiFilm).
// WebGL por software (swangle). Só roda FORA da VM (nuvem ou notebook; a trava do hub barra filme na VM): ver filme-nuvem.sh.
import fs from "node:fs";
import path from "node:path";
const T = path.join(process.env.REMOTION_TMP || path.join(process.env.HOME, ".cache/toi-3d-film"), String(process.pid)); // uma pasta por processo: esta é apagada no fim, e as 8 faixas da mesma máquina dividiam a REMOTION_TMP (22/12: a primeira a acabar derrubou as outras 7)
fs.mkdirSync(T, { recursive: true }); process.env.TEMP = process.env.TMP = process.env.TMPDIR = T;
const { bundle } = await import("@remotion/bundler");
const { renderMedia, selectComposition } = await import("@remotion/renderer");
const [out, a, b] = process.argv.slice(2);
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome";
const chromiumOptions = { gl: process.env.GL || (process.env.RENDER_GPU === "1" ? "vulkan" : "swangle") }; // RENDER_GPU=1: placa do notebook (portão)
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), enableCaching: false });
// COMP=CNV1lista + remendo.json (quadros do filme, soltos ou em trechos): refaz vários trechos curtos num envio só; o quadro i do arquivo é o quadro remendo[i] do filme
const inputProps = process.env.COMP === "CNV1lista" ? { lista: JSON.parse(fs.readFileSync("remendo.json", "utf8")).map((q) => q / 25) } : {};
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "ToiFilm", inputProps, browserExecutable, chromiumOptions });
const t0 = Date.now(); let last = 0;
await renderMedia({ composition, serveUrl, inputProps, codec: "h264", crf: Number(process.env.CRF || 16), pixelFormat: "yuv420p", outputLocation: out, frameRange: [Number(a), Number(b)],
  imageFormat: "jpeg", jpegQuality: Number(process.env.JPG || 95), concurrency: Number(process.env.CONC || 4), browserExecutable, chromiumOptions, timeoutInMilliseconds: Number(process.env.TEMPO || 900000),
  onProgress: ({ renderedFrames }) => { if (renderedFrames - last >= 10) { last = renderedFrames; console.log(`${a}-${b}: ${renderedFrames} quadros, ${((Date.now() - t0) / 1000).toFixed(0)} s`); } } });
console.log("ok", out, ((Date.now() - t0) / 1000).toFixed(0) + "s");
try { fs.rmSync(T, { recursive: true, force: true }); } catch { /* o Chrome ainda escrevendo no perfil: a pasta temporária fica, o filme já está pronto */ }
