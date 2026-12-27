// A LUVA DO BIGORNA · veludo roxo fundo, punho largo com barra dourada, três pespontos no dorso. Mora só na mão direita dele (a da queda de braço); a esquerda é igual às outras do canal. Desenho: a mesma mão de `v4/ator.tsx`, um pouco mais cheia.
import React from "react";
import * as THREE from "three";
import type { Pessoa } from "../v4/atuar";
import type { V3 } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { Mao as MaoComum } from "../v4/ator";
import { mat } from "../pecas/materia";
const ROXO = "#5a2496", FUNDO = "#3c1470", OURO = "#f2b632", DEDO = new THREE.CapsuleGeometry(0.036, 0.07, 6, 14);
const perfil = (P: [number, number][]) => /* de baixo para cima: ao contrário a face vira para dentro e o punho sai preto */ new THREE.LatheGeometry(P.slice().reverse().map(([r, y]) => new THREE.Vector2(r, y)), 40);
/** o punho abre como sino, para passar por cima do braço dele */
const PUNHO = perfil([[0.07, 0.06], [0.1, 0.04], [0.108, 0.0], [0.112, -0.035], [0.12, -0.08], [0.136, -0.13], [0.143, -0.15], [0.132, -0.15], [0.11, -0.09], [0.09, -0.02]]), BARRA = perfil([[0.134, -0.127], [0.146, -0.131], [0.153, -0.15], [0.154, -0.17], [0.147, -0.182], [0.134, -0.18], [0.13, -0.15], [0.134, -0.127]]), FILETE = new THREE.TorusGeometry(0.1095, 0.0085, 8, 40);
const veludo = (c: string, s = 0) => mat("veludo", c, { m: 0.16, gasto: 0, cf: 0.45, nf: 0.8, sem: s }), ouro = () => mat("ouro", OURO, { m: 0.3, gasto: 0.1, em: "#c98a14", ei: 0.45 });
export const Luva: React.FC<{ h: any; s: number; lod: number }> = ({ h, s, lod }) => { const v = veludo(ROXO), pn = <><TM geo={PUNHO} c={FUNDO} mat={veludo(FUNDO, 2)} ol={0.8} /><TM geo={BARRA} c={OURO} mat={ouro()} ol={0.7} /></>;
  if (lod > 1) return <><TM geo={GEO.sphL} c={ROXO} p={[0, 0.08, 0]} s={[0.2, 0.24, 0.17]} />{pn}</>;
  const fist = h === "punho" || h === "aponta" || h === "joia" || h === "pinca", ab = h === "aberta";
  // «aponta» e «joia» não existem nesta luva: dedo sozinho esticado, nunca
  const dedo = (i: number) => { const x = (i - 1) * 0.06, sp = ab ? 0.3 : 0.1, b = ab ? 0 : -0.42; return fist ? <TM key={i} geo={GEO.sphM} c={ROXO} mat={v} p={[x, 0.138, -0.034]} s={[0.078, 0.096, 0.104]} ol={0.8} /> : <TM key={i} geo={DEDO} c={ROXO} mat={v} p={[x * 1.12 + (i - 1) * sp * 0.05, 0.178, b * 0.06]} r={[b, 0, -(i - 1) * sp]} ol={0.85} />; };
  const th: { p: V3; r: V3 } = fist ? { p: [-s * 0.05, 0.086, -0.086], r: [0, 0, s * 1.25] } : ab ? { p: [-s * 0.13, 0.08, 0], r: [0, 0, s * 0.95] } : { p: [-s * 0.102, 0.095, -0.02], r: [-0.2, 0, s * 0.5] };
  return <><TM geo={GEO.sph} c={ROXO} mat={v} p={[0, 0.068, 0]} s={fist ? [0.204, 0.206, 0.186] : [0.2, 0.206, 0.152]} />{/* o pulso por dentro do punho: sem ele a pele aparecia na fresta */}<TM geo={GEO.sph} c={ROXO} mat={v} p={[0, 0.02, 0]} s={[0.206, 0.17, 0.2]} noOl />{[0, 1, 2].map(dedo)}<TM geo={DEDO} c={ROXO} mat={v} p={th.p} r={th.r} ol={0.85} />
    {/* pespontos do dorso */}{[-1, 0, 1].map((i) => <TM key={i} geo={GEO.capo} c={OURO} mat={ouro()} p={[i * 0.05, 0.066 - 0.006 * Math.abs(i), (fist ? 0.0895 : 0.0735) - 0.011 * Math.abs(i)]} r={[fist ? -0.02 : -0.05, i * 0.42, i * -0.08]} s={[0.011, 0.034, 0.009]} noOl />)}
    <TM geo={FILETE} c={OURO} mat={ouro()} p={[0, -0.012, 0]} r={[Math.PI / 2, 0, 0]} noOl />{pn}</>; };
/** a mão direita (lado 0, s = −1) calçada; `calca = false` = as duas nuas, a direita com a marca de quinze anos de punho */
export const maosDele = (calca: boolean): NonNullable<Pessoa["Mao"]> => ({ h, s, k = 1, lod }) => (s > 0 ? <MaoComum h={h} s={s} c="#ffffff" k={k} lod={lod} /> : calca ? <group scale={k * 1.2}><Luva h={h} s={s} lod={lod} /></group> : <MaoComum h={h} s={s} c="#ffffff" k={k} lod={lod} />);
