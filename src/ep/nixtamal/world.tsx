// Mundo do E24: a panela de nixtamal de brinquedo. Várias «ilhas» de cenário (cada plano mora numa): a cozinha da panela (origem), o cais,
// o campo do camponês, a mesa dos grãos, a mesa do metate/comal, a mó europeia, o consultório de 1735, o laboratório de 1937.
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf). A abertura e o último plano COMPARTILHAM as constantes POT, COOK_P,
// STONE e a função stoneY(): o quadro zero continua a queda do último quadro.
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Sph, V3, ease, fract, lerp, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Clouds, Puffs, Sky } from "../../toy/scenery";
import { Costume, Worker, blendPose, poseOf } from "../../toy/worker";
import type { Pose, PoseName } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, T } from "./cues";

const PI = Math.PI;
export const popK = (t: number, a: number, d = 0.25) => (t < a ? 0 : outBack(prog(t, a, a + d)));
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), Math.min(1, Math.max(0, k))).getHexString();

// ---------------------------------------------------------------- o quadro zero e o último quadro (UM SÓ conjunto de constantes)
export const POT: V3 = [0, 0, 0];             // centro da panela, no chão
export const POT_S = 0.75;                   // escala da panela (a mão da cozinheira alcança a boca)
export const WY0 = 2.0;                       // superfície da água, nas unidades da panela
export const WY = WY0 * POT_S;                // superfície da água no mundo
export const COOK_P: V3 = [-0.46, 0, -1.11];   // a cozinheira (e a avó): mesma posição, mesmo giro, mesma pose «drop»
export const COOK_POSE: PoseName = "drop";
export const STONE_Y0 = 1.88;                 // altura da pedra no quadro zero (t=0)
export const G_FALL = 7, V_FALL = 0.7;         // y(t) = STONE_Y0 - V_FALL·t - ½·G_FALL·t²  (vale para t<0 também)
export const stoneY = (tl: number) => STONE_Y0 - V_FALL * tl - 0.5 * G_FALL * tl * tl;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
/** tempo local da queda: a abertura usa t (0 = pedra a caminho da água); o último plano usa o último quadro = um quadro ANTES do quadro zero */
export const tlOpen = (t: number) => t;
export const tlLast = (t: number) => t - LAST_T - DT;
export const CAM0 = { pos: [0, 3.7, 3.9] as V3, look: [0, 2.0, -0.35] as V3, fov: 44 };

// ---------------------------------------------------------------- cinemática: onde a mão está (para pôr a pedra e o grão nos dedos)
const rot = (rx: number, rz: number, v: V3): V3 => {
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  return [x, y, z];
};
export const handAt = (p: V3, yaw: number, scale: number, pose: PoseName, t: number, side: 1 | -1 = 1): V3 => handOf(p, yaw, scale, poseOf(pose, t), side);
export const handOf = (p: V3, yaw: number, scale: number, ps: Pose, side: 1 | -1 = 1): V3 => {
  const a = side === 1 ? ps.r : ps.l;
  const up = rot(a.rx, a.rz, [0, -0.34, 0]), fx = rot(a.rx, a.rz, [0, -0.32 * Math.cos(a.el), 0.32 * Math.sin(a.el)]);
  let x = side * 0.37 + up[0] + fx[0] * 1, y = 1.32 + up[1] + fx[1] - 0.0, z = up[2] + fx[2];
  // o antebraço sai do cotovelo: (up) + rot(up-frame)(fore): aproximado com a mesma rotação (suficiente para posicionar)
  const l = ps.lean; [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= scale; y = y * scale + ps.hop * scale; z *= scale;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};

// ---------------------------------------------------------------- personagens
const SKIN = "#c98a5b";
export const COOK: Costume = { skin: SKIN, top: "#f3ead7", bottom: "#c98a5b", kilt: "#2f6fb0", kiltLen: 0.78, flare: 0.52, hat: "none", hatC: "#000", hair: "#1c120d", braid: true, female: true, boot: "#8a5a32", belt: "#d23c3c", sleeves: false, trim: "#d23c3c" };
export const ABUELA: Costume = { ...COOK, hair: "#d8d8dc", braid: false, bun: true, apron: "#f4f4f2", skin: "#bf825a", kilt: "#2f6fb0" };
const KID: Costume = { ...COOK, kilt: "#d6a23a", top: "#f3ead7", trim: "#2f6fb0", braid: false, bun: false, hair: "#1c120d" };
const BOY: Costume = { skin: SKIN, top: "#f3ead7", bottom: "#f3ead7", hat: "none", hair: "#1c120d", hatC: "#000", boot: "#8a5a32", belt: "#d23c3c", sleeves: false };
const PEAS = (skin: string): Costume => ({ skin, top: "#8a7a5a", bottom: "#5a4632", hat: "cap", hatC: "#6b5a3a", scarf: "#6f87a3", boot: "#3a2b24", sleeves: true, belt: "#3a2a20" });
const DOC: Costume = { scarf: "#6f87a3", skin: "#e8b890", top: "#f4f0e6", bottom: "#2a2f3a", kilt: "#f4f0e6", kiltLen: 0.85, flare: 0.5, hat: "cap", hatC: "#2a2a30", boot: "#2a2420", sleeves: true, belt: "#6b4423" };
const LAB: Costume = { scarf: "#6f87a3", skin: "#e8b890", top: "#ffffff", bottom: "#2a3a4a", kilt: "#ffffff", kiltLen: 0.95, flare: 0.46, hat: "none", hair: "#3a2a1a", hatC: "#000", boot: "#2a2420", sleeves: true };

// ---------------------------------------------------------------- a cozinha da panela (origem)
export const STONE_COL = "#f7f3e8";
const FLOOR = "#a8744a";
const Fire: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <G>{[30, 150, 270].map((deg, i) => {
    const a = (deg * PI) / 180, fl = 0.8 + 0.25 * Math.sin(t * 17 + i * 2.1) + 0.12 * Math.sin(t * 29 + i);
    return (
      <G key={i} p={[Math.cos(a) * 0.42, 0.28, Math.sin(a) * 0.42]} sc={[1, Math.max(0.01, fl * k), 1]}>
        <Cone rad={0.2} h={0.95} seg={5} p={[0, 0.45, 0]} c="#ff7a1a" o={{ emissive: "#ff6a10", ei: 1.2 }} cast={false} />
        <Cone rad={0.11} h={0.6} seg={5} p={[0, 0.33, 0]} c="#ffd24a" o={{ emissive: "#ffc830", ei: 1.4 }} cast={false} />
      </G>
    );
  })}</G>
);

/** panela de barro sobre três pedras com água. wk = 0 clara, 1 amarelada (a cal). rip = tempo desde a queda da pedra na água (ondas) */
export const Pot: React.FC<{ t: number; wk: number; rip: number; fire?: boolean; lid?: boolean }> = ({ t, wk, rip, fire = true }) => {
  const wc = qcol("#9fd8f4", "#efd96a", wk);
  return (
    <G sc={POT_S}>
      {[90, 210, 330].map((deg, i) => { const a = (deg * PI) / 180; return <Sph key={i} rad={0.5} p={[Math.cos(a) * 0.9, 0.24, Math.sin(a) * 0.9]} sc={[1, 0.9, 1]} c={i % 2 ? "#85817a" : "#928e86"} ws={8} hs={6} />; })}
      {fire ? <Fire t={t} /> : null}
      <Sph rad={0.98} p={[0, 1.15, 0]} sc={[1, 0.86, 1]} c="#b8602f" ws={16} hs={12} />
      <Cyl rt={0.66} rb={0.84} h={0.34} p={[0, 1.92, 0]} c="#a85428" seg={16} open o={{ side: "double" }} />
      <Cyl rt={0.74} rb={0.7} h={0.1} p={[0, 2.12, 0]} c="#8a4220" seg={16} open o={{ side: "double" }} />
      <Cyl rt={0.64} h={0.05} p={[0, WY0, 0]} c={wc} o={{ emissive: wc, ei: 0.35 }} cast={false} seg={16} />
      {rip > 0 && rip < 1.8 ? [0, 0.14, 0.3].map((d, i) => { const u = prog(rip, d, d + 0.9); return u > 0 && u < 1 ? <Cyl key={i} rt={0.14 + u * 0.5} rb={0.14 + u * 0.5} h={0.03} p={[0, WY0 + 0.04, 0]} c="#ffffff" o={{ opacity: 0.8 * (1 - u), emissive: "#ffffff", ei: 0.5, depthWrite: false }} cast={false} seg={16} /> : null; }) : null}
      {rip > 0.02 && rip < 1.6 ? <Puffs t={t} p={[0, WY0 + 0.1, 0]} n={5} period={1.3} rise={1.3} size={0.2} c="#ffffff" drift={[0.1, 0, 0]} /> : null}
    </G>
  );
};

/** a pedra branca (cal): tl = tempo local da queda. antes de tocar a água ela cai; depois some (afunda) */
export const LimeStone: React.FC<{ tl: number; x?: number; z?: number; spin?: number }> = ({ tl, x = 0, z = 0, spin = 0 }) => {
  const y = stoneY(tl);
  if (y < WY) return null;
  return (
    <G p={[x, y, z]} r={[tl * 3 + spin, tl * 2, 0.4]}>
      <Sph rad={0.3} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} />
    </G>
  );
};

/** a cozinha: era = «then» cabana de barro (paredes, prateleira, milho pendurado) ou «now» azulejo, geladeira, lâmpada */
const Setting: React.FC<{ now: boolean; t: number }> = ({ now, t }) => (
  <G>
    <Box s={[60, 0.4, 60]} p={[0, -0.2, 0]} c={FLOOR} o={{ rough: 0.95 }} />
    <Box s={[7, 0.05, 5]} p={[-2.2, 0.03, 0.8]} c="#c9a35a" cast={false} />
    {/* a parede do fundo: a faixa central (|x| < 2.5), a única que o quadro zero enxerga, é IGUAL nas duas épocas */}
    <Box s={[5.2, 8, 0.6]} p={[0, 4, -4.3]} c="#c9965f" o={{ rough: 1 }} />
    {now ? (
      <G>
        <Box s={[6, 8, 0.6]} p={[-5.6, 4, -4.3]} c="#f2efe6" /><Box s={[6, 8, 0.6]} p={[5.6, 4, -4.3]} c="#f2efe6" />
        {Array.from({ length: 3 }, (_, i) => Array.from({ length: 4 }, (_, j) => [-1, 1].map((sd) => <Box key={`${i}-${j}-${sd}`} s={[1.9, 1.9, 0.1]} p={[sd * (3.4 + i * 2), 0.9 + j * 2, -3.95]} c={(i + j) % 2 ? "#2f6fb0" : "#f4f1e8"} cast={false} />)))}
        <Box s={[2.6, 6, 2.2]} p={[-6.8, 3, -2.8]} c="#e9edf0" o={{ rough: 0.4 }} /><Box s={[0.12, 1.6, 0.2]} p={[-5.45, 3.4, -1.65]} c="#9aa4ad" />
        <Cyl rt={0.05} h={2} p={[4.2, 7, -2.6]} c="#2a2a2a" seg={5} /><Sph rad={0.34} p={[4.2, 5.9, -2.6]} c="#fff7c8" o={{ emissive: "#fff2a0", ei: 1.3 }} ws={10} hs={8} cast={false} />
        <Box s={[3.0, 0.2, 1]} p={[5.8, 3.9, -3.5]} c="#7a4a2a" /><Cyl rt={0.35} h={1} p={[5.0, 4.5, -3.5]} c="#3a8fe0" seg={10} /><Cyl rt={0.3} h={0.8} p={[6.2, 4.4, -3.5]} c="#f2c230" seg={10} />
      </G>
    ) : (
      <G>
        <Box s={[6, 8, 0.6]} p={[-5.6, 4, -4.3]} c="#c9965f" o={{ rough: 1 }} /><Box s={[6, 8, 0.6]} p={[5.6, 4, -4.3]} c="#c9965f" o={{ rough: 1 }} />
        <Box s={[0.6, 8, 12]} p={[-8, 4, 0.5]} c="#b8854f" o={{ rough: 1 }} cast={false} />
        <Box s={[3.4, 0.2, 1]} p={[5.0, 3.9, -3.6]} c="#6b4a2a" />
        {[0, 1, 2].map((i) => <Sph key={i} rad={0.5 - i * 0.05} p={[4.0 + i * 1.0, 4.5 - i * 0.04, -3.6]} sc={[1, 1.15, 1]} c={["#b8602f", "#a85428", "#c47a3a"][i]} ws={10} hs={8} />)}
        {[0, 1, 2, 3, 4].map((i) => <G key={i} p={[-5.4 + i * 0.5, 5.2, -3.7]}><Cyl rt={0.02} h={1.2} p={[0, 0.6, 0]} c="#6b4a2a" seg={4} /><Cyl rt={0.17} rb={0.12} h={0.8} p={[0, -0.2, 0]} c={i % 2 ? "#f2c230" : "#e8b020"} seg={8} /></G>)}
        <Cone rad={13} h={4.5} seg={8} p={[0, 10, 0]} c="#c8a24a" o={{ flat: true, rough: 1 }} cast={false} />
      </G>
    )}
  </G>
);

export const Cook: React.FC<{ t: number; costume: Costume; pose?: PoseName }> = ({ t, costume, pose = COOK_POSE }) => <Worker p={COOK_P} yaw={0} pose={poseOf(pose, t)} t={t} scale={1.25} c={costume} />;

// ---------------------------------------------------------------- o campo do camponês (ilha em z=-170): quadro zero, o preço numa pessoa, o último plano
export const FIELD: V3 = [0, 0, -170];
/** O QUADRO ZERO E O ÚLTIMO PLANO USAM A MESMA CÂMERA, O MESMO CAMPONÊS E O MESMO GESTO DA COLHER (uma função de tempo local: eatPose(tl)) */
/** variante do quadro zero (e do último plano): A = padrão, B = rosto bem fechado, C = rente à tigela, ângulo baixo */
export const FZ: "A" | "B" | "C" = "B";
const FZ_CAMS = {
  A: { pos: [0.1, 2.3, 5.5] as V3, look: [-0.35, 2.0, 0.3] as V3, fov: 38 },
  B: { pos: [0.5, 2.4, 4.8] as V3, look: [0.1, 2.25, 0.3] as V3, fov: 38 },
  C: { pos: [-0.3, 0.5, 3.6] as V3, look: [-0.1, 1.75, 0.3] as V3, fov: 56 },
};
export const FZ_CAM = FZ_CAMS[FZ];
/** fim da aproximação do 1º segundo (só na B): rosto vermelho de espiral centrado, ≥55% da largura */
export const FZ_END = { pos: [-0.75, 2.3, 3.6] as V3, look: [-0.25, 2.15, 0.25] as V3, fov: 36 };
export const FZ_YAW = -0.75;
export const PEAS_SICK = "#d4563c";
const EAT_P = 1.1, EAT_X0 = 0.68; // no quadro zero a colher está a meio caminho da boca (subindo); o último quadro é um quadro ANTES
const lift = (x: number) => (x < 0.12 ? 0 : x < 0.6 ? sstep((x - 0.12) / 0.48) : x < 0.76 ? 1 : 1 - sstep((x - 0.76) / 0.24));
export const eatPose = (tl: number, o: { P?: number; x0?: number; bowl?: boolean; wob?: number; dip?: number; lmin?: number } = {}): Pose => {
  const P = o.P ?? EAT_P, x0 = o.x0 ?? EAT_X0, wob = o.wob ?? 0, lm = o.lmin ?? 0, L = lm + (1 - lm) * lift(fract(tl / P + x0));
  return {
    // braço: da tigela (L=0: ponta da colher à frente e abaixo) até a boca (L=1: cotovelo aberto, antebraço para cima e para dentro) — resolvido numericamente
    l: poseOf("belly", 0).l, r: { rx: lerp(-0.5, 0.15, L), rz: lerp(0.1, 0.75, L), el: lerp(0.6, 2.75, L) },
    hx: 0.14 + 0.1 * L, hy: 0.22 * L + 0.1 * wob * Math.sin(tl * 2.1), hz: 0.14 * wob * Math.sin(tl * 3.2), lean: 0.1 + 0.05 * wob * Math.sin(tl * 2.3), hop: 0,
  };
};
/** a ponta da colher (L=0,47 além da mão), no mundo local do camponês: a tigela fica embaixo dela */
const rotX = (v: V3, a: number): V3 => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)];
const rotZ = (v: V3, a: number): V3 => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]];
const spoonTip = (ps: Pose, yaw: number, scale: number, L = 0.465): V3 => {
  const U = (v: V3) => rotX(rotZ(v, ps.r.rz), ps.r.rx), F = (v: V3) => U(rotX(v, -ps.r.el));
  const e = U([0, -0.34, 0]), h = F([0, -0.32, 0]), t = F([0, -L, 0]);
  let x = 0.37 + e[0] + h[0] + t[0], y = 1.32 + e[1] + h[1] + t[1], z = e[2] + h[2] + t[2];
  [y, z] = [y * Math.cos(ps.lean) - z * Math.sin(ps.lean), y * Math.sin(ps.lean) + z * Math.cos(ps.lean)];
  x *= scale; y *= scale; z *= scale;
  return [x * Math.cos(yaw) + z * Math.sin(yaw), y, -x * Math.sin(yaw) + z * Math.cos(yaw)];
};
const BOWL_TIP = spoonTip(eatPose(-EAT_X0 * EAT_P), FZ_YAW, 1.25);
const BOWL_P: V3 = [BOWL_TIP[0], BOWL_TIP[1] - 0.4, BOWL_TIP[2]];
const Bowl: React.FC<{ p: V3 }> = ({ p }) => (
  <G p={p}><Cyl rt={0.5} rb={0.32} h={0.34} p={[0, 0.17, 0]} c="#b8602f" seg={12} /><Cyl rt={0.44} h={0.04} p={[0, 0.34, 0]} c="#f2c230" o={{ emissive: "#f2c230", ei: 0.4 }} seg={12} cast={false} />
    <Sph rad={0.2} p={[0.05, 0.4, 0]} sc={[1, 0.4, 1]} c="#ffd84a" cast={false} ws={8} hs={6} /></G>
);
/** «?» em blocos (3D), como o letreiro CAL */
const QGLY = ["111", "001", "011", "000", "010"];
const QMark: React.FC<{ t: number; p: V3; a: number; s?: number }> = ({ t, p, a, s = 1 }) => {
  const u = 0.2, k = popK(t, a, 0.3) * s;
  return <G p={[p[0], p[1] + 0.08 * Math.sin(t * 3 + p[0]), p[2]]} sc={k} r={[0, 0.12 * Math.sin(t * 2 + p[0]), 0]}>{QGLY.map((row, ry) => row.split("").map((v, rx) => v === "1" ? <Box key={`${ry}${rx}`} s={[u * 0.96, u * 0.96, 0.22]} p={[(rx - 1) * u, (2 - ry) * u, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.6 }} cast={false} /> : null))}</G>;
};

const EuropeBack: React.FC = () => (
  <G>
    <Box s={[6.4, 4.6, 4]} p={[-3.4, 2.3, -9]} c="#b9b2a2" /><Cone rad={5.0} h={2.6} seg={4} p={[-3.4, 5.9, -9]} r={[0, PI / 4, 0]} sc={[1.15, 1, 0.8]} c="#b0402a" o={{ flat: true }} />
    <Box s={[1.2, 2.2, 0.2]} p={[-3.4, 1.1, -6.95]} c="#4a2e1a" cast={false} /><Box s={[1.0, 1.0, 0.2]} p={[-5.4, 2.8, -6.95]} c="#2a3a4a" cast={false} /><Box s={[1.0, 1.0, 0.2]} p={[-1.6, 2.8, -6.95]} c="#2a3a4a" cast={false} />
    <Box s={[1.5, 1.9, 1.5]} p={[1.6, 0.95, -3.5]} c="#d2cbb8" /><Cone rad={1.2} h={0.95} seg={4} p={[1.6, 2.35, -3.5]} r={[0, PI / 4, 0]} c="#b0402a" o={{ flat: true }} />
    <Box s={[0.6, 0.8, 0.2]} p={[1.6, 1.2, -2.7]} c="#2a2a30" cast={false} /><Sph rad={0.2} p={[1.6, 1.1, -2.65]} c="#d4a63a" o={{ emissive: "#d4a63a", ei: 0.4 }} ws={8} hs={6} cast={false} />
    <Box s={[0.14, 0.75, 0.14]} p={[1.6, 3.1, -3.5]} c="#2a1a0a" cast={false} /><Box s={[0.5, 0.14, 0.14]} p={[1.6, 3.25, -3.5]} c="#2a1a0a" cast={false} />
  </G>
);
const Field: React.FC<{ t: number }> = ({ t }) => {
  const fz = t < T.mexico + 0.12, last = t >= T.poreso - 0.12, zero = fz || last;
  const e7 = !fz && !last && t >= T.quien - 0.12 && t < T.mejor + 0.12;
  const t0 = e7 ? T.quien : T.enferm;
  const tl = last ? t - LAST_T - DT : fz ? t : t - t0;          // tempo local do gesto
  // quadro zero: colher JÁ na boca, rosto são; no 1º segundo o rosto avermelha e os olhos começam a girar. O último plano é o mesmo estado são (a emenda).
  const red = last ? 0 : fz ? ease(t, 0.05, 1.05) : 1, spin = last ? 0 : fz ? ease(t, 0.12, 0.9) : 1;
  const sick = zero ? red : e7 ? 1 : ease(t, T.piel, T.piel + 0.4), mind = zero ? spin : e7 ? 1 : ease(t, T.razon, T.razon + 0.5);
  const skin = qcol("#e0aa82", PEAS_SICK, sick);
  const fall = !zero && !e7 ? ease(t, T.morian, T.morian + 0.4) : 0;   // «morían»: ele cai de costas
  const pose = eatPose(tl, { wob: zero ? 0.3 + 0.7 * spin : 0.35 + 0.65 * mind });
  return (
    <G p={FIELD}>
      <Box s={[120, 0.4, 120]} p={[0, -0.2, 0]} c="#86b050" o={{ rough: 1 }} />
      <EuropeBack />
      {Array.from({ length: 18 }, (_, i) => { const x = -26 + (i % 9) * 6.2 + rnd(i) * 1.2, z = -5 - Math.floor(i / 9) * 4 - rnd(i + 3) * 1.5, sw = 0.05 * Math.sin(t * 1.7 + i); return Math.abs(x + 3) < 7 && z < -7 ? null : <G key={i} p={[x, 0, z]} r={[0, 0, sw]}><Cyl rt={0.1} h={3.2} p={[0, 1.6, 0]} c="#5fa03a" seg={5} /><Cyl rt={0.14} rb={0.1} h={0.9} p={[0.14, 2.0, 0]} c="#f2c230" seg={6} /></G>; })}
      <G p={[0, 0.35 * fall, 0]} r={[-PI / 2 * fall, 0, 0]}>
        <Worker p={[0, 0, 0]} yaw={FZ_YAW + 0.04 * Math.sin(tl * 2)} pose={pose} t={tl} scale={1.25} c={PEAS(skin)} mustache prop="spoon" dizzy={mind > 0.04 ? 3.5 * mind : 0} />
      </G>
      {e7 ? <G p={[1.0, 2.35, 0.1]} sc={popK(t, T.quien, 0.3) * 0.5}><Kernel sc={0.5} peel={1} /><Padlock p={[0, 0, 0.55]} open={0} sc={0.7} /></G> : null}
      <G vis={fall < 0.3}>
        <Cyl rt={0.42} rb={0.48} h={BOWL_P[1]} p={[BOWL_P[0], BOWL_P[1] / 2, BOWL_P[2]]} c="#7a4a2a" seg={9} />
        <Bowl p={BOWL_P} />
      </G>
    </G>
  );
};
export const dayK = (t: number) => 1;

const Kernel: React.FC<{ p?: V3; sc?: number; peel?: number; r?: V3; soft?: number; cut?: number }> = ({ p = [0, 0, 0], sc = 1, peel = 0, r, soft = 0, cut = 0 }) => {
  const core = qcol("#f2c230", "#fff0a0", soft), fall = peel * peel;
  return (
    <G p={p} sc={sc} r={r}>
      <Sph rad={1} sc={[0.95, 1.3, 0.72]} c={core} ws={14} hs={10} o={{ emissive: core, ei: 0.18 + 0.4 * soft }} />
      <Cone rad={0.36} h={0.5} seg={5} p={[0, -1.3, 0]} r={[PI, 0, 0]} c="#fff1c8" />
      {cut > 0.02 ? <Sph rad={1} sc={[0.8 * cut, 1.12 * cut, 0.07]} p={[0, 0.02, 0.6]} c="#fff6c8" o={{ emissive: "#ffe9a0", ei: 0.8 }} cast={false} ws={14} hs={10} /> : null}
      {peel < 0.995 ? (
        <G p={[peel * 0.9, -fall * 3.2, peel * 0.5]} r={[0, 0, -peel * 0.9]}>
          <Sph rad={1.08} sc={[1.0, 1.36, 0.78]} c="#b87a1e" ws={14} hs={10} ps={0} pl={PI * (0.9 - 0.25 * peel)} o={{ opacity: 0.9 * (1 - fall), side: "double", depthWrite: false }} cast={false} />
        </G>
      ) : null}
    </G>
  );
};
export const Padlock: React.FC<{ p: V3; open: number; sc?: number }> = ({ p, open, sc = 1 }) => (
  <G p={p} sc={sc}>
    <Box s={[1.2, 1.0, 0.5]} p={[0, 0, 0]} c="#2e3440" o={{ metal: 0.6, rough: 0.35, emissive: "#151a22", ei: 0.35 }} />
    <Box s={[0.18, 0.2, 0.55]} p={[0, -0.05, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.8 }} cast={false} />
    <G p={[-0.36 + open * 0.2, 0.5 + open * 0.55, 0]} r={[0, 0, -open * 0.55]}>
      <Box s={[0.17, 0.7, 0.2]} p={[0, 0.3, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} /><Box s={[0.17, 0.7, 0.2]} p={[0.72, 0.3 - open * 0.12, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} />
      <Box s={[0.89, 0.17, 0.2]} p={[0.36, 0.67, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} />
    </G>
  </G>
);

const Back: React.FC<{ c: string }> = ({ c }) => <Box s={[90, 50, 0.5]} p={[0, 14, -9]} c={c} o={{ rough: 1 }} cast={false} recv={false} />;
const Stage: React.FC<{ p: V3; c?: string; w?: number }> = ({ p, c = "#c49a63", w = 16 }) => <Box s={[w, 0.5, w]} p={[p[0], -0.25 + p[1], p[2]]} c={c} o={{ rough: 0.95 }} />;
const Stars3: React.FC<{ t: number; a: number; p: V3 }> = ({ t, a, p }) => (
  <G p={p}>{Array.from({ length: 8 }, (_, i) => { const u = prog(t, a + 0.03 * i, a + 1.0), ang = (i / 8) * 2 * PI; return u <= 0 || u >= 1 ? null : <Sph key={i} rad={0.1} p={[Math.cos(ang) * 2.2 * u, Math.sin(ang) * 1.6 * u + 0.4, 0.6]} c={["#ffd400", "#5cff7a", "#4ab8ff", "#ff6bb5"][i % 4]} o={{ emissive: "#ffffff", ei: 0.8 }} cast={false} ws={6} hs={4} sc={1 - u * 0.6} />; })}</G>
);


const Tortilla: React.FC<{ fold: number; crack: number; col: string; beans?: boolean; p?: V3; split?: number }> = ({ fold, crack, col, beans, p = [0, 0, 0], split = 0 }) => {
  // duas metades de disco com dobradiça no eixo z: cada metade sobe fold rad (≈1,45 = dobrada em concha)
  const half = (sgn: 1 | -1) => (
    <G key={sgn} p={[sgn * split * 1.6, 0.1 + split * 0.9 * (sgn === 1 ? 1 : 0.3) - split * split * 0.2, sgn * split * 0.9]} r={[0, 0, sgn * (fold + split * 0.5 * sgn)]}>
      <Cyl rt={1.5} h={0.18} c={col} seg={16} tl={PI} ts={sgn === 1 ? 0 : PI} o={{ rough: 0.9, side: "double" }} />
    </G>
  );
  return (
    <G p={p}>
      {half(1)}{half(-1)}
      {crack > 0.02 && split < 0.5 ? [-0.9, 0, 0.9].map((z, i) => <Box key={i} s={[0.12, 0.22, 1.0 * crack]} p={[0, 0.2, z]} r={[0, 0.25 * (i - 1), 0]} c="#3a2208" cast={false} />) : null}
      {beans ? <G p={[0, 0.3, 0]}>{[[-0.3, 0.1], [0.05, -0.5], [0.3, 0.4], [-0.1, 0.8], [0.25, -0.1], [-0.2, -0.8], [0.1, 1.0]].map(([x, z], i) => <Sph key={i} rad={0.2} p={[x, 0, z]} c="#4a2a18" sc={[1.2, 0.8, 0.9]} ws={7} hs={5} />)}</G> : null}
    </G>
  );
};


// ---------------------------------------------------------------- estações novas (cada plano mora numa ilha)
export const ST_A: V3 = [-170, 0, 0];   // as duas mãos com o mesmo grão
export const ST_P: V3 = [-210, 0, 0];   // a polenta de manhã e de noite
export const ST_Q: V3 = [-250, 0, 0];   // os cem mil
export const ST_D: V3 = [-290, 0, 0];   // os médicos
export const ST_F: V3 = [-330, 0, 0];   // a família à mesa
export const ST_E: V3 = [-370, 0, 0];   // a tortilha
export const ST_C: V3 = [-410, 0, 0];   // a panela de uma noite
export const ST_J: V3 = [-530, 0, 0];   // o grão com cadeado
export const ST_K: V3 = [-570, 0, 0];   // a mó europeia
export const ST_N: V3 = [-690, 0, 0];   // o laboratório de 1937
export const ST_R: V3 = [-730, 0, 0];   // a fila de avós
export const ST_Z: V3 = [-770, 0, 0];   // o fundo do cartão de receita
export const ST = { A: ST_A, P: ST_P, Q: ST_Q, D: ST_D, F: ST_F, E: ST_E, C: ST_C, J: ST_J, K: ST_K, N: ST_N, R: ST_R, Z: ST_Z };

const Ear: React.FC<{ p: V3; sc?: number; r?: V3 }> = ({ p, sc = 1, r }) => (
  <G p={p} sc={sc} r={r}>
    <Cyl rt={0.4} rb={0.3} h={1.9} p={[0, 0.95, 0]} c="#f2c230" seg={10} /><Cone rad={0.4} h={0.5} seg={10} p={[0, 2.15, 0]} c="#f2c230" />
    {Array.from({ length: 6 }, (_, ry) => Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 2 * PI + (ry % 2) * 0.45; return <Sph key={`${ry}${k}`} rad={0.11} p={[Math.cos(a) * 0.36, 0.3 + ry * 0.3, Math.sin(a) * 0.36]} c="#ffe066" o={{ emissive: "#f2c230", ei: 0.25 }} ws={6} hs={4} cast={false} />; }))}
    {[0, 1, 2].map((i) => <Cone key={i} rad={0.34} h={1.5} seg={5} p={[Math.cos(i * 2.1) * 0.22, 0.05, Math.sin(i * 2.1) * 0.22]} r={[Math.sin(i * 2.1) * 0.5, 0, -Math.cos(i * 2.1) * 0.5 + PI]} c="#5fa03a" cast={false} />)}
  </G>
);
const Hand: React.FC<{ p: V3; skin: string; sleeve: string }> = ({ p, skin, sleeve }) => (
  <G p={p}>
    <Cyl rt={0.36} rb={0.46} h={3} p={[0, -0.9, 0.7]} r={[0.35, 0, 0]} c={sleeve} seg={10} />
    <Sph rad={0.78} p={[0, 0.1, 0.1]} sc={[1.05, 0.7, 0.9]} c={skin} ws={12} hs={8} />
    {[0, 1, 2, 3].map((i) => <Sph key={i} rad={0.2} p={[(i - 1.5) * 0.4, 0.75 + (i === 0 || i === 3 ? -0.1 : 0), 0.85]} sc={[0.9, 1.9, 0.9]} c={skin} ws={8} hs={6} />)}
    <Sph rad={0.22} p={[0.85, 0.55, 0.45]} sc={[0.9, 1.5, 0.9]} c={skin} ws={8} hs={6} />
  </G>
);
/** «Es el mismo grano»: o mesmo grão amarelo numa mão de camponês europeu e numa de cozinheira */
const StationA: React.FC<{ t: number }> = ({ t }) => {
  const k = 1 + 0.12 * Math.sin(Math.min(1, prog(t, T.grano, T.grano + 0.5)) * PI), eq = popK(t, T.grano + 0.35, 0.3);
  return (
    <G p={ST_A}>
      <Box s={[14, 40, 0.5]} p={[-7, 10, -5]} c="#3a5a8a" o={{ rough: 1 }} cast={false} recv={false} /><Box s={[14, 40, 0.5]} p={[7, 10, -5]} c="#d0702f" o={{ rough: 1 }} cast={false} recv={false} />
      <Stage p={[0, 0, 0]} c="#9a7a54" />
      <Hand p={[-2.0, 1.3, 0]} skin="#e0aa82" sleeve="#8a7a5a" /><Hand p={[2.0, 1.3, 0]} skin="#c98a5b" sleeve="#f3ead7" />
      <Ear p={[-2.0, 1.45, 0.1]} sc={0.8 * k} r={[0, t * 0.8, 0]} /><Ear p={[2.0, 1.45, 0.1]} sc={0.8 * k} r={[0, t * 0.8, 0]} />
      <G p={[0, 2.4, 0.3]} sc={Math.max(eq, 0.001)}>
        <Box s={[1.5, 0.34, 0.3]} p={[0, 0.34, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.6 }} cast={false} /><Box s={[1.5, 0.34, 0.3]} p={[0, -0.34, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.6 }} cast={false} />
      </G>
    </G>
  );
};
/** polenta de manhã (sol) e de noite (lua) */
const StationP: React.FC<{ t: number }> = ({ t }) => {
  const night = ease(t, T.noche - 0.1, T.noche + 0.25), bg = qcol("#8fd0ff", "#0c1a3a", night);
  const sunK = popK(t, T.manana - 0.05, 0.3) * (1 - night), moonK = popK(t, T.noche - 0.02, 0.3);
  return (
    <G p={ST_P}>
      <Box s={[90, 50, 0.5]} p={[0, 14, -9]} c={bg} o={{ rough: 1 }} cast={false} recv={false} />
      <Stage p={[0, 0, 0]} c="#9a6a3a" />
      <Box s={[10, 0.4, 3.6]} p={[0, 0.8, 0.9]} c="#7a4a2a" /><Box s={[0.5, 0.8, 0.5]} p={[-4.4, 0.4, 1.8]} c="#5a3a20" /><Box s={[0.5, 0.8, 0.5]} p={[4.4, 0.4, 1.8]} c="#5a3a20" />
      <Cyl rt={1.5} rb={0.95} h={1.0} p={[0, 1.55, 0.9]} c="#b8602f" seg={16} /><Cyl rt={1.35} h={0.1} p={[0, 2.05, 0.9]} c="#f2c230" o={{ emissive: "#f2c230", ei: 0.4 }} seg={16} cast={false} />
      <Sph rad={1.1} p={[0, 2.1, 0.9]} sc={[1, 0.5, 1]} c="#ffd84a" o={{ emissive: "#f2c230", ei: 0.3 }} ws={12} hs={8} />
      {[[-2.0, -0.2, 0, 1.45, PEAS("#e0aa82")], [0, -0.9, 0.7, 1.35, { ...PEAS("#e0aa82"), hat: "none" as const, female: true, hair: "#3a2a1a", bun: true, top: "#7a6a8a" }], [2.0, -0.2, 1.4, 1.2, PEAS("#d9a07a")]].map(([x, z, ph, sc, cs], i) => <Worker key={i} p={[x as number, 0, z as number]} yaw={(x as number) * -0.1} pose={{ ...eatPose(t + (ph as number), { P: 1.0, x0: 0.2, wob: 0, lmin: 0.3 }), l: poseOf("idle", 0).l }} t={t} scale={sc as number} c={cs as Costume} prop="spoon" />)}
      <Puffs t={t} p={[0, 3.0, 0.9]} n={5} period={1.4} rise={1.8} size={0.5} c="#ffffff" drift={[0.2, 0, 0]} />
      <G p={[-2.3, 6.6, -3]} sc={Math.max(sunK, 0.001)} r={[0, 0, t * 0.6]}>
        <Sph rad={1.2} c="#ffd400" o={{ emissive: "#ffb800", ei: 1.0 }} cast={false} />
        {Array.from({ length: 8 }, (_, i) => <G key={i} r={[0, 0, (i / 8) * 2 * PI]}><Cone rad={0.26} h={0.8} seg={4} p={[0, 1.7, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 1.0 }} cast={false} /></G>)}
      </G>
      <G p={[2.3, 6.6, -3]} sc={Math.max(moonK, 0.001)}>
        <Sph rad={1.2} c="#f4f1d8" o={{ emissive: "#fff6c0", ei: 1.0 }} cast={false} /><Sph rad={1.1} p={[0.55, 0.3, 0.8]} c="#0c1a3a" o={{ emissive: "#0c1a3a", ei: 1 }} cast={false} />
      </G>
      {night > 0.5 ? Array.from({ length: 14 }, (_, i) => <Sph key={i} rad={0.18} p={[(rnd(i) - 0.5) * 18, 4 + rnd(i + 3) * 7, -4]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1.2 }} ws={4} hs={3} cast={false} />) : null}
    </G>
  );
};
/** os cem mil: uma plateia de camponeses doentes (o contador é do painel) */
const StationQ: React.FC<{ t: number }> = ({ t }) => {
  const rows: [number, number][] = [[-2.4, 1.2], [-0.8, 1.5], [0.8, 1.5], [2.4, 1.2], [-1.6, -1.6], [0, -1.8], [1.6, -1.6]];
  return (
    <G p={ST_Q}>
      <Box s={[90, 50, 0.5]} p={[0, 14, -9]} c="#4a1030" o={{ rough: 1 }} cast={false} recv={false} />
      <Stage p={[0, 0, 0]} c="#5a2a3a" w={22} />
      {rows.map(([x, z], i) => <Worker key={i} p={[x, 0, z]} yaw={-x * 0.08} pose={poseOf("belly", t + i * 0.7)} t={t + i} scale={1.05} c={PEAS(PEAS_SICK)} dizzy={3 + (i % 3)} />)}
    </G>
  );
};
/** os médicos: três fundos (palpite 1, palpite 2, «nadie pudo probar la causa») */
const StationD: React.FC<{ t: number }> = ({ t }) => {
  const ph = t < T.infec - 0.15 ? 0 : t < C3 - 0.05 ? 1 : 2;
  const bg = ["#8a5a1e", "#1f6a6a", "#4a1a78"][ph];
  return (
    <G p={ST_D}>
      <Box s={[90, 50, 0.5]} p={[0, 14, -9]} c={bg} o={{ rough: 1 }} cast={false} recv={false} />
      <Stage p={[0, 0, 0]} c={["#6b4a2a", "#3a5a5a", "#5a4a6a"][ph]} />
      <Worker p={[-2.1, 0, 0.4]} yaw={0.5} pose={poseOf(ph === 2 ? "think" : "point", t)} t={t} scale={1.25} c={DOC} />
      <Worker p={[2.1, 0, 0.4]} yaw={-0.5} pose={poseOf(ph === 1 ? "write" : "think", t)} t={t} scale={1.25} c={DOC} />
      {ph === 0 ? (
        <G p={[0, 0, 0]}>
          <Box s={[2.2, 1.4, 2.2]} p={[0, 0.7, 0]} c="#7a7a82" />
          <G p={[0, 3.0, 0]} r={[0, t * 0.5, 0.15]}>
            <Cyl rt={0.62} rb={0.5} h={2.8} c="#c9a02a" seg={10} /><Cone rad={0.62} h={0.8} seg={10} p={[0, 1.7, 0]} c="#c9a02a" />
            {[[0.5, 0.6, 0.1], [-0.4, -0.3, 0.3], [0.2, -0.9, -0.5], [-0.5, 0.9, -0.2], [0.3, 0.1, 0.55]].map(([x, y, z], i) => <Sph key={i} rad={0.26} p={[x, y, z]} c="#3a4a22" ws={7} hs={5} />)}
            <Cone rad={0.7} h={1.8} seg={5} p={[0, -0.9, 0]} r={[PI, 0, 0]} c="#5a7a3a" />
          </G>
        </G>
      ) : null}
      {ph === 1 ? (
        <G p={[0, 3.4 + 0.2 * Math.sin(t * 3), 0]} r={[0, t * 0.8, 0]}>
          <Sph rad={1.3} c="#7adf4a" o={{ emissive: "#3a8f1a", ei: 0.4 }} />
          {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI, b = (i % 3) - 1; return <Cone key={i} rad={0.28} h={0.9} seg={5} p={[Math.cos(a) * 1.7, b * 0.9, Math.sin(a) * 1.7]} r={[0, 0, -a + PI / 2]} c="#4aaf2a" />; })}
          <Sph rad={0.2} p={[-0.5, 0.2, 1.4]} c="#14202b" ws={6} hs={5} /><Sph rad={0.2} p={[0.5, 0.2, 1.4]} c="#14202b" ws={6} hs={5} />
        </G>
      ) : null}
      {ph === 2 ? <><QMark t={t} p={[-2.1, 3.9, 0.4]} a={C3} s={1.4} /><QMark t={t} p={[2.1, 3.9, 0.4]} a={C3 + 0.12} s={1.4} /><QMark t={t} p={[0, 4.4, -1]} a={T.probar + 0.4} s={1.8} /></> : null}
    </G>
  );
};
/** a família à mesa (México): a cozinheira, a avó e a criança */
const StationF: React.FC<{ t: number }> = ({ t }) => {
  const eat = (ph: number): Pose => ({ ...eatPose(t + ph, { P: 1.3, x0: 0.3, bowl: false, wob: 0, lmin: 0.45 }), l: poseOf("idle", 0).l });
  return (
    <G p={ST_F}>
      <Box s={[60, 40, 0.5]} p={[0, 10, -5]} c="#c9965f" o={{ rough: 1 }} cast={false} recv={false} />
      <Stage p={[0, 0, 0]} c="#a8744a" w={24} />
      <Worker p={[-1.6, 0, -0.6]} yaw={0.15} pose={eat(0)} t={t} scale={1.2} c={COOK} prop="taco" />
      <Worker p={[0.1, 0, -1.0]} yaw={0} pose={eat(0.5)} t={t} scale={1.15} c={ABUELA} prop="taco" />
      <Worker p={[1.7, 0, -0.6]} yaw={-0.15} pose={eat(0.9)} t={t} scale={0.95} c={KID} prop="taco" />
      <Box s={[5.6, 0.3, 1.8]} p={[0, 1.0, 0.7]} c="#7a4a2a" /><Box s={[0.4, 1.0, 0.4]} p={[-2.5, 0.5, 1.4]} c="#5a3a20" /><Box s={[0.4, 1.0, 0.4]} p={[2.5, 0.5, 1.4]} c="#5a3a20" />
      {[-1.6, 0.1, 1.7].map((x, i) => <G key={i} p={[x, 1.15, 0.8]}><Cyl rt={0.4} rb={0.28} h={0.26} p={[0, 0.13, 0]} c="#b8602f" seg={12} /><Cyl rt={0.33} h={0.05} p={[0, 0.25, 0]} c="#f0d070" seg={12} cast={false} /></G>)}
      <QMark t={t} p={[0, 4.6, -0.5]} a={T.porque - 0.05} s={1.0} />
    </G>
  );
};
const Tort2: React.FC<{ t: number }> = ({ t }) => {
  // tortilha sem cal: dobra e quebra ✖; com cal: dobra inteira
  const f1 = ease(t, T.sincal2, T.rompe - 0.1) * 0.95, c1 = ease(t, T.rompe - 0.2, T.rompe + 0.05), brk = ease(t, T.rompe, T.rompe + 0.7);
  const f2 = ease(t, T.querian + 0.15, T.querian + 1.0) * 1.2;
  return t < T.querian - 0.05 ? <G p={[0, 1.2, 0]}><Tortilla fold={f1} crack={c1} col="#e6d7a8" split={brk} /></G> : <G p={[0, 1.2, 0]}><Tortilla fold={f2} crack={0} col="#f0d070" /></G>;
};
const StationE: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_E}>
    <Back c={t < T.querian - 0.05 ? "#7a1a22" : "#1f7a6a"} />
    <Stage p={[0, 0, 0]} c="#9a7a54" />
    <Tort2 t={t} />
    {t >= T.querian + 0.9 ? <Stars3 t={t} a={T.querian + 0.9} p={[0, 3.2, 1]} /> : null}
  </G>
);
/** a panela de uma noite (a lua cruza; água amarela com grãos) */
const StationC: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_C}>
    <Stage p={[0, 0, 0]} c="#7a5a3a" />
    <G sc={1.3}><Pot t={t} wk={1} rip={0} fire={false} /></G>
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI + 0.4, rr = 0.2 + 0.4 * rnd(i + 5); return <Sph key={i} rad={0.2} p={[Math.cos(a) * rr * 1.3, 2.0 + 0.03 * Math.sin(t * 2 + i), Math.sin(a) * rr * 1.3]} sc={[0.9, 0.7, 0.7]} c="#f2c230" ws={8} hs={6} />; })}
    {t > T.cal ? <Stars3 t={t} a={T.cal} p={[0, 3.6, 0.8]} /> : null}
  </G>
);
/** o grão com a vitamina presa: cadeado, o corpo puxa ✖, a cal abre */
const StationJ: React.FC<{ t: number }> = ({ t }) => {
  const bg = t < C5 ? "#1f7a6a" : t < T.lacal - 0.05 ? "#b8581c" : "#4a1a78";
  const padK = popK(t, T.encerr - 0.08, 0.25), open = ease(t, T.libera, T.libera + 0.5), cal = ease(t, T.lacal, T.libera);
  return (
    <G p={ST_J}>
      <Back c={bg} />
      <Stage p={[0, 0, 0]} c="#c9a35a" />
      <Kernel p={[t < C5 ? -1.4 : 0, 2.2, 0]} sc={t < C5 ? 0.9 : 1.35} peel={1} r={[0, 0.3 * Math.sin(t * 1.3), 0]} soft={open * 0.4} />
      {t < C5 ? <G p={[1.7, 0.8 + 0.1 * Math.sin(t * 4), 1.2]}><Sph rad={0.55} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} /></G> : null}
      {padK > 0.01 ? <Padlock p={[0, 1.7, 1.5]} open={open} sc={padK * 1.25} /> : null}
      {t >= T.cuerpo - 0.3 && t < T.lacal - 0.05 ? (
        <Worker p={[-1.7 - 0.2 * Math.abs(Math.sin((t - T.cuerpo) * 9)), 0, 0.8]} yaw={1.0} pose={{ ...poseOf("pull", t), l: { rx: -2.3, rz: 0.15, el: 0 }, r: { rx: -2.3, rz: -0.15, el: 0 }, lean: 0.25 + 0.15 * Math.sin((t - T.cuerpo) * 9) }} t={t} scale={1.7 * popK(t, T.cuerpo - 0.3, 0.3)} c={PEAS(PEAS_SICK)} />
      ) : null}
      {t >= T.lacal - 0.05 ? <G p={[-3.4 + 2.6 * cal, 4.6 - 1.6 * cal, 1.0]}><Sph rad={0.55} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} /></G> : null}
      {open > 0.05 ? <Stars3 t={t} a={T.libera + 0.1} p={[0, 3.8, 1.5]} /> : null}
    </G>
  );
};
/** a mó europeia: o grão passa, a vitamina continua presa (cadeado fechado) */
const StationK: React.FC<{ t: number }> = ({ t }) => {
  const ang = (t - T.sincal) * 3.4, grains = Math.max(0, 1 - ease(t, T.sincal + 0.4, T.sincal + 1.2));
  return (
    <G p={ST_K}>
      <Back c="#2a3a5a" />
      <Stage p={[0, 0, 0]} c="#7e8896" />
      <Cyl rt={3.2} h={0.7} p={[0, 0.8, 0]} c="#8a8f98" o={{ flat: true, rough: 1 }} seg={18} />
      <G p={[0, 1.6 + 0.04 * Math.sin(t * 9), 0]} r={[0, ang, 0]}><Cyl rt={3.0} h={0.7} c="#a2a7b0" o={{ flat: true, rough: 1 }} seg={18} /><Box s={[4.4, 0.3, 0.3]} p={[2.2, 0.7, 0]} c="#6b4a2a" /></G>
      <Cyl rt={3.5} rb={3.7} h={0.1} p={[0, 0.5, 0]} c="#d8dce2" cast={false} seg={18} />
      {grains > 0.02 ? <G p={[0, 2.5, 0]} sc={grains}><Kernel sc={0.6} /></G> : null}
      <G p={[4.2, 1.5, 2.2]}><Kernel peel={1} sc={0.9} /><Padlock p={[0, 0, 0.8]} open={0} sc={0.7} /></G>
      <Puffs t={t} p={[3.0, 1.0, 0]} n={6} period={1.1} rise={0.8} size={0.7} c="#ffffff" drift={[0.9, 0, 0]} on={ease(t, T.sincal + 0.3, T.sincal + 0.9)} />
    </G>
  );
};
/** o laboratório de 1937: o frasco «B3» */
const StationN: React.FC<{ t: number }> = ({ t }) => {
  const k = ease(t, T.vit2 + 0.1, T.m1937 + 0.3);
  return (
    <G p={ST_N}>
      <Box s={[30, 0.4, 30]} p={[0, -0.2, 0]} c="#dfe9ee" />
      <Box s={[16, 12, 0.4]} p={[0, 6, -5]} c="#bfd8e0" /><Box s={[10, 0.5, 4]} p={[0, 1.8, -1]} c="#9aa8b2" />
      <G p={[0, 2.1, -1]} sc={1.6}>
        <Sph rad={1.0} p={[0, 0.9, 0]} c="#d8f2ff" o={{ opacity: 0.45, depthWrite: false, rough: 0.1, side: "double" }} cast={false} />
        <Sph rad={0.86} p={[0, 0.85, 0]} sc={[1, 0.62, 1]} c="#ffd24a" o={{ emissive: "#ffb000", ei: 0.5 + 0.5 * k }} ws={14} hs={8} />
        <Cyl rt={0.28} h={0.9} p={[0, 2.0, 0]} c="#d8f2ff" o={{ opacity: 0.45, depthWrite: false, side: "double" }} cast={false} seg={10} />
        <Box s={[0.9, 0.55, 0.05]} p={[0, 0.85, 1.0]} c="#ffffff" cast={false} />
      </G>
      <Worker p={[-4, 0, 0.8]} yaw={0.7} pose={poseOf("point", t)} t={t} scale={1.25} c={LAB} />
      {k > 0.3 ? <Stars3 t={t} a={T.m1937} p={[0, 5.0, -0.5]} /> : null}
    </G>
  );
};
const StationZ: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_Z}>
    <Back c={t < T.europa ? "#2f5d3a" : "#243a5a"} />
    <Stage p={[0, 0, 0]} c={t < T.europa ? "#6a8a4a" : "#4a5a7a"} />
  </G>
);
/** a fila de avós de lenço vermelho, uma a mais a cada «Y la suya»; a panela passa para trás no tempo */
const GR: [number, number][] = [[-1.6, 1.0], [-0.6, -1.6], [0.4, -4.2], [1.4, -6.8], [2.4, -9.4]];
const GCOL = ["#2f6fb0", "#8a3a2a", "#3a7a4a", "#7a5a9a", "#a07a2a"];
const StationR: React.FC<{ t: number }> = ({ t }) => {
  const appear = [-1, T.suya0, T.suya1, T.mas, T.tres];
  // cada «Y la suya»: a avó que aparece ATRÁS estende a panela e a passa para a da frente (a câmera recua e a mostra)
  const hand = [0, T.suya0, T.suya1, T.mas, T.tres].map((a, i) => (i === 0 ? 0 : ease(t, a + 0.05, a + 0.5)));
  const idx = hand.reduce((s, h, i) => (h > 0.001 ? i : s), 0), u = idx === 0 ? 0 : hand[idx];
  const from = GR[idx], to = GR[Math.max(0, idx - 1)];
  const bgK = prog(t, T.suya0, T.anos);
  const pot: V3 = idx === 0 ? [GR[0][0], 0.6, GR[0][1] + 1.0] : [lerp(from[0], to[0], u), 0.7 + 1.1 * Math.sin(u * PI), lerp(from[1], to[1], u) + 1.0];
  return (
    <G p={ST_R}>
      <Box s={[90, 50, 0.5]} p={[0, 14, -22]} c={qcol("#f0d08a", "#26245a", bgK)} o={{ rough: 1 }} cast={false} recv={false} />
      <Box s={[16, 0.5, 60]} p={[0, -0.25, -14]} c={qcol("#c89a62", "#4a3a5a", bgK)} o={{ rough: 0.95 }} />
      {GR.map(([x, z], i) => {
        const k = i === 0 ? 1 : popK(t, appear[i], 0.3), giving = i > 0 && t >= appear[i] && t < appear[i] + 0.6;
        return k > 0.01 ? <Worker key={i} p={[x, 0, z]} yaw={x > 0 ? -0.25 : 0.25} pose={poseOf(giving || (i === 0 && idx === 0) ? "pour" : "idle", t + i)} t={t + i} scale={1.25 * k} c={{ ...ABUELA, kilt: GCOL[i] }} /> : null;
      })}
      <G p={pot} sc={0.8}><Pot t={t} wk={1} rip={0} fire={false} /></G>
    </G>
  );
};

/** o selo «B3» em blocos (3D) */
const GB = ["110", "101", "110", "101", "110"], G3 = ["111", "001", "011", "001", "111"];
const Seal: React.FC<{ t: number; p: V3; a: number; sc?: number }> = ({ t, p, a, sc = 1 }) => {
  const k = popK(t, a, 0.3) * sc, u = 0.2;
  if (k < 0.01) return null;
  return (
    <G p={[p[0], p[1] + 0.1 * Math.sin(t * 3), p[2]]} sc={k} r={[0, 0.1 * Math.sin(t * 2), 0]}>
      <Cyl rt={0.85} h={0.16} r={[PI / 2, 0, 0]} c="#2faa5a" o={{ emissive: "#1f8a3a", ei: 0.5 }} cast={false} seg={20} />
      <Box s={[0.9, 0.22, 0.1]} p={[0, 0, 0.12]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.4 }} cast={false} /><Box s={[0.22, 0.9, 0.1]} p={[0, 0, 0.12]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.4 }} cast={false} />
    </G>
  );
};

// ---------------------------------------------------------------- o céu
export const NIGHT = (t: number) => t >= T.noche2 && t < T.parece;
const SkyDome: React.FC<{ t: number }> = ({ t }) => {
  if (NIGHT(t)) return <mesh position={ST_C}><sphereGeometry args={[330, 24, 14]} /><meshBasicMaterial color="#0c1a30" side={THREE.BackSide} fog={false} /></mesh>;
  return null;
};
const NightBits: React.FC<{ t: number }> = ({ t }) => {
  if (!NIGHT(t)) return null;
  return (
    <G p={ST_C}>
      {Array.from({ length: 70 }, (_, i) => <Sph key={i} rad={0.55} p={[(rnd(i) - 0.5) * 150, 10 + rnd(i + 3) * 70, -90 - rnd(i + 8) * 50]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1.2 }} ws={4} hs={3} cast={false} />)}
      <Sph rad={8} p={[lerp(-22, 22, prog(t, T.noche2, T.parece)), 34, -90]} c="#f4f1d8" o={{ emissive: "#fff6c0", ei: 1.1 }} cast={false} ws={14} hs={10} />
    </G>
  );
};

// ---------------------------------------------------------------- a cozinha (origem): o taco, a pedra, a cozinheira, a avó
const Kitchen: React.FC<{ t: number }> = ({ t }) => {
  const tl = t - T.antes;                                     // 0 = o instante em que ela solta a pedra (a queda vem de «antes de moler»)
  const bite1 = t >= T.mexico - 0.05 && t < T.grano - 0.05, bite2 = t >= T.frijoles - 0.12 && t < T.ciencia;
  const stoneShot = t >= T.copio - 0.05 && t < T.noche2, wide = t >= T.paso - 0.1 && t < T.copio, shrug = t >= T.mejor - 0.1 && t < C6, abu = t >= T.tu - 0.12 && t < T.suya0 + 0.1;
  const wk = ease(tl, 0.2, 1.5), rip = stoneShot ? tl - 0.27 : -1;
  const pose: Pose = bite1 ? eatPose(t - T.mexico, { P: 1.5, x0: 0.3, bowl: false, wob: 0, lmin: 0.68 }) : bite2 ? eatPose(t - T.frijoles, { P: 1.7, x0: 0.2, bowl: false, wob: 0, lmin: 0.6 })
    : poseOf(stoneShot ? COOK_POSE : wide || shrug ? "present" : abu ? "scoop" : "idle", t);
  const biting = bite1 || bite2;
  return (
    <G>
      <Setting now={false} t={t} />
      <Pot t={t} wk={wk} rip={rip} />
      {stoneShot ? <LimeStone tl={Math.max(tl, -0.1)} /> : null}
      <Worker p={COOK_P} yaw={0} pose={biting ? { ...pose, l: poseOf("idle", 0).l } : pose} t={t} scale={1.25} c={abu ? ABUELA : COOK} prop={biting ? "taco" : "none"} />
      {shrug ? <QMark t={t} p={[COOK_P[0], 3.15, COOK_P[2]]} a={T.sabian - 0.1} s={1.1} /> : null}
      {abu ? <Puffs t={t} p={[0, 1.7, 0]} n={7} period={1.7} rise={1.9} size={0.34} c="#ffffff" drift={[0.25, 0, 0]} /> : null}
    </G>
  );
};

// ---------------------------------------------------------------- o mundo
const on = (t: number, a: number, b: number) => t >= a - 0.12 && t < b + 0.12;
export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Sky />{NIGHT(t) ? null : <Clouds t={t} />}
    <SkyDome t={t} /><NightBits t={t} />
    <Kitchen t={t} />
    {t < T.mexico + 0.12 || on(t, T.enferm, C2) || on(t, T.quien, T.mejor) || t >= T.poreso - 0.12 ? <Field t={t} /> : null}
    {on(t, T.grano, C1) ? <StationA t={t} /> : null}
    {on(t, C1, T.enferm) ? <StationP t={t} /> : null}
    {on(t, C2, T.medicos) ? <StationQ t={t} /> : null}
    {on(t, T.medicos, T.mientras) ? <StationD t={t} /> : null}
    {on(t, T.mientras, T.paso) ? <StationF t={t} /> : null}
    {on(t, T.noche2, T.parece) ? <StationC t={t} /> : null}
    {on(t, T.parece, T.sincal) ? <StationJ t={t} /> : null}
    {on(t, T.sincal, T.quien) ? <StationK t={t} /> : null}
    {on(t, C6, T.frijoles) ? <StationE t={t} /> : null}
    {on(t, T.ciencia, T.tu) ? <StationN t={t} /> : null}
    {on(t, T.suya0, T.poreso) ? <StationR t={t} /> : null}
    {on(t, T.paso, T.copio) ? <StationZ t={t} /> : null}
  </>
);
export { C1, C2, C3, C4, C5, C6, C7 };
export { blendPose };
