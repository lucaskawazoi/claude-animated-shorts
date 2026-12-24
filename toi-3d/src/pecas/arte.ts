// A CHAVE da arte nova. Sem ela, tudo fica como antes. Um plano liga com `arte: 2` na `Saida`; um filme inteiro, com `comArte(PLANOS)`.
// Quem desenha uma peça pergunta `arte2()` durante o render. A `Tela` (palco) acerta o valor antes de desenhar o quadro.
import "./guarda";
import React from "react";
/** nasce em 2: o 1º plano de cada aba pergunta `arte2()` antes de a `Tela` acertar a chave, e o 1º quadro de cada faixa saía com o desenho antigo (achado do TP5). Filme velho: `poeArte(1)` no alto do componente */
export const ARTE = { v: 2 as 1 | 2 };
export const uArte = { value: 2 };
export const poeArte = (v: 1 | 2) => { ARTE.v = v; uArte.value = v; };
export const arte2 = () => ARTE.v === 2;
/** dentro de gente (Ator) o contorno preto continua; fora dele, na arte 2, some */
export const Gente = React.createContext(false);
/** objeto que a mão segura: ganha contorno também na arte 2 */
export const NaMao: React.FC<{ children: React.ReactNode }> = ({ children }) => React.createElement(Gente.Provider, { value: true }, children);
/** liga a arte nova em todos os planos de uma lista */
export const comArte = <T extends { f: (c: any) => any }>(ps: T[], v: 1 | 2 = 2): T[] => ps.map((p) => ({ ...p, f: (c: any) => { poeArte(v); return { arte: v, ...p.f(c) }; } }));
