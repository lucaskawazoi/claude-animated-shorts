// bun src/cidade/lugares/rio-teste.tsx : monta os lugares do trecho C sem desenhar, de 0,1 em 0,1 s, para pegar erro antes de gastar máquina
import "../ferramentas/dom";
import React from "react";
const { renderToString } = await import("react-dom/server"), { LUGARES, quemCom } = await import("./indice"), { dirige } = await import("../direcao"), { VOO1, ATRASO } = await import("../voos/voo1");
const V = dirige(VOO1 as any, quemCom(VOO1.desloca as any)), c = ATRASO[2]; let ruim = 0, max: Record<string, number> = {};
for (const nome of ["avenida", "ponte", "teatro", "praca"]) { const L = LUGARES.find((l) => l.nome === nome)!; for (let t = 15.8; t < 25.7; t += 0.1) { try { const h = renderToString(React.createElement(L.Vivo as any, { t, cam: V.cam(t + c).p, hora: 7.2, noite: 0, desde: V.desde(t + c), marcas: [] })); max[nome] = Math.max(max[nome] ?? 0, (h.match(/<(mesh|primitive)/g) ?? []).length); } catch (e: any) { if (ruim++ < 6) console.log(nome, t.toFixed(1), String(e?.stack ?? e).slice(0, 500)); } } }
console.log("erros", ruim, "desenhos soltos no pior instante", max); process.exit(ruim ? 1 : 0);
