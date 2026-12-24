// As quatro formas simples da v4 (`TM`, `Cx`, `Seg`) com matéria de verdade na arte 2: o que sobrou miúdo no filme deixa de ser cor chapada com contorno. `m` escolhe a matéria; quem traz `mat` ou `map` próprio fica como estava.
import React from "react";
import * as THREE from "three";
import { Caixa, P, geo } from "../pecas/formas";
import { arte2 } from "../pecas/arte";
import { Materia } from "../pecas/materia";
import { Seg as SegV, TM as TMV } from "../v4/malha";
import { Cx as CxV } from "../v4/mundo";

type Mais = { m?: Materia; traco?: number | boolean };
const UM = new THREE.Vector3(0, 1, 0);
export const TM: React.FC<React.ComponentProps<typeof TMV> & Mais> = ({ m, traco, ...o }) => (!arte2() || o.mat || o.map ? <TMV {...o} /> : <P geo={o.geo} p={o.p} r={o.r} s={o.s} q={o.q} m={m ?? (o.mk === "skin" ? "pele" : "plastico")} c={o.c} o={{ gasto: 0.6 }} sh={o.sh} traco={traco} />);
export const Cx: React.FC<React.ComponentProps<typeof CxV> & Mais> = ({ m, traco, ...o }) => (!arte2() || o.map ? <CxV {...o} /> : <Caixa s={o.s} p={o.p} r={o.r} rd={Math.min(0.02, o.rd ?? 0.012)} m={m ?? (o.mk === "skin" ? "pele" : "madeiraPintada")} c={o.c} o={{ gasto: 0.8 }} rs={o.rs} traco={traco} />);
const haste = () => geo("tp5-haste", () => new THREE.LatheGeometry([[0, -0.5], [0.7, -0.5], [0.93, -0.494], [1, -0.482], [1, 0.482], [0.93, 0.494], [0.7, 0.5], [0, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 20));
export const Seg: React.FC<React.ComponentProps<typeof SegV> & Mais> = ({ m, traco, ...o }) => { if (!arte2() || o.mat || (o.r2 && Math.abs(o.r2 - o.r) > 0.3 * o.r)) return <SegV {...o} />; const a = new THREE.Vector3(...o.a), b = new THREE.Vector3(...o.b), d = b.clone().sub(a), L = d.length() || 1e-4; return <P geo={haste()} p={a.add(b).multiplyScalar(0.5).toArray() as [number, number, number]} q={new THREE.Quaternion().setFromUnitVectors(UM, d.normalize())} s={[o.r, L, o.r]} m={m ?? "madeiraPintada"} c={o.c} o={{ gasto: 0.7 }} sh={o.sh} traco={traco} />; };
