// CARETAS do TP8 · onde a cara esperta salta e volta. A regra (entra em 5 quadros e volta em 5: Lucas, 24/12, no TP3, «às vezes parece que a cara da pessoa muda do nada»; segura 12 a 20; nunca duas da mesma pessoa em 30 s; nunca em cima de medo, choro ou despedida de verdade): `arte-primeiro/heroi/CARETAS-QUANDO.md`.
// O motivo que se repete: quem não quer ver olha para o teto e assobia (`mentindo`): ele no corredor, ele na sala de aula e, no fim, o próprio escuro. Da cena 13 à 17, nenhuma careta: ali a cara é de verdade.
import { POSES } from "../elenco/rosto/caretas";
import { POSES_TURMA } from "../elenco/rosto/caretas/turma";
import { Pose, PoseP, blend } from "../v4/atuar";
import { sm } from "../v4/num";
import { T, Tf } from "./tempo";

/** Lucas, 24/12 4h02: «Apenas o nojo deve ser feio […] o estilo eh mais bonito estiloso esperto sagaz». As bonitas chegaram às 4h45 (`caretas/bonitas.ts`, `caretas/turma.ts`); o nojo é uma vez só, na 11.6 */
const TODAS: Record<string, PoseP> = { ...POSES, ...Object.fromEntries(Object.values(POSES_TURMA).flat().map((q) => [(q as PoseP & { ct: string }).ct, q])) };
/** a pose `p` saltando para a careta `ct` em `t0`; `presas` = a mão que está segurando algo não larga */
export const salto = (p: Pose, u: number, t0: number, ct: string, segura = 0.62, presas: [boolean, boolean] = [false, false]): Pose => {
  const k = sm(t0 - 0.06, t0 + 0.14, u) * (1 - sm(t0 + 0.1 + segura, t0 + 0.3 + segura, u)); if (k <= 0) return p; if (!TODAS[ct]) throw new Error(`careta que não existe: ${ct}`);
  const { ct: _c, cf: _f, ...corpo } = TODAS[ct] as PoseP & Record<string, unknown>; void _c; void _f;
  for (const i of [0, 1] as const) if (presas[i]) for (const q of ["m", "h", "e"]) delete (corpo as Record<string, unknown>)[q + i];
  return { ...blend(p, corpo, k), ct, cf: k } as Pose; };

type Salto = [string, number, string, number?];
/** quem (começo do `id` do elenco) · segundo do filme · careta · quanto segura; uma pessoa por vez, de frente */
export const SALTOS: Salto[] = [
  ["heroi", T("1.4") + 0.12, "convencido", 0.42], // meio segundo antes de o punho do escuro fechar ao lado da orelha dele
  ["mae", T("2.6", "noite") - 0.05, "mae-dormindo", 0.7],
  ["duda", T("2.9a", "ninguem") + 0.05, "duda-vi", 0.95], // a escola acena para a Lia; só ela percebe que ele achou que era para ele
  ["heroi", T("2.11") + 0.2, "mentindo", 0.75],
  ["heroi", T("2.26") + 0.38, "choque", 0.5],
  ["lia", T("2.27") + 0.92, "lia-motor", 0.55], // e a tampa sai
  ["lia", T("2.35") + 0.02, "lia-mentira", 0.9],
  ["heroi", T("3.24", "assustador"), "tramando", 0.8],
  ["heroi", Tf("4.10") - 0.72, "mentindo", 0.6],
  ["heroi", T("6.10", "grita"), "raiva", 0.75],
  ["heroi", Tf("7.2") - 0.55, "zoeira", 0.7],
  ["heroi", T("8.10", "azulejo"), "alma", 0.8],
  ["heroi", T("9.5", "bermuda"), "choro", 1.0],
  ["duda", T("9.7", "ganso") + 0.25, "duda-vi", 0.6],
  ["gil", T("9.10d", "professor") + 0.25, "gil-errada", 0.5],
  ["heroi", T("10.4", "facil"), "convencido", 0.7],
  ["heroi", T("11.6", "cospe") + 0.45, "nojo", 0.7],
  ["heroi", T("12.9", "nem"), "semGraca", 0.7],
];
{ const ult: Record<string, number> = {}; for (const [q, t] of [...SALTOS].sort((a, b) => a[1] - b[1])) { if (t - (ult[q] ?? -99) < 28) throw new Error(`caretas de ${q} perto demais: ${t}`); ult[q] = t; } }
/** a careta que vale para esta pessoa neste segundo do filme */
export const comSalto = (id: string, t: number, p: Pose, presas?: [boolean, boolean]): Pose => { for (const [q, t0, ct, s] of SALTOS) if (id.startsWith(q) && t > t0 - 0.07 && t < t0 + 0.32 + (s ?? 0.62)) return salto(p, t, t0, ct, s, presas); return p; };
