// Interface que o my-hub/scripts/render-nuvem-faixas.sh chama em cada máquina: ENTRY COMP CONC node scripts/render.mjs video <saida.mp4> <escala> <crf> <A-B>
import { spawnSync } from "node:child_process";
const [modo, out, , crf, faixa] = process.argv.slice(2); if (modo !== "video") { console.error("só o modo video"); process.exit(2); }
const [a, b] = faixa.split("-"); process.exit(spawnSync("node", ["scripts/render-film.mjs", out, a, b], { stdio: "inherit", env: { ...process.env, CRF: process.env.CRF || crf } }).status ?? 1);
