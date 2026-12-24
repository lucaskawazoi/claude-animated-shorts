// Os pedaços soltos do Escuro na matéria nova: a mão de perto (cenas 3, 10, 16 e 17), os joelhos, a pálpebra de baixo, o braço que entra pela borda e a barra da noite puxada.
// Só desenha na arte 2; as medidas e os lugares são os das peças velhas.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { GEO, INK, Traco, toonM } from "../v4/malha";
import { geo } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { BracoM, CARNEIRO, LINHA, MangaCasaco, MangaTrico, NOI2, NOIB, NOITE_PF, Q, Trilho, beiraG, cola, crava, estofo, lin, mechaG, noite, remendoT, roloG, trico, useGrade } from "./medos-arte";

const v3 = (a: number[], o = 0) => new THREE.Vector3(a[o], a[o + 1], a[o + 2]);

// ---------------- a pele da noite a um palmo da lente ----------------
/** uv.x = distância até o dedo vizinho (0 no vinco); uv.y = distância até a junta, só do lado de fora do dedo */
const PELEN = () => estofo("noite-perto", "veludo", "#5a49bd", { gasto: 0, mancha: 0, varia: 0.05, em: "#20146a", ei: 0.24 }, { prog: "noiteperto", pf: `${NOITE_PF} float rugaA(float y) { return (1. - smoothstep(2.2, 3.4, fwidth(vUA.y) / max(1e-6, length(fwidth(vLA))))) * exp(-y * y / .00040); }`, u: { uCl: { value: 1 }, uBe: { value: 0.5 } }, forca: "mix(.3, 1., longe3(vLA * 60.))",
  alt3: "return (nA(q * 24.) * .7 + nA(q * 66.) * .55 + nA(q * 140.) * .34) * .0015;",
  alt: "return -.0022 * rugaA(q.y);",
  cor: /* glsl */ `vec3 vo = normalize(vViewPosition) * vNM; float fd = nA((vOP - vo * .10 + vec3(0., uT * .015, 0.)) * 11.) * .6 + nA((vOP - vo * .05) * 25.) * .4, gr = nA(vLA * 66.) * .6 + nA(vLA * 140.) * .4; diffuseColor.rgb *= mix(vec3(.46, .46, .74), vec3(1.40, 1.26, 1.20), smoothstep(.26, .74, fd)) * (.80 + .40 * gr);
    float cr = vUA.x, cw = max(fwidth(cr) * 1.5, .009); diffuseColor.rgb *= (1. - .30 * rugaA(vUA.y)) * mix(vec3(.40, .34, .62), vec3(1.), smoothstep(0., .10, cr)); diffuseColor.rgb = mix(${lin(INK)}, diffuseColor.rgb, smoothstep(cw * .5, cw * 1.05, cr));`,
  em: /* glsl */ `vec3 vo = normalize(vViewPosition) * vNM, p0 = vOP + vec3(.006, .010, .004) * uT; float es = estrA(p0 - vo * .010, 46., .11, .58) * 1.7 + estrA(p0 * 1.03 - vo * .02 + 4.7, 27., .10, .50) * 1.9 + estrA(p0 - vo * .03 + 9.1, 13., .075, .45) * 1.6;
    float nv = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), be = pow(1. - nv, 2.4); totalEmissiveRadiance += (${lin("#e4e0ff")} * es * nv + ${lin("#8fa0ff")} * be * uBe) * smoothstep(.0, .06, vUA.x);` });
/** unha: a mesma noite, mais clara e encerada, com a meia-lua na raiz */
const UNHA = () => estofo("unha-noite", "louca", "#6858c6", { gasto: 0, lasca: 0, mancha: 0, varia: 0.03, em: "#2a1c80", ei: 0.26, vz: [0.22, 0.4] }, { prog: "unhanoite", cor: `float x = vUA.x * 2. - 1.; diffuseColor.rgb *= mix(1.16, 1., smoothstep(.12, .24, vUA.y + .10 * x * x)) * mix(1.18, 1., smoothstep(1., .90, vUA.y));` });

type Pose = { d: [number, number, number, number][] };
/** o lado de fora do dedo `i` (0 a 3) numa falange de direção `d` */
const fora4 = (ab: number, s: number, d: THREE.Vector3) => new THREE.Vector3(Math.cos(ab), -Math.sin(ab) * s, 0).cross(d).normalize();
const deCap = (c: number[]) => { const a = v3(c), b = v3(c, 3); return { a, b, d: b.clone().sub(a).normalize(), r: c[7] }; };
/** para cada malha da mão (uma por pose): a mesma malha com as rugas das juntas, e as cinco unhas */
const veste = (g: THREE.BufferGeometry, C: number[][], pose: Pose, s: number) => { const ja = g.userData.noite as { pele: THREE.BufferGeometry; unhas: THREE.BufferGeometry } | undefined; if (ja) return ja;
  const K = C.map(deCap), pol = K[13].d.clone().multiplyScalar(-K[12].d.dot(K[13].d)).add(K[12].d).add(new THREE.Vector3(0, 0, 0.25)), nPol = pol.addScaledVector(K[13].d, -pol.dot(K[13].d)).normalize();
  const juntas = [0, 1, 2, 3].flatMap((i) => [1, 2].map((j) => { const x = K[i * 3 + j - 1], y = K[i * 3 + j], ax = x.d.clone().add(y.d).normalize(); return { o: y.a, ax, n: fora4(pose.d[i][3], s, ax), r: C[i * 3 + j][6] }; })); juntas.push({ o: K[13].a, ax: K[12].d.clone().add(K[13].d).normalize(), n: nPol, r: C[13][6] });
  const P = g.attributes.position, cr = g.attributes.cr, uv = new Float32Array(P.count * 2), p = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); let m = 0.5; for (const q of juntas) { w.copy(p).sub(q.o); const l = w.dot(q.ax), lado = w.length(); if (lado > q.r * 1.9 || Math.abs(l) > 0.16) continue; const x = Math.abs(l) + 0.13 * (1 - cl(w.dot(q.n) / q.r / 0.8)); if (x < Math.abs(m)) m = l < 0 ? -x : x; } uv[i * 2] = cr.getX(i); uv[i * 2 + 1] = m; }
  const pele = new THREE.BufferGeometry(); pele.setAttribute("position", P); pele.setAttribute("normal", g.attributes.normal); pele.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); pele.setIndex(g.index); pele.boundingSphere = g.boundingSphere;
  // a unha deita na ponta do dedo: começa antes da ponta e desce um pouco pela curva dela
  const nu = 10, nv = 9, pos: number[] = [], uu: number[] = [], ix: number[] = []; [2, 5, 8, 11, 13].forEach((c, i) => { const { b, d, r } = K[c], n = i < 4 ? fora4(pose.d[i][3], s, d) : nPol, e = new THREE.Vector3().crossVectors(d, n), b0 = pos.length / 3, larg = i < 4 ? 0.74 : 0.7;
    for (let j = 0; j <= nv; j++) for (let k = 0; k <= nu; k++) { const u = (k / nu) * 2 - 1, v = (j / nv) * 2 - 1, x = u * Math.sqrt(1 - 0.4 * v * v) * larg, y = (v * Math.sqrt(1 - 0.36 * u * u) * 0.78 + 0.02) * r, h = Math.max(Math.abs(u), Math.abs(v)), R = r + 0.004 + 0.017 * (1 - h ** 5) - 0.012 * h ** 12, ps = Math.max(0, y) / r, rad = n.clone().multiplyScalar(Math.cos(x)).addScaledVector(e, Math.sin(x)); p.copy(b).addScaledVector(d, Math.min(0, y) + Math.sin(ps) * R).addScaledVector(rad, Math.cos(ps) * R); pos.push(p.x, p.y, p.z); uu.push(k / nu, j / nv); }
    for (let j = 0; j < nv; j++) for (let k = 0; k < nu; k++) { const a = b0 + j * (nu + 1) + k, q = a + nu + 1; ix.push(a, a + 1, q, a + 1, q + 1, q); } });
  const unhas = new THREE.BufferGeometry(); unhas.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); unhas.setAttribute("uv", new THREE.Float32BufferAttribute(uu, 2)); unhas.setIndex(ix); unhas.computeVertexNormals();
  const o = { pele, unhas }; g.userData.noite = o; g.addEventListener("dispose", () => { pele.dispose(); unhas.dispose(); }); return o; };

// ---------------- a manga de perto ----------------
const PERFIL = new THREE.SplineCurve([[0.5, 0], [0.56, 0.14], [0.55, 0.5], [0.6, 0.72], [0.56, 0.95], [0.6, 1.5], [0.66, 1.75], [0.61, 2.0], [0.66, 2.7], [0.72, 2.95], [0.67, 3.25], [0.72, 4.2], [0.79, 4.45], [0.74, 4.8], [0.8, 6], [0.88, 6.3], [0.84, 6.7], [0.9, 9]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(180);
const raioP = (y: number) => { let i = 1; while (i < 180 && PERFIL[i].y < y) i++; const a = PERFIL[i - 1], b = PERFIL[i]; return mix(a.x, b.x, cl((y - a.y) / Math.max(1e-5, b.y - a.y))); };
/** raio da manga na altura `y` e no ângulo `a` (0 = frente da palma): as pregas correm enviesadas, como lã pesada */
const rManga = (a: number, y: number) => { const k = cl((y - 0.15) * 1.4), yy = y + 0.2 * k * Math.sin(a + 1.2 * Math.sin(y * 0.8)), r = raioP(cl(yy / 9) * 9); return r + k * (0.3 * (r - raioP(cl((yy + 0.28) / 9) * 9)) + 0.020 * Math.sin(a * 2 + y * 1.9) + 0.012 * Math.sin(a * 5 - y * 2.7)); };
const naManga = (a: number, y: number, off = 0) => { const r = rManga(a, y) + off; return new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r); };
const grade5 = (nu: number, nv: number, f: (u: number, v: number) => THREE.Vector3, uv: (u: number, v: number) => [number, number] = (u, v) => [u, v]) => { const pos: number[] = [], t: number[] = [], ix: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...f(i / nu, j / nv).toArray()); t.push(...uv(i / nu, j / nv)); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, c = a + nu + 1; ix.push(a, a + 1, c, a + 1, c + 1, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
const mangaPG = () => geo("tp8-mangaperto", () => { const g = grade5(40, 64, (u, v) => naManga(u * 2 * PI, 9 * v ** 1.15), (u, v) => [u, v ** 1.15]), n = g.attributes.normal; for (let j = 0; j <= 64; j++) { const a = j * 41, b = a + 40, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g; });
/** a sarja do casaco a um palmo: o mesmo fio e a mesma trama, agora com a fibra torcida, o fio solto e a penugem */
const LAP = () => estofo("la-perto", "moletom", "#b92f58", { gasto: 0.05, varia: 0.1, m: 0.3, cf: 0.4, nf: 0.4, r: [0.9, 1], lado: THREE.DoubleSide }, { prog: "sarjaperto", forca: "mix(.15, .85, longeA(vUA * vec2(80., 196.)))",
  alt: "vec2 p = q * vec2(80., 196.), c = floor(p), f = fract(p) - .5; float em = step(mod(c.x + c.y, 4.), 1.5), h = em > .5 ? fioA(f.x) : fioA(f.y) * .8; vec2 z = em > .5 ? p : p.yx; return (h * (.62 + .55 * nA(vec3(z.x * 7. + z.y * 2.4, z.y * 1.5, c.x))) + .22 * nA(vec3(p * 5., 1.))) * .0050;",
  cor: `vec2 p = vUA * vec2(80., 196.), c = floor(p), f = fract(p) - .5; float em = step(mod(c.x + c.y, 4.), 1.5), h = em > .5 ? fioA(f.x) : fioA(f.y), id = em > .5 ? c.x : c.y + 511., fd = longeA(p); vec2 z = em > .5 ? p : p.yx; float fb = nA(vec3(z.x * 7. + z.y * 2.4, z.y * 1.5, id));
    vec3 cc = diffuseColor.rgb * mix(.95, (em > .5 ? 1.12 : .86) * (.86 + .28 * hA(vec3(id, 3., 1.))) * (.58 + .48 * h) * (.66 + .66 * fb), fd); float ca = nA(vec3(p.x * 2.6 + p.y * .7, p.y * .45 - p.x * .16, 5.)), cb = nA(vec3(p.y * 2.3 - p.x * .5, p.x * .4 + p.y * .1, 8.)); cc = mix(cc, ${lin("#ff9db4")}, .38 * (smoothstep(.80, .90, ca) + smoothstep(.82, .92, cb)) * fd);
    vec2 np = p * vec2(.31, .19), nq = fract(np) - .5; float n1 = hA(vec3(floor(np), 7.)), nm = smoothstep(.40, .16, length(nq + .22 * (vec2(nA(vec3(np * 6., 1.)), nA(vec3(np * 6., 4.))) - .5))); if (n1 > .965) cc = mix(cc, n1 > .988 ? ${lin("#ffb0c4")} : n1 > .977 ? ${lin("#e8a24a")} : ${lin("#5e1030")}, .55 * nm); diffuseColor.rgb = cc * (.86 + .28 * nA(vOP * 7.));`,
  em: "float nv = clamp(dot(normal, normalize(vViewPosition)), 0., 1.); totalEmissiveRadiance += diffuseColor.rgb * .30 * pow(1. - nv, 2.5);" });
const YR = 2.95, AR = 0.3;
/** o remendo que a avó pregou, do tamanho do que o casaco tem no cotovelo */
const remPG = () => geo("tp8-remendoperto", () => grade5(12, 12, (u, v) => { const x = u * 2 - 1, y = v * 2 - 1, h = Math.max(Math.abs(x), Math.abs(y)); return naManga(AR + 0.52 * x * Math.sqrt(1 - 0.3 * y * y), YR + 0.36 * y * Math.sqrt(1 - 0.3 * x * x), 0.004 + 0.02 * Math.sqrt(Math.max(0, 1 - h ** 6))); }));
/** a costura da manga, ponto a ponto, e três fiapos de lã que escaparam */
const pontosPG = () => geo("tp8-pontosperto", () => { const L: Parameters<typeof cola>[0] = [], p = new THREE.SphereGeometry(0.5, 5, 4), cr = new THREE.Color("#ffb9c8"); for (let i = 0; i < 62; i++) { const y = 0.34 + 0.125 * i, a = -0.72 + 0.05 * Math.sin(y * 1.1), A = naManga(a, y, 0.004), B = naManga(a, y + 0.07, 0.004); L.push({ g: p, m: crava(A.clone().lerp(B, 0.5), B.clone().sub(A), 0, [0.03, 0.086, 0.03]), c: cr, d: cr }); } return cola(L); });
const punhoPG = () => roloG("tp8-punhoperto", 34, 10, 0.06, (u) => { const x = u * 2 * PI, f = new THREE.Vector3(Math.sin(x), 0, Math.cos(x)); return { c: f.clone().multiplyScalar(0.186), f }; }, true);
/** lã de carneiro com o fio à vista: o cacho de `CARNEIRO` e, dentro dele, o cabelinho */
const CARNEIRO_P = () => estofo("carneiro-perto", "algodao", "#ffffff", { gasto: 0, varia: 0.04, nf: 0.3, cf: 0.2 }, { prog: "carneiroperto", forca: "longe3(vLA * 23.)",
  alt3: "vec3 z = q + .006 * (vec3(nA(q * 60.), nA(q * 60. + 9.), nA(q * 60. + 17.)) - .5); float id, d = bola3(z * 23., id); return (sqrt(max(0., 1. - 1.75 * d * d)) + .05 * sin(d * 15. + id * 6.) * (1. - d) + .20 * nA(z * vec3(170., 380., 170.))) * .0125;",
  cor: `vec3 z = vLA + .006 * (vec3(nA(vLA * 60.), nA(vLA * 60. + 9.), nA(vLA * 60. + 17.)) - .5); float id, d = bola3(z * 23., id), h = sqrt(max(0., 1. - 1.75 * d * d)), fi = nA(z * vec3(170., 380., 170.)); vec3 c = mix(${lin("#b98852")}, ${lin("#f6dfb8")}, smoothstep(.10, .62, h)); c = mix(c, ${lin("#fff4de")}, smoothstep(.55, .98, h) * .75) * (.90 + .13 * id) * (.80 + .30 * fi) * (.90 + .18 * nA(z * 260.)); diffuseColor.rgb = c * (.92 + .16 * nA(vLA * 5.));`,
  em: "float nv = clamp(dot(normal, normalize(vViewPosition)), 0., 1.); totalEmissiveRadiance += diffuseColor.rgb * (.07 + .22 * pow(1. - nv, 2.2));" });
/** os palmos de tricô por cima do punho, uma peça só: a emenda aperta, a beira vira para dentro */
const TricoPerto: React.FC<{ manga: number }> = ({ manga }) => { const n = Math.ceil(manga) * 4 + 3, g = useGrade(30, n); g.set((u, v, o) => { const j = Math.round(v * n), k = Math.max(0, j - (n - 3)), b = manga * Math.min(1, j / (n - 3)), f = b - Math.floor(b), a = u * 2 * PI, r = 0.475 + 0.022 * Math.sin(PI * f) ** 0.6 + (j === 0 ? -0.02 : 0) - [0, 0.03, 0.08, 0.17][k]; o.set(Math.sin(a) * r, -0.81 + 0.17 * b + [0, 0.018, 0.012, -0.05][k], Math.cos(a) * r); }, (u, v) => [u * 24, 2 * manga * Math.min(1, (v * n) / (n - 3))]); return <Q geo={g.g} m={trico(0)} tr={5} />; };
/** a mão do Escuro de perto. `g` = a malha da pose; `C` = as falanges dela. Espaço da mão: +y dedos, +z costas, polegar em +x·lado */
export const MaoNoite: React.FC<{ g: THREE.BufferGeometry; C: number[][]; pose: Pose; p: V3; q: THREE.Quaternion; s: number; lado: 1 | -1; manga: number; semManga?: boolean }> = ({ g, C, pose, p, q, s, lado, manga, semManga }) => { const { pele, unhas } = veste(g, C, pose, lado), w = 0.0115 * s;
  return <Traco.Provider value={w}><group position={p} quaternion={q} scale={s}><Q geo={pele} m={PELEN()} tr={1.6} /><Q geo={unhas} m={UNHA()} tr={0} sh={false} />
    {semManga ? null : <><group position={[0, -0.92, 0]} rotation={[PI, 0, 0]}><Q geo={mangaPG()} m={LAP()} tr={5} /><Q geo={remPG()} m={mat("algodao", "#ffffff", { map: remendoT(), m: 0.1, lado: THREE.DoubleSide })} tr={0} /><Q geo={pontosPG()} m={LINHA()} tr={0} sh={false} /><Q geo={punhoPG()} m={CARNEIRO_P()} p={[0, 0.03, 0]} s={2.6} tr={4} /></group>{manga > 0.01 ? <TricoPerto key={Math.ceil(manga)} manga={manga} /> : null}</>}</group></Traco.Provider>; };

// ---------------- os joelhos mais altos que as orelhas ----------------
const PERNA = () => noite("perna", "#6453c8", 1, 0.42);
const Perna5: React.FC<{ k: number; J: V3; P: V3 }> = ({ k, J, P }) => { const g = useGrade(14, 18), A = new THREE.Vector3(k * 0.3, 0.75, 0.42), j = new THREE.Vector3(...J), b = new THREE.Vector3(...P), d1 = j.clone().sub(A).normalize(), d2 = b.clone().sub(j).normalize(), N = new THREE.Vector3().crossVectors(d1, d2).normalize(), c = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), J0 = j.clone().addScaledVector(d1, -0.1), J1 = j.clone().addScaledVector(d2, 0.1);
  g.set((u, v, o) => { const x = v * 3; if (x < 1.2) { c.lerpVectors(A, J0, x / 1.2); T.copy(d1); } else if (x > 1.8) { c.lerpVectors(J1, b, (x - 1.8) / 1.2); T.copy(d2); } else { const f = (x - 1.2) / 0.6; c.copy(J0).multiplyScalar((1 - f) ** 2).addScaledVector(j, 2 * f * (1 - f)).addScaledVector(J1, f * f); T.lerpVectors(d1, d2, f).normalize(); } B.crossVectors(T, N); const r = mix(0.195, 0.115, v) + 0.012 * Math.exp(-(((v - 0.68) / 0.07) ** 2)), a = u * 2 * PI; o.copy(c).addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r); });
  return <><Q geo={g.g} m={PERNA()} tr={5} /><Q geo={GEO.esf} m={PERNA()} p={J} s={0.385} tr={5} /><Q geo={GEO.sph} m={NOI2()} p={[P[0] + k * 0.03, 0.12, P[2] + 0.17]} s={[0.36, 0.24, 0.62]} tr={5} /></>; };
export const JoelhosNoite: React.FC<{ p: V3; ry: number; s: number; t: number; alto: number }> = ({ p, ry, s, t, alto }) => <group position={p} rotation={[0, ry, 0]} scale={s}><Traco.Provider value={0.0135 * s}>{[-1, 1].map((k) => <Perna5 key={k} k={k} J={[k * 1.12, alto + 0.03 * Math.sin(t * 1.5 + k), 0.72]} P={[k * 0.5, 0.12, 1.22]} />)}</Traco.Provider></group>;

// ---------------- a pálpebra de baixo, que sobe quando ele sorri ----------------
const PALPB = () => noite("palpbaixo", "#372a86", 1, 0.06, { lado: THREE.DoubleSide });
/** `y` = altura da beira, em raios do olho (−1 escondida · 0 no meio) */
export const PalpebraBaixo: React.FC<{ r: number; y: number }> = ({ r, y }) => <group rotation={[0, 0, PI]}><group scale={[2.15 * r, 2.15 * r, 1.68 * r]}><group rotation={[Math.asin(Math.max(-0.97, Math.min(0.97, y / 1.07))), 0, 0]}><Q geo={GEO.hemi} m={PALPB()} tr={0} /><mesh geometry={beiraG} material={toonM("#1a1050", "skin")} rotation={[PI / 2, 0, 0]} /></group></group></group>;

// ---------------- só o braço, entrando pela borda ----------------
export const BracoSolto: React.FC<{ a: V3; c: V3; h: string; s: number; lado: 1 | -1; manga: number; costas: V3; abre: number; desce: number; ate: number; passo: number }> = ({ a, c, h, s, lado, manga, costas, abre, desce, ate, passo }) => { const A: V3 = [a[0] / s, a[1] / s, a[2] / s], C: V3 = [c[0] / s, c[1] / s, c[2] / s], tr = new Trilho(A, C, lado, abre, desce), nb = Math.ceil(manga);
  return <group scale={s}><Traco.Provider value={0.0135 * s}><BracoM tr={tr} m={NOI2()} c={C} lado={lado} h={h} k={2.4} r={[0.115, 0.1]} de={Math.max(0, ate - 0.2)} costas={costas} /><MangaCasaco tr={tr} lado={lado} ate={ate} esc={(tr.L * ate) / 0.74} />{nb > 0 ? <MangaTrico key={nb} tr={tr} lado={lado} manga={manga} de={ate} passo={passo} /> : null}</Traco.Provider></group>; };

// ---------------- a barra de lã da noite puxada pela janela ----------------
/** rolo de lã ao longo de `f(0..1)`, em metros */
export const BarraSolta: React.FC<{ f: (v: number) => V3; r?: number }> = ({ f, r = 0.085 }) => { const n = 44, g = useGrade(9, n), P = Array.from({ length: n + 1 }, (_, i) => new THREE.Vector3(...f(i / n))), T = new THREE.Vector3(), N = new THREE.Vector3(1, 0, 0), B = new THREE.Vector3(); let ult = -1;
  g.set((u, v, o) => { const j = Math.round(v * n); if (j !== ult) { ult = j; T.copy(P[Math.min(n, j + 1)]).sub(P[Math.max(0, j - 1)]).normalize(); N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N); } const a = u * 2 * PI, R = r * (0.96 + 0.09 * rnd(j * 7 + Math.round(u * 9) % 9)); o.copy(P[j]).addScaledVector(N, Math.cos(a) * R).addScaledVector(B, Math.sin(a) * R); }); return <Q geo={g.g} m={CARNEIRO()} tr={0} />; };

/** fiapo de noite que se soltou: a mesma vírgula da barra dele */
export const Fiapo5: React.FC<{ p: V3; giro: number; s: number; claro: boolean }> = ({ p, giro, s, claro }) => <Q geo={mechaG(2.2, 5, 7, 0.32)} m={claro ? NOIB() : NOI2()} p={p} r={[0.3, giro * 2, giro]} s={s} tr={0} sh={false} />;
