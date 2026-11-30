// Mundo do episódio «colhedora» (Mundo em Peças, MEP28): a colhedora de cana, aberta do lado da câmera, colhendo uma linha.
// A máquina anda devagar para +x (MX); dentro dela, em coordenadas locais (frente = +x): discos de corte de base, rolos que
// puxam o talo, picador (dois tambores), câmara de limpeza, extrator primário (ventilador no alto) e elevador para a carreta.
// O pé de cana destacado (HS) é o que a fala manda seguir: cortado, puxado, picado em toletes; as folhas dele sobem pelo
// extrator. Com o ventilador forte, lascas sobem junto com a palha e caem no chão, do lado oposto ao da carreta.
// Cores (crítico, 1ª leitura): folha = fita verde; cana = cilindro amarelo-esverdeado com nó; lasca = fiapo creme com casca;
// peças da máquina = aço (destaque ciano); o que a fala manda seguir = amarelo aceso.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, Pipe, Sph, V3, clamp, ease, lerp, outBack, prog, rnd } from "../../toy/kit";
import { Clouds, Hills, Sky } from "../../toy/scenery";
import { T } from "./cues";

const PI = Math.PI;
export const V = 0.3; // velocidade da máquina (unidades/s); 0,55 dava movimento 2,97 (teto 2,7)
export const MX = (t: number) => V * t;
const CUT_X = 4.4; // discos de corte (local)
const FEED0: V3 = [4.5, 0.35, 0], CHOP: V3 = [0.45, 2.05, 0];
const LF = Math.hypot(CHOP[0] - FEED0[0], CHOP[1] - FEED0[1]); // comprimento do trem de rolos
const DIR: V3 = [(CHOP[0] - FEED0[0]) / LF, (CHOP[1] - FEED0[1]) / LF, 0];
const STALK = 3.9; // «uns três metros» ao lado do operário de 2,25
export const CUT_T = T.rente + 0.1; // o pé destacado é cortado em «rente ao chão» e tomba devagar (crítico 5)
export const S0 = CUT_X + MX(CUT_T); // onde está o pé destacado (mundo)
const ELB: V3 = [-4.3, 1.45, 0], ELT: V3 = [-7.4, 6.3, -3.4], BIN: V3 = [-7.6, 0, -5.8]; // elevador (base, topo) e carreta (local)
const FANY = 4.45, EXIT: V3 = [-1.55, 5.75, 1.45]; // ventilador e boca do extrator (local): a palha sai do lado oposto ao da carreta
export const DUART: V3 = [MX(28), 0, 30]; // o ensaio de Duartina (mundo), longe da linha
export const hookOn = (t: number) => t < T.segue;
const between = (t: number, a: number, b: number) => t > a && t < b;
/** ventilador forte: no gancho (é o que o gancho mostra) e depois do «quanto mais forte» */
export const fastFan = (t: number) => hookOn(t) || t > T.forte + 0.4;
export const rpmAt = (t: number) => (hookOn(t) ? 1100 : lerp(800, 1100, ease(t, T.forte + 0.2, T.forte + 1.3)));
const pk = (t: number, t0: number, d = 0.4) => (t < t0 ? 0 : outBack(prog(t, t0, t0 + d)));
const glowAt = (t: number, a: number, b: number) => (t > a && t < b ? 0.6 + 0.4 * Math.sin((t - a) * 6) : 0);

const STRAW = "#c9a24a", STRAW2 = "#a8874a", LEAF = "#5fae3a", LEAF2 = "#7cc24a", CANE = "#c9b85a", NODE = "#7f6a2a", CANE_IN = "#f4ecc8";
const SOIL = "#7a4529", HI = "#ffd23f", CY = "#4ad8ff", HI_LEAF = "#6dff3a";
const BODY = "#ff8a1f", DARK = "#363c44", STEEL = "#c7ced6";

/** caminho em polilinha: ponto a uma fração u (0–1) do comprimento */
const along = (pts: V3[], u: number): V3 => {
  const segs = pts.slice(1).map((b, i) => ({ a: pts[i], b, L: Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1], b[2] - pts[i][2]) }));
  let d = clamp(u) * segs.reduce((s, x) => s + x.L, 0);
  for (const s of segs) { if (d <= s.L) { const k = d / Math.max(1e-6, s.L); return [lerp(s.a[0], s.b[0], k), lerp(s.a[1], s.b[1], k), lerp(s.a[2], s.b[2], k)]; } d -= s.L; }
  return pts[pts.length - 1];
};
const BILLET_PATH: V3[] = [[0.15, 2.0, 0], [-0.8, 1.95, 0.1], [-1.5, 1.4, 0.15], [-3.2, 1.45, 0], ELB, ELT, [BIN[0], 2.6, BIN[2]]];
// a folha sobe pela lateral da carcaça (não passa pelo cubo do ventilador) e sai pela boca
const LEAF_IN: V3[] = [[0.15, 2.1, 0], [-0.9, 2.3, 0.4], [-0.93, 3.3, 0.57], [-0.93, FANY + 0.4, 0.57], [-1.55, 5.6, 0.9], EXIT];
// a lasca do nosso pé: sai do último tolete (que fica na câmara) e sobe pelo mesmo caminho da folha
const REST6: V3 = [-2.28, 1.47, -0.52];
const CHIP_UP: V3[] = [REST6, [-1.6, 2.4, 0.2], ...LEAF_IN.slice(2)];
export const CHIP_OUT = T.pedacinhos + 1.3; // a lasca sai pela boca do extrator

/** voo ao sair do extrator (mundo): parte da boca no instante te, com a máquina já andada */
const fly = (te: number, age: number, vx: number, vy: number, vz: number, g: number): V3 =>
  [MX(te) + EXIT[0] + (vx + V) * age, EXIT[1] + vy * age - 0.5 * g * age * age, EXIT[2] + vz * age];
const LV = { vx: -0.4, vy: 1.6, vz: 2.0, g: 2.2 }, CV = { vx: -0.3, vy: 1.0, vz: 1.8, g: 4.0 }; // folha, lasca
const landAge = (vy: number, g: number) => (vy + Math.sqrt(vy * vy + 2 * g * EXIT[1])) / g;
/** a lasca do gancho sai voando em «ela joga cana fora» e cai em «olha ali» */
export const HOOK_TE = T.olha - 0.1 - landAge(CV.vy, CV.g);
/** onde a lasca do gancho cai (mundo) */
export const LAND: V3 = (() => { const a = landAge(CV.vy, CV.g), p = fly(HOOK_TE, a, CV.vx, CV.vy, CV.vz, CV.g); return [p[0], 0, p[2]]; })();

// ---------------------------------------------------------------- peças pequenas
const Billet: React.FC<{ p: V3; r?: V3; hi?: number; s?: number }> = ({ p, r, hi = 0, s = 1 }) => (
  <G p={p} r={r} sc={s}>
    <Cyl rt={0.11} h={0.5} r={[0, 0, PI / 2]} c={CANE} seg={8} o={{ emissive: HI, ei: hi }} />
    <Cyl rt={0.125} h={0.05} r={[0, 0, PI / 2]} c={NODE} seg={8} cast={false} />
    {[-0.25, 0.25].map((x) => <Cyl key={x} rt={0.1} h={0.02} p={[x, 0, 0]} r={[0, 0, PI / 2]} c={CANE_IN} seg={8} cast={false} />)}
  </G>
);
/** folha: fita verde comprida */
const Leaf: React.FC<{ p: V3; t: number; k: number; hi?: number }> = ({ p, t, k, hi = 0 }) => (
  <Box s={[0.85, 0.02, 0.13]} p={p} r={[Math.sin(t * 4 + k) * 0.8, k * 1.3 + t * 1.6, Math.cos(t * 3 + k) * 0.6]} c={k % 2 ? LEAF : LEAF2} o={{ emissive: HI_LEAF, ei: hi * 0.6 }} cast={false} />
);
/** mão aberta em pé, dedos em leque (do polegar ao mindinho ≈ o comprimento de um tolete) */
const SKIN = "#e8b48a";
const FINGERS: [number, number, number][] = [[-0.07, -0.28, 0.2], [-0.025, -0.08, 0.24], [0.025, 0.12, 0.23], [0.07, 0.6, 0.18]]; // x, ângulo, comprimento
const Palmo: React.FC<{ p: V3; s: number }> = ({ p, s }) => (
  <G p={p} sc={s * 1.1} r={[-PI / 2, 0, 0]}>
    <Box s={[0.2, 0.19, 0.05]} c={SKIN} o={{ emissive: "#ffffff", ei: 0.15 }} />
    {FINGERS.map(([x, a, L]) => <G key={x} p={[x, 0.09, 0]} r={[0, 0, -a]}><Box s={[0.045, L, 0.045]} p={[0, L / 2, 0]} c={SKIN} o={{ emissive: "#ffffff", ei: 0.15 }} /></G>)}
    <G p={[-0.1, -0.02, 0]} r={[0, 0, 1.2]}><Box s={[0.05, 0.17, 0.05]} p={[0, 0.085, 0]} c={SKIN} o={{ emissive: "#ffffff", ei: 0.15 }} /></G>
  </G>
);
/** lasca: pedacinho de cana (mesma cor e mesmo nó do tolete, menor e mais fino) */
const Chip: React.FC<{ p: V3; t: number; k: number; hi?: number; s?: number; still?: boolean }> = ({ p, t, k, hi = 0, s = 1, still }) => (
  <G p={p} r={still ? [0, k * 1.1, PI / 2] : [t * 2.6 + k, k, t * 1.8]} sc={s}>
    <Cyl rt={0.07} h={0.18} c={CANE} seg={7} o={{ emissive: HI, ei: hi * 0.7 }} />
    <Cyl rt={0.08} h={0.03} p={[0, -0.03, 0]} c={NODE} seg={7} cast={false} />
    <Cyl rt={0.062} h={0.01} p={[0, -0.092, 0]} c={CANE_IN} seg={7} cast={false} />
    <Box s={[0.1, 0.12, 0.05]} p={[0.025, 0.12, 0]} r={[0, 0, 0.35]} c={CANE_IN} o={{ emissive: HI, ei: hi * 0.5 }} cast={false} />
  </G>
);
const Stalk: React.FC<{ p: V3; h?: number; r?: V3; hi?: number; ph?: number; rad?: number }> = ({ p, h = STALK, r, hi = 0, ph = 0, rad = 0.075 }) => (
  <G p={p} r={r}>
    <Cyl rt={rad} h={h} p={[0, h / 2, 0]} c={CANE} seg={7} o={{ emissive: HI, ei: hi }} />
    {[0.2, 0.38, 0.56].map((k, i) => <Cyl key={i} rt={rad * 1.15} h={0.05} p={[0, h * k, 0]} c={NODE} seg={7} cast={false} />)}
    {[0, 1, 2, 3].map((k) => (
      <G key={k} p={[0, h * (0.72 + 0.07 * k), 0]} r={[0, ph + k * 1.7, 0.75 + 0.15 * k]}>
        <Box s={[0.05, 1.5, 0.16]} p={[0, 0.75, 0]} c={k % 2 ? LEAF : LEAF2} o={{ emissive: HI_LEAF, ei: hi * 0.3 }} cast={false} />
      </G>
    ))}
  </G>
);

// ---------------------------------------------------------------- chão e canavial
const ROW = Array.from({ length: 130 }, (_, i) => ({ x: 2 + i * 0.36 + rnd(i) * 0.12, z: [-0.42, 0, 0.42][i % 3] + (rnd(i + 2) - 0.5) * 0.15, ph: rnd(i + 4) * 6, h: STALK * (0.92 + rnd(i + 6) * 0.16) }));
const Ground: React.FC<{ t: number }> = ({ t }) => {
  const m = MX(t), front = m + CUT_X;
  // palhada no chão colhido: pedaços pré-sorteados; na linha da máquina, só atrás dela
  const bits = useMemo(() => Array.from({ length: 700 }, (_, i) => ({ x: -40 + rnd(i) * 110, z: -9 + rnd(i + 9) * 30, r: rnd(i + 3) * PI, c: [STRAW, STRAW2, LEAF, STRAW][i % 4], s: 0.5 + rnd(i + 5) * 0.6 })), []);
  return (
    <>
      <Box s={[400, 0.2, 400]} p={[0, -0.1, 0]} c="#c2a160" cast={false} />
      {/* faixa de terra da linha ainda em pé, à frente da máquina */}
      <Box s={[200, 0.02, 3.2]} p={[front + 100.4, 0.02, 0]} c={SOIL} cast={false} />
      {bits.map((b, i) => (Math.abs(b.z) < 1.8 && b.x > m - 4.2) ? null : (
        <Box key={i} s={[0.9 * b.s, 0.03, 0.12]} p={[b.x, 0.04, b.z]} r={[0, b.r, 0]} c={b.c} cast={false} />
      ))}
      {/* tocos da linha já colhida */}
      {ROW.map((s, i) => (s.x < front - 0.1 && s.x > m - 12 ? <Cyl key={`t${i}`} rt={0.08} h={0.14} p={[s.x, 0.07, s.z]} c={CANE} seg={6} cast={false} /> : null))}
    </>
  );
};
/** a linha de cana em pé à frente da máquina (some quando os discos passam) e o canavial do fundo */
const Field: React.FC<{ t: number; showHS: boolean }> = ({ t, showHS }) => {
  const m = MX(t), front = m + CUT_X;
  return (
    <>
      {ROW.map((s, i) => (s.x < front + 0.15 || s.x > front + 30 || (showHS && Math.abs(s.x - S0) < 0.25)) ? null : <Stalk key={i} p={[s.x, 0, s.z]} h={s.h} ph={s.ph} />)}
      {/* o canavial do fundo, atrás da carreta: parede verde com talos à frente */}
      <Box s={[400, STALK * 0.9, 30]} p={[m, STALK * 0.45, -26]} c="#5c8f2e" cast={false} />
      {Array.from({ length: 110 }, (_, i) => {
        const x = Math.floor(m / 0.55) * 0.55 - 30 + i * 0.55;
        return (
          <G key={i} p={[x, 0, -10.9 - (i % 2) * 0.3]}>
            <Cyl rt={0.07} h={STALK * 0.8} p={[0, STALK * 0.4, 0]} c={CANE} seg={5} cast={false} />
            <Box s={[0.05, 1.4, 0.16]} p={[0.35, STALK * 0.85, 0]} r={[0, 0, 0.8]} c={i % 2 ? LEAF : LEAF2} cast={false} />
            <Box s={[0.05, 1.4, 0.16]} p={[-0.35, STALK * 0.88, 0]} r={[0, 0, -0.8]} c={i % 2 ? LEAF2 : LEAF} cast={false} />
          </G>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- a colhedora (local), aberta do lado +z
const Tracks: React.FC<{ t: number }> = ({ t }) => (
  <>
    {[-1.55, 1.55].map((z) => (
      <G key={z} p={[-0.8, 0, z]} sc={[1, z > 0 ? 0.72 : 1, 1]}>
        <Box s={[7.4, 1.1, 0.75]} p={[0, 0.55, 0]} c="#22262b" />
        {[-3, -1.5, 0, 1.5, 3].map((x) => <Cyl key={x} rt={0.42} h={0.8} p={[x, 0.55, 0]} r={[PI / 2, 0, 0]} c="#555d66" seg={10} />)}
        {Array.from({ length: 14 }, (_, k) => <Box key={k} s={[0.12, 0.08, 0.78]} p={[((k * 0.55 - MX(t) % 0.55) % 7.4) - 3.7 + 0.1, 1.12, 0]} c="#14171a" cast={false} />)}
      </G>
    ))}
  </>
);
/** discos de corte de base: dois, separados, girando rente ao chão */
const BaseCutter: React.FC<{ t: number; hi: number }> = ({ t, hi }) => (
  <>
    {[-0.78, 0.78].map((z, j) => (
      <G key={z} p={[CUT_X, 0.16, z]} r={[0, (j ? -1 : 1) * t * 4.5, 0]}>
        <Cyl rt={0.55} h={0.08} c={STEEL} seg={18} o={{ metal: 0.4, emissive: CY, ei: 0.6 * hi }} />
        <Cyl rt={0.12} h={0.14} c={DARK} seg={10} />
        {Array.from({ length: 5 }, (_, k) => <Box key={k} s={[0.3, 0.05, 0.1]} p={[0.64 * Math.cos((k * 2 * PI) / 5), 0, 0.64 * Math.sin((k * 2 * PI) / 5)]} r={[0, -(k * 2 * PI) / 5, 0]} c="#3b4249" o={{ metal: 0.6 }} />)}
      </G>
    ))}
  </>
);
/** rolos alimentadores (pares) ao longo da subida até o picador */
const Rollers: React.FC<{ t: number; hi: number }> = ({ t, hi }) => (
  <>
    {[0.12, 0.3, 0.48, 0.66, 0.84].map((u, i) => {
      const p = along([FEED0, CHOP], u), nx = -DIR[1], ny = DIR[0];
      return (
        <G key={i}>
          {[1, -1].map((s) => (
            <G key={s} p={[p[0] + nx * 0.26 * s, p[1] + ny * 0.26 * s, 0]} r={[0, 0, t * 3.5 * s]}>
              <Cyl rt={0.17} h={1.5} r={[PI / 2, 0, 0]} c={s > 0 ? "#e0e4e8" : "#b9c1c9"} seg={10} o={{ metal: 0.3, emissive: CY, ei: 0.6 * hi }} />
              {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.05, 0.38, 1.5]} r={[0, 0, (k * PI) / 4]} c="#6f7983" cast={false} />)}
            </G>
          ))}
        </G>
      );
    })}
  </>
);
/** picador: dois tambores de aço com facas, com folga para o talo passar entre eles */
const Chopper: React.FC<{ t: number; hi: number }> = ({ t, hi }) => (
  <>
    {[0.56, -0.56].map((dy, j) => (
      <G key={dy} p={[CHOP[0] - 0.15, CHOP[1] + dy, 0]} r={[0, 0, (j ? 1 : -1) * t * 5]}>
        <Cyl rt={0.34} h={1.6} r={[PI / 2, 0, 0]} c="#4a525b" seg={12} o={{ metal: 0.4, emissive: CY, ei: 0.6 * hi }} />
        {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.05, 0.88, 1.55]} r={[0, 0, (k * PI) / 2]} c="#eef2f5" o={{ metal: 0.6 }} cast={false} />)}
      </G>
    ))}
  </>
);
/** extrator primário: carcaça, ventilador e capô que joga a palha para o lado */
const Extractor: React.FC<{ t: number; hi: number }> = ({ t, hi }) => {
  // giro integrado (sem salto de ângulo): 3 rad/s a 800 rpm, 6 rad/s a 1.100; no gancho já forte
  const ang = hookOn(t) ? 6 * t : 3 * t + 3 * Math.max(0, t - T.forte - 0.4);
  const sp = prog(rpmAt(t), 800, 1100), blur = 0.08 + 0.5 * sp;
  return (
    <>
      <Cyl rt={0.9} h={1.9} p={[-1.5, 3.3 + 0.95, 0]} c="#ffd9a8" seg={18} open o={{ side: "double", opacity: 0.22, depthWrite: false }} cast={false} />
      <Cyl rt={0.95} h={0.12} p={[-1.5, 3.3, 0]} c={DARK} seg={18} open o={{ side: "double" }} />
      <Cyl rt={0.7} h={0.02} p={[-1.5, FANY + 0.06, 0]} c="#e6ebef" o={{ opacity: blur, depthWrite: false }} cast={false} />
      <G p={[-1.5, FANY, 0]} r={[0, ang, 0]}>
        <Cyl rt={0.14} h={0.3} c={DARK} seg={10} />
        {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.56, 0.05, 0.3]} p={[0.38 * Math.cos((k * PI) / 2), 0, 0.38 * Math.sin((k * PI) / 2)]} r={[0.35, -(k * PI) / 2, 0]} c="#e6ebef" o={{ emissive: CY, ei: 0.15 + 0.8 * hi, opacity: 1 - 0.65 * sp }} />)}
      </G>
      {/* capô em cotovelo, boca virada para o lado oposto ao da carreta */}
      <Cyl rt={0.9} rb={0.9} h={0.6} p={[-1.5, 5.45, 0]} c={BODY} seg={18} />
      <Pipe a={[-1.55, 5.6, 0.2]} b={[EXIT[0], EXIT[1], EXIT[2]]} rad={0.72} c={BODY} seg={16} />
      <G p={[EXIT[0], EXIT[1], EXIT[2]]} r={[0, Math.atan2(EXIT[0] + 1.55, EXIT[2] - 0.2), 0]}><Cyl rt={0.78} h={0.18} r={[PI / 2, 0, 0]} c={DARK} seg={16} open o={{ side: "double" }} /></G>
    </>
  );
};
const Elevator: React.FC<{ t: number; hi: number }> = ({ t, hi }) => {
  const n = 16;
  return (
    <>
      <Pipe a={ELB} b={ELT} rad={0.06} c={DARK} />
      {[-0.45, 0.45].map((o) => <Pipe key={o} a={[ELB[0], ELB[1], ELB[2] + o]} b={[ELT[0], ELT[1], ELT[2] + o]} rad={0.07} c={BODY} />)}
      {Array.from({ length: n }, (_, k) => { const p = along([ELB, ELT], ((k / n + t * 0.12) % 1)); return <Box key={k} s={[0.1, 0.32, 0.95]} p={p} c="#9aa6b2" o={{ emissive: CY, ei: hi * 0.5 }} cast={false} />; })}
      {/* extrator secundário (capô pequeno no topo) */}
      <Cyl rt={0.42} h={0.7} p={[ELT[0], ELT[1] + 0.55, ELT[2]]} c={BODY} seg={12} />
    </>
  );
};
const Harvester: React.FC<{ t: number; x?: number }> = ({ t, x = MX(t) }) => {
  const hiCut = glowAt(t, T.discos, T.naoCabem), hiRol = glowAt(t, T.rolos, T.picador), hiChop = glowAt(t, T.picador, T.toletes + 0.6);
  const hiFan = glowAt(t, T.ventilador, T.pesado) + glowAt(t, T.extrator, T.limpa) + glowAt(t, T.voce, T.end + 1), hiEl = glowAt(t, T.elevador, T.extrator);
  return (
    <G p={[x, 0, 0]}>
      <Tracks t={t} />
      {/* chassi e paredes: a do fundo inteira (cinza por dentro); do lado da câmera só a moldura (corte) */}
      <Box s={[7.6, 0.3, 3.0]} p={[-0.9, 1.2, 0]} c={DARK} />
      <Box s={[7.6, 2.6, 0.12]} p={[-0.9, 2.6, -1.4]} c="#9aa6b2" />
      <Box s={[7.6, 2.6, 0.1]} p={[-0.9, 2.6, -1.52]} c={BODY} />
      <Box s={[3.0, 0.25, 3.0]} p={[-3.3, 3.9, 0]} c={BODY} />
      {[[-4.65, 2.6], [2.85, 2.6]].map(([x, y], i) => <Box key={i} s={[0.16, 2.6, 0.16]} p={[x, y, 1.4]} c={BODY} />)}
      <Box s={[7.6, 0.16, 0.16]} p={[-0.9, 3.9, 1.4]} c={BODY} />
      <Box s={[7.6, 0.14, 0.04]} p={[-0.9, 1.42, 1.48]} c="#ffd400" cast={false} />
      {/* cabine */}
      <G p={[1.6, 3.9, -0.4]}>
        <Box s={[1.8, 0.2, 2.0]} p={[0, 0, 0]} c={BODY} />
        <Box s={[1.7, 1.5, 1.9]} p={[0, 0.85, 0]} c="#bfe3ff" o={{ opacity: 0.55, depthWrite: false }} cast={false} />
        <Box s={[1.9, 0.18, 2.1]} p={[0, 1.7, 0]} c={BODY} />
      </G>
      {/* frente: divisores de linha e rolo tombador */}
      {[-1.6].map((z) => <Cone key={z} rad={0.28} h={2.2} seg={8} p={[CUT_X + 0.7, 1.35, z]} r={[0, 0, -1.25]} c="#ffd400" />)}
      <Cyl rt={0.28} h={2.6} p={[CUT_X + 0.5, 1.35, 0]} r={[PI / 2, 0, 0]} c={STEEL} seg={10} />
      <BaseCutter t={t} hi={hiCut} />
      <Rollers t={t} hi={hiRol} />
      <Chopper t={t} hi={hiChop} />
      <Box s={[2.4, 0.08, 2.6]} p={[-1.5, 1.32, 0]} c="#7d8894" />
      <Extractor t={t} hi={hiFan} />
      <Elevator t={t} hi={hiEl} />
    </G>
  );
};

// ---------------------------------------------------------------- o que corre dentro: talos, toletes, folhas, lascas
/** fluxo genérico: a máquina trabalhando o tempo todo (é a peça já em ação do 1º quadro) */
const Flow: React.FC<{ t: number; dim: number }> = ({ t, dim }) => {
  const m = MX(t), L = (p: V3): V3 => [p[0] + m, p[1], p[2]];
  const nB = Math.round(10 * dim), nL = Math.round(9 * dim);
  return (
    <G>
      {(dim < 1 ? [] : [0, 1]).map((k) => { const u = (t * 0.35 + k / 2) % 1, p = along([FEED0, CHOP], u); return <G key={`s${k}`} p={L(p)} r={[0, 0, Math.atan2(DIR[1], DIR[0])]}><Cyl rt={0.07} h={1.6} r={[0, 0, PI / 2]} c={CANE} seg={7} /></G>; })}
      {Array.from({ length: nB }, (_, k) => <Billet key={`b${k}`} p={L(along(BILLET_PATH, (t * 0.11 + k / nB) % 1))} r={[0, 0, t + k]} s={0.85} />)}
      {Array.from({ length: nL }, (_, k) => { const u = (t * 0.5 + k / nL) % 1; return <Leaf key={`l${k}`} p={L(along(LEAF_IN, u))} t={t} k={k} />; })}
      {Array.from({ length: Math.round(14 * dim) }, (_, k) => {
        const per = 0.24, te = Math.floor(t / per - k) * per + (k % 3) * 0.05, age = t - te; if (age < 0 || age > 4) return null;
        const p = fly(te, age, LV.vx - rnd(k) * 0.4, LV.vy + rnd(k + 1) * 0.5, LV.vz + rnd(k + 2) * 1.0, LV.g);
        return p[1] < 0.05 ? null : <Leaf key={`f${k}`} p={p} t={t} k={k} />;
      })}
      {Array.from({ length: Math.round(9 * dim) }, (_, k) => {
        if (fastFan(t) && k % 3 === 0) {
          const per = 0.9, te = Math.floor(t / per - k / 3) * per + k * 0.07, age = t - te; if (age < 0 || age > 2.4) return null;
          const p = fly(te, age, CV.vx, CV.vy, CV.vz + rnd(k) * 0.6, CV.g);
          return p[1] < 0.06 ? null : <Chip key={`c${k}`} p={p} t={t} k={k} s={1.3} />;
        }
        return <Chip key={`c${k}`} p={L(along(BILLET_PATH, (t * 0.11 + (k + 0.5) / 9) % 1))} t={t} k={k} />;
      })}
    </G>
  );
};

/** o pé de cana destacado: em pé → cortado → puxado → picado → toletes na câmara → elevador → carreta; folhas pelo extrator */
const Highlighted: React.FC<{ t: number }> = ({ t }) => {
  if (hookOn(t) || t > T.teste) return null;
  const hi = 1.1, m = MX(t);
  const cutAt = CUT_T;
  if (t < cutAt) return <G><Stalk p={[S0, 0, 0]} hi={1.3} ph={1.2} /><Cyl rt={0.55} h={0.04} p={[S0, 0.06, 0]} c={HI} seg={20} o={{ emissive: HI, ei: 1.2, opacity: 0.8 }} cast={false} /></G>;
  const s = t < T.rolos ? 0 : t < T.picador ? LF * ease(t, T.rolos, T.picador) : LF + (STALK + 0.2) * prog(t, T.picador, T.toletes);
  const tilt = ease(t, cutAt, cutAt + 0.8);
  const nCut = Math.max(0, Math.min(7, Math.floor((s - LF) / 0.55)));
  const out: React.ReactNode[] = [];
  // o toco que fica no chão
  out.push(<Cyl key="toco" rt={0.08} h={0.14} p={[S0, 0.07, 0]} c={CANE} seg={6} o={{ emissive: HI, ei: 0.5 }} cast={false} />);
  if (t < T.rolos) {
    const base: V3 = [m + lerp(S0 - m, FEED0[0], tilt), lerp(0.14, FEED0[1], tilt), 0];
    out.push(<Stalk key="st" p={base} r={[0, 0, lerp(0, -1.05, tilt)]} hi={hi} ph={1.2} rad={0.09} />);
  } else {
    const inside = Math.min(LF, s), base = along([FEED0, CHOP], inside / LF), tail = s - STALK;
    const a = tail > 0 ? along([FEED0, CHOP], Math.min(1, tail / LF)) : FEED0;
    if (s - Math.max(0, tail) > 0.05 && tail < LF) out.push(<Pipe key="in" a={[a[0] + m, a[1], 0]} b={[base[0] + m, base[1], 0]} rad={0.09} c={CANE} o={{ emissive: HI, ei: hi }} />);
    const outside = Math.max(0, -tail);
    if (outside > 0.05) {
      const tip: V3 = [FEED0[0] + m + outside * 0.85, FEED0[1] + outside * 0.5, 0];
      out.push(<Pipe key="out" a={[FEED0[0] + m, FEED0[1], 0]} b={tip} rad={0.09} c={CANE} o={{ emissive: HI, ei: hi }} />);
      [0, 1, 2].map((k) => out.push(<Box key={`lf${k}`} s={[1.3, 0.03, 0.16]} p={[tip[0] + 0.5, tip[1] + 0.1 * k, (k - 1) * 0.25]} r={[0.3 * k, 0.4 * (k - 1), 0.35]} c={LEAF} o={{ emissive: HI_LEAF, ei: 0.25 }} cast={false} />));
    }
  }
  // toletes já picados: saem do picador, caem na câmara, esperam; no «pesado» vão ao elevador e à carreta
  const sugar = between(t, T.acucar - 0.05, T.ventilador);
  for (let k = 0; k < nCut; k++) {
    const tc = T.picador + ((k + 1) * 0.55 / (STALK + 0.2)) * (T.toletes - T.picador);
    const fall = ease(t, tc, tc + 0.6), rest: V3 = [-1.2 - 0.18 * k, 1.47, 0.5 - 0.17 * k];
    let p: V3 = [lerp(CHOP[0] - 0.4, rest[0], fall), lerp(CHOP[1], rest[1], fall) + 0.5 * Math.sin(PI * fall), rest[2] * fall];
    let landed = false;
    if (t > T.pesado && k < 6) {
      const go = prog(t, T.pesado + 0.15 * k, T.carga + 0.8 + 0.15 * k); landed = go >= 1;
      p = go < 0.25 ? [lerp(rest[0], ELB[0], go / 0.25), lerp(rest[1], ELB[1], go / 0.25), lerp(rest[2], 0, go / 0.25)] : along([ELB, ELT, [BIN[0] + 0.3 * k, 2.4, BIN[2]]], (go - 0.25) / 0.75);
    }
    const P: V3 = [p[0] + m, p[1], p[2]];
    if (k === 0 && sugar) {
      // «o açúcar fica no talo»: o primeiro tolete abre ao meio e mostra o miolo brilhando
      const o = 0.18 * ease(t, T.acucar, T.acucar + 0.5);
      out.push(<G key="sug" p={P}>
        <G p={[-o, 0, 0]}><Cyl rt={0.11} h={0.25} p={[-0.125, 0, 0]} r={[0, 0, PI / 2]} c={CANE} seg={8} /><Cyl rt={0.1} h={0.02} p={[0.005, 0, 0]} r={[0, 0, PI / 2]} c={CANE_IN} seg={8} o={{ emissive: "#ffffff", ei: 0.8 }} /></G>
        <G p={[o, 0, 0]}><Cyl rt={0.11} h={0.25} p={[0.125, 0, 0]} r={[0, 0, PI / 2]} c={CANE} seg={8} /><Cyl rt={0.1} h={0.02} p={[-0.005, 0, 0]} r={[0, 0, PI / 2]} c={CANE_IN} seg={8} o={{ emissive: "#ffffff", ei: 0.8 }} /></G>
        {Array.from({ length: 10 }, (_, j) => <Box key={j} s={[0.03, 0.03, 0.03]} sc={0.5 + 0.5 * Math.abs(Math.sin(t * 5 + j))} p={[(j % 2 ? o : -o) + (j % 2 ? -0.012 : 0.012), (rnd(j) - 0.5) * 0.14, (rnd(j + 5) - 0.5) * 0.14]} r={[t + j, j, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1.4 }} cast={false} />)}
      </G>);
      continue;
    }
    const halo = (k === 0 && !landed) || (k === 6 && t > T.forte && t < T.pedacinhos); // o destaque passa do tolete para a lasca
    out.push(<G key={`b${k}`}><Billet p={P} r={[0, 0.4 * k, 0]} hi={landed ? 0 : halo ? 1.6 : hi * 0.6} />{halo ? <Sph rad={0.36} p={P} c={HI} o={{ opacity: 0.22, emissive: HI, ei: 1.2, depthWrite: false }} cast={false} /> : null}</G>);
  }
  if (between(t, T.pedacinhos, CHIP_OUT)) {
    const p = along(CHIP_UP, ease(t, T.pedacinhos, CHIP_OUT)), P: V3 = [p[0] + m, p[1], p[2]];
    out.push(<G key="lasca"><Chip p={P} t={t} k={3} hi={1.6} s={1.4} /><Sph rad={0.45} p={P} c={HI} o={{ opacity: 0.25, emissive: HI, ei: 1.5, depthWrite: false }} cast={false} /></G>);
  }
  // a mão aberta mede o tolete em «do tamanho de um palmo»
  if (between(t, T.palmo - 0.1, T.folhaJunto)) out.push(<Palmo key="mao" p={[-1.17 + m, 1.62, 0.56]} s={Math.max(0.001, pk(t, T.palmo, 0.35))} />);
  // as folhas do pé destacado: chegam à câmara com os toletes (vermelhas em «atrapalha a moagem»); no «leve» sobem e saem
  if (t > T.toletes) {
    for (let k = 0; k < 4; k++) {
      const rise = prog(t, T.leve + 0.2 * k, T.leve + 1.6 + 0.2 * k);
      let p: V3;
      if (rise <= 0) p = [-1.3 - 0.3 * k + 0.15 * Math.sin(t * 3 + k), 2.0 + 0.25 * Math.sin(t * 2.3 + k), 0.4 - 0.2 * k];
      else if (rise < 1) p = along(LEAF_IN.slice(1), rise);
      else { const te = T.leve + 1.6 + 0.2 * k, w = fly(te, t - te, LV.vx, LV.vy, LV.vz, LV.g); if (w[1] < 0.05 || t - te > 4) continue; out.push(<Leaf key={`hl${k}`} p={w} t={t} k={k} hi={0.7} />); continue; }
      out.push(<Leaf key={`hl${k}`} p={[p[0] + m, p[1], p[2]]} t={t} k={k} hi={0.7} />);
    }
  }
  return <G>{out}</G>;
};

/** a lasca destacada: no gancho voa da boca até o chão; com o ventilador forte, a do pé destacado também sai voando */
const HookChip: React.FC<{ t: number }> = ({ t }) => {
  const cast: [number, number][] = [[HOOK_TE, 0], [CHIP_OUT, 1]];
  return (
    <G>
      {cast.map(([te, i]) => {
        const age = t - te; if (age < 0 || (i === 0 && t > T.segue) || (i === 1 && t > T.teste)) return null;
        const la = landAge(CV.vy, CV.g), landed = age >= la;
        const p = fly(te, Math.min(age, la), CV.vx, CV.vy, CV.vz, CV.g); if (landed) p[1] = 0.1;
        return <G key={i}><Chip p={p} t={t} k={3} hi={1.6} s={2.6} still={landed} /><Sph rad={0.6} p={p} c={HI} o={{ opacity: 0.25, emissive: HI, ei: 1.5, depthWrite: false }} cast={false} /></G>;
      })}
    </G>
  );
};

/** «a cana não vai inteira pra carga»: um talo inteiro, grosso e aceso, atravessado sobre a carreta */
const LongStalkInBin: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.naoCabem - 0.1, T.rolos)) return null;
  const s = pk(t, T.naoCabem, 0.45);
  return <G p={[MX(t) + BIN[0], 6.0, BIN[2] - 0.6]} sc={Math.max(0.001, s)} r={[0, 0.12, 0.04]}><Stalk p={[-3.0, 0, 0]} r={[0, 0, -PI / 2]} h={6.0} hi={1.0} rad={0.17} /></G>;
};
/** a carreta (transbordo) puxada pelo trator, ao lado da máquina, enchendo */
const Wagon: React.FC<{ t: number }> = ({ t }) => {
  const fill = lerp(0.35, 0.85, prog(t, 0, T.end));
  return (
    <G p={[MX(t) + BIN[0], 0, BIN[2]]}>
      <Box s={[5.2, 0.1, 2.6]} p={[0, 0.85, 0]} c="#2f6fb3" />
      {[-2.55, 2.55].map((x) => <Box key={x} s={[0.1, 2.0, 2.6]} p={[x, 1.8, 0]} c="#2f6fb3" />)}
      {[-1.25, 1.25].map((z) => <Box key={z} s={[5.2, 2.0, 0.1]} p={[0, 1.8, z]} c="#2f6fb3" />)}
      <Box s={[5.0, 1.8 * fill, 2.4]} p={[0, 0.9 + 0.9 * fill, 0]} c={CANE} cast={false} />
      {between(t, T.moagem - 0.1, T.ventilador) ? Array.from({ length: 16 }, (_, k) => <Leaf key={`w${k}`} p={[-2.2 + rnd(k + 30) * 4.4, 0.95 + 1.8 * fill, -0.9 + rnd(k + 40) * 1.8]} t={0} k={k} />) : null}
      {Array.from({ length: 18 }, (_, k) => <Billet key={k} p={[-2.2 + (k % 6) * 0.85, 0.85 + 1.8 * fill, -0.8 + Math.floor(k / 6) * 0.8]} r={[0, rnd(k) * 3, 0]} s={1.1} />)}
      {[-1.6, 1.6].map((x) => [-1.3, 1.3].map((z) => <Cyl key={`${x}${z}`} rt={0.55} h={0.4} p={[x, 0.55, z]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} />))}
      <G p={[4.4, 0, 0]}>
        <Box s={[2.4, 1.2, 1.6]} p={[0, 1.4, 0]} c="#d83a2e" />
        <Box s={[1.2, 1.2, 1.4]} p={[-0.4, 2.6, 0]} c="#bfe3ff" o={{ opacity: 0.6, depthWrite: false }} cast={false} />
        <Cyl rt={0.85} h={0.5} p={[-0.7, 0.85, 0.95]} r={[PI / 2, 0, 0]} c="#22262b" seg={14} /><Cyl rt={0.85} h={0.5} p={[-0.7, 0.85, -0.95]} r={[PI / 2, 0, 0]} c="#22262b" seg={14} />
        <Cyl rt={0.5} h={0.4} p={[0.9, 0.5, 0.9]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} /><Cyl rt={0.5} h={0.4} p={[0.9, 0.5, -0.9]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} />
      </G>
    </G>
  );
};

// ---------------------------------------------------------------- o ensaio de Duartina, visto de cima
// Dois canteiros de terra escura com contorno claro. Em «oitocentas» uma colhedora em miniatura passa pelo de cima e deixa
// 33 lascas atrás; em «mil e cem», outra passa pelo de baixo e deixa 50 (330 e 500 kg/ha, FONTES F9).
export const STRIP_Z = 2.1;
const MINI = 0.42, MINI_V = 2.6; // escala e velocidade das miniaturas
const Duartina: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.teste - 0.3, T.porIsso + 0.1)) return null;
  return (
    <G p={DUART}>
      <Box s={[60, 0.05, 60]} p={[0, 0.05, 0]} c="#b08c50" cast={false} />
      {([[-STRIP_Z, T.oitocentas - 1.8, 33], [STRIP_Z, T.milcem - 1.8, 50]] as [number, number, number][]).map(([z, t0, n]) => {
        const xm = -6.2 + MINI_V * Math.max(0, t - t0);
        return (
          <G key={z} p={[0, 0, z]}>
            <Box s={[6.0, 0.1, 3.6]} p={[0, 0.08, 0]} c="#fff3c4" cast={false} />
            <Box s={[5.6, 0.14, 3.2]} p={[0, 0.1, 0]} c="#4a2a18" />
            {Array.from({ length: n }, (_, k) => {
              const x = -2.5 + rnd(k + z * 10) * 5, tk = t0 + (x - (-6.2 + EXIT[0] * MINI)) / MINI_V, u = prog(t, tk, tk + 0.3); if (u <= 0) return null;
              return <Chip key={k} p={[x, lerp(2.2, 0.24, u * u), -1.3 + rnd(k + 7 + z * 10) * 2.6]} t={t} k={k} s={1.6} still={u >= 1} />;
            })}
            {xm < 9 ? <G p={[0, 0, -0.55]} sc={MINI}><Harvester t={t} x={xm / MINI} /></G> : null}
          </G>
        );
      })}
    </G>
  );
};

/** atrás da máquina: a palhada de verdade, densa, com lascas no meio (acesas no «de perto») */
const Closeup: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.porIsso - 0.2, T.voce)) return null;
  const k = ease(t, T.deCana, T.deCana + 0.4), x0 = MX(T.porIsso) - 9;
  return (
    <G>
      <Box s={[16, 0.04, 7]} p={[x0 - 2, 0.03, 1.2]} c="#b89656" cast={false} />
      {Array.from({ length: 520 }, (_, i) => <Box key={`p${i}`} s={[0.6 + rnd(i + 2) * 0.5, 0.018, 0.05]} p={[x0 - 9 + rnd(i + 11) * 13, 0.06 + (i % 3) * 0.02, -2 + rnd(i + 13) * 6.4]} r={[0, rnd(i) * PI, (rnd(i + 1) - 0.5) * 0.2]} c={[STRAW, STRAW2, LEAF, "#8a7a3a"][i % 4]} cast={false} />)}
      {Array.from({ length: 22 }, (_, i) => <Chip key={i} p={[x0 - 2.5 + rnd(i) * 5, 0.13, -0.8 + rnd(i + 4) * 3]} t={0} k={i} s={t < T.perto ? 1.1 : 2.1} still />)}
      <Chip p={[x0 - 0.2, 0.15, 0.4]} t={0} k={5} s={2.4} still hi={1.6 * k} />
      {k > 0 ? <Sph rad={0.5} p={[x0 - 0.2, 0.15, 0.4]} c={HI} o={{ opacity: 0.25 * k, emissive: HI, ei: 1.5, depthWrite: false }} cast={false} /> : null}
    </G>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => {
  const dim = between(t, T.discos, T.forte) ? 0.25 : 1; // enquanto a fala segue o pé destacado, pouca coisa passando
  return (
    <>
      <Sky top="#3d8fe0" mid="#8ec9ff" low="#ffe6b8" />
      <Hills c={["#7fae4a", "#6e9e3e"]} z={-160} n={30} x0={-140} flat={0.6} />
      <Clouds t={t} n={7} y={32} />
      <Ground t={t} />
      <Field t={t} showHS={!hookOn(t) && t < CUT_T} />
      <Harvester t={t} />
      <Wagon t={t} />
      <Flow t={t} dim={dim} />
      <Highlighted t={t} />
      <HookChip t={t} />
      <LongStalkInBin t={t} />
      <Duartina t={t} />
      <Closeup t={t} />
    </>
  );
};
