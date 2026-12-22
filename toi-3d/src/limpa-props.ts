// O React Three Fiber ignora a propriedade que passa de um valor para `undefined` no meio do plano e deixa o valor velho no objeto. Exemplo real: o dedo do
// punho tem escala 0,07 e o da mão aberta não declara escala; quando a mão abria em movimento, o dedo ficava com 7% do tamanho e a mão saía SEM DEDOS.
// Na foto isolada não aparece (cada foto monta a cena do zero). Aqui a propriedade `undefined` sai do elemento, e o RTF devolve o objeto ao padrão.
// Conferência: scripts/isolado-x-movimento.py. Tem de ser o primeiro import de index.ts.
import React from "react";
// @ts-ignore módulo CommonJS: o padrão é o próprio objeto de exports
import JR from "react/jsx-runtime";
type F = (...a: any[]) => unknown;
const limpa = (f: F): F => (tipo, props, ...resto) => {
  const falta = typeof tipo === "string" && props ? Object.keys(props).filter((k) => props[k] === undefined) : [];
  if (falta.length) { props = { ...props }; for (const k of falta) delete props[k]; }
  return f(tipo, props, ...resto);
};
for (const [m, nomes] of [[JR, ["jsx", "jsxs"]], [React, ["createElement"]]] as unknown as [Record<string, F>, string[]][]) for (const n of nomes) m[n] = limpa(m[n]);
