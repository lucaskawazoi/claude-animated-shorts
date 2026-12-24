// As três formas básicas do filme (TM, Cx, Seg) com matéria na arte 2: o marrom vira madeira, o fio vira corda, o cinza vira ferro; o resto usa a matéria que o objeto declarou em `Feito`. Na arte 1 nada muda.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Seg as SegV, TM as TMV, toonM } from "../v4/malha";
import { V3 } from "../v4/num";
import { arte2 } from "../pecas/arte";
import { Materia, mat } from "../pecas/materia";

type De = Materia | { m: Materia; /** cor → matéria, quando a peça mistura */ por: Record<string, Materia> };
export const Feito = React.createContext<De | null>(null);
/** o objeto inteiro numa matéria: `feito("algodao", MochilaV)`; com exceções por cor: `feito("algodao", QuartoV, { "#6a4f9c": "parede" })` */
export const feito = <T extends object>(m: Materia, C: React.FC<T>, por?: Record<string, Materia>): React.FC<T> => { const v: De = por ? { m, por } : m; return (q) => <Feito.Provider value={v}><C {...q} /></Feito.Provider>; };
const de = (m: Materia, cs: string) => cs.split(" ").map((c) => [`#${c}`, m] as const);
const COR = new Map<string, Materia>([...de("madeira", "8a5a3c 8a5636 8a5a34 a96c3c 9a6237 c98d56 c98a4c b5702f c67f3a d6924a d9793a b97a45 d9a066 cf9a62 d39a55 5a3a2a 7a4a2c b5743f 8f5a30 d98a3c d1a763 e2b57c"), ...de("corda", "edca86 e6c17c"), ...de("ferro", "5b5680 3a3560 2b2454 5f5a78 5a4a7c 5d4a86"), ...de("aluminio", "8f9ac0 c9d3e6 c9d3ea b9c2dc dfe6f0 dfe7f7")]);
/** pardo sem dono: madeira */
const pardo = (c: string) => { const h = new THREE.Color(c).getHSL({ h: 0, s: 0, l: 0 }, THREE.SRGBColorSpace); return h.h > 0.05 && h.h < 0.105 && h.s > 0.28 && h.s < 0.69 && h.l > 0.25 && h.l < 0.72 ? ("madeira" as const) : null; };
const cache = new Map<string, Materia | null>(), feita = (c: string, f: De | null) => { const e = (typeof f === "object" ? f?.por[c] : null) ?? COR.get(c) ?? (typeof f === "object" ? f?.m : f); if (e) return e; let p = cache.get(c); if (p === undefined) cache.set(c, (p = pardo(c))); return p; };
/** textura desenhada num pano (arte 2) ou no toon de sempre */
export const pano = (map: THREE.Texture, m: Materia = "malha", lado?: THREE.Side): THREE.Material => (arte2() ? mat(m, "#ffffff", { map, ...(lado ? { lado } : {}) }) : toonM("#ffffff", m === "malha" ? "body" : "soft", map, lado ? { side: lado } : undefined));
const eixo = (g: THREE.BufferGeometry, s: V3 | number = 1): 0 | 1 | 2 => { if (!g.boundingBox) g.computeBoundingBox(); const d = g.boundingBox!.getSize(new THREE.Vector3()), e = typeof s === "number" ? [s, s, s] : s, x = d.x * Math.abs(e[0]), y = d.y * Math.abs(e[1]), z = d.z * Math.abs(e[2]); return x > y && x >= z ? 0 : z > y && z > x ? 2 : 1; };

export const TM: typeof TMV = (q) => { const f = React.useContext(Feito), m = arte2() && !q.mat && q.mk !== "skin" ? feita(q.c, f) : null; return <TMV {...q} mat={m ? mat(m, q.c, { eixo: eixo(q.geo, q.s), ...(q.map ? { map: q.map } : {}) }) : q.mat} />; };
export const Seg: typeof SegV = (q) => { const f = React.useContext(Feito), m = arte2() && !q.mat && q.mk !== "skin" ? feita(q.c, f) : null; return <SegV {...q} mat={m ? mat(m, q.c, { eixo: 1 }) : q.mat} />; };
const bc = new Map<string, THREE.BufferGeometry>();
const rbox = (s: V3, r: number) => { const k = `${s}|${r}`; let g = bc.get(k); if (!g) { g = new RoundedBoxGeometry(s[0], s[1], s[2], 3, Math.min(r, ...s.map((x) => x / 2 - 1e-4))); bc.set(k, g); } return g; };
export const Cx: React.FC<{ s: V3; p?: V3; r?: V3; c: string; rd?: number; ol?: number; noOl?: boolean; map?: THREE.Texture; rs?: boolean; mk?: "body" | "soft" | "skin" }> = ({ s, rd = 0.04, rs = true, mk = "soft", ...q }) => <TM geo={rbox(s, arte2() ? Math.min(rd, 0.018) : rd)} mk={mk} rs={rs} {...q} />;
