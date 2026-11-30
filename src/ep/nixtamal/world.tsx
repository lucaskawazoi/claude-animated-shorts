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
const PEAS = (skin: string): Costume => ({ skin, top: "#8a7a5a", bottom: "#5a4632", hat: "cap", hatC: "#6b5a3a", boot: "#3a2b24", sleeves: true, belt: "#3a2a20" });
const DOC: Costume = { skin: "#e8b890", top: "#f4f0e6", bottom: "#2a2f3a", kilt: "#f4f0e6", kiltLen: 0.85, flare: 0.5, hat: "cap", hatC: "#2a2a30", boot: "#2a2420", sleeves: true, belt: "#6b4423" };
const LAB: Costume = { skin: "#e8b890", top: "#ffffff", bottom: "#2a3a4a", kilt: "#ffffff", kiltLen: 0.95, flare: 0.46, hat: "none", hair: "#3a2a1a", hatC: "#000", boot: "#2a2420", sleeves: true };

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

// ---------------------------------------------------------------- o cais e o navio (ilha em x=+160)
export const DOCK: V3 = [160, 0, 0];
const Ship: React.FC<{ t: number }> = ({ t }) => {
  const u = ease(t, T.europa + 0.05, T.piedra + 0.2), bob = 0.18 * Math.sin(t * 2.4);
  return (
    <G p={[3 + u * 22, 0.4 + bob, -14 - u * 50]} r={[0, 0.5 * u, 0.04 * Math.sin(t * 1.7)]} sc={1.45 - 0.55 * u}>
      <Box s={[11, 2.2, 3.6]} p={[0, 0.7, 0]} c="#7a4a2a" /><Box s={[11.4, 0.35, 3.9]} p={[0, 1.9, 0]} c="#4a2e18" />
      <Cone rad={1.9} h={3} seg={4} p={[6.9, 0.7, 0]} r={[0, 0, -PI / 2]} c="#7a4a2a" />
      <Box s={[3, 2, 3.4]} p={[-4.4, 2.8, 0]} c="#6b3e22" />
      <Cyl rt={0.18} h={9} p={[0.4, 6, 0]} c="#4a2e18" seg={6} /><Box s={[0.12, 6.4, 6.2]} p={[0.9, 6.4, 0]} c="#f4e6c4" /><Box s={[0.14, 1.4, 6.3]} p={[0.92, 7.6, 0]} c="#c8352a" />
      {[[2, 0], [3.5, 1], [-1.5, -1.1], [0, 0.9], [-3, 0.6]].map(([sx, sz], i) => <G key={i} p={[sx, 2.5, sz]}><Box s={[1.2, 1.0, 1.0]} p={[0, 0.5, 0]} c="#e0c28a" /><Cone rad={0.4} h={0.5} seg={5} p={[0, 1.2, 0]} c="#f2c230" o={{ emissive: "#f2c230", ei: 0.4 }} cast={false} /></G>)}
    </G>
  );
};
const Dock: React.FC<{ t: number }> = ({ t }) => (
  <G p={DOCK}>
    <Box s={[600, 1, 600]} p={[0, -0.7, 0]} c="#2c8fd6" o={{ rough: 0.4, emissive: "#1c5fa0", ei: 0.35 }} cast={false} />
    <Box s={[34, 0.5, 8]} p={[-6, 0.25, 5]} c="#9a6a3a" /><Box s={[34, 0.12, 0.3]} p={[-6, 0.55, 1.1]} c="#7a4a2a" />
    {Array.from({ length: 9 }, (_, i) => <Cyl key={i} rt={0.3} h={2.6} p={[-20 + i * 3.6, -0.4, 1.2]} c="#5a3a20" seg={6} />)}
    {[[-3, 1.2], [-1.4, 1.6], [-4.6, 1.5]].map(([x, z], i) => <G key={i} p={[x + 4, 0.55, z + 6]}><Box s={[1.2, 1.0, 1.0]} p={[0, 0.5, 0]} c="#e0c28a" /></G>)}
    <Ship t={t} />
    <G p={[-1.5, 0.5, 9.5]} sc={1.2}><Pot t={t} wk={1} rip={-1} fire={false} /></G>
  </G>
);

// ---------------------------------------------------------------- o campo do camponês (ilha em z=-170): quadro zero, o preço numa pessoa, o último plano
export const FIELD: V3 = [0, 0, -170];
/** O QUADRO ZERO E O ÚLTIMO PLANO USAM A MESMA CÂMERA, O MESMO CAMPONÊS E O MESMO GESTO DA COLHER (uma função de tempo local: eatPose(tl)) */
export const FZ_CAM = { pos: [0.1, 2.2, 7.4] as V3, look: [-0.6, 1.55, 0.3] as V3, fov: 40 };
export const FZ_YAW = -0.75;
export const PEAS_SICK = "#d4563c";
const EAT_P = 1.1, EAT_X0 = 0.36; // no quadro zero a colher está a meio caminho da boca (subindo); o último quadro é um quadro ANTES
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
const QMark: React.FC<{ t: number; p: V3; a: number }> = ({ t, p, a }) => {
  const u = 0.2, k = popK(t, a, 0.3);
  return <G p={[p[0], p[1] + 0.08 * Math.sin(t * 3 + p[0]), p[2]]} sc={k} r={[0, 0.12 * Math.sin(t * 2 + p[0]), 0]}>{QGLY.map((row, ry) => row.split("").map((v, rx) => v === "1" ? <Box key={`${ry}${rx}`} s={[u * 0.96, u * 0.96, 0.22]} p={[(rx - 1) * u, (2 - ry) * u, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.6 }} cast={false} /> : null))}</G>;
};
const Field: React.FC<{ t: number }> = ({ t }) => {
  const fz = t < T.mexico, last = t >= T.aun, mid = !fz && !last;
  const tl = last ? t - LAST_T - DT : mid ? t - T.campes : t;           // tempo local do gesto
  const sick = mid ? ease(t, T.piel1, T.piel1 + 0.4) : 1, mind = mid ? ease(t, T.mente, T.mente + 0.5) : 1;
  const skin = mid ? qcol("#e0aa82", PEAS_SICK, sick) : PEAS_SICK;
  const pose = eatPose(tl, { wob: mid ? 0.35 + 0.65 * mind : 1, dip: mid ? 0 : 0 });
  return (
    <G p={FIELD}>
      <Box s={[120, 0.4, 120]} p={[0, -0.2, 0]} c="#86b050" o={{ rough: 1 }} />
      {Array.from({ length: 26 }, (_, i) => { const x = -26 + (i % 13) * 4.2 + rnd(i) * 1.2, z = -9 - Math.floor(i / 13) * 4 - rnd(i + 3) * 1.5, sw = 0.05 * Math.sin(t * 1.7 + i); return <G key={i} p={[x, 0, z]} r={[0, 0, sw]}><Cyl rt={0.1} h={3.2} p={[0, 1.6, 0]} c="#5fa03a" seg={5} /><Cyl rt={0.14} rb={0.1} h={0.9} p={[0.14, 2.0, 0]} c="#f2c230" seg={6} /></G>; })}
      <Worker p={[0, 0, 0]} yaw={FZ_YAW + 0.04 * Math.sin(tl * 2)} pose={pose} t={tl} scale={1.25} c={PEAS(skin)} mustache prop="spoon" dizzy={mid ? (mind > 0.02 ? 3.5 * mind : 0) : 3.5} />
      <Cyl rt={0.42} rb={0.48} h={BOWL_P[1]} p={[BOWL_P[0], BOWL_P[1] / 2, BOWL_P[2]]} c="#7a4a2a" seg={9} />
      <Bowl p={BOWL_P} />
      {last ? (
        <G>
          <Worker p={[-1.45, 0, -0.9]} yaw={0.55} pose={poseOf("think", t)} t={t} scale={1.1} c={DOC} mustache />
          <Worker p={[1.5, 0, -1.0]} yaw={-0.55} pose={poseOf("write", t)} t={t} scale={1.1} c={DOC} mustache />
          <QMark t={t} p={[-1.45, 3.5, -0.9]} a={T.aun} /><QMark t={t} p={[1.5, 3.5, -1.0]} a={T.aun + 0.12} />
        </G>
      ) : null}
    </G>
  );
};
export const dayK = (t: number) => 1;

// ---------------------------------------------------------------- a mesa dos grãos (ilha em x=-170): grão, casca, rocha, cadeado, cal
export const LABT: V3 = [-170, 0, 0];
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
    <Box s={[1.2, 1.0, 0.5]} p={[0, 0, 0]} c="#f2c230" o={{ metal: 0.2, rough: 0.45, emissive: "#c89a10", ei: 0.45 }} />
    <Box s={[0.18, 0.2, 0.55]} p={[0, -0.05, 0]} c="#3a2a08" cast={false} />
    <G p={[-0.36 + open * 0.2, 0.5 + open * 0.55, 0]} r={[0, 0, -open * 0.55]}>
      <Box s={[0.17, 0.7, 0.2]} p={[0, 0.3, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} /><Box s={[0.17, 0.7, 0.2]} p={[0.72, 0.3 - open * 0.12, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} />
      <Box s={[0.89, 0.17, 0.2]} p={[0.36, 0.67, 0]} c="#dfe6ee" o={{ metal: 0.2, rough: 0.4, emissive: "#9aa6b4", ei: 0.4 }} />
    </G>
  </G>
);
const LabTable: React.FC<{ t: number }> = ({ t }) => {
  // 4 estações em linha reta (x = -170 + 40·k): a mesa de pedra de cada plano
  return (
    <G p={LABT}>
      <Box s={[300, 0.4, 100]} p={[0, -0.2, 0]} c="#b8854f" o={{ rough: 1 }} />
    </G>
  );
};

const Back: React.FC<{ c: string }> = ({ c }) => <Box s={[90, 50, 0.5]} p={[0, 14, -9]} c={c} o={{ rough: 1 }} cast={false} recv={false} />;
const Stage: React.FC<{ p: V3; c?: string; w?: number }> = ({ p, c = "#c49a63", w = 16 }) => <Box s={[w, 0.5, w]} p={[p[0], -0.25 + p[1], p[2]]} c={c} o={{ rough: 0.95 }} />;

/** estação A (x=-170): a mão com a pedra branca e o grão que perde a casca (16 s: «cal») */
export const ST_A: V3 = [-170, 0, 0];
const StationA: React.FC<{ t: number }> = ({ t }) => {
  const peel = ease(t, T.cal - 0.05, T.cal + 0.55), u = t - T.tiene;
  return (
    <G p={ST_A}>
      <Back c="#1c2a6a" />
      <Stage p={[0, 0, 0]} c="#b8854f" />
      <Kernel p={[-1.0, 1.7, 0]} sc={1.1} peel={peel} r={[0, t * 0.9, 0]} />
      <G p={[0.85, 0.9 + 0.1 * Math.sin(t * 4), 0.8]}><Sph rad={0.8} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} /></G>
      {t >= T.cal - 0.05 ? <CalTag t={t} p={[0.85, 2.6 + 0.08 * Math.sin(t * 3), 0.9]} /> : null}
      {peel > 0.02 && peel < 0.99 ? <Puffs t={t} p={[-1.0, 2.4, 0.6]} n={6} period={0.9} rise={1.2} size={0.35} c="#ffe08a" drift={[0.4, 0, 0]} /> : null}
      {t > T.cal ? <Stars3 t={t} a={T.cal} p={[-1.0, 3.0, 1]} /> : null}
    </G>
  );
};
/** letreiro «CAL» em blocos (3D), sobre a pedra branca: C, A, L numa grade 3×5 */
const GLY: Record<string, string[]> = { C: ["111", "100", "100", "100", "111"], A: ["010", "101", "111", "101", "101"], L: ["100", "100", "100", "100", "111"] };
const CalTag: React.FC<{ t: number; p: V3 }> = ({ t, p }) => {
  const u = 0.2, k = popK(t, T.cal - 0.05, 0.3);
  return (
    <G p={p} sc={k * 0.56}>
      <Box s={[2.9, 1.5, 0.22]} p={[0, 0, -0.2]} c="#3a2300" cast={false} />
      {"CAL".split("").map((ch, li) => GLY[ch].map((row, ry) => row.split("").map((v, rx) => v === "1" ? <Box key={`${li}${ry}${rx}`} s={[u * 0.96, u * 0.96, 0.24]} p={[(li * 4 + rx - 4.5) * u * 1.0 * 0.82 + 0.0, (2 - ry) * u, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.5 }} cast={false} /> : null)))}
    </G>
  );
};
const Stars3: React.FC<{ t: number; a: number; p: V3 }> = ({ t, a, p }) => (
  <G p={p}>{Array.from({ length: 8 }, (_, i) => { const u = prog(t, a + 0.03 * i, a + 1.0), ang = (i / 8) * 2 * PI; return u <= 0 || u >= 1 ? null : <Sph key={i} rad={0.1} p={[Math.cos(ang) * 2.2 * u, Math.sin(ang) * 1.6 * u + 0.4, 0.6]} c={["#ffd400", "#5cff7a", "#4ab8ff", "#ff6bb5"][i % 4]} o={{ emissive: "#ffffff", ei: 0.8 }} cast={false} ws={6} hs={4} sc={1 - u * 0.6} />; })}</G>
);

/** estação B (x=-210): o grão e a rocha lado a lado (duro como rocha), martelo, depois a pergunta */
export const ST_B: V3 = [-210, 0, 0];
const KB = -1.3; // x do grão na estação B (inteiro no quadro; a rocha fica ao lado)
const StationB: React.FC<{ t: number }> = ({ t }) => {
  const hit = (t - T.duro - 0.2) / 0.34, hk = hit > 0 && hit < 3 ? Math.abs(Math.sin(hit * PI)) : 0;
  return (
    <G p={ST_B}>
      <Stage p={[0, 0, 0]} c="#9a9aa2" />
      <Kernel p={[KB, 1.5, 0]} sc={1.0} peel={ease(t, T.suelta + 0.2, T.suelta + 1.0)} r={[0, 0.5, 0.06 * (1 - hk) * Math.sin(t * 40)]} />
      <Sph rad={1.3} p={[2.1, 0.95, 0]} sc={[1.2, 0.85, 1]} c="#6a6a72" o={{ flat: true }} ws={7} hs={5} />
      <Sph rad={0.8} p={[3.4, 0.6, 0.7]} sc={[1.1, 0.8, 1]} c="#7a7a82" o={{ flat: true }} ws={6} hs={4} />
      {/* o martelo: a cabeça é a origem do grupo; desce no GRÃO (topo ≈ y 2.8), rebate e sobe de novo */}
      <G p={[KB + 0.9 * (1 - hk), 3.0 + 2.2 * (1 - hk), 0.4]} r={[0, 0, -0.45 - 0.45 * (1 - hk)]}>
        <Cyl rt={0.16} h={2.6} p={[0, 1.4, 0]} c="#7a4a2a" seg={6} /><Box s={[1.5, 0.9, 0.9]} p={[0, 0, 0]} c="#8a8f94" o={{ metal: 0.5 }} />
      </G>
      {hk < 0.12 && hit > 0 ? <Puffs t={t} p={[KB, 2.8, 0.5]} n={4} period={0.4} rise={0.7} size={0.4} c="#ffffff" drift={[0, 0, 0]} /> : null}
    </G>
  );
};

/** estação C (x=-250): a panela de uma noite, em corte; a casca se despega */
export const ST_C: V3 = [-250, 0, 0];
const StationC: React.FC<{ t: number }> = ({ t }) => {
  const k = ease(t, T.cascara - 0.05, T.cascara + 1.1), titleK = popK(t, T.este, 0.4);
  return (
    <G p={ST_C}>
      <Stage p={[0, 0, 0]} c="#7a5a3a" />
      <G sc={1.3}><Pot t={t} wk={ease(t, T.noche2, T.cascara)} rip={0} fire={false} /></G>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * 2 * PI + 0.4, rr = 0.2 + 0.4 * rnd(i + 5), sw = 0.03 * Math.sin(t * 2 + i), hk = k * (0.9 + 0.4 * rnd(i));
        return (
          <G key={i}>
            <Sph rad={0.2} p={[Math.cos(a) * rr * 1.3, 2.0 + sw, Math.sin(a) * rr * 1.3]} sc={[0.9, 0.7, 0.7]} c={qcol("#f2c230", "#fff0a0", k)} ws={8} hs={6} />
            <Box s={[0.34, 0.03, 0.2]} p={[Math.cos(a + 1 * k) * (rr + 0.55 * hk) * 1.3, 2.02 + 0.08 * hk + sw, Math.sin(a + 1 * k) * (rr + 0.55 * hk) * 1.3]} r={[0, i + k * 2, 0]} c="#b87a1e" cast={false} />
          </G>
        );
      })}
      {titleK > 0.02 ? <Stars3 t={t} a={T.este} p={[0, 3.6, 0.8]} /> : null}
      
    </G>
  );
};

/** estação D (x=-290): o punhado de grãos, a cozinheira sopra */
export const ST_D: V3 = [-290, 0, 0];

/** estação E (x=-330): a tortilha de milho cru que quebra, e a de nixtamal que dobra */
export const ST_E: V3 = [-330, 0, 0];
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
const StationE: React.FC<{ t: number }> = ({ t }) => {
  const f1 = ease(t, T.rompe + 0.1, T.dobla + 0.3) * 0.95, c1 = ease(t, T.dobla + 0.1, T.dobla + 0.45), brk = ease(t, T.dobla + 0.3, T.dobla + 1.2);
  return (
    <G p={ST_E}>
      <Back c="#7a1a22" />
      <Stage p={[0, 0, 0]} c="#9a7a54" />
      <G p={[0, 1.2, 0]}><Tortilla fold={f1} crack={c1} col="#e6d7a8" split={brk} /></G>
      {[[-4, 0.9, 1.4], [4.2, 0.9, 0.6]].map(([x, y, z], i) => <G key={i} p={[x, y, z]} r={[0, 0.5 * i, 1.57]}><Cyl rt={0.45} h={2.4} c="#f2c230" seg={8} /><Cyl rt={0.46} h={0.5} p={[0, 1.0, 0]} c="#5fa03a" seg={8} /></G>)}
    </G>
  );
};
/** estação F (x=-370): o grão por dentro (corte), cal que o atravessa */
export const ST_F: V3 = [-370, 0, 0];
const StationF: React.FC<{ t: number }> = ({ t }) => {
  const soft = ease(t, T.cambia + 0.1, T.dentro + 0.5), cut = ease(t, T.cambia + 0.2, T.dentro + 0.3);
  return (
    <G p={ST_F}>
      <Back c={t >= C5 ? "#3a1458" : "#1f7a6a"} />
      <Stage p={[0, 0, 0]} c="#c9a35a" />
      <Kernel p={[0, 2.0, 0]} sc={1.25} peel={1} soft={soft} cut={cut} r={[0, 0.25 * Math.sin(t), 0]} />
      <G p={[-3.2 + 2.2 * ease(t, T.c2, T.c2 + 0.5), 3.5 + 0.2 * Math.sin(t * 5), 0.6]}><Sph rad={0.6} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} /></G>
      {soft > 0.1 ? <Stars3 t={t} a={T.cambia + 0.2} p={[0, 3.6, 1]} /> : null}
    </G>
  );
};
/** estação G (x=-410): metate, mano, pó e massa */
export const ST_G: V3 = [-410, 0, 0];
const StationG: React.FC<{ t: number }> = ({ t }) => {
  const sw = Math.sin((t - T.metate) * 7), flour = t >= T.masa - 0.05;
  return (
    <G p={ST_G}>
      <Stage p={[0, 0, 0]} c="#8a6a48" />
      <G r={[0.22, 0, 0]} p={[0, 1.2, 0]}>
        <Box s={[5.6, 0.7, 3.6]} p={[0, 0, 0]} c="#6a6a72" o={{ flat: true, rough: 1 }} />
        <Box s={[4.4, 0.12, 2.8]} p={[0, 0.4, 0]} c="#85858f" cast={false} />
        <Cyl rt={0.42} h={3.6} p={[sw * 0.9, 0.9, 0]} r={[PI / 2, 0, 0]} c="#7e7e88" o={{ flat: true }} seg={9} />
      </G>
      <Box s={[0.5, 1.4, 0.5]} p={[-2.6, 0.7, 1.6]} c="#6a6a72" /><Box s={[0.5, 1.4, 0.5]} p={[2.6, 0.7, 1.6]} c="#6a6a72" />
      {!flour ? <Puffs t={t} p={[1.8, 1.7, 0.3]} n={6} period={0.8} rise={1.4} size={0.7} c="#cfc9bc" drift={[0.8, 0, 0.2]} /> : null}
      {flour ? <G p={[-2.4, 1.1, 1.8]} sc={popK(t, T.masa, 0.4)}><Sph rad={0.95} sc={[1.2, 0.7, 1]} c="#f0d070" ws={10} hs={7} /></G> : null}
      {flour ? <Stars3 t={t} a={T.masa} p={[-2.4, 2.4, 1.8]} /> : null}
    </G>
  );
};
/** estação H (x=-450): o comal de barro sobre três pedras, a tortilha, a dobra com feijão */
export const ST_H: V3 = [-450, 0, 0];
const StationH: React.FC<{ t: number }> = ({ t }) => {
  const patK = ease(t, T.comal, T.comal + 0.6), fl = ease(t, T.comal + 0.9, T.comal + 1.3), fold = ease(t, T.cuchara - 0.1, T.cuchara + 0.7) * 1.25;
  const onComal = t < T.plato - 0.05;
  return (
    <G p={ST_H}>
      <Stage p={[0, 0, 0]} c="#9a7a54" />
      {onComal ? (
        <G>
          {[90, 210, 330].map((deg, i) => { const a = (deg * PI) / 180; return <Sph key={i} rad={0.6} p={[Math.cos(a) * 1.3, 0.4, Math.sin(a) * 1.3]} sc={[1, 0.9, 1]} c="#85817a" ws={8} hs={6} />; })}
          <G sc={1.5}><Fire t={t} k={0.9} /></G>
          <Cyl rt={2.4} h={0.18} p={[0, 1.1, 0]} c="#6a3a22" seg={18} />
          <G p={[0, 1.3 + 0.9 * Math.sin(Math.min(1, fl) * PI), 0]} r={[0, 0, fl * PI]} sc={[0.75 * (0.5 + 0.5 * patK), 1, 0.75 * (0.5 + 0.5 * patK)]}><Cyl rt={1.6} h={0.14} c="#f0d070" seg={16} o={{ rough: 0.9 }} /></G>
          <Puffs t={t} p={[0, 1.6, 0]} n={5} period={1.2} rise={1.4} size={0.4} c="#ffffff" drift={[0.2, 0, 0]} on={patK > 0.5 ? 1 : 0} />
        </G>
      ) : (
        <G>
          <Cyl rt={2.4} h={0.18} p={[0, 0.4, 0]} c="#6a3a22" seg={18} />
          <Tortilla fold={fold} crack={0} col="#f0d070" beans={t >= T.plato + 0.1} p={[0, 0.7, 0]} />
          {/* a mesma tortilha dobrada vira a cuchara: uma colher de feijão sobe */}
          
        </G>
      )}
    </G>
  );
};
/** estação I (x=-490): a mesa da dieta completa: tortilha, feijão, chile */
export const ST_I: V3 = [-490, 0, 0];
const StationI: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_I}>
    <Stage p={[0, 0, 0]} c="#7a4a2a" />
    <Cyl rt={2.0} h={0.16} p={[-2.6, 0.9, 0]} c="#f0d070" seg={16} />
    <Cyl rt={1.5} rb={1.0} h={1.1} p={[0, 1.2, 0.2]} c="#b8602f" seg={14} /><Cyl rt={1.3} h={0.06} p={[0, 1.76, 0.2]} c="#3a1f10" seg={14} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sph key={i} rad={0.22} p={[Math.cos(i) * 0.7, 1.86, 0.2 + Math.sin(i) * 0.6]} c="#4a2a18" sc={[1.2, 0.8, 0.9]} ws={7} hs={5} />)}
    {[0, 1, 2].map((i) => <G key={i} p={[2.5 + i * 0.9, 0.9, -0.6 + 0.6 * i]} r={[0, 0.6 * i, PI / 2]}><Cone rad={0.3} h={1.5} seg={6} c="#d3202c" o={{ emissive: "#a01010", ei: 0.3 }} /></G>)}
    {[0, 1, 2].map((i) => <G key={i} p={[-2.6 + (i - 1) * 0.9, 1.3 + 0.12 * Math.abs(Math.sin(t * 4 + i)), 0.4]}><Sph rad={0.2} c="#4a2a18" sc={[1.2, 0.8, 0.9]} ws={7} hs={5} /></G>)}
    {popK(t, T.dieta, 0.4) > 0.02 ? <Stars3 t={t} a={T.dieta} p={[0, 3.0, 1.0]} /> : null}
  </G>
);

/** estação J (x=-530): o grão preso: cadeado, cal que abre, depois a mó europeia */
export const ST_J: V3 = [-530, 0, 0];
const StationJ: React.FC<{ t: number }> = ({ t }) => {
  const open = ease(t, T.vitamina + 0.1, T.vitamina + 0.6), cal = ease(t, T.libera, T.libera + 0.5);
  return (
    <G p={ST_J}>
      <Stage p={[0, 0, 0]} c="#c9a35a" />
      <Kernel p={[0, 2.2, 0]} sc={1.35} peel={1} r={[0, 0.3 * Math.sin(t * 1.3), 0]} soft={open * 0.4} />
      <Padlock p={[0, 2.2, 1.1]} open={open} sc={1.0} />
      <G p={[-3.4 + 2.6 * cal, 4.6 - 1.6 * cal, 1.0]}><Sph rad={0.55} c={STONE_COL} o={{ emissive: "#ffffff", ei: 0.35, flat: true }} ws={7} hs={5} sc={[1, 0.82, 0.9]} /></G>
      {open > 0.05 ? <Stars3 t={t} a={T.vitamina + 0.1} p={[0, 3.8, 1.5]} /> : null}
    </G>
  );
};
export const ST_K: V3 = [-570, 0, 0];
const StationK: React.FC<{ t: number }> = ({ t }) => {
  const ang = (t - T.molio) * 3.4;
  const grains = Math.max(0, 1 - ease(t, T.molio + 0.4, T.seco + 0.6));
  return (
    <G p={ST_K}>
      <Stage p={[0, 0, 0]} c="#7e8896" />
      <Cyl rt={3.2} h={0.7} p={[0, 0.8, 0]} c="#8a8f98" o={{ flat: true, rough: 1 }} seg={18} />
      <G p={[0, 1.6 + 0.04 * Math.sin(t * 9), 0]} r={[0, ang, 0]}><Cyl rt={3.0} h={0.7} c="#a2a7b0" o={{ flat: true, rough: 1 }} seg={18} /><Box s={[4.4, 0.3, 0.3]} p={[2.2, 0.7, 0]} c="#6b4a2a" /></G>
      <Cyl rt={3.5} rb={3.7} h={0.1} p={[0, 0.5, 0]} c="#d8dce2" cast={false} seg={18} />
      {grains > 0.02 ? <G p={[0, 2.5, 0]} sc={grains}><Kernel sc={0.6} /></G> : null}
      {/* o grão com cadeado fechado, de lado, que continua preso */}
      <G p={[5.4, 1.5, 2.2]}><Kernel peel={1} sc={0.9} /><Padlock p={[0, 0, 0.8]} open={0} sc={0.7} /></G>
      <Puffs t={t} p={[3.0, 1.0, 0]} n={6} period={1.1} rise={0.8} size={0.7} c="#ffffff" drift={[0.9, 0, 0]} on={ease(t, T.molio + 0.4, T.molio + 1.0)} />
    </G>
  );
};
/** estação L (x=-610): o médico de 1735 ao lado do camponês, depois a mesa de escrever */
export const ST_L: V3 = [-610, 0, 0];
const StationL: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_L}>
    <Box s={[60, 0.4, 60]} p={[0, -0.2, 0]} c="#86b050" o={{ rough: 1 }} />
    <Worker p={[-1.6, 0, 0]} yaw={0.5} pose={{ ...poseOf("belly", t), lean: 0.2 }} t={t} scale={1.25} c={PEAS("#d4563c")} />
    <Worker p={[1.8, 0, 0.3]} yaw={-0.5} pose={poseOf("write", t)} t={t} scale={1.25} c={DOC} />
    <G p={[1.1, 1.05, 1.4]} r={[0.6, 0, 0]}><Box s={[0.8, 0.05, 1.0]} c="#f6ebc8" cast={false} /><Cyl rt={0.02} h={0.7} p={[0.5 + 0.1 * Math.sin(t * 9.5), 0.2, 0.3]} r={[0, 0, 0.7]} c="#2a1a12" seg={4} /></G>
  </G>
);
export const ST_M: V3 = [-650, 0, 0];
const StationM: React.FC<{ t: number }> = ({ t }) => (
  <G p={ST_M}>
    <Box s={[30, 0.4, 30]} p={[0, -0.2, 0]} c="#3a2a1a" />
    <Box s={[7, 0.5, 4]} p={[0, 1.4, 0]} c="#7a4a2a" /><Box s={[0.4, 1.4, 0.4]} p={[-3.2, 0.7, 1.6]} c="#5a3a20" /><Box s={[0.4, 1.4, 0.4]} p={[3.2, 0.7, 1.6]} c="#5a3a20" />
    <Box s={[3.2, 0.08, 2.4]} p={[0, 1.7, 0.2]} r={[0, 0.2, 0]} c="#f6ebc8" o={{ emissive: "#ffe9b0", ei: 0.25 }} cast={false} />
    {[0, 1, 2, 3].map((i) => <Box key={i} s={[(0.4 + 0.5 * prog(t, T.descr - 0.05 + i * 0.22, T.descr + 0.3 + i * 0.22)) * 2.0, 0.03, 0.08]} p={[-0.3, 1.76, -0.4 + i * 0.3]} c="#2a1a12" cast={false} />)}
    <G p={[1.8 + 0.4 * Math.sin(t * 5), 2.3, 0.4]} r={[0, 0, 0.7]}><Cyl rt={0.03} h={1.6} c="#2a1a12" seg={4} /><Cone rad={0.2} h={0.7} seg={4} p={[0, 1.0, 0]} c="#f4f0e6" /></G>
    <G p={[-2.6, 2.4, -0.8]}><Cyl rt={0.18} h={0.8} p={[0, 0, 0]} c="#e8d8a0" seg={8} /><Cone rad={0.16} h={0.5} seg={6} p={[0, 0.65, 0]} c="#ffcf30" o={{ emissive: "#ffb000", ei: 1.4 }} cast={false} /></G>
    <Box s={[18, 12, 0.4]} p={[0, 6, 6.5]} c="#3a2418" />
    <Worker p={[0, 0, 2.6]} yaw={PI} pose={poseOf("write", t)} t={t} scale={1.25} c={DOC} />
  </G>
);
/** estação N (x=-690): o laboratório de 1937: frasco com B3 */
export const ST_N: V3 = [-690, 0, 0];
const StationN: React.FC<{ t: number }> = ({ t }) => {
  const k = ease(t, T.m1937 + 0.2, T.ident + 0.6);
  return (
    <G p={ST_N}>
      <Box s={[30, 0.4, 30]} p={[0, -0.2, 0]} c="#dfe9ee" />
      <Box s={[16, 12, 0.4]} p={[0, 6, -5]} c="#bfd8e0" /><Box s={[10, 0.5, 4]} p={[0, 1.8, -1]} c="#9aa8b2" />
      <G p={[0, 2.1, -1]} sc={1.6}>
        <Sph rad={1.0} p={[0, 0.9, 0]} c="#d8f2ff" o={{ opacity: 0.45, depthWrite: false, rough: 0.1, side: "double" }} cast={false} />
        <Sph rad={0.86} p={[0, 0.85, 0]} sc={[1, 0.62 + 0.0 * k, 1]} c="#ffd24a" o={{ emissive: "#ffb000", ei: 0.5 + 0.5 * k }} ws={14} hs={8} />
        <Cyl rt={0.28} h={0.9} p={[0, 2.0, 0]} c="#d8f2ff" o={{ opacity: 0.45, depthWrite: false, side: "double" }} cast={false} seg={10} />
        <Box s={[0.9, 0.55, 0.05]} p={[0, 0.85, 1.0]} c="#ffffff" cast={false} />
      </G>
      <Worker p={[-4, 0, 0.8]} yaw={0.7} pose={poseOf("point", t)} t={t} scale={1.25} c={LAB} />
      {k > 0.3 ? <Stars3 t={t} a={T.ident} p={[0, 5.0, -0.5]} /> : null}
    </G>
  );
};
export const ST = { A: ST_A, B: ST_B, C: ST_C, D: ST_D, E: ST_E, F: ST_F, G: ST_G, H: ST_H, I: ST_I, J: ST_J, K: ST_K, L: ST_L, M: ST_M, N: ST_N };

/** estação D: o punhado de grãos que ela sopra, com a panela de fundo (bastidor do fogo) */
const StationD: React.FC<{ t: number }> = ({ t }) => {
  const bl = t >= T.soplaban ? 0.5 + 0.5 * Math.sin((t - T.soplaban) * 7) : 0, fl = ease(t, T.miedo - 0.05, T.miedo + 0.3);
  return (
    <G p={ST_D}>
      <Stage p={[0, 0, 0]} c="#a8744a" />
      <Worker p={[0, 0, -0.4]} yaw={0} pose={poseOf("blow", t)} t={t} scale={1.25} c={COOK} />
      {/* o punhado de grãos nas mãos juntas, exagerado para ler */}
      <G p={[0, 1.98, 0.7]}>{Array.from({ length: 9 }, (_, i) => <G key={i} p={[((i % 3) - 1) * 0.14, 0.04 * (i % 2), (Math.floor(i / 3) - 1) * 0.1]} sc={0.085}><Kernel peel={1} r={[0, i * 0.7, 0]} /></G>)}</G>
      <Puffs t={t} p={[0, 2.45, 1.0]} n={5} period={0.7} rise={0.5} size={0.16} c="#ffffff" drift={[1.6, 0, 0.2]} on={bl} />
      <G p={[1.9, 0, 0.5]} sc={0.9}><Pot t={t} wk={1} rip={0} fire={false} /></G>
      {/* chamas em anel na base da panela: crescem em «miedo al fuego» (laranja + miolo amarelo, opacas) */}
      <G p={[1.9, 0.15, 0.5]}>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * 2 * PI + 0.4, f = (0.45 + 0.6 * fl) * (0.85 + 0.2 * Math.sin(t * 15 + i * 2.3) + 0.1 * Math.sin(t * 26 + i)); return (
        <G key={i} p={[Math.cos(a) * 1.0, 0, Math.sin(a) * 0.9 + 0.3]} sc={[1, Math.max(0.05, f), 1]}>
          <Cone rad={0.36} h={1.2} seg={6} p={[0, 0.6, 0]} c="#ff7a1a" o={{ emissive: "#ff6a10", ei: 1.3 }} cast={false} />
          <Cone rad={0.2} h={0.8} seg={6} p={[0, 0.42, 0.1]} c="#ffd24a" o={{ emissive: "#ffc830", ei: 1.5 }} cast={false} />
        </G>); })}</G>
    </G>
  );
};

// ---------------------------------------------------------------- o céu
const NIGHT1 = (_t: number) => false;
const NIGHT2 = (t: number) => t >= C3 && t < T.cascara;
export const NIGHT = (t: number) => NIGHT1(t) || NIGHT2(t);
const SkyDome: React.FC<{ t: number }> = ({ t }) => {
  if (NIGHT(t)) return <mesh><sphereGeometry args={[330, 24, 14]} /><meshBasicMaterial color="#0c1a30" side={THREE.BackSide} fog={false} /></mesh>;
  return null;
};
const NightBits: React.FC<{ t: number }> = ({ t }) => {
  if (!NIGHT(t)) return null;
  const base: V3 = NIGHT2(t) ? ST_C : [0, 0, 0];
  return (
    <G p={base}>
      {Array.from({ length: 70 }, (_, i) => <Sph key={i} rad={0.55} p={[(rnd(i) - 0.5) * 150, 10 + rnd(i + 3) * 70, -90 - rnd(i + 8) * 50]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1.2 }} ws={4} hs={3} cast={false} />)}
      <Sph rad={8} p={[lerpMoon(t), 52, -90]} c="#f4f1d8" o={{ emissive: "#fff6c0", ei: 1.1 }} cast={false} ws={14} hs={10} />
    </G>
  );
};
const lerpMoon = (t: number) => lerp(-22, 22, prog(t, C3, T.cascara));

// ---------------------------------------------------------------- a cozinha (origem): o taco, a pedra, a cozinheira
const Kitchen: React.FC<{ t: number }> = ({ t }) => {
  const tl = t - T.echa;                                      // 0 = o instante em que ela solta a pedra (a queda vem da palavra «echa»)
  const stoneShot = t >= T.dif - 0.05 && t < C1 + 0.2, bite = t >= T.mexico - 0.05 && t < T.dif;
  const wk = ease(tl, 0.2, 1.5), rip = stoneShot ? tl - 0.27 : -1;
  const pose: Pose = bite ? eatPose(t - T.mexico, { P: 1.5, x0: 0.3, bowl: false, wob: 0, lmin: 0.68 })
    : poseOf(stoneShot ? COOK_POSE : t >= T.c1 && t < T.suelta ? "cheer" : t >= T.antes && t < T.soplaban ? "present" : t >= T.resp ? "present" : "idle", t);
  return (
    <G>
      <Setting now={false} t={t} />
      <Pot t={t} wk={wk} rip={rip} />
      {stoneShot ? <LimeStone tl={Math.max(tl, -0.1)} /> : null}
      <Worker p={COOK_P} yaw={0} pose={bite ? { ...pose, l: poseOf("idle", 0).l } : pose} t={t} scale={1.25} c={COOK} prop={bite ? "taco" : "none"} />
      {t >= T.resp - 0.05 && t < T.aun + 0.1 ? <Puffs t={t} p={[0, 1.7, 0]} n={7} period={1.7} rise={1.9} size={0.34} c="#ffffff" drift={[0.25, 0, 0]} /> : null}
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
    {on(t, T.europa, C2) ? <Dock t={t} /> : null}
    {t < T.mexico + 0.12 || on(t, T.campes, C2) || t >= T.aun - 0.12 ? <Field t={t} /> : null}
    {on(t, C2, T.c1) ? <StationA t={t} /> : null}
    {on(t, T.suelta, C3) ? <StationB t={t} /> : null}
    {on(t, C3, T.antes) ? <StationC t={t} /> : null}
    {on(t, T.soplaban, C4) ? <StationD t={t} /> : null}
    {on(t, C4, T.c2) ? <StationE t={t} /> : null}
    {on(t, T.c2, T.metate) ? <StationF t={t} /> : null}
    {on(t, T.metate, T.comal) ? <StationG t={t} /> : null}
    {on(t, T.comal, T.frijol) ? <StationH t={t} /> : null}
    {on(t, T.frijol, T.giro) ? <StationI t={t} /> : null}
    {on(t, T.giro, C6) ? <StationJ t={t} /> : null}
    {on(t, C6, T.m1735) ? <StationK t={t} /> : null}
    {on(t, T.m1735, C7) ? <StationL t={t} /> : null}
    {on(t, C7, T.m1937) ? <StationM t={t} /> : null}
    {on(t, T.m1937, T.resp) ? <StationN t={t} /> : null}
  </>
);
export { C1, C2, C3, C4, C5, C6, C7 };
export { blendPose };
