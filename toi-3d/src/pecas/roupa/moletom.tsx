// O MOLETOM DO HERÓI (arte 2). Era do pai: mescla lavada mil vezes, barra e punho canelados de verdade, bolso canguru que descola na beirada da mão, meio zíper de latão com puxador de cordinha,
// capuz de pano grosso com ilhós, cordão torcido (uma ponta com nó, a outra mordida e desfiada), o rasgo que a Lia costurou em laranja e a pasta de dente que secou.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { V3, cl, rnd, sm } from "../../v4/num";
import type { Pessoa } from "../../v4/atuar";
import { GEO, INK, TM, desenho, toonM, useTubo } from "../../v4/malha";
import { mat } from "../materia";
import { veste } from "./tecidos";
import { Aba, Pano, gs } from "./pano";
import type { Roupa2, SobreP } from "./Corpo";

export const VERDE = "#17a38f", FUNDO = "#0d7466", LAR = "#f5892a", LINHA = "#4fc4ae";
const O3: V3 = [0, 0, 0];
// ---------------- desenho do pano: só o que é história e costura; fio, felpa e dobra são da matéria e da forma ----------------
export const linha = (g: G, pts: [number, number][], c: string, w: number, d?: [number, number]) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = d ? "butt" : "round"; if (d) g.setLineDash(d); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); };
/** pesponto: no desenho, a linha; no relevo, o ponto alto em cima do sulco */
export const pesponto = (g: G, pts: [number, number][], rel: boolean, w = 0.0055, c = LINHA) => { linha(g, pts, rel ? "#4a4a4a" : "rgba(6,70,62,0.42)", w * 2.4); linha(g, pts, rel ? "#ffffff" : c, w * 0.85, [w * 2.8, w * 1.2]); };
const bolinha = (g: G, n: number, W: number, y0: number, y1: number, rel: boolean, s = 0) => { for (let i = 0; i < n; i++) { g.fillStyle = rel ? "#ffffff" : rnd(i + s) > 0.4 ? "rgba(150,236,218,0.55)" : "rgba(5,70,64,0.35)"; g.beginPath(); const r = 0.003 + 0.0035 * rnd(i * 23 + s); ell(g, (rnd(i * 17 + s) - 0.5) * W, y0 + (y1 - y0) * rnd(i * 19 + s), r, r * 0.8); g.fill(); } };
export const mancha = (g: G, x: number, y: number, r: number, c: string, a: number) => { const gr = g.createRadialGradient(x, y, r * 0.1, x, y, r); gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
const CORPO = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : VERDE; g.fillRect(-1, -0.5, 2, 1);
  if (!rel) { // desbotou no ombro e na barriga, onde o sol e o tanque pegam; guardou a cor embaixo do braço
    for (const [x, y, r, c, a] of [[0, -0.12, 0.42, "120,226,204", 0.2], [-0.3, -0.3, 0.3, "120,226,204", 0.16], [0.95, -0.2, 0.45, "120,226,204", 0.18], [-0.95, -0.2, 0.45, "120,226,204", 0.18], [0.5, -0.1, 0.24, "6,84,78", 0.4], [-0.5, -0.1, 0.24, "6,84,78", 0.4], [0, 0.42, 0.5, "6,84,78", 0.2]] as [number, number, number, string, number][]) mancha(g, x, y, r, c, a);
    mancha(g, 0, 0.17, 0.3, "4,60,56", 0.55); }
  for (const s of [-1, 1]) { linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(5,62,58,0.75)", 0.009); pesponto(g, [[s * 0.475, -0.5], [s * 0.475, 0.5]], rel, 0.005); }
  // a barra é outra peça: vinco escuro e pesponto duplo em cima dela
  linha(g, [[-1, 0.4], [1, 0.4]], rel ? "#202020" : "rgba(5,62,58,0.5)", 0.012); pesponto(g, [[-1, 0.382], [1, 0.382]], rel, 0.005);
  // o rasgo que a Lia costurou, sete pontos tortos
  g.save(); g.translate(0.37, 0.0); g.rotate(-0.42); linha(g, [[-0.075, 0.002], [-0.03, 0.009], [0.03, 0.004], [0.08, -0.004]], rel ? "#000000" : "#05443f", 0.011); for (let i = 0; i < 7; i++) { const x = -0.068 + i * 0.0232; linha(g, [[x - 0.008 * rnd(i), -0.021 - 0.012 * rnd(i * 3)], [x + 0.011 * rnd(i * 5), 0.023 + 0.01 * rnd(i * 7)]], rel ? "#ffffff" : LAR, 0.0105); } g.restore();
  if (!rel) { // pasta de dente que secou: um pingo e o borrão de quem tentou limpar com a mão
    g.fillStyle = "rgba(226,250,246,0.3)"; g.beginPath(); g.moveTo(-0.33, -0.05); g.bezierCurveTo(-0.27, -0.08, -0.19, -0.07, -0.15, -0.04); g.bezierCurveTo(-0.19, -0.018, -0.27, -0.01, -0.33, -0.05); g.fill(); }
  g.fillStyle = rel ? "#e8e8e8" : "rgba(242,255,252,0.9)"; g.beginPath(); ell(g, -0.312, -0.046, 0.018, 0.013); g.fill(); g.beginPath(); ell(g, -0.335, -0.018, 0.007, 0.006); g.fill();
  bolinha(g, 130, 1.96, -0.34, 0.36, rel); };
const MANGA = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : VERDE; g.fillRect(-0.5, -0.5, 1, 1); if (!rel) { mancha(g, 0, 0, 0.26, "160,238,220", 0.5); mancha(g, 0.02, 0.32, 0.2, "150,232,214", 0.25); mancha(g, -0.5, -0.36, 0.25, "6,84,78", 0.4); mancha(g, 0.5, -0.36, 0.25, "6,84,78", 0.4); }
  for (const s of [-1, 1]) linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(5,62,58,0.7)", 0.02);
  linha(g, [[-0.5, 0.36], [0.5, 0.36]], rel ? "#202020" : "rgba(5,62,58,0.4)", 0.012); pesponto(g, [[-0.5, 0.34], [0.5, 0.34]], rel, 0.006); bolinha(g, 70, 0.7, -0.2, 0.2, rel, 7); };
const BOLSO = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : "#149383"; g.fillRect(-0.5, -0.5, 1, 1); if (!rel) { for (const s of [-1, 1]) mancha(g, s * 0.5, 0.02, 0.34, "176,246,230", 0.75); mancha(g, 0, 0.5, 0.5, "4,66,62", 0.45); mancha(g, 0.16, 0.1, 0.16, "60,60,52", 0.16); }
  // boca do bolso: viés dobrado com dois pespontos; os quatro reforços laranja
  const boca = (s: number, r: number): [number, number][] => [[s * (0.5 - r), 0.12], [s * (0.5 - r), -0.12], [s * (0.5 - r), -0.5]]; for (const s of [-1, 1]) { linha(g, boca(s, 0.115), rel ? "#303030" : "rgba(5,62,58,0.5)", 0.012); pesponto(g, boca(s, 0.09), rel, 0.012); pesponto(g, boca(s, 0.045), rel, 0.012); }
  pesponto(g, [[-0.5, -0.455], [0.5, -0.455]], rel, 0.012); pesponto(g, [[-0.5, 0.46], [0.5, 0.46]], rel, 0.012); pesponto(g, [[0, 0.46], [0, -0.455]], rel, 0.009);
  for (const s of [-1, 1]) for (const y of [-0.44, 0.12]) for (let i = 0; i < 5; i++) linha(g, [[s * 0.44 + (i - 2) * 0.014, y - 0.035], [s * 0.44 + (i - 2) * 0.014 + 0.005, y + 0.035]], rel ? "#ffffff" : LAR, 0.011); bolinha(g, 60, 0.9, -0.4, 0.4, rel, 33); };
export const par = (k: string, w: number, h: number, ppu: number, f: (rel: boolean) => (g: G) => void) => { const a = desenho(`mol2-${k}`, w, h, ppu, f(false)), b = desenho(`mol2r-${k}`, w, h, ppu, f(true)); b.colorSpace = THREE.NoColorSpace; for (const t of [a, b]) { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; } return { map: a, bump: b }; };
const FELPA = { gasto: 0, m: 0.2, nf: 0.9 };
const corpoM = () => veste("moletom", "#ffffff", { ...par("corpo", 2, 1, 1024, CORPO), uv: [1.27, 0.5], ...FELPA }), mangaM = (i: number) => veste("moletom", "#ffffff", { ...par("manga", 1, 1, 640, MANGA), uv: [0.3, 0.43], sem: 1 + i, ...FELPA }), bolsoM = () => veste("moletom", "#ffffff", { ...par("bolso", 1, 1, 768, BOLSO), uv: [0.35, 0.2], sem: 4, ...FELPA });
export const caneladoM = (c = "#0f8273") => veste("moletom", c, { uv: [1.27, 0.06], sem: 6, gasto: 0, m: 0.12, nf: 0.5 });

// ---------------- o que vai costurado por cima ----------------
/** meia largura do bolso (em volta) na altura b: 0 embaixo, 1 em cima; a boca é o lado inclinado */
const larg = (b: number) => 0.135 - 0.052 * sm(0.36, 0.98, b);
const BRACO = new THREE.Matrix4();
const Dente = new THREE.BoxGeometry(1, 1, 1);
const Sobre: React.FC<SobreP> = ({ tronco: q, d, sx, sz, t, lod }) => { const bolso = React.useMemo(() => new Aba(34, 24), []), trilho = React.useMemo(() => [new Aba(5, 40), new Aba(5, 40)], []), dentes = React.useMemo(() => { const m = new THREE.InstancedMesh(Dente, undefined as any, 56); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; return m; }, []);
  const B0 = 0.03, B1 = 0.405; // altura do bolso no eixo do pano
  bolso.set(q, (a, b) => [(a - 0.5) * 2 * larg(b), B0 + (B1 - B0) * b], (a, b) => { const e = Math.min(a, 1 - a), boca = sm(0.3, 0.45, b) * sm(1, 0.9, b); return 0.0135 + 0.012 * Math.sin(Math.PI * a) * Math.sin(Math.PI * b) + 0.03 * boca * gs(e, 0.075) + 0.006 * Math.sin(a * 17 + b * 5) * Math.sin(Math.PI * b); });
  const Z0 = 0.6, Z1 = 0.955, zu = (v: number) => Z0 + (Z1 - Z0) * v; trilho.forEach((A, s) => A.set(q, (a, b) => [(s ? 1 : -1) * (0.0035 + 0.0135 * (s ? a : 1 - a)), zu(b)], (a) => 0.008 + 0.004 * Math.sin(Math.PI * a)));
  const N = 56, S = new THREE.Vector3(0.0125, 0.0062, 0.009), Q = new THREE.Quaternion(); for (let i = 0; i < N; i++) { const e = q.em(zu(i / (N - 1)), (i % 2 ? 1 : -1) * 0.0014, 0.0115); BRACO.makeBasis(e.lado, e.cima, e.fora); Q.setFromRotationMatrix(BRACO); dentes.setMatrixAt(i, BRACO.compose(e.p, Q, S)); } dentes.instanceMatrix.needsUpdate = true; dentes.material = mat("latao", "#e8b850", { m: 0.05 });
  const cz = q.em(Z0 + 0.004, 0, 0.02), qz = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(cz.lado, cz.cima, cz.fora)), f = q.em(Z0 - 0.02, 0, 0.016), qb = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.lado, f.cima, f.fora));
  const fio = veste("algodao", LAR, { m: 0.05, gasto: 0 });
  return (<>
    <TM geo={bolso.g} c={VERDE} mat={bolsoM()} ol={0.55} rs pz={-1.4} />
    {trilho.map((A, i) => <mesh key={i} geometry={A.g} material={veste("algodao", "#0b6a5e", { uv: [0.02, 0.16], m: 0.05, gasto: 0 })} castShadow receiveShadow />)}
    <primitive object={dentes} />
    {/* trava de baixo, carrinho e o puxador de cordinha laranja, com um nó que ele fez */}
    <group position={f.p} quaternion={qb}><mesh geometry={Dente} material={mat("latao", "#e8b850", { m: 0.05 })} scale={[0.03, 0.012, 0.012]} castShadow /></group>
    <group position={cz.p} quaternion={qz}><TM geo={CARRO} c="#e8b850" mat={mat("latao", "#efc05c", { m: 0.05 })} ol={0.35} />
      <group position={[0, -0.016, 0.012]} rotation={[-0.1 + sz * 0.7, 0, -sx * 0.9]}>{[-1, 1].map((s) => <TM key={s} geo={GEO.capo} c={LAR} mat={fio} p={[s * 0.0065, -0.034, 0]} r={[0, 0, s * 0.07]} s={[0.012, 0.034, 0.012]} ol={0.35} />)}<TM geo={GEO.sphM} c={LAR} mat={fio} p={[0, -0.074, 0]} s={[0.028, 0.024, 0.024]} ol={0.4} />{[-0.3, 0.05, 0.35].map((a, i) => <mesh key={i} geometry={GEO.capo} material={fio} position={[a * 0.03, -0.095, 0]} rotation={[0, 0, a]} scale={[0.006, 0.012, 0.006]} />)}</group></group>
    {lod < 2 ? <Emblema q={q} /> : null}
    {d.segredos ? <><Pasta q={q} sx={sx} /><Fio q={q} sx={sx} t={t} /></> : null}
  </>); };
/** o tubo de pasta de dente que ele carrega no bolso: metade para dentro, espremido pelo meio, tampa vermelha */
const TUBO_P = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; g = new THREE.CylinderGeometry(1, 1, 1, 28, 14); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 0.5, c = 1 - y; const cha = sm(0, 0.8, y), ap = 1 - 0.28 * gs(y - 0.5, 0.12); p.setXYZ(i, p.getX(i) * (0.036 * (1.12 - 0.1 * y) * (1 - 0.35 * gs(y - 1, 0.05))), p.getY(i) * 0.15 + 0.004 * Math.sin(c * 9), p.getZ(i) * (0.004 + 0.022 * cha) * ap); } g.computeVertexNormals(); return g; }; })();
const ROTULO = () => desenho("mol2-pasta", 1, 1, 256, (g) => { g.fillStyle = "#f7fbff"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#4fb4ff"; g.beginPath(); g.moveTo(-0.5, 0.05); g.bezierCurveTo(-0.2, -0.12, 0.1, 0.2, 0.5, 0.02); g.lineTo(0.5, 0.2); g.bezierCurveTo(0.1, 0.36, -0.2, 0.04, -0.5, 0.22); g.fill(); g.fillStyle = "#ff5f5f"; for (const x of [-0.25, 0.25]) { g.beginPath(); ell(g, x, -0.2, 0.05, 0.05); g.fill(); } });
const Pasta: React.FC<{ q: Pano; sx: number }> = ({ q, sx }) => { const e = q.em(0.315, -0.108, 0.012), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora)); return <group position={e.p} quaternion={Q}><group rotation={[0.12, 0, 0.42 - sx * 0.2]}><TM geo={TUBO_P()} c="#ffffff" mat={mat("plasticoBrilho", "#ffffff", { map: ROTULO() })} ol={0.45} /><TM geo={GEO.cyl} c="#ff5f5f" mat={mat("plastico", "#f2524a", { m: 0.08 })} p={[0, 0.093, 0.0]} s={[0.036, 0.036, 0.036]} ol={0.45} /></group></group>; };
/** o fio verde que «é da blusa»: um ponto da malha que puxou, com o furinho de onde ele sai */
const Fio: React.FC<{ q: Pano; sx: number; t: number }> = ({ q, sx, t }) => { const tb = useTubo(18, 6), e = q.em(0.66, -0.13, 0.004), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora)), b = 0.1 * Math.sin(t * 2.3) + sx * 0.8; tb.set(Array.from({ length: 18 }, (_, i) => { const u = i / 17; return new THREE.Vector3(-0.022 * Math.sin(u * 6) + b * 0.12 * u * u - 0.02 * u, -0.13 * u + 0.05 * Math.max(0, u - 0.72) * 6 * (u - 0.72), 0.012 * Math.sin(Math.PI * Math.min(1, u * 2)) + 0.006); }), () => [0.0048, 0.0048], new THREE.Vector3(0, 0, 1)); return <group position={e.p} quaternion={Q}><mesh geometry={GEO.sphL} material={toonM("#07504a")} scale={[0.018, 0.01, 0.006]} /><mesh geometry={tb.g} material={veste("algodao", "#4fe8c8", { m: 0.03, gasto: 0 })} castShadow /></group>; };
const CARRO = (() => { const s = new THREE.Shape(); s.moveTo(-0.011, 0.02); s.lineTo(0.011, 0.02); s.lineTo(0.016, -0.006); s.lineTo(0.009, -0.02); s.lineTo(-0.009, -0.02); s.lineTo(-0.016, -0.006); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelSize: 0.0025, bevelThickness: 0.0025, bevelSegments: 3 }); g.translate(0, 0, -0.002); return g; })();

/** o raio do peito: feltro laranja aplicado com ponto caseado, a ponta de baixo descolando */
const RAIO: [number, number][] = [[-0.012, 0.075], [0.05, 0.075], [0.022, 0.016], [0.056, 0.016], [-0.036, -0.092], [-0.008, -0.012], [-0.05, -0.012]];
const feltro = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const s = new THREE.Shape(); RAIO.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 4 }); return g; }; })();
const Emblema: React.FC<{ q: Pano }> = ({ q }) => { const e = q.em(0.615, 0.094, 0.004), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora)), fios: [number, number, number][] = []; RAIO.forEach(([x, y], i) => { const [a, b] = RAIO[(i + 1) % RAIO.length], l = Math.hypot(a - x, b - y), n = Math.max(1, Math.round(l / 0.021)); for (let k = 0; k < n; k++) { const u = (k + 0.5) / n; fios.push([x + (a - x) * u, y + (b - y) * u, Math.atan2(b - y, a - x)]); } });
  return (<group position={e.p} quaternion={Q}><group rotation={[0, 0, -0.1]} scale={1.05}><TM geo={feltro()} c={LAR} mat={veste("moletom", LAR, { m: 0.1, gasto: 0, nf: 1.2 })} ol={0.45} pz={-1} />
    {fios.map(([x, y, a], i) => <mesh key={i} geometry={GEO.capo} material={veste("algodao", "#fff0d0", { m: 0.05, gasto: 0 })} position={[x - 0.006 * Math.sin(a), y + 0.006 * Math.cos(a) * -1 + 0.006 * Math.cos(a), 0.009]} rotation={[0, 0, a + 0.12 * (rnd(i) - 0.5)]} scale={[0.0055, 0.0085, 0.005]} />)}</group></group>); };

// ---------------- capuz: pano dobrado em dois, com espessura, prega onde assenta no ombro e os ilhós de latão ----------------
const giro = (k: string, P: [number, number][], f: (a: number, v: number) => [number, number, number], n = 128, q = 26) => { let g: THREE.BufferGeometry | null = null; void k; return () => { if (g) return g; const c = new THREE.CatmullRomCurve3(P.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, "centripetal").getPoints(q), pos: number[] = [], uv: number[] = [], ix: number[] = []; c.forEach((pt, i) => { for (let j = 0; j <= n; j++) { const a = -Math.PI + ((j % n) / n) * Math.PI * 2, [kr, dy, dz] = f(a, i / q), r = Math.max(1e-4, pt.x) * kr; pos.push(Math.sin(a) * r, pt.y + dy, Math.cos(a) * r * 0.96 + dz); uv.push(j / n, i / q); if (i && j < n) { const b = i * (n + 1) + j, d = b - n - 1; ix.push(d, d + 1, b, b, d + 1, b + 1); } } }); g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const N = g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i <= q; i++) { const a = i * (n + 1), b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g; }; };
/** pregas que nascem no ombro e somem na beirada */
const prega = (a: number, v: number) => { let s = 0; for (let i = 0; i < 9; i++) { const c = [-2.7, -2.15, -1.55, -1.1, -0.72, 0.8, 1.25, 1.8, 2.5][i], w = 0.07 + 0.05 * rnd(i * 3), d = a - c - (v - 0.4) * 0.35 * (rnd(i * 7) - 0.5); s += (0.026 + 0.022 * rnd(i)) * (Math.exp(-((d / w) ** 2)) - 0.7 * Math.exp(-(((d - 1.5 * w) / w) ** 2))); } return s * Math.sin(Math.PI * cl(v * 1.15)); };
export const abaG = giro("aba", [[0.262, -0.142], [0.298, -0.118], [0.324, -0.06], [0.326, 0.0], [0.308, 0.048], [0.276, 0.068], [0.244, 0.054], [0.228, 0.0], [0.226, -0.05]], (a, v) => [1 + prega(a, v) - 0.03 * gs(a, 0.16), -0.062 * gs(a, 0.4) + 0.028 * (1 - Math.cos(a)) * 0.5 - 0.024 * gs(a, 0.09), 0.014 * gs(a, 0.5)]);
export const sacoG = giro("saco", [[0.004, -0.235], [0.11, -0.225], [0.2, -0.165], [0.232, -0.07], [0.216, 0.015], [0.16, 0.066], [0.08, 0.076], [0.004, 0.058]], (a, v) => { const tr = Math.abs(Math.abs(a) - Math.PI); return [1 - 0.11 * gs(tr, 0.045) + 0.05 * gs(tr - 0.12, 0.06) + 0.05 * Math.sin(a * 3 + 1 + v * 4) * Math.sin(Math.PI * v) + 0.055 * Math.sin(a * 6 + v * 9) * gs(v - 0.55, 0.2), -0.03 * gs(tr, 0.5) + 0.012 * Math.sin(a * 4), 0]; });
const CAPUZ = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : VERDE; g.fillRect(-1, -0.25, 2, 0.5); if (!rel) { for (const x of [-0.6, 0.55, 0.9]) mancha(g, x, -0.05, 0.3, "130,230,208", 0.22); g.fillStyle = "#0b6a5e"; g.fillRect(-1, -0.25, 2, 0.13); } pesponto(g, [[-1, -0.045], [1, -0.045]], rel, 0.007); pesponto(g, [[-1, -0.07], [1, -0.07]], rel, 0.007); linha(g, [[-1, -0.12], [1, -0.12]], rel ? "#101010" : "rgba(5,62,58,0.7)", 0.008); linha(g, [[-1, -0.2], [-1, 0.25]], rel ? "#000000" : "rgba(5,62,58,0.7)", 0.012); linha(g, [[1, -0.2], [1, 0.25]], rel ? "#000000" : "rgba(5,62,58,0.7)", 0.012); };
/** cordão torcido: pende do ilhós, balança com o cabelo; a ponta esquerda tem nó, a direita ele mordeu */
const Cordao: React.FC<{ s: number; sx: number; sz: number; lod: number }> = ({ s, sx, sz, lod }) => { const tb = useTubo(16, 10), Lc = s < 0 ? 0.2 : 0.235; tb.c0 = 0.4; const pt = (u: number) => new THREE.Vector3(s * 0.004 - sx * 0.16 * u * u + s * 0.012 * Math.sin(u * 3.1), -Lc * u, 0.02 * Math.sin(Math.min(1, u * 5) * 1.57) + sz * 0.12 * u * u + 0.012 * u); tb.set(Array.from({ length: 16 }, (_, i) => pt(i / 15)), () => [0.0112, 0.0112], new THREE.Vector3(0, 0, 1)); const M = mat("corda", LAR, { uv: [0.024, 0.13], m: 0.045, nf: 1.6 }), f = pt(1);
  return <group position={[s * 0.0755, -0.13, 0.292]}><TM geo={tb.g} c={LAR} mat={M} ol={0.5} />{s < 0 ? <TM geo={NO} c={LAR} mat={mat("corda", LAR, { m: 0.05, nf: 1.4 })} p={[f.x, f.y, f.z]} r={[0.3, 0.2, 0.4]} s={0.027} ol={0.5} pz={-0.6} /> : null}{lod < 2 ? Array.from({ length: s < 0 ? 5 : 9 }, (_, i) => <mesh key={i} geometry={GEO.capo} material={veste("algodao", i % 3 ? LAR : "#ffc07a", { m: 0.04, gasto: 0 })} position={[f.x + (rnd(i) - 0.5) * 0.02, f.y - (s < 0 ? 0.036 : 0.014) - 0.005 * rnd(i * 3), f.z + (rnd(i * 5) - 0.5) * 0.02]} rotation={[(rnd(i * 5) - 0.5) * 0.9, 0, (rnd(i) - 0.5) * -1.2]} scale={[0.0045, 0.013, 0.0045]} />) : null}</group>; };
const NO = new THREE.TorusKnotGeometry(0.42, 0.26, 72, 12, 2, 3);
const Gola: NonNullable<Pessoa["Gola"]> = ({ p, lod, sx, sz }) => { const e = cl(p.sh), M = veste("moletom", "#ffffff", { ...par("capuz", 2, 0.5, 700, CAPUZ), uv: [1.1, 0.16], sem: 2, ...FELPA }), I = veste("moletom", "#0f7e70", { uv: [0.8, 0.24], sem: 3, ...FELPA }); return (<group position={[0, 0.012 + 0.03 * e, -0.012]}>
  <TM geo={abaG()} c={VERDE} mat={M} s={[0.95, 1.02 + 0.2 * e, 0.95]} rs pz={-1.6} />
  <mesh geometry={GEO.cyl} material={toonM("#07504a")} position={[0, -0.03, 0]} scale={[0.43, 0.02, 0.41]} />
  <group position={[0, -0.055, -0.245]} rotation={[0.32 + 0.25 * sz, 0, 0.12 * sx]}><TM geo={sacoG()} c={FUNDO} mat={I} s={[1.04, 1, 0.66]} rs pz={-1.6} /></group>
  {[-1, 1].map((s) => <React.Fragment key={s}><group position={[s * 0.0755, -0.128, 0.292]} rotation={[-0.2, s * 0.25, 0]}><TM geo={GEO.tor} c="#e8b850" mat={mat("latao", "#efc05c", { m: 0.04 })} s={[0.04, 0.036, 0.07]} ol={0.3} /><mesh geometry={GEO.sphL} material={toonM("#0a3a36")} scale={[0.03, 0.026, 0.008]} /></group><Cordao s={s} sx={sx} sz={sz} lod={lod} /></React.Fragment>)}
</group>); };

// ---------------- calça: brim azul-noite, joelho com pó, a barra que a mãe desceu uma vez ----------------
const CALCA = (i: number) => (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : "#3b4a8c"; g.fillRect(-0.5, -0.5, 1, 1);
  if (!rel) for (const x of [-0.5, 0.5]) { mancha(g, x, 0.03, 0.24, i ? "226,206,170" : "176,192,238", i ? 0.62 : 0.6); mancha(g, x, 0.36, 0.2, "150,168,226", 0.3); if (i) { g.fillStyle = "rgba(240,220,180,0.5)"; for (let n = 0; n < 26; n++) { g.beginPath(); ell(g, x + 0.3 * (rnd(n * 3) - 0.5), 0.03 + 0.24 * (rnd(n * 5) - 0.5), 0.004 + 0.01 * rnd(n), 0.005); g.fill(); } } }
  for (const x of [-0.25, 0.25]) { linha(g, [[x, -0.5], [x, 0.5]], rel ? "#000000" : "rgba(16,20,60,0.8)", 0.012); pesponto(g, [[x + 0.026, -0.5], [x + 0.026, 0.5]], rel, 0.0085, "#e8a45a"); }
  // a dobra antiga: friso claro com os furinhos da costura que saiu; embaixo, o pano que o sol não viu
  if (!rel) { g.fillStyle = "#4a5cab"; g.fillRect(-0.5, -0.5, 1, 0.16); g.fillStyle = "rgba(186,202,248,0.75)"; g.fillRect(-0.5, -0.345, 1, 0.012); } g.fillStyle = rel ? "#000000" : "rgba(14,18,54,0.9)"; for (let x = -0.5; x < 0.5; x += 0.03) g.fillRect(x, -0.336, 0.007, 0.006); pesponto(g, [[-0.5, -0.45], [0.5, -0.45]], rel, 0.011, LAR); };
const calcaM = (i: number) => veste("brim", "#ffffff", { ...par(`calca${i}`, 1, 1, 640, CALCA(i)), uv: [0.36, 0.3], sem: 10 + i, gasto: 0, m: 0.16, nf: 0.9 });

export const MOLETOM: Roupa2 = { blusa: corpoM, manga: mangaM, perna: calcaM, punho: () => caneladoM(), barra: () => caneladoM(), ribs: [54, 20], dobra: [1, 1, 1], g: 1, folga: [1.12, 1.12], Sobre, semCordao: true, Gola };
void INK; void O3;
