// Mundo do episódio «sauva» (Mundo em Peças, MEP34): a saúva corta folha e não come; o formigueiro é uma horta.
// NOITE, cor chapada e forte (Lucas, 03/12: «dopamina, não infantil»: formiga sem sorriso, mandíbula de serra, corte seco).
// PLANTA (x ≈ 1): a folha do gancho, cortada pela saúva. NINHO (x = 0): o chão em corte, face da frente em z = 0, com o
// monte de terra, o carreiro e as câmaras com a horta de fungo (branca). LUPA (x = 60, y = −30): a câmara de perto, a
// folha virando pasta e o fungo plantado. CABEÇA (x = 80, y = −30): a tanajura voando com a muda na boca.
// NINHO NOVO (x = 30): a tanajura cava, cospe a muda, cuida sozinha, fecha a entrada; nasce a primeira filha.
import React from "react";
import { Box, Cone, Cyl, G, Pipe, Sph, V3, clamp, ease, fract, lerp, outBack, prog, rnd } from "../../toy/kit";
import { Sky, Trees } from "../../toy/scenery";
import { T } from "./cues";

const PI = Math.PI;
const ANT = "#b8361b", ANT_D = "#7d200c", LEAF = "#2bd348", LEAF_D = "#169c32", FUN = "#fff1cf", FUN_D = "#efd9a6";
const SOIL = "#c9692c", SOIL_D = "#a5501d", CAV = "#4b210c", GRASS = "#1f7d34", MOUND = "#d9803f", PULP = "#5fae2a";
const GLOSS = { rough: 0.32 } as const;
/** voltas inteiras no vídeo todo: o último quadro repete o primeiro (o Short recomeça sozinho) */
const rate = (r: number) => Math.max(1, Math.round(r * T.end)) / T.end;

// ---------- caminhos ----------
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
/** rumo (yaw) e inclinação (pitch) de quem anda no caminho */
const head = (p: Path, u: number): [number, number] => {
  const a = along(p, Math.max(0, u - 0.004)), b = along(p, Math.min(1, u + 0.004)), dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  return [Math.atan2(-dz, dx), Math.atan2(dy, Math.hypot(dx, dz))];
};

// ---------- a formiga ----------
type AntP = { p: V3; yaw?: number; pitch?: number; s?: number; t: number; walk?: number; chew?: number; carry?: number; leaf?: number; queen?: boolean; wings?: number; flap?: number; ball?: number; vis?: boolean; c?: string };
/** saúva de corpo inteiro, cabeça em +x: cabeça grande de serra, espinhos no tórax, seis patas em tripé alternado */
export const Ant: React.FC<AntP> = ({ p, yaw = 0, pitch = 0, s = 1, t, walk = 0, chew = 0, carry = 0, leaf = 0.2, queen = false, wings = 0, flap = 0, ball = 0, vis = true, c = ANT }) => {
  if (!vis) return null;
  const ph = t * 16, w = clamp(walk), o = { ...GLOSS };
  const m = chew > 0 ? 0.32 * chew * Math.abs(Math.sin(t * 20)) : 0; // a mandíbula abre e fecha (serra)
  const hy = queen ? 0.1 : 0.085, ab = queen ? 0.14 : 0.082;
  const legs = [0.06, 0.03, 0].flatMap((x, i) => [1, -1].map((side) => {
    const tri = (i % 2 === 0) === side > 0 ? 0 : PI, sw = Math.sin(ph + tri) * 0.05 * w, lift = Math.max(0, Math.cos(ph + tri)) * 0.035 * w;
    const hip: V3 = [x, 0.075, side * 0.03], knee: V3 = [x + (i - 1) * 0.05 + sw * 0.5, 0.125 + lift, side * 0.12], foot: V3 = [x + (i - 1) * 0.11 + sw, 0.005 + lift * 0.4, side * 0.18];
    return [hip, knee, foot];
  }));
  const ant = (i: number) => Math.sin(t * 6 + i) * 0.08;
  return (
    <G p={p} r={[0, yaw, pitch]} sc={s}>
      {/* abdome (gáster), cintura e tórax com espinhos */}
      <Sph rad={ab} p={[queen ? -0.21 : -0.13, 0.085, 0]} sc={[1.3, 1, 1]} c={c} o={o} />
      <Sph rad={0.028} p={[-0.045, 0.075, 0]} c={ANT_D} o={o} />
      <Sph rad={queen ? 0.062 : 0.05} p={[0.025, 0.08, 0]} sc={[1.55, 0.95, 0.9]} c={c} o={o} />
      {[1, -1].map((sd) => <Cone key={sd} rad={0.012} h={0.05} seg={4} p={[0.035, 0.135, sd * 0.02]} r={[sd * -0.4, 0, 0.3]} c={ANT_D} />)}
      {/* cabeça em coração, olhos pequenos (sem sorriso), mandíbulas */}
      <G p={[0.135, hy, 0]}>
        <Sph rad={0.072} sc={[1, 0.92, 1.18]} c={c} o={o} />
        {[1, -1].map((sd) => <Sph key={sd} rad={0.03} p={[-0.035, 0.04, sd * 0.045]} c={c} o={o} />)}
        {[1, -1].map((sd) => <Sph key={"e" + sd} rad={0.012} p={[0.04, 0.022, sd * 0.058]} sc={[0.7, 1, 0.45]} c="#1c0b06" o={{ rough: 0.95 }} cast={false} />)}
        {[1, -1].map((sd) => (
          <G key={"m" + sd} p={[0.06, -0.025, sd * 0.03]} r={[0, sd * (0.35 + m + (ball > 0 ? 0.3 : 0)), 0]}>
            <Cone rad={0.019} h={0.075} seg={4} p={[0.035, 0, 0]} r={[0, 0, -PI / 2]} c={ANT_D} o={o} />
          </G>
        ))}
        {[1, -1].map((sd, i) => (
          <React.Fragment key={"a" + sd}>
            <Pipe a={[0.02, 0.05, sd * 0.03]} b={[0.02, 0.13, sd * (0.07 + ant(i))]} rad={0.007} c={ANT_D} cast={false} />
            <Pipe a={[0.02, 0.13, sd * (0.07 + ant(i))]} b={[0.11, 0.15 + ant(i + 2) * 0.3, sd * (0.1 + ant(i))]} rad={0.006} c={ANT_D} cast={false} />
          </React.Fragment>
        ))}
        {ball > 0 && <Sph rad={0.026 * ball} p={[0.1, -0.022, 0]} c={FUN} o={{ emissive: FUN, ei: 0.55 }} cast={false} />}
      </G>
      {legs.map(([a, b, f], i) => (
        <React.Fragment key={"l" + i}>
          <Pipe a={a} b={b} rad={0.009} c={ANT_D} cast={false} />
          <Pipe a={b} b={f} rad={0.007} c={ANT_D} cast={false} />
        </React.Fragment>
      ))}
      {/* o pedaço de folha erguido feito vela */}
      {carry > 0 && (
        <G p={[0.23, 0.07, 0]} r={[0, 0, 0.35]} sc={carry}>
          <Cyl rt={leaf} h={0.012} seg={18} ts={PI / 2} tl={PI} p={[-0.4 * leaf, 0, 0]} r={[PI / 2, 0, 0]} sc={[1, 1, 0.82]} c={LEAF} o={{ side: "double" }} />
        </G>
      )}
      {/* asas da tanajura: dobradas para trás ou batendo */}
      {wings > 0 && [1, -1].flatMap((sd) => [0, 1].map((k) => (
        <G key={"w" + sd + k} p={[0.03 - k * 0.03, 0.13, sd * 0.02]} r={[sd * (0.45 + flap * (0.3 + 0.6 * Math.sin(t * 24 + k))), sd * (0.3 + k * 0.25), 0]}>
          <Sph rad={0.26 - k * 0.05} p={[-0.24 + k * 0.03, 0, sd * 0.06]} sc={[1, 0.03, 0.3]} c="#e9f2ff" o={{ opacity: 0.55 * wings, depthWrite: false, rough: 0.2 }} cast={false} />
        </G>
      )))}
    </G>
  );
};

// ---------- a planta e a folha do gancho ----------
// A folha é dividida ao meio no comprimento (eixo x): a metade de trás fica; a da frente (virada para a câmera) é o pedaço.
// A saúva anda de frente para a ponta (+x), sobre a metade de trás, com a mandíbula na linha do meio: o risco claro do
// corte nasce curto na base e cresce para a frente saindo da mandíbula (crítico 1: de perfil, o corte em z não se via).
export const HL: V3 = [1.45, 1.62, -0.45]; // o meio da folha; a linha do corte corre em x por aqui (é o eixo da inclinação)
const W = 0.26, SX = 1.2, HS = 0.85, TILT = 0.5; // meia largura; alongamento; tamanho da saúva; folha inclinada para a câmera
const L0 = HL[0] - W * SX, L1 = HL[0] + W * SX; // base e ponta da folha
/** ponto do mundo → ponto dentro do grupo inclinado (gira em x em torno da linha y = HL.y, z = HL.z) */
const unTilt = (p: V3): V3 => { const dy = p[1] - HL[1], dz = p[2] - HL[2], c = Math.cos(-TILT), s = Math.sin(-TILT); return [p[0], HL[1] + dy * c - dz * s, HL[2] + dy * s + dz * c]; };
const STEM: V3 = [L0 - 0.02, 0, HL[2]];
/** quanto do corte já foi feito (0..1); no fim volta a 0 (a primeira filha começa a cortar) */
const cutK = (t: number) => (t < T.nenhum ? ease(t, 0.1, T.nenhum - 0.08) : 0);
const tipOn = (t: number) => t < T.nenhum || t >= T.sobe;
const MX = 0.2 * HS; // da cintura à ponta da mandíbula
const mandX = (k: number) => lerp(L0 + 0.12, L1 - 0.1, k);
const cutAt = (k: number): V3 => [mandX(k) - MX, HL[1] + 0.008, HL[2] - 0.03];
/** o fim: a filha sobe o caule e, num corte seco, já está na pose do 1º quadro (crítico 2: chegando andando, o abdome atravessava a folha) */
export const tCut = T.end - 0.65;
/** a saúva do gancho (e, no fim, a primeira filha chegando à mesma folha pelo caule) */
const IN: Path = [unTilt([STEM[0], 1.12, STEM[2] - 0.05]), unTilt([STEM[0], HL[1] - 0.27, STEM[2] - 0.05])]; // a cabeça para abaixo da folha (crítico 4: entrava na base dela)
export const hookAnt = (t: number): AntP & { vis: boolean } => {
  // serrando: cabeça baixa, a mandíbula encosta na folha (crítico 2: ficava ~80 px acima)
  if (t < T.nenhum) return { p: cutAt(cutK(t)), yaw: 0, pitch: -0.2, s: HS, t, chew: 1, walk: 0.45, vis: true };
  if (t < T.leva + 0.6) { const a = cutAt(1), up = ease(t, T.nenhum - 0.04, T.nenhum + 0.3); return { p: [a[0] - 0.05 * ease(t, T.nenhum + 0.3, T.leva), a[1], a[2]], yaw: 0, pitch: lerp(-0.2, 0.22, up), s: HS, t, walk: 0.3, vis: true }; }
  if (t < T.sobe) return { p: [0, -50, 0], t, vis: false };
  if (t >= tCut) return { p: cutAt(0), yaw: 0, pitch: -0.2, s: HS, t, chew: 1, walk: 0.45, vis: true };
  const u = prog(t, T.sobe, tCut - 0.05);
  const [yaw, pitch] = head(IN, u);
  return { p: along(IN, u), yaw, pitch, s: HS, t, walk: 1, vis: true };
};
const Plant: React.FC<{ t: number }> = ({ t }) => {
  const mx = mandX(cutK(t)), cl = mx - L0;
  return (
    <G>
      <Cyl rt={0.035} rb={0.05} h={HL[1]} p={[STEM[0], HL[1] / 2, STEM[2]]} c={LEAF_D} />
      {/* folhas de enfeite (para trás, longe da folha do gancho) */}
      {[[0.45, 0.6], [0.75, 2.2]].map(([y, a], i) => ( // só abaixo da subida (crítico 4: as de 1,1 e 1,3 atravessavam a cabeça da filha)
        <G key={i} p={[STEM[0], y, STEM[2]]} r={[0, a, 0.3]}>
          <Sph rad={0.36} p={[0.36, 0, 0]} sc={[1, 0.05, 0.45]} c={i % 2 ? LEAF_D : LEAF} />
        </G>
      ))}
      <G p={HL} r={[TILT, 0, 0]}><G p={[-HL[0], -HL[1], -HL[2]]}>
      {/* a folha do gancho: metade de trás (fica) e metade da frente (o pedaço) */}
      <Cyl rt={W} h={0.016} seg={24} ts={PI / 2} tl={PI} p={HL} sc={[SX, 1, 1]} c={LEAF} />
      {tipOn(t) && <Cyl rt={W} h={0.016} seg={24} ts={-PI / 2} tl={PI} p={HL} sc={[SX, 1, 1]} c={LEAF} />}
      {/* o pedaço solto: gira da folha para a boca e fica de pé sobre a cabeça, feito vela */}
      {t >= T.nenhum && t < T.leva + 0.6 && ((up: number, d: number) => (
        <G p={[lerp(HL[0], mandX(1) - 0.07 - d, up), lerp(HL[1] + 0.006, HL[1] + 0.11, up), lerp(HL[2], HL[2] - 0.03, up)]} r={[-PI / 2 * up, 0, 0.22 * up]} sc={lerp(1, 0.78, up)}>
          <Cyl rt={W} h={0.016} seg={24} ts={-PI / 2} tl={PI} sc={[SX, 1, 1]} c={LEAF} o={{ side: "double" }} />
        </G>
      ))(outBack(ease(t, T.nenhum - 0.04, T.nenhum + 0.3)), 0.05 * ease(t, T.nenhum + 0.3, T.leva))}
      {/* o risco do corte: borda clara recém-cortada, da base até a mandíbula */}
      {tipOn(t) && cl > 0.01 && <Box s={[cl, 0.02, 0.012]} p={[L0 + cl / 2, HL[1] + 0.003, HL[2]]} c="#e4ffb0" o={{ emissive: "#b8f070", ei: 0.35 }} cast={false} />}
      <Ant {...hookAnt(t)} />
      </G></G>
    </G>
  );
};

// ---------- o ninho em corte ----------
/** túnel cortado: faixa escura chapada na face (o cano redondo, de perto, parecia um poste) */
const Strip: React.FC<{ a: V3; b: V3; w: number }> = ({ a, b, w }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  return (
    <G>
      <Box s={[len, w, 0.03]} p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]} r={[0, 0, Math.atan2(dy, dx)]} c={CAV} cast={false} />
      {[a, b].map((q, i) => <Cyl key={i} rt={w / 2} h={0.03} seg={14} p={q} r={[PI / 2, 0, 0]} c={CAV} cast={false} />)}
    </G>
  );
};
type Ch = [number, number, number, number]; // x, y, rx, ry
export const CH: Ch[] = [[-0.35, -1.25, 0.55, 0.32], [0.95, -1.95, 0.58, 0.34], [-0.9, -2.75, 0.6, 0.36], [0.55, -3.65, 0.66, 0.4], [-0.55, -4.7, 0.62, 0.36]];
const TUN: [V3, V3][] = [[[-0.6, -0.05, 0.02], [-0.45, -0.95, 0.02]], [[-0.1, -1.35, 0.02], [0.6, -1.75, 0.02]], [[-0.55, -1.5, 0.02], [-0.85, -2.42, 0.02]], [[-0.6, -3.0, 0.02], [0.25, -3.35, 0.02]], [[1.05, -2.25, 0.02], [0.8, -3.28, 0.02]], [[0.3, -3.98, 0.02], [-0.3, -4.4, 0.02]]];
/** a horta (0 = cinza e murcha, 1 = branca e cheia) */
const horta = (t: number) => (t >= T.fome && t < T.porIsso ? 1 - ease(t, T.fome, T.fome + 0.35) : 1);
const Garden: React.FC<{ x: number; y: number; rx: number; ry: number; z?: number; g?: number; seed: number; n?: number }> = ({ x, y, rx, ry, z = 0.05, g = 1, seed, n = 16 }) => (
  <G>
    {Array.from({ length: Math.round(n / 2) }, (_, i) => <Sph key={"v" + i} rad={0.11 * Math.min(rx, 0.6) / 0.6} ws={8} hs={6} p={[x + rx * 0.8 * (rnd(seed + i + 90) * 2 - 1), y - ry * 0.55, z + 0.03]} c={i % 2 ? PULP : LEAF_D} cast={false} />)}
    {Array.from({ length: n }, (_, i) => {
      const a = rnd(seed + i) * 2 * PI, r = Math.sqrt(rnd(seed + i + 50)) * 0.8, px = x + Math.cos(a) * rx * r, py = y - ry * 0.25 + Math.sin(a) * ry * 0.6 * r;
      const c = g > 0.5 ? (i % 4 ? FUN : FUN_D) : "#857865";
      return <Sph key={i} rad={(0.07 + 0.07 * rnd(seed + i + 9)) * (0.55 + 0.45 * g) * Math.min(rx, 0.6) / 0.6} ws={8} hs={6} p={[px, py, z + 0.03 * rnd(seed + i + 3)]} c={c} o={{ emissive: c, ei: 0.25 * g }} cast={false} />;
    })}
  </G>
);
const Chamber: React.FC<{ c: Ch; g?: number; seed: number; k?: number; garden?: boolean }> = ({ c, g = 1, seed, k = 1, garden = true }) => (
  <G>
    <Sph rad={1} p={[c[0], c[1], -0.02]} sc={[c[2] * 1.08 * k, c[3] * 1.12 * k, 0.03]} c={SOIL_D} cast={false} />
    <Sph rad={1} p={[c[0], c[1], 0]} sc={[c[2] * k, c[3] * k, 0.035]} c={CAV} cast={false} />
    {garden && k > 0.6 && <Garden x={c[0]} y={c[1]} rx={c[2]} ry={c[3]} g={g} seed={seed} />}
  </G>
);
// o carreiro: da folha, pelo caule, pelo chão até o monte; depois, na face em corte, túnel abaixo até a 1ª câmara
const MOUNT: V3 = [-0.6, 0, -0.45];
const P2: V3 = [0.55, 0, -1.25];
const SURF: Path = [[P2[0] + 0.04, 1.0, P2[2] + 0.04], [P2[0] + 0.04, 0.07, P2[2] + 0.05], [0.2, 0.04, -0.75], [MOUNT[0] + 0.3, 0.16, MOUNT[2] + 0.05], [MOUNT[0], 0.34, MOUNT[2]]];
const Plant2: React.FC = () => (
  <G>
    <Cyl rt={0.03} rb={0.045} h={1.15} p={[P2[0], 0.575, P2[2]]} c={LEAF_D} />
    {[[0.45, 0.3], [0.7, 2.6], [0.95, -1.2], [1.12, 1.4]].map(([y, a], i) => <G key={i} p={[P2[0], y, P2[2]]} r={[0, a, 0.3]}><Sph rad={0.3} p={[0.3, 0, 0]} sc={[1, 0.05, 0.45]} c={i % 2 ? LEAF_D : LEAF} /></G>)}
  </G>
);
const DOWN: Path = [[-0.6, -0.16, 0.09], [-0.6, -0.5, 0.09], [-0.45, -0.95, 0.09], [-0.25, -1.35, 0.09]];
const Trail: React.FC<{ t: number; p: Path; n: number; speed: number; off: number }> = ({ t, p, n, speed, off }) => (
  <G>
    {Array.from({ length: n }, (_, i) => {
      const u = fract(i / n + t * rate(speed) + off), [yaw, pitch] = head(p, u);
      const edge = Math.min(1, u / 0.06, (1 - u) / 0.06); // nas pontas do caminho ela cresce/encolhe: o recomeço não salta (crítico 5)
      return <Ant key={i} p={along(p, u)} yaw={yaw} pitch={pitch} s={0.8 * edge} t={t + i * 0.37} walk={1} carry={1} vis={edge > 0.02} />;
    })}
  </G>
);
const Nest: React.FC<{ t: number }> = ({ t }) => {
  const g = horta(t), still = t >= T.fome && t < T.porIsso; // com fome, o formigueiro para
  const tt = still ? T.fome : t;
  return (
    <G>
      <Box s={[12, 7, 6]} p={[0, -3.5, -3]} c={SOIL} />
      {Array.from({ length: 40 }, (_, i) => <Sph key={i} rad={0.03 + 0.05 * rnd(i + 7)} ws={6} hs={4} p={[-5 + 10 * rnd(i + 1), -0.3 - 6 * rnd(i + 2), 0.01]} sc={[1, 0.7, 0.4]} c={SOIL_D} cast={false} />)}
      <Box s={[40, 0.1, 24]} p={[0, -0.02, -12]} c={GRASS} recv={false} />
      {TUN.map(([a, b], i) => <Strip key={i} a={a} b={b} w={0.2} />)}
      {CH.map((c, i) => <Chamber key={i} c={c} g={g} seed={i * 31 + 5} />)}
      <Cone rad={0.75} h={0.42} seg={14} p={[MOUNT[0], 0.21, MOUNT[2]]} c={MOUND} />
      <Cyl rt={0.07} h={0.02} p={[MOUNT[0], 0.42, MOUNT[2]]} c={CAV} cast={false} />
      <Plant2 />
      <Trail t={tt} p={SURF} n={9} speed={1 / 9} off={0} />
      <Trail t={tt} p={DOWN} n={4} speed={1 / 5} off={0.3} />
      {/* operárias nas câmaras, cuidando da horta */}
      {CH.slice(0, 4).map((c, i) => (i === 1
        ? <Ant key={i} p={[c[0] + 0.24, c[1] - c[3] * 0.45, 0.2]} yaw={PI} s={0.55} t={tt} walk={0} chew={still ? 0 : 1} />
        : <Ant key={i} p={[c[0] + 0.25 * Math.sin(tt * 0.9 + i), c[1] - c[3] * 0.55, 0.14]} yaw={Math.cos(tt * 0.9 + i) > 0 ? 0 : PI} s={0.55} t={tt + i} walk={0.6} chew={0.4} />))}
    </G>
  );
};

// ---------- a lupa: a folha vira pasta e o fungo é plantado ----------
export const LC: V3 = [60, -30, 0];
/** onde a formiga encosta a bolinha: nasce ali o 1º tufo (crítico 3: o tufo nascia longe e ninguém plantava) */
const PLANT0: V3 = [0.17, 0.16, 0.12];
const pulpN = (t: number) => Math.round(13 * ease(t, T.mastigam, T.pasta + 0.5));
const Lupa: React.FC<{ t: number }> = ({ t }) => {
  const shrink = 1 - 0.75 * ease(t, T.mastigam, T.pasta + 0.4), sprout = (i: number) => outBack(ease(t, T.fungo + 0.05 + i * 0.12, T.fungo + 0.45 + i * 0.12));
  const chewers: [number, number][] = [[-0.62, 0.15], [0.6, -0.1], [0.05, -0.55]];
  return (
    <G p={LC}>
      <Sph rad={3.2} p={[0, 0.6, -0.4]} c="#8a4a22" o={{ side: "back" }} cast={false} />
      <Box s={[14, 14, 1]} p={[0, 2, -2.6]} c="#8a4a22" />
      <Box s={[14, 1, 8]} p={[0, -0.5, 0]} c="#9c5627" />
      <Sph rad={1} p={[0, 1.5, -2.0]} sc={[4.2, 3, 0.4]} c="#6b3416" cast={false} />
      {/* o pedaço de folha que chegou, encolhendo enquanto vira pasta */}
      {t >= T.la + 0.3 && <Cyl rt={0.55 * shrink} h={0.02} seg={18} ts={PI / 2} tl={PI} p={[0.05, lerp(0.3, 0.02, ease(t, T.la + 0.3, T.la + 0.48)), 0]} r={[lerp(-1.2, 0, ease(t, T.la + 0.3, T.la + 0.48)), 0, 0]} c={LEAF} />}
      {Array.from({ length: pulpN(t) * 2 }, (_, i) => <Sph key={i} rad={0.055 + 0.03 * rnd(i + 3)} ws={8} hs={6} p={[-0.28 + 0.56 * rnd(i + 11), 0.05 + 0.06 * rnd(i + 5), -0.2 + 0.4 * rnd(i + 17)]} c={i % 3 ? PULP : LEAF_D} cast={false} />)}
      {/* os tufos brancos do fungo, plantados em cima da pasta */}
      {Array.from({ length: 9 }, (_, i) => { const s = sprout(i); return s > 0.01 && <Sph key={"f" + i} rad={0.075 * s} ws={8} hs={6} p={i === 0 ? PLANT0 : [-0.26 + 0.52 * rnd(i + 21), 0.15 + 0.04 * rnd(i + 2), -0.18 + 0.36 * rnd(i + 27)]} c={FUN} o={{ emissive: FUN, ei: 0.35 }} cast={false} />; })}
      <Ant p={[lerp(0.35, 2.6, ease(t, T.la + 0.35, T.plantam)), 0, -0.1]} yaw={0} s={2.3} t={t} walk={t < T.la + 0.3 ? 0.3 : 1} carry={t < T.la + 0.3 ? 1 : 0} leaf={0.24} vis={t < T.plantam} />
      {chewers.map(([x, z], i) => <Ant key={i} p={[x * 0.85, 0, z * 0.85]} yaw={Math.atan2(z, -x)} s={1.05} t={t + i * 0.4} chew={t >= T.mastigam && t < T.fungo ? 1 : 0.2} walk={t < T.mastigam ? 0.6 : 0} />)}
      {/* a que planta o tufo: chega com a bolinha branca na boca */}
      <Ant p={[lerp(0.95, 0.42, ease(t, T.plantam - 0.05, T.fungo)), 0, 0.14]} yaw={PI} s={1.05} t={t} walk={t < T.fungo ? 1 : 0} chew={t >= T.fungo ? 0.6 : 0} ball={t < T.fungo + 0.05 ? 1.4 : 0} vis={t >= T.plantam - 0.05} />
    </G>
  );
};

// ---------- a tanajura: sai do monte voando, com a muda na boca ----------
export const QUEEN_FLY = (t: number): V3 => { const u = ease(t, T.voando - 0.15, T.boca + 0.2), out = ease(t, T.porIsso, T.porIsso + 0.4); return [MOUNT[0] + 0.5 * u, 0.46 - 0.3 * (1 - out) + 2.6 * u, MOUNT[2] + 0.2 * u]; };
const Queen: React.FC<{ t: number }> = ({ t }) => (
  <Ant p={QUEEN_FLY(t)} yaw={-0.4} pitch={0.25 * ease(t, T.voando - 0.35, T.voando)} s={1.7} t={t} queen wings={1} flap={t >= T.voando - 0.3 ? 1 : 0.05} walk={t < T.voando - 0.15 ? 0.3 : 0} ball={1} vis={t >= T.porIsso && t < T.cava} />
);
export const QH: V3 = [80, -30, 0];
const Stars: React.FC = () => (
  <G>{Array.from({ length: 60 }, (_, i) => { const a = rnd(i + 1) * 2 * PI, e = 0.15 + rnd(i + 2) * 1.1; return <Sph key={i} rad={0.5 + rnd(i + 3)} ws={4} hs={3} p={[Math.cos(a) * Math.cos(e) * 300, Math.sin(e) * 300 - 30, Math.sin(a) * Math.cos(e) * 300]} c="#ffffff" o={{ emissive: "#ffffff", ei: 1 }} cast={false} />; })}</G>
);
const QueenHead: React.FC<{ t: number }> = ({ t }) => (
  <G p={QH}><Ant p={[0, 0, 0]} yaw={-0.35} s={5} t={t} queen wings={1} flap={0.25} ball={1.2} /></G>
);

// ---------- o ninho novo: cava, cospe a muda, cuida sozinha, fecha; nasce a primeira filha ----------
export const NS: V3 = [30, 0, 0];
const NC: Ch = [0, -1.25, 0.45, 0.3];
const dig = (t: number) => ease(t, T.cava + 0.2, T.cospe - 0.1);
const NewNest: React.FC<{ t: number }> = ({ t }) => {
  const d = dig(t), sh: Path = [[0.15, 0.04, 0.12], [0.05, -0.45, 0.12], [-0.02, -0.9, 0.12], [-0.12, -1.2, 0.12]];
  const qu = Math.min(d, 0.97), [qy, qp] = head(sh, qu), land = ease(t, T.cava - 0.3, T.cava + 0.15);
  const spit = T.cospe + 0.25, grow = t >= spit + 0.15 ? 0.15 + 0.85 * ease(t, spit + 0.15, T.filha) : 0, plug = ease(t, T.fechada - 0.05, T.fechada + 0.25);
  const born = ease(t, T.filha + 0.1, T.filha + 0.9);
  const care = t >= T.cuida ? 0.06 * Math.sin((t - T.cuida) * 5) : 0; // cuidando: vai e vem na horta
  const inCh = t >= T.cospe - 0.3, // ela entra na câmara no corte seco de T.cospe − 0,3 (o giro de um quadro ficava à vista)
    QP: V3 = t < T.cava + 0.2 ? [0.35, 0.05 + 1.2 * (1 - land), 0.12] : inCh ? [NC[0] - 0.12 + care, NC[1] - 0.2, 0.13] : along(sh, qu);
  const fall = ease(t, T.cava + 0.2, T.cava + 0.45); // as asas caem do corpo ao chão em 0,25 s
  return (
    <G p={NS}>
      <Box s={[12, 7, 6]} p={[0, -3.5, -3]} c={SOIL} />
      {Array.from({ length: 30 }, (_, i) => <Sph key={i} rad={0.03 + 0.05 * rnd(i + 70)} ws={6} hs={4} p={[-5 + 10 * rnd(i + 71), -0.3 - 6 * rnd(i + 72), 0.01]} sc={[1, 0.7, 0.4]} c={SOIL_D} cast={false} />)}
      <Box s={[12, 0.1, 6]} p={[0, -0.02, -3]} c={GRASS} recv={false} />
      {d > 0.02 && <Strip a={[0.12, -0.04, 0.02]} b={(([x, y]) => [x, y, 0.02] as V3)(along(sh, Math.min(d + 0.06, 0.82)))} w={0.24} />}
      {d > 0.6 && <Chamber c={NC} seed={900} k={ease(t, T.cava + 0.6, T.cospe - 0.35)} garden={false} />}
      {grow > 0 && <Garden x={NC[0] + 0.2} y={NC[1] - 0.05 + 0.1 * grow} rx={0.26 * grow} ry={0.2 * grow} seed={777} n={8} z={0.1} />}
      {t >= T.fechada + 0.5 && [0, 1, 2].map((i) => <Sph key={i} rad={0.035} p={[0.05 + i * 0.07, NC[1] - 0.23, 0.16]} sc={[1.4, 1, 1]} c="#fffaf0" cast={false} />)}
      {/* fechada: terra clara tampa o túnel logo acima da câmara (a boca lá em cima ficava fora do quadro) */}
      {plug > 0 && <Box s={[0.3, 0.2, 0.05]} p={[-0.01, -0.8 + 0.3 * (1 - plug), 0.05]} c={MOUND} cast={false} />}
      {/* as asas caídas na superfície */}
      {t >= T.cava + 0.2 && [0, 1].map((i) => <Sph key={i} rad={0.4} p={[lerp(0.35, 0.9 + i * 0.35, fall), lerp(0.25, 0.03, fall), 0.1 - i * 0.12]} r={[0, 0.4 + i, (1 - fall) * 0.8]} sc={[1, 0.03, 0.3]} c="#e9f2ff" o={{ opacity: 0.55, depthWrite: false }} cast={false} />)}
      <Ant p={QP} yaw={t < T.cava + 0.2 ? PI : inCh ? 0 : qy} pitch={t < T.cava + 0.2 || inCh ? 0 : qp * ease(t, T.cava + 0.2, T.cava + 0.45)} s={1.05} t={t} queen wings={t < T.cava + 0.2 ? 1 : 0} flap={t < T.cava ? 1 : 0} walk={t < T.cospe ? 1 : t >= T.cuida ? 0.4 : 0.15} chew={t >= T.cuida ? 0.6 : 0} ball={t < spit ? 1 : 0} vis={t >= T.cava - 0.4} />
      {/* a muda caindo da boca para o chão da câmara */}
      {t >= spit && t < spit + 0.15 && <Sph rad={0.03} p={[lerp(NC[0] + 0.03, NC[0] + 0.2, (t - spit) / 0.15), lerp(NC[1] - 0.15, NC[1] - 0.05, (t - spit) / 0.15), 0.16]} c={FUN} o={{ emissive: FUN, ei: 0.55 }} cast={false} />}
      {born > 0.01 && <Ant p={[0.3, NC[1] - 0.22, 0.17]} yaw={PI * 0.1} s={0.45 * born} t={t} walk={0.4} />}
    </G>
  );
};

const moonOn = (t: number) => t < T.leva || t >= T.sobe;
export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Sky top="#05091c" mid="#0f1c45" low="#22346b" />
    <Stars />
    <mesh position={[-0.4, 15, -110]} visible={moonOn(t)}><sphereGeometry args={[10, 32, 20]} /><meshBasicMaterial color="#fff4cf" fog={false} /></mesh>
    <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.06, -225]}><planeGeometry args={[900, 450]} /><meshStandardMaterial color="#123f22" /></mesh>
    <Trees spots={[[-5, 0, -6], [4.5, 0, -7], [-2.5, 0, -9], [7.5, 0, -4]]} c={["#14512a", "#1d6a35"]} />
    <Plant t={t} />
    <Nest t={t} />
    <Queen t={t} />
    <Lupa t={t} />
    <QueenHead t={t} />
    <NewNest t={t} />
  </>
);
