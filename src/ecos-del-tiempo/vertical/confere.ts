// Conferidor de bordas, quadro a quadro, sem renderizar (milissegundos). No quadro em pé o cenário deitado tem só ±240 px
// de folga em cima e embaixo, e a armadilha é olhar para baixo: a fatia da frente (o chão perto da câmera) mostra a beirada
// de baixo e, por baixo dela, aparece o fundo borrado. Acusa:
// - fatia da frente com pintura encostada num lado (bordas.json) e esse lado dentro do quadro (px à mostra);
// - fatia do fundo (p0) que precisou ampliar para cobrir o quadro: as da frente descolam da pintura.
// Uso: bun src/ecos-del-tiempo/vertical/confere.ts src/ecos-del-tiempo/ecs3/filme.tsx   (o módulo exporta SHOTS)
// (ecs3: fatia que já saiu inteira do quadro não é acusada)
import { FRAME, camAt, naTela } from "./motor";
import type { Shot } from "./motor";

const LADO = ["cima", "direita", "baixo", "esquerda"];
export const bordas = (shots: Shot[], fps = 30, folga = 2) => {
  const achados: { t: number; o: string }[] = [];
  shots.forEach((S, n) => {
    for (let f = Math.ceil(S.a * fps); f < S.b * fps; f++) {
      const t = f / fps, cam = camAt(S.cam, t), lt = S.clock ? S.clock(t) : t;
      for (const L of S.layers) {
        if (!L.fatia || (L.from !== undefined && lt < L.from) || (L.to !== undefined && lt > L.to)) continue;
        const p = naTela(L, lt, cam);
        if (!p) continue;
        if (L.fatia.i === 0) { if (p.k > 1.002) achados.push({ t, o: `plano ${n + 1}: ${L.fatia.nome} ampliada ×${p.k.toFixed(3)} (as fatias da frente descolam)` }); continue; }
        const w = p.h * L.fatia.a, { W2, H2 } = FRAME;
        // fatia inteira fora do quadro (a câmera já passou por ela) não mostra beirada nenhuma
        if (p.sx + w / 2 < 0 || p.sx - w / 2 > 2 * W2 || p.sy + p.h / 2 < 0 || p.sy - p.h / 2 > 2 * H2) continue;
        const dentro = [p.sy - p.h / 2, 2 * W2 - (p.sx + w / 2), 2 * H2 - (p.sy + p.h / 2), p.sx - w / 2]; // > 0 = beirada dentro do quadro
        dentro.forEach((px, lado) => {
          if (px > folga && L.fatia!.borda[lado] > 0.02) achados.push({ t, o: `plano ${n + 1}: ${L.fatia!.nome} beirada de ${LADO[lado]} à mostra` + ` (${Math.round(px)} px)` });
        });
      }
    }
  });
  // junta quadros seguidos com o mesmo achado (o pior px de cada trecho)
  const grupos = new Map<string, { de: number; ate: number; pior: number }[]>();
  for (const { t, o } of achados) {
    const chave = o.replace(/ \(\d+ px\)$/, ""), px = Number(/\((\d+) px\)$/.exec(o)?.[1] ?? 0);
    const g = grupos.get(chave) ?? [];
    const u = g[g.length - 1];
    if (u && t - u.ate < 1.5 / fps) { u.ate = t; u.pior = Math.max(u.pior, px); } else g.push({ de: t, ate: t, pior: px });
    grupos.set(chave, g);
  }
  return [...grupos].flatMap(([o, g]) => g.map((x) => `${x.de.toFixed(2)}–${x.ate.toFixed(2)} s  ${o}${x.pior ? `, até ${x.pior} px` : ""}`));
};

if ((import.meta as { main?: boolean }).main) {
  const { pathToFileURL } = await import("node:url");
  const mod = await import(pathToFileURL(process.argv[2]).href);
  const r = bordas(mod.SHOTS as Shot[]);
  console.log(r.length ? r.join("\n") : "nenhuma borda à mostra");
  process.exit(r.length ? 1 : 0);
}
