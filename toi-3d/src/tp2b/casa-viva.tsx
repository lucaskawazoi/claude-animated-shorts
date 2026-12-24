// TP2 · o banheiro da casa deles, vivido. Em casa ninguém ri: a Lia é a juíza da luta dele contra o tubo de pasta. Ela entra na ponta do pé, some quando a tampa voa e bate o gongo no fim.
// Quem nem percebe: o gato na prateleira e a dentadura da avó, que dorme no copo (e treme junto). Rastro: a régua de altura no batente (ele parou, a Lia não), o colete e o capacete da mãe.
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { F, P, Pose, World, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, rnd, sm, win } from "../v4/num";
import { V } from "../v4/l1-util";
import { GEO, INK, Seg, TM, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Gato } from "../v4/coisas";
import { Patinho } from "../v4/coisas-l4";
import * as THREE from "three";
import { LIA } from "./gente";

export const PIA = 0.62;
/** segundo do filme em que a porta abre, a tampa voa e o gongo bate */
export const ABRE_P = 51.35, VOA = 53.12, GONGO = [54.95, 55.14];
export const portaCasa = (t: number) => 1.42 * ease("back", cl((t - ABRE_P) / 0.42));
/** o sininho de recreio que a Lia usa de gongo */
const Gongo: React.FC<{ bate: number }> = ({ bate }) => <group rotation={[0.1, 0, 0.9 * bate]}><TM geo={GEO.capo} c="#8a4a2a" p={[0, 0.02, 0]} s={[0.035, 0.05, 0.035]} ol={0.6} /><TM geo={GEO.hemi} c="#ffcf3a" p={[0, 0.085, 0]} r={[PI, 0, 0]} s={[0.13, 0.16, 0.13]} ol={0.8} /><TM geo={GEO.tor} c="#ffe07a" p={[0, 0.09, 0]} r={[PI / 2, 0, 0]} s={[0.14, 0.14, 0.12]} noOl /><TM geo={GEO.sphL} c={INK} p={[0.04 * bate, 0.105, 0]} s={0.035} noOl /></group>;
const VIDRO = new THREE.MeshBasicMaterial({ color: "#c9f1ff", transparent: true, opacity: 0.28, depthWrite: false });
/** a dentadura da avó no copo: treme com a força, bate os dentes quando estoura */
const Dentadura: React.FC<{ p: V3; t: number; k: number }> = ({ p, t, k }) => { const b = 0.012 * k * Math.abs(Math.sin(t * 34)), arco = (s: number) => <group position={[0, 0.056 + s * (0.013 + b), 0.004]} rotation={[0, 0, 0.04 * Math.sin(t * 40) * k]}><Cx s={[0.082, 0.02, 0.05]} p={[0, s * 0.012, 0]} c="#ff8fb4" rd={0.009} ol={0.4} />{[-2, -1, 0, 1, 2].map((i) => <Cx key={i} s={[0.0145, 0.018, 0.012]} p={[i * 0.0152, -s * 0.003, 0.024 - 0.003 * i * i * 0.6]} c="#ffffff" rd={0.004} noOl />)}</group>;
  return (<group position={p} rotation={[0, -0.3, 0.02 * k * Math.sin(t * 50)]}>{arco(1)}{arco(-1)}<mesh geometry={GEO.cyl} material={VIDRO} position={[0, 0.07, 0]} scale={[0.13, 0.14, 0.13]} renderOrder={5} /><TM geo={GEO.torF} c="#eafaff" p={[0, 0.14, 0]} r={[PI / 2, 0, 0]} s={[0.13, 0.13, 0.08]} noOl />{[0, 1, 2].map((i) => { const u = (t * 0.7 + i / 3) % 1; return <TM key={i} geo={GEO.sphL} c="#ffffff" p={[0.03 * (i - 1), 0.05 + 0.08 * u, 0.045]} s={0.012 * (1 - 0.4 * u)} noOl />; })}</group>); };

/** a Lia em cada segundo: espia, entra na ponta do pé, abaixa quando a tampa voa, corre até a pia e bate o gongo */
const lia = (t: number): { p: Pose; w: World } => { const vai = sm(53.75, 54.35, t), x = mix(mix(0.74, 0.62, sm(ABRE_P + 0.3, ABRE_P + 1.0, t)), 0.74, vai), z = mix(mix(-1.62, -1.34, sm(ABRE_P + 0.3, ABRE_P + 1.0, t)), -0.96, vai), foge = win(t, VOA + 0.02, VOA + 0.5, 0.07), bt = Math.max(...GONGO.map((g) => Math.exp(-Math.abs(t - g) * 14))), anda = (t > ABRE_P + 0.3 && t < ABRE_P + 1.0) || (vai > 0 && vai < 1) ? Math.abs(Math.sin(t * 15)) : 0;
  const p = seq(t, [[0, P(F.sagaz, { np: 0.1, cy: -0.2, ny: -0.25, gx: -0.5, m0: [-0.05, -0.3, 0.5], m1: [0.2, 0.05, 0.7], h0: "solta", h1: "punho" })], [ABRE_P + 1.05, P(F.esperanca, { ny: -0.2, gx: -0.6, np: 0, m0: [-0.1, 0.12, 0.62], h0: "punho" }), 0.16], [VOA + 0.03, P(F.susto, { ny: 0, gx: 0.3, gy: 0.6, m0: [0.0, 0.62, 0.36], h0: "aberta" }), 0.06], [VOA + 0.5, P(F.espanto, { ny: -0.25, gx: -0.7, mo: 0.16, m0: [-0.1, -0.2, 0.6], h0: "solta" }), 0.14], [54.4, P(F.determinado, { ny: -0.35, gx: -0.8, mc: 0.2, m0: [0.0, -0.6, 0.3], m1: [0.3, 0.4, 0.55] }), 0.16], [GONGO[0] - 0.05, P(F.alegre, { ny: -0.3, gx: -0.5, np: -0.08, m1: [0.3, 0.86, 0.3] }), 0.1], [55.32, P(F.fofo, { ny: -0.45, gx: -0.8, nr: 0.14, m0: [-0.1, 0.0, 0.7], h0: "joia" as any }), 0.14]]);
  return { p: { ...p, cp: (p.cp ?? 0) + 0.55 * foge, y: 0.03 * anda - 0.02 * bt, nr: (p.nr ?? 0) + 0.1 * bt }, w: { pos: [x, 0.02 * vai, z], ry: mix(-0.35, -0.5, vai), pl0: [-0.8, -0.5, 0.3], pl1: [0.8, -0.4, 0.3] } }; };

export const CasaViva: React.FC<{ c: Ctx; cam: Cam; perto?: boolean }> = ({ c, cam, perto }) => { const t = c.t, forca = t < VOA ? sm(51.3, 52.4, t) : Math.exp(-(t - VOA) * 3), bt = Math.max(...GONGO.map((g) => (t >= g - 0.06 ? Math.cos((t - g) * 40) * Math.exp(-(t - g) * 9) : 0))), pulo = (i: number) => 0.05 * Math.abs(Math.sin(PI * cl((t - 54.56 - 0.05 * i) / 0.24))) + 0.004 * forca * Math.abs(Math.sin(t * 40 + i));
  return (<>
    {/* o corredor de casa atrás da porta: papel de parede e os três retratos */}<mesh position={[0.92, 1.05, -1.69]}><planeGeometry args={[0.84, 2.08]} /><meshBasicMaterial color="#ffb877" /></mesh>{[0.68, 0.9, 1.12].map((x, i) => <group key={i} position={[x, 1.42 + 0.06 * (i % 2), -1.684]}><mesh><planeGeometry args={[0.17, 0.21]} /><meshBasicMaterial color="#8a4a2a" /></mesh><mesh position={[0, 0, 0.002]}><planeGeometry args={[0.13, 0.17]} /><meshBasicMaterial color={["#fff3dc", "#d9f4ff", "#ffe1ec"][i]} /></mesh><mesh position={[0, 0.005, 0.004]}><circleGeometry args={[0.04, 20]} /><meshBasicMaterial color={["#ffffff", "#ffffff", "#ffffff"][i]} /></mesh><mesh position={[0, 0.03, 0.005]}><circleGeometry args={[0.042, 20, 0, PI]} /><meshBasicMaterial color={["#c9c2d8", "#2b2764", "#9a4a24"][i]} /></mesh></group>)}
    {/* a régua de altura: os riscos dele (verdes) empilhados no mesmo lugar, os da Lia (rosa) subindo */}<Cx s={[0.085, 2.12, 0.075]} p={[0.445, 1.06, -1.66]} c="#ffffff" rd={0.015} />{[0.98, 1.0, 1.015, 1.022, 1.026].map((y, i) => <Seg key={i} a={[0.41, y, -1.618]} b={[0.475, y + 0.003, -1.618]} r={0.0055} c="#12907f" noOl />)}{[0.52, 0.63, 0.74, 0.84, 0.93].map((y, i) => <Seg key={`l${i}`} a={[0.41, y, -1.618]} b={[0.455, y + 0.003, -1.618]} r={0.0055} c="#ff5f97" noOl />)}
    {/* quem trabalha de noite pendura aqui: o colete e o capacete da mãe */}<group position={[-1.12, 1.33, -1.56]} rotation={[0.03 * Math.sin(t * 1.3), 0, 0]}><Cx s={[0.3, 0.42, 0.05]} p={[0, -0.23, 0]} c="#ff8a1f" rd={0.03} />{[-0.08, 0.08].map((x) => <Cx key={x} s={[0.04, 0.42, 0.056]} p={[x, -0.23, 0]} c="#fff27a" rd={0.01} noOl />)}<Cx s={[0.3, 0.04, 0.057]} p={[0, -0.32, 0]} c="#e8f0ff" rd={0.01} noOl /></group>
    <group position={[-0.56, 1.745, -1.58]} rotation={[0, 0.3, 0]}><TM geo={GEO.hemi} c="#ffd23f" s={[0.3, 0.28, 0.32]} ol={0.8} /><Cx s={[0.3, 0.02, 0.38]} p={[0, 0.01, 0.03]} c="#ffb81f" rd={0.01} ol={0.6} /><Cx s={[0.05, 0.03, 0.26]} p={[0, 0.135, 0]} c="#ffe78a" rd={0.012} noOl /></group>
    <Gato p={[-0.88, 1.745, -1.56]} ry={0.25} s={0.82} t={t * 0.8} dorme={t < VOA + 0.1 || t > VOA + 0.95} sus={0.5 * win(t, VOA + 0.08, VOA + 0.9, 0.08)} />
    <Dentadura p={[perto ? 0.585 : 0.6, PIA, perto ? -0.1 : 0.0]} t={t} k={cl(forca + 0.5 * Math.abs(bt))} />
    {/* a torcida: os patinhos da Lia */}{perto ? [0].map((i) => <group key={i} position={[[-0.02, 0.5][i], PIA + pulo(i), [-0.12, 0.13][i]]} rotation={[0, [0.7, -1.1][i], 0.12 * Math.sin(t * 14 + i) * sm(54.5, 54.6, t)]}><Patinho p={[0, 0, 0]} s={0.5 + 0.06 * rnd(i)} /></group>) : null}
    {t < ABRE_P ? null : <V c={c} d={LIA} cam={cam.p} q={perto ? 1100 : 800} seed={12} at={(u) => lia(u + c.t - c.tt)} mao1={<Gongo bate={bt} />} />}</>); };
void kf; void toonM;
