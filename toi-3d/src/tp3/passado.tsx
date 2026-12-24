// Oitenta anos antes: a cor de leite do passado e a menina que cresce (três meses, dois anos, sete, vinte, quarenta e cinco). Quem conta usa as cores dela até hoje: bordô em cima, creme embaixo, azul no pé; o raio no cabelo é o topete do neto.
import React from "react";
import { MAE_BEBE, VELHINHO, DONA_GATO, PIPOQUEIRO, PINTOR, DONA_PEDALINHO, VARAL_ELA, VARAL_ELE, MOTORISTA, MAE_TEO } from "../cidade/moradores";
import { LIA0 } from "../elenco/gente";
import { Sapato } from "../pecas/parque/vitrine";
import { Def } from "../v4/atuar";
import { BEBE3 } from "./centro3";
import type { S3 } from "./palco3";

/** véu de leite: borda macia e creme, com um fio de azul de manhã no alto. Espalhe `...LEITE` no quadro */
export const LEITE: Partial<S3> = { hora: 7.6, exp0: 1.2, sat: 0.02, con: 0.92, vin: 0, dom: <><div style={{ position: "absolute", inset: 0, background: "rgba(255,226,178,.20)", mixBlendMode: "soft-light" }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(196,222,255,.26) 0%, rgba(255,240,214,.10) 45%, rgba(255,232,196,.20) 100%)" }} /><div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 74% 76% at 50% 48%, rgba(255,246,226,0) 58%, rgba(255,246,228,.62) 86%, rgba(255,248,234,1) 100%)" }} /></> };
const BORDO = "#c8434f", BORDO_E = "#8f2438", CREME = "#f3dfc4", AZUL = "#6fa3f0", AZUL_E = "#3d6cc4", CAB = "#2b2764", CAB_E = "#5d55c0";
/** três meses, no berço ou no colo */
export const NENE: Def = { ...BEBE3, id: "tp3-nene", top: "#fff3dc", topD: BORDO, hair: "raio", hairC: CAB, hairD: CAB_E, face: { ...BEBE3.face, brow: CAB } };
/** dois anos: já dorme até com trovão */
export const MENINA2: Def = { ...NENE, id: "tp3-menina2", k: 0.44, leg: 0.36, torso: 0.52, headK: 1.18, top: BORDO, topD: BORDO_E, legs: CREME, shoe: AZUL, shoeD: AZUL_E };
const ela = (id: string, d: Def, o: Partial<Def>): Def => ({ ...d, id, pessoa: undefined, top: BORDO, topD: BORDO_E, legs: CREME, shoe: AZUL, shoeD: AZUL_E, hairC: CAB, hairD: CAB_E, glasses: "redondo", hood: false, cord: undefined, kind: "sweater", paint: "liso", band: "#fff3dc", ...o, face: { ...d.face, brow: CAB, ...(o.face ?? {}) } as Def["face"] });
export const MENINA7: Def = ela("tp3-menina7", LIA0, { k: 0.47, leg: 0.5, segredos: false, nos: false, torta: undefined });
export const MOCA: Def = ela("tp3-moca", MAE_BEBE, { hair: "rabo", girth: 0.86 });
export const SENHORA: Def = ela("tp3-senhora", MAE_BEBE, { hair: "coque", girth: 1.04, leg: 0.6, hairC: "#6a65a8", hairD: "#8f8bc4" });
/** a mãe dela: os óculos são os que a avó procura até hoje */
export const MAE_DELA: Def = { ...MAE_BEBE, id: "tp3-mae-dela", top: "#9fb8dc", topD: "#6f8fc0", legs: "#6a5a4a", shoe: "#8a5a3c", hair: "coque", hairC: CAB, hairD: CAB_E, glasses: "redondo", paint: "bolinhas", face: { ...MAE_BEBE.face, bags: 0.6 } };
/** sapato de couro de oitenta anos atrás (cordão ou boneca), no lugar do tênis de hoje */
const couro = (tipo: "cordao" | "boneca", c: string): NonNullable<Def["pessoa"]>["Pe"] => ({ d, i, lod }) => <group position={[0, -d.foot, 0.085]} scale={(1.4 * d.lR) / 0.095}><Sapato tipo={tipo} c={c} c2="#4a2c1c" lado={i ? 1 : -1} cansa={0.8} sem={2 + i} longe={lod > 0} /></group>;
const DELAS = ["vizinha", "leiteira", "costureira", "vovo"], TOM = ["#7a4a2c", "#5f3a24", "#8a5a3c", "#6b4630"];
const antigo = (d: Def, id: string, o: Partial<Def>): Def => { const n = { ...d, id: `tp3-ant-${id}`, ...o }; return { ...n, pessoa: { ...n.pessoa, Pe: couro(DELAS.includes(id) ? "boneca" : "cordao", TOM[id.length % 4]) } }; };
/** a gente da rua de madeira, moça (`VIZ`) e cinquenta anos depois (`VIZV`), na mesma ordem */
export const VIZ: Def[] = [antigo(PIPOQUEIRO, "padeiro", { top: "#fff3dc", topD: "#c9a25a", legs: "#8a7a64" }), antigo(VARAL_ELA, "vizinha", { top: "#e3b4a0", topD: "#b8806a", legs: "#7a6a5a" }), antigo(MOTORISTA, "sapateiro", { top: "#8a5a3c", topD: "#5f3a24", legs: "#5b5244", hair: "liso", hairC: "#5a3018" }), antigo(DONA_PEDALINHO, "leiteira", { top: "#b7cfe0", topD: "#7f9fb8", legs: "#efe2c8" }), antigo(VARAL_ELE, "sineiro", { top: "#c6b48a", topD: "#94825a", legs: "#6a5a4a" }), antigo(MAE_TEO, "costureira", { top: "#d9a2b0", topD: "#a86f80", legs: "#6f6a80" }), antigo(PINTOR, "vidraceiro", { top: "#dfe6d0", topD: "#9fb08a", legs: "#7f8a70" }), antigo(DONA_GATO, "vovo", { top: "#b9a6cc", topD: "#8a74a4" }), antigo(VELHINHO, "vovo2", {})];
export const VIZV: Def[] = VIZ.map((d) => ({ ...d, id: d.id + "-v", hairC: "#eceefa", hairD: "#b4bad6", girth: d.girth * 1.06, leg: d.leg * 0.88, face: { ...d.face, brow: "#b4bad6", wr: true } as Def["face"] }));
