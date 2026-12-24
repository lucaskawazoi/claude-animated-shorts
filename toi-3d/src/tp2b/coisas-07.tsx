// TP2 · cena 7: a casa que gira (com terra embaixo, cano pingando e o varal dela), o muro atrás do vidro da avó, a planta que vira a cabeça, o sol recortado pela janela e o fio do novelo do avental.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { GEO, Seg, TM, Traco, desenho } from "../v4/malha";

import { G } from "../paint";
import { Caixa, Cano, Copias, P, Torno } from "../pecas/formas";
import { Foco } from "../pecas/cozinha/luz";
import { CasaSolta } from "../cidade/lugares/casa-dele";
import { VaralR } from "../cidade/lugares/casa-coisas";

// ---------------- a casa ----------------
/** em volta de onde ela gira (mundo da cidade). A origem da casa fica 3,75 m à frente deste eixo */
export const EIXO: V3 = [-172, 0, -69.75], RECUA = 3.75;
/** ponto da casa (coordenadas de `casa-dele`) → mundo, com a casa girada de `th` */
export const naCasa = (th: number, [x, y, z]: V3): V3 => { const c = Math.cos(th), s = Math.sin(th), w = z + RECUA; return [EIXO[0] + x * c + w * s, y, EIXO[2] - x * s + w * c]; };
/** mundo → coordenadas da casa */
export const daRua = (th: number, [x, y, z]: V3): V3 => { const c = Math.cos(th), s = Math.sin(th), dx = x - EIXO[0], dz = z - EIXO[2]; return [dx * c - dz * s, y, dx * s + dz * c - RECUA]; };
const cubo = new THREE.BoxGeometry(1, 1, 1), bola = new THREE.IcosahedronGeometry(0.5, 2);
/** torrões presos no fundo e raízes penduradas */
const TORROES = Array.from({ length: 340 }, (_, i) => { const beira = i % 3 !== 0, lado = i % 4, e = rnd(i * 5.7), k = 0.12 + 0.3 * rnd(i * 7.9) ** 2, d = 0.3 * rnd(i * 2.3);
  const x = !beira ? -3.2 + 6.5 * rnd(i * 3.1) : lado === 0 ? 3.36 - d : lado === 1 ? -3.3 + d : -3.3 + 6.7 * rnd(i * 3.1), z = !beira ? -7 + 6.8 * e : lado === 2 ? -0.08 - d : lado === 3 ? -7.2 + d : -7.2 + 7.1 * e;
  return [[x, -0.15 - 0.14 * rnd(i * 4.3), z], [rnd(i) * 3, rnd(i * 2) * 3, rnd(i * 6) * 3], [k * 1.15, 0.62 * k, k], ["#7a5136", "#8a5f3e", "#6a452e", "#94683f"][i % 4]] as [V3, V3, V3, string]; });
const RAIZES = Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, x = [3.3, 3.35, 3.2, 1.2, -0.6, -2.6, 2.4, 3.3, 3.3, 0.2, -1.8, 2.9, 3.4][i], z = [-0.6, -2.2, -4.4, -0.1, -0.15, -0.1, -0.1, -6.2, -3.3, -0.2, -0.1, -7.2, -1.4][i], L = 0.24 + 0.3 * rnd(i * 9); return [[x, -0.12, z], [x + 0.05 * Math.cos(a), -0.14 - L * 0.5, z + 0.06], [x + 0.13 * Math.cos(a), -0.14 - L, z + 0.03 * Math.sin(a)]] as V3[]; });
/** a casa inteira, `sobe` metros acima do chão, girada de `th`; `dentro` = o que anda junto com ela sem sair do chão (ele, empurrando) */
export const CasaGira: React.FC<{ t: number; th: number; sobe?: number; inc?: number; bal?: number; aberta?: number; varal?: boolean; filhos?: React.ReactNode; dentro?: React.ReactNode; acesa?: number }> = ({ t, th, sobe = 0, inc = 0, bal = 0, aberta = 1, varal = true, filhos, dentro, acesa = 0 }) => (<group position={EIXO} rotation={[0, th, 0]}>
  <group position={[0, 0, RECUA]}>{dentro}</group>
  <group position={[0, sobe, 0]} rotation={[-inc * 1.1, 0, inc + 0.012 * bal]}><group position={[0, 0, RECUA]}><CasaSolta t={t} aberta={aberta} acesa={acesa} semCapacho />
    {sobe > 0.02 ? <><Caixa s={[6.66, 0.2, 7.1]} p={[0.03, -0.12, -3.64]} rd={0.09} m="terra" c="#6a452e" /><Copias geo={bola} ms={TORROES} m="terra" />{RAIZES.map((q, i) => <Cano key={i} pts={q} d={0.022 + 0.012 * (i % 3)} m="madeiraCrua" c={i % 2 ? "#a97b4e" : "#8d6340"} />)}
      {/* o cano d'água que veio junto */}<Cano pts={[[1.0, -0.05, -0.35], [1.0, -0.42, -0.35], [1.12, -0.5, -0.25]]} d={0.07} m="metalPintado" c="#9aa3bd" />{[0, 1, 2].map((k) => { const u = (t * 1.5 + k / 3) % 1; return <mesh key={k} geometry={GEO.sphL} position={[1.16, -0.52 - 0.9 * u * u * Math.max(0.3, sobe * 2.4), -0.23]} scale={[0.05, 0.075, 0.05]}><meshBasicMaterial color="#bfe6ff" /></mesh>; })}</> : null}
    {varal ? <VaralR a={[0.7, 2.5, -7.72]} b={[-3.1, 2.42, -7.72]} t={t} sopro={0.4 + 1.6 * Math.abs(bal)} lado={-1} pecas={[{ z: 0.16, k: "avental", c: "#e8574c" }, { z: 0.4, k: "meia", c: "#ffd23f" }, { z: 0.62, k: "camisa", c: "#8fd3ff" }, { z: 0.85, k: "pijama", c: "#57b06a" }] as any} /> : null}
    {filhos}</group></group></group>);

// ---------------- o muro na janela ----------------
const TIJ = (() => { const L: [V3, V3, V3, string][] = []; for (let l = 0; l < 27; l++) for (let c = 0; c < 19; c++) { const k = l * 19 + c; L.push([[-2.3 + c * 0.25 + (l % 2) * 0.125, -1.15 + l * 0.087, 0.012 * rnd(k * 3)], [0, 0, 0.012 * (rnd(k) - 0.5)], [0.235, 0.073, 0.07], ["#8d4a3e", "#9a5444", "#7f4038", "#a35d49", "#74403c"][Math.floor(rnd(k * 7) * 4.99)]]); } return L; })();
/** muro de tijolo, 4,6 × 2,3 m, no plano z = 0; a hera teima numa ponta */
export const MuroJanela: React.FC<{ p: V3 }> = ({ p }) => (<group position={p}><P geo={cubo} s={[4.8, 2.5, 0.06]} p={[0, 0, -0.03]} m="concreto" c="#6d5a58" /><Copias geo={cubo} ms={TIJ} m="tijolo" />
  {Array.from({ length: 15 }, (_, i) => <TM key={i} geo={GEO.sphL} c={["#4f8f57", "#6bab63"][i % 2]} p={[-0.42 + 0.05 * i + 0.05 * Math.sin(i * 2), 0.62 - 0.035 * i - 0.05 * rnd(i), 0.06]} r={[0.3, 0.3 * Math.sin(i), i]} s={[0.085, 0.07, 0.03]} noOl />)}</group>);

// ---------------- a planta ----------------
/** broto num pote de requeijão. `vira` −1 = para dentro (a lâmpada) … 1 = para a janela (o sol); `abre` 0..1 = o botão abre */
export const Planta7: React.FC<{ p: V3; vira: number; t: number; s?: number; abre?: number; ry?: number }> = ({ p, vira, t, s = 1, abre = 0, ry = 0 }) => { const n = 7, L = 0.034, pts: V3[] = [[0, 0.075, 0]], v = vira + 0.03 * Math.sin(t * 2.1); let a = 0; for (let i = 0; i < n; i++) { a += -v * 0.2; const q = pts[i]; pts.push([q[0] + 0.004 * Math.sin(i * 1.7), q[1] + L * Math.cos(a), q[2] + L * Math.sin(a)]); }
  const T = pts[n], ang = a * 1.12;
  return (<group position={p} scale={s} rotation={[0, ry, 0]}><Torno pts={[[0, 0], [0.036, 0], [0.047, 0.082], [0.05, 0.086], [0.045, 0.088], [0.04, 0.07], [0, 0.07]]} m="vidro" c="#dff1ff" /><Torno pts={[[0.0365, 0.004], [0.0455, 0.06], [0.0458, 0.062]]} m="plastico" c="#ff8a5a" /><P geo={bola} s={[0.082, 0.022, 0.082]} p={[0, 0.069, 0]} m="terra" c="#5f412d" />
    <Traco.Provider value={0.0022}>{pts.slice(1).map((q, i) => <Seg key={i} a={pts[i]} b={q} r={0.0052 - 0.0003 * i} c="#6cab4c" />)}
      {[2, 3, 4, 5].map((i, k) => { const q = pts[i], d = k % 2 ? 1 : -1; return <group key={i} position={q} rotation={[-v * 0.5, d * 0.5, d * (0.9 - 0.25 * vira) + 0.05 * Math.sin(t * 1.9 + i)]}><TM geo={GEO.sphM} c={k % 2 ? "#7cc25c" : "#5fae52"} p={[0, 0.036, 0]} s={[0.034, 0.075, 0.009]} ol={0.8} /><TM geo={GEO.capo} c="#b9e08c" p={[0, 0.034, 0.0052]} s={[0.003, 0.05, 0.002]} noOl /></group>; })}
      <group position={T} rotation={[ang, 0, 0]}><TM geo={GEO.sphM} c="#6cab4c" p={[0, 0.006, 0]} s={[0.03, 0.026, 0.03]} />{Array.from({ length: 9 }, (_, i) => <group key={i} rotation={[0, (i / 9) * 2 * PI, 0]}><group position={[0, 0.012, 0.008]} rotation={[mix(0.12, 1.25, abre), 0, 0]}><TM geo={GEO.sphM} c={i % 2 ? "#ffcf3a" : "#ffb52e"} p={[0, 0.022, 0]} s={[0.018, 0.046, 0.007]} ol={0.7} /></group></group>)}<TM geo={GEO.sphM} c="#a8602c" p={[0, 0.018, 0]} s={[0.026 * abre + 0.004, 0.016, 0.026 * abre + 0.004]} noOl /></group></Traco.Provider></group>); };

// ---------------- o sol pela janela ----------------
let VT: THREE.DataTexture | null = null;
/** molde: duas folhas de vidro com travessa e a sombra da planta num canto */
const vidros = () => { if (VT) return VT; const n = 192, D = new Uint16Array(n * n * 4), H = THREE.DataUtils.toHalfFloat, ls = (a: number, b: number, x: number) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); }; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * 2 - 1, y = ((j + 0.5) / n) * 2 - 1; let v = (1 - ls(0.8, 0.86, Math.abs(x))) * (1 - ls(0.49, 0.55, Math.abs(y))) * ls(0.025, 0.06, Math.abs(x)) * ls(0.02, 0.05, Math.abs(y - 0.12)); for (const [a, b, r] of [[-0.6, -0.4, 0.09], [-0.5, -0.32, 0.07], [-0.64, -0.24, 0.05], [-0.52, -0.5, 0.05]]) v *= 1 - 0.8 * (1 - ls(0.6 * r, r, Math.hypot(x - a, y - b))); const h = H(v), o = (j * n + i) * 4; D[o] = D[o + 1] = D[o + 2] = h; D[o + 3] = H(1); } VT = new THREE.DataTexture(D, n, n, THREE.RGBAFormat, THREE.HalfFloatType); VT.minFilter = VT.magFilter = THREE.LinearFilter; VT.needsUpdate = true; return VT; };
/** a mancha de sol: sai de fora, passa pela janela `w` e cai em `alvo`. O feixe na poeira vem junto */
export const SolJanela: React.FC<{ w: V3; alvo: V3; i: number; meia?: number; feixe?: number; c?: string }> = ({ w, alvo, i, meia = 1, feixe = 0.12, c = "#ffdf9a" }) => { const d: V3 = [w[0] - alvo[0], w[1] - alvo[1], w[2] - alvo[2]], n = Math.hypot(...d), D = 6, u = d.map((x) => x / n) as V3, p: V3 = [w[0] + u[0] * D, w[1] + u[1] * D, w[2] + u[2] * D], ang = Math.atan(meia / D);
  return (<><Foco p={p} alvo={alvo} c={c} i={i} ang={ang * 1.35} pen={0.02} dec={0} tam={0.08} perto={D + 0.12} longe={D + n + 2.5} tela={vidros()} />{feixe > 0.004 ? <Feixe w={w} alvo={alvo} meia={meia} k={feixe} /> : null}</>); };
/** o corpo de luz entre o vidro e a mancha: seis lâminas somadas, mais fortes perto do vidro */
const Feixe: React.FC<{ w: V3; alvo: V3; meia: number; k: number }> = ({ w, alvo, meia, k }) => { const g = (() => { const A = new THREE.Vector3(...w), B = new THREE.Vector3(...alvo), d = B.clone().sub(A), n = d.length(), f = d.clone().normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f), C: number[] = [], K: number[] = [], I: number[] = []; const s1 = meia * 0.8, s2 = s1 * (1 + n / 6), h1 = meia * 0.5, h2 = h1 * (1 + n / 6); for (let i = 0; i < 9; i++) { const v = i < 5 ? (i / 4) * 2 - 1 : 0, y = i < 5 ? 0 : ((i - 5) / 3) * 2 - 1, k0 = C.length / 3; const pt = (e: number, sx: number, sy: number) => A.clone().addScaledVector(f, n * e).addScaledVector(r, sx).addScaledVector(u, sy); const q = i < 5 ? [pt(0, v * s1, -h1), pt(0, v * s1, h1), pt(1, v * s2, -h2), pt(1, v * s2, h2)] : [pt(0, -s1, y * h1), pt(0, s1, y * h1), pt(1, -s2, y * h2), pt(1, s2, y * h2)]; q.forEach((x, j) => { C.push(x.x, x.y, x.z); const e = j < 2 ? 1 : 0.12; K.push(e, e * 0.86, e * 0.56); }); I.push(k0, k0 + 1, k0 + 2, k0 + 1, k0 + 3, k0 + 2); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(C, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); return g; })();
  return <mesh geometry={g} renderOrder={7} frustumCulled={false}><meshBasicMaterial vertexColors transparent opacity={k * 0.32} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} fog={false} toneMapped={false} /></mesh>; };

// ---------------- o cobertor na janela ----------------
const cobT = () => { const t = desenho("c07-cobertor", 1, 1, 512, (g: G) => { g.fillStyle = "#4a5ac4"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = -0.5 + (i + 0.5 + (j % 2) * 0.5) / 6, y = -0.5 + (j + 0.5) / 6; g.fillStyle = "#fff0cf"; for (const d of [0, -1]) { g.beginPath(); g.arc(x + d, y, 0.026 + 0.004 * ((i * 3 + j) % 3), 0, 2 * PI); g.fill(); } } g.fillStyle = "rgba(255,255,255,0.05)"; for (let i = 0; i < 60; i++) g.fillRect(-0.5, -0.5 + i / 60, 1, 0.004); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
/** cobertor de bolinha pendurado: `h` = altura solta, `ond` = quanto ondula. Plano local: cima em y = 0, cai para baixo, frente +z */
export const Cobertor7: React.FC<{ p: V3; ry?: number; w?: number; h?: number; t: number; ond?: number; junta?: number }> = ({ p, ry = 0, w = 1.5, h = 1.55, t, ond = 1, junta = 0 }) => { const geo = React.useMemo(() => new THREE.PlaneGeometry(1, 1, 36, 26), []), a = geo.attributes.position as THREE.BufferAttribute, uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let j = 0; j <= 26; j++) for (let i = 0; i <= 36; i++) { const u = i / 36, v = j / 26, k = j * 37 + i, dob = 0.035 * Math.sin(u * 26 + 1.3 * Math.sin(v * 3)) * (0.35 + v) + 0.02 * ond * v * Math.sin(t * 3.1 + u * 5 + v * 4), cai = 0.05 * Math.sin(u * PI * 3) ** 2 * (1 - v) * (1 - junta); a.setXYZ(k, (u - 0.5) * w * (1 - 0.06 * v) * (1 - junta * 0.3), -v * h * (1 - 0.45 * junta) - cai, dob + 0.03 + junta * 0.12 * Math.sin(v * PI * 3)); uv.setXY(k, u * w * 1.9, -v * h * 1.9); } a.needsUpdate = true; geo.computeVertexNormals(); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
  return <P geo={geo} p={p} r={[0, ry, 0]} m="algodao" c="#ffffff" o={{ map: cobT(), lado: THREE.DoubleSide } as any} />; };

/** novelo dourado que espia do bolso */
export const NoveloBolso: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (<group position={p} scale={s} rotation={[0.3, 0.2, 0.1 * Math.sin(t * 6)]}><Traco.Provider value={0.003}><TM geo={GEO.sphM} c="#ffb52e" s={0.1} />{[0, 0.6, 1.2, 1.9, 2.5].map((a, i) => <TM key={i} geo={GEO.tor} c={i % 2 ? "#ffd76a" : "#f29a1f"} r={[a, a * 1.7, 0]} s={0.103} noOl />)}</Traco.Provider></group>);

