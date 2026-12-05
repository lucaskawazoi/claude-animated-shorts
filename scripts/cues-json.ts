// Lista de efeitos do episódio atual no formato da mixagem do Mundo em Peças:
// {DURATION_S, SFX: [[nome, t, dB, nd?], ...], BED: [[t0, t1, dB], ...]}. nd = 1: o efeito não abaixa com a voz.
// BED (respiros da trilha) vem do cues.ts do episódio atual, quando ele exporta. Uso: bun scripts/cues-json.ts <saida.json>
import { readFileSync, writeFileSync } from "node:fs";
import { EP } from "../src/ep/current";
import { DURATION_S } from "../src/toy/cues";

const out = process.argv[2];
if (!out) throw new Error("uso: bun scripts/cues-json.ts <saida.json>");
const r3 = (x: number) => Math.round(x * 1000) / 1000;
// ponytail: o 4º campo e o BED eram descartados aqui (saúva v5: respiros e «não abaixa» sumiram sem aviso)
const SFX = [...EP.SFX].sort((a, b) => a[1] - b[1]).map(([n, t, db, nd]) => (nd ? [n, r3(t), db, nd] : [n, r3(t), db]));
const slug = /\.\/(\w+)\/episode/.exec(readFileSync(new URL("../src/ep/current.ts", import.meta.url), "utf8"))?.[1];
const BED: [number, number, number][] = slug ? ((await import(`../src/ep/${slug}/cues`)).BED ?? []) : [];
writeFileSync(out, JSON.stringify({ DURATION_S, SFX, BED: BED.map(([a, b, db]) => [r3(a), r3(b), db]) }));
console.log(`${SFX.length} efeitos (${SFX.filter((x) => x.length > 3).length} sem abaixar), ${BED.length} respiros, ${DURATION_S.toFixed(2)} s → ${out}`);
