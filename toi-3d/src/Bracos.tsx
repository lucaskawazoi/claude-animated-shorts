// Prancha de conferência do elenco 2D (2º passe): todas as poses de braço e as expressões novas, lado a lado.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Char, TEO, LIA, NORA, TEACHER, STUDENTS, ArmP, Pose } from "./chars";
const ARMS: ArmP[] = ["down", "hips", "point", "pointUp", "cheer", "wave", "chin", "scratch", "cross", "hold", "shrug", "face", "head", "pointDown", "chest", "thumb"];
const FACES: Pose[] = [{ eyes: "happy", mouth: "grin" }, { mouth: "smirk", lids: 0.45, browL: 8, browR: -8 }, { mouth: "pout", browL: -18, browR: -18 }, { mouth: "talk" },
  { eyes: "wide", mouth: "o", blush: 1 }, { eyes: "shock", mouth: "shout", lines: 1 }, { lids: 0.55, mouth: "wobble", gloom: 1, sweat: true }, { lids: 1, mouth: "o", zzz: 0.8 }];
export const Bracos: React.FC = () => {
  const cam: [number, number, number] = [0, 0.6, 17];
  return (<AbsoluteFill style={{ background: "#9fd0fb" }}>
    <ThreeCanvas width={1920} height={1080} flat linear={false} camera={{ fov: 36, near: 0.1, far: 100, position: cam }}>
      <ambientLight intensity={1} />
      {ARMS.map((a, i) => <Char key={a} look={[TEO, LIA, NORA, TEACHER, STUDENTS[0]][i % 5]} standing facing={1} pose={{ armP: [a, i % 2 ? "down" : a] }}
        pos={[-7 + (i % 8) * 2, 2.72 * 0.5 + (i < 8 ? 2.2 : -0.6), 0]} k={0.5} cam={cam} q={300} />)}
      {FACES.map((p, i) => <Char key={`f${i}`} look={TEO} pose={{ ...p, arms: "none" }} pos={[-7 + i * 2, -2.9, 0]} k={0.8} cam={cam} q={300} facing={1} />)}
    </ThreeCanvas></AbsoluteFill>);
};
