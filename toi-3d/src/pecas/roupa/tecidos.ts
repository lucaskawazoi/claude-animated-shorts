// Pano de vestir: a mesma matéria das peças, com menos penugem brilhante. Boneco vive em cena com três ou quatro luzes; a penugem cheia virava risco branco no ombro.
import * as THREE from "three";
import { Materia, OpM, mat } from "../materia";
const ok = new WeakSet<THREE.Material>();
export const veste = (nome: Materia, cor = "#ffffff", o: OpM = {}, penugem = 0.32): THREE.MeshPhysicalMaterial => { const m = mat(nome, cor, { gasto: 0, ...o, ei: (o.ei ?? 1) + 1e-6 }); if (!ok.has(m)) { ok.add(m); m.sheen = Math.min(m.sheen, penugem); m.sheenRoughness = 0.75; if (o.map) m.sheenColor.set("#8f8aa8"); } return m; };
