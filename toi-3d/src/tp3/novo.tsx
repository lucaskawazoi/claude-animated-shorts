// A arte 2 da rua de casa: as peças de `src/pecas/fora` no lugar e nas medidas do filme. Cada componente velho pergunta `arte2()` e troca por um destes.
import React from "react";
import { V3, mix, rnd } from "../v4/num";
import { CasaFora } from "../pecas/fora/casa";
import { EscadaVoFora } from "../pecas/fora/escada";
import { CaboAco, PassarelaFora, PassarelasLonge, PosteFora, pontoPassarela } from "../pecas/fora/passarela";
import { RoupaFora, VaralFora } from "../pecas/fora/varal";
export { EscadaCordaFora } from "../pecas/fora/varal";
export { PeNuFora } from "../pecas/fora/pe";
export { AlcapaoFora } from "../pecas/fora/alcapao";
export { VasoFora } from "../pecas/fora/plantas";
export { arte2 } from "../pecas/arte";

export const CasaN: React.FC<{ p: V3; t: number }> = ({ p, t }) => <group position={p}><CasaFora t={t} hera semCorreio terraco={7.3} /></group>;
export const EscadaVoN: React.FC<{ p: V3; t: number }> = ({ p, t }) => <group position={p}><EscadaVoFora t={t} /></group>;
/** cabo entre dois postes, preso com laço nos dois */
export const CaboN: React.FC<{ no: (u: number) => V3; /** corda fina de roupa, sem laço */ varal?: boolean }> = ({ no, varal }) => { const pts = Array.from({ length: 27 }, (_, i) => no(i / 26)); return varal ? <CaboAco pts={pts} d={0.034} c="#f3efe2" farpas={0} /> : <CaboAco pts={pts} laco="dois" desce={0.17} fita={[0.22, 0.71]} />; };
export const PostesN: React.FC<{ ps: V3[] }> = ({ ps }) => <>{ps.map((p, k) => <group key={k} position={[p[0], 0, p[2]]}><PosteFora h={p[1]} sem={k} /></group>)}</>;
/** as pontes da cidade: as duas mais perto da câmera inteiras, o resto na versão de horizonte. `perto2` diz quais são; `pula` = quantas das mais próximas somem (as que cruzariam a frente do plano) */
type Q = { a: V3; b: V3; l: number; s: number };
export const perto2 = (qs: Q[], cam: V3, pula = 0, perto = 13) => { const D = qs.map((q, i) => { const x = q.b[0] - q.a[0], y = q.b[1] - q.a[1], z = q.b[2] - q.a[2], u = Math.max(0, Math.min(1, ((cam[0] - q.a[0]) * x + (cam[1] - q.a[1]) * y + (cam[2] - q.a[2]) * z) / (x * x + y * y + z * z))); return { q, i, d: Math.hypot(q.a[0] + u * x - cam[0], q.a[1] + u * y - cam[1], q.a[2] + u * z - cam[2]) }; }).sort((a, b) => a.d - b.d).slice(pula), P = D.slice(0, 2).filter((v) => v.d < perto); return { P: P.map((v) => v.q), L: D.slice(P.length).filter((v) => v.d < 170).sort((a, b) => a.i - b.i).map((v) => v.q) }; };
/** o lado da ponte virado para a câmera (a corda dele risca o rosto de quem está em cima) */
const ladoDaCam = (q: Q, cam: V3): number => { const g = { a: q.a, b: q.b, largura: q.l }, m = pontoPassarela(g, 0.5, 0, 0, 0), z = pontoPassarela(g, 0.5, 1, 0, 0); return (z[0] - m[0]) * (cam[0] - m[0]) + (z[2] - m[2]) * (cam[2] - m[2]) > 0 ? 1 : -1; };
/** a tábua nova é mais grossa que a de antes: sem descer a ponte, a sola de quem anda entrava 3 a 8 cm na madeira (Lucas, 24/12, 10h10; medido por `maquina/previa/sola.ts`) */
export const TABUA_ALTA = 0.06;
export const PontesN: React.FC<{ P: Q[]; L: Q[]; t: number; /** câmera: tira a corda da ponte mais próxima do lado dela */ semCorda?: V3 }> = ({ P, L, t, semCorda }) => { const pq = (q: Q) => ({ a: q.a, b: q.b, largura: q.l, sem: q.s }); return <group position={[0, -TABUA_ALTA, 0]}>{P.map((q, i) => <PassarelaFora key={q.s} {...pq(q)} t={t} lados={semCorda && i === 0 ? [-ladoDaCam(q, semCorda)] : undefined} />)}<PassarelasLonge qs={L.map(pq)} /></group>; };
/** roupa pendurada num fio qualquer: `no(u)` = o ponto do fio; peças entre `de` e `ate` */
const K: RoupaFora["k"][] = ["camisa", "calca", "lencol", "meia", "avental", "pijama", "toalha"];
export const VaralN: React.FC<{ no: (u: number) => V3; de: number; ate: number; n: number; t: number; sacode: number; cores: string[]; corda?: boolean }> = ({ no, de, ate, n, t, sacode, cores, corda = false }) => { const a = no(de), b = no(ate), L = Math.hypot(b[0] - a[0], b[2] - a[2]); return <VaralFora a={a} b={b} corda={corda} t={t} sopro={Math.min(1, sacode)} pecas={Array.from({ length: n }, (_, i) => ({ k: K[(i * 3) % 7], c: cores[i % cores.length], z: mix(0, L, (i + 0.5) / n) + 0.1 * (rnd(i) - 0.5) }))} />; };
/** o tabuado da cena 11 (21 m retos, com os postes por baixo): três pontes sem barriga e sem corda, uma depois da outra */
export const TabuadoN: React.FC<{ t: number }> = ({ t }) => <>{[-9.8, -2.8, 4.2].map((x, i) => <PassarelaFora key={x} a={[x, -0.075, 0]} b={[x + 7, -0.075, 0]} largura={2.1} barriga={0} vento={0} t={t} sem={i * 7} tudo={i === 1} lados={[]} />)}</>;
