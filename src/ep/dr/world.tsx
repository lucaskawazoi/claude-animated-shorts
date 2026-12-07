// Mundo do episódio «dr» (Mundo em Peças, MEP35): o DR confere a corrente que vai e a que volta; o que falta é você.
// BANHEIRO (x = 0): parede de azulejo, chuveiro elétrico, registro de metal, água caindo, chão molhado; o boneco do canal
// estica a mão até o registro e leva o tranco; a corrente (bolinhas amarelas) desce por ele até o chão.
// QUADRO (x = 20): o quadro de luz com a fileira de chaves e o DR (botão «T» amarelo); só a alavanca do DR cai.
// LUPA (x = 40): o DR por dentro: o anel por onde passam os dois fios; bolinhas vão por um (vermelho) e voltam pelo outro
// (azul); quando falta na volta, o anel acende vermelho e solta a alavanca.
// Cor forte, um ângulo novo a cada corte seco (Lucas, 03/12: «dopamina, não infantil»).
import React from "react";
import { Box, Cyl, G, Pipe, Sph, V3, clamp, ease, fract, lerp, mat, outBack } from "../../toy/kit";
import { COSTUMES, Worker, blendPose, poseOf, type Pose } from "../../toy/worker";
import { T } from "./cues";

const PI = Math.PI;
const TILE = "#16a6b8", GROUT = "#0d7f8e", FLOOR = "#1f5f7a", CHROME = "#cfd8e0", WHITE = "#f4f6f8", WATER = "#8fd8ff";
const RED = "#ff3b2f", BLUE = "#2f8cff", YEL = "#ffd21f", PANEL = "#9aa3ad", PANEL_D = "#6d7680", WALL = "#f0e2c4";
const METAL = { metal: 0.6, rough: 0.25 } as const;
/** voltas inteiras no vídeo todo: o último quadro repete o primeiro */
const rate = (r: number) => Math.max(1, Math.round(r * T.end)) / T.end;

type Path = V3[];
const along = (p: Path, u: number): V3 => {
  const L = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1], b[2] - p[i][2])), tot = L.reduce((a, b) => a + b, 0);
  let d = clamp(u) * tot;
  for (let i = 0; i < L.length; i++) {
    if (d <= L[i] || i === L.length - 1) { const k = clamp(d / L[i]), a = p[i], b = p[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }
    d -= L[i];
  }
  return p[0];
};
const Beads: React.FC<{ p: Path; n: number; t: number; speed: number; c: string; r: number; on?: number; off?: number; front?: number }> = ({ p, n, t, speed, c, r, on = 1, off = 0, front = 1 }) => (
  <G>{on > 0 && Array.from({ length: n }, (_, i) => { const u = fract(i / n + t * rate(speed) + off); return u <= front && <Sph key={i} rad={r * on} ws={8} hs={6} p={along(p, u)} c={c} o={{ emissive: c, ei: 0.6 }} cast={false} />; })}</G>
);

/** a corrente corre na lupa até o DR desligar */
const flowing = (t: number) => (t < T.desligou ? 1 : 0);
/** o defeito: a corrente que foge pela pessoa — só um instante no toque do gancho (o DR corta em centésimos) e, na
 *  explicação, de «outro caminho» até «faltou» */
const leak = (t: number) => ((t >= T.toque && t < T.corta) || (t >= T.outro && t < T.faltou) ? 1 : 0);
/** a frente da corrente que foge: nasce no registro e avança pela mão e pelo corpo (crítico 1: surgia no ombro) */
const front = (t: number) => (t < T.corta ? ease(t, T.toque, T.toque + 1.0) : ease(t, T.outro, T.outro + 1.1));

// ---------- banheiro ----------
export const REG: V3 = [0.6, 1.3, -1.12]; // o registro de metal
export const SHW: V3 = [0.6, 2.35, -1.02]; // o chuveiro
export const WK: V3 = [0.97, 0, -0.33]; // o boneco, de frente para a parede (yaw π)
const reach = (t: number) => (t < T.sobe ? ease(t, -1.0, T.toque) : ease(t - T.end, -1.0, T.toque)); // a mão chega ao registro em «encosta»; no fim, a mesma chegada (o último quadro é o primeiro)
const jolt = (t: number) => (t >= T.toque && t < T.corta ? (0.35 + 0.65 * ease(t, T.choque, T.grave + 0.4)) * Math.abs(Math.sin((t - T.toque) * 24)) : 0); // o choque crescendo de «choque» a «grave», até o corte
const workerPose = (t: number): Pose => {
  const idle = poseOf("idle", t), touch: Pose = { ...idle, r: { rx: -1.62, rz: 0.1, el: 0 }, hx: 0.05, hy: 0, lean: 0.06 }; // braço reto: a mão na altura do registro
  const away: Pose = { ...idle, r: { rx: -0.6, rz: 0.4, el: -1.2 }, hx: -0.15, lean: -0.08 };
  if (t >= T.defeito && t < T.faltou) return touch; // a explicação: a mão no registro
  if (t >= T.corta + 0.6 && t < T.sobe) return blendPose(touch, away, 0.7);
  const p = blendPose(idle, touch, reach(t)), j = jolt(t);
  return j > 0 ? blendPose(p, away, 0.15 * j) : p;
};
// o caminho da corrente que foge: registro → mão → ombro → quadril → pé → chão molhado
const BODY: Path = [REG, [0.52, 1.4, -0.98], [0.5, 1.45, -0.45], // por cima do braço, não dentro (crítico 4: bolinhas meio enterradas viravam manchas)
   [0.6, 1.28, -0.33], [0.64, 0.9, -0.3], [0.68, 0.5, -0.27], [0.7, 0.08, -0.22], [0.42, 0.02, 0.1]];
const Bath: React.FC<{ t: number }> = ({ t }) => {
  const sp = (((t >= T.toque && t < T.corta) || (t >= T.outro && t < T.outro + 0.6)) && Math.sin(t * 13) > -0.3) || [T.toque, T.choque, T.grave, T.outro].some((c) => t >= c && t < c + 0.15) ? 1 : 0; // clarão junto de cada estalo (crítico 4) // e de novo em «outro caminho» (crítico 3)
  // // o raio azul do metal para a mão, em pulsos até o corte
  return (
    <G>
      {/* parede de azulejo e chão molhado */}
      <Box s={[6, 3.4, 0.2]} p={[0, 1.7, -1.3]} c={TILE} />
      {Array.from({ length: 11 }, (_, i) => <Box key={"h" + i} s={[6, 0.02, 0.01]} p={[0, 0.3 * i + 0.3, -1.195]} c={GROUT} cast={false} />)}
      {Array.from({ length: 20 }, (_, i) => <Box key={"v" + i} s={[0.02, 3.4, 0.01]} p={[-3 + 0.3 * i, 1.7, -1.195]} c={GROUT} cast={false} />)}
      <Box s={[6, 0.1, 3.6]} p={[0, -0.05, 0.4]} c={FLOOR} />
      <Cyl rt={0.55} h={0.012} seg={24} p={[0.7, 0.006, -0.2]} sc={[1.4, 1, 1]} c="#5fb6de" o={{ rough: 0.08, metal: 0.2 }} cast={false} />
      {/* chuveiro elétrico, cano, cabo e registro de metal */}
      <Pipe a={[SHW[0], SHW[1] + 0.25, -1.2]} b={[SHW[0], SHW[1] + 0.25, SHW[2]]} rad={0.035} c={CHROME} o={METAL} />
      <Box s={[0.34, 0.16, 0.3]} p={[SHW[0], SHW[1] + 0.12, SHW[2]]} c={WHITE} o={{ rough: 0.3 }} />
      <Cyl rt={0.17} rb={0.14} h={0.08} p={[SHW[0], SHW[1], SHW[2]]} c={WHITE} o={{ rough: 0.3 }} />
      <Pipe a={[SHW[0] + 0.1, SHW[1] + 0.2, SHW[2] - 0.1]} b={[SHW[0] + 0.25, SHW[1] + 0.75, -1.2]} rad={0.018} c="#1b1b1b" cast={false} />
      <Pipe a={[REG[0], REG[1], -1.2]} b={REG} rad={0.05} c={CHROME} o={METAL} />
      <G p={REG}><Box s={[0.24, 0.035, 0.035]} c={CHROME} o={METAL} /><Box s={[0.035, 0.24, 0.035]} c={CHROME} o={METAL} /></G>
      {/* a água continua caindo (fria) */}
      {Array.from({ length: 14 }, (_, i) => {
        const u = fract(i / 14 + t * rate(1.6)), x = SHW[0] + 0.12 * Math.sin(i * 2.3), z = SHW[2] + 0.08 * Math.cos(i * 1.7);
        return <Sph key={i} rad={0.014} sc={[1, 2.6, 1]} p={[x + 0.05 * u * Math.sin(i), SHW[1] - 0.05 - 2.3 * u, z]} c={WATER} o={{ opacity: 0.8, depthWrite: false }} cast={false} />;
      })}
      {/* o raio azul e a corrente que foge pela pessoa até o chão */}
      {sp > 0 && [0, 1, 2].map((k) => <Pipe key={k} a={[REG[0], REG[1] + 0.02 * k, REG[2] + 0.04]} b={[REG[0] + 0.05 * Math.sin(t * 30 + k), REG[1] + 0.06 * Math.cos(t * 24 + k), REG[2] + 0.16]} rad={0.012} c="#bfe6ff" o={{ emissive: "#9fd8ff", ei: 1 }} cast={false} />)}
      <Beads p={BODY} n={14} t={t} speed={0.3} c={YEL} r={t < T.corta ? 0.03 : 0.05} on={leak(t)} front={front(t)} />
      <Worker p={WK} yaw={PI} pose={workerPose(t)} t={t} c={COSTUMES.mep} mustache={false} />
      {/* a luz do teto (o banheiro não apaga: o DR só cortou o chuveiro) */}
      <Sph rad={0.18} p={[0, 3.25, -0.4]} c="#fff6d8" o={{ emissive: "#fff6d8", ei: 1 }} cast={false} />
    </G>
  );
};

// ---------- o quadro de luz ----------
export const QD: V3 = [20, 1.6, 0];
/** a alavanca do DR: 0 = ligada (em cima), 1 = caída */
const lever = (t: number) => {
  if (t < T.corta) return 0;
  if (t < T.confere) return outBack(ease(t, T.cortaW, T.cortaW + 0.15)); // cai na palavra «corta» e fica caída em «quem cortou»
  if (t < T.desligou) return 0; // religada fora do quadro (a lupa explica)
  if (t < T.aperta) return outBack(ease(t, T.desligou, T.desligou + 0.15)); // «ele desligou»
  if (t < T.aperta + 0.3) return 0; // religada no corte para o teste
  if (t < T.sobe) return outBack(ease(t, T.aperta + 0.3, T.aperta + 0.45)); // o teste: cai de novo
  return 0;
};
/** o dedo afunda o «T» na batida e só solta depois que a alavanca cai (crítico 3) */
const PRESS = (t: number) => (t >= T.aperta + 0.12 && t < T.aperta + 0.5 ? 1 : 0);
const Breaker: React.FC<{ x: number; w?: number; lv?: number; c?: string; tbtn?: boolean; press?: number; glowD?: number; glowB?: number }> = ({ x, w = 0.17, lv = 0, c = "#2b2f36", tbtn = false, press = 0, glowD = 0, glowB = 0 }) => (
  <G p={[x, 0, 0.14]}>
    <Box s={[w, 0.46, 0.18]} c={c} o={{ rough: 0.5 }} />
    <Box s={[w * 0.5, 0.26, 0.02]} p={[0, 0.04, 0.095]} c="#15181d" cast={false} />
    <G p={[0, lerp(0.12, -0.04, lv), 0.11]} r={[lerp(-0.45, 0.45, lv), 0, 0]}><Box s={[w * 0.38, 0.08, 0.07]} c={tbtn ? BLUE : WHITE} /></G>
    {tbtn && <Box s={[w * 0.2, 0.05, 0.01]} p={[-w * 0.25, -0.15, 0.1]} c={lv > 0.5 ? "#e0262b" : "#1fbf4a"} o={{ emissive: lv > 0.5 ? "#e0262b" : "#1fbf4a", ei: 0.6 }} cast={false} />}
    {tbtn && <G p={[w * 0.25, -0.15, 0.1 - 0.02 * press]} sc={(1 + 0.35 * glowB) * (press ? 0.86 : 1)}>{/* de frente, recuar em z não se vê; encolher lê como afundar (crítico 4) */}
      <Cyl rt={0.035} h={0.03} seg={14} r={[PI / 2, 0, 0]} c={press ? "#b08c00" : YEL} o={{ emissive: YEL, ei: press ? 0 : 0.25 + 0.6 * glowB }} />
      <Box s={[0.036, 0.008, 0.004]} p={[0, 0.012, 0.017]} c="#1b1b1b" cast={false} /><Box s={[0.008, 0.034, 0.004]} p={[0, -0.002, 0.017]} c="#1b1b1b" cast={false} />
    </G>}
    {tbtn && glowD > 0 && <G p={[0, 0, 0.1]}>{[[0, 0.25, w + 0.06, 0.02], [0, -0.25, w + 0.06, 0.02], [w / 2 + 0.03, 0, 0.02, 0.52], [-w / 2 - 0.03, 0, 0.02, 0.52]].map(([x, y, a, b], i) => <Box key={i} s={[a, b, 0.02]} p={[x, y, 0]} c={YEL} o={{ emissive: YEL, ei: glowD }} cast={false} />)}</G>}
  </G>
);
const Quadro: React.FC<{ t: number }> = ({ t }) => (
  <G p={QD}>
    <Box s={[6, 4, 0.2]} p={[0, 0.3, -0.12]} c={WALL} />
    <Box s={[1.5, 1.1, 0.22]} p={[0, 0, 0]} c={PANEL} o={METAL} />
    <Box s={[1.36, 0.96, 0.05]} p={[0, 0, 0.1]} c={PANEL_D} />
    <Box s={[1.3, 0.06, 0.04]} p={[0, 0, 0.13]} c="#c0c6cc" o={METAL} />
    {[-0.55, -0.37, -0.19, -0.01].map((x, i) => <Breaker key={i} x={x} lv={0} />)}
    <Breaker x={0.36} w={0.36} lv={lever(t)} c="#f2f4f6" tbtn press={PRESS(t)}
      glowD={t >= T.chave && t < T.botao ? 0.6 + 0.4 * Math.abs(Math.sin(t * 6)) : 0} glowB={t >= T.botao && t < T.confere ? Math.abs(Math.sin((t - T.botao) * 6)) : 0} />
    {/* o dedo que aperta o «T» */}
    {t >= T.aperta && t < T.sobe && (() => {
      // crítico 3: de frente, a palma tapava o dedo; agora a mão vem da direita e de baixo, o dedo de perfil até o centro do «T»
      const a = 0.45, b = 1.05, d: V3 = [Math.sin(b), -Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b)];
      const off = 0.13 * (1 - ease(t, T.aperta, T.aperta + 0.11)) + 0.05 * ease(t, T.aperta + 0.5, T.aperta + 0.7), pr = PRESS(t);
      return (
        <G p={[0.45 + d[0] * off, -0.15 + d[1] * off, 0.27 + d[2] * off - 0.02 * pr]} r={[a, b, 0]}>{/* a face do «T» fica em z 0,255 (a chave está em z 0,14): em 0,132 o dedo sumia dentro dela */}
          {/* ponta do dedo encosta no botão; dedo, mão e manga laranja do boneco */}
          <Sph rad={0.022} p={[0, 0, 0.01]} c={COSTUMES.mep.skin} />
          <Cyl rt={0.022} h={0.12} seg={10} p={[0, 0, 0.07]} r={[PI / 2, 0, 0]} c={COSTUMES.mep.skin} />
          <Sph rad={0.075} p={[0, -0.03, 0.17]} sc={[1, 0.7, 1.2]} c={COSTUMES.mep.skin} />
          <Cyl rt={0.075} h={0.5} seg={12} p={[0, -0.04, 0.45]} r={[PI / 2, 0, 0]} c={COSTUMES.mep.top} />
        </G>
      );
    })()}
  </G>
);

// ---------- a lupa: o DR por dentro ----------
export const LP: V3 = [40, 1.6, 0];
/** quanto falta na volta (0 = iguais) */
const falta = (t: number) => (t >= T.naVolta && t < T.desligou ? 1 : 0); // crítico 1: o anel entrava já vermelho
const Lupa: React.FC<{ t: number }> = ({ t }) => {
  const f = falta(t), on = flowing(t), hot = f * (0.35 + 0.95 * Math.abs(Math.sin(t * 5)));
  const goIn: Path = [[-0.35, 2.2, 0], [-0.35, -2.2, 0]], back: Path = [[0.35, -2.2, 0], [0.35, 2.2, 0]];
  return (
    <G p={LP}>
      <Box s={[8, 8, 0.2]} p={[0, 0, -0.8]} c="#1b2238" />
      {/* os dois fios atravessando o anel */}
      <Cyl rt={0.11} h={4.4} seg={12} p={[-0.35, 0, 0]} c={RED} o={{ opacity: 0.45, depthWrite: false }} cast={false} />
      <Cyl rt={0.11} h={4.4} seg={12} p={[0.35, 0, 0]} c={BLUE} o={{ opacity: 0.45, depthWrite: false }} cast={false} />
      <Beads p={goIn} n={12} t={t} speed={0.22} c="#ffb0a8" r={0.07} on={on} />
      <Beads p={back} n={12} t={t} speed={0.22} c="#b8dcff" r={0.07} on={on} off={0.5 / 12 + 0.04 * f} />
      {/* o anel do DR: acende vermelho quando falta na volta */}
      <mesh position={[0, 0.2, 0]} rotation={[PI / 2, 0, 0]} scale={1 + 0.05 * hot} material={mat(f ? "#ff3b2f" : "#ff9d2e", { emissive: f ? "#ff2a1a" : "#000000", ei: hot, rough: 0.35 })}>
        <torusGeometry args={[0.75, 0.16, 14, 40]} />
      </mesh>
    </G>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Bath t={t} />
    <Quadro t={t} />
    <Lupa t={t} />
  </>
);
