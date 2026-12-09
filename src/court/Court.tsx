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
import { Models } from "./set";
import words from "./words.json";

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
/** AI hero props in public/court/ia3d/*.glb; a missing file just keeps the procedural version */
const MODEL_FILES: (keyof Models)[] = ["trono", "dragao"];
const useModels = () => {
  const [m, setM] = useState<Models | null>(null);
  const [h] = useState(() => delayRender("court glb"));
  useEffect(() => {
    const L = new GLTFLoader();
    Promise.all(MODEL_FILES.map((k) => L.loadAsync(staticFile(`court/ia3d/${k}.glb`)).then((g) => [k, g.scene] as const).catch(() => [k, null] as const)))
      .then((pairs) => { const o: Models = {}; for (const [k, v] of pairs) if (v) o[k] = v; setM(o); continueRender(h); });
  }, [h]);
  return m;
};
const Inner: React.FC<{ models: Models }> = ({ models }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const court = useMemo(() => new Court(models), [models]);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
    const mip = bloom.mipmapBlurPass, setSize = mip.setSize.bind(mip);
    mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
    return { ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom,
      tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, 0.35) };
  }, [camera, scene]);
  const cam = camera as THREE.PerspectiveCamera;
  const target = court.update(f, cam, scene);
  noInkFallback(court.root);
  const d = dofAt(f);
  cam.getWorldDirection(fwd); fpt.set(...d.focus);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = d.cInf;
  void target;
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

const W = words as { text: string; start: number; end: number }[];
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  let i = -1;
  for (let k = 0; k < W.length; k++) if (f >= wordF(k)) i = k;
  if (i < 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 1235, height: 160 }}>
      <div style={{ fontFamily: "Baloo", fontSize: 78, color: "#fff", WebkitTextStroke: "9px #000", paintOrder: "stroke fill", letterSpacing: 0.5 }}>
        {W[i].text.replace(/[.,]$/, "")}
      </div>
    </AbsoluteFill>
  );
};

export const CourtShort: React.FC = () => {
  const models = useModels();
  if (!models) return null;
  return (
  <AbsoluteFill style={{ background: "#2a1d18" }}>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.1, far: 200 }}>
      <Inner models={models} />
    </ThreeCanvas>
    <Caption />
  </AbsoluteFill>
  );
};
export { FPS };
