// Prévia em movimento (na nuvem): node scripts/previa.mjs <COMP> <de s> <até s> <saida.mp4> [conc=14]. Lista de quadros parados: QUADROS=10,20 node scripts/previa.mjs <COMP> 0 0 <pasta>
import fs from "node:fs"; import path from "node:path";
const [comp, a, b, out, conc = "8"] = process.argv.slice(2);
const T = path.join(process.env.HOME, ".cache/previa", String(process.pid)); fs.mkdirSync(T, { recursive: true }); process.env.TMPDIR = process.env.TEMP = process.env.TMP = T;
const { bundle } = await import("@remotion/bundler"); const { renderMedia, renderStill, selectComposition, openBrowser: abreUma } = await import("@remotion/renderer");
// máquina cheia: o navegador às vezes não abre em 30 s; insiste até 8 vezes em vez de perder o pacote inteiro
const openBrowser = async (...a) => { for (let i = 1; ; i++) try { return await abreUma(...a); } catch (e) { if (i > 7) throw e; console.log("navegador não abriu, tentativa", i); await new Promise((r) => setTimeout(r, 4000 * i)); } };
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome", chromiumOptions = { gl: process.env.GL || "swangle" };
const t0 = Date.now(), serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), enableCaching: true });
process.on("exit", () => { fs.rmSync(serveUrl, { recursive: true, force: true }); fs.rmSync(T, { recursive: true, force: true }); });
const br0 = await openBrowser("chrome", { browserExecutable, chromiumOptions }), escolhe = async (o) => { for (let i = 1; ; i++) try { return await selectComposition({ ...o, serveUrl, browserExecutable, chromiumOptions, puppeteerInstance: br0, timeoutInMilliseconds: 240000 }); } catch (e) { if (i > 4) throw e; console.log("composição, tentativa", i); } };
const composition = await escolhe({ id: comp }); console.log("pacote", ((Date.now() - t0) / 1000).toFixed(0) + "s");
const erro = (l) => { if (l.type === "error" && !/WebGL|swiftshader/i.test(l.text)) console.log("[erro]", l.text.slice(0, 400)); };
if (process.env.QUADROS) {
  fs.mkdirSync(out, { recursive: true }); const qs = process.env.QUADROS.split(",").map(Number), esc = Number(process.env.ESCALA || 1);
  const LISTA = { TP7: "TP7lista", OBJ7: "OBJ7lista", VELHOG: "VELHOGlista", CNV1ep: "CNV1lista", TP2: "TP2lista", TP2B: "TP2Blista", ELENCO: "ELENCOlista", PORTA: "PORTAlista", TP2V: "TP2Vlista", TP2M: "TP2Mlista", ADULTOS: "ADULTOSlista", DUDAantes: "DUDAanteslista", DUDAdepois: "DUDAdepoislista", TLantes: "TLanteslista", ELENCOEX: "ELENCOEXlista", TLdepois: "TLdepoislista", ...Object.fromEntries(["DUDA", "TEO", "LIA", "HEROI", "GIL", "NORA", "MAE", "AVO"].map((n) => [n, `${n}lista`])) }[comp];
  if (LISTA) { // fotos em blocos na mesma aba: o sombreador compila uma vez por navegador, não uma por foto
    const { renderFrames } = await import("@remotion/renderer"), inputProps = { lista: qs.map((q) => q / 25), ...(process.env.LEVE ? { leve: true } : {}) }, cl = await escolhe({ id: LISTA, inputProps }); await br0.close({ silent: true }); if (process.env.LEVE) { cl.width = 640; cl.height = 360; }
    const N = Math.min(Number(conc), Math.ceil(qs.length / 4)), bloco = Math.max(4, Math.ceil(qs.length / (N * 2))), fila = []; for (let i = 0; i < qs.length; i += bloco) fila.push([i, Math.min(qs.length, i + bloco) - 1]); let feitas = 0;
    await Promise.all(Array.from({ length: N }, async () => { const br = await openBrowser("chrome", { browserExecutable, chromiumOptions });
      for (let f; (f = fila.shift());) { const dir = path.join(T, `q${f[0]}`); fs.mkdirSync(dir, { recursive: true });
        await renderFrames({ composition: cl, serveUrl, inputProps, outputDir: dir, frameRange: f, concurrency: 1, imageFormat: "jpeg", jpegQuality: 90, scale: esc, puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 240000, muted: true, onStart: () => {}, onFrameUpdate: () => {}, onBrowserLog: erro }).catch((e) => console.log("FALHOU", qs.slice(f[0], f[1] + 1).join(), String(e).slice(0, 300)));
        for (const n of fs.readdirSync(dir)) { const m = n.match(/(\d+)\.jpe?g$/); if (m) fs.copyFileSync(path.join(dir, n), path.join(out, `f${String(qs[Number(m[1])]).padStart(4, "0")}.jpg`)); } feitas += f[1] - f[0] + 1; console.log("fotos", feitas, "de", qs.length, ((Date.now() - t0) / 1000).toFixed(0) + "s"); }
      await br.close({ silent: true }); }));
  } else {
  const fila = qs;
  await Promise.all(Array.from({ length: Math.min(Number(conc), fila.length) }, async () => { const br = await openBrowser("chrome", { browserExecutable, chromiumOptions }); for (let f; (f = fila.shift()) !== undefined;) await renderStill({ composition, serveUrl, frame: f, output: path.join(out, `f${String(f).padStart(4, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 90, scale: esc, puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 240000, onBrowserLog: erro }).catch((e) => console.log("FALHOU", f, String(e).slice(0, 300))); await br.close({ silent: true }); }));
  }
} else {
  // N navegadores com faixas de ≥ 1,5 s numa fila, uma aba cada: cada aba nova recompila os sombreadores, então faixa curta sai caro
  const { execFileSync } = await import("node:child_process"); const fps = composition.fps, A = Math.round(Number(a) * fps), B = Math.min(composition.durationInFrames, Math.round(Number(b) * fps)), N = Number(conc), passo = Math.max(18, Math.ceil((B - A) / (N * 2.5))), fila = [];
  for (let i = A; i < B; i += passo) fila.push([i, Math.min(B, i + passo) - 1]); const partes = fila.map(([i]) => path.join(T, `p${String(i).padStart(6, "0")}.mp4`)); let feitos = 0;
  await Promise.all(Array.from({ length: N }, async () => { const br = await openBrowser("chrome", { browserExecutable, chromiumOptions });
    for (let f; (f = fila.shift());) { await renderMedia({ composition, serveUrl, codec: "h264", crf: Number(process.env.CRF || 20), pixelFormat: "yuv420p", muted: true, outputLocation: path.join(T, `p${String(f[0]).padStart(6, "0")}.mp4`), frameRange: f, concurrency: Number(process.env.ABAS || 1), puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 240000, imageFormat: "jpeg", jpegQuality: Number(process.env.JPG || 90), onBrowserLog: erro }); feitos++; if (feitos % 8 === 0) console.log("faixas", feitos, "de", partes.length, ((Date.now() - t0) / 1000).toFixed(0) + "s"); }
    await br.close({ silent: true }); }));
  fs.writeFileSync(path.join(T, "l.txt"), partes.map((x) => `file '${x}'`).join("\n")); fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true }); execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(T, "l.txt"), "-c", "copy", out]);
}
console.log("pronto", out, ((Date.now() - t0) / 1000).toFixed(0) + "s"); process.exit(0);
