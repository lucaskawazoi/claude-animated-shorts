// Mundo do episódio «laje» (Mundo em Peças, MEP29): por que tanta casa tem ferro saindo da laje.
// A casa de tijolo (frente para +z, rua em z 5,5–10,5) com quatro pilares de concreto à vista; em cima de cada pilar,
// quatro esperas enferrujadas. Chove o vídeo todo na rua. Longe da casa (x = 60), as bancadas do que a fala explica:
// pesos (apertado × puxado), o corte da barra (ferrugem ocupa mais espaço) e a grade de 100 casas (CAU/Datafolha).
// Cores: concreto cinza; tijolo laranja; espera = ferrugem; barra nova = azul-aço; o que a fala manda seguir = amarelo aceso.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, MatOpts, Sph, V3, clamp, ease, lerp, mat, outBack, prog, rnd } from "../../toy/kit";
import { Clouds, Sky } from "../../toy/scenery";
import { BAND, T } from "./cues";

const PI = Math.PI;
export const PX = 2.35, PZ = 2.85, FH = 3.0, SY = 3.18; // pilares em (±PX, ±PZ); laje de cima em SY
export const LEN = 0.7, BO = 0.1, BR = 0.03, PS = 0.34; // espera (≈ 40 cm + ponta), afastamento da barra, raio, lado do pilar
export const FL: V3 = [-PX, 0, PZ]; // o pilar da frente, à esquerda: o que a fala segue
const CORNERS: V3[] = [[-PX, 0, PZ], [PX, 0, PZ], [-PX, 0, -PZ], [PX, 0, -PZ]];
const OFFS: [number, number][] = [[-BO, -BO], [BO, -BO], [-BO, BO], [BO, BO]];
export const LAB: V3 = [60, 0, 0], SECT: V3 = [60, 0, 30], GRID: V3 = [60, 0, 60];

const CONC = "#a9aaa5", CONC_D = "#8c8d88", BRICK = "#c4623a", MORTAR = "#e0b28f", RUST = "#7e3a1c", RUST_L = "#b85a2a";
const STEEL = "#8d9aa6", NEW = "#5aa8ff", HI = "#ffd23f", GHOST = "#7cc8ff", WATER = "#d8ecff", IRON = "#3b4047";

const q = (x: number, n = 20) => Math.round(x * n) / n; // ponytail: opacidade/cor em degraus para o cache de materiais não crescer
const fade = (t: number, a: number, b: number, d = 0.3) => clamp(Math.min((t - a) / d, (b - t) / d));
const mix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), q(clamp(u), 10)).getHexString();
const inW = (t: number, a: number, b: number) => t >= a && t < b;

/** o pilar fica transparente quando a fala manda olhar dentro dele */
const pillarOp = (t: number) => (inW(t, T.esperando + 0.25, T.peso) || inW(t, T.metade, T.enferruja) ? 0.3 : 1);
/** a espera do pilar da frente: limpa no começo do close da chuva, enferruja em segundos (antes e depois, já enferrujada) */
const rustK = (t: number) => (inW(t, T.enferruja, T.ferrugem) ? ease(t, T.enferruja + 0.25, T.enferruja + 1.7) : 1);
const lit = (t: number) => inW(t, T.subir, T.enferruja); // esperas do pilar da frente acesas durante a emenda

// ---------------- rua ----------------
const Rain: React.FC<{ t: number }> = ({ t }) => {
  const N = 650;
  const m = useMemo(() => {
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.016, 0.5, 0.016), mat("#e6f1fa", { opacity: 0.5, depthWrite: false }), N);
    im.castShadow = false; im.frustumCulled = false; return im;
  }, []);
  const d = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    d.position.set(lerp(-22, 22, rnd(i * 3 + 1)), 14 - ((rnd(i * 3 + 3) * 14 + t * 10) % 14), lerp(-6, 17, rnd(i * 3 + 2)));
    d.rotation.set(0, 0, 0.07); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  }
  m.instanceMatrix.needsUpdate = true;
  return <primitive object={m} />;
};

const Street: React.FC = () => (
  <>
    <Box s={[200, 0.1, 200]} p={[0, -0.05, 0]} c="#8f9a63" cast={false} />
    <Box s={[90, 0.04, 5]} p={[0, 0.02, 8]} c="#565b61" cast={false} />
    <Box s={[90, 0.12, 2]} p={[0, 0.06, 4.5]} c="#b9b3a7" cast={false} />
    <Box s={[90, 0.12, 2]} p={[0, 0.06, 11.5]} c="#b9b3a7" cast={false} />
    {[-30, -20, -10, 0, 10, 20, 30].map((x) => <Box key={x} s={[2.2, 0.01, 0.16]} p={[x, 0.045, 8]} c="#e8e2c8" cast={false} />)}
    {[[-5, 7.2, 1.6], [3.5, 8.9, 1.1], [-12, 8.4, 1.3], [11, 7.4, 1.5], [0.5, 6.8, 0.8]].map(([x, z, s], i) => (
      <Box key={i} s={[s, 0.012, s * 0.6]} p={[x, 0.048, z]} c="#7f95a8" o={{ rough: 0.15, metal: 0.2 }} cast={false} />
    ))}
  </>
);

/** água escorrendo: gotas descem pelas esperas do pilar da frente, atravessam a beira da laje e descem pela face do pilar */
const Drips: React.FC<{ t: number }> = ({ t }) => (
  <>
    {Array.from({ length: 7 }, (_, i) => {
      const [dx, dz] = OFFS[i % 4], u = ((t + i * 0.37) % 2.4) / 2.4, top = SY + LEN;
      let p: V3;
      if (u < 0.35) p = [FL[0] + dx + 0.03, lerp(top - 0.05, SY + 0.02, u / 0.35), FL[2] + dz + 0.03];
      else if (u < 0.5) p = [FL[0] + dx * 0.5, SY + 0.02, lerp(FL[2] + dz, FL[2] + PS / 2 + 0.17, (u - 0.35) / 0.15)];
      else p = [FL[0] + dx * 0.4, lerp(SY - 0.05, 1.0, (u - 0.5) / 0.5), FL[2] + PS / 2 + 0.035];
      return <Sph key={i} rad={0.022} ws={6} hs={5} p={p} c="#9fc9ec" o={{ emissive: "#5d9fd6", ei: 0.3, rough: 0.05, metal: 0.3 }} cast={false} />;
    })}
    {/* a mancha laranja que a água da ferrugem deixa na face do pilar e na beira da laje */}
    <Box s={[0.22, 2.1, 0.02]} p={[FL[0] + 0.02, SY - 1.2, FL[2] + PS / 2 + 0.012]} c={RUST_L} cast={false} />
    <Box s={[0.1, 0.9, 0.02]} p={[FL[0] - 0.05, SY - 2.6, FL[2] + PS / 2 + 0.012]} c="#c07a4a" cast={false} />
    <Box s={[0.02, 1.6, 0.2]} p={[FL[0] - PS / 2 - 0.012, SY - 0.95, FL[2] + 0.04]} c={RUST_L} cast={false} />
    <Box s={[0.3, 0.19, 0.02]} p={[FL[0] + 0.02, FH + 0.09, FL[2] + 0.25 + 0.012]} c={RUST_L} cast={false} />
  </>
);

const Bricks: React.FC<{ w: number; h: number; p: V3; rotY?: number }> = ({ w, h, p, rotY = 0 }) => (
  <G p={p} r={[0, rotY, 0]}>
    <Box s={[w, h, 0.2]} p={[0, h / 2, 0]} c={BRICK} />
    {Array.from({ length: Math.floor(h / 0.22) }, (_, i) => <Box key={i} s={[w, 0.025, 0.21]} p={[0, 0.2 + i * 0.22, 0]} c={MORTAR} cast={false} />)}
  </G>
);

/** quatro esperas em cima de um pilar */
const Esperas: React.FC<{ c: V3; color: string; o?: MatOpts; tilt?: boolean; y0?: number; len?: number }> = ({ c, color, o, tilt = true, y0 = SY, len = LEN }) => (
  <>
    {OFFS.map(([dx, dz], i) => (
      <Cyl key={i} rt={BR} h={len} seg={8} p={[c[0] + dx, y0 + len / 2, c[2] + dz]} r={tilt ? [(rnd(c[0] * 3 + i) - 0.5) * 0.1, 0, (rnd(c[2] * 5 + i) - 0.5) * 0.1] : undefined} c={color} o={o} />
    ))}
  </>
);

/** ferros de dentro do pilar (com estribos), vistos quando o pilar fica transparente */
const Inside: React.FC<{ c: V3; glow: boolean }> = ({ c, glow }) => {
  const o: MatOpts | undefined = glow ? { emissive: HI, ei: 0.8 } : undefined, s = BO + BR;
  return (
    <>
      {OFFS.map(([dx, dz], i) => <Cyl key={i} rt={BR} h={SY - 0.05} seg={8} p={[c[0] + dx, (SY + 0.05) / 2, c[2] + dz]} c={glow ? HI : STEEL} o={o} />)}
      {Array.from({ length: 10 }, (_, k) => {
        const y = 0.2 + k * 0.3;
        return (
          <React.Fragment key={k}>
            <Box s={[2 * s, 0.02, 0.02]} p={[c[0], y, c[2] - s]} c={STEEL} cast={false} />
            <Box s={[2 * s, 0.02, 0.02]} p={[c[0], y, c[2] + s]} c={STEEL} cast={false} />
            <Box s={[0.02, 0.02, 2 * s]} p={[c[0] - s, y, c[2]]} c={STEEL} cast={false} />
            <Box s={[0.02, 0.02, 2 * s]} p={[c[0] + s, y, c[2]]} c={STEEL} cast={false} />
          </React.Fragment>
        );
      })}
    </>
  );
};

/** flocos de ferrugem nas esperas do pilar da frente (crescem no close da chuva) */
const Flakes: React.FC<{ k: number }> = ({ k }) => (
  <>
    {k > 0.02 ? Array.from({ length: 28 }, (_, i) => {
      const [dx, dz] = OFFS[i % 4], a = rnd(i * 7 + 1) * PI * 2, y = SY + 0.08 + rnd(i * 7 + 2) * (LEN - 0.12), s = (0.013 + rnd(i * 7 + 3) * 0.012) * k;
      return <Box key={i} s={[s, s * 1.6, s * 0.6]} p={[FL[0] + dx + Math.cos(a) * BR, y, FL[2] + dz + Math.sin(a) * BR]} r={[a, a * 2, 0]} c={RUST_L} cast={false} />;
    }) : null}
  </>
);

const House: React.FC<{ t: number }> = ({ t }) => {
  const op = pillarOp(t), see = op < 1, rk = rustK(t), glowIn = inW(t, T.canto, T.peso);
  return (
    <>
      <Box s={[2 * PX + 0.6, 0.12, 2 * PZ + 0.6]} p={[0, 0.06, 0]} c={CONC_D} cast={false} />
      {CORNERS.map((c, i) => (
        <React.Fragment key={i}>
          <Box s={[PS, FH, PS]} p={[c[0], FH / 2, c[2]]} c={CONC} o={see ? { opacity: op, depthWrite: false } : undefined} cast={!see} />
          {see ? <Inside c={c} glow={glowIn} /> : null}
          {i === 0 ? null : <Esperas c={c} color={RUST} />}
        </React.Fragment>
      ))}
      {/* espera do pilar da frente: a que a fala segue */}
      <Esperas c={FL} tilt={false} color={lit(t) ? HI : glowIn ? HI : mix("#9aa7b2", RUST, rk)} o={lit(t) || glowIn ? { emissive: HI, ei: 0.7 } : undefined} />
      <Flakes k={lit(t) ? 0 : rk} />
      {/* paredes de tijolo entre os pilares (frente com porta e janela) */}
      <Bricks w={2 * PX - PS} h={FH} p={[0, 0, PZ - 0.02]} />
      <Bricks w={2 * PX - PS} h={FH} p={[0, 0, -PZ + 0.02]} />
      <Bricks w={2 * PZ - PS} h={FH} p={[-PX + 0.02, 0, 0]} rotY={PI / 2} />
      <Bricks w={2 * PZ - PS} h={FH} p={[PX - 0.02, 0, 0]} rotY={PI / 2} />
      <Box s={[0.95, 2.1, 0.06]} p={[1.0, 1.05, PZ + 0.1]} c="#6b4a2e" />
      <Box s={[1.2, 1.0, 0.05]} p={[-0.9, 1.75, PZ + 0.1]} c="#8fb6d0" o={{ rough: 0.2 }} />
      <Box s={[1.32, 0.1, 0.14]} p={[-0.9, 1.2, PZ + 0.12]} c="#e9e4da" />
      {/* a laje e a caixa d'água */}
      <Box s={[2 * PX + 0.5, 0.18, 2 * PZ + 0.5]} p={[0, FH + 0.09, 0]} c={CONC} />
      <Cyl rt={0.62} rb={0.5} h={0.9} p={[1.0, SY + 0.45, -1.2]} c="#2f7fc0" seg={20} />
      <Cyl rt={0.66} h={0.1} p={[1.0, SY + 0.95, -1.2]} c="#4a9be0" seg={20} />
      <Drips t={t} />
    </>
  );
};

/** o andar de cima que ainda não existe: azul transparente, cresce da laje para cima */
const Ghost: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.max(fade(t, T.esperando, T.pilar, 0.35), fade(t, T.subir, T.enferruja, 0.35)); if (k <= 0) return null;
  const t0 = t < T.pilar + 0.5 ? T.esperando : T.subir, g = Math.max(0.02, outBack(prog(t, t0, t0 + 0.6)));
  const wall = { opacity: q((t < T.pilar + 0.5 ? 0.2 : 0.08) * k), depthWrite: false, emissive: GHOST, ei: 0.4 }, col = { opacity: q((t < T.pilar + 0.5 ? 0.42 : 0.5) * k), depthWrite: false, emissive: GHOST, ei: 0.5 }; // na emenda, o concreto do pilar de cima é o que segura
  return (
    <G p={[0, SY, 0]} sc={[1, g, 1]}>
      <Box s={[2 * PX - PS, FH, 0.18]} p={[0, FH / 2, PZ]} c={GHOST} o={wall} cast={false} />
      <Box s={[2 * PX - PS, FH, 0.18]} p={[0, FH / 2, -PZ]} c={GHOST} o={wall} cast={false} />
      <Box s={[0.18, FH, 2 * PZ - PS]} p={[-PX, FH / 2, 0]} c={GHOST} o={wall} cast={false} />
      <Box s={[0.18, FH, 2 * PZ - PS]} p={[PX, FH / 2, 0]} c={GHOST} o={wall} cast={false} />
      {CORNERS.map((c, i) => <Box key={i} s={[PS, FH, PS]} p={[c[0], FH / 2, c[2]]} c={GHOST} o={col} cast={false} />)}
      <Box s={[2 * PX + 0.5, 0.16, 2 * PZ + 0.5]} p={[0, FH + 0.08, 0]} c={GHOST} o={col} cast={false} />
    </G>
  );
};

/** seta amarela que puxa para cima (o puxão) */
const Arrow: React.FC<{ p: V3; k: number }> = ({ p, k }) => (
  <G p={p} sc={Math.max(0.01, k)}>
    <Cyl rt={0.035} h={0.4} p={[0, 0.2, 0]} c={HI} o={{ emissive: HI, ei: 0.7 }} cast={false} />
    <Cone rad={0.1} h={0.2} seg={12} p={[0, 0.5, 0]} c={HI} o={{ emissive: HI, ei: 0.7 }} cast={false} />
  </G>
);

/** a emenda no pilar da frente: a barra de ponta escorrega; as novas deitam ao lado das esperas */
const Splice: React.FC<{ t: number }> = ({ t }) => {
  if (!inW(t, T.ponta - 0.3, T.enferruja)) return null;
  const out: React.ReactNode[] = [];
  if (t < T.deita) {
    // de ponta: encosta na espera mais perto da câmera; a seta puxa e a junta abre (não segura o puxão)
    const [dx, dz] = OFFS[2], NB = 0.7, land = ease(t, T.ponta, T.ponta + 0.45), pull = ease(t, T.naoSegura + 0.3, T.naoSegura + 0.9);
    const y0 = lerp(SY + LEN + 1.6, SY + LEN, land) + 0.55 * pull;
    out.push(<Cyl key="w" rt={BR} h={NB} seg={8} p={[FL[0] + dx, y0 + NB / 2, FL[2] + dz]} c={NEW} o={{ emissive: NEW, ei: 0.25 }} />);
    if (t > T.naoSegura) out.push(<Arrow key="a" p={[FL[0] + dx, y0 + NB + 0.05, FL[2] + dz]} k={ease(t, T.naoSegura, T.naoSegura + 0.25)} />);
  } else {
    const NB = 1.4, yb = lerp(SY + LEN + 2.4, SY + 0.08, ease(t, T.deita, T.deita + 0.9)) + 0.02 * Math.sin(Math.max(0, t - BAND - 0.3) * 30) * (t < BAND + 0.9 ? 1 : 0);
    OFFS.forEach(([dx, dz], i) => out.push(<Cyl key={i} rt={BR} h={NB} seg={8} p={[FL[0] + dx - Math.sign(dx) * 0.062, yb + NB / 2, FL[2] + dz]} c={NEW} o={{ emissive: NEW, ei: 0.3 }} />));
    const kb = fade(t, BAND, T.enferruja, 0.25);
    if (kb > 0) out.push(<Box key="b" s={[PS + 0.06, LEN - 0.08, PS + 0.06]} p={[FL[0], SY + 0.08 + (LEN - 0.08) / 2, FL[2]]} c={HI} o={{ opacity: q(0.32 * kb), depthWrite: false, emissive: HI, ei: 0.8 }} cast={false} />);
    if (t > BAND + 0.2 && t < T.aEspera) out.push(<Arrow key="a" p={[FL[0], yb + NB + 0.05, FL[2]]} k={ease(t, BAND + 0.2, BAND + 0.45)} />);
  }
  return <>{out}</>;
};

/** vizinhos: reboco colorido; alguns também com esperas (a aposta do fim) */
const NHouse: React.FC<{ p: V3; w: number; d: number; floors: number; c: string; esp?: boolean; face?: 1 | -1 }> = ({ p, w, d, floors, c, esp, face = 1 }) => {
  const h = FH * floors + (floors - 1) * 0.18, hx = w / 2 - 0.2, hz = d / 2 - 0.2;
  return (
    <G p={p} r={[0, face === 1 ? 0 : PI, 0]}>
      <Box s={[w, h, d]} p={[0, h / 2, 0]} c={c} />
      <Box s={[w + 0.4, 0.18, d + 0.4]} p={[0, h + 0.09, 0]} c={CONC} />
      {Array.from({ length: floors }, (_, f) => (
        <React.Fragment key={f}>
          <Box s={[1.1, 1.0, 0.06]} p={[-w / 4, 1.7 + f * 3.18, d / 2 + 0.03]} c="#8fb6d0" o={{ rough: 0.2 }} />
          {f === 0 ? <Box s={[0.9, 2.1, 0.06]} p={[w / 4, 1.05, d / 2 + 0.03]} c="#5a3d26" /> : <Box s={[1.1, 1.0, 0.06]} p={[w / 4, 1.7 + f * 3.18, d / 2 + 0.03]} c="#8fb6d0" o={{ rough: 0.2 }} />}
        </React.Fragment>
      ))}
      {esp ? [[-hx, hz], [hx, hz], [-hx, -hz], [hx, -hz]].map(([x, z], i) => <Esperas key={i} c={[x, 0, z]} color={RUST} y0={h + 0.18} />)
        : <Box s={[w + 0.4, 0.5, 0.12]} p={[0, h + 0.43, d / 2 + 0.14]} c={c} />}
    </G>
  );
};

const Neighbors: React.FC = () => (
  <>
    <NHouse p={[-8.2, 0, -0.2]} w={5.6} d={6.4} floors={1} c="#f2d27a" esp />
    <NHouse p={[8.0, 0, 0]} w={6} d={6.6} floors={2} c="#a8d5a2" />
    <NHouse p={[-15.4, 0, 0]} w={6} d={6.6} floors={2} c="#9cc8e8" esp />
    <NHouse p={[15.0, 0, 0]} w={5.4} d={6.2} floors={1} c="#f0a8a0" esp />
    <NHouse p={[-6.5, 0, 16.2]} w={6} d={6.4} floors={1} c="#d8c2f0" esp face={-1} />
    <NHouse p={[1.5, 0, 16.2]} w={6} d={6.4} floors={2} c="#f6e7b0" face={-1} />
    <NHouse p={[9.5, 0, 16.2]} w={6} d={6.4} floors={1} c="#bfe3d4" esp face={-1} />
  </>
);

// ---------------- bancada dos pesos ----------------
const Plate: React.FC<{ p: V3; k?: number }> = ({ p, k = 0 }) => <Box s={[0.82, 0.14, 0.82]} p={p} c={k % 2 ? "#5a6169" : IRON} o={{ metal: 0.4, rough: 0.5 }} />;
const Crack: React.FC<{ p: V3; w: number; k: number }> = ({ p, w, k }) => (k > 0 ? <Box s={[w * k, 0.05, 0.94]} p={p} c="#1c1c1c" cast={false} /> : null);

const Lab: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.peso - 0.5 || t > T.subir + 0.5) return null;
  const L: V3 = [LAB[0] - 1.45, 0, LAB[2]], R: V3 = [LAB[0] + 1.45, 0, LAB[2]], BH = 1.3, top = 4.6;
  const n = Math.min(10, Math.floor(prog(t, T.peso + 0.1, T.peso + 1.1) * 10.999)); // dez pesos caem um a um
  const plates = Array.from({ length: n }, (_, i) => {
    const t0 = T.peso + 0.1 + i * 0.1, fall = 1 - ease(t, t0, t0 + 0.1);
    return <Plate key={i} k={i} p={[L[0], 0.1 + BH + 0.075 + i * 0.155 + fall * 1.5, L[2]]} />;
  });
  // à direita: o bloco pendurado; puxado com um peso só, racha no meio e a metade de baixo cai
  const steel = t >= T.segura, hang = top - 0.35, y0 = hang - BH; // y0 = base do bloco
  const tc = steel ? T.segura + 0.9 : T.rachou + 0.35;
  const plateIn = ease(t, steel ? T.segura + 0.1 : T.puxado + 0.15, (steel ? T.segura : T.puxado) + 0.5);
  const kc = ease(t, tc, tc + 0.18), drop = steel ? 0.16 * ease(t, tc, tc + 0.3) : t > tc + 0.15 ? Math.min(y0 - 0.1 + 0.2, 4.9 * (t - tc - 0.15) ** 2) : 0;
  const bot = y0 - drop, conc = steel ? { opacity: 0.45, depthWrite: false } : undefined;
  const nPl = steel ? 1 + Math.min(3, Math.floor(prog(t, T.segura + 0.4, T.segura + 1.6) * 3.999)) : 1;
  return (
    <>
      <Box s={[8, 0.2, 4.5]} p={[LAB[0], 0.1, LAB[2]]} c="#d6d1c4" />
      <Box s={[8, 4.5, 0.2]} p={[LAB[0], 2.25, LAB[2] - 2.2]} c="#e8e1cf" />
      {/* esquerda: bloco no chão, pesos em cima */}
      <Box s={[0.9, BH, 0.9]} p={[L[0], 0.2 + BH / 2 - 0.1, L[2]]} c={CONC} />
      {plates}
      {/* direita: pórtico, corrente, bloco e o peso que puxa */}
      <Box s={[0.16, top, 0.16]} p={[R[0] - 1.0, top / 2, R[2]]} c="#d24a2a" />
      <Box s={[0.16, top, 0.16]} p={[R[0] + 1.0, top / 2, R[2]]} c="#d24a2a" />
      <Box s={[2.3, 0.2, 0.2]} p={[R[0], top, R[2]]} c="#d24a2a" />
      <Cyl rt={0.03} h={0.35} p={[R[0], top - 0.18, R[2]]} c={IRON} />
      <Box s={[0.9, BH / 2, 0.9]} p={[R[0], y0 + BH * 0.75, R[2]]} c={CONC} o={conc} cast={!steel} />
      <Box s={[0.9, BH / 2, 0.9]} p={[R[0], bot + BH * 0.25, R[2]]} c={CONC} o={conc} cast={!steel} />
      {steel ? <Cyl rt={0.06} h={BH + 0.3} p={[R[0], y0 + BH / 2, R[2]]} c={HI} o={{ emissive: HI, ei: 0.8 }} /> : null}
      <Crack p={[R[0], y0 + BH / 2, R[2]]} w={0.94} k={steel ? kc : t < tc + 0.15 ? kc : 0} />
      {plateIn > 0 ? (
        <>
          <Cyl rt={0.025} h={0.45} p={[R[0], bot - 0.22, R[2]]} c={IRON} />
          <G p={[R[0], bot, R[2]]} sc={[1, Math.max(0.01, outBack(plateIn)), 1]}>{Array.from({ length: nPl }, (_, i) => <Plate key={i} k={i} p={[0, -0.52 - i * 0.16, 0]} />)}</G>
        </>
      ) : null}
    </>
  );
};

// ---------------- corte da barra (ferrugem) e o concreto do pilar novo ----------------
const R0 = 0.45;
const Section: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.ferrugem - 0.5 || t > T.cem + 0.5) return null;
  const c = 0.3 * ease(t, T.ferrugem + 0.1, T.duas), ratio = lerp(2, 6, ease(t, T.duas + 0.1, T.duas + 1.6)) + (t > T.racha ? 1.2 * ease(t, T.racha, T.racha + 0.8) : 0);
  const rc = R0 * Math.sqrt(1 - c), ro = R0 * Math.sqrt(1 - c + ratio * c), C: V3 = [SECT[0], 0.6, SECT[2]];
  const cast = ease(t, T.dentro, T.dentro + 0.7), crack = ease(t, T.racha + 0.1, T.racha + 0.7), pop = t > T.racha + 0.75 ? t - T.racha - 0.75 : 0;
  const B = 0.9 + R0, co = { o: undefined as MatOpts | undefined }; // concreto: bloco com a barra a 0,9 das faces de +x e +z
  const W0 = 4; // lado do bloco
  const x1 = C[0] + 0.9, z1 = C[2] + 0.9, x0 = x1 - W0, z0 = z1 - W0, cy = C[1] + 0.035 - 0.25 * (1 - cast);
  return (
    <>
      <Box s={[9, 0.6, 9]} p={[C[0] - 1.2, 0.3, C[2] - 1.2]} c="#d9d4c7" />
      {/* o tamanho que a barra tinha */}
      <mesh position={[C[0], C[1] + 0.19, C[2]]} rotation={[PI / 2, 0, 0]} material={mat("#ffffff", { emissive: "#ffffff", ei: 0.6 })}><torusGeometry args={[R0, 0.014, 6, 48]} /></mesh>
      <Cyl rt={ro} h={0.3} p={[C[0], C[1], C[2]]} c={RUST_L} seg={40} o={{ rough: 1 }} />
      <Cyl rt={rc} h={0.36} p={[C[0], C[1], C[2]]} c="#aeb8c2" seg={40} o={{ metal: 0.6, rough: 0.35 }} />
      {cast > 0 ? (
        <>
          <Box s={[W0, 0.2, z1 - 0.0 - z0 - 0.9 - 0.0]} p={[(x0 + x1) / 2, cy, z0 + (W0 - 0.9) / 2]} c={CONC} o={co.o} />
          <Box s={[W0 - 0.9, 0.2, 0.9]} p={[x0 + (W0 - 0.9) / 2, cy, z1 - 0.45]} c={CONC} />
          {/* o canto que a ferrugem empurra para fora */}
          <G p={[x1 - 0.45 + pop * 1.3, cy + Math.max(-0.9, 2.2 * pop - 6 * pop * pop), z1 - 0.45 + pop * 1.3]} r={[pop * 3, 0, -pop * 2]}>
            <Box s={[0.9, 0.2, 0.9]} c="#b9bab4" />
          </G>
          {crack > 0 ? (
            <>
              <Box s={[0.06, 0.205, (z1 - C[2] - ro) * crack]} p={[C[0], cy + 0.003, C[2] + ro + (z1 - C[2] - ro) * crack / 2]} c="#1a1a1a" cast={false} />
              <Box s={[(x1 - C[0] - ro) * crack, 0.205, 0.06]} p={[C[0] + ro + (x1 - C[0] - ro) * crack / 2, cy + 0.003, C[2]]} c="#1a1a1a" cast={false} />
            </>
          ) : null}
        </>
      ) : null}
      {B > 0 ? null : null}
    </>
  );
};

// ---------------- grade de 100 casas ----------------
const Grid: React.FC<{ t: number }> = ({ t }) => {
  const N = 100, SP = 0.72;
  const { base, slab, order } = useMemo(() => {
    const b = new THREE.InstancedMesh(new THREE.BoxGeometry(0.52, 0.5, 0.52), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 }), N);
    const s = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.14, 0.04), mat(RUST), N * 4), d = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const x = GRID[0] + ((i % 10) - 4.5) * SP, z = GRID[2] + (Math.floor(i / 10) - 4.5) * SP;
      d.position.set(x, 0.25, z); d.updateMatrix(); b.setMatrixAt(i, d.matrix);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v], j) => { d.position.set(x + u * 0.21, 0.57, z + v * 0.21); d.updateMatrix(); s.setMatrixAt(i * 4 + j, d.matrix); });
    }
    b.castShadow = s.castShadow = true;
    const o = Array.from({ length: N }, (_, i) => i).sort((a, c) => rnd(a * 13 + 5) - rnd(c * 13 + 5)); // os 15 primeiros = com engenheiro
    return { base: b, slab: s, order: o };
  }, []);
  if (t < T.cem - 0.5 || t > T.entao + 0.3) return null;
  const helm = outBack(prog(t, T.cem + 0.4, T.cem + 0.8)), nRed = Math.round(85 * ease(t, T.oitenta, T.oitenta + 1.6));
  const col = new THREE.Color();
  order.forEach((i, k) => {
    const red = k >= 15 && k - 15 < nRed;
    col.set(red ? "#ff4a2a" : ["#f2d27a", "#a8d5a2", "#9cc8e8", "#f0a8a0", BRICK][i % 5]); base.setColorAt(i, col);
  });
  if (base.instanceColor) base.instanceColor.needsUpdate = true;
  return (
    <>
      <Box s={[9, 0.1, 9]} p={[GRID[0], 0.0, GRID[2]]} c="#8f9a63" cast={false} />
      <primitive object={base} />
      <primitive object={slab} />
      {helm > 0 ? order.slice(0, 15).map((i) => (
        <Sph key={i} rad={0.2} ps={0} pl={PI / 2} sc={helm} p={[GRID[0] + ((i % 10) - 4.5) * SP, 0.52, GRID[2] + (Math.floor(i / 10) - 4.5) * SP]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.25 }} />
      )) : null}
    </>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Sky top="#6d8aa6" mid="#a7bccd" low="#dde4e8" />
    <Clouds t={t} n={8} y={26} />
    <Street />
    <Rain t={t} />
    <House t={t} />
    <Ghost t={t} />
    <Splice t={t} />
    <Neighbors />
    <Lab t={t} />
    <Section t={t} />
    <Grid t={t} />
  </>
);
