// Pranchas do herói do canal novo: 5 estilos × 10 emoções + corpo inteiro (frente e 3/4) + o herói na carteira da sala.
// BonecosPose (quadro N = estilo N): 12 bonecos em grade 6×2, câmera ortográfica (1 unidade = 100 px); o Pillow recorta.
// BonecosCena (quadro N = estilo N): a sala da abertura 3D com o herói (sagacidade) na carteira, para julgar no contexto.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { EffectComposer, DepthOfField, Bloom, HueSaturation, Vignette, N8AO, BrightnessContrast } from "@react-three/postprocessing";
import { Beat, CamRig, Lights } from "./Beats";
import { Classroom, DESK_COLS, DESK_ROWS, HERO_DESK } from "./sets";
import { Char, STUDENTS, Pose } from "./chars";
import { Heroi, STYLES, EMOS, emo, RUBBER, RUB_EMOS } from "./heroi";

type V3 = [number, number, number];
export const POSE_K = 1.7; // diâmetro da cabeça = 170 px
/** centro da cabeça (px) da célula i: 0–9 emoções, 10 corpo de frente, 11 corpo em 3/4 */
export const cell = (i: number) => ({ cx: 160 + (i % 6) * 320, cy: Math.floor(i / 6) * 540 + 195 });
const W = (cx: number, cy: number): V3 => [(cx - 960) / 100, (540 - cy) / 100, 0];

export const BonecosPose: React.FC = () => {
  const st = STYLES[Math.min(useCurrentFrame(), STYLES.length - 1)];
  const q = 900;
  return (
    <AbsoluteFill style={{ background: "#f5f0e6" }}>
      <ThreeCanvas orthographic width={1920} height={1080} flat linear={false} gl={{ antialias: true, preserveDrawingBuffer: true }}
        camera={{ zoom: 100, position: [0, 0, 50], near: 0.1, far: 200 }}>
        <ambientLight intensity={0.45} color="#fff6ee" />
        <directionalLight position={[-7, 4, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[5, -1, 3]} intensity={0.35} color="#b9b0ff" />
        {EMOS.map((e, i) => { const c = cell(i); return <Heroi key={e.id} st={st} e={e} pos={W(c.cx, c.cy)} k={POSE_K} ry={0} q={q} />; })}
        <Heroi st={st} e={EMOS[0]} pos={W(cell(10).cx, cell(10).cy)} k={POSE_K} ry={0} q={q} full />
        <Heroi st={st} e={EMOS[0]} pos={W(cell(11).cx, cell(11).cy)} k={POSE_K} ry={0} yaw={0.55} q={q} full />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/** BorrachaPose (quadro 0 = V5 atual, 1–3 = opções A–C): 6 emoções + corpo de frente e em 3/4 numa grade 4×2 de 480×540 px.
 *  Cabeça das emoções com diâmetro 220 px (centros em y 230 e 830); corpos menores (k 1,4, centro em y 770) para caber a perna comprida. */
export const RUB_V5 = ["neutro", "alegria", "sagaz", "vergonha", "susto", "determinado"];
export const rubCell = (i: number) => ({ cx: 240 + (i % 4) * 480, cy: i < 4 ? 230 : i < 6 ? 830 : 770 }); // linha 2 bem abaixo das mãos compridas da linha 1
export const BorrachaPose: React.FC = () => {
  const f = Math.min(useCurrentFrame(), RUBBER.length), st = f === 0 ? STYLES[4] : RUBBER[f - 1];
  const es = f === 0 ? RUB_V5.map(emo) : RUB_EMOS, q = 900;
  return (
    <AbsoluteFill style={{ background: "#f5f0e6" }}>
      <ThreeCanvas orthographic width={1920} height={1080} flat linear={false} gl={{ antialias: true, preserveDrawingBuffer: true }}
        camera={{ zoom: 100, position: [0, 0, 50], near: 0.1, far: 200 }}>
        <ambientLight intensity={0.45} color="#fff6ee" />
        <directionalLight position={[-7, 4, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[5, -1, 3]} intensity={0.35} color="#b9b0ff" />
        {es.map((e, i) => { const c = rubCell(i); return <Heroi key={e.id} st={st} e={e} pos={W(c.cx, c.cy)} k={2.2} ry={0} q={q} />; })}
        <Heroi st={st} e={es[0]} pos={W(rubCell(6).cx, rubCell(6).cy)} k={1.4} ry={0} q={q} full />
        <Heroi st={st} e={es[0]} pos={W(rubCell(7).cx, rubCell(7).cy)} k={1.4} ry={0} yaw={0.55} q={q} full />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

const CAM: V3 = [0.22, 1.3, -1.95], LOOK: V3 = [0.9, 1.0, -0.3], HPOS: V3 = [HERO_DESK[0], 1.12, HERO_DESK[2] + 0.55];
const BEAT: Beat = { id: "bonecos", label: "bonecos", set: "class", cam: CAM, look: LOOK, fov: 40, focus: 1.85, range: 0.7, bokeh: 3.2, ref: 0, ai: 0 };
const Students: React.FC = () => {
  const kids: React.ReactNode[] = []; let n = 0;
  for (const z of DESK_ROWS) for (const x of DESK_COLS) {
    if (x === HERO_DESK[0] && z === HERO_DESK[2]) continue;
    const pose: Pose = { lids: 0.3 + ((n * 13) % 4) * 0.12, look: (((n * 7) % 5) - 2) * 0.15, mouth: n % 3 === 0 ? "sad" : "flat", lookY: -0.4 };
    kids.push(<Char key={`s${n}`} look={STUDENTS[n % STUDENTS.length]} pose={pose} pos={[x, 1.12 + ((n * 37) % 5) * 0.012, z + 0.55]} k={0.56} cam={CAM} q={420} />); n++;
  }
  return <>{kids}</>;
};
export const BonecosCena: React.FC = () => {
  const st = STYLES[Math.min(useCurrentFrame(), STYLES.length - 1)];
  return (
    <AbsoluteFill style={{ background: "#101030" }}>
      <ThreeCanvas width={1920} height={1080} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }} camera={{ fov: 40, near: 0.03, far: 500, position: CAM }}>
        <CamRig b={BEAT} />
        <Lights set="class" />
        <Classroom lights={[[DESK_COLS[2], DESK_ROWS[2]], [DESK_COLS[1], DESK_ROWS[2]], [DESK_COLS[2], DESK_ROWS[3]]]} heroLamp={false} page={0} />
        <Students />
        <Heroi st={st} e={emo("sagaz")} pos={HPOS} k={0.56} cam={CAM} q={1400} />
        <EffectComposer multisampling={4}>
          <N8AO aoRadius={0.6} distanceFalloff={1} intensity={2.4} color="#3a2a5a" halfRes />
          <DepthOfField worldFocusDistance={BEAT.focus} worldFocusRange={BEAT.range} bokehScale={BEAT.bokeh} />
          <Bloom intensity={0.5} luminanceThreshold={0.95} luminanceSmoothing={0.3} mipmapBlur radius={0.75} />
          <HueSaturation saturation={0.14} />
          <BrightnessContrast brightness={0.0} contrast={-0.05} />
          <Vignette offset={0.35} darkness={0.36} />
        </EffectComposer>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
