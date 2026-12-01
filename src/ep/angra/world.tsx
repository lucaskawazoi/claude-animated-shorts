// Mundo do episódio «angra» (Mundo em Peças, MEP33): a água que passa pelo urânio passa de 300 °C e não ferve.
// USINA (origem), em corte, empilhada em profundidade para o quadro vertical: a CÚPULA na frente (z ≈ 0; só a metade de
// trás da parede e um vidro por cima, para ver dentro), a CASA DA TURBINA atrás (z ≈ -4,8), o MAR ao fundo (z < -8,5).
// Na cúpula: o vaso do reator com as varetas de urânio, o gerador de vapor com os tubinhos em U e a bomba.
// LUPA (x = 40): uma vareta grande na água laranja, a bolha que tenta nascer e é esmagada, e uma panela de pressão.
// Código de cor das TRÊS ÁGUAS (canos de vidro com bolinhas dentro): 1 = LARANJA (passa pelo urânio, nunca sai da
// cúpula); 2 = AZUL-CLARO, e BRANCO quando vira vapor; 3 = AZUL-MAR (o mar). Urânio = verde-limão aceso.
import React from "react";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, mat, rnd } from "../../toy/kit";
import { Ground, GroundPal, Hills, Sky, Trees } from "../../toy/scenery";
import { T } from "./cues";

const PI = Math.PI;
const ORANGE = "#ff7a1f", ORANGE_D = "#d9560f", BLUE = "#7cc8ff", STEAM = "#ffffff", SEA = "#1f63b8", SEA_L = "#2f7fd0";
const URAN = "#b8ff3a", STEEL = "#97a3b0", STEEL_D = "#6f7b88", CONC = "#d9d3c7", CONC_D = "#bdb6a9", GEN = "#7b5fb0", HI = "#ffd23f";
const GLASS = { opacity: 0.32, depthWrite: false, rough: 0.2 } as const;
const q = (x: number, n = 20) => Math.round(x * n) / n; // ponytail: opacidade em degraus para o cache de materiais não crescer
const inW = (t: number, a: number, b: number) => t >= a && t < b;
/** voltas inteiras no vídeo todo: o último quadro repete o primeiro (o Short recomeça sozinho) */
const rate = (r: number) => Math.max(1, Math.round(r * T.end)) / T.end;

// ---------- caminhos ----------
type Path = V3[];
const along = (p: Path, u: number): V3 => {
  const L = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1], b[2] - p[i][2])), tot = L.reduce((a, b) => a + b, 0);
  let d = fract(u) * tot;
  for (let i = 0; i < L.length; i++) {
    if (d <= L[i] || i === L.length - 1) { const k = clamp(d / L[i]), a = p[i], b = p[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }
    d -= L[i];
  }
  return p[0];
};
/** cano de vidro por uma lista de pontos, com cotovelos */
/** lit (0..1): o circuito inteiro acende e engrossa (em «são três águas», um por vez) */
const Tube: React.FC<{ p: Path; rad: number; c: string; op?: number; lit?: number }> = ({ p, rad, c, op = 0.32, lit = 0 }) => {
  const o = { ...GLASS, opacity: q(lerp(op, 0.8, lit)), emissive: c, ei: q(0.9 * lit) }, r = rad * (1 + 0.6 * lit);
  return (
    <>
      {p.slice(1).map((b, i) => <Pipe key={i} a={p[i]} b={b} rad={r} c={c} o={o} cast={false} />)}
      {p.slice(1, -1).map((a, i) => <Sph key={i} rad={r} p={a} c={c} o={o} cast={false} />)}
    </>
  );
};
/** bolinhas correndo num caminho fechado ou aberto; cor por posição (para a água que vira vapor) */
const Beads: React.FC<{ p: Path; n: number; r: number; t: number; speed: number; rad: number; col: (u: number) => string; k?: number; size?: (u: number) => number }> = ({ p, n, r, t, speed, rad, col, k = 1, size }) => {
  if (k <= 0) return null;
  const s = rate(speed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const u = fract(i / n + t * s + r), c = col(u), sz = (size ? size(u) : 1) * rad * k;
        return <Sph key={i} rad={sz} ws={8} hs={6} p={along(p, u)} c={c} o={{ emissive: c, ei: 0.45 }} cast={false} />;
      })}
    </>
  );
};

// ---------- a usina ----------
export const DOME: V3 = [0, 0, 0];
const R = 2.0, HW = 2.7;
export const VES: V3 = [-0.7, 0, 0.3], SG: V3 = [0.85, 0, -0.45], PUMP: V3 = [0.25, 0.42, 0.95];
export const TH: V3 = [3.4, 0, -4.9], SEAZ = -8.6;
const VY0 = 0.45, VY1 = 1.95, SGY0 = 0.5, SGY1 = 2.15, SGTOP = 2.55;
/** as varetas de urânio (grade dentro do vaso) */
const RODS: [number, number][] = [-0.24, -0.12, 0, 0.12, 0.24].flatMap((x) => [-0.16, -0.04, 0.08].map((z): [number, number] => [x, z]));

// caminho 1 (laranja): sobe pelo meio do vaso → sai em cima → desce ao pé do gerador → sobe e desce num tubo em U →
// sai pelo pé → bomba → volta ao vaso por baixo
const P1: Path = [
  [VES[0], VY0 + 0.2, VES[2]], [VES[0], VY1 - 0.35, VES[2]], [VES[0] + 0.46, VY1 - 0.35, VES[2] - 0.1],
  [SG[0] - 0.42, 0.62, SG[2] + 0.05], [SG[0] - 0.12, SGY0 + 0.05, SG[2] + 0.12], [SG[0] - 0.12, 1.65, SG[2] + 0.12],
  [SG[0], 1.77, SG[2] + 0.12], [SG[0] + 0.12, 1.65, SG[2] + 0.12], [SG[0] + 0.12, SGY0 + 0.05, SG[2] + 0.12],
  [SG[0] + 0.3, 0.42, SG[2] + 0.4], [SG[0] + 0.3, 0.42, PUMP[2]], [PUMP[0], PUMP[1], PUMP[2]],
  [VES[0] + 0.38, 0.42, PUMP[2]], [VES[0] + 0.38, 0.42, VES[2] + 0.2], [VES[0] + 0.2, VY0 + 0.05, VES[2]], [VES[0], VY0 + 0.2, VES[2]],
];
// os canos de fora do vaso e do gerador (o resto do caminho 1 corre dentro deles)
const HOT: Path = [P1[2], P1[3], [SG[0] - 0.2, SGY0 - 0.02, SG[2] + 0.05]];
const COLD: Path = [[SG[0] + 0.2, SGY0 - 0.02, SG[2] + 0.2], P1[9], P1[10], P1[11], P1[12], P1[13], [VES[0] + 0.3, VY0 + 0.05, VES[2] + 0.1]];
// caminho 2: água do condensador → entra no gerador → ferve (vira branca) → sobe → cano de vapor → turbina → condensador
const FEED: Path = [
  [TH[0] - 0.5, 0.25, TH[2] + 0.55], [TH[0] - 0.5, 0.25, -2.6], [SG[0] + 0.75, 0.25, -1.4], [SG[0] + 0.75, 1.25, SG[2]], [SG[0] + 0.36, 1.25, SG[2]],
];
const STEAMP: Path = [
  [SG[0], SGTOP, SG[2]], [SG[0], SGTOP + 0.25, SG[2]], [SG[0], SGTOP + 0.25, -2.8], [TH[0] - 1.45, SGTOP + 0.25, -2.8],
  [TH[0] - 1.45, SGTOP + 0.25, TH[2]], [TH[0] - 1.45, 1.75, TH[2]],
];
const INSG: Path = [[SG[0] + 0.3, 1.25, SG[2]], [SG[0] + 0.05, 1.0, SG[2] + 0.12], [SG[0] - 0.05, 1.9, SG[2] + 0.1], [SG[0], SGTOP - 0.05, SG[2]]];
const TURB: Path = [[TH[0] - 1.45, 1.3, TH[2]], [TH[0] + 0.35, 1.3, TH[2]], [TH[0] + 0.1, 0.72, TH[2]], [TH[0] - 0.5, 0.35, TH[2] + 0.2], [TH[0] - 0.5, 0.25, TH[2] + 0.55]];
const P2: Path = [...FEED, ...INSG.slice(1), ...STEAMP.slice(1), ...TURB];
const fracAt = (p: Path, i: number) => { const L = p.slice(1).map((b, k) => Math.hypot(b[0] - p[k][0], b[1] - p[k][1], b[2] - p[k][2])); return L.slice(0, i).reduce((a, b) => a + b, 0) / L.reduce((a, b) => a + b, 0); };
// fração do caminho 2 em que a água vira vapor (no meio do gerador) e volta a ser água (no fundo do condensador)
const P2_BOIL = fracAt(P2, FEED.length + 1), P2_COND = fracAt(P2, FEED.length + INSG.length - 1 + STEAMP.length - 1 + 3);
// caminho 3 (o mar): entra pela tomada, passa pelos tubos frios do condensador, volta ao mar mais morno
const P3: Path = [[TH[0] - 1.6, 0.1, SEAZ - 1.2], [TH[0] - 1.6, 0.25, TH[2] - 0.2], [TH[0] - 1.1, 0.45, TH[2] - 0.05], [TH[0] + 0.1, 0.45, TH[2] - 0.05], [TH[0] + 0.6, 0.25, TH[2] - 0.2], [TH[0] + 1.2, 0.25, SEAZ + 0.4], [TH[0] + 1.2, 0.1, SEAZ - 1.6]];

/** o quanto cada água aparece acesa (para «são três águas»: uma por vez) e o vapor existindo (só depois de «ferve») */
export const glow = (t: number) => ({
  w1: inW(t, T.tres, T.nunca) ? ease(t, T.tres, T.tres + 0.3) : 0,
  w2: inW(t, T.tres, T.nunca) ? ease(t, T.tres + 0.55, T.tres + 0.85) : 0,
  w3: inW(t, T.tres, T.nunca) ? ease(t, T.tres + 1.1, T.tres + 1.4) : 0,
});

const Dome: React.FC<{ t: number }> = ({ t }) => (
  <G p={DOME}>
    <Cyl rt={R} h={0.14} p={[0, 0.07, 0]} seg={40} c={CONC_D} />
    {/* parede: só a metade de trás (o corte da maquete) e um murinho na frente; vidro por cima */}
    <Cyl rt={R} h={HW} p={[0, HW / 2, 0]} seg={40} open ts={PI / 2} tl={PI} c={CONC} o={{ side: "double" }} />
    <Cyl rt={R - 0.12} h={HW} p={[0, HW / 2, 0]} seg={40} open ts={PI / 2} tl={PI} c={CONC_D} o={{ side: "double" }} />
    <Box s={[0.12, HW, 0.12]} p={[-R + 0.06, HW / 2, 0]} c={CONC_D} />
    <Box s={[0.12, HW, 0.12]} p={[R - 0.06, HW / 2, 0]} c={CONC_D} />
    <Cyl rt={R} h={0.3} p={[0, 0.15, 0]} seg={40} open ts={-PI / 2} tl={PI} c={CONC} o={{ side: "double" }} />
    <mesh position={[0, HW, 0]} material={mat("#cfe8ff", { opacity: 0.16, depthWrite: false, side: "double" })}>
      <sphereGeometry args={[R, 32, 12, 0, PI * 2, 0, PI / 2]} />
    </mesh>
    {/* o contorno da cúpula: aro em cima da parede e três arcos (para a cúpula se ler como cúpula, de longe) */}
    <mesh position={[0, HW, 0]} rotation={[PI / 2, 0, 0]} material={mat(CONC_D)}><torusGeometry args={[R, 0.05, 6, 48]} /></mesh>
    {[0, PI / 3, -PI / 3].map((a, i) => <mesh key={i} position={[0, HW, 0]} rotation={[0, a, 0]} material={mat("#a9c7e0", { opacity: 0.55, depthWrite: false })}><torusGeometry args={[R, 0.025, 6, 32, PI]} /></mesh>)}
    <Vessel t={t} />
    <SteamGen t={t} />
    {/* a bomba do caminho 1 */}
    <Box s={[0.26, 0.2, 0.26]} p={PUMP} c={STEEL_D} />
    <Cyl rt={0.09} h={0.22} p={[PUMP[0], PUMP[1] + 0.2, PUMP[2]]} c="#3b6fb8" />
    <Tube p={HOT} rad={0.075} c={ORANGE} lit={glow(t).w1} />
    <Tube p={COLD} rad={0.065} c={ORANGE} lit={glow(t).w1} />
    <Beads p={P1} n={44} r={0} t={t} speed={0.24} rad={0.038} col={() => ORANGE} k={1 + 0.7 * glow(t).w1} />
  </G>
);

const Vessel: React.FC<{ t: number }> = ({ t }) => {
  const h = VY1 - VY0, cy = (VY0 + VY1) / 2;
  return (
    <G p={[VES[0], 0, VES[2]]}>
      <Cyl rt={0.3} rb={0.36} h={VY0} p={[0, VY0 / 2, 0]} c={CONC_D} />
      <Cyl rt={0.46} h={h} p={[0, cy, 0]} open ts={PI / 2} tl={PI} c={STEEL} o={{ side: "double", metal: 0.3, rough: 0.45 }} />
      <Sph rad={0.46} ps={PI / 2} pl={PI / 2} p={[0, VY0, 0]} c={STEEL} o={{ side: "double", metal: 0.3, rough: 0.45 }} />
      <Sph rad={0.46} pl={PI / 2} p={[0, VY1, 0]} sc={[1, 0.55, 1]} c={STEEL_D} o={{ metal: 0.3, rough: 0.45 }} />
      {/* a água 1 dentro do vaso e as varetas de urânio acesas */}
      <Cyl rt={0.43} h={h - 0.04} p={[0, cy, 0]} c={ORANGE} o={{ opacity: 0.3, depthWrite: false }} cast={false} />
      {RODS.map(([x, z], i) => (
        <Cyl key={i} rt={0.026} h={0.92} p={[x, VY0 + 0.6, z]} seg={8} c="#5d6b3a" o={{ emissive: URAN, ei: 0.55 + 0.12 * Math.sin(t * 3 + i) }} />
      ))}
      <Box s={[0.6, 0.03, 0.42]} p={[0, VY0 + 0.13, -0.04]} c={STEEL_D} />
      <Box s={[0.6, 0.03, 0.42]} p={[0, VY0 + 1.07, -0.04]} c={STEEL_D} />
    </G>
  );
};

/** o gerador de vapor: casco cortado na frente, 4 tubos em U laranja, água 2 em volta; ferve depois de «ferve» */
const SteamGen: React.FC<{ t: number }> = ({ t }) => {
  const h = SGY1 - SGY0, cy = (SGY0 + SGY1) / 2;
  return (
    <G p={[SG[0], 0, SG[2]]}>
      <Cyl rt={0.36} h={h} p={[0, cy, 0]} open ts={PI / 2} tl={PI} c={STEEL} o={{ side: "double", metal: 0.3, rough: 0.45 }} />
      <Cyl rt={0.48} rb={0.36} h={0.2} p={[0, SGY1 + 0.1, 0]} open ts={PI / 2} tl={PI} c={STEEL} o={{ side: "double", metal: 0.3, rough: 0.45 }} />
      <Cyl rt={0.48} h={SGTOP - SGY1 - 0.2} p={[0, (SGY1 + 0.2 + SGTOP) / 2, 0]} open ts={PI / 2} tl={PI} c={STEEL} o={{ side: "double", metal: 0.3, rough: 0.45 }} />
      <Sph rad={0.36} ps={PI / 2} pl={PI / 2} p={[0, SGY0, 0]} c={ORANGE_D} o={{ side: "double" }} />
      <Sph rad={0.48} pl={PI / 2} p={[0, SGTOP, 0]} sc={[1, 0.4, 1]} c={STEEL_D} />
      <Cyl rt={0.36} h={0.04} p={[0, SGY0 + 0.02, 0]} c={STEEL_D} />
      {/* tubos em U */}
      {[0.06, 0.12, 0.18, 0.24].map((d, i) => {
        const top = 1.35 + i * 0.12;
        return (
          <G key={i} p={[0, 0, 0.12 - i * 0.05]}>
            {[-d, d].map((x) => <Cyl key={x} rt={0.018} h={top - SGY0} p={[x, (SGY0 + top) / 2, 0]} seg={8} c={ORANGE} o={{ emissive: ORANGE, ei: 0.35 }} cast={false} />)}
            <mesh position={[0, top, 0]} material={mat(ORANGE, { emissive: ORANGE, ei: 0.35 })}><torusGeometry args={[d, 0.018, 6, 14, PI]} /></mesh>
          </G>
        );
      })}
      {/* a água 2 em volta dos tubos: no close dos tubinhos ainda não está lá; enche em «do lado de fora»; ferve em «essa ferve» */}
      {(() => { const f = water2(t); return f > 0.01 ? <Cyl rt={0.34} h={1.55 * f} p={[0, SGY0 + 0.05 + 0.775 * f, 0]} c={BLUE} o={{ opacity: 0.3, depthWrite: false }} cast={false} /> : null; })()}
      {inW(t, T.ferve - 0.1, T.vapor) ? Array.from({ length: 16 }, (_, i) => {
        const u = fract(t * 0.9 + rnd(i)), x = (rnd(i + 3) - 0.5) * 0.5, z = 0.12 - rnd(i + 7) * 0.2, k = ease(t, T.ferve - 0.1, T.ferve + 0.3);
        return <Sph key={i} rad={(0.02 + 0.03 * u) * k} p={[x, lerp(SGY0 + 0.2, 2.05, u), z]} c="#ffffff" o={{ opacity: q(0.9 - 0.4 * u) }} cast={false} />;
      }) : null}
    </G>
  );
};

const TurbineHall: React.FC<{ t: number }> = ({ t }) => {
  const ang = 2 * PI * rate(0.35) * t; // ponytail: devagar (a 1,1 volta/s as pás mudavam 13° por quadro e a régua de movimento estourava)
  return (
    <G p={TH}>
      <Box s={[4.4, 0.14, 2.8]} p={[0, 0.07, 0]} c={CONC_D} />
      {/* em «são três águas» (entre dois cortes) a parede de trás baixa: o circuito do mar, atrás dela, aparece inteiro */}
      {(() => { const h = inW(t, T.tres, T.nunca) ? 0.3 : 2.2; return <Box s={[4.4, h, 0.12]} p={[0, h / 2, -1.4]} c={CONC} />; })()}
      <Box s={[0.12, 2.2, 2.8]} p={[-2.2, 1.1, 0]} c={CONC} />
      <Box s={[0.12, 2.2, 2.8]} p={[2.2, 1.1, 0]} c={CONC} />
      {/* a turbina: casco de vidro, eixo e discos de pás girando */}
      {/* no plano do condensador o casco fica fosco: o olho vai ao vapor caindo nos tubos do mar, não às pás */}
      <Cyl rt={0.5} rb={0.5} h={1.9} p={[-0.55, 1.3, 0]} r={[0, 0, PI / 2]} c="#dfe7ee" o={{ opacity: inW(t, T.depois, T.leva) ? 0.85 : 0.22, depthWrite: !inW(t, T.depois, T.leva) ? false : true }} cast={false} />
      <G p={[-0.55, 1.3, 0]} r={[ang, 0, 0]}>
        <Cyl rt={0.06} h={2.6} r={[0, 0, PI / 2]} c={STEEL_D} o={{ metal: 0.4 }} />
        {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((x, j) => (
          <G key={j} p={[x, 0, 0]}>
            {Array.from({ length: 8 }, (_, k) => (
              <Box key={k} s={[0.05, 0.36 + j * 0.02, 0.09]} p={[0, Math.cos((k * PI) / 4) * 0.22, Math.sin((k * PI) / 4) * 0.22]} r={[(k * PI) / 4, 0.4, 0]} c="#e8edf2" o={{ metal: 0.3, rough: 0.35 }} />
            ))}
          </G>
        ))}
      </G>
      {/* o gerador */}
      <Cyl rt={0.48} h={1.0} p={[1.2, 1.3, 0]} r={[0, 0, PI / 2]} c={GEN} />
      <Cyl rt={0.5} h={0.08} p={[0.72, 1.3, 0]} r={[0, 0, PI / 2]} c={STEEL_D} />
      <Cyl rt={0.5} h={0.08} p={[1.68, 1.3, 0]} r={[0, 0, PI / 2]} c={STEEL_D} />
      <Box s={[1.0, 0.5, 0.9]} p={[1.2, 0.4, 0]} c={STEEL_D} />
      {/* o condensador embaixo da turbina: caixa de vidro com os tubos do mar */}
      <Box s={[2.0, 0.05, 1.1]} p={[-0.5, 0.16, 0]} c={STEEL_D} />
      <Box s={[2.0, 0.62, 0.05]} p={[-0.5, 0.45, -0.55]} c={STEEL_D} />
      <Box s={[2.0, 0.62, 1.1]} p={[-0.5, 0.45, 0]} c="#dfe7ee" o={{ opacity: 0.16, depthWrite: false }} cast={false} />
      {[-0.3, -0.15, 0, 0.15, 0.3].map((z) => <Cyl key={z} rt={0.045} h={1.9} p={[-0.5, 0.5, z]} r={[0, 0, PI / 2]} c={SEA_L} o={{ emissive: SEA_L, ei: 0.35 }} cast={false} />)}
      {[-0.3, -0.15, 0, 0.15, 0.3].flatMap((z, j) => [0, 1, 2].map((i) => <Sph key={`${j}${i}`} rad={0.05} p={[-1.45 + 1.9 * fract(t * rate(0.45) + i / 3 + j * 0.13), 0.5, z]} c={SEA} o={{ emissive: SEA, ei: 0.5 }} cast={false} />))}
      {/* a água que voltou a ser água junta no fundo */}
      <Box s={[1.9, 0.08, 1.0]} p={[-0.5, 0.22, 0]} c={BLUE} o={{ opacity: 0.55, emissive: BLUE, ei: 0.2 }} cast={false} />
      {/* a linha de transmissão saindo do gerador */}
      <Cyl rt={0.04} h={2.4} p={[2.6, 1.2, 0.4]} c={STEEL_D} />
      <Box s={[0.6, 0.05, 0.05]} p={[2.6, 2.35, 0.4]} c={STEEL_D} />
    </G>
  );
};

const Sea: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Box s={[80, 0.1, 50]} p={[0, 0.0, SEAZ - 25]} c={SEA} o={{ rough: 0.35 }} />
    {/* a saída: a água 3 volta mais morna e espalha no mar (anéis claros), soltando o calor (tremido transparente que sobe e some; sem cor de nenhuma das três águas, conferente 01/12) */}
    {[0, 1, 2, 3].map((i) => { const u = fract(t * rate(0.35) + i / 4); return <Cyl key={i} rt={0.2 + 1.3 * u} h={0.01} seg={28} p={[TH[0] + 1.2, 0.06 + i * 0.002, SEAZ - 1.7]} c={SEA_L} o={{ opacity: q(0.75 * (1 - u)), depthWrite: false, emissive: SEA_L, ei: 0.3 }} cast={false} />; })}
    {[0, 1, 2, 3, 4].map((i) => { const u = fract(t * rate(0.5) + i / 5); return <Box key={i} s={[0.025, 0.4, 0.01]} r={[0, 0, 0.25 * Math.sin(t * 6 + i * 2)]} p={[TH[0] + 1.2 + (rnd(i) - 0.5) * 0.9, 0.25 + u * 0.8, SEAZ - 1.7 + (rnd(i + 4) - 0.5) * 0.6]} c="#ffffff" o={{ opacity: q(0.55 * Math.sin(u * PI)), depthWrite: false }} cast={false} />; })}
    {Array.from({ length: 26 }, (_, i) => {
      const x = lerp(-14, 18, rnd(i * 3 + 1)), z = lerp(SEAZ - 1, SEAZ - 22, rnd(i * 3 + 2)), u = fract(t * rate(0.25) + rnd(i));
      return <Box key={i} s={[0.7 + rnd(i) * 0.6, 0.02, 0.08]} p={[x + u * 0.6, 0.02, z]} c="#cfe8ff" o={{ opacity: q(0.5 * Math.sin(u * PI)), depthWrite: false }} cast={false} />;
    })}
    {/* a tomada e a saída de água no cais */}
    <Box s={[6.5, 0.3, 0.6]} p={[TH[0], 0.12, SEAZ + 0.2]} c={CONC_D} />
  </>
);

const GROUND: GroundPal = { base: "#7cc94a", patch: ["#7cc94a"], blade: "#4fa82e", flowers: [], x: [-30, 30], z: [SEAZ + 0.3, 25], nBlades: 0 }; // sem capim (atravessava o piso do reator); manchas da cor da base: as de cor diferente, sobrepostas na mesma altura, piscavam vistas de longe (crítico 2)

/** água 2 no gerador (0..1) e as bolinhas dela: some no close dos tubinhos (antes de «do lado de fora») e volta fervendo */
const water2 = (t: number) => (inW(t, T.tubinhos, T.fora + 0.7) ? ease(t, T.fora, T.fora + 0.7) : 1);
// as bolinhas da 2ª água só correm de «ferve» até «a primeira água»: no gancho (e no fim, que emenda nele) bolha branca
//   debaixo de «E NÃO FERVE» desmentia a frase (crítico 2)
const beads2 = (t: number) => (t >= T.primeira ? 1 - ease(t, T.primeira, T.primeira + 0.4) : ease(t, T.ferve, T.ferve + 0.4));

const Plant: React.FC<{ t: number }> = ({ t }) => {
  const g = glow(t), boil = beads2(t);
  // cor da água 2 pelo caminho: azul até ferver, branca (vapor) até o condensador, azul de novo
  const col2 = (u: number) => (u > P2_BOIL && u < P2_COND ? STEAM : BLUE);
  const size2 = (u: number) => (u > P2_BOIL && u < P2_COND ? 1.6 : 1);
  return (
    <>
      <Dome t={t} />
      <TurbineHall t={t} />
      <Sea t={t} />
      <Tube p={FEED} rad={0.06} c={BLUE} lit={g.w2} />
      <Tube p={STEAMP} rad={0.09} c="#e9f3ff" op={0.38} lit={g.w2} />
      <Tube p={P3} rad={0.08} c={SEA_L} op={0.4} lit={g.w3} />
      <Beads p={P2} n={70} r={0.31} t={t} speed={0.13} rad={0.036} col={col2} size={size2} k={boil * (1 + 0.7 * g.w2)} />
      <Beads p={P3} n={30} r={0.7} t={t} speed={0.3} rad={0.04} col={(u) => (u > 0.6 ? SEA_L : SEA)} k={1 + 0.7 * g.w3} />
      {/* as bocas do circuito do mar: tomada e saída, acima da água */}
      {[P3[0], P3[P3.length - 1]].map((a, i) => <Box key={i} s={[0.34, 0.2, 0.34]} p={[a[0], 0.1, a[2]]} c="#2a3a4a" />)}
    </>
  );
};

// ---------- a lupa: a vareta, a bolha esmagada e a panela de pressão ----------
export const MAG: V3 = [40, 0, 0];
const Mag: React.FC<{ t: number }> = ({ t }) => {
  const on = inW(t, T.apertada - 0.5, T.tubinhos);
  if (!on) return null;
  const sq = ease(t, T.apertada, T.apertada + 0.4); // as setas apertam
  // em fase com a fala: a bolha nasce logo depois de «nasce» e é esmagada em «some»
  const ph = fract((t - T.some) / 1.1 + 0.55), grow = clamp(ph / 0.55), crush = clamp((ph - 0.55) / 0.2);
  const br = 0.3 * grow * (1 - crush), bsc: V3 = [1 + 0.6 * crush, 1 - 0.8 * crush, 1 + 0.6 * crush];
  return (
    <G p={MAG}>
      <Box s={[12, 10, 0.2]} p={[0, 2.5, -1.6]} c="#22324a" />
      <Box s={[12, 0.2, 6]} p={[0, 0.02, 1]} c="#2d4160" />{/* acima do gramado (y = 0): no mesmo plano, os dois piscavam */}
      <Box s={[3.0, 3.6, 0.5]} p={[0, 1.9, -0.32]} c="#ff9a4a" o={{ opacity: 0.58, depthWrite: false, emissive: "#ff9a4a", ei: 0.3 }} cast={false} />
      {Array.from({ length: 14 }, (_, i) => { const u = fract(t * rate(0.35) + i / 14), a = rnd(i) * PI * 2, rr = 0.5 + rnd(i + 5) * 0.7; return <Sph key={i} rad={0.05} p={[Math.cos(a) * rr, 0.2 + u * 3.4, 0.35 + Math.abs(Math.sin(a)) * 0.2]} c={ORANGE} o={{ emissive: ORANGE, ei: 0.5 }} cast={false} />; })}
      {/* a água fica atrás da vareta: na frente, ela tingia o verde-limão de mostarda (crítico 2) */}
      <Cyl rt={0.34} h={3.8} p={[0, 1.9, 0]} seg={24} c={URAN} o={{ emissive: URAN, ei: 0.35 }} />
      {[0.6, 1.2, 1.8, 2.4, 3.0].map((y) => <Cyl key={y} rt={0.36} h={0.05} p={[0, y, 0]} seg={24} c="#4a5530" cast={false} />)}
      {br > 0.004 ? <Sph rad={br} p={[0.2, 1.9, 0.34 + br * 0.7]} sc={bsc} c="#ffffff" o={{ opacity: 0.85 }} cast={false} /> : null}
      {/* setas amarelas apertando de todos os lados */}
      {[-1, 1].flatMap((sd) => [1.1, 1.6, 2.1].map((y, i) => (
        <G key={`${sd}${i}`} p={[sd * lerp(1.3, 0.78, sq), y, 0.5]} r={[0, 0, sd > 0 ? PI / 2 : -PI / 2]} sc={0.9}>
          <Box s={[0.1, 0.34, 0.05]} p={[0, 0.17, 0]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
          <Cone rad={0.15} h={0.2} p={[0, 0.42, 0]} seg={3} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
        </G>
      )))}
      {/* a panela de pressão de cozinha, no canto, chiando */}
      <G p={[0.5, 2.35, 2.2]} sc={0.34}>{/* no alto à direita: fora da faixa de baixo e dos botões do aplicativo */}
        <Box s={[1.8, 0.1, 1.4]} p={[0, -0.05, 0]} c="#8a6a44" />
        <Cyl rt={0.62} rb={0.58} h={0.75} p={[0, 0.375, 0]} c="#d7dde3" o={{ metal: 0.5, rough: 0.3 }} />
        <Cyl rt={0.5} rb={0.64} h={0.16} p={[0, 0.83, 0]} c="#c3cad1" o={{ metal: 0.5, rough: 0.3 }} />
        <Box s={[1.0, 0.07, 0.12]} p={[0.7, 0.85, 0]} c="#1c1c1c" />
        <Cyl rt={0.05} h={0.14} p={[0, 0.98, 0]} c="#1c1c1c" />
        {[0, 1, 2].map((i) => { const u = fract(t * 1.6 + i / 3); return <Sph key={i} rad={0.07 + 0.12 * u} p={[0.05 * i, 1.08 + u * 0.7, 0]} c="#ffffff" o={{ opacity: q(0.7 * (1 - u)), depthWrite: false }} cast={false} />; })}
      </G>
    </G>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Sky top="#4a9be8" mid="#9fd0ff" low="#eaf6ff" />
    <Ground g={GROUND} />
    <Hills c={["#4f9a3a", "#5fae45"]} z={-40} n={12} x0={-60} />
    <Trees spots={[[-4, 0, -3], [-5, 0, 1.5], [-3.6, 0, 4], [6.5, 0, -2.5], [7, 0, 1], [-4.5, 0, -6.5]]} />
    <Plant t={t} />
    <Mag t={t} />
  </>
);
