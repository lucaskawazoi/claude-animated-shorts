// Uma chave só: o rosto novo aparece com a arte nova (`arte: 2` no plano). Sem ela a pessoa é, ponto a ponto, a de antes: cena já filmada não muda.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { arte2 } from "../../pecas/arte";
export const comChave = (antes: Def, novo: Def): Def => {
  const A = antes.pessoa, N = novo.pessoa; if (!A || !N) return novo;
  if (antes.face.antes) antes = { ...antes, face: { ...antes.face, ...antes.face.antes, antes: undefined } }; // partiu de alguém que já tinha rosto próprio (a zeladora sai da professora)
  const EA = A.Extras as React.FC<any> | undefined, EN = N.Extras as React.FC<any>, fA = A.forma, fN = N.forma!, volta: any = {};
  for (const k of new Set([...Object.keys(antes.face), ...Object.keys(novo.face)])) if ((antes.face as any)[k] !== (novo.face as any)[k]) volta[k] = (antes.face as any)[k];
  const pessoa: Pessoa = { ...N, forma: fA ? (x, y, z, p, o) => (arte2() ? fN : fA)(x, y, z, p, o) : fN, Extras: (p: any) => (arte2() ? <EN {...p} /> : EA ? <EA {...p} /> : null) };
  return { ...novo, pessoa, face: { ...novo.face, antes: volta } };
};
