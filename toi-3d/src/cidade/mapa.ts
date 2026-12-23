// Os endereços da cidade (fonte: `mapa.py` da diretora → `enderecos.json`) e as contas que todo mundo usa: âncora de um lugar, curvas do trilho e do riacho, quem ocupa o chão.
import * as THREE from "three";
import { V3 } from "../v4/num";
import E from "./enderecos.json";
export type Lugar = { nome: string; x: number; z: number; w: number; d: number; ry: number };
export const LUG = E.lugares as Record<keyof typeof E.lugares, Lugar>;
export type Nome = keyof typeof E.lugares;
export type Ancora = { p: V3; ry: number; /** lugar → mundo */ em: (p: V3) => V3; /** mundo → lugar (a câmera de quem desenha dentro do grupo) */ de: (p: V3) => V3 };
export const ancora = (p: V3, ry = 0): Ancora => { const c = Math.cos(ry), s = Math.sin(ry); return { p, ry, em: ([x, y, z]) => [p[0] + x * c + z * s, p[1] + y, p[2] - x * s + z * c], de: ([x, y, z]) => { const a = x - p[0], b = z - p[2]; return [a * c - b * s, y - p[1], a * s + b * c]; } }; };
/** centro do lugar no chão, com o giro da fachada (0 = olha para o sul, +z) */
export const casaDe = (n: Nome) => ancora([LUG[n].x, 0, LUG[n].z], LUG[n].ry);
/** onde entram os cenários prontos do episódio 1 e 2 (tabela 9 do mapa) */
export const ENCAIXE = { rua: ancora([-172, 0, -66]), esquina: ancora([-118, 0, -57.6]), lago: ancora([-207.4, 0, -171.7]), ponte: ancora([0, -3, 0]), escola: ancora([150, 0, -34]), cantina: ancora([162, 0, -42]), banheiro: ancora([150, 0, -43]), sala: ancora([138, 0, -46]) };
export const AGUA = -3, PISTA = 6.96, RIO = 31;
const cur = (P: number[][]) => new THREE.CatmullRomCurve3(P.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "centripetal");
export const TRILHO = cur(E.trilho), RIACHO = cur(E.riacho), CANAL = E.canal as V3[], LAGO = { x: E.lago[0], z: E.lago[1], rx: E.lago[2], rz: E.lago[3] };
export const TL = TRILHO.getLength(), RL = RIACHO.getLength();
const amostra = (c: THREE.CatmullRomCurve3, n: number) => c.getSpacedPoints(n).map((p) => [p.x, p.y, p.z] as V3);
const AT = amostra(TRILHO, 260), AR = amostra(RIACHO, 120);
const perto = (A: V3[], x: number, z: number): [number, number] => { let d = 1e9, y = 0; for (let i = 0; i < A.length - 1; i++) { const a = A[i], b = A[i + 1], ux = b[0] - a[0], uz = b[2] - a[2], u = Math.min(1, Math.max(0, ((x - a[0]) * ux + (z - a[2]) * uz) / (ux * ux + uz * uz))), q = Math.hypot(a[0] + ux * u - x, a[2] + uz * u - z); if (q < d) { d = q; y = a[1] + (b[1] - a[1]) * u; } } return [d, y]; };
/** [distância, altura] do trilho e do riacho mais perto do ponto */
export const dTrilho = (x: number, z: number) => perto(AT, x, z), dRiacho = (x: number, z: number) => perto(AR, x, z);
export type Rua = { nome: string; a: [number, number]; b: [number, number]; w: number };
/** ruas do mapa e as travessas que faltavam para a cidade ter quarteirão */
export const RUAS: Rua[] = [...Object.entries(E.ruas).map(([nome, r]) => ({ nome, a: r.p[0] as [number, number], b: r.p[1] as [number, number], w: r.w })),
  { nome: "t-oeste-1", a: [-176, -55], b: [-176, 92], w: 5 }, { nome: "t-oeste-2", a: [-232, 62], b: [-94, 62], w: 5 }, { nome: "t-oeste-3", a: [-118, 16], b: [-118, 16.1], w: 5 }, { nome: "t-centro", a: [-118, -92], b: [-41, -92], w: 5 }, { nome: "t-centro-2", a: [-88, -90], b: [-88, -8], w: 4.6 }, { nome: "t-centro-3", a: [-118, -57.6], b: [-41, -57.6], w: 4.6 },
  { nome: "t-leste-1", a: [43, -60], b: [122, -60], w: 5 }, { nome: "t-leste-2", a: [116, -92], b: [116, 74], w: 5 }, { nome: "t-leste-3", a: [43, 74], b: [232, 74], w: 5 }, { nome: "t-leste-4", a: [198, -92], b: [198, 120], w: 5 }, { nome: "t-leste-5", a: [80, -58], b: [80, -8], w: 4.6 }, { nome: "t-sul", a: [-232, 92], b: [-41, 92], w: 5 }];
export const RAMPAS = [{ x0: -91, x1: -31 }, { x0: 91, x1: 31 }];
/** altura do piso da avenida em x */
export const pisoAv = (x: number) => { const a = Math.abs(x); return a >= 91 ? 0 : a <= 31 ? PISTA : PISTA * (1 - ((a - 31) / 60)) ; };
/** reserva que nasceu depois do sorteio dos lotes tem nome «depois: …»: tira quem está em cima sem mudar o resto da cidade */
export const DEPOIS = () => RESERVA.filter((q) => q.nome.startsWith("depois"));
type Ret = [number, number, number, number];
const giraRet = (l: Lugar, f = 0): Ret => { const q = Math.abs(Math.sin(l.ry)) > 0.7, w = q ? l.d : l.w, d = q ? l.w : l.d; return [l.x - w / 2 - f, l.z - d / 2 - f, l.x + w / 2 + f, l.z + d / 2 + f]; };
/** chão que ninguém constrói por cima: endereços (com folga), ruas, rampas, água, trilho e as quatro vistas */
export const RESERVA: { r: Ret; nome: string }[] = [
  ...Object.entries(LUG).map(([k, l]) => ({ nome: k, r: giraRet(l, k === "campo" || k === "patio" ? 3 : 2) })), ...RUAS.map((s) => ({ nome: s.nome, r: [Math.min(s.a[0], s.b[0]) - (s.a[0] === s.b[0] ? s.w / 2 + 2.2 : 0), Math.min(s.a[1], s.b[1]) - (s.a[1] === s.b[1] ? s.w / 2 + 2.2 : 0), Math.max(s.a[0], s.b[0]) + (s.a[0] === s.b[0] ? s.w / 2 + 2.2 : 0), Math.max(s.a[1], s.b[1]) + (s.a[1] === s.b[1] ? s.w / 2 + 2.2 : 0)] as Ret })),
  { nome: "rampa-o", r: [-93, -9.6, -31, 4] }, { nome: "rampa-l", r: [31, -9.6, 93, 4] }, { nome: "rio", r: [-34, -900, 34, 900] }, { nome: "lago", r: [-214, -198, -116, -132] }, { nome: "canal", r: [-122, -173, -31, -154] }, { nome: "trilho", r: [-79, -300, -65, -120] },
  { nome: "vista teatro", r: [34, -8, 51, 60] }, { nome: "vista roda", r: [34, 62, 66, 130] }, { nome: "quintal da casa", r: [-186, -100, -132, -74] }, { nome: "largo da escola", r: [128, -34, 172, -8] }, { nome: "depois: a pegada e o passeio do lago", r: [-204, -134, -152, -99] }, { nome: "depois: largo da estação", r: [-90, -109, -54, -95.6] }, { nome: "largo do teatro", r: [64, 2, 104, 26] }, { nome: "frente de casa", r: [-186, -66, -132, -50] }];
export const livre = (r: Ret, menos: string[] = []) => !RESERVA.some((q) => !menos.includes(q.nome) && r[0] < q.r[2] && r[2] > q.r[0] && r[1] < q.r[3] && r[3] > q.r[1]);
