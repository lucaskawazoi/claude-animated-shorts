// TP3 «ninguém PISA no CHÃO» · o episódio na linha do tempo da voz (`tempos.json`). Cada cena mora no seu `cenaNN.tsx`; cena sem desenho vira cartão.
import React from "react";
import { Filme3, Plano3, ctx, emCena } from "./palco3";
import { caminho3 } from "./vida3";
import { FIM3, INI } from "./tempo";
import { C01 } from "./cena01";
import { C02 } from "./cena02";
import { C03 } from "./cena03";
import { C04 } from "./cena04";
import { C05 } from "./cena05";
import { C06 } from "./cena06";
import { C07 } from "./cena07";
import { C08 } from "./cena08";
import { C09 } from "./cena09";
import { C10 } from "./cena10";
import { C11 } from "./cena11";
import { C12 } from "./cena12";
import { C13 } from "./cena13";
import { C14 } from "./cena14";
import { C15 } from "./cena15";
import { C16 } from "./cena16";
import { C17 } from "./cena17";
import { C18 } from "./cena18";
import { C19 } from "./cena19";
import { C20 } from "./cena20";
const LISTAS: Record<string, Plano3[]> = { "01": C01, "02": C02, "03": C03, "04": C04, "05": C05, "06": C06, "07": C07, "08": C08, "09": C09, "10": C10, "11": C11, "12": C12, "13": C13, "14": C14, "15": C15, "16": C16, "17": C17, "18": C18, "19": C19, "20": C20 };
const vazia = (n: string): Plano3 => ({ id: `vazia-${n}`, t0: INI[n], v4: () => ({ cam: { p: [0, 0, 5], l: [0, 0, 0], fov: 30 }, nos: null, dom: <div style={{ position: "absolute", inset: 0, background: "#2f86e6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 220, color: "#fff" }}>{n}</div> }) });
export const TODOS3: Plano3[] = Object.keys(INI).flatMap((n) => LISTAS[n]?.length ? LISTAS[n] : [vazia(n)]).sort((a, b) => a.t0 - b.t0);
{ const ids = new Set<string>(); for (const p of TODOS3) { if (ids.has(p.id)) throw new Error("plano repetido: " + p.id); ids.add(p.id); } }
{ const M = new Map<string, any>(); caminho3.de = (t) => { const [p, t1] = emCena(TODOS3, t); let K = M.get(p.id); if (!K) { M.set(p.id, (K = [])); const n = Math.ceil((t1 - p.t0) * 8); for (let k = 0; k <= n; k++) { const s = p.t0 + ((t1 - p.t0 - 0.02) * k) / n; try { K.push([s, ((p.f ?? p.v4) as any)(ctx(p, s, t1)).cam.p]); } catch {} } } return K; }; }
/** dois instantes de cada plano (35% e 78%): a folha de fotos do filme inteiro */
export const FOTOS3 = TODOS3.flatMap((p, i) => { const d = (TODOS3[i + 1]?.t0 ?? FIM3) - p.t0; return [p.t0 + 0.35 * d, p.t0 + 0.78 * d]; });
export const Ep3: React.FC<{ leve?: boolean; lista?: number[]; de?: number }> = (p) => <Filme3 planos={TODOS3} arte={2} {...p} />;
export { FIM3 };
