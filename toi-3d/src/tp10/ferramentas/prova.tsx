// @ts-nocheck
// monta os nós dos planos do filme sem placa de vídeo e diz qual peça quebra (nome incluído). Uso: src/tp10/ferramentas/prova.sh [plano…]
import "./janela";
import "../../cidade/ferramentas/dom";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TODOS10 } from "../Ep";
import { FIM10 } from "../tempo";
import { poeArte } from "../../pecas/arte";
{ const tela = document.createElement("canvas"), c0 = tela.getContext("2d"); tela.getContext = () => new Proxy(c0, { get: (t, k) => (k === "createImageData" ? (w, h) => new ImageData(w, h) : t[k]), set: () => true }); }
const quer = process.argv.slice(2), erro = console.error; let motivo = ""; console.error = (...a) => { const m = a.join(" "); if (/incorrect casing|unknown prop|not a valid|non-boolean|recognize the|unrecognized|unique "key"/i.test(m)) return; motivo += " " + m.slice(0, 700); }; console.warn = () => {};
const vistos = new Map(); let ok = 0;
for (let i = 0; i < TODOS10.length; i++) { const p = TODOS10[i]; if (quer.length && !quer.some((q) => p.id.startsWith(q))) continue; const d = (TODOS10[i + 1]?.t0 ?? FIM10) - p.t0; motivo = "";
  try { poeArte(Number(process.env.ARTE ?? 2)); const c = { t: p.t0 + d * 0.6, tt: d * 0.6, d, u: 0.6 }, s = (p.f ?? p.v4)(c); renderToStaticMarkup(<div><>{s.nos}</><>{s.luz}</></div>); ok++; }
  catch (e) { const m = String(e.message).replace(/\s+/g, " ").slice(0, 300); if (process.env.PILHA) erro(p.id, motivo.slice(0, 1200), e.stack?.slice(0, 900)); vistos.set(m, [...(vistos.get(m) ?? []), p.id]); } }
console.log(`${ok} planos inteiros`); for (const [m, l] of vistos) console.log(`✗ ${l.length} (${l.slice(0, 12).join(" ")}): ${m}`); process.exit(vistos.size ? 1 : 0);
