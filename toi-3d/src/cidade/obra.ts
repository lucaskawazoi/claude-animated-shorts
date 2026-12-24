// A cidade parada é uma malha só por quadra: tudo o que é caixa, telhado, tronco ou pedra entra aqui uma vez, com cor, matéria e contorno, e o quadro só decide o que está
// perto o bastante para aparecer. Nada disto toca no DOM: roda também no bun, para medir e conferir sem desenhar.
//   const o = new Obra("rua");  o.em([x, y, z], ry, () => { o.cx([0, 1, 0], [2, 2, 2], "#e8453b", { m: M.tijolo }); });   <Malha o={o} cam={cam} />
import * as THREE from "three";
import { V3 } from "../v4/num";

/** matérias (o desenho de cada uma mora em `materia.ts`) */
export const M = { liso: 0, reboco: 1, tijolo: 2, telha: 3, madeira: 4, asfalto: 5, calcada: 6, grama: 7, janela: 8, vidro: 9, luz: 10, rocha: 11, folha: 12, terra: 13, metal: 14, listra: 15, agua: 16, pedra: 17, neve: 18, mural: 19, /** arte 2 */ casca: 20, folhagem: 21, /** pintura de carro, com verniz */ verniz: 22, /** cromado, latão polido: reflete com a cor da peça */ cromo: 23, /** borracha, pneu, couro */ borracha: 24 } as const;
export type Op = { /** matéria */ m?: number; /** giro do objeto */ r?: V3; /** cor e matéria só do topo */ topo?: [string, number?]; /** espessura do contorno em m (0 = sem) */ ol?: number; /** só aparece de perto (até ≈ 90 m) */ perto?: boolean; semente?: number; /** parâmetros livres da matéria (a, b) */ k?: [number, number]; /** m por unidade de uv */ uv?: number; semBase?: boolean };
type Pilha = { P: number[]; N: number[]; C: number[]; U: number[]; K: number[]; I: number[]; tP: number[]; tN: number[]; tW: number[]; tI: number[] };
const nova = (): Pilha => ({ P: [], N: [], C: [], U: [], K: [], I: [], tP: [], tN: [], tW: [], tI: [] });
const cc = new Map<string, [number, number, number]>(), CO = new THREE.Color();
export const cor3 = (c: string) => { let v = cc.get(c); if (!v) { CO.set(c); v = [CO.r, CO.g, CO.b]; cc.set(c, v); } return v; };
export const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
/** mistura de duas cores em hexadecimal */
export const mescla = (a: string, b: string, k: number) => { const A = new THREE.Color(a).lerp(new THREE.Color(b), k); return `#${A.getHexString()}`; };
const q0 = new THREE.Quaternion(), e0 = new THREE.Euler(), v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), UM = new THREE.Vector3(1, 1, 1);
const suave = new WeakMap<THREE.BufferGeometry, { p: number[]; n: number[]; i: number[] }>();
/** vértices fundidos por posição, normal média: a casca do contorno não abre nos cantos */
const casca = (g: THREE.BufferGeometry) => { let s = suave.get(g); if (s) return s; const P = g.attributes.position, N = g.attributes.normal, I = g.index, mapa = new Map<string, number>(), p: number[] = [], n: number[] = [], de: number[] = [];
  for (let i = 0; i < P.count; i++) { const k = `${P.getX(i).toFixed(4)},${P.getY(i).toFixed(4)},${P.getZ(i).toFixed(4)}`; let j = mapa.get(k); if (j === undefined) { j = p.length / 3; mapa.set(k, j); p.push(P.getX(i), P.getY(i), P.getZ(i)); n.push(0, 0, 0); } n[j * 3] += N.getX(i); n[j * 3 + 1] += N.getY(i); n[j * 3 + 2] += N.getZ(i); de.push(j); }
  for (let j = 0; j < n.length; j += 3) { const l = Math.hypot(n[j], n[j + 1], n[j + 2]) || 1; n[j] /= l; n[j + 1] /= l; n[j + 2] /= l; }
  const i: number[] = []; const t = I ? I.count : P.count; for (let k = 0; k < t; k += 3) { const [a, b, c] = [0, 1, 2].map((d) => de[I ? I.getX(k + d) : k + d]); if (a !== b && b !== c && a !== c) i.push(a, b, c); }
  s = { p, n, i }; suave.set(g, s); return s; };
/** uma parede de janelas, para saber de onde sai a luz (e o fio) de cada morador */
export type Parede = { o: V3; du: V3; nu: number; nv: number; n: V3; semente: number; passo: [number, number] };
/** caixa que a câmera não pode atravessar */
export type Caixa = { p: V3; s: V3; ry: number; nome: string };

export class Obra {
  cel = new Map<string, { b: Pilha; d: Pilha }>(); paredes: Parede[] = []; caixas: Caixa[] = []; mt = new THREE.Matrix4(); private pilhaM: THREE.Matrix4[] = []; private ry = 0; private n = 0;
  constructor(public nome: string, public lado = 72, /** arte 2: quina com chanfro, folha de verdade, sem contorno */ public v2 = false) {}
  /** desenha em coordenadas de um lugar: origem, giro em y */
  em(p: V3, ry: number, f: () => void) { this.pilhaM.push(this.mt.clone()); const r = this.ry; this.mt.multiply(new THREE.Matrix4().compose(v0.set(...p), q0.setFromEuler(e0.set(0, ry, 0)), UM)); this.ry += ry; f(); this.mt = this.pilhaM.pop()!; this.ry = r; return this; }
  /** ponto do lugar → mundo */
  mundo(p: V3): V3 { v1.set(...p).applyMatrix4(this.mt); return [v1.x, v1.y, v1.z]; }
  private pilha(w: V3, perto?: boolean) { const k = `${Math.floor(w[0] / this.lado)},${Math.floor(w[2] / this.lado)}`; let c = this.cel.get(k); if (!c) { c = { b: nova(), d: nova() }; this.cel.set(k, c); } return perto ? c.d : c.b; }
  solido(p: V3, s: V3, nome = this.nome) { this.caixas.push({ p: this.mundo(p), s, ry: this.ry, nome }); return this; }
  /** quatro cantos no sentido anti-horário visto de fora; uv em metros (ou em janelas) */
  quad(a: V3, b: V3, c: V3, d: V3, cor: string, o: Op = {}, uv: [number, number, number, number] = [0, 0, 1, 1]) {
    const A = this.mundo(a), B = this.mundo(b), C = this.mundo(c), D = this.mundo(d), q = this.pilha([(A[0] + C[0]) / 2, 0, (A[2] + C[2]) / 2], o.perto), i = q.P.length / 3, ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], wx = D[0] - A[0], wy = D[1] - A[1], wz = D[2] - A[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const k = cor3(cor), s = o.semente ?? rnd(++this.n), K = o.k ?? [0, 0];
    q.P.push(...A, ...B, ...C, ...D); for (let j = 0; j < 4; j++) { q.N.push(nx, ny, nz); q.C.push(...k); q.K.push(o.m ?? 0, s, K[0], K[1]); } q.U.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]); q.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /** um quadrado do terreno com normal lisa; a cor e a matéria saem do meio dele */
  terra(P: V3[], N: V3[], cor: (x: number, z: number, h: number, ny: number) => [string, number, number]) { const m = [0, 1, 2].map((k) => (P[0][k] + P[1][k] + P[2][k] + P[3][k]) / 4), q = this.pilha([m[0], 0, m[2]]), i = q.P.length / 3, [c, id, b] = cor(m[0], m[2], m[1], (N[0][1] + N[2][1]) / 2), k = cor3(c); for (let j = 0; j < 4; j++) { q.P.push(...P[j]); q.N.push(...N[j]); q.C.push(...k); q.U.push(P[j][0], P[j][2]); q.K.push(id, 0.5, 0, b); } q.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /** caixa: p = centro, s = tamanho */
  cx(p: V3, s: V3, cor: string, o: Op = {}) { if (this.v2) { if (o.m === M.folha && Math.min(...s) > 0.24 && !o.r) return this.cercaViva(p, s, cor, o); const a = Math.min(...s), b = Math.max(...s); return this.geo(chanfro(s, a > 0.02 && b < 16 ? Math.min(0.03, a * 0.14) : 0, o.m === M.madeira), p, 1, cor, o); } return this.geo(CUBO, p, s, cor, o, s); }
  /** arte 2: caixa de folha vira cerca viva aparada: miolo escuro e folha em todas as faces */
  private cercaViva(p: V3, s: V3, cor: string, o: Op) { const h = s[0] > s[2] ? 0 : 2, k = Math.max(1, Math.ceil(s[h] / (1.3 * Math.max(0.5, Math.min(s[1], s[2 - h]))))); this.geo(chanfro([s[0] * 0.86, s[1] * 0.9, s[2] * 0.86], 0.02, false), p, 1, mescla(cor, "#0c1a10", 0.7), o); for (let i = 0; i < k; i++) { const q: V3 = [...p], z: V3 = [...s]; z[h] = s[h] / k; q[h] += (i + 0.5) * z[h] - s[h] / 2; this.folhagem(q, z, cor, { ...o, m: M.folhagem, miolo: false, caixa: true }); } return this; }
  /** arte 2: moita de folhas. Cartões com folha desenhada em volta de um miolo escuro; `c` = tamanho do cartão */
  folhagem(p: V3, s: V3, cor: string, o: Op & { c?: number; n?: number; miolo?: boolean; caixa?: boolean } = {}) { const c = o.c ?? Math.min(0.44, Math.max(0.17, 0.52 * Math.max(...s))), R = (s[0] + s[1] + s[2]) / 6, n = o.n ?? Math.round(Math.min(46, Math.max(9, (2.6 * 4 * Math.PI * R * R * 0.5) / (c * c)))), sem = o.semente ?? rnd(++this.n), k = cor3(cor), w = this.mundo(p), q = this.pilha([w[0], 0, w[2]], o.perto), G = new THREE.Matrix3().setFromMatrix4(this.mt), m = (v: THREE.Vector3) => v.applyMatrix3(G);
    if (o.miolo !== false) this.geo(ICO1, p, [s[0] * 0.74, s[1] * 0.74, s[2] * 0.74], mescla(cor, "#0c1a10", 0.72), { ...o, m: M.folha, r: undefined });
    for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + sem * 6.28, d = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), h = rnd(sem * 91 + i * 1.7), h2 = rnd(sem * 57 + i * 2.3), f = o.caixa ? (0.42 + 0.08 * h) / Math.max(Math.abs(d.x), Math.abs(d.y), Math.abs(d.z)) : 0.36 + 0.14 * h, C = m(new THREE.Vector3(d.x * s[0] * f, d.y * s[1] * f, d.z * s[2] * f)).add(v0.set(...w)); const nn = m(d.clone()).normalize(), e = nn.clone().add(new THREE.Vector3(h - 0.5, 0.35 * (h2 - 0.3), h2 - 0.5).multiplyScalar(1.3)).normalize(), T = new THREE.Vector3(h2 - 0.5, 0.3 * (h - 0.5), h - 0.5).cross(e).normalize(), Bt = new THREE.Vector3().crossVectors(e, T), l = c * (0.8 + 0.5 * h2) * 0.5, b = q.P.length / 3, ao = Math.min(1, Math.max(0.25, 0.62 + 0.38 * d.y + 0.25 * (h - 0.5))); nn.y += 0.35; nn.normalize();
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { q.P.push(C.x + (T.x * x + Bt.x * z) * l, C.y + (T.y * x + Bt.y * z) * l, C.z + (T.z * x + Bt.z * z) * l); q.N.push(nn.x, nn.y, nn.z); q.C.push(...k); q.U.push((x + 1) / 2, (z + 1) / 2); q.K.push(M.folhagem, rnd(sem * 13 + i), ao, 0); } q.I.push(b, b + 1, b + 2, b, b + 2, b + 3, b, b + 2, b + 1, b, b + 3, b + 2); }
    return this; }
  /** qualquer geometria (indexada, com normal e uv) */
  geo(g: THREE.BufferGeometry, p: V3, s: V3 | number, cor: string, o: Op = {}, metros?: V3) {
    const S = typeof s === "number" ? [s, s, s] : s, L = new THREE.Matrix4().compose(v0.set(...p), q0.setFromEuler(e0.set(...(o.r ?? [0, 0, 0]))), v1.set(S[0], S[1], S[2])), W = this.mt.clone().multiply(L), NM = new THREE.Matrix3().getNormalMatrix(W), q = this.pilha([W.elements[12], 0, W.elements[14]], o.perto);
    const P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv, I = g.index, b = q.P.length / 3, k = cor3(cor), kt = o.topo ? cor3(o.topo[0]) : k, sem = o.semente ?? rnd(++this.n), K = o.k ?? [0, 0], f = o.uv ?? 1;
    for (let i = 0; i < P.count; i++) { v0.fromBufferAttribute(P, i).applyMatrix4(W); q.P.push(v0.x, v0.y, v0.z); const nx0 = N.getX(i), ny0 = N.getY(i); v0.fromBufferAttribute(N, i).applyMatrix3(NM).normalize(); q.N.push(v0.x, v0.y, v0.z); const topo = o.topo && ny0 > 0.7; q.C.push(...(topo ? kt : k)); q.K.push(topo ? o.topo![1] ?? o.m ?? 0 : o.m ?? 0, sem, K[0], K[1]);
      const u = UV ? UV.getX(i) : 0, w = UV ? UV.getY(i) : 0; if (metros) q.U.push(u * (Math.abs(nx0) > 0.7 ? metros[2] : metros[0]) * f, w * (Math.abs(ny0) > 0.7 ? metros[2] : metros[1]) * f); else q.U.push(u * f, w * f); if (this.v2 && metros && g !== CUBO && o.m === M.madeira && metros[1] > metros[0]) { const i2 = q.U.length - 2, a = q.U[i2]; q.U[i2] = q.U[i2 + 1]; q.U[i2 + 1] = a; } }
    if (I) for (let i = 0; i < I.count; i++) q.I.push(b + I.getX(i)); else for (let i = 0; i < P.count; i++) q.I.push(b + i);
    const ol = this.v2 ? 0 : o.ol ?? 0.03; if (ol > 0) { const c = casca(g), t = q.tP.length / 3; for (let i = 0; i < c.p.length; i += 3) { v0.set(c.p[i], c.p[i + 1], c.p[i + 2]).applyMatrix4(W); q.tP.push(v0.x, v0.y, v0.z); v0.set(c.n[i], c.n[i + 1], c.n[i + 2]).applyMatrix3(NM).normalize(); q.tN.push(v0.x, v0.y, v0.z); q.tW.push(ol); } for (const i of c.i) q.tI.push(t + i); }
    return this; }
  /** cilindro ou cone em pé, base em p */
  cil(p: V3, r0: number, r1: number, h: number, cor: string, o: Op = {}, lados = 12) { return this.geo(cilG(r1 / Math.max(r0, 1e-4), lados), [p[0], p[1] + h / 2, p[2]], [r0 * 2, h, r0 * 2], cor, o, [r0 * 6.28, h, r0 * 6.28]); }
  /** barra de a até b */
  barra(a: V3, b: V3, r: number, cor: string, o: Op = {}, lados = 8) { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length() || 1e-4, e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize())), m = A.addScaledVector(D, 0.5); return this.geo(cilG(1, lados), [m.x, m.y, m.z], [r * 2, L, r * 2], cor, { ...o, r: [e.x, e.y, e.z] }, [r * 6.28, L, r * 6.28]); }
  esf(p: V3, s: V3 | number, cor: string, o: Op = {}, fina = false) { if (this.v2 && o.m === M.folha) return this.folhagem(p, typeof s === "number" ? [s, s, s] : s, cor, o); return this.geo(fina ? ESF2 : ESF, p, s, cor, o); }
  /** parede com janelas: canto de baixo à esquerda visto de fora, largura, altura; nu × nv janelas */
  janelas(a: V3, b: V3, h: number, nu: number, nv: number, cor: string, estilo = 0, moldura = 0.9, semente?: number) { const s = semente ?? rnd(++this.n); this.quad(a, b, [b[0], b[1] + h, b[2]], [a[0], a[1] + h, a[2]], cor, { m: M.janela, semente: s, k: [estilo, Math.floor((Math.hypot(b[0] - a[0], b[2] - a[2]) / nu) * 64) + Math.min(7.9, h / nv) / 8] }, [0, 0, nu, nv]); void moldura; /* k[1] = largura e altura de cada vão, para a arte 2 pensar em metros */
    const A = this.mundo(a), B = this.mundo(b), du: V3 = [(B[0] - A[0]) / nu, 0, (B[2] - A[2]) / nu], l = Math.hypot(du[0], du[2]) || 1; this.paredes.push({ o: A, du, nu, nv, n: [-du[2] / l, 0, du[0] / l].map((x) => x || 0) as V3, semente: s, passo: [l, h / nv] }); return this; }
  /** telhado de duas águas, cumeeira em x; `beira` passa da parede */
  aguas(p: V3, w: number, d: number, h: number, cor: string, o: Op = {}, beira = 0.45, emp = "#f6e3c4") { const W = w / 2 + beira, D = d / 2 + beira, L = Math.hypot(D, h * (D / (d / 2))), y = p[1] - h * (beira / (d / 2)), t = p[1] + h, [x, , z] = p, k = { m: M.telha, ...o };
    this.quad([x - W, y, z + D], [x + W, y, z + D], [x + W, t, z], [x - W, t, z], cor, k, [0, 0, 2 * W, L]); this.quad([x + W, y, z - D], [x - W, y, z - D], [x - W, t, z], [x + W, t, z], cor, k, [0, 0, 2 * W, L]);
    for (const s of [-1, 1]) { const a: V3 = [x + (s * w) / 2, p[1], z + (s * d) / 2], b: V3 = [x + (s * w) / 2, p[1], z - (s * d) / 2], c: V3 = [x + (s * w) / 2, t - 0.05, z]; this.quad(a, b, c, c, emp, { m: M.reboco }, [0, 0, d, h]); }
    this.geo(PRISMA, [x, (y + t) / 2 - 0.09, z], [2 * W, t - y, 2 * D], mescla(cor, "#3a1830", 0.25), { ...o, m: M.liso, ol: o.ol ?? 0.035 }); return this; }
  tri() { let n = 0, t = 0; for (const c of this.cel.values()) for (const p of [c.b, c.d]) { n += p.I.length / 3; t += p.tI.length / 3; } return { malha: n, traco: t, quadras: this.cel.size }; }
}
const CUBO = new THREE.BoxGeometry(1, 1, 1), ICO1 = new THREE.IcosahedronGeometry(0.5, 1), ESF = new THREE.IcosahedronGeometry(0.5, 2), ESF2 = new THREE.SphereGeometry(0.5, 28, 18);
{ /* icosaedro sem índice: normal lisa */ const p = ESF.attributes.position, n = ESF.attributes.normal; for (let i = 0; i < p.count; i++) { v0.fromBufferAttribute(p, i).normalize(); n.setXYZ(i, v0.x, v0.y, v0.z); } }
/** caixa em metros com quina chanfrada (`ch`): cada face tem a sua normal e a quina passa de uma à outra, por isso pega luz. `fio`: a madeira corre pelo lado mais comprido de cada face */
const CH = new Map<string, THREE.BufferGeometry>();
const chanfro = (s: V3, ch: number, fio: boolean) => { const key = `${s.map((x) => x.toFixed(3))}|${ch.toFixed(3)}|${fio ? 1 : 0}`; let g = CH.get(key); if (g) return g; const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [], id = new Map<string, number>();
  const F: [number, number, number, number, number][] = [[0, 1, 2, -1, 1], [0, -1, 2, 1, 1], [1, 1, 0, 1, 2], [1, -1, 0, 1, 2], [2, 1, 0, 1, 1], [2, -1, 0, -1, 1]]; // eixo, lado, eixo de u, sentido de u, eixo de v
  F.forEach(([a, sg, ua, us, va], f) => { const L = s[ua], A = s[va], gira = fio && A > L, vs = a === 1 ? -sg : 1; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p: V3 = [0, 0, 0], n: V3 = [0, 0, 0]; p[a] = (sg * s[a]) / 2; p[ua] = x * us * (L / 2 - ch); p[va] = y * vs * (A / 2 - ch); n[a] = sg; id.set(`${f}|${Math.sign(p[0] || 0)}|${Math.sign(p[1] || 0)}|${Math.sign(p[2] || 0)}`, P.length / 3); P.push(...p); N.push(...n); const u = (x + 1) * 0.5 * L, v = (y + 1) * 0.5 * A; U.push(gira ? v : u, gira ? u : v); } const b = f * 4; I.push(b, b + 1, b + 2, b, b + 2, b + 3); });
  if (ch > 0) { const fa = (a: number, sg: number) => F.findIndex((q) => q[0] === a && q[1] === sg), v = (f: number, c: V3) => id.get(`${f}|${c[0]}|${c[1]}|${c[2]}`)!, tri = (a: number, b: number, c: number) => { const q = (i: number) => new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), A = q(a), n = q(b).sub(A).cross(q(c).sub(A)), m = q(a).add(q(b)).add(q(c)); I.push(a, ...(n.dot(m) >= 0 ? [b, c] : [c, b])); };
    for (const [a, b, c] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const x of [-1, 1]) for (const y of [-1, 1]) { const fA = fa(a, x), fB = fa(b, y), k = (z: number) => { const q: V3 = [0, 0, 0]; q[a] = x; q[b] = y; q[c] = z; return q; }, i = v(fA, k(-1)), j = v(fA, k(1)), m = v(fB, k(-1)), n = v(fB, k(1)); tri(i, j, m); tri(j, n, m); }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(v(fa(0, x), [x, y, z]), v(fa(1, y), [x, y, z]), v(fa(2, z), [x, y, z])); }
  g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); CH.set(key, g); return g; };
/** prisma de telhado 1×1×1, só para o contorno e a beirada de baixo */
const PRISMA = (() => { const g = new THREE.BufferGeometry(), a = [-0.5, -0.5, 0.5], b = [0.5, -0.5, 0.5], c = [0.5, 0.5, 0], d = [-0.5, 0.5, 0], e = [-0.5, -0.5, -0.5], f = [0.5, -0.5, -0.5], P: number[] = [], q = (...v: number[][]) => { for (const i of v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) P.push(...v[i]); }; q(a, b, c, d); q(f, e, d, c); q(e, a, d); q(b, f, c); q(e, f, b, a); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((P.length / 3) * 2).fill(0), 2)); g.computeVertexNormals(); return g; })();
const cg = new Map<string, THREE.BufferGeometry>();
export const cilG = (k: number, lados = 12) => { const c = `${k.toFixed(2)}|${lados}`; let g = cg.get(c); if (!g) { g = new THREE.CylinderGeometry(0.5 * k, 0.5, 1, lados, 1); cg.set(c, g); } return g; };
/** junta de geometrias prontas para `geo` (evita refazer a cada chamada) */
export const guarda = (k: string, f: () => THREE.BufferGeometry) => { let g = cg.get(k); if (!g) { g = f(); if (!g.attributes.normal) g.computeVertexNormals(); cg.set(k, g); } return g; };

/** a peça inteira numa geometria só, para repetir por instância (carro, pombo, cadeira) */
export const umaSo = (o: Obra) => { const c = [...o.cel.values()].flatMap((q) => [q.b, q.d]), j = nova(); for (const p of c) { const b = j.P.length / 3, t = j.tP.length / 3; for (const k of ["P", "N", "C", "U", "K", "tP", "tN", "tW"] as const) for (const v of p[k]) j[k].push(v); for (const i of p.I) j.I.push(i + b); for (const i of p.tI) j.tI.push(i + t); } return { g: geoDe(j)!, tr: tracoDe(j) }; };
const geoDe = (p: Pilha) => { if (!p.I.length) return null; for (let i = 0; i < p.N.length; i += 3) if (!(Math.hypot(p.N[i], p.N[i + 1], p.N[i + 2]) > 0.5)) { p.N[i] = p.N[i + 2] = 0; p.N[i + 1] = 1; } /* triângulo sem área: normal zero vira NaN na luz e o brilho espalha um bloco preto (visto pelo TP3 no lago) */ const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p.P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(p.N, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(p.C, 3)); g.setAttribute("aU", new THREE.Float32BufferAttribute(p.U, 2)); g.setAttribute("aK", new THREE.Float32BufferAttribute(p.K, 4)); g.setIndex(p.I); g.computeBoundingSphere(); return g; };
const tracoDe = (p: Pilha) => { if (!p.tI.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p.tP, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(p.tN, 3)); g.setAttribute("aW", new THREE.Float32BufferAttribute(p.tW, 1)); g.setIndex(p.tI); g.computeBoundingSphere(); return g; };
/** fecha a obra: um grupo do three com uma malha por quadra (longe e perto) e a casca do contorno. `ve(cam)` liga só o que se vê */
export const fecha = (o: Obra, mat: THREE.Material, traco: THREE.Material, LP = 95, LT = 130, som?: THREE.Material) => {
  const G = new THREE.Group(), L: { m: THREE.Mesh; r: number }[] = []; G.name = o.nome;
  for (const c of o.cel.values()) for (const [p, perto] of [[c.b, false], [c.d, true]] as [Pilha, boolean][]) { const a = geoDe(p), t = tracoDe(p); if (a) { const m = new THREE.Mesh(a, mat); m.castShadow = m.receiveShadow = true; if (som) m.customDepthMaterial = som; G.add(m); L.push({ m, r: perto ? LP : 1e9 }); } if (t) { const m = new THREE.Mesh(t, traco); m.renderOrder = -1; G.add(m); L.push({ m, r: perto ? LP * 0.8 : LT }); } }
  const ve = (c: V3) => { for (const { m, r } of L) { const s = m.geometry.boundingSphere!; m.visible = Math.hypot(s.center.x - c[0], s.center.y - c[1], s.center.z - c[2]) - s.radius < r; } };
  o.cel.clear(); return { G, ve, paredes: o.paredes, caixas: o.caixas }; };
