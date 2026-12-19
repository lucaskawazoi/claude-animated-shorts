// As 6 batidas da abertura (quadro N = batida N): cenário, câmera, elenco com pose, luz, névoa e lente (profundidade de campo).
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, DepthOfField, Bloom, BrightnessContrast, HueSaturation, Vignette, N8AO } from "@react-three/postprocessing";
import { City, School, Classroom, DESK_COLS, DESK_ROWS, HERO_DESK } from "./sets";
import { Char, HERO, TEACHER, STUDENTS, Pose } from "./chars";
import { MotionBlur } from "./fx";

type V3 = [number, number, number];
type SetId = "city" | "school" | "class";
export type Beat = { id: string; set: SetId; cam: V3; look: V3; fov: number; focus: number; range: number; bokeh: number;
  hero?: Pose | null; teacher?: { pos: V3; k: number; pose: Pose; standing?: boolean } | null; ref: number; ai: number; label: string;
  // etapa B (filme): tempo da cena, giro da câmera, ônibus, folha virando, borrão/aberração, cabeça desfocada na frente, extras
  shot?: string; t?: number; roll?: number; bus?: number; page?: number; blur?: { dir?: [number, number]; zoom?: number; center?: [number, number] };
  ca?: number; fg?: V3 | null; heroQ?: number; extra?: React.ReactNode };

const HERO_HEAD: V3 = [HERO_DESK[0], 1.12, HERO_DESK[2] + 0.55];
export const BEATS: Beat[] = [
  { id: "placa", label: "placa", set: "city", cam: [-0.35, 1.75, 8.3], look: [2.6, 2.9, -20], fov: 44, focus: 2.4, range: 2.5, bokeh: 1.6, ref: 2.0, ai: 1.7 },
  { id: "relogio", label: "relógio", set: "school", cam: [0, 3.3, 7.2], look: [0, 3.6, 0], fov: 36, focus: 7.2, range: 6, bokeh: 1.0, ref: 3.25, ai: 3.2 },
  { id: "sala", label: "sala", set: "class", cam: [-4.6, 1.55, 3.95], look: [0.8, 0.85, -4.8], fov: 50, focus: 5.5, range: 4.0, bokeh: 6.0, ref: 4.5, ai: 4.6, fg: [-3.95, 1.02, 3.2],
    hero: { bags: true, lids: 0.35 }, teacher: { pos: [-3.9, 1.72, -3.9], k: 0.62, standing: true, pose: { look: 0.3, lids: 0.3, browL: -14, browR: -14, mouth: "frown", arms: "down" } } },
  { id: "olhos", label: "olhos", set: "class", cam: [HERO_HEAD[0], 1.135, HERO_HEAD[2] - 0.7], look: [HERO_HEAD[0], 1.135, HERO_HEAD[2]], fov: 30, focus: 0.7, range: 0.14, bokeh: 4.0, ref: 9.5, ai: 10.4,
    hero: { eyes: "stretched", hands: "stretch", mouth: "sad", browL: 8, browR: 8, browY: 0.03 } },
  { id: "pagina", label: "página", set: "class", cam: [0.86, 1.06, -0.36], look: [0.93, 0.76, -0.6], fov: 34, focus: 0.36, range: 0.1, bokeh: 4.5, ref: 11.5, ai: 13.3, hero: null },
  { id: "professor", label: "professor", set: "class", cam: [0.59, 1.15, -1.55], look: [0.58, 1.12, -0.3], fov: 36, focus: 1.2, range: 0.32, bokeh: 4.0, ref: 16.5, ai: 19.6,
    hero: { eyes: "wide", look: 0.45, mouth: "o", sweat: true, browL: 10, browR: 10, nose: true },
    teacher: { pos: [0.38, 1.16, -0.42], k: 0.6, pose: { look: -0.85, lids: 0.25, browL: -18, browR: -18, mouth: "frown", tilt: 0.14 } } },
];

export const useFonts = () => {
  const [ok, setOk] = useState(false);
  const [h] = useState(() => delayRender("fonte Baloo"));
  useEffect(() => {
    const ff = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`);
    ff.load().then((f) => { document.fonts.add(f); }).catch((e) => console.error("fonte", e)).finally(() => { setOk(true); continueRender(h); });
  }, [h]);
  return ok;
};

export const CamRig: React.FC<{ b: Beat }> = ({ b }) => {
  const { camera, scene } = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.fov = b.fov; c.near = 0.03; c.far = 600; c.position.set(...b.cam); c.lookAt(...b.look); if (b.roll) c.rotateZ(b.roll); c.updateProjectionMatrix();
  const fog = b.set === "city" ? new THREE.Fog("#3f438e", 30, 330) : b.set === "school" ? new THREE.Fog("#30367e", 18, 90) : new THREE.Fog("#efcf98", 9, 48);
  scene.fog = fog;
  return null;
};

export const Lights: React.FC<{ set: SetId }> = ({ set }) => {
  if (set === "city") return (<>
    <hemisphereLight args={["#9aa6f0", "#6a4a60", 1.5]} />
    <directionalLight position={[-10, 6, 12]} color="#ffd9a0" intensity={1.0} />
    <directionalLight position={[-25, 30, 25]} color="#b0bcff" intensity={1.1} castShadow shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-30} shadow-camera-right={30} shadow-camera-top={30} shadow-camera-bottom={-30} shadow-camera-far={150} shadow-bias={-0.0005} />
  </>);
  if (set === "school") return (<>
    <hemisphereLight args={["#a9b4ff", "#3a3050", 1.2]} />
    <directionalLight position={[5, 6, 12]} color="#ffe6c4" intensity={1.8} castShadow shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={14} shadow-camera-bottom={-4} shadow-bias={-0.0005} />
  </>);
  return (<>
    <hemisphereLight args={["#fff2dc", "#a08a6a", 1.7]} />
    <ambientLight intensity={0.25} color="#ffe9c8" />
    <directionalLight position={[3, 9, 4]} color="#fff2dc" intensity={1.3} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={6}
      shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-far={30} shadow-bias={-0.0004} />
  </>);
};

const ClassCast: React.FC<{ b: Beat }> = ({ b }) => {
  const kids: React.ReactNode[] = [];
  let n = 0;
  const near = b.id === "sala" || b.id === "medio";
  const t = b.t ?? 0;
  for (const z of DESK_ROWS) for (const x of DESK_COLS) {
    const isHero = x === HERO_DESK[0] && z === HERO_DESK[2];
    const bob = Math.sin(t * 1.3 + n * 1.7) * 0.006; // respiração: a sala nunca fica parada
    const pos: V3 = [x, 1.12 + ((n * 37) % 5) * 0.012 + (isHero ? 0 : bob), z + 0.55];
    if (isHero) {
      const q = b.heroQ ?? (b.id === "olhos" ? 2200 : b.id === "professor" ? 1500 : b.id === "medio" ? 1100 : 420);
      if (b.hero) kids.push(<Char key="hero" look={HERO} pose={b.hero} pos={pos} k={0.56} cam={b.cam} q={q} />);
      continue;
    }
    const lk = STUDENTS[n % STUDENTS.length];
    const blink = ((t + n * 0.37) % 3.1) < 0.12 ? 0.95 : 0;
    const pose: Pose = { lids: Math.max(blink, 0.3 + ((n * 13) % 4) * 0.12), look: (((n * 7) % 5) - 2) * 0.15, mouth: n % 3 === 0 ? "sad" : "flat", lookY: -0.4 };
    kids.push(<Char key={`s${n}`} look={lk} pose={pose} pos={pos} k={0.56} cam={b.cam} q={near ? 420 : 260} />);
    n++;
  }
  if (b.fg) kids.push(<Char key="fg1" look={STUDENTS[0]} pos={b.fg} k={0.56} cam={b.cam} q={300} />); // cabeça perto da câmera, desfocada
  if (b.teacher) kids.push(<Char key="teacher" look={TEACHER} pose={b.teacher.pose} pos={b.teacher.pos} k={b.teacher.k} cam={b.cam} standing={b.teacher.standing}
    facing={b.id === "sala" ? 1 : -1} view="front" q={b.id === "professor" ? 1500 : b.id === "medio" ? 1100 : 420} />);
  return <>{kids}</>;
};

export const Scene: React.FC<{ b: Beat }> = ({ b }) => {
  const D = (c: number, r: number): [number, number] => [DESK_COLS[c], DESK_ROWS[r]];
  const lights: [number, number][] = b.id === "sala" ? [D(1, 3), D(2, 3), D(1, 2), D(2, 2), D(3, 2), D(0, 1)] : [D(2, 2), D(1, 2), D(2, 3), D(3, 2)];
  const bl = b.blur ?? {};
  return (
    <>
      <CamRig b={b} />
      <Lights set={b.set} />
      {b.set === "city" ? <City cam={b.cam} t={b.t ?? 0} bus={b.bus} /> : b.set === "school" ? <School /> : (<><Classroom lights={lights} heroLamp={b.id !== "professor" && b.shot !== "S11"} page={b.page ?? 0} /><ClassCast b={b} /></>)}
      {b.extra}
      <EffectComposer multisampling={4}>
        <N8AO aoRadius={b.set === "city" ? 3 : 0.6} distanceFalloff={1} intensity={b.set === "city" ? 2 : 2.6} color="#3a2a5a" halfRes />
        <DepthOfField worldFocusDistance={b.focus} worldFocusRange={b.range} bokehScale={b.bokeh} />
        <Bloom intensity={b.set === "class" ? 0.6 : 0.85} luminanceThreshold={0.95} luminanceSmoothing={0.3} mipmapBlur radius={0.75} />
        <MotionBlur dir={bl.dir} zoom={bl.zoom} center={bl.center} ca={b.ca ?? 0} />
        <HueSaturation saturation={b.set === "class" ? 0.16 : 0.08} />
        <BrightnessContrast brightness={0.0} contrast={-0.06} />
        <Vignette offset={0.35} darkness={0.38} />
      </EffectComposer>
    </>
  );
};

export const Beats: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ok = useFonts();
  const b = BEATS[Math.min(f, BEATS.length - 1)];
  return (
    <AbsoluteFill style={{ background: "#101030" }}>
      {ok ? (
        <ThreeCanvas key={b.id} width={width} height={height} shadows flat linear={false} gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }}
          camera={{ fov: b.fov, near: 0.03, far: 500, position: b.cam }}>
          <Scene b={b} />
        </ThreeCanvas>
      ) : null}
    </AbsoluteFill>
  );
};
