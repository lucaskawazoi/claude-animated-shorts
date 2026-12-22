// Fio de voz: a voz desenhada como um fio de cor que sai da boca (20.1 no lote 2; 26.7 a 26.9 no lote 7).
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, sm } from "./num";
import { Seg, TM, Traco, toonM, useTubo } from "./malha";

/** as cores das três vozes: a dele é o verde-água do moletom, a dela é rosa, a dos patos é amarela */
export const VOZ = { heroi: "#35e2b6", lia: "#ff6f9f", pato: "#ffd23f" };
const UP = new THREE.Vector3(0, 1, 0), N = 72;
/** `pts` = caminho no mundo, da boca (1º ponto) para longe · `de`..`ate` = pedaço que existe agora (0..1): a ponta corre com `ate`, o rabo
 * larga a boca com `de` · `onda` = altura da onda que corre pelo fio (m), `voltas` ondas no caminho todo · `tranca` = raio da trança em volta
 * do caminho (dê a cada voz uma `fase` 0..1) · `puido` 0..1 = ponta desfiada · `cai` 0..1 = perde a força e murcha · `luz` = quanto brilha no escuro */
export const FioVoz: React.FC<{ pts: V3[]; t: number; c: string; de?: number; ate?: number; r?: number; onda?: number; voltas?: number; vel?: number; fase?: number; tranca?: number; giros?: number; puido?: number; cai?: number; ol?: number; luz?: number }> = ({ pts, t, c, de = 0, ate = 1, r = 0.02, onda = 0.05, voltas = 5, vel = 14, fase = 0, tranca = 0, giros = 6, puido = 0, cai = 0, ol = 0.005, luz = 0.45 }) => {
  const tb = useTubo(N, 8), chave = pts.map((p) => p.map((v) => v.toFixed(3)).join()).join("|"), cv = React.useMemo(() => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal"), [chave]);
  if (ate - de < 0.004) return null;
  const L = cv.getLength(), em = (s: number) => { const q = cv.getPointAt(cl(s)), T = cv.getTangentAt(cl(s)), S = new THREE.Vector3().crossVectors(T, UP); if (S.lengthSq() < 1e-6) S.set(1, 0, 0); S.normalize(); const U = new THREE.Vector3().crossVectors(S, T).normalize(), env = Math.min(1, s * 7), o = onda * env * (1 - 0.6 * cai), a = s * voltas * 2 * PI - t * vel + fase * 2 * PI, b = s * giros * 2 * PI + fase * 2 * PI - t * 5;
    return q.addScaledVector(U, o * Math.sin(a) + env * tranca * Math.sin(b)).addScaledVector(S, o * 0.55 * Math.sin(a * 1.31 + 1) + env * tranca * Math.cos(b)).addScaledVector(UP, -cai * 0.35 * L * s * s * 0.5); };
  const P = Array.from({ length: N }, (_, i) => em(mix(de, ate, i / (N - 1)))), geo = tb.set(P, (u) => { const k = r * (0.6 + 0.4 * Math.min(1, u * 9)) * (1 - 0.55 * puido * sm(0.72, 1, u)); return [k, k]; }, new THREE.Vector3(0, 0, 1)), M = toonM(c, "skin", undefined, { em: c, ei: Math.round(luz * 10) / 10 });
  const fim = P[N - 1], dir = fim.clone().sub(P[N - 4]).normalize(), lado = new THREE.Vector3().crossVectors(dir, UP).normalize(), alto = new THREE.Vector3().crossVectors(lado, dir);
  return (<Traco.Provider value={ol}><TM geo={geo} c={c} mat={M} sh={false} />{puido > 0.05 ? [0, 1, 2, 3].map((i) => { const a = i * 1.7 + 0.4 * Math.sin(t * 17 + i), q = fim.clone().addScaledVector(dir, r * 4.2 * puido).addScaledVector(lado, Math.cos(a) * r * 2.6 * puido).addScaledVector(alto, Math.sin(a) * r * 2.6 * puido); return <Seg key={i} a={[fim.x, fim.y, fim.z]} b={[q.x, q.y, q.z]} r={r * 0.2} c={c} ol={0.6} />; }) : null}</Traco.Provider>);
};
/** ponto no caminho (para pôr um floco, um nó ou a câmera na ponta do fio) */
export const naVoz = (pts: V3[], s: number): V3 => { const q = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal").getPointAt(cl(s)); return [q.x, q.y, q.z]; };
/** o mesmo fio nas cenas de 2 cm: em centímetros, porque a curva guarda os pontos com 3 casas */
export const FioCm: React.FC<Omit<React.ComponentProps<typeof FioVoz>, "c"> & { c?: string }> = ({ pts, c = VOZ.heroi, ...r }) => <group scale={0.01}><FioVoz pts={pts.map((p) => p.map((v) => v * 100) as V3)} c={c} r={0.075} onda={0.09} voltas={4} ol={0.0003} {...r} /></group>;
