// Folha de prova do elenco da v4: quadro 0 = todos de frente; 1 = caras do herói; 2 = caras do Teo; 3 = corrida de perfil em 8 tempos;
// 4 = costas, 3/4 e perfil; 5 = turma. Só para conferir o desenho antes de dirigir.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useFonts } from "../Beats";
import { Ator } from "./ator";
import { B, F, P, REST, Pose, corre, seq } from "./atuar";
import { GIL, HEROI, LIA, NORA, TEO, TURMA, crianca } from "./elenco";
import { V3 } from "./num";
import { Sol } from "./luz";

const Cam: React.FC<{ p: V3; l: V3; fov: number }> = ({ p, l, fov }) => { const { camera } = useThree(); const c = camera as THREE.PerspectiveCamera; c.position.set(...p); c.fov = fov; c.near = 0.05; c.far = 100; c.lookAt(...l); c.updateProjectionMatrix(); return null; };
const pose = (...ps: any[]): Pose => seq(9, [[0, P(...ps)]], {});
export const Folha: React.FC = () => {
  const f = useCurrentFrame(), ok = useFonts(), t = 1.3; let cam: V3 = [0, 1.0, 7], look: V3 = [0, 0.85, 0], fov = 26, n: React.ReactNode = null;
  const A = (d: any, x: number, p: Pose, o: any = {}) => <Ator key={`${d.id}${x}${o.y ?? 0}`} d={d} p={p} w={{ pos: [x, o.y ?? 0, o.z ?? 0], ry: o.ry ?? 0, k: o.k }} t={t} cam={cam} q={o.q ?? 512} {...o} />;
  if (f === 0) n = <>{A(LIA, -2.35, pose(F.alegre, B.festa1))}{A(HEROI, -1.35, pose(F.sagaz, B.quadril))}{A(TEO, -0.15, pose(F.sorriso, B.orgulho))}{A(GIL, 1.15, pose(F.tedio, { m1: [-0.3, -0.45, 0.6], h1: "punho" }))}{A(NORA, 2.35, pose(F.desconfia, B.cruz))}</>;
  if (f === 1 || f === 2) { const d = f === 1 ? HEROI : TEO, L = ["neutro", "sorriso", "alegre", "gargalha", "prosa", "sagaz", "desconfia", "tedio", "murcha", "triste", "esperanca", "susto", "espanto", "panico", "nervoso", "vergonha", "bravo", "furia", "forca", "fogo", "dormindo", "tonto", "dor", "fofo"];
    cam = [0, 0, 8]; look = [0, 0, 0]; fov = 32; const hh = f === 1 ? 0.98 : 1.38; n = <>{L.map((k, i) => A(d, -3.25 + (i % 8) * 0.93, pose(F[k]), { y: 1.35 - Math.floor(i / 8) * 1.42 - hh, z: 0, q: 384, aura: k === "fogo" ? 1 : 0, choque: k === "susto" ? 1 : 0 }))}</>; }
  if (f === 3) { cam = [0, 1.1, 9]; look = [0, 1.05, 0]; fov = 30; n = <>{Array.from({ length: 8 }, (_, i) => A(i % 2 ? TEO : TEO, -3.6 + i * 1.03, { ...pose(F.alegre), ...corre((i / 8) * Math.PI * 2, 1) } as Pose, { ry: Math.PI / 2, y: 1.2 }))}{Array.from({ length: 8 }, (_, i) => A(HEROI, -3.6 + i * 1.03, { ...pose(F.determinado), ...corre((i / 8) * Math.PI * 2, 1) } as Pose, { ry: Math.PI / 2, y: -0.25 }))}</>; }
  if (f === 4) { n = <>{[HEROI, TEO, LIA, GIL, NORA].map((d, i) => <React.Fragment key={i}>{A(d, -2.7 + i * 1.35 - 0.3, pose(F.neutro), { ry: 0.8, z: 0 })}{A(d, -2.7 + i * 1.35 + 0.35, pose(F.neutro), { ry: Math.PI + 0.3, z: -0.9 })}</React.Fragment>)}</>; }
  if (f === 5) { cam = [0, 1.0, 8]; fov = 27; n = <>{TURMA.map((d, i) => A(d, -2.9 + (i % 10) * 0.64, pose(i % 3 ? F.sorriso : F.alegre, i % 2 ? B.quadril : B.festa), { lod: 1, z: i % 2 ? -0.5 : 0 }))}{A(crianca(TEO), 0.2, pose(F.gargalha), { z: 1.6 })}{A(crianca(HEROI), 0.9, pose(F.vesgo), { z: 1.6 })}</>; }
  return <AbsoluteFill style={{ background: f === 3 ? "#58b947" : "#3f9be8" }}>{ok ? <ThreeCanvas key={f} width={1920} height={1080} shadows flat linear={false} gl={{ antialias: true, preserveDrawingBuffer: true }}><Cam p={cam} l={look} fov={fov} /><Sol alvo={[0, 0, 0]} r={5} />{n}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, f === 1 || f === 2 || f === 3 ? -20 : 0, 0]} receiveShadow><planeGeometry args={[60, 60, 12, 12]} /><meshStandardMaterial color="#e8573f" roughness={0.95} /></mesh></ThreeCanvas> : null}</AbsoluteFill>;
};
