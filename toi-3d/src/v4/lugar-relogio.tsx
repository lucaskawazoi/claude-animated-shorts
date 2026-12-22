// Dentro do relógio da torre (cenas 8 e 17): rodas dentadas, mostrador contra a luz visto de dentro (números ao contrário).
import React from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G } from "../paint";
import { PI, V3, rnd } from "./num";
import { GEO, Seg, TM, Traco, desenho, inkM, toonM } from "./malha";
import { Cx } from "./mundo";
import { Facho } from "./cabine";
import { Ciscos } from "./efeitos";
import { Ponteiros, pintaMostrador } from "./coisas-l1";

const rodas = new Map<string, THREE.BufferGeometry>();
const rodaG = (n: number, f: number, e: number, falta = -1) => { const k = `${n}|${f}|${e}|${falta}`; let g = rodas.get(k); if (!g) { const s = new THREE.Shape(), b = 0.84, q = (PI * 2) / n;
  for (let i = 0; i < n; i++) { const a = i * q, P = (r: number, x: number): [number, number] => [Math.cos(a + x * q) * r, Math.sin(a + x * q) * r]; if (!i) s.moveTo(...P(b, -0.5)); if (i === falta) s.lineTo(...P(b, 0)); else { s.lineTo(...P(b, -0.27)); s.lineTo(...P(1, -0.15)); s.lineTo(...P(1, 0.15)); s.lineTo(...P(b, 0.27)); } s.lineTo(...P(b, 0.5)); }
  s.closePath(); for (let i = 0; i < f; i++) { const a = (i / f) * PI * 2, h = new THREE.Path(); h.setFromPoints(Array.from({ length: 40 }, (_, j) => new THREE.Vector2(Math.cos(a) * 0.46 + 0.17 * Math.cos(-j * PI / 20), Math.sin(a) * 0.46 + 0.17 * Math.sin(-j * PI / 20)))); s.holes.push(h); }
  g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); g.translate(0, 0, -e / 2); rodas.set(k, g); } return g; };
/** roda dentada de raio 1 no plano xy, eixo com botão */
/** casca do contorno: a mesma forma com as quinas soldadas (com quina viva o traço abre em lascas) */
const cascas = new Map<THREE.BufferGeometry, THREE.BufferGeometry>();
const casca = (g: THREE.BufferGeometry) => { let c = cascas.get(g); if (!c) { c = new THREE.BufferGeometry(); c.setAttribute("position", g.attributes.position.clone()); c = mergeVertices(c, 1e-4); c.computeVertexNormals();
  // a normal do canto soldado vem quase toda do tampo e o traço ia para um lado qualquer (riscos pretos na frente da peça): só a parte no plano da peça vale.
  // Triângulo fininho do tampo da frente (altura < 0,06) vira do avesso quando o traço engorda: sai da casca (ali ele nunca aparece mesmo).
  const p = c.attributes.position as THREE.BufferAttribute, n = c.attributes.normal as THREE.BufferAttribute, ix = c.index!, fica: number[] = [], P = [0, 1, 2].map(() => new THREE.Vector3()), N = new THREE.Vector3();
  for (let q = 0; q < n.count; q++) { N.fromBufferAttribute(n, q).setZ(0).normalize(); n.setXYZ(q, N.x, N.y, N.z); }
  for (let i = 0; i < ix.count; i += 3) { P.forEach((v, k) => v.fromBufferAttribute(p, ix.getX(i + k))); N.subVectors(P[1], P[0]).cross(P[2].clone().sub(P[0])); if (N.z < 0.95 * N.length() || N.z / Math.max(P[0].distanceTo(P[1]), P[1].distanceTo(P[2]), P[2].distanceTo(P[0])) > 0.06) fica.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)); }
  c.setIndex(fica); cascas.set(g, c); } return c; };
const Peca: React.FC<{ geo: THREE.BufferGeometry; c: string; ol?: number; map?: THREE.Texture }> = ({ geo, c, ol = 1, map }) => { const w = React.useContext(Traco); return <><mesh geometry={geo} material={toonM(c, "body", map)} castShadow receiveShadow /><mesh geometry={casca(geo)} material={inkM(w * ol)} /></>; };
/** latão gravado (multiplica a cor da roda): anéis, risquinhos de minuto, moldura nos furos e rebites */
const gravT = (f: number) => { const t = desenho(`latao-gravado-${f}`, 2.04, 2.04, 1000, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, c = "#e09a3c", an = (x: number, y: number, r: number, w: number) => { g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
  g.fillStyle = "#ffffff"; g.fillRect(-1.1, -1.1, 2.2, 2.2); for (let k = 0; k < 6; k++) { const a = (k / 6) * PI * 2 + 0.2; g.fillStyle = "rgba(224,140,50,0.16)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.7, a, a + 0.42); g.closePath(); g.fill(); }
  g.strokeStyle = g.fillStyle = c; g.lineCap = "round"; an(0, 0, 0.71, 0.013); an(0, 0, 0.69, 0.005); an(0, 0, 0.235, 0.012); an(0, 0, 0.215, 0.004);
  for (let i = 0; i < 96; i++) { const a = (i / 96) * PI * 2, b = i % 8 === 0; g.lineWidth = b ? 0.011 : 0.006; g.beginPath(); g.moveTo(Math.cos(a) * 0.735, Math.sin(a) * 0.735); g.lineTo(Math.cos(a) * (b ? 0.79 : 0.76), Math.sin(a) * (b ? 0.79 : 0.76)); g.stroke(); }
  for (let i = 0; i < f; i++) { const a = -(i / f) * PI * 2, m = a - PI / f; an(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.2, 0.008); for (const [r, q] of [[0.6, 0.016], [0.34, 0.011]]) { g.beginPath(); g.arc(Math.cos(m) * r, Math.sin(m) * r, q, 0, 7); g.fill(); }
    g.lineWidth = 0.007; g.save(); g.translate(Math.cos(m) * 0.48, Math.sin(m) * 0.48); g.rotate(m); g.beginPath(); g.moveTo(-0.08, 0); g.bezierCurveTo(-0.03, -0.07, 0.03, -0.07, 0.08, 0); g.bezierCurveTo(0.03, 0.07, -0.03, 0.07, -0.08, 0); g.stroke(); g.restore(); } });
  t.repeat.set(1 / 2.04, 1 / 2.04); t.offset.set(0.5, 0.5); return t; };
export const Roda: React.FC<{ p?: V3; r?: V3; s?: number; n?: number; furos?: number; e?: number; giro?: number; c?: string; cE?: string; ol?: number; /** índice do dente que falta (ponha o seu com DenteSolto) */ falta?: number; /** nós que giram junto, em raio 1 */ children?: React.ReactNode }> = ({ p, r, s = 1, n = 14, furos = 5, e = 0.22, giro = 0, c = "#f0b93a", cE = "#c98a2a", ol = 1, falta = -1, children }) => (<Traco.Provider value={0.022 * s}><group position={p} rotation={r} scale={s}><group rotation={[0, 0, giro]}><Peca geo={rodaG(n, furos, e, falta)} c={c} ol={ol} map={furos ? gravT(furos) : undefined} />{children}</group><TM geo={GEO.cyl} c={cE} r={[PI / 2, 0, 0]} s={[0.32, e * 1.5, 0.32]} ol={ol} /></group></Traco.Provider>);

const paredeM = new THREE.MeshBasicMaterial({ color: "#2c2146", side: THREE.DoubleSide }), aroM = new THREE.MeshBasicMaterial({ color: "#6b4a2e" });
let vidroM: THREE.MeshBasicMaterial | undefined;
const vidro = () => (vidroM ??= new THREE.MeshBasicMaterial({ map: desenho("mostrador-contraluz2", 2.02, 2.02, 1000, (g) => { const k = g.createRadialGradient(0, 0, 0.5, 0, 0, 0.74); k.addColorStop(0, "rgba(255,238,190,0.05)"); k.addColorStop(1, "rgba(255,238,190,0.78)"); pintaMostrador(g, k as any); }), transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
/** o mostrador visto de DENTRO (câmera olhando para +z): vidro claro, números ao contrário, parede escura em volta. `p` = centro, `r` = raio */
export const MostradorDentro: React.FC<{ p: V3; r: number; h: number; m: number; semParede?: boolean; children?: React.ReactNode }> = ({ p, r, h, m, semParede, children }) => (<group position={p} scale={r}>
  {semParede ? null : <mesh material={paredeM}><ringGeometry args={[1, 7, 72]} /></mesh>}<mesh material={aroM} position={[0, 0, -0.03]}><torusGeometry args={[1.0, 0.055, 12, 72]} /></mesh>
  <mesh material={vidro()} position={[0, 0, 0.02]} renderOrder={3}><planeGeometry args={[2.02, 2.02]} /></mesh><Ponteiros h={h} m={m} z={0.05} c="#2a1c40" />{children}</group>);


// ================================================================ a máquina por dentro na escala DELE (cena 17): 1 unidade = 1 m de um mundo em que ele tem 1,38 m
// câmera em +z olhando para −z. Chão de tábua em y 0 (z −10 → −1), parede do mostrador em z −12, furinho embaixo à esquerda.
const X = (g: G) => g as unknown as CanvasRenderingContext2D;
export const MOSTR: V3 = [0, 19.5, -11.95], MOSTR_R = 12, FURINHO: V3 = [-5.4, 3, -12], FURINHO_R = 1.7;
const dentes = new Map<string, THREE.BufferGeometry>();
const denteG = (n: number, e: number) => { const k = `${n}|${e}`; let g = dentes.get(k); if (!g) { const s = new THREE.Shape(), b = 0.84, q = (PI * 2) / n, P = (r: number, x: number): [number, number] => [Math.sin(x * q) * r, Math.cos(x * q) * r - b]; s.moveTo(...P(b - 0.03, -0.3)); s.lineTo(...P(1, -0.15)); s.lineTo(...P(1, 0.15)); s.lineTo(...P(b - 0.03, 0.3)); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); g.translate(0, 0, -e / 2); dentes.set(k, g); } return g; };
/** o dente que falta numa Roda (use como filho dela, com o mesmo n e e): `torto` em rad para a esquerda de quem olha */
export const DenteSolto: React.FC<{ n: number; e: number; i: number; torto?: number; c?: string; /** 0 = normal, + estica */ sq?: number; ol?: number; /** nós presos no dente: base em y 0, ponta em y 0,16, frente em z e/2 */ children?: React.ReactNode }> = ({ n, e, i, torto = 0, c = "#f0b93a", sq = 0, ol = 1, children }) => <group rotation={[0, 0, (i * PI * 2) / n - PI / 2]}><group position={[0, 0.84, 0]} rotation={[0, 0, torto]} scale={[1 - sq, 1 + sq, 1]}><Peca geo={denteG(n, e)} c={c} ol={ol} />{children}</group></group>;

let _pg: THREE.BufferGeometry | undefined;
const paredeG = () => (_pg ??= (() => { const s = new THREE.Shape(); s.moveTo(-40, -14); s.lineTo(40, -14); s.lineTo(40, 44); s.lineTo(-40, 44); s.closePath(); for (const [x, y, r] of [[MOSTR[0], MOSTR[1], MOSTR_R], [FURINHO[0], FURINHO[1], FURINHO_R]]) { const h = new THREE.Path(); h.absarc(x, y, r, 0, PI * 2, true); s.holes.push(h); }
  const g = new THREE.ShapeGeometry(s, 48), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 40) / 80, (p.getY(i) + 14) / 58); return g; })());
const paredeT = () => desenho("parede-maquina", 80, 58, 25, (g0) => { const g = X(g0), Y = (y: number) => 15 - y; g.lineCap = "round";
  for (let i = 0; i < 25; i++) { const x = -40 + i * 3.2; g.fillStyle = ["#5a3a70", "#4f3264", "#603f78"][i % 3]; g.fillRect(x, -29, 3.25, 58); g.fillStyle = "#2f1d44"; g.fillRect(x - 0.08, -29, 0.16, 58); g.strokeStyle = "rgba(47,29,68,0.5)"; g.lineWidth = 0.08;
    for (let k = 0; k < 5; k++) { const a = x + 0.5 + rnd(i * 9 + k) * 2.2, y0 = -29 + rnd(i * 5 + k * 3) * 52; g.beginPath(); g.moveTo(a, y0); g.bezierCurveTo(a + 0.3, y0 + 2, a - 0.3, y0 + 4, a + 0.1, y0 + 5 + 4 * rnd(i + k)); g.stroke(); }
    g.fillStyle = "#2f1d44"; for (const y of [-27, -12.4, 1.6, 12.6, 27]) { g.beginPath(); g.arc(x + 0.5, y, 0.13, 0, 7); g.arc(x + 2.7, y, 0.13, 0, 7); g.fill(); } }
  for (const [x, y, r, q, o] of [[0, Y(MOSTR[1]), 12, 23, 0.85], [FURINHO[0], Y(FURINHO[1]), 1.7, 5.4, 0.9]]) { const h = g.createRadialGradient(x, y, r, x, y, q); h.addColorStop(0, `rgba(255,196,96,${o})`); h.addColorStop(0.4, `rgba(255,160,90,${o * 0.4})`); h.addColorStop(1, "rgba(255,150,90,0)"); g.fillStyle = h; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }
  // doze risquinhos: alguém contou os anos aqui; um coração riscado; teia no canto
  g.strokeStyle = "#ffdf9a"; g.lineWidth = 0.13; for (let k = 0; k < 12; k++) { const x = 0.2 + (k % 5) * 0.42 + Math.floor(k / 5) * 2.5; g.beginPath(); if (k % 5 === 4) { g.moveTo(x - 1.95, Y(3.35)); g.lineTo(x - 0.2, Y(4.45)); } else { g.moveTo(x, Y(3.3)); g.lineTo(x + 0.08, Y(4.5)); } g.stroke(); }
  g.beginPath(); g.moveTo(-10.6, Y(4.2)); g.bezierCurveTo(-11.6, Y(5.6), -12.6, Y(4.4), -10.6, Y(3)); g.bezierCurveTo(-8.6, Y(4.4), -9.6, Y(5.6), -10.6, Y(4.2)); g.stroke();
  g.strokeStyle = "rgba(255,244,226,0.55)"; g.lineWidth = 0.06; for (let k = 0; k < 6; k++) { const a = 0.1 + k * 0.27; g.beginPath(); g.moveTo(-19.2, Y(9.5)); g.lineTo(-19.2 + 5 * Math.cos(a), Y(9.5) + 5 * Math.sin(a)); g.stroke(); } for (let r = 1; r < 5; r++) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = 0.1 + k * 0.27; g.lineTo(-19.2 + r * Math.cos(a), Y(9.5) + r * Math.sin(a)); } g.stroke(); } });
const tabuaT = () => desenho("tabua-maquina", 46, 9, 40, (g0) => { const g = X(g0); for (let i = 0; i < 6; i++) { g.fillStyle = ["#a8683c", "#9c5f36", "#b27142"][i % 3]; g.fillRect(-23, -4.5 + i * 1.5, 46, 1.52); g.fillStyle = "#5b3322"; g.fillRect(-23, -4.5 + i * 1.5 - 0.03, 46, 0.06); g.strokeStyle = "rgba(91,51,34,0.4)"; g.lineWidth = 0.035; for (let k = 0; k < 12; k++) { const x = -23 + rnd(i * 7 + k) * 42, y = -4.2 + i * 1.5 + rnd(k * 3 + i); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 1, y + 0.12, x + 2, y - 0.12, x + 3 + rnd(k) * 2, y); g.stroke(); } for (let k = 0; k < 4; k++) { const x = -23 + rnd(i * 11 + k * 5) * 46; g.fillStyle = "#5b3322"; g.fillRect(x, -4.5 + i * 1.5, 0.05, 1.5); } } });
/** o mostrador que o sol desenha no chão: dourado, números ao contrário */
const solChaoT = () => desenho("sol-no-chao", 2.1, 2.1, 480, (g0) => { const g = X(g0); g.fillStyle = "#ffca62"; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.scale(-1, 1); g.fillStyle = g.strokeStyle = "#7c3d10"; g.lineCap = "round"; for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2, b = i % 5 === 0; g.lineWidth = b ? 0.035 : 0.014; g.beginPath(); g.moveTo(Math.sin(a) * 0.95, -Math.cos(a) * 0.95); g.lineTo(Math.sin(a) * (b ? 0.85 : 0.9), -Math.cos(a) * (b ? 0.85 : 0.9)); g.stroke(); } for (let n = 1; n < 13; n++) { const a = (n / 12) * PI * 2; g.save(); g.translate(Math.sin(a) * 0.7, -Math.cos(a) * 0.7 + 0.075); g.scale(0.01, 0.01); g.font = `800 ${n % 3 ? 19 : 25}px Baloo`; g.textAlign = "center"; g.fillText(String(n), 0, 0); g.restore(); } });
let _sc: THREE.MeshBasicMaterial | undefined; const solChaoM = () => (_sc ??= new THREE.MeshBasicMaterial({ map: solChaoT(), transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false }));
const ceuM = new THREE.MeshBasicMaterial({ color: "#fff0c2", toneMapped: false, fog: false });
//             id   x     y     z    raio  n  sentido cor       eixo
const PECAS: [string, number, number, number, number, number, number, string, string][] = [
  ["A", -14.6, 10.5, -8.6, 6.5, 18, 1, "#e9a93a", "#a8642c"], ["F", -10.4, 20.5, -9.9, 3.4, 12, -1, "#c98a5a", "#7a4a2e"], ["G", -18.5, 21, -9.2, 5, 14, -1, "#d9783a", "#8a4420"],
  ["C", 15.2, 8, -8.4, 7, 20, -1, "#e0803a", "#8f4a22"], ["D", 10.4, 18.6, -9.8, 4, 12, 1, "#ffcf5a", "#b87a24"], ["E", 18.5, 20, -9.2, 5, 16, 1, "#e9a93a", "#a8642c"], ["B", -13, -2.4, -7.6, 4.4, 14, -1, "#ffcf5a", "#b87a24"]];
/** A máquina do relógio por dentro. `giro` = quanto a máquina andou (metros na borda); `sem` = letras das rodas a tirar do quadro (A F G C D E B, P pêndulo, K correntes); `furo` = luz do furinho 0..1 */
export const Interior17: React.FC<{ t: number; giro: number; h?: number; m?: number; sem?: string; furo?: number; children?: React.ReactNode }> = ({ t, giro, h = 11, m = 50, sem = "", furo = 1, children }) => { const tem = (k: string) => !sem.includes(k), pe = 0.13 * Math.sin(t * 2.45); return (<group>
  <mesh geometry={paredeG()} material={toonM("#ffffff", "soft", paredeT())} position={[0, 0, -12]} receiveShadow />
  <mesh material={ceuM} position={[MOSTR[0], MOSTR[1], -13.4]}><circleGeometry args={[13, 48]} /></mesh><mesh position={[FURINHO[0], FURINHO[1], -16]}><circleGeometry args={[3.4, 40]} /><meshBasicMaterial color={furo > 0.5 ? "#fff6d6" : "#8a5a78"} fog={false} toneMapped={false} /></mesh>
  <mesh position={FURINHO} material={toonM("#8a5636")}><torusGeometry args={[FURINHO_R + 0.06, 0.16, 12, 56]} /></mesh>
  <group position={MOSTR} rotation={[0, PI, 0]}><MostradorDentro p={[0, 0, 0]} r={MOSTR_R} h={h} m={m} semParede /></group>
  {PECAS.map(([id, x, y, z, R, n, sg, c, e]) => tem(id) ? <Roda key={id} p={[x, y, z]} s={R} n={n} e={0.14} giro={(sg * giro) / R + x} c={c} cE={e} ol={0.5} /> : null)}
  {tem("P") ? <group position={[5.2, 31, -10.6]} rotation={[0, 0, pe]}><Seg a={[0, 0, 0]} b={[0, -21, 0]} r={0.16} c="#8a5636" /><TM geo={GEO.cyl} c="#ffd76a" p={[0, -22.4, 0]} r={[PI / 2, 0, 0]} s={[4.2, 0.5, 4.2]} ol={4} /><TM geo={GEO.cyl} c="#e9a93a" p={[0, -22.4, 0.1]} r={[PI / 2, 0, 0]} s={[2.6, 0.5, 2.6]} ol={3} /></group> : null}
  {tem("K") ? ([[-7.6, 30, 11.5], [8.4, 30, 15]] as const).map(([x, y0, y1], i) => <group key={i} position={[x, 0, -9.2]}><Seg a={[0, y0, 0]} b={[0, y1 + 1.2 * Math.sin(giro * 0.12 + i), 0]} r={0.09} c="#b98a5a" /><TM geo={GEO.capo} c="#c98a5a" p={[0, y1 - 1.3 + 1.2 * Math.sin(giro * 0.12 + i), 0]} s={[1.5, 1.5, 1.5]} ol={4} /></group>) : null}
  <Cx s={[46, 0.9, 9]} p={[0, -0.47, -5.5]} c="#8a5636" rd={0.08} ol={2} /><mesh material={toonM("#ffffff", "soft", tabuaT())} position={[0, -0.015, -5.5]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[45.8, 8.8, 9, 2]} /></mesh>
  <mesh material={solChaoM()} position={[1.6, 0.0, -4.9]} rotation={[-PI / 2, 0, 0.12]} scale={[7.4, 3.5, 1]} renderOrder={1}><planeGeometry args={[2.1, 2.1]} /></mesh>
  <Facho a={[-3, 23, -11.4]} b={[-6.5, -0.5, -1.5]} r={3} op={0.12} c="#ffe08a" semPe /><Facho a={[4, 21, -11.4]} b={[4.5, -0.5, -1.5]} r={3.4} op={0.12} c="#ffe08a" semPe />
  <Ciscos p={[0, 8, -5]} s={[26, 16, 9]} t={t} n={90} k={0.13} c="#ffe49a" op={0.85} />{children}</group>); };

// ---------------------------------------------------------------- roda-gigante, gôndola, parafuso
export const RG: V3 = [1.5, 7.9, -4.4], RG_R = 7, RG_N = 16, RG_P = 5.7;
/** pino da gôndola no ângulo `a` (rad, 0 = direita, subindo) */
export const pino = (a: number): V3 => [RG[0] + RG_P * Math.cos(a), RG[1] + RG_P * Math.sin(a), RG[2] + 1.1];
const LONA = ["#ff5f7a", "#2f9df0", "#22b07d", "#ff9d2e", "#8a5bea", "#ffcf3a", "#ff7ab8", "#3cc3c9"];
/** gôndola de lona pendurada no pino (origem); assento em y −1,8 */
export const Gondola: React.FC<{ p: V3; bal?: number; c?: string; children?: React.ReactNode }> = ({ p, bal = 0, c = LONA[0], children }) => (<group position={p} rotation={[0, 0, bal]}>
  <TM geo={GEO.capo} c="#8a5636" r={[0, 0, PI / 2]} s={[0.13, 0.75, 0.13]} />{[-1, 1].map((s) => <Seg key={s} a={[s * 0.68, 0, 0]} b={[s * 0.68, -1.75, 0]} r={0.05} c="#ffe9a8" />)}
  <TM geo={GEO.hemi} c={c} p={[0, 0.02, 0]} s={[1.9, 0.72, 1.2]} /><TM geo={GEO.sph} c="#fff6d6" p={[0, 0.42, 0]} s={0.2} />{[-0.62, -0.21, 0.21, 0.62].map((x) => <TM key={x} geo={GEO.sph} c="#fff6d6" p={[x, 0.0, 0.5 - 0.35 * x * x]} s={[0.3, 0.26, 0.12]} />)}
  <Cx s={[1.5, 0.16, 0.76]} p={[0, -1.88, 0.05]} c={c} rd={0.06} /><Cx s={[1.5, 0.66, 0.14]} p={[0, -1.5, -0.3]} c={c} rd={0.06} />{children}</group>);
/** parafuso de fenda em pé: cabeça em cima, `s` = altura */
export const Parafuso: React.FC<{ p?: V3; r?: V3; s?: number; giro?: number; c?: string }> = ({ p, r, s = 1, giro = 0, c = "#cfd6ea" }) => <group position={p} rotation={r} scale={s}><group rotation={[0, giro, 0]}><TM geo={GEO.cyl} c={c} p={[0, 0.88, 0]} s={[0.56, 0.22, 0.56]} /><Cx s={[0.5, 0.05, 0.1]} p={[0, 0.985, 0]} c="#5a628a" rd={0.01} noOl /><TM geo={GEO.cyl} c="#aab3cf" p={[0, 0.42, 0]} s={[0.26, 0.8, 0.26]} />{[0.12, 0.27, 0.42, 0.57, 0.72].map((y) => <TM key={y} geo={GEO.torF} c={c} p={[0, y, 0]} r={[PI / 2 + 0.16, 0, 0]} s={[0.3, 0.3, 0.5]} ol={0.6} />)}</group></group>;
let _cl: THREE.MeshBasicMaterial | undefined;
/** claridade redonda de uma lâmpada (plano de 1,3) */
const clarM = () => (_cl ??= new THREE.MeshBasicMaterial({ map: desenho("claridade", 1, 1, 128, (g0) => { const g = X(g0), k = g.createRadialGradient(0, 0, 0.1, 0, 0, 0.5); k.addColorStop(0, "rgba(255,240,170,0.75)"); k.addColorStop(1, "rgba(255,240,170,0)"); g.fillStyle = k; g.fillRect(-0.5, -0.5, 1, 1); }), transparent: true, depthWrite: false, toneMapped: false }));
/** a engrenagem que vira roda-gigante: 8 gôndolas, lâmpadas piscando nos dentes; `ang` = ângulo da gôndola 0; `bal(i)` = balanço; `quem(i)` = passageiro (no referencial da gôndola) */
export const RodaGigante: React.FC<{ t: number; ang: number; bal?: (i: number) => number; quem?: (i: number) => React.ReactNode; n?: number }> = ({ t, ang, bal, quem, n = 8 }) => (<group><Roda p={RG} s={RG_R} n={RG_N} e={0.13} giro={ang} c="#ffc93f" cE="#c9682a" furos={6} ol={0.42} />
  {Array.from({ length: RG_N }, (_, i) => { const a = ang + ((i + 0.5) / RG_N) * PI * 2, on = (Math.floor(t * 7) + i) % 2 === 0; return <group key={i} position={[RG[0] + 5.45 * Math.cos(a), RG[1] + 5.45 * Math.sin(a), RG[2] + 0.62]}><TM geo={GEO.cyl} c="#a8642c" r={[PI / 2, 0, 0]} s={[0.36, 0.16, 0.36]} ol={2} /><TM geo={GEO.sph} c="#fff3b8" mat={toonM(on ? "#fff3b8" : "#e8923c", "soft", undefined, on ? { em: "#ffcf5a", ei: 0.55 } : undefined)} p={[0, 0, 0.16]} s={on ? 0.36 : 0.32} ol={2} /><TM geo={GEO.sphL} c="#ffffff" p={[-0.06, 0.07, 0.31]} s={[0.08, 0.06, 0.03]} noOl />{on ? <mesh position={[0, 0, 0.1]} renderOrder={5} material={clarM()}><planeGeometry args={[1.3, 1.3]} /></mesh> : null}</group>; })}
  {Array.from({ length: n }, (_, i) => { const a = ang + (i / n) * PI * 2; return <Gondola key={i} p={pino(a)} bal={bal ? bal(i) : 0.05 * Math.sin(t * 3 + i * 2)} c={LONA[i]}>{quem?.(i)}</Gondola>; })}</group>);
