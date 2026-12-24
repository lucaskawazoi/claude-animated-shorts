// Peças do lote 1 (escola), feitas para os outros lotes usarem: olho gigante, pombo do penacho torto, Gil de bigode e tufos soltos,
// relógio de bolso com hora marcada e espelho na tampa, flor de lapela, escada comprida, pano de festa com buracos.
import React from "react";
import * as THREE from "three";
import { arte2 } from "../pecas/arte";
import { G, ell } from "../paint";
import { Def, J } from "./atuar";
import { GIL, HEROI } from "./elenco";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { PI, V3, cl, mix, sm } from "./num";
import { Face, FaceDef, drawFace } from "./rosto";

/** canvas próprio, redesenhado a cada quadro como função do tempo (olho, lousa, espelho). Devolve a textura */
export const useTela = (w: number, h: number, desenha: (g: G) => void) => {
  const T = React.useMemo(() => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!, tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return { g, tex }; }, [w, h]);
  T.g.setTransform(1, 0, 0, 1, 0, 0); T.g.clearRect(0, 0, w, h); T.g.save(); desenha(T.g as unknown as G); T.g.restore(); T.tex.needsUpdate = true; return T.tex;
};
/** gira y para apontar em `d` */
export const paraCima = (d: V3) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...d).normalize());

// ---------------- olho gigante ----------------
export const calota = (() => { const m = new Map<number, THREE.BufferGeometry>(); return (L: number) => { let g = m.get(L); if (!g) { g = new THREE.PlaneGeometry(L, L, 48, 48); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sqrt(Math.max(0.012, 0.25 - p.getX(i) ** 2 - p.getY(i) ** 2)) - 0.5); g.computeVertexNormals(); m.set(L, g); } return g; }; })();
/** Um olho só, no tamanho que quiser, com o MESMO desenho do rosto (pálpebra, olhar, sobrancelha, choque: tudo pela pose) e cílios de verdade na
 *  frente. Olha para +z. `s` = diâmetro da cabeça de quem é o olho (herói de 30 m: 12,2); `lado` −1 = olho da esquerda da tela; `janela` =
 *  quanto do rosto aparece em volta (0,8 = olho, sobrancelha e pele). Pisca devagar: leve `o0`/`o1` até 0,11, não até 0. */
export const OlhoGigante: React.FC<{ d?: FaceDef; f: Face; t: number; lado?: 1 | -1; p?: V3; r?: V3; s?: number; janela?: number; q?: number; cilios?: number; ciliosL?: number; varre?: number; ergue?: number; children?: React.ReactNode }> = ({ d = HEROI.face, f, t, lado = -1, p, r, s = 1, janela = 0.8, q = 1536, cilios = 6, ciliosL = 1, varre = 0, ergue, children }) => {
  const eyeY = d.ey - f.gy * 0.03, ex = Math.sqrt(Math.max(0.01, 0.25 - eyeY * eyeY)) * 0.98 * Math.sin(lado * d.th), op = lado < 0 ? f.o0 : f.o1, big = f.es * (op > 1 ? 1 + (op - 1) * 0.55 : 1), rx = d.rx * big, ry = d.ry * big;
  const tex = useTela(q, q, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, q, q); const k = q / janela; g.setTransform(k, 0, 0, k, q / 2 - ex * k, q / 2 - d.ey * k); drawFace(g, d, f, t); });
  const lt = (x: number) => -ry * 1.04 + 2.08 * ry * (1 - Math.min(1, op)) + f.la * (-lado * x / rx) * ry * 0.55, z0 = (x: number, y: number) => Math.sqrt(Math.max(0.012, 0.25 - x * x - y * y)) - 0.5;
  return (<group position={p} rotation={r} scale={s}><mesh geometry={calota(janela)} material={toonM("#ffffff", "skin", tex)} />
    {Array.from({ length: cilios }, (_, i) => { const u = cilios > 1 ? (i / (cilios - 1)) * 2 - 1 : 0, x = u * rx * 0.7 + f.gx * 0.05, yb = Math.max(lt(x), -ry * Math.sqrt(Math.max(0, 1 - Math.min(0.98, 0.49 * u * u)))), y = -(yb + eyeY - d.ey), a = mix(-0.55, 0.8, cl(op)), L = (0.105 - 0.028 * Math.abs(u)) * ciliosL, D: V3 = [u * 0.62 + varre, ergue ?? a, 0.85], q2 = paraCima(D), l = Math.hypot(...D); return <TM key={i} geo={GEO.mecha} c={INK} p={[x + (D[0] / l) * L * 0.42, y + (D[1] / l) * L * 0.42, z0(x, y) + (D[2] / l) * L * 0.42]} q={q2} s={[0.021, L, 0.021]} noOl />; })}
    {children}</group>);
};

/** um pedaço de rosto gigante atrás de um buraco (janela, porta, zero do 100). `c` = centro do recorte no rosto (x direita, y BAIXO, raio da cabeça 0,5: boca em [0, .25], olhos em [±.15, .04]);
 *  `janela` = largura do recorte em cabeças; `s` = diâmetro da cabeça. `pinta(g)` desenha por cima (mesmas unidades) */
export const RostoPerto: React.FC<{ d?: FaceDef; f: Face; t: number; c?: [number, number]; janela?: number; q?: number; p?: V3; r?: V3; s?: number; pinta?: (g: G) => void; /** cor da luz própria: o rosto fica claro mesmo com a cena escura */ lume?: string; children?: React.ReactNode }> = ({ d = HEROI.face, f, t, c = [0, 0.25], janela = 0.6, q = 2048, p, r, s = 1, pinta, lume, children }) => {
  const tex = useTela(q, q, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, q, q); const k = q / janela; g.setTransform(k, 0, 0, k, q / 2 - c[0] * k, q / 2 - c[1] * k); drawFace(g, d, f, t); pinta?.(g); });
  return (<group position={p} rotation={r} scale={s}>{lume ? <mesh geometry={calota(janela)}><meshBasicMaterial map={tex} color={lume} /></mesh> : <mesh geometry={calota(janela)} material={toonM("#ffffff", "skin", tex)} />}{children}</group>);
};

// ---------------- pombo ----------------
/** O pombo do penacho torto. Frente +z, pés em y = 0, 40 cm de altura com s = 1 (ao lado do gigante, exagere o `s`).
 *  `voa` 0..1 abre e bate as asas; `cab` = [vira, abaixa, tomba] da cabeça; `palp` 0..1 pálpebra (enfado); `bico` 0..1 aberto; `incha` ofendido */
export const Pombo: React.FC<{ p: V3; ry?: number; rx?: number; rz?: number; s?: number; t: number; voa?: number; cab?: V3; palp?: number; bico?: number; galho?: boolean; penacho?: number; incha?: number; c?: string; semPerna?: boolean; seed?: number }> = ({ p, ry = 0, rx = 0, rz = 0, s = 1, t, voa = 0, cab = [0, 0, 0], palp = 0.25, bico = 0, galho, penacho = 0, incha = 0, c = "#a9b4d0", semPerna, seed = 0 }) => {
  const f = Math.sin(t * 38 + seed * 2), e = "#6d7aa6", g = 1 + 0.22 * incha + 0.02 * Math.sin(t * 5 + seed);
  return (<Traco.Provider value={0.008 * s}><group position={p} rotation={[rx, ry, rz]} scale={s}>
    {semPerna ? null : [-1, 1].map((k) => <group key={k} position={[k * 0.05, 0.13, 0]} rotation={[voa * 1.25, 0, 0]}><group position={[0, -0.13 + voa * 0.03, 0]}><TM geo={GEO.cyl} c="#ff7d5c" p={[0, 0.06, 0]} s={[0.022, 0.12, 0.022]} ol={0.7} />{[-0.5, 0, 0.5].map((a) => <TM key={a} geo={GEO.capo} c="#ff7d5c" p={[Math.sin(a) * 0.03, 0.01, 0.025]} r={[PI / 2, 0, -a]} s={[0.018, 0.028, 0.018]} ol={0.6} />)}</group></group>)}
    <TM geo={GEO.sph} c={c} p={[0, 0.2, -0.02]} r={[-0.42 + 0.5 * voa, 0, 0]} s={[0.23 * g, 0.215 * g, 0.34]} /><TM geo={GEO.sph} c="#c9d2e8" p={[0, 0.17, 0.055]} s={[0.17 * g, 0.17 * g, 0.18]} noOl />
    <TM geo={GEO.capo} c={e} p={[0, 0.17 + 0.03 * voa, -0.23]} r={[PI / 2 + 0.35 - 0.3 * voa, 0, 0]} s={[0.12 + 0.05 * voa, 0.1, 0.03]} />
    {[-1, 1].map((k) => <group key={k} position={[k * 0.095 * g, 0.25, 0.0]} rotation={[0, 0, k * (voa > 0.02 ? 0.35 + 0.95 * f * voa : 0)]}>{voa > 0.02 ? <><TM geo={GEO.sph} c={c} p={[k * 0.15, 0, -0.03]} s={[0.36, 0.03, 0.2]} /><TM geo={GEO.sph} c={e} p={[k * 0.27, -0.002, -0.05]} s={[0.17, 0.028, 0.15]} noOl /></> : <><TM geo={GEO.sph} c={c} p={[k * 0.02, -0.045, -0.05]} r={[-0.3, 0, k * 0.1]} s={[0.06, 0.16, 0.28]} />{[0, 1].map((i) => <TM key={i} geo={GEO.capo} c={e} p={[k * 0.047, -0.05 - i * 0.012, -0.075 - i * 0.055]} r={[0.35, 0, 0]} s={[0.012, 0.045, 0.022]} noOl />)}</>}</group>)}
    <TM geo={GEO.sph} c={c} p={[0, 0.31, 0.085]} r={[0.35, 0, 0]} s={[0.135, 0.22, 0.135]} /><TM geo={GEO.sph} c="#49b59b" p={[0, 0.29, 0.092]} r={[0.35, 0, 0]} s={[0.143, 0.075, 0.143]} noOl /><TM geo={GEO.sph} c="#b48be0" p={[0, 0.265, 0.09]} r={[0.35, 0, 0]} s={[0.146, 0.045, 0.148]} noOl />
    <group position={[0, 0.4, 0.115]} rotation={[cab[1], cab[0], cab[2], "YXZ"]}>
      <TM geo={GEO.sph} c={c} s={[0.165, 0.158, 0.165]} />
      <TM geo={GEO.cone} c="#ffb24a" p={[0, -0.012 + 0.012 * bico, 0.115]} r={[PI / 2 - 0.35 * bico, 0, 0]} s={[0.055, 0.095, 0.036]} ol={0.8} /><TM geo={GEO.cone} c="#e8903a" p={[0, -0.034 - 0.012 * bico, 0.1]} r={[PI / 2 + 0.45 * bico, 0, 0]} s={[0.042, 0.07, 0.022]} ol={0.6} /><TM geo={GEO.sph} c="#fff6ea" p={[0, 0.008, 0.083]} s={[0.05, 0.028, 0.03]} noOl />
      {[-1, 1].map((k) => <group key={k} position={[k * 0.052, 0.026, 0.056]} rotation={[0, k * 0.55, 0]}><TM geo={GEO.sph} c="#ffffff" mk="skin" s={[0.064, 0.07, 0.04]} ol={0.8} /><mesh geometry={GEO.sphM} material={toonM(INK)} position={[-k * 0.006, -0.002, 0.018]} scale={[0.028, 0.034, 0.014]} /><mesh geometry={GEO.sphL} material={toonM("#ffffff", "skin")} position={[-k * 0.006 - 0.005, 0.006, 0.026]} scale={0.01} />
        {palp > 0.02 ? <TM geo={GEO.sph} c={c} p={[0, 0.034 - 0.034 * palp, 0.004]} s={[0.07, 0.074 * palp, 0.046]} ol={0.6} /> : null}</group>)}
      {[-0.55, -0.1, 0.35].map((a, i) => { const b = a + 0.5 + penacho * (0.5 + 0.2 * i); return <TM key={i} geo={GEO.mecha} c={i === 1 ? e : c} p={[Math.sin(b) * -0.055 + 0.012 * i, 0.075 + Math.cos(b) * 0.045, -0.02 - 0.012 * i]} r={[-0.35, 0, b]} s={[0.034, 0.11 + 0.02 * (i % 2), 0.024]} ol={0.7} />; })}
      {galho ? <group position={[0, -0.03, 0.15]} rotation={[0, 0, 0.12]}><TM geo={GEO.cyl} c="#8a5636" r={[0, 0, PI / 2]} s={[0.018, 0.3, 0.018]} ol={0.7} /><TM geo={GEO.sph} c="#58b947" p={[0.13, 0.03, 0]} r={[0, 0, 0.7]} s={[0.075, 0.034, 0.012]} ol={0.6} /></group> : null}
    </group></group></Traco.Provider>);
};

// ---------------- Gil ----------------
/** o Gil sem o bigode pintado: use sempre com `cabeca={<CabecaGil …/>}`, que traz o bigode e os dois tufos soltos */
export const GIL8: Def = { ...GIL, id: "gil8", face: { ...GIL.face, stache: undefined } };
/** `tufos` = quanto cada tufo levanta (0 deitado, 1 orelha de coelho, pode passar); `sobe` bigode para cima (riso), `abre` pontas para cima, `vib` diapasão, `vento` leva tudo para trás */
export const CabecaGil: React.FC<{ t: number; tufos?: [number, number]; sobe?: number; abre?: number; vib?: number; vento?: number; children?: React.ReactNode }> = ({ t, tufos = [0, 0], sobe = 0, abre = 0, vib = 0, vento = 0, children }) => { const v = vib * Math.sin(t * 95); return (<>
  {[-1, 1].map((k, i) => { const u = tufos[i], a = mix(1.25, 0.2, u) + vento * 0.3, L = mix(0.3, 0.74, cl(u, 0, 1.3)); return <TM key={k} geo={GEO.mecha} c="#c6ccdf" p={[k * (0.17 + Math.sin(a) * L * 0.42), 0.42 + Math.cos(a) * L * 0.42 + 0.015 * Math.sin(t * 3 + k), -0.03 - 0.3 * vento]} r={[-0.1 - 0.9 * vento, 0, -k * a]} s={[mix(0.17, 0.2, u), L, 0.13]} />; })}
  {[-1, 1].map((k) => { const a = 1.86 - 0.85 * abre - 0.3 * sobe + 0.16 * v * k; return <TM key={`b${k}`} geo={GEO.mecha} c="#c3c8da" p={[k * (0.012 + 0.1 * Math.sin(a)), -0.225 + 0.05 * sobe + 0.1 * Math.cos(a) + 0.012 * v, 0.462 - 0.012 * Math.abs(Math.cos(a))]} r={[0, k * 0.34, -k * a]} s={[0.115, 0.27, 0.085]} pz={1} />; })}
  {children}</>); };
/** ponto (e giro) no peito de um boneco: `v` em metros do corpo, [direita da tela, cima, frente] a partir do pescoço */
export const noPeito = (j: J, v: V3): { p: V3; q: THREE.Quaternion } => { const q = j.qc.clone(), P = j.neck.clone().add(new THREE.Vector3(...v).applyQuaternion(q)).applyMatrix4(j.root), R = new THREE.Quaternion(); j.root.decompose(new THREE.Vector3(), R, new THREE.Vector3()); return { p: [P.x, P.y, P.z], q: R.multiply(q) }; };
/** ponto do mundo de uma junta: `mao`, `cotovelo`… `noMundo(j, j.wri[1])` */
export const noMundo = (j: J, v: THREE.Vector3): V3 => { const p = v.clone().applyMatrix4(j.root); return [p.x, p.y, p.z]; };
/** ponta da mão (centro da palma) no mundo */
export const naMao = (j: J, i: 0 | 1, d = 0.1): V3 => { const T = j.wri[i].clone().sub(j.elb[i]).normalize(); return noMundo(j, j.wri[i].clone().addScaledVector(T, d)); };
/** flor de lapela: `murcha` 0..1 */
export const Flor: React.FC<{ p: V3; q?: THREE.Quaternion; s?: number; murcha?: number; c?: string; giro?: number }> = ({ p, q, s = 0.1, murcha = 0, c = "#ff5a7a", giro = 0 }) => (<Traco.Provider value={0.05 * s}><group position={p} quaternion={q} scale={s}><group rotation={[0.2 + 1.5 * murcha, 0, 0.5 * murcha + giro]}><TM geo={GEO.cyl} c="#3f9f4a" p={[0, -0.32, 0]} s={[0.08, 0.64, 0.08]} /><TM geo={GEO.sph} c="#58b947" p={[0.16, -0.36, 0]} r={[0, 0, 0.7]} s={[0.36, 0.13, 0.05]} />
  <group position={[0, 0.06, 0]} rotation={[0.9 * murcha, 0, 0]}>{[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * PI * 2, k = 1 - 0.3 * murcha; return <TM key={i} geo={GEO.sph} c={murcha > 0.6 ? "#c9718a" : c} p={[Math.cos(a) * 0.3 * k, Math.sin(a) * 0.3 * k - 0.12 * murcha, 0.03 - 0.1 * murcha]} r={[0.7 * murcha, 0, a]} s={[0.4 * k, 0.28, 0.1]} />; })}<TM geo={GEO.sph} c="#ffd23f" p={[0, -0.04 * murcha, 0.08]} s={[0.28, 0.28, 0.16]} /></group></group></group></Traco.Provider>);

// ---------------- relógio de bolso ----------------
const ponteiro = (L: number, w: number, bola = 0) => { const s = new THREE.Shape(); s.moveTo(-w * 0.35, -0.16); s.lineTo(-w / 2, L * 0.62); s.lineTo(0, L); s.lineTo(w / 2, L * 0.62); s.lineTo(w * 0.35, -0.16); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.02 + bola, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 2 }); return g; };
export const PONT = { h: ponteiro(0.52, 0.17), m: ponteiro(0.84, 0.115) };
/** mostrador de raio 1 com números; `atraso` pinta de laranja os 4 riscos que faltam para o 12 */
export const pintaMostrador = (g: G, fundo = arte2() ? "#fff1cf" : "#fffbe9", atraso = true) => { g.fillStyle = fundo; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill(); g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2, b = i % 5 === 0, l = atraso && i > 55; g.strokeStyle = l ? "#ff6a1f" : INK; g.lineWidth = l ? 0.034 : b ? 0.03 : 0.013; g.beginPath(); g.moveTo(Math.sin(a) * 0.95, -Math.cos(a) * 0.95); g.lineTo(Math.sin(a) * (l ? 0.85 : b ? 0.85 : 0.905), -Math.cos(a) * (l ? 0.85 : b ? 0.85 : 0.905)); g.stroke(); }
  if (arte2()) { /* arte 2: nenhum número na imagem; doze marcas de tinta, vermelhas no 12, 3, 6 e 9 */ for (let n = 0; n < 12; n++) { const k = n % 3 === 0, w = k ? 0.056 : 0.032, L = k ? 0.2 : 0.145, q = k ? 0.7 : 0.72; g.save(); g.rotate((n * PI) / 6); g.fillStyle = k ? "#e2453a" : "#2f357c"; g.beginPath(); g.moveTo(-w, -q - L / 2); g.lineTo(w, -q - L / 2); g.lineTo(w * 0.62, -q + L / 2); g.lineTo(-w * 0.62, -q + L / 2); g.closePath(); g.fill(); g.restore(); } return; }
  g.fillStyle = INK; for (let n = 1; n < 13; n++) { const a = (n / 12) * PI * 2; g.save(); g.translate(Math.sin(a) * 0.7, -Math.cos(a) * 0.7 + 0.075); g.scale(0.01, 0.01); g.font = `800 ${n % 3 ? 19 : 25}px Baloo`; g.textAlign = "center"; g.fillText(String(n), 0, 0); g.restore(); } };
export const mostrT = (atraso = true) => desenho(`mostrador-${atraso}${arte2() ? "-2" : ""}`, 2.02, 2.02, 1000, (g) => pintaMostrador(g, undefined, atraso));
/** ângulos dos ponteiros (rad, + = horário) para h:m */
export const angH = (h: number, m: number) => (((h % 12) + m / 60) * PI) / 6; export const angM = (m: number) => (m * PI) / 30;
export const Ponteiros: React.FC<{ h: number; m: number; z?: number; seg?: number; c?: string }> = ({ h, m, z = 0, seg, c = INK }) => (<><group position={[0, 0, z]} rotation={[0, 0, -angH(h, m)]}><mesh geometry={PONT.h} material={toonM(c)} castShadow /></group><group position={[0, 0, z + 0.035]} rotation={[0, 0, -angM(m)]}><mesh geometry={PONT.m} material={toonM(c)} castShadow /></group>{seg === undefined ? null : <group position={[0, 0, z + 0.07]} rotation={[0, 0, -angM(seg)]}><mesh material={toonM("#e63b2e")} position={[0, 0.3, 0]}><boxGeometry args={[0.026, 0.95, 0.012]} /></mesh></group>}<TM geo={GEO.sph} c="#e63b2e" p={[0, 0, z + 0.075]} s={[0.15, 0.15, 0.08]} /></>);
const caixaG = (() => { const g = new THREE.LatheGeometry([[0.001, -0.2], [0.7, -0.19], [0.98, -0.12], [1.1, 0], [1.1, 0.07], [1.06, 0.13], [1.0, 0.14], [0.99, 0.1], [0.001, 0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 72); g.rotateX(PI / 2); return g; })();
const tampaG = (() => { const g = new THREE.LatheGeometry([[0.001, 0.13], [0.6, 0.115], [0.94, 0.06], [1.09, 0.0], [1.07, -0.035], [0.99, -0.03], [0.95, 0.0], [0.001, 0.03]].reverse().map(([x, y]) => new THREE.Vector2(x, y)), 72); g.rotateX(PI / 2); return g; })();
const espelhoM = desenho("espelho-tampa", 2, 2, 500, (g) => { const k = g.createLinearGradient(-1, -1, 1, 1); k.addColorStop(0, "#cfe6fb"); k.addColorStop(0.5, "#8fbfe6"); k.addColorStop(1, "#b9d6f2"); g.fillStyle = k; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill(); g.save(); g.clip(); g.fillStyle = "rgba(255,255,255,0.75)"; for (const [x, w] of [[-0.35, 0.2], [0.05, 0.07]]) { g.beginPath(); g.moveTo(x - 0.5, 1); g.lineTo(x + 0.5, -1); g.lineTo(x + 0.5 + w, -1); g.lineTo(x - 0.5 + w, 1); g.closePath(); g.fill(); } g.restore(); });
/** Relógio de bolso do Gil: raio 1 = raio do mostrador; olha para +z; dobradiça em cima (`tampa` 0 fechada, 1 aberta em pé, com o espelho virado para nós).
 *  `espelho` = o que o espelho mostra: nó desenhado num disco de raio 0,9 em z = 0. `corrente` = ponta solta da corrente, no espaço dele */
export const RelogioGil: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; t: number; h?: number; m?: number; seg?: number; tampa?: number; espelho?: React.ReactNode; corrente?: V3; elos?: number; cai?: number; ol?: number }> = ({ p, r, q, s = 0.05, t, h = 7, m = 0, seg, tampa = 1, espelho, corrente, elos = 11, cai = 1, ol = 1 }) => {
  const A = new THREE.Vector3(0, 1.62, 0), B = corrente ? new THREE.Vector3(...corrente) : A, d = B.distanceTo(A);
  return (<Traco.Provider value={0.045 * s * ol}><group position={p} rotation={r} quaternion={q} scale={s}>
    <TM geo={caixaG} c="#f0b93a" /><mesh material={toonM("#ffffff", "skin", mostrT(false))} position={[0, 0, 0.115]}><circleGeometry args={[0.985, 64]} /></mesh><Ponteiros h={h} m={m} z={0.13} seg={seg} />
    <TM geo={GEO.cyl} c="#c98a22" p={[0, 1.18, 0]} s={[0.3, 0.26, 0.3]} /><TM geo={GEO.tor} c="#f0b93a" p={[0, 1.5, 0]} s={[0.5, 0.5, 0.7]} />
    <group position={[0, 1.02, 0.14]} rotation={[-2.02 * tampa + (tampa > 0.9 ? 0.02 * Math.sin(t * 60) * (1 - tampa) : 0), 0, 0]}><group position={[0, -1.02, 0]}><TM geo={tampaG} c="#f5c64c" /><group rotation={[0, PI, 0]} position={[0, 0, -0.005]}><mesh material={toonM("#ffffff", "skin", espelhoM)}><circleGeometry args={[0.93, 64]} /></mesh><group rotation={[0, 0, PI]} position={[0, 0, 0.012]}>{espelho}</group></group></group></group>
    {corrente ? Array.from({ length: elos }, (_, i) => { const u = (i + 0.6) / elos, P = A.clone().lerp(B, u); P.y -= Math.sin(u * PI) * d * 0.28 * cai; const u2 = u + 0.02, Q = A.clone().lerp(B, u2); Q.y -= Math.sin(u2 * PI) * d * 0.28 * cai; const D = Q.sub(P); return <group key={i} position={P} quaternion={paraCima([D.x, D.y, D.z])}><TM geo={GEO.tor} c="#f5c64c" r={[0, i % 2 ? PI / 2 : 0.2, 0]} s={[0.26, 0.42, 0.55]} ol={0.8} /></group>; }) : null}
  </group></Traco.Provider>);
};

// ---------------- escada comprida ----------------
/** escada de `a` (pé) a `b` (topo), degraus a cada `passo` m */
export const EscadaL: React.FC<{ a: V3; b: V3; l?: number; passo?: number; c?: string; r?: number }> = ({ a, b, l = 0.56, passo = 0.3, c = "#e0a05a", r = 0.035 }) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.floor(L / passo), at = (u: number, x: number): V3 => [mix(a[0], b[0], u) + x, mix(a[1], b[1], u), mix(a[2], b[2], u)]; return (<>{[-1, 1].map((k) => <Seg key={k} a={at(0, (k * l) / 2)} b={at(1, (k * l) / 2)} r={r} c={c} />)}{Array.from({ length: n }, (_, i) => <Seg key={i} a={at((i + 0.5) / n, -l / 2)} b={at((i + 0.5) / n, l / 2)} r={r * 0.62} c="#c9813c" />)}</>); };
/** altura → ponto no eixo da escada (para prender pé e mão) */
export const naEscada = (a: V3, b: V3, y: number, dx = 0): V3 => { const u = (y - a[1]) / (b[1] - a[1]); return [mix(a[0], b[0], u) + dx, y, mix(a[2], b[2], u)]; };

// ---------------- pano de festa ----------------
export const PANO = { L: 9.4, H: 3.7, /** centro e meio-tamanho dos dois buracos, no pano (x, y a partir do centro) */ z0: [0, -0.02] as [number, number], z1: [2.72, -0.02] as [number, number], rx: 0.68, ry: 1.0, um: -2.6 };
const panoT = () => desenho("pano-100", PANO.L, PANO.H, 210, (g) => { const { L, H, rx, ry, z0, z1, um } = PANO; g.fillStyle = "#e8433f"; g.beginPath(); g.moveTo(-L / 2, -H / 2); g.lineTo(L / 2, -H / 2); g.lineTo(L / 2, H / 2 - 0.3); const n = 14; for (let i = 0; i < n; i++) { const x = L / 2 - ((i + 0.5) * L) / n; g.arc(x, H / 2 - 0.3, L / n / 2, 0, PI); } g.closePath(); g.fill(); g.lineWidth = 0.05; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#3f5fd0"; g.fillRect(-L / 2, -H / 2, L, 0.26); g.fillRect(-L / 2, -H / 2 + 0.26, L, 0.03); g.fillStyle = "#ffd23f"; for (let i = 0; i < n * 2; i++) { g.beginPath(); ell(g, -L / 2 + ((i + 0.5) * L) / n / 2, -H / 2 + 0.13, 0.055, 0.055); g.fill(); } for (let i = 0; i < n; i++) { g.beginPath(); ell(g, L / 2 - ((i + 0.5) * L) / n, H / 2 - 0.22, 0.09, 0.09); g.fill(); }
  g.lineJoin = "round"; const num = (f: () => void) => { g.beginPath(); f(); g.lineWidth = 0.2; g.strokeStyle = INK; g.stroke(); g.beginPath(); f(); g.fillStyle = "#ffd23f"; g.fill("evenodd"); g.save(); g.clip("evenodd"); g.fillStyle = "#fff0a8"; g.fillRect(-L / 2, -H / 2, L, 1.25); g.restore(); };
  num(() => { g.moveTo(um + 0.42, -1.42); g.lineTo(um + 0.42, 1.38); g.lineTo(um - 0.22, 1.38); g.lineTo(um - 0.22, -0.62); g.lineTo(um - 0.68, -0.36); g.lineTo(um - 0.68, -0.98); g.lineTo(um - 0.1, -1.42); g.closePath(); });
  for (const [x, y] of [z0, z1]) num(() => { g.ellipse(x, -y, rx + 0.44, ry + 0.42, 0, 0, PI * 2); g.closePath(); g.moveTo(x + rx, -y); g.ellipse(x, -y, rx, ry, 0, 0, PI * 2); g.closePath(); });
  g.globalCompositeOperation = "destination-out"; for (const [x, y] of [z0, z1]) { g.beginPath(); g.ellipse(x, -y, rx, ry, 0, 0, PI * 2); g.fill(); } g.globalCompositeOperation = "source-over"; g.lineWidth = 0.05; g.strokeStyle = INK; for (const [x, y] of [z0, z1]) { g.beginPath(); g.ellipse(x, -y, rx + 0.02, ry + 0.02, 0, 0, PI * 2); g.stroke(); } });
let panoM: THREE.MeshToonMaterial | undefined, panoD: THREE.MeshDepthMaterial | undefined;
/** Pano do «100» com os dois zeros VAZADOS: cabeça ou olho aparecem lá dentro. Centro em `p`, olha para +z. `cai` 0..1 desenrola de cima;
 *  `vento` 0..1 estufa e levanta a barra; `onda` balanço à toa */
export const Pano100: React.FC<{ p: V3; t: number; cai?: number; vento?: number; onda?: number; rz?: number }> = ({ p, t, cai = 1, vento = 0, onda = 0.03, rz = 0 }) => {
  const { L, H } = PANO, geo = React.useMemo(() => new THREE.PlaneGeometry(L, H, 120, 44), []);
  if (!panoM) { panoM = toonM("#ffffff", "soft", panoT(), { side: THREE.DoubleSide }).clone() as THREE.MeshToonMaterial; panoM.alphaTest = 0.5; panoD = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: panoT(), alphaTest: 0.5, side: THREE.DoubleSide }); }
  const P = geo.attributes.position; for (let iy = 0, i = 0; iy <= 44; iy++) for (let ix = 0; ix <= 120; ix++, i++) { const x = (ix / 120 - 0.5) * L, v = iy / 44, u = Math.min(v, cai), pl = Math.sin(x * 4.6 + 0.6) * 0.05 * (0.35 + v), w = onda * v * Math.sin(x * 1.1 + t * 3.2) + vento * v * v * (1.1 + 0.25 * Math.sin(x * 2 + t * 22)); P.setXYZ(i, x * (1 - 0.012 * vento), H / 2 - u * H + vento * v * v * 0.8, pl + w + (v > cai ? 0.06 : 0)); }
  P.needsUpdate = true; geo.computeVertexNormals(); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  return (<group position={p} rotation={[0, 0, rz]}><mesh geometry={geo} material={panoM} customDepthMaterial={panoD} castShadow receiveShadow /><TM geo={GEO.cyl} c="#8a5636" p={[0, H / 2, -0.02]} r={[0, 0, PI / 2]} s={[0.1, L + 0.3, 0.1]} />{cai < 0.985 ? <TM geo={GEO.cyl} c="#c9332f" p={[0, H / 2 - cai * H, 0.05]} r={[0, 0, PI / 2]} s={[0.12 + 0.34 * (1 - cai), L, 0.12 + 0.34 * (1 - cai)]} /> : null}</group>);
};
/** cordão de bandeirinhas de `a` a `b` */
const triG = (() => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, -1.15); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); })();
export const Bandeirinhas: React.FC<{ a: V3; b: V3; n?: number; s?: number; t: number; cai?: number }> = ({ a, b, n = 12, s = 0.3, t, cai = 0.12 }) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = A.distanceTo(B), pt = (u: number) => { const p = A.clone().lerp(B, u); p.y -= Math.sin(u * PI) * D * cai; return p; }, ry = Math.atan2(-(B.z - A.z), B.x - A.x); return (<>{Array.from({ length: n }, (_, i) => { const p = pt(i / n), q = pt((i + 1) / n), m = pt((i + 0.5) / n); return <React.Fragment key={i}><Seg a={[p.x, p.y, p.z]} b={[q.x, q.y, q.z]} r={0.018} c="#fff6e0" noOl /><group position={m} rotation={[0.18 * Math.sin(t * 3 + i * 0.9), ry, Math.atan2(q.y - p.y, Math.hypot(q.x - p.x, q.z - p.z)) * 0.8]}><TM geo={triG} c={["#ff5a4d", "#ffd23f", "#3f8ff0", "#ffffff", "#27c08a"][i % 5]} s={s} /></group></React.Fragment>; })}</>); };
/** pena que desce de lado a lado */
export const Pena: React.FC<{ p: V3; r?: V3; s?: number; c?: string }> = ({ p, r, s = 0.2, c = "#a9b4d0" }) => (<Traco.Provider value={0.03 * s}><group position={p} rotation={r} scale={s}><TM geo={GEO.mecha} c={c} s={[0.42, 1, 0.07]} /><TM geo={GEO.cyl} c="#f3f4fb" p={[0, -0.12, 0.03]} s={[0.035, 1.05, 0.035]} noOl /></group></Traco.Provider>);
export const espalha = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => f(i));
export const tique = (u: number, ts: number[], passo: number, d = 0.07) => ts.reduce((a, x) => a + passo * (sm(x, x + d, u) + 0.35 * Math.max(0, 1 - Math.abs(u - x - d) / 0.05)), 0);
