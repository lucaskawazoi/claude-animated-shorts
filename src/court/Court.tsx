// Ricks Clips study pilot: the throne room shot, composed like the bridge short (ink -> lens blur -> bloom -> neutral
// tone map -> grade, MSAA 4) plus the reference's word-by-word caption. Private study, never published.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur } from "../bridge/lensblur";
import { GradeEffect, GRADES } from "../bridge/grade";
import { Court, dofAt, wordF, FPS } from "./court";
import { DragonShot, dragonWordF } from "./dragon";
import wordsDragao from "./words-dragao.json";
import { Models, Cards } from "./set";
import words from "./words.json";

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
/** AI hero props in public/court/ia3d/*.glb; a missing file just keeps the procedural version */
const MODEL_FILES: (keyof Models)[] = ["trono", "dragao"];
const CARD_FILES = ["trono", "dragao", "fundo", "tapete", "piso", "guarda-calmo", "guarda-riso-boca", "guarda-riso-barriga", "guarda-riso-aponta", "imperador-serio", "imperador-rindo", "inventor-confiante", "inventor-nervoso"];
const useModels = () => {
  const [m, setM] = useState<{ models: Models; cards: Cards } | null>(null);
  const [h] = useState(() => delayRender("court glb"));
  useEffect(() => {
    const L = new GLTFLoader(), T = new THREE.TextureLoader();
    const glb = Promise.all(MODEL_FILES.map((k) => L.loadAsync(staticFile(`court/ia3d/${k}.glb`)).then((g) => [k, g.scene] as const).catch(() => [k, null] as const)));
    const png = Promise.all(CARD_FILES.map((k) => T.loadAsync(staticFile(`court/ia3d/${k}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [k, t] as const; }).catch(() => [k, null] as const)));
    Promise.all([glb, png]).then(([gp, tp]) => {
      const models: Models = {}, cards: Cards = {};
      for (const [k, v] of gp) if (v) models[k] = v;
      for (const [k, v] of tp) if (v) cards[k] = v;
      setM({ models, cards }); continueRender(h);
    });
  }, [h]);
  return m;
};
type Shot = { root: THREE.Group; update: (f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) => unknown; dof: (f: number) => { cInf: number; focus: [number, number, number] } };
const makeShot = (kind: "court" | "dragon", models: Models, cards: Cards): Shot => {
  if (kind === "dragon") { const d = new DragonShot(models, cards); return { root: d.root, update: (f, c, s) => d.update(f, c, s), dof: (f) => d.dofAt(f) }; }
  const c = new Court(models, cards); return { root: c.root, update: (f, cam, s) => c.update(f, cam, s), dof: dofAt };
};
const Inner: React.FC<{ models: Models; cards: Cards; kind: "court" | "dragon" }> = ({ models, cards, kind }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const court = useMemo(() => makeShot(kind, models, cards), [models, cards, kind]);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
    const mip = bloom.mipmapBlurPass, setSize = mip.setSize.bind(mip);
    mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
    return { ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom,
      tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, 0.35) };
  }, [camera, scene]);
  const cam = camera as THREE.PerspectiveCamera;
  court.update(f, cam, scene);
  noInkFallback(court.root);
  const d = court.dof(f);
  cam.getWorldDirection(fwd); fpt.set(...d.focus);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = d.cInf;
  return (
    <>
      <primitive object={court.root} dispose={null} />
      <EffectComposer multisampling={4}>
        <primitive object={fx.ink} dispose={null} />
        <primitive object={fx.lens.pre} dispose={null} />
        <primitive object={fx.lens.main} dispose={null} />
        <primitive object={fx.bloom} dispose={null} />
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.grade} dispose={null} />
      </EffectComposer>
    </>
  );
};

type Word = { text: string; start: number; end: number };
const Caption: React.FC<{ W: Word[]; at: (i: number) => number }> = ({ W, at }) => {
  const f = useCurrentFrame();
  let i = -1;
  for (let k = 0; k < W.length; k++) if (f >= at(k)) i = k;
  if (i < 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 1235, height: 160 }}>
      <div style={{ fontFamily: "Baloo", fontSize: 78, color: "#fff", WebkitTextStroke: "9px #000", paintOrder: "stroke fill", letterSpacing: 0.5 }}>
        {W[i].text.replace(/[.,]$/, "")}
      </div>
    </AbsoluteFill>
  );
};

const ShotView: React.FC<{ kind: "court" | "dragon" }> = ({ kind }) => {
  const loaded = useModels();
  if (!loaded) return null;
  return (
  <AbsoluteFill style={{ background: "#2a1d18" }}>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.1, far: 200 }}>
      <Inner models={loaded.models} cards={loaded.cards} kind={kind} />
    </ThreeCanvas>
    {kind === "court" ? <Caption W={words as Word[]} at={wordF} /> : <Caption W={wordsDragao as Word[]} at={dragonWordF} />}
  </AbsoluteFill>
  );
};
export const CourtShort: React.FC = () => <ShotView kind="court" />;
export const DragonShort: React.FC = () => <ShotView kind="dragon" />;
export { FPS };
