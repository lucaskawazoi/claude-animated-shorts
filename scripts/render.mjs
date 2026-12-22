// Renderiza stills ou o vídeo do motor toy. Uso:
//   node scripts/render.mjs still <prefixo> <frame,frame,...> [escala=0.5]
//   node scripts/render.mjs video <saida.mp4> [escala=1] [crf=18] [inicio-fim]
// Chrome da máquina (sem GPU): WebGL por software via ANGLE/SwiftShader. REMOTION_TMP aponta para disco grande.
import fs from "node:fs";
import path from "node:path";
if (process.env.REMOTION_TMP) { fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true }); process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP; }
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";

const [mode, out, a3, a4, a5] = process.argv.slice(2);
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome";
// no notebook, dentro da janela da placa (scripts/notebook/placa.sh exporta RENDER_GPU=1 DISPLAY=:0), desenha na RTX 3060:
// no processador (swangle) o capítulo 1 saía a ≈ 6 s por quadro (09/12), e o par A do grace mediu 40× com a placa
const chromiumOptions = { gl: process.env.GL || (process.env.RENDER_GPU === "1" ? "vulkan" : "swangle"), disableWebSecurity: false };
const concurrency = Number(process.env.CONC || 8);
const inputProps = JSON.parse(process.env.PROPS || "{}");
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve("public"), enableCaching: false }); // sem cache do webpack: crescia ≈ 260 MB por pacote (2,4 GB em 10/12)
// cada chamada copia public/ (≈ 340 MB) para o pacote no /tmp; 10 montadores encheram o disco da VM em 09/12 → apaga ao sair
process.on("exit", () => fs.rmSync(serveUrl, { recursive: true, force: true }));
for (const s of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(s, () => process.exit(1));
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "ToyShort", browserExecutable, chromiumOptions, inputProps });
const onBrowserLog = (l) => { if (l.type === "error" || l.type === "warning") console.log(`[${l.type}]`, l.text.slice(0, 300)); };

if (mode === "still") {
  const scale = Number(a4 || 0.5);
  for (const f of a3.split(",").map(Number)) {
    const t0 = Date.now();
    // no notebook uma imagem às vezes nunca chega ao Chrome (22/12): 40 s e tenta de novo, com navegador novo
    for (let vez = 1; ; vez++) try {
      await renderStill({ composition, serveUrl, inputProps, frame: f, output: `${out}${f}.jpg`, imageFormat: "jpeg", jpegQuality: 90, scale,
        browserExecutable, chromiumOptions, timeoutInMilliseconds: Number(process.env.ESPERA || 240000), onBrowserLog }); break;
    } catch (e) { if (vez === 4) throw e; console.log("still", f, "de novo", vez); }
    console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
  }
} else {
  const scale = Number(a3 || 1), crf = Number(a4 || 18);
  // vários intervalos «a-b,c-d» num pacote só: saídas <out>-1.mp4, <out>-2.mp4… (trechos curtos para encaixar no filme)
  const ranges = a5 ? a5.split(",").map((r) => r.split("-").map(Number)) : [null];
  for (const [i, frameRange] of ranges.entries()) {
    const o = ranges.length > 1 ? out.replace(/[.](mp4|mov)$/, `-${i + 1}.$1`) : out;
    const t0 = Date.now();
    // ALPHA=1: ProRes 4444 com transparência (camada para sobrepor com ffmpeg), sem crf
    const fmt = process.env.ALPHA === "1" ? { codec: "prores", proResProfile: "4444", pixelFormat: "yuva444p10le", imageFormat: "png" } : { codec: "h264", crf };
    await renderMedia({ composition, serveUrl, inputProps, ...fmt, outputLocation: o, scale, concurrency, frameRange,
      browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000, onBrowserLog, muted: true,
      onProgress: ({ renderedFrames }) => { if (renderedFrames % 60 === 0) console.log("frames", renderedFrames, ((Date.now() - t0) / 1000).toFixed(0) + "s"); } });
    console.log("done", o, ((Date.now() - t0) / 1000).toFixed(0) + "s");
  }
}
