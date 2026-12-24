// A LANTERNA DE MÃO da gaveta da cozinha: lata vermelha estampada com sulcos, colar amarelo de gomos, aro que prende o vidro, refletor de facetas, lampadinha de rosca, chapinha com o botão de correr.
// De quem é: da casa. A Lia segurou com o elástico azul dela (o par do que ela usa) a tampa do fundo, que espanou, e colou por dentro do vidro uma estrela de papel, para fazer estrela no teto.
// O polegar comeu a tinta atrás do botão; a boca tem o amassado de uma queda, e dele sai uma trinca no vidro.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { GEO, inkM } from "../../v4/malha";
import { Gente } from "../arte";
import { Caixa, Cano, Chapa, P, Torno, geo, macio, superficie } from "../formas";
import { mat } from "../materia";

const VERM = "#e8453b", AMAR = "#ffc42e", LATA = "#cfd5de", LIA = "#4fd0ff", R = 0.0336, TAU = PI * 2;
const gau = (x: number, s: number) => Math.exp(-((x / s) ** 2)), volta = (a: number) => a - TAU * Math.round(a / TAU);
/** ponto no eixo da lanterna: `a` = giro (0 = em cima, onde fica o botão; + = lado direito de quem segura), `y` = para a frente */
const no = (r: number, a: number, y: number): V3 => [r * Math.sin(a), y, r * Math.cos(a)];
/** casca de revolução que pode fugir do redondo: `f(giro, 0..1)` → [raio, y]. A emenda (embaixo) fica lisa */
const casca = (k: string, f: (a: number, v: number) => [number, number], nu: number, nv: number) => geo(`lt-${k}`, () => { const g = superficie(`lt-${k}`, (u, v) => { const a = PI + u * TAU, [r, y] = f(a, v); return no(r, a, y); }, nu, nv).clone(), n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const i = j * (nu + 1), q = i + nu, v = new THREE.Vector3(n.getX(i) + n.getX(q), n.getY(i) + n.getY(q), n.getZ(i) + n.getZ(q)).normalize(); n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(q, v.x, v.y, v.z); } return g; });
/** perfil [raio, y][] por comprimento: v 0..1 anda igual por ele inteiro */
const perfil = (pts: [number, number][], rd: number) => { const q = macio(pts, rd, 6), L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); return (v: number): [number, number] => { const s = v * L[L.length - 1]; let i = 1; while (i < q.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [mix(q[i - 1][0], q[i][0], u), mix(q[i - 1][1], q[i][1], u)]; }; };

// ---------------- o contorno na mão ----------------
/** na mão, o contorno sai de um casco liso por baixo da lata (o traço das peças com sulco entraria nos sulcos) */
const casco = () => geo("lt-casco", () => new THREE.LatheGeometry(([[0, -0.1125], [0.0325, -0.1125], [0.0325, -0.0965], [0.031, -0.084], [0.0318, -0.08], [0.0318, 0.066], [0.036, 0.077], [0.053, 0.106], [0.0592, 0.111], [0.0592, 0.138], [0, 0.138]] as [number, number][]).map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-5), y)), 64));
const Risco: React.FC<{ geo: THREE.BufferGeometry; w: number; p?: V3 }> = ({ geo: g, w, p }) => (React.useContext(Gente) ? <mesh geometry={g} material={inkM(w)} position={p} /> : null);

// ---------------- o corpo: lata estampada ----------------
/** onde fica a chapa do botão (a lata sobe e fica plana ali) */
const PL = R + 0.0014, CH: [number, number] = [0.0125, 0.0605];
const SULCOS = Array.from({ length: 16 }, (_, i) => ((i + 0.5) / 16) * TAU).map(volta).filter((a) => Math.abs(a) > 0.34);
const rCorpo = (a0: number, y: number) => { const a = volta(a0); let r = R - 0.0036 * (1 - sm(-0.0845, -0.0815, y)) + 0.0011 * gau(y + 0.0702, 0.0018) - 0.0009 * gau(y + 0.0662, 0.0016);
  for (const s of SULCOS) { const dx = Math.abs(volta(a - s)) * R; if (dx > 0.006) continue; const dy = Math.max(0, y - (Math.abs(s) < 0.7 ? 0.052 : 0.054), -0.0575 - y); r -= 0.0019 * (1 - sm(0.0013, 0.0033, Math.hypot(dx, dy))); }
  const x = Math.abs(r * Math.sin(a)); if (Math.abs(a) < 0.6) { const w = (1 - sm(0.0098, 0.0125, x)) * sm(CH[0] - 0.0055, CH[0] - 0.0015, y) * (1 - sm(CH[1] + 0.0012, CH[1] + 0.0042, y)); r = mix(r, Math.max(r, PL / Math.cos(a)), w); }
  return r - 0.0032 * gau(volta(a - 1.2), 0.3) * gau(y + 0.024, 0.011); };
const corpo = () => casca("corpo", (a, v) => { const y = mix(-0.0845, 0.0675, v); return [rCorpo(a, y), y]; }, 320, 120);

// ---------------- a cabeça: colar de gomos e boca canelada ----------------
/** a queda achatou um pedaço do redondo e deixou um vinco */
const AMASSO = 0.95, amasso = (a: number, y: number) => { const d = volta(a - AMASSO), c = 0.0615 * (1 - Math.cos(0.29) / Math.cos(cl(d, -1, 1))); return (Math.max(0, c) + 0.0007 * gau(d - 0.05, 0.07)) * sm(0.1, 0.118, y); };
const pCab = perfil([[0.0352, 0.0695], [0.0372, 0.0705], [0.0376, 0.0775], [0.0425, 0.086], [0.0535, 0.1035], [0.0572, 0.1085], [0.0614, 0.1105], [0.0618, 0.1125], [0.0618, 0.1265], [0.0598, 0.1285]], 0.004);
const rBoca = (a: number, y: number) => 0.0618 - 0.0021 * (0.5 - 0.5 * Math.cos(a * 44)) ** 1.6 * sm(0.1105, 0.1125, y) * (1 - sm(0.1258, 0.1275, y)) - amasso(a, y);
const cabeca = () => casca("cabeca", (a, v) => { const [r, y] = pCab(v), g = sm(0.0775, 0.086, y) * (1 - sm(0.1, 0.108, y)); return [r - 0.0024 * g * (0.5 - 0.5 * Math.cos(a * 22)) ** 2 - (y > 0.1095 ? 0.0618 - rBoca(a, y) : amasso(a, y)), y]; }, 352, 84);
const pAro = perfil([[0.0588, 0.127], [0.0606, 0.1275], [0.0606, 0.1302], [0.0594, 0.131], [0.0594, 0.1372], [0.057, 0.14], [0.0548, 0.1398], [0.0532, 0.1378], [0.0532, 0.1335]], 0.0012);
const aro = () => casca("aro", (a, v) => { const [r, y] = pAro(v); return [r - amasso(a, y) * (v < 0.6 ? 1 : 0.7), y]; }, 128, 48);
const pTampa = perfil([[0, -0.1128], [0.025, -0.1128], [0.0262, -0.1138], [0.0305, -0.1138], [0.0334, -0.111], [0.0342, -0.1075], [0.0342, -0.0985], [0.0326, -0.0965], [0.0296, -0.0965]], 0.0018);
const tampa = () => casca("tampa", (a, v) => { const [r, y] = pTampa(v); return [r - 0.0014 * (0.5 - 0.5 * Math.cos(a * 34)) ** 1.5 * sm(-0.1105, -0.108, y) * (1 - sm(-0.0992, -0.0975, y)), y]; }, 272, 60);

// ---------------- tinta que saiu: mancha torta que segue a lata ----------------
const falha = (k: string, rf: (a: number, y: number) => number, a0: number, y0: number, la: number, ly: number, s: number, sai: number) => geo(`lt-f${k}`, () => superficie(`lt-f${k}`, (u, v) => { const f = u * TAU, m = 1 + 0.2 * Math.sin(3 * f + s) + 0.14 * Math.sin(5 * f + 2.3 * s) + 0.07 * Math.sin(11 * f + 3.1 * s) + 0.045 * Math.sin(19 * f + s * 5), y = y0 + ly * v * m * Math.cos(f), r0 = rf(a0, y0), a = a0 + (la * v * m * Math.sin(f)) / r0; return no(rf(a, y) + sai, a, y); }, 72, 10));
/** [giro, y, meia largura, meio comprimento] no corpo: o caminho do polegar até o botão */
const DEDO: [number, number, number, number][] = [[0.02, 0.0005, 0.0072, 0.0085], [-0.2, 0.0085, 0.0022, 0.0042], [0.27, 0.0055, 0.0016, 0.0024], [-0.1, -0.0135, 0.0015, 0.0026], [0.13, -0.0125, 0.0009, 0.0012], [0.36, 0.03, 0.0012, 0.0055], [-0.35, 0.021, 0.0011, 0.0034], [1.02, -0.02, 0.0016, 0.0024], [1.33, -0.029, 0.001, 0.0015]];
const QUEDA: [number, number, number, number][] = [[AMASSO + 0.02, 0.1205, 0.0062, 0.0048], [AMASSO - 0.17, 0.1235, 0.0018, 0.0022], [AMASSO + 0.19, 0.1175, 0.0013, 0.0026], [-0.9, 0.1225, 0.0013, 0.0022], [2.2, 0.119, 0.0016, 0.0018]];

// ---------------- por dentro da boca ----------------
/** o refletor: tigela funda de facetas, cada uma um espelhinho estufado (uv = faceta, para o mapa do brilho) */
const NF = 22, ANEIS = [0.0526, 0.0412, 0.0318, 0.0242, 0.0181, 0.0132, 0.0096], NA = 6, fundo = (r: number) => 0.0917 + 14.07 * r * r;
const refletor = () => geo("lt-refl", () => { const pos: number[] = [], uv: number[] = [], ix: number[] = [], M = 4, da = TAU / NF;
  for (let j = 0; j < NA; j++) for (let i = 0; i < NF; i++) { const b = pos.length / 3, a0 = i * da, h = 0.17 * (ANEIS[j] - ANEIS[j + 1]);
    for (let q = 0; q <= M; q++) for (let p = 0; p <= M; p++) { const u = p / M, v = q / M, a = a0 + u * da, r = (mix(ANEIS[j], ANEIS[j + 1], v) * Math.cos(da / 2)) / Math.cos(a - a0 - da / 2), e = h * (1 - (2 * u - 1) ** 2) * (1 - (2 * v - 1) ** 2); pos.push(...no(r - e * 0.75, a, fundo(r) + e * 0.66)); uv.push((i + u) / NF, (j + v) / NA); }
    for (let q = 0; q < M; q++) for (let p = 0; p < M; p++) { const a = b + q * (M + 1) + p; ix.push(a, a + 1, a + M + 1, a + 1, a + M + 2, a + M + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; });
/** quanto cada faceta devolve da lâmpada: mais perto do fundo, mais; cada uma com a sua mancha de luz */
let BRILHO: THREE.DataTexture | null = null;
const brilho = () => { if (BRILHO) return BRILHO; const L = 8, W = NF * L, H = NA * L, d = new Uint8Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = Math.floor(x / L), j = Math.floor(y / L), u = ((x % L) + 0.5) / L, v = ((y % L) + 0.5) / L, t = (y + 0.5) / H, s = i * 7.3 + j * 31.7, base = 0.3 + 0.5 * t ** 1.5, k = 0.62 + 0.55 * rnd(s), h = gau(u - 0.5 - 0.25 * (rnd(s + 1) - 0.5), 0.3) * gau(v - 0.5 - 0.25 * (rnd(s + 2) - 0.5), 0.34), f = cl(base * k * (0.55 + 0.9 * h)), o = (y * W + x) * 4; d.set([255 * cl(f * 1.12), 255 * cl(f * mix(0.7, 0.92, t)), 255 * cl(f * mix(0.14, 0.58, t)), 255], o); }
  BRILHO = new THREE.DataTexture(d, W, H); BRILHO.magFilter = BRILHO.minFilter = THREE.LinearFilter; BRILHO.needsUpdate = true; return BRILHO; };
/** clarão dentro da boca: só some para a beirada (soma luz, não tapa nada) */
const clarao = () => geo("lt-clarao", () => { const g = new THREE.CircleGeometry(0.052, 48, 0, TAU), a = g.attributes.position, C = new Float32Array(a.count * 3); C.set([1, 0.86, 0.5], 0); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); g.rotateX(-PI / 2); return g; });
let CLARAO: THREE.Material | null = null;
/** o vidro é um nada bojudo: altura dele a `x` do meio */
const domo = (x: number) => 0.1398 - 0.0052 * (x / 0.0538) ** 2;
/** a janela refletida no vidro: um arco largo em cima e um fio embaixo. Recebe a luz da cena: no escuro, some */
const JANELA = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false });
const brilhoDoVidro = () => geo("lt-janela", () => { const pos: number[] = [], C: number[] = [], ix: number[] = []; for (const [g0, g1, r0, r1, f] of [[-1.5, 0.35, 0.0325, 0.0485, 0.42], [1.75, 3.1, 0.0465, 0.0503, 0.5]]) { const b = pos.length / 3, N = 36, M = 6; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N, v = j / M, x = mix(mix(r0, r1, 0.45 * Math.abs(2 * u - 1) ** 2), r1, v); pos.push(...no(x, mix(g0, g1, u), domo(x) + 0.0002)); C.push(1, 1, 1, f * sm(0, 0.22, u) * sm(1, 0.78, u) * sm(0, 0.12, v) * (0.35 + 0.65 * v)); if (i < N && j < M) { const a = b + j * (N + 1) + i; ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4)); g.setIndex(ix); g.computeVertexNormals(); return g; });
/** [raio, giro a partir do amassado] */
const TRINCA: [number, number][][] = [[[0.0528, 0.02], [0.0475, -0.02], [0.0425, 0.05], [0.037, 0.01], [0.0325, 0.12], [0.028, 0.1]], [[0.0425, 0.05], [0.0405, 0.17], [0.036, 0.22], [0.0345, 0.34]], [[0.0475, -0.02], [0.0452, -0.13], [0.0462, -0.22]]];
/** a estrela que a Lia recortou: cinco pontas, nenhuma igual */
const ESTRELA: [number, number][] = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU + 0.1 * (rnd(i + 3) - 0.5), r = i % 2 ? 0.0078 + 0.0012 * rnd(i) : 0.0172 + 0.0028 * (rnd(i + 11) - 0.5); return [r * Math.sin(a), r * Math.cos(a)]; });
/** papel dobrado para cortar: os vincos vão do meio às pontas e cada lado pega a luz de um jeito */
const estrela = () => geo("lt-estrela", () => { const pos: number[] = []; ESTRELA.forEach(([x, y], i) => { const [q, w] = ESTRELA[(i + 1) % 10], z = (k: number) => (k % 2 ? 0 : 0.0006), c: V3 = [0.0004, -0.0003, 0.0021]; pos.push(...c, q, w, z(i + 1), x, y, z(i)); }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; });
const ONDE: V3 = [0.0205, 0.1318, -0.0205], DEITA: V3 = [-PI / 2, 0, 0.42];

// ---------------- o botão ----------------
/** perfil do botão de lado: rampa na frente e cinco dentes para o polegar */
const alt = (x: number) => 0.0046 + 0.0022 * (x / 0.0076) ** 2, DENTES = [0, 1, 2, 3, 4].map((i) => -0.0052 + i * 0.0026);
const BOTAO: [number, number][] = [[-0.0076, 0], [-0.0076, alt(0.0076) - 0.0008], ...DENTES.flatMap((x): [number, number][] => [[x - 0.0011, alt(x) - 0.0009], [x - 0.0004, alt(x) + 0.0008], [x + 0.0004, alt(x) + 0.0008]]), [0.0066, alt(0.0066)], [0.0078, alt(0.0076) - 0.0004], [0.0078, 0]];
/** x do desenho = para a frente, y = para cima, espessura = de lado */
const DE_LADO = new THREE.Quaternion(0.5, 0.5, 0.5, 0.5);
const estadio = (l: number, c0: number, c1: number, n = 8): [number, number][] => [...Array.from({ length: n + 1 }, (_, i): [number, number] => [l * Math.cos((i / n) * PI), c1 - l + l * Math.sin((i / n) * PI)]), ...Array.from({ length: n + 1 }, (_, i): [number, number] => [-l * Math.cos((i / n) * PI), c0 + l - l * Math.sin((i / n) * PI)])];

const Botao: React.FC<{ y: number }> = ({ y }) => { return <>
  <Chapa pts={estadio(0.0086, CH[0], CH[1])} furos={[estadio(0.0034, 0.0205, 0.0525)]} e={0.0024} ch={0.0006} rd={0.0004} p={[0, 0, PL + 0.0008]} m="aluminio" c={LATA} o={{ m: 0.14, r: [0.2, 0.46], gasto: 0.7 }} traco={false} />
  <Caixa s={[0.0076, 0.034, 0.0006]} rd={0.0002} p={[0, 0.0365, PL]} m="borracha" c="#1d1826" traco={false} sh={false} />
  {[0.0163, 0.0567].map((v) => <P key={v} geo={GEO.hemi} s={[0.0046, 0.0036, 0.0046]} r={[PI / 2, 0, 0]} p={[0, v, PL + 0.0018]} m="latao" c="#e2b34c" o={{ m: 0.08 }} traco={false} />)}
  <group position={[0, y, PL + 0.0019]}>
    <Chapa pts={BOTAO} e={0.0128} ch={0.0007} rd={0.0005} q={DE_LADO} m="metalPintado" c={AMAR} o={{ m: 0.2, gasto: 0.62, lasca: 0, sob: "#d9dee6", sem: 0.3 }} traco={false} />
    {/* a tinta gasta no alto dos dentes, mais no do meio */}
    {DENTES.map((x, i) => <Caixa key={i} s={[[0.0052, 0.0085, 0.0098, 0.0078, 0.0036][i], 0.0013, 0.0009]} rd={0.0004} p={[[0.0009, -0.0004, 0.0002, 0.0007, -0.0012][i], x, alt(x) + 0.00052]} m="aluminio" c="#e6eaf0" o={{ m: 0.1, r: [0.16, 0.4] }} traco={false} sh={false} />)}
    <Risco geo={geo("lt-botao", () => new THREE.BoxGeometry(0.0118, 0.0144, 0.0068))} w={0.0016} p={[0, 0, 0.0032]} />
  </group></>; };

const Lampada: React.FC<{ acesa: boolean }> = ({ acesa }) => <group>
  <Torno pts={[[0.0125, 0.0905], [0.0112, 0.0945], [0.0078, 0.0958], [0.0066, 0.0945], [0.0066, 0.09]]} rd={0.0008} m="louca" c="#fff4e2" o={acesa ? { em: "#ffd98a", ei: 0.7, m: 0.08 } : { m: 0.08 }} traco={false} sh={false} />
  <Torno pts={[[0.0056, 0.0905], [0.0056, 0.0972], [0.0068, 0.0978], [0.0068, 0.0992], [0.0052, 0.1], [0.002, 0.1]]} rd={0.0004} m="latao" c="#e2b34c" o={acesa ? { m: 0.06, em: "#d98a1e", ei: 0.75 } : { m: 0.06 }} traco={false} sh={false} />
  {([-1, 1] as const).map((k) => <Cano key={k} pts={[[k * 0.0016, 0.0995, 0], [k * 0.0021, 0.104, 0], [k * 0.0033, 0.1078, 0]]} d={0.0005} m="ferro" c="#6b6f7a" traco={false} sh={false} />)}
  <Cano pts={Array.from({ length: 19 }, (_, i): V3 => [-0.0033 + (i / 18) * 0.0066, 0.1078 + 0.0008 * Math.sin(i * PI * 0.5) + 0.0006 * Math.sin((i / 18) * PI), 0.0008 * Math.cos(i * PI * 0.5)])} d={0.00055} m="ferro" c={acesa ? "#fff6d0" : "#8d8794"} o={acesa ? { em: "#fff2b8", ei: 4 } : {}} traco={false} sh={false} />
  <Torno pts={[[0.0046, 0.0996], [0.0056, 0.1022], [0.0074, 0.1062], [0.0076, 0.1096], [0.0054, 0.1136], [0.0018, 0.1152], [0, 0.1154]]} rd={0.003} m="vidro" c={acesa ? "#fff3c0" : "#eef4ff"} o={acesa ? { em: "#fff3c4", ei: 2.4, op: 0.86 } : { op: 0.2 }} traco={false} sh={false} ordem={1} /></group>;

const Boca: React.FC<{ acesa: boolean }> = ({ acesa }) => { CLARAO ??= new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.45 }); const prata = mat("inox", "#eef2f8", { r: [0.03, 0.14], cf: 0.05, nf: 0.02, mancha: 0.4, gasto: 0, varia: 0.04, sem: 0.11, ...(acesa ? { em: "#ffffff", ei: 1.5 } : {}) }); const vidro = mat("vidro", "#eaf6ff", { op: acesa ? 0.03 : 0.05, sem: 0.77, r: [0.02, 0.09] }); if (acesa) prata.emissiveMap = brilho();
  return <>
    {/* a lata atrás das facetas: é ela que se vê no vão entre uma e outra */}
    <Torno pts={[0.0536, 0.044, 0.035, 0.027, 0.019, 0.012, 0.007].map((r): [number, number] => [r, fundo(r) - 0.0009])} rd={0.004} m="aluminio" c="#8f95a3" o={{ m: 0.1, ...(acesa ? { em: "#ffd98a", ei: 0.35 } : {}) }} traco={false} sh={false} />
    <P geo={refletor()} m={prata} traco={false} sh={false} />
    <Lampada acesa={acesa} />
    {acesa ? <mesh geometry={clarao()} material={CLARAO} position={[0, 0.118, 0]} renderOrder={2} /> : null}
    {/* a estrela de papel colada por dentro, com dois pedaços de fita */}
    <group position={ONDE} rotation={DEITA}>
      <P geo={estrela()} m="papel" c={acesa ? "#4a6cf0" : "#4f72f5"} o={{ m: 0.1, cf: 0.8, nf: 0.7, lado: THREE.DoubleSide, ...(acesa ? { em: "#4a3cff", ei: 0.25 } : {}) }} traco={false} sh={false} />
      <Caixa s={[0.0052, 0.0155, 0.0003]} rd={0.0001} p={[0.0125, 0.0062, 0.0014]} r={[0, 0, 1.25]} m="vidroFosco" c="#fff2cf" o={{ op: 0.6 }} traco={false} sh={false} ordem={3} />
      <Caixa s={[0.005, 0.0135, 0.0003]} rd={0.0001} p={[-0.0095, -0.0095, 0.0014]} r={[0, 0, -0.75]} m="vidroFosco" c="#fff2cf" o={{ op: 0.6 }} traco={false} sh={false} ordem={3} /></group>
    <Torno pts={[[0.0505, 0.1312], [0.0545, 0.1312], [0.0545, 0.1342], [0.0512, 0.1342], [0.0505, 0.1312]]} rd={0.0006} m="borracha" c="#2a2433" traco={false} sh={false} />
    {/* o vidro, um nada bojudo, e a grossura dele na beirada */}
    <Torno pts={[0.0538, 0.053, 0.046, 0.038, 0.029, 0.019, 0.009, 0].map((x): [number, number] => [x, domo(x)])} rd={0.0012} m={vidro} traco={false} sh={false} rs={false} ordem={4} />
    <mesh geometry={brilhoDoVidro()} material={JANELA} renderOrder={5} />
    {/* a trinca que saiu do amassado: um fio que se abre em três */}
    {TRINCA.map((l, i) => <Cano key={i} pts={l.map(([x, g]) => no(x, AMASSO + g, domo(x) + 0.00005))} d={[0.0005, 0.00038, 0.0003][i]} reto seg={(l.length - 1) * 2} m="liso" c="#f4fbff" o={acesa ? { em: "#fff3cf", ei: 0.7, gasto: 0 } : { gasto: 0 }} traco={false} sh={false} ordem={6} />)}
    <Torno pts={[[0.0514, 0.1349], [0.0522, 0.1362], [0.0536, 0.1357]]} rd={0.0004} m="vidro" c="#a8e6da" o={{ op: 0.55 }} traco={false} sh={false} ordem={5} />
  </>; };

const Fundo: React.FC = () => { return <>
  {/* a rosca à mostra: a tampa não chega mais até o fim */}
  <Torno pts={[[0.029, -0.1], ...Array.from({ length: 8 }, (_, i): [number, number][] => [[0.0304, -0.0992 + i * 0.0021], [0.0322, -0.0982 + i * 0.0021]]).flat(), [0.0304, -0.0824]]} rd={0.0004} m="aluminio" c="#b9bfca" o={{ m: 0.12 }} traco={false} />
  <group position={[0, -0.0965, 0]} rotation={[-0.045, 0, -0.06]}><group position={[0, 0.0965, 0]}>
    <P geo={tampa()} m="metalPintado" c={AMAR} o={{ m: 0.3, gasto: 0.27, lasca: 0.2, sob: "#a7adb9", sem: 0.61 }} traco={false} />
    <Caixa s={[0.013, 0.0014, 0.0062]} rd={0.0006} p={[0, -0.1136, 0]} m="aluminio" c={LATA} o={{ m: 0.1 }} traco={false} />
    {([-1, 1] as const).map((k) => <P key={k} geo={GEO.hemi} s={[0.003, 0.0022, 0.003]} r={[PI, 0, 0]} p={[k * 0.0045, -0.1142, 0]} m="latao" c="#e2b34c" o={{ m: 0.05 }} traco={false} />)}
    {/* a argola, caída pelo próprio peso */}
    <Cano fecha seg={56} d={0.0023} pts={Array.from({ length: 12 }, (_, i): V3 => { const a = (i / 12) * TAU, h = 0.0112 * (1 - Math.cos(a)), g = 0.5; return [0.0118 * Math.sin(a), -0.1146 - h * Math.sin(g), -h * Math.cos(g)]; })} m="aluminio" c="#dfe4ec" o={{ m: 0.08, r: [0.18, 0.4] }} traco={false} /></group></group></>; };

const bola = () => geo("lt-bola", () => new THREE.SphereGeometry(0.00775, 32, 22));
/** elástico de cabelo: tubo de fio trançado (o relevo cruza nos dois sentidos) */
const tranca = (k: string, pts: V3[], d: number, fecha: boolean) => geo(`lt-tr${k}`, () => { const cv = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), fecha, "centripetal"), L = cv.getLength(), N = Math.round(L / 0.0005), M = 18, F = cv.computeFrenetFrames(N, fecha), pos: number[] = [], ix: number[] = [], w = (Math.round(L / 0.003) * TAU) / N; for (let i = 0; i <= N; i++) { const c = cv.getPointAt(i / N); for (let j = 0; j <= M; j++) { const a = (j / M) * TAU, b = Math.max(Math.sin(3 * a + w * i), Math.sin(3 * a - w * i)), r = (d / 2) * (0.93 + 0.15 * b), n = F.normals[i], q = F.binormals[i]; pos.push(c.x + r * (Math.cos(a) * n.x + Math.sin(a) * q.x), c.y + r * (Math.cos(a) * n.y + Math.sin(a) * q.y), c.z + r * (Math.cos(a) * n.z + Math.sin(a) * q.z)); if (i < N && j < M) { const e = i * (M + 1) + j; ix.push(e, e + 1, e + M + 1, e + 1, e + M + 2, e + M + 1); } } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; });
const LACO: V3[] = [[0.0356, -0.0765, 0.0065], [0.036, -0.083, 0.005], [0.0352, -0.0905, 0.004], [0.0361, -0.0985, 0.003], [0.0363, -0.108, 0.001], [0.0322, -0.1152, -0.001], [0.018, -0.1172, -0.004], [0.004, -0.1186, -0.007], [-0.012, -0.1176, -0.004], [-0.029, -0.1156, 0.001], [-0.0352, -0.1085, 0.002], [-0.0362, -0.0985, 0.002], [-0.0352, -0.09, 0.002], [-0.0358, -0.083, 0.001], [-0.0352, -0.0765, 0]];
/** o elástico de cabelo: duas voltas na lata, um laço por cima da tampa passando na argola, e as duas bolinhas no lado */
const Elastico: React.FC = () => { const o = { m: 0.035, sem: 0.4 }, roda = (y: number, inc: number, s: number) => Array.from({ length: 16 }, (_, i): V3 => { const a = (i / 16) * TAU; return no(R + 0.0014 + 0.0005 * rnd(i + s), a, y + inc * Math.sin(a + s) + 0.0004 * Math.sin(a * 3 + s)); });
  return <>
    <P geo={tranca("v1", roda(-0.0792, 0.0009, 1), 0.0038, true)} m="algodao" c={LIA} o={o} traco={false} />
    <P geo={tranca("v2", roda(-0.0752, 0.0013, 4), 0.0038, true)} m="algodao" c={LIA} o={o} traco={false} />
    <P geo={tranca("laco", LACO, 0.0036, false)} m="algodao" c={LIA} o={o} traco={false} />
    {/* fio de cabelo da Lia que ficou preso na volta */}
    <Cano seg={60} d={0.00035} pts={[no(R + 0.003, 0.72, -0.0752), no(R + 0.0062, 0.78, -0.0712), no(R + 0.0085, 0.7, -0.0655), no(R + 0.0075, 0.58, -0.0615), no(R + 0.004, 0.52, -0.0625), no(R + 0.0014, 0.56, -0.066)]} m="liso" c="#8f4720" traco={false} sh={false} />
    <Cano seg={60} d={0.00035} pts={[no(R + 0.003, 0.76, -0.0785), no(R + 0.0058, 0.86, -0.0745), no(R + 0.0062, 0.92, -0.068), no(R + 0.0022, 0.9, -0.0625)]} m="liso" c="#5f2a10" traco={false} sh={false} />
    {([[1.12, -0.0712], [1.36, -0.0852]] as const).map(([a, y], i) => <group key={i} position={no(R + 0.0078, a, y)} rotation={[0.3 + i, a, 0.5]}>
      <P geo={bola()} m="plasticoBrilho" c={LIA} o={{ m: 0.08, sem: i * 0.4, gasto: 0.1 }} traco={false} /><Risco geo={bola()} w={0.0016} />
      {([-1, 1] as const).map((k) => <P key={k} geo={GEO.tor} s={[0.0052, 0.0052, 0.009]} p={[0, 0, k * 0.0074]} m="plasticoBrilho" c="#2fa9dc" o={{ m: 0.05 }} traco={false} sh={false} />)}</group>)}
  </>; };

/** lanterna de mão de `a` (meio do cabo) apontada para `b`: mesma assinatura e medidas de `Lanterna` (tp2/coisas-praca3). `acesa` empurra o botão para a frente, acende a lâmpada e o refletor; o feixe continua sendo do plano */
export const LanternaNova: React.FC<{ a: V3; b: V3; acesa?: boolean }> = ({ a, b, acesa = true }) => { const Y = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), Z = (Math.abs(Y.y) > 0.97 ? new THREE.Vector3(0, 0, -Math.sign(Y.y)) : new THREE.Vector3(0, 1, 0)); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(Y, Z), Y, Z));
  const tinta = { m: 0.3, gasto: 0.33, lasca: 0.16, sob: "#a7adb9" }, nu = { m: 0.12, r: [0.22, 0.5] as [number, number], gasto: 0.2 };
  return <group position={a} quaternion={q}>
    <Risco geo={casco()} w={0.0056} />
    <P geo={corpo()} m="metalPintado" c={VERM} o={{ ...tinta, sem: 0.17 }} traco={false} />
    {DEDO.map(([g, y, la, ly], i) => <React.Fragment key={i}>{i < 2 || i === 7 ? <P geo={falha(`p${i}`, rCorpo, g, y, la * 1.22 + 0.0004, ly * 1.2 + 0.0004, i + 0.7, 0.00008)} m="liso" c="#8c3a37" traco={false} sh={false} /> : null}<P geo={falha(`d${i}`, rCorpo, g, y, la, ly, i * 1.7, 0.00016)} m="aluminio" c="#d5dae2" o={nu} traco={false} sh={false} /></React.Fragment>)}
    <Torno pts={[[0.0325, 0.0635], [0.0352, 0.0642], [0.0352, 0.0658], [0.0364, 0.0664], [0.0364, 0.0688], [0.0352, 0.0694], [0.0352, 0.0712]]} rd={0.0006} m="aluminio" c={LATA} o={{ m: 0.12 }} traco={false} />
    <P geo={cabeca()} m="metalPintado" c={AMAR} o={{ ...tinta, gasto: 0.28, sem: 0.83 }} traco={false} />
    {QUEDA.map(([g, y, la, ly], i) => <P key={i} geo={falha(`q${i}`, rBoca, g, y, la, ly, i * 2.1 + 0.4, 0.00016)} m="aluminio" c="#d5dae2" o={nu} traco={false} sh={false} />)}
    <P geo={aro()} m="aluminio" c={LATA} o={{ m: 0.14, r: [0.2, 0.46], gasto: 0.7 }} traco={false} />
    <Boca acesa={acesa} />
    <Botao y={acesa ? 0.0438 : 0.0292} />
    <Fundo />
    <Elastico />
  </group>; };
