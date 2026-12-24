// FERRAMENTAS CURTAS das miudezas da cidade: bola amassada, poça, face com pontos para receber sujeira, traço de giz, prego e volta de corda. Tudo em metros, sem contorno.
import { M, Obra, Op, rnd } from "../../cidade/obra";
import { V3, mix } from "../../v4/num";
import { fita, grade, poe, torno } from "./veiculo";

export const PI = Math.PI, TAU = PI * 2, X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1];
export const LIS: Op = { m: M.liso }, PANO: Op = { m: M.liso, k: [2, 0] }, MAD: Op = { m: M.madeira }, MET: Op = { m: M.metal }, CR: Op = { m: M.cromo }, VZ: Op = { m: M.verniz }, BOR: Op = { m: M.borracha }, TER: Op = { m: M.terra };
export const P = (a: Op): Op => ({ ...a, perto: true });
export const serie = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
/** bola amassada: elipsoide de tamanho `s`; `f(x, y, z)` (na bola de raio 1) estica ou afunda o raio ali */
export const bolha = (o: Obra, c: V3, s: V3, cor: string, op: Op = LIS, f: (x: number, y: number, z: number) => number = () => 1, n = 16, m = 10) => poe(o, grade(serie(m + 1, (i): V3[] => { const b = -PI / 2 + (PI * i) / m, q = Math.max(0.03, Math.cos(b)); return serie(n, (j): V3 => { const a = (j / n) * TAU, x = q * Math.cos(a), y = Math.sin(b), z = q * Math.sin(a), k = f(x, y, z); return [c[0] + (s[0] / 2) * x * k, c[1] + (s[1] / 2) * y * k, c[2] + (s[2] / 2) * z * k]; }); }), { anel: true, tampa: true, c }), cor, op);
/** poça ou monte baixo de borda torta, deitado em y */
export const poca = (o: Obra, [x, y, z]: V3, rx: number, rz: number, h: number, cor: string, s: number, op: Op = LIS, torto = 0.14, n = 22) => { const f = (a: number) => 1 - torto + torto * Math.sin(a * 2 + s * 5) + torto * 0.8 * Math.sin(a * 3 + s * 11) + torto * 0.4 * Math.sin(a * 7 + s * 3); return poe(o, grade([[1, 0], [0.96, 0.55], [0.86, 0.95], [0.5, 1], [0.04, 0.92]].map(([r, t]) => serie(n, (j): V3 => { const a = (j / n) * TAU, q = r * f(a); return [x + rx * q * Math.cos(a), y + h * t, z + rz * q * Math.sin(a)]; })), { anel: true, tampa: true, c: [x, y - 9, z] }), cor, op); };
/** face lisa virada para +z, com pontos bastantes para a `pinta` manchar */
export const face = (o: Obra, x0: number, x1: number, y0: number, y1: number, z: number, nx: number, ny: number, cor: string, op: Op = LIS, dz: (u: number, v: number) => number = () => 0) => poe(o, grade(serie(ny + 1, (j): V3[] => serie(nx + 1, (i): V3 => [mix(x0, x1, i / nx), mix(y0, y1, j / ny), z + dz(i / nx, j / ny)])), { c: [(x0 + x1) / 2, (y0 + y1) / 2, z - 9] }), cor, op);
/** traço de giz ou caneta numa face virada para +z: mão que treme um pouco */
export const traco = (o: Obra, L: [number, number][], z: number, w: number, cor: string, s = 1, op: Op = PANO, treme = 0.12) => { const Q: V3[] = []; for (let i = 0; i < L.length; i++) { const [a, b] = [L[i], L[Math.min(L.length - 1, i + 1)]], n = i < L.length - 1 ? Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (w * 3))) : 1; for (let k = 0; k < n; k++) Q.push([mix(a[0], b[0], k / n) + w * treme * (rnd(s + i * 7 + k) - 0.5) * 2, mix(a[1], b[1], k / n) + w * treme * (rnd(s * 3 + i * 5 + k) - 0.5) * 2, z]); } if (Q.length > 1) fita(o, Q, Z, w, cor, op); };
/** cabeça de prego (ou rebite, ou botão) olhando para `e` */
export const prego = (o: Obra, p: V3, e: V3 = Z, r = 0.012, cor = "#b9b4c8", op: Op = MET, n = 8) => torno(o, p, e, [[r, 0], [r, r * 0.3], [r * 0.6, r * 0.6], [0.0005, r * 0.66]], n, cor, P(op));
/** volta fechada de pontos: `f(a)` com a de 0 a 2π */
export const volta = (n: number, f: (a: number) => V3): V3[] => serie(n, (i) => f((i / n) * TAU));
export const curva = (n: number, f: (u: number) => V3): V3[] => serie(n, (i) => f(i / (n - 1)));
/** aro no plano xy (cabo de tesoura, alça, argola): raios `Rx`, `Ry`; a barra tem `rr` para fora e `rz` de lado. O `tubo` torce o miolo achatado quando a volta passa pela vertical; este não */
export const aro = (o: Obra, [cx, cy, cz]: V3, Rx: number, Ry: number, rr: number, rz: number, cor: string, op: Op = LIS, n = 26, m = 10, f: (a: number) => number = () => 1) => poe(o, grade(serie(n + 1, (i): V3[] => { const a = (i / n) * TAU, C = Math.cos(a), S = Math.sin(a), k = f(a); return serie(m, (j): V3 => { const b = (j / m) * TAU, e = rr * Math.cos(b); return [cx + (Rx * k + e) * C, cy + (Ry * k + e) * S, cz + rz * Math.sin(b)]; }); }), { anel: true, c: (i) => { const a = (i / n) * TAU; return [cx + Rx * f(a) * Math.cos(a), cy + Ry * f(a) * Math.sin(a), cz]; } }), cor, op);
