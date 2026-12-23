// todo arquivo que uma camada pede (src, swap, seq, fatia) existe em public/? Um nome errado trava o render por minutos.
// Uso: bun src/ecos-del-tiempo/ecs11/existe.ts
import { existsSync } from "node:fs";
import { SHOTS_K } from "./filme-cama";
import { SHOTS_A } from "./filme-a";
import { SHOTS_B } from "./filme-b";
import { SHOTS_C } from "./filme-c";
import { SHOTS_D } from "./filme-d";
const P = "public/edt/ecs11/", falta = new Map<string, number>();
let n = 0;
const v = (a: unknown, t: number) => {
  if (!a || typeof a !== "string") return;
  n++;
  if (!existsSync(P + a) && !falta.has(a)) falta.set(a, t);
};
for (const s of [...SHOTS_K, ...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D] as any[]) for (const l of s.layers) {
  v(l.src, s.a);
  (l.swap ?? []).forEach((x: [number, string]) => v(x[1], x[0]));
  if (l.seq) for (let t = s.a; t < s.b; t += 1 / 30) v(l.seq(t), t);
}
console.log(n, "pedidos;", falta.size ? "FALTAM " + JSON.stringify([...falta]) : "todos existem");
process.exit(falta.size ? 1 : 0);
