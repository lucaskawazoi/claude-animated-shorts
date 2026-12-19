// Quadros das pranchas dos bonecos (sem filme; só quadros parados, permitidos na VM com NA_VM=1):
//   NA_VM=1 node scripts/bonecos.mjs <pasta> [pose=0,1,2,3,4] [cena=0,1,2,3,4] [escalaPose=2]
// Saídas: <pasta>/pose-v<N>.png (grade de 12 bonecos) e <pasta>/cena-v<N>.jpg (herói na sala). Depois: scripts/bonecos-prancha.py.
import fs from "node:fs";
import path from "node:path";
if (!process.env.NA_VM && fs.existsSync("/home/lucaskawazoi/.vm-marker")) { console.error("defina NA_VM=1 (só quadros parados)"); process.exit(2); }
const T = process.env.REMOTION_TMP || path.join(process.env.HOME, ".cache/toi-3d-stills", String(process.pid));
fs.mkdirSync(T, { recursive: true }); process.env.TEMP = process.env.TMP = process.env.TMPDIR = T;
const { bundle } = await import("@remotion/bundler");
const { renderStill, selectComposition } = await import("@remotion/renderer");
const [out, poseArg = "0,1,2,3,4", cenaArg = "0,1,2,3,4", scaleArg = "2"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browserExecutable = process.env.CHROME || "/usr/bin/google-chrome";
const chromiumOptions = { gl: process.env.GL || "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), enableCaching: false });
process.on("exit", () => { fs.rmSync(serveUrl, { recursive: true, force: true }); fs.rmSync(T, { recursive: true, force: true }); });
const list = (a) => (a === "-" ? [] : a.split(",").map(Number));
// RUB=1: pose = quadros da BorrachaPose (0 = V5, 1–3 = opções A–C) → <pasta>/rub-<N>.png
const POSE = process.env.RUB ? "BorrachaPose" : "BonecosPose";
for (const [id, frames, ext, scale] of [[POSE, list(poseArg), "png", Number(scaleArg)], ["BonecosCena", list(cenaArg), "jpeg", 1]]) {
  if (!frames.length) continue;
  const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
  for (const f of frames) {
    const t0 = Date.now(), name = id === "BorrachaPose" ? `rub-${f}.png` : `${id === "BonecosPose" ? "pose" : "cena"}-v${f + 1}.${ext === "png" ? "png" : "jpg"}`;
    await renderStill({ composition, serveUrl, frame: f, output: path.join(out, name), imageFormat: ext, ...(ext === "jpeg" ? { jpegQuality: 93 } : {}), scale, browserExecutable, chromiumOptions,
      timeoutInMilliseconds: 400000, onBrowserLog: (l) => { if (l.type === "error" || l.type === "warning") console.log(`[${l.type}]`, l.text.slice(0, 300)); } });
    console.log(name, ((Date.now() - t0) / 1000).toFixed(1) + "s");
  }
}
