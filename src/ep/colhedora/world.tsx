// Mundo do episódio «colhedora» (Mundo em Peças, MEP28): a colhedora de cana, aberta do lado da câmera, colhendo uma linha.
// A máquina anda devagar para +x (MX); dentro dela, em coordenadas locais (frente = +x): discos de corte de base, rolos que
// puxam o talo, picador (dois tambores), câmara de limpeza, extrator primário (ventilador no alto) e elevador para a carreta.
// O pé de cana destacado (HS) é o que a fala manda seguir: cortado, puxado, picado em toletes; as folhas dele sobem pelo
// extrator. Com o ventilador forte, lascas sobem junto com a palha e caem no chão atrás da máquina.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, Pipe, Sph, V3, clamp, ease, lerp, outBack, prog, rnd } from "../../toy/kit";
import { Clouds, Hills, Sky } from "../../toy/scenery";
import { T } from "./cues";

const PI = Math.PI;
export const V = 0.55; // velocidade da máquina (unidades/s)
export const MX = (t: number) => V * t;
const CUT_X = 4.4; // discos de corte (local)
const FEED0: V3 = [4.5, 0.35, 0], CHOP: V3 = [0.45, 2.05, 0];
const LF = Math.hypot(CHOP[0] - FEED0[0], CHOP[1] - FEED0[1]); // comprimento do trem de rolos
const DIR: V3 = [(CHOP[0] - FEED0[0]) / LF, (CHOP[1] - FEED0[1]) / LF, 0];
const STALK = 3.9; // «uns três metros» ao lado do operário de 2,25
export const S0 = CUT_X + MX(T.discos + 0.25); // onde está o pé destacado (mundo): os discos chegam nele no «dois discos»
const ELB: V3 = [-4.3, 1.45, 0], ELT: V3 = [-7.4, 6.3, -3.4], BIN: V3 = [-7.6, 0, -5.8]; // elevador (base, topo) e carreta (local)
const FANY = 4.45, EXIT: V3 = [-3.0, 5.75, 0.45]; // ventilador e boca do extrator (local)
export const LAND: V3 = [-6.6, 0, 2.3]; // onde a lasca do gancho cai (mundo, ≈)
export const DUART: V3 = [MX(28) + 0, 0, 26]; // o ensaio de Duartina (mundo), longe da linha
export const hookOn = (t: number) => t < T.segue;
const between = (t: number, a: number, b: number) => t > a && t < b;
/** ventilador forte: no gancho (é o que o gancho mostra) e depois do «quanto mais forte» */
export const fastFan = (t: number) => hookOn(t) || t > T.forte + 0.4;
export const rpmAt = (t: number) => (hookOn(t) ? 1100 : lerp(800, 1100, ease(t, T.forte + 0.2, T.forte + 1.6)));
const pk = (t: number, t0: number, d = 0.4) => (t < t0 ? 0 : outBack(prog(t, t0, t0 + d)));
const glowAt = (t: number, a: number, b: number) => (t > a && t < b ? 0.6 + 0.4 * Math.sin((t - a) * 6) : 0);

const STRAW = "#c9a24a", LEAF = "#7fb342", CANE = "#d9c27a", CANE_IN = "#f4ecc8", SOIL = "#8a4f2f", HI = "#ffd23f";
const BODY = "#ff8a1f", DARK = "#363c44", STEEL = "#9aa3ab";

/** caminho em polilinha: ponto a uma fração u (0–1) do comprimento */
const along = (pts: V3[], u: number): V3 => {
  const segs = pts.slice(1).map((b, i) => ({ a: pts[i], b, L: Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1], b[2] - pts[i][2]) }));
  let d = clamp(u) * segs.reduce((s, x) => s + x.L, 0);
  for (const s of segs) { if (d <= s.L) { const k = d / Math.max(1e-6, s.L); return [lerp(s.a[0], s.b[0], k), lerp(s.a[1], s.b[1], k), lerp(s.a[2], s.b[2], k)]; } d -= s.L; }
  return pts[pts.length - 1];
};
const BILLET_PATH: V3[] = [[0.15, 2.0, 0], [-0.8, 1.95, 0.1], [-1.5, 1.35, 0.15], [-3.2, 1.4, 0], ELB, ELT, [BIN[0], 2.6, BIN[2]]];
const LEAF_IN: V3[] = [[0.15, 2.1, 0], [-1.1, 2.3, 0.1], [-1.5, 3.2, 0.1], [-1.5, FANY + 0.4, 0.1], [-2.3, 5.55, 0.3], EXIT];

/** voo ao sair do extrator (mundo): parte da boca no instante te, com a máquina já andada */
const fly = (te: number, age: number, vx: number, vy: number, vz: number, g: number): V3 =>
  [MX(te) + EXIT[0] + (vx + V) * age, EXIT[1] + vy * age - 0.5 * g * age * age, EXIT[2] + vz * age];

// ---------------------------------------------------------------- chão e canavial
const Ground: React.FC<{ t: number }> = ({ t }) => {
  const front = MX(t) + CUT_X + 0.4;
  // palhada no chão colhido: pedaços pré-sorteados; na linha da máquina, só atrás dela
  const bits = useMemo(() => Array.from({ length: 520 }, (_, i) => ({ x: -40 + rnd(i) * 120, z: -8 + rnd(i + 9) * 26, r: rnd(i + 3) * PI, c: i % 3 ? STRAW : "#b48a3a", s: 0.5 + rnd(i + 5) * 0.6 })), []);
  return (
    <>
      <Box s={[400, 0.2, 400]} p={[0, -0.1, 0]} c="#c7a964" cast={false} />
      {/* faixa de terra da linha ainda em pé, à frente da máquina */}
      <Box s={[200, 0.02, 3.2]} p={[front + 100, 0.02, 0]} c={SOIL} cast={false} />
      {bits.map((b, i) => (Math.abs(b.z) < 1.8 && b.x > MX(t) - 4.2) ? null : (
        <Box key={i} s={[0.9 * b.s, 0.03, 0.14]} p={[b.x, 0.04, b.z]} r={[0, b.r, 0]} c={b.c} cast={false} />
      ))}
    </>
  );
};
const Stalk: React.FC<{ p: V3; h?: number; r?: V3; hi?: number; ph?: number }> = ({ p, h = STALK, r, hi = 0, ph = 0 }) => (
  <G p={p} r={r}>
    <Cyl rt={0.075} h={h} p={[0, h / 2, 0]} c={CANE} seg={7} o={{ emissive: HI, ei: hi }} />
    {[0.25, 0.42, 0.58].map((k, i) => <Box key={i} s={[0.03, 0.18, 0.02]} p={[0, h * k, 0]} c="#a88a3a" cast={false} />)}
    {[0, 1, 2, 3].map((k) => (
      <G key={k} p={[0, h * (0.72 + 0.07 * k), 0]} r={[0, ph + k * 1.7, 0.75 + 0.15 * k]}>
        <Box s={[0.05, 1.5, 0.16]} p={[0, 0.75, 0]} c={k % 2 ? LEAF : "#9bc64e"} o={{ emissive: HI, ei: hi * 0.6 }} cast={false} />
      </G>
    ))}
  </G>
);
/** a linha de cana em pé à frente da máquina (some quando os discos passam) e o canavial do fundo */
const Field: React.FC<{ t: number; showHS: boolean }> = ({ t, showHS }) => {
  const front = MX(t) + CUT_X;
  const xs = useMemo(() => Array.from({ length: 90 }, (_, i) => ({ x: 3 + i * 0.5 + rnd(i) * 0.2, z: (i % 2 ? 0.35 : -0.35) + (rnd(i + 2) - 0.5) * 0.2, ph: rnd(i + 4) * 6, h: STALK * (0.92 + rnd(i + 6) * 0.16) })), []);
  return (
    <>
      {xs.map((s, i) => (s.x < front + 0.15 || s.x > front + 26 || (showHS && Math.abs(s.x - S0) < 0.3)) ? null : <Stalk key={i} p={[s.x, 0, s.z]} h={s.h} ph={s.ph} />)}
      {/* o canavial do fundo, atrás da carreta */}
      <Box s={[400, STALK * 0.85, 30]} p={[MX(t), STALK * 0.42, -26]} c="#6f9f37" cast={false} />
      {Array.from({ length: 70 }, (_, i) => <Cone key={i} rad={1.2} h={1.8} seg={5} p={[MX(t) - 60 + ((i * 2.1 + MX(t) * 0) % 140), STALK * 0.85 + 0.5, -11.5 - (i % 3) * 0.8]} c={i % 2 ? "#7fb342" : "#8cc04a"} cast={false} />)}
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
        {Array.from({ length: 14 }, (_, k) => <Box key={k} s={[0.12, 0.08, 0.78]} p={[((k * 0.55 - (MX(t) * 1.0) % 0.55) % 7.4) - 3.7 + 0.1, 1.12, 0]} c="#14171a" cast={false} />)}
      </G>
    ))}
  </>
);
/** discos de corte de base: dois, girando rente ao chão */
const BaseCutter: React.FC<{ t: number; hi: number }> = ({ t, hi }) => (
  <>
    {[-0.62, 0.62].map((z, j) => (
      <G key={z} p={[CUT_X, 0.16, z]} r={[0, (j ? -1 : 1) * t * 9, 0]}>
        <Cyl rt={0.62} h={0.08} c="#d7dde3" seg={18} o={{ metal: 0.4, emissive: HI, ei: 0.25 + hi }} />
        {Array.from({ length: 5 }, (_, k) => <Box key={k} s={[0.34, 0.04, 0.1]} p={[0.72 * Math.cos((k * 2 * PI) / 5), 0, 0.72 * Math.sin((k * 2 * PI) / 5)]} r={[0, -(k * 2 * PI) / 5, 0]} c="#e8edf2" o={{ metal: 0.6 }} />)}
      </G>
    ))}
    <Cyl rt={0.07} h={0.5} p={[CUT_X, 0.45, -0.62]} c={DARK} seg={8} /><Cyl rt={0.07} h={0.5} p={[CUT_X, 0.45, 0.62]} c={DARK} seg={8} />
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
            <G key={s} p={[p[0] + nx * 0.26 * s, p[1] + ny * 0.26 * s, 0]} r={[0, 0, t * 8 * s]}>
              <Cyl rt={0.17} h={1.5} r={[PI / 2, 0, 0]} c={s > 0 ? "#e0e4e8" : "#c8ced4"} seg={10} o={{ metal: 0.3, emissive: HI, ei: hi }} />
              {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.05, 0.38, 1.5]} r={[0, 0, (k * PI) / 4]} c="#8a939c" cast={false} />)}
            </G>
          ))}
        </G>
      );
    })}
  </>
);
/** picador: dois tambores com facas */
const Chopper: React.FC<{ t: number; hi: number }> = ({ t, hi }) => (
  <>
    {[0.46, -0.46].map((dy, j) => (
      <G key={dy} p={[CHOP[0] - 0.15, CHOP[1] + dy, 0]} r={[0, 0, (j ? 1 : -1) * t * 11]}>
        <Cyl rt={0.36} h={1.6} r={[PI / 2, 0, 0]} c="#5a6470" seg={12} o={{ metal: 0.4, emissive: HI, ei: hi }} />
        {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.06, 0.95, 1.55]} r={[0, 0, (k * PI) / 2]} c="#e8edf2" o={{ metal: 0.6 }} cast={false} />)}
      </G>
    ))}
  </>
);
/** extrator primário: carcaça, ventilador e capô que joga a palha para trás */
const Extractor: React.FC<{ t: number; hi: number }> = ({ t, hi }) => {
  const spin = (fastFan(t) ? 1100 : 800) / 60; // voltas por segundo (o giro é estilizado: lê-se rápido × mais rápido)
  return (
    <>
      <Cyl rt={0.9} h={1.9} p={[-1.5, 3.3 + 0.95, 0]} c="#ffd9a8" seg={18} open o={{ side: "double", opacity: 0.22, depthWrite: false }} cast={false} />
      <Cyl rt={0.95} h={0.12} p={[-1.5, 3.3, 0]} c={DARK} seg={18} open o={{ side: "double" }} />
      <G p={[-1.5, FANY, 0]} r={[0, t * spin * 0.9, 0]}>
        <Cyl rt={0.14} h={0.3} c={DARK} seg={10} />
        {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.86, 0.05, 0.34]} p={[0.46 * Math.cos((k * PI) / 2), 0, 0.46 * Math.sin((k * PI) / 2)]} r={[0.35, -(k * PI) / 2, 0]} c="#ffd400" o={{ emissive: HI, ei: 0.3 + hi }} />)}
      </G>
      {/* capô em cotovelo */}
      <Cyl rt={0.9} rb={0.9} h={0.6} p={[-1.5, 5.45, 0]} c={BODY} seg={18} />
      <Pipe a={[-1.6, 5.6, 0.1]} b={[EXIT[0], EXIT[1], EXIT[2]]} rad={0.72} c={BODY} seg={16} />
      <Cyl rt={0.78} h={0.18} p={[EXIT[0] - 0.05, EXIT[1], EXIT[2]]} r={[0, 0, PI / 2]} c={DARK} seg={16} open o={{ side: "double" }} />
    </>
  );
};
const Elevator: React.FC<{ t: number; hi: number }> = ({ t, hi }) => {
  const n = 16;
  return (
    <>
      <Pipe a={ELB} b={ELT} rad={0.06} c={DARK} />
      {[-0.45, 0.45].map((o) => <Pipe key={o} a={[ELB[0], ELB[1], ELB[2] + o]} b={[ELT[0], ELT[1], ELT[2] + o]} rad={0.07} c={BODY} />)}
      {Array.from({ length: n }, (_, k) => { const p = along([ELB, ELT], ((k / n + t * 0.12) % 1)); return <Box key={k} s={[0.1, 0.32, 0.95]} p={p} c="#ffb04a" o={{ emissive: HI, ei: hi * 0.6 }} cast={false} />; })}
      {/* extrator secundário (capô pequeno no topo) */}
      <Cyl rt={0.42} h={0.7} p={[ELT[0], ELT[1] + 0.55, ELT[2]]} c={BODY} seg={12} />
    </>
  );
};
const Harvester: React.FC<{ t: number }> = ({ t }) => {
  const hiCut = glowAt(t, T.discos, T.naoCabem), hiRol = glowAt(t, T.rolos, T.picador), hiChop = glowAt(t, T.picador, T.toletes + 0.6);
  const hiFan = glowAt(t, T.ventilador, T.pesado) + glowAt(t, T.extrator, T.forte) + glowAt(t, T.voce, T.end + 1), hiEl = glowAt(t, T.elevador, T.extrator);
  return (
    <G p={[MX(t), 0, 0]}>
      <Tracks t={t} />
      {/* chassi e paredes: a do fundo inteira; do lado da câmera só a moldura (corte) */}
      <Box s={[7.6, 0.3, 3.0]} p={[-0.9, 1.2, 0]} c={DARK} />
      <Box s={[7.6, 2.6, 0.12]} p={[-0.9, 2.6, -1.4]} c="#9aa6b2" />
      <Box s={[7.6, 2.6, 0.1]} p={[-0.9, 2.6, -1.52]} c={BODY} />
      <Box s={[3.0, 0.25, 3.0]} p={[-3.3, 3.9, 0]} c={BODY} />
      {[[-4.65, 2.6], [2.85, 2.6]].map(([x, y], i) => <Box key={i} s={[0.16, 2.6, 0.16]} p={[x, y, 1.4]} c={BODY} />)}
      <Box s={[7.6, 0.16, 0.16]} p={[-0.9, 3.9, 1.4]} c={BODY} />
      {/* faixa de aviso em corte (lado aberto) */}
      <Box s={[7.6, 0.14, 0.04]} p={[-0.9, 1.42, 1.48]} c="#ffd400" cast={false} />
      {/* cabine */}
      <G p={[1.6, 3.9, -0.4]}>
        <Box s={[1.8, 0.2, 2.0]} p={[0, 0, 0]} c={BODY} />
        <Box s={[1.7, 1.5, 1.9]} p={[0, 0.85, 0]} c="#bfe3ff" o={{ opacity: 0.55, depthWrite: false }} cast={false} />
        <Box s={[1.9, 0.18, 2.1]} p={[0, 1.7, 0]} c={BODY} />
      </G>
      {/* frente: divisores de linha (cones deitados) e rolo tombador */}
      {[-1.6, 1.6].map((z) => <Cone key={z} rad={0.28} h={2.2} seg={8} p={[CUT_X + 0.7, 1.35, z]} r={[0, 0, -1.25]} c="#ffd400" />)}
      <Cyl rt={0.28} h={2.6} p={[CUT_X + 0.5, 1.35, 0]} r={[PI / 2, 0, 0]} c={STEEL} seg={10} />
            <BaseCutter t={t} hi={hiCut} />
      <Rollers t={t} hi={hiRol} />
      <Chopper t={t} hi={hiChop} />
      {/* câmara de limpeza: piso */}
      <Box s={[2.4, 0.08, 2.6]} p={[-1.5, 1.32, 0]} c="#7d8894" />
      <Extractor t={t} hi={hiFan} />
      <Elevator t={t} hi={hiEl} />
    </G>
  );
};

// ---------------------------------------------------------------- o que corre dentro: talos, toletes, folhas, lascas
const Billet: React.FC<{ p: V3; r?: V3; hi?: number; s?: number }> = ({ p, r, hi = 0, s = 1 }) => (
  <G p={p} r={r} sc={s}>
    <Cyl rt={0.11} h={0.5} r={[0, 0, PI / 2]} c={CANE} seg={8} o={{ emissive: HI, ei: hi }} />
    {[-0.25, 0.25].map((x) => <Cyl key={x} rt={0.1} h={0.02} p={[x, 0, 0]} r={[0, 0, PI / 2]} c={CANE_IN} seg={8} cast={false} />)}
  </G>
);
const Leaf: React.FC<{ p: V3; t: number; k: number; hi?: number }> = ({ p, t, k, hi = 0 }) => (
  <Box s={[0.55, 0.03, 0.14]} p={p} r={[Math.sin(t * 5 + k) * 0.9, k * 1.3 + t * 2, Math.cos(t * 4 + k)]} c={k % 2 ? STRAW : LEAF} o={{ emissive: HI, ei: hi }} cast={false} />
);
const Chip: React.FC<{ p: V3; t: number; k: number; hi?: number; s?: number }> = ({ p, t, k, hi = 0, s = 1 }) => (
  <Box s={[0.2 * s, 0.11 * s, 0.13 * s]} p={p} r={[t * 3 + k, k, t * 2]} c={CANE_IN} o={{ emissive: hi ? HI : "#000000", ei: hi }} />
);

/** fluxo genérico: a máquina trabalhando o tempo todo (é a peça já em ação do 1º quadro) */
const Flow: React.FC<{ t: number; dim: number }> = ({ t, dim }) => {
  const m = MX(t), L = (p: V3): V3 => [p[0] + m, p[1], p[2]];
  const nB = Math.round(10 * dim), nL = Math.round(9 * dim);
  return (
    <G>
      {/* talos subindo pelos rolos */}
      {[0, 1].map((k) => { const u = (t * 0.35 + k / 2) % 1, p = along([FEED0, CHOP], u); return <G key={`s${k}`} p={L(p)} r={[0, 0, Math.atan2(DIR[1], DIR[0])]}><Cyl rt={0.07} h={1.6} r={[0, 0, PI / 2]} c={CANE} seg={7} /></G>; })}
      {/* toletes: picador → câmara → elevador → carreta */}
      {Array.from({ length: nB }, (_, k) => <Billet key={`b${k}`} p={L(along(BILLET_PATH, (t * 0.11 + k / nB) % 1))} r={[0, 0, t + k]} s={0.85} />)}
      {/* folhas: câmara → extrator → boca → voo */}
      {Array.from({ length: nL }, (_, k) => { const u = (t * 0.5 + k / nL) % 1; return <Leaf key={`l${k}`} p={L(along(LEAF_IN, u))} t={t} k={k} />; })}
      {Array.from({ length: Math.round(14 * dim) }, (_, k) => {
        const per = 0.24, te = Math.floor(t / per - k) * per + (k % 3) * 0.05, age = t - te; if (age < 0 || age > 3.6) return null;
        const p = fly(te, age, -2.0 - rnd(k) * 0.8, 1.8 + rnd(k + 1) * 0.6, 0.6 + rnd(k + 2) * 1.2, 2.2);
        return p[1] < 0.05 ? null : <Leaf key={`f${k}`} p={p} t={t} k={k} />;
      })}
      {/* lascas: com o ventilador manso vão para o elevador; forte, uma em cada três sai voando com a palha */}
      {Array.from({ length: Math.round(9 * dim) }, (_, k) => {
        if (fastFan(t) && k % 3 === 0) {
          const per = 0.9, te = Math.floor(t / per - k / 3) * per + k * 0.07, age = t - te; if (age < 0 || age > 2.4) return null;
          const p = fly(te, age, -2.4, 1.2, 1.0 + rnd(k) * 0.6, 4.0);
          return p[1] < 0.06 ? null : <Chip key={`c${k}`} p={p} t={t} k={k} s={1.1} />;
        }
        return <Chip key={`c${k}`} p={L(along(BILLET_PATH, (t * 0.11 + (k + 0.5) / 9) % 1))} t={t} k={k} />;
      })}
    </G>
  );
};

/** o pé de cana destacado: em pé → cortado → puxado → picado → toletes na câmara → elevador → carreta; folhas pelo extrator */
const Highlighted: React.FC<{ t: number }> = ({ t }) => {
  if (hookOn(t) || t > T.forte + 0.2) return null;
  const hi = 0.9, m = MX(t);
  const cutAt = T.discos + 0.25;
  if (t < cutAt) return <G><Stalk p={[S0, 0, 0]} hi={1.4} ph={1.2} /><Cyl rt={0.55} h={0.04} p={[S0, 0.06, 0]} c={HI} seg={20} o={{ emissive: HI, ei: 1.2, opacity: 0.8 }} cast={false} /></G>;
  // distância percorrida pela base desde a entrada dos rolos
  const s = t < T.rolos ? 0 : t < T.picador ? LF * ease(t, T.rolos, T.picador) : LF + (STALK + 0.2) * prog(t, T.picador, T.toletes);
  const tilt = ease(t, cutAt, cutAt + 0.7);
  const nCut = Math.max(0, Math.min(7, Math.floor((s - LF) / 0.55)));
  const out: React.ReactNode[] = [];
  if (t < T.rolos) {
    // tomba para a frente, base entrando na boca dos rolos
    const base: V3 = [m + lerp(S0 - m, FEED0[0], tilt), lerp(0, FEED0[1], tilt), 0];
    out.push(<Stalk key="st" p={base} r={[0, 0, lerp(0, -1.05, tilt)]} hi={hi} ph={1.2} />);
  } else {
    const inside = Math.min(LF, s), base = along([FEED0, CHOP], inside / LF), tail = s - STALK;
    // trecho dentro dos rolos: da base até a boca (ou até o rabo, se já entrou todo)
    const a = tail > 0 ? along([FEED0, CHOP], Math.min(1, tail / LF)) : FEED0;
    if (s - Math.max(0, tail) > 0.05 && tail < LF) out.push(<Pipe key="in" a={[a[0] + m, a[1], 0]} b={[base[0] + m, base[1], 0]} rad={0.08} c={CANE} o={{ emissive: HI, ei: hi }} />);
    // trecho ainda fora (para cima e para a frente), com as folhas na ponta
    const outside = Math.max(0, -tail);
    if (outside > 0.05) {
      const tip: V3 = [FEED0[0] + m + outside * 0.85, FEED0[1] + outside * 0.5, 0];
      out.push(<Pipe key="out" a={[FEED0[0] + m, FEED0[1], 0]} b={tip} rad={0.08} c={CANE} o={{ emissive: HI, ei: hi }} />);
      [0, 1, 2].map((k) => out.push(<Box key={`lf${k}`} s={[1.3, 0.04, 0.16]} p={[tip[0] + 0.5, tip[1] + 0.1 * k, (k - 1) * 0.25]} r={[0.3 * k, 0.4 * (k - 1), 0.35]} c={LEAF} o={{ emissive: HI, ei: hi * 0.6 }} cast={false} />));
    }
  }
  // toletes já picados: saem do picador, caem na câmara, esperam; no «pesado» vão ao elevador e à carreta
  for (let k = 0; k < nCut; k++) {
    const tc = T.picador + ((k + 1) * 0.55 / (STALK + 0.2)) * (T.toletes - T.picador);
    const fall = ease(t, tc, tc + 0.6), rest: V3 = [-1.2 - 0.18 * k, 1.47, 0.5 - 0.17 * k];
    let p: V3 = [lerp(CHOP[0] - 0.4, rest[0], fall), lerp(CHOP[1], rest[1], fall) + 0.5 * Math.sin(PI * fall), rest[2] * fall];
    if (t > T.pesado) {
      const go = prog(t, T.pesado + 0.15 * k, T.carga + 0.8 + 0.15 * k);
      p = go < 0.25 ? [lerp(rest[0], ELB[0], go / 0.25), lerp(rest[1], ELB[1], go / 0.25), lerp(rest[2], 0, go / 0.25)] : along([ELB, ELT, [BIN[0] + 0.3 * k, 2.4, BIN[2]]], (go - 0.25) / 0.75);
    }
    out.push(<Billet key={`b${k}`} p={[p[0] + m, p[1], p[2]]} r={[0, 0.4 * k, 0]} hi={hi} />);
  }
  // as folhas do pé destacado: chegam à câmara junto com os toletes; no «leve» sobem pelo extrator e saem
  if (t > T.toletes) {
    for (let k = 0; k < 4; k++) {
      const rise = prog(t, T.leve + 0.2 * k, T.leve + 1.6 + 0.2 * k);
      let p: V3;
      if (rise <= 0) p = [-1.3 - 0.3 * k + 0.15 * Math.sin(t * 3 + k), 2.0 + 0.25 * Math.sin(t * 2.3 + k), 0.4 - 0.2 * k];
      else if (rise < 1) p = along(LEAF_IN.slice(1), rise);
      else { const te = T.leve + 1.6 + 0.2 * k, w = fly(te, t - te, -2.2, 1.8, 1.2, 2.2); if (w[1] < 0.05 || t - te > 3.5) continue; out.push(<Leaf key={`hl${k}`} p={w} t={t} k={k} hi={hi * 0.7} />); continue; }
      out.push(<Leaf key={`hl${k}`} p={[p[0] + m, p[1], p[2]]} t={t} k={k} hi={hi * 0.7} />);
    }
  }
  return <G>{out}</G>;
};

/** a lasca destacada: no gancho voa da boca até o chão; com o ventilador forte, a do pé destacado também sai voando */
const HookChip: React.FC<{ t: number }> = ({ t }) => {
  const cast: [number, number][] = [[0.35, 0], [T.lascas - 0.25, 1]];
  return (
    <G>
      {cast.map(([te, i]) => {
        const age = t - te; if (age < 0 || (i === 0 && t > T.segue) || (i === 1 && t > T.teste)) return null;
        let p = fly(te, age, -2.5, 1.2, 1.0, 4.0);
        if (p[1] < 0.09) { const tl = (1.2 + Math.sqrt(1.44 + 8 * EXIT[1])) / 4; p = fly(te, tl, -2.5, 1.2, 1.0, 4.0); p[1] = 0.09; }
        return <G key={i}><Chip p={p} t={p[1] <= 0.09 ? 0 : t} k={3} hi={2.2} s={2.8} /><Sph rad={0.55} p={p} c={HI} o={{ opacity: 0.28, emissive: HI, ei: 1.5, depthWrite: false }} cast={false} /></G>;
      })}
    </G>
  );
};

/** «não cabem inteiros no caminhão»: um talo de três metros atravessado na carreta */
const LongStalkInBin: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.naoCabem - 0.1, T.rolos)) return null;
  const s = pk(t, T.naoCabem, 0.45);
  return <G p={[MX(t) + BIN[0], 2.95, BIN[2]]} sc={Math.max(0.001, s)} r={[0, 0.25, 0.05]}><Stalk p={[-STALK * 0.75, 0, 0]} r={[0, 0, -PI / 2]} h={STALK * 1.5} hi={0.6} /></G>;
};
/** a carreta (transbordo) puxada pelo trator, ao lado da máquina, enchendo */
const Wagon: React.FC<{ t: number }> = ({ t }) => {
  const fill = lerp(0.35, 0.85, prog(t, 0, T.end));
  return (
    <G p={[MX(t) + BIN[0], 0, BIN[2]]}>
      <Box s={[5.2, 2.0, 2.6]} p={[0, 1.8, 0]} c="#2f6fb3" o={{ opacity: 0.92 }} />
      <Box s={[5.0, 1.8 * fill, 2.4]} p={[0, 0.9 + 0.9 * fill, 0]} c={CANE} cast={false} />
      {Array.from({ length: 18 }, (_, k) => <Billet key={k} p={[-2.2 + (k % 6) * 0.85, 0.85 + 1.8 * fill, -0.8 + Math.floor(k / 6) * 0.8]} r={[0, rnd(k) * 3, 0]} s={1.1} />)}
      {[-1.6, 1.6].map((x) => [-1.3, 1.3].map((z) => <Cyl key={`${x}${z}`} rt={0.55} h={0.4} p={[x, 0.55, z]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} />))}
      {/* trator na frente */}
      <G p={[4.4, 0, 0]}>
        <Box s={[2.4, 1.2, 1.6]} p={[0, 1.4, 0]} c="#d83a2e" />
        <Box s={[1.2, 1.2, 1.4]} p={[-0.4, 2.6, 0]} c="#bfe3ff" o={{ opacity: 0.6, depthWrite: false }} cast={false} />
        <Cyl rt={0.85} h={0.5} p={[-0.7, 0.85, 0.95]} r={[PI / 2, 0, 0]} c="#22262b" seg={14} /><Cyl rt={0.85} h={0.5} p={[-0.7, 0.85, -0.95]} r={[PI / 2, 0, 0]} c="#22262b" seg={14} />
        <Cyl rt={0.5} h={0.4} p={[0.9, 0.5, 0.9]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} /><Cyl rt={0.5} h={0.4} p={[0.9, 0.5, -0.9]} r={[PI / 2, 0, 0]} c="#22262b" seg={12} />
      </G>
    </G>
  );
};

// ---------------------------------------------------------------- o ensaio de Duartina: 800 × 1.100 rpm, lascas no chão
const useTextTex = (txt: string, col: string, bg: string) => useMemo(() => {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 160;
  const g = cv.getContext("2d")!; g.fillStyle = bg; g.fillRect(0, 0, 512, 160); g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = col; g.font = "bold 92px Arial, sans-serif"; g.fillText(txt, 256, 86);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}, [txt, col, bg]);
const Sign: React.FC<{ txt: string; p: V3; bg: string }> = ({ txt, p, bg }) => {
  const tex = useTextTex(txt, "#ffffff", bg);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.4 }), [tex]);
  return <mesh position={p} material={m}><planeGeometry args={[3.2, 1.0]} /></mesh>;
};
const Duartina: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.teste - 0.3, T.porIsso + 0.1)) return null;
  const a = ease(t, T.trezentos, T.trezentos + 1.2), b = ease(t, T.quinhentos, T.quinhentos + 1.2);
  return (
    <G p={DUART}>
      {[[-2.6, a, 33, "800 RPM", "#1f5fbf"], [2.6, b, 50, "1.100 RPM", "#b01818"]].map(([z, f, n, lab, bg]) => (
        <G key={lab as string} p={[0, 0, z as number]}>
          <Box s={[5.2, 0.12, 4.2]} p={[0, 0.06, 0]} c={STRAW} />
          {Array.from({ length: Math.round((n as number) * (f as number)) }, (_, k) => <Chip key={k} p={[-2.3 + rnd(k) * 4.6, 0.2 + (k % 4) * 0.02, -1.6 + rnd(k + 7) * 3.4]} t={0} k={k} s={1.7} hi={0.25} />)}
          <G r={[-0.9, 0, 0]} p={[0, 0.3, -2.05]}><Sign txt={lab as string} p={[0, 0, 0]} bg={bg as string} /></G>
        </G>
      ))}
    </G>
  );
};

/** olhando de perto, atrás da máquina: a palhada com lascas no meio */
const Closeup: React.FC<{ t: number }> = ({ t }) => {
  if (!between(t, T.porIsso - 0.2, T.voce)) return null;
  const k = ease(t, T.perto, T.perto + 0.8), x0 = MX(T.porIsso) - 9;
  return (
    <G>
      {Array.from({ length: 24 }, (_, i) => <Chip key={i} p={[x0 - 3 + rnd(i) * 6, 0.1, -1.2 + rnd(i + 4) * 3.4]} t={0} k={i} s={1.3} hi={0.9 * k * (0.6 + 0.4 * Math.sin(t * 5 + i))} />)}
      {Array.from({ length: 30 }, (_, i) => <Box key={`p${i}`} s={[1.0, 0.04, 0.16]} p={[x0 - 3.5 + rnd(i + 11) * 7, 0.07, -1.4 + rnd(i + 13) * 3.6]} r={[0, rnd(i) * PI, 0]} c={i % 2 ? STRAW : "#b48a3a"} cast={false} />)}
    </G>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => {
  const dim = between(t, T.discos, T.forte) ? 0.45 : 1; // enquanto a fala segue o pé destacado, menos coisa passando
  return (
    <>
      <Sky top="#3d8fe0" mid="#8ec9ff" low="#ffe6b8" />
      <Hills c={["#7fae4a", "#6e9e3e"]} z={-160} n={30} x0={-140} flat={0.6} />
      <Clouds t={t} n={7} y={32} />
      <Ground t={t} />
      <Field t={t} showHS={!hookOn(t) && t < T.discos + 0.25} />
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
