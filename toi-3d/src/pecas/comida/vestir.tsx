// Quem usa o medidor: a mesma pessoa, com ele no peito (no lugar do enfeite) e a correia em volta do corpo.
import React from "react";
import type { Def } from "../../v4/atuar";
import { V3 } from "../../v4/num";
import { MedidorNovo } from "./ar";
import type { Dono } from "./base";
/** `k` = ponteiro · `s` = raio na unidade do boneco (0,17 ≈ 9 cm de raio no herói) · o resto é do `MedidorNovo` */
export const comMedidorNovo = (d: Def, o: { k?: number; s?: number; p?: V3; fenda?: number; moeda?: number; dono?: Dono; adesivo?: boolean; teia?: boolean; chave?: number; correia?: boolean; sem?: number } = {}): Def => ({ ...d, pessoa: { ...(d as any).pessoa, Peito: ({ r }: { r: number }) => <group position={[o.p?.[0] ?? 0, o.p?.[1] ?? -0.02, r + 0.012 + (o.p?.[2] ?? 0)]} rotation={[-0.12, 0, 0]}><MedidorNovo k={o.k} s={o.s ?? 0.17} fenda={o.fenda} moeda={o.moeda} dono={o.dono} adesivo={o.adesivo} teia={o.teia} chave={o.chave} sem={o.sem} correia={o.correia === false ? undefined : r + 0.012} /></group> } } as Def);
