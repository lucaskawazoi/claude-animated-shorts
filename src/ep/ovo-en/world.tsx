// Mundo do episódio «ovo» (Mundo em Peças): toda noite a galinha desmancha um pouco de um osso de reserva para a casca.
// Galinheiro na origem: poleiro, comedouro, janela com lua (noite) ou sol (manhã). A galinha vermelha fica transparente quando
// a fala entra no corpo: os ossos da perna (o oco cheio de grãos dourados = a reserva), o tubo do ovo (rosa) com o ovo na parte
// da casca e os grãos de cálcio (1 em 3 sai do osso, 2 da barriga). Longe: a esteira do tubo esticado com a barra do tempo
// (x = 40) e a mesa dos dois ovos quebrados (x = 80). Fatos: videos/mep-shorts/e24-ovo/FONTES.md.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cone, Cyl, G, MatOpts, Pipe, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog } from "../../toy/kit";
import { T } from "./cues";

const PI = Math.PI;
export const BELT: V3 = [40, 0, 0], TABLE: V3 = [80, 0, 0];
export const PERCH_Y = 1.3, YAW = -0.5; // a galinha olha para a frente e para a câmera (três quartos)
const CY = Math.cos(YAW), SY = Math.sin(YAW);
/** ponto do corpo da galinha (pés na origem dela) no mundo */
export const henW = (l: V3, base: V3): V3 => [l[0] * CY + l[2] * SY + base[0], l[1] + base[1], -l[0] * SY + l[2] * CY + base[2]];
export const PERCHED: V3 = [0, PERCH_Y, 0], STANDING: V3 = [0.9, 0, 1.2];
export const FEEDER: V3 = henW([1.95, 0, 0], STANDING); // na altura do bico quando ela se curva
const RED = "#b4532a", RED_D = "#8a3a19", TAIL = "#4a2412", COMB = "#e0302a", BEAK = "#f2b636", BONE = "#ddd0b6", GOLD = "#ffc93a";
const PINK = "#ef8fa5", CAL = "#ffffff", BROWN = "#b8743f", INNER = "#f2e8da", WOOD = "#9a6838", WOOD_D = "#6e4826", STRAW = "#e2c071";
const q = (x: number, n = 20) => Math.round(x * n) / n; // ponytail: opacidade/cor em degraus para o cache de materiais não crescer
const inW = (t: number, a: number, b: number) => t >= a && t < b;
const fade = (t: number, a: number, b: number, d = 0.3) => clamp(Math.min((t - a) / d, (b - t) / d));
const mix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), q(clamp(u), 10)).getHexString();
const tr = (k: number, o: MatOpts = {}): MatOpts => (k < 1 ? { ...o, opacity: q(k), depthWrite: false } : o);

/** manhã: só no plano da ração */
export const isDay = (t: number) => inW(t, T.manha, T.muito);
/** quanto a galinha está transparente (o plano da noite vista de fora mostra ela inteira, dormindo) */
const xray = (t: number) => (inW(t, T.noite - 0.05, T.empresta) ? 0 : 1);
/** quanto do oco do osso está cheio: esvazia à noite, enche de novo de manhã */
const fill = (t: number) => (t < T.manha ? 1 - 0.6 * ease(t, T.empresta, T.manha) : 0.4 + 0.6 * ease(t, T.manha + 0.4, T.muito - 0.2));
/** grãos grudados na casca do ovo (um em cada três dourado): 6 no 1º quadro, 18 depois da noite; no laço, 6 de novo */
const specksAt = (t: number) => (t >= T.amanha ? 6 : Math.round(6 + 12 * ease(t, T.empresta, T.manha)));
/** a cor: a última camada cresce marrom */
const brownK = (t: number) => (t >= T.amanha ? 0 : ease(t, T.cor + 0.3, T.cor + 1.4));

// ---------------- coordenadas do corpo (em relação ao centro do corpo da galinha) ----------------
const HIP: V3 = [0.05, -0.22, 0.32], KNEE: V3 = [0.5, -0.58, 0.32], HOCK: V3 = [0.15, -0.84, 0.32];
const EGG: V3 = [-0.82, 0.3, 0]; // o ovo na parte da casca, alto e para trás: na tela fica ~220 px do quadril (colado nele, parecia a cabeça do fêmur)
/** o ovo no mundo (galinha no poleiro, dormindo): alvo da câmera no «seu ovo» e no close da cor */
export const EGG_W: V3 = henW([EGG[0], 0.85 + EGG[1], EGG[2]], PERCHED);
const GUT: V3 = [0.42, -0.08, -0.1];
const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
const FROM_BONE = curve([[0.28, -0.4, 0.32], [0.12, -0.26, 0.48], [-0.28, -0.1, 0.34], EGG]); // pela frente do quadril (não some atrás da junta)
const FROM_GUT = curve([GUT, [0.12, 0.02, -0.06], [-0.28, -0.04, -0.02], EGG]);
const REFILL = curve([[0.95, 0.42, 0], [0.62, 0.12, -0.05], GUT, [0.42, -0.32, 0.22], [0.28, -0.4, 0.32]]);
/** a barriga: um tubinho enrolado em volta de GUT (não pode parecer um ovo) */
const GUTS = curve(Array.from({ length: 13 }, (_, i): V3 => { const a = (i / 12) * 4 * Math.PI; return [GUT[0] + 0.13 * Math.cos(a), GUT[1] + 0.07 * Math.sin(a * 0.5) - 0.02 * i / 12, GUT[2] + 0.13 * Math.sin(a)]; }));
const TUBE = curve([[0.48, 0.3, -0.18], [0.12, 0.36, -0.12], [-0.28, 0.3, -0.06], EGG, [-1.18, 0.02, 0]]); // a saída vai para trás (descendo, parecia o cabo de um cogumelo)

/** grãos andando por um caminho: n grãos, velocidade v, cor c */
const Grains: React.FC<{ path: THREE.CatmullRomCurve3; t: number; n: number; v: number; c: string; k: number; seed: number; r?: number; c2?: string }> = ({ path, t, n, v, c, k, seed, r = 0.03, c2 }) => {
  if (k <= 0.02) return null;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const vv = Math.round(v * T.end) / T.end, u = fract(t * vv + i / n + seed), p = path.getPoint(u), s = r * Math.min(1, u * 8, (1 - u) * 8); // voltas inteiras no vídeo: o último quadro casa com o 1º
        const cc = c2 && u > 0.8 ? c2 : c;
        return <Sph key={i} rad={Math.max(0.004, s)} ws={6} hs={4} p={[p.x, p.y, p.z]} c={cc} o={{ emissive: cc, ei: 0.7, ...tr(k) }} cast={false} />;
      })}
    </>
  );
};

/** um osso: casca branca (o que segura) e, dentro do oco, grãos dourados (a reserva) até a altura `fill` */
/** res (0..1): em «um osso de reserva» a parede some quase toda e a reserva acende e cresce (antes, a parede cinza deixava os grãos oliva) */
const Bone: React.FC<{ a: V3; b: V3; k: number; glow: number; fillK: number; res: number }> = ({ a, b, k, glow, fillK, res }) => {
  const n = 12, outer = tr(k * (glow > 0 ? lerp(0.5, 0.14, res) : 0.42)); // parede transparente: através dela os grãos lêem dourados
  return (
    <>
      <Pipe a={a} b={b} rad={0.1} c={glow > 0 ? "#c9c2b4" : BONE} o={outer} cast={false} />
      <Sph rad={0.12} p={a} c={BONE} o={tr(k * 0.6)} cast={false} />
      <Sph rad={0.12} p={b} c={BONE} o={tr(k * 0.6)} cast={false} />
      {Array.from({ length: n }, (_, i) => {
        if (i / n > fillK) return null;
        const u = (i + 0.5) / n, w = [(i * 37) % 5, (i * 11) % 7].map((x) => (x / 6 - 0.4) * 0.07);
        return <Sph key={i} rad={0.034 * (1 + 0.3 * res)} ws={6} hs={4} p={[lerp(a[0], b[0], u) + w[0], lerp(a[1], b[1], u) + w[1], lerp(a[2], b[2], u) + 0.01]} c={GOLD} o={{ emissive: GOLD, ei: q(0.55 + 0.35 * glow + 0.25 * res, 10), ...tr(k) }} cast={false} />; // brilho moderado: forte demais o dourado estourava para verde-limão
      })}
    </>
  );
};

/** o ovo deitado (ponta larga para trás): forma de ovo de verdade (torno, uma ponta mais larga), branco vivo (o osso é bege),
 *  grãos grudados na casca (um em cada três dourado) e a última camada, marrom, crescendo por fora */
const EA = 0.31, EB = 0.22, eggR = (th: number) => EB * Math.sin(th) * (1 + 0.16 * Math.cos(th)); // eixo y do torno: y = -EA·cos(th)
const Egg: React.FC<{ p: V3; specks: number; brown: number; k?: number }> = ({ p, specks, brown, k = 1 }) => {
  const geo = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const th = (PI * i) / 24; return new THREE.Vector2(Math.max(0.0001, eggR(th)), -EA * Math.cos(th)); }), 28), []);
  return (
    <G p={p} r={[0, 0, -PI / 2]}>
      <mesh geometry={geo} material={mat(CAL, tr(k, { rough: 0.5, emissive: "#ffffff", ei: 0.3 }))} />
      {Array.from({ length: specks }, (_, i) => {
        const th = 0.5 + (((i * 7) % 10) / 10) * 2.1, ang = i * 2.4, rr = eggR(th) + 0.006;
        return <Sph key={i} rad={0.026} ws={6} hs={4} p={[rr * Math.cos(ang), -EA * Math.cos(th), rr * Math.sin(ang)]} c={i % 3 === 0 ? GOLD : CAL} o={{ emissive: i % 3 === 0 ? GOLD : "#ffffff", ei: 0.6, ...tr(k * (1 - brown)) }} cast={false} />;
      })}
      {brown > 0 ? <mesh geometry={geo} scale={1 + 0.05 * brown} material={mat(BROWN, tr(k * brown, { rough: 0.6 }))} /> : null}
    </G>
  );
};

const Hen: React.FC<{ t: number; p: V3; stand: number; sleep: boolean; xr: number; peck: number; flow: number; refill: number; glow: number; res: number }> = ({ t, p, stand, sleep, xr, peck, flow, refill, glow, res }) => {
  // no raio-x as penas clareiam e quase somem: o que conta é o que está dentro
  const B = lerp(0.85, 1.45, stand), deep = inW(t, T.cor, T.quebra) ? 0.3 : 1; // no close do ovo, as penas quase somem
  const RX = mix(RED, "#f3c9ab", 0.55 * xr), feather = xr > 0 ? tr((1 - 0.6 * xr) * deep) : {}, wing = xr > 0 ? tr((1 - 0.72 * xr) * deep) : {}; // a silhueta continua de galinha
  const tube = useMemo(() => new THREE.TubeGeometry(TUBE, 48, 0.07, 8, false), []), guts = useMemo(() => new THREE.TubeGeometry(GUTS, 64, 0.035, 8, false), []);
  const bob = peck > 0 ? 0.22 * Math.max(0, Math.sin(t * 8)) : 0, fk = fill(t);
  return (
    <G p={p} r={[0, YAW, 0]}>
      {/* pernas (canela amarela) só aparecem em pé */}
      {stand > 0.05 ? [0.32, -0.32].map((z) => <Pipe key={z} a={[0.15, B - 0.84, z]} b={[0.15, 0.02, z]} rad={0.045} c={BEAK} />) : null}
      <G p={[0, B, 0]} r={[0, 0, -0.42 * peck]}>
        <Sph rad={1} ws={24} hs={16} sc={[1.2, 0.9, 0.8]} c={RX} o={feather} cast={xr < 0.5} />
        <Sph rad={0.55} sc={[0.62, 1.1, 0.36]} p={[-1.12, 0.58, 0]} r={[0, 0, 0.55]} c={xr > 0 ? mix(TAIL, "#e9c3a8", 0.6) : TAIL} o={feather} cast={xr < 0.5} />
        <Sph rad={0.75} sc={[1.1, 0.6, 0.25]} p={[-0.12, 0.02, 0.72]} r={[0, 0, 0.12]} c={xr > 0 ? RX : RED_D} o={wing} cast={false} />
        <Sph rad={0.45} sc={[0.8, 1.1, 0.8]} p={[0.86, 0.58, 0]} c={RX} o={feather} cast={xr < 0.5} />
        <G p={[1.05, 0.95 - bob, 0]}>
          <Sph rad={0.42} c={RED} o={feather} />
          {[0, 1, 2].map((i) => <Sph key={i} rad={0.12} p={[-0.12 + i * 0.13, 0.42 - Math.abs(i - 1) * 0.05, 0]} c={COMB} />)}
          <Sph rad={0.1} sc={[0.7, 1.3, 0.6]} p={[0.32, -0.26, 0]} c={COMB} />
          <Cone rad={0.1} h={0.3} seg={8} p={[0.47, -0.04, 0]} r={[0, 0, -PI / 2]} c={BEAK} />
          {sleep ? <Box s={[0.15, 0.025, 0.02]} p={[0.2, 0.08, 0.37]} c="#2a1a10" cast={false} /> : <Sph rad={0.06} p={[0.2, 0.08, 0.36]} c="#151515" cast={false} />}
        </G>
        {xr > 0.02 ? (
          <>
            {/* o tubo do ovo, a gema esperando no começo e o ovo na parte da casca */}
            <mesh geometry={tube} material={mat(PINK, tr(0.55 * xr))} />
            {[0, 1, 2, 3, 4].map((i) => <Sph key={i} rad={0.05 + 0.015 * i} p={[0.52 + 0.06 * Math.cos(i * 1.7), 0.32 + 0.06 * Math.sin(i * 2.3), -0.22]} c="#e8862a" o={tr(xr)} cast={false} />)}
            <Egg p={EGG} specks={specksAt(t)} brown={brownK(t)} k={xr} />
            <mesh geometry={guts} material={mat("#e07f86", tr(0.6 * xr))} />
            <Bone a={HIP} b={KNEE} k={xr} glow={glow} fillK={fk} res={res} />
            <Bone a={KNEE} b={HOCK} k={xr} glow={glow} fillK={fk} res={res} />
            <Grains path={FROM_BONE} t={t} n={6} v={0.45} c={GOLD} k={flow * xr} seed={0.1} r={0.042} />
            <Grains path={FROM_GUT} t={t} n={12} v={0.45} c={CAL} k={flow * xr} seed={0.37} />
            <Grains path={REFILL} t={t} n={14} v={0.4} c={CAL} c2={GOLD} k={refill * xr} seed={0.2} r={0.034} />
          </>
        ) : null}
      </G>
    </G>
  );
};

const Coop: React.FC<{ t: number }> = ({ t }) => {
  const d = isDay(t);
  return (
    <>
      <Box s={[16, 0.2, 10]} p={[0, -0.1, 0]} c={STRAW} cast={false} />
      <Box s={[16, 7, 0.2]} p={[0, 3.5, -3.2]} c={WOOD} cast={false} />
      {Array.from({ length: 13 }, (_, i) => <Box key={i} s={[16, 0.04, 0.03]} p={[0, 0.5 + i * 0.5, -3.08]} c={WOOD_D} cast={false} />)}
      <Box s={[0.2, 7, 10]} p={[-7.5, 3.5, 0]} c={WOOD_D} cast={false} />
      {/* janela: lua de noite, sol de manhã */}
      <Box s={[2.1, 1.8, 0.14]} p={[3.0, 3.9, -3.06]} c={WOOD_D} cast={false} />
      <Box s={[1.8, 1.5, 0.05]} p={[3.0, 3.9, -2.98]} c={d ? "#a9dcff" : "#17243f"} o={{ emissive: d ? "#a9dcff" : "#17243f", ei: 0.6 }} cast={false} />
      <Sph rad={0.3} p={[3.45, 4.2, -2.92]} c={d ? "#ffd54a" : "#fff3c4"} o={{ emissive: d ? "#ffd54a" : "#fff3c4", ei: 1.1 }} cast={false} />
      <Box s={[0.08, 1.5, 0.08]} p={[3.0, 3.9, -2.92]} c={WOOD_D} cast={false} />
      <Box s={[1.8, 0.08, 0.08]} p={[3.0, 3.9, -2.92]} c={WOOD_D} cast={false} />
      <Box s={[1.5, 1.3, 0.14]} p={[-1.4, 4.0, -3.06]} c={WOOD_D} cast={false} />
      <Box s={[1.25, 1.05, 0.05]} p={[-1.4, 4.0, -2.98]} c={d ? "#a9dcff" : "#17243f"} o={{ emissive: d ? "#a9dcff" : "#17243f", ei: 0.6 }} cast={false} />
      <Sph rad={0.22} p={[-1.1, 4.22, -2.92]} c={d ? "#ffd54a" : "#fff3c4"} o={{ emissive: d ? "#ffd54a" : "#fff3c4", ei: 1.1 }} cast={false} />
      {/* poleiro */}
      <G p={[0, PERCH_Y - 0.09, 0]} r={[0, YAW, 0]}>
        <Cyl rt={0.09} h={4.4} seg={12} r={[PI / 2, 0, 0]} c={WOOD} />
        {[-2.1, 2.1].map((z) => <Box key={z} s={[0.16, PERCH_Y, 0.16]} p={[0, -PERCH_Y / 2, z]} c={WOOD_D} />)}
      </G>
      {/* comedouro */}
      <G p={FEEDER} r={[0, YAW + PI / 2, 0]}>
        <Box s={[1.4, 0.3, 0.5]} p={[0, 1.38, 0]} c="#c0392b" />
        <Box s={[1.24, 0.06, 0.36]} p={[0, 1.53, 0]} c="#efe8da" cast={false} />
        {Array.from({ length: 14 }, (_, i) => <Sph key={i} rad={0.045} ws={6} hs={4} p={[-0.5 + (i % 7) * 0.16, 1.58, -0.08 + Math.floor(i / 7) * 0.16]} c={CAL} cast={false} />)}
        {[-0.6, 0.6].map((x) => <Box key={x} s={[0.08, 1.24, 0.08]} p={[x, 0.62, 0]} c="#8e2a20" />)}
      </G>
      {Array.from({ length: 22 }, (_, i) => <Box key={i} s={[0.3, 0.02, 0.03]} p={[-6 + ((i * 53) % 120) / 10, 0.01, -2.5 + ((i * 29) % 50) / 10]} r={[0, i * 0.7, 0]} c="#c9a04f" cast={false} />)}
    </>
  );
};

/** dez blocos = todo o cálcio do corpo; um bloco igual aparece ao lado e vira a casca */
const Blocks: React.FC<{ t: number }> = ({ t }) => {
  const k = fade(t, T.muito, T.cor, 0.25); if (k <= 0) return null;
  const s = 0.26, x0 = -2.75, y0 = 1.85, z = 0.9, pop = (i: number) => outBack(prog(t, T.muito + 0.15 + i * 0.05, T.muito + 0.45 + i * 0.05));
  const a = T.decimo + 0.3, one = outBack(prog(t, a, a + 0.3)), fly = ease(t, a + 0.9, a + 1.6), dest = henW([EGG[0], 0.85 + EGG[1], EGG[2]], PERCHED);
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => <Box key={i} s={[s, s, s]} p={[x0 + (i % 5) * (s + 0.06), y0 + Math.floor(i / 5) * (s + 0.06), z]} sc={Math.max(0.01, pop(i)) * k} c="#c9d6e6" o={{ emissive: "#c9d6e6", ei: 0.2 }} />)} {/* cor neutra: branco é «da ração», dourado é «do osso» */}
      {one > 0 && fly < 1 ? <Box s={[s, s, s]} p={[lerp(x0 + 5 * (s + 0.06) + 0.25, dest[0], fly), lerp(y0 + 0.18, dest[1], fly), lerp(z, dest[2], fly)]} sc={Math.max(0.01, one * (1 - 0.7 * fly))} c="#c9d6e6" o={{ emissive: "#ffffff", ei: 0.45 }} /> : null}
    </>
  );
};

// ---------------- a esteira: o tubo do ovo em pé (o ovo desce) e a barra do tempo ao lado ----------------
const SEG: [string, number, number, number, string][] = [ // nome, y de cima, y de baixo, horas, cor da barra
  ["funil", 6.2, 5.8, 0.25, "#f6b9c6"], ["clara", 5.8, 3.7, 3, "#f6b9c6"], ["películas", 3.7, 2.95, 1.25, "#e77f98"], ["casca", 2.95, 1.95, 20, "#efe6d2"],
];
export const HOURS = 24.5;
/** relógio do ovo (horas) durante o plano da esteira */
export const hoursAt = (t: number) => HOURS * prog(t, T.dia + 0.25, T.day); // ovo-en (crítico v2): chega a 25 em «day» e fica até a pílula sumir; antes sumia em 22–23 e marcava 16–21 em «just over a day»
const Belt: React.FC<{ t: number }> = ({ t }) => {
  if (!inW(t, T.dia - 0.3, T.noite + 0.3)) return null;
  const h = hoursAt(t), X = BELT[0] - 0.5, TB = 6.2, BH = 5.6;
  let acc = 0, ey = TB;
  SEG.forEach(([, y0, y1, dh], i) => { if (h >= acc) { const u = clamp((h - acc) / dh); ey = i === 3 ? lerp(y0, y1, Math.min(1, u * 10)) : lerp(y0, y1, u); } acc += dh; });
  const alb = ease(h, 0.25, 3.25), mem = ease(h, 3.25, 4.5), shell = ease(h, 4.5, HOURS - 0.5);
  let by = TB;
  return (
    <>
      <Box s={[14, 0.2, 6]} p={[BELT[0], -0.1, 0]} c="#e9dccb" cast={false} />
      <Box s={[14, 9, 0.2]} p={[BELT[0], 4.5, -2.0]} c="#f4ecdf" cast={false} />
      <Cone rad={0.55} h={0.6} seg={18} p={[X, TB + 0.05, 0]} r={[PI, 0, 0]} c={PINK} o={tr(0.45)} cast={false} />
      <Pipe a={[X, 5.85, 0]} b={[X, 3.7, 0]} rad={0.32} c={PINK} o={tr(0.4)} seg={18} cast={false} />
      <Pipe a={[X, 3.7, 0]} b={[X, 2.9, 0]} rad={0.28} c={"#e77f98"} o={tr(0.45)} seg={18} cast={false} />
      <Sph rad={0.62} ws={24} hs={16} sc={[1, 1.45, 1]} p={[X, 1.95, 0]} c={PINK} o={tr(0.3)} cast={false} />
      <Pipe a={[X, 1.1, 0]} b={[X, 0.15, 0]} rad={0.24} c={PINK} o={tr(0.45)} seg={18} cast={false} />
      {/* o ovo: gema, depois clara, películas e casca */}
      <G p={[X, ey, 0]}>
        <Sph rad={0.2} ws={16} hs={12} c="#ffcf3a" cast={false} />
        {alb > 0 ? <Sph rad={0.2 + 0.17 * alb} ws={18} hs={12} sc={[1, 1.25, 1]} c="#fff6e8" o={tr(0.35 + 0.2 * alb)} cast={false} /> : null}
        {mem > 0 ? <Sph rad={0.38} ws={18} hs={12} sc={[1, 1.27, 1]} c="#ffffff" o={tr(0.15 + 0.2 * mem)} cast={false} /> : null}
        {shell > 0 ? <Sph rad={0.4} ws={20} hs={14} sc={[1, 1.3, 1]} c={CAL} o={tr(0.15 + 0.85 * shell)} cast={false} /> : null}
      </G>
      {/* a barra do tempo, em pé ao lado: cada parte com a altura das horas que leva; a casca é quase toda */}
      <Box s={[0.6, BH + 0.16, 0.2]} p={[X + 1.6, TB - BH / 2, 0.2]} c="#3a3f47" cast={false} />
      {SEG.map(([n, , , dh, c], i) => {
        const hh = (BH * dh) / HOURS, h0 = SEG.slice(0, i).reduce((s2, x) => s2 + x[3], 0), u = clamp((h - h0) / dh), y = by; by -= hh;
        return u > 0 ? <Box key={n} s={[0.46, Math.max(0.01, hh * u), 0.22]} p={[X + 1.6, y - (hh * u) / 2, 0.22]} c={c} o={i === 3 ? { emissive: "#ffffff", ei: 0.25 } : undefined} cast={false} /> : null;
      })}
    </>
  );
};

// ---------------- a mesa: um ovo vermelho e um branco, quebrados ----------------
const HalfEgg: React.FC<{ p: V3; r: V3; top: boolean; c: string; inner: string }> = ({ p, r, top, c, inner }) => (
  <G p={p} r={r}>
    <Sph rad={0.3} ws={20} hs={10} ps={top ? 0 : PI / 2} pl={PI / 2} sc={[1, 1.3, 1]} c={c} o={{ side: "double", rough: 0.6 }} />
    <Sph rad={0.29} ws={20} hs={10} ps={top ? 0 : PI / 2} pl={PI / 2} sc={[1, 1.3, 1]} c={inner} o={{ side: "back", emissive: inner, ei: 0.55 }} cast={false} />
  </G>
);
const Table: React.FC<{ t: number }> = ({ t }) => {
  if (!inW(t, T.quebra - 0.3, T.amanha + 0.3)) return null;
  const X = TABLE[0], k = ease(t, T.quebra + 0.25, T.quebra + 0.75), drop = ease(t, T.quebra + 0.45, T.quebra + 0.85), Y = 1.12, g = outBack(prog(t, T.terco2, T.terco2 + 0.3));
  return (
    <>
      <Box s={[14, 0.2, 8]} p={[X, -0.1, 0]} c="#cbb79a" cast={false} />
      <Box s={[14, 7, 0.2]} p={[X, 3.5, -3]} c="#e8efe9" cast={false} />
      <Box s={[5.2, 0.2, 3.2]} p={[X, 1.0, 0]} c="#c89a64" />
      {([[-0.75, BROWN, INNER], [0.75, CAL, "#fbf8f2"]] as [number, string, string][]).map(([dx, c, inner]) => (
        <React.Fragment key={dx}>
          <Cyl rt={0.75} rb={0.55} h={0.06} seg={28} p={[X + dx, Y, 0.5]} c="#ffffff" />
          {/* o ovo em pé, que abre: a metade de cima sobe e gira, mostrando a casca por dentro */}
          <HalfEgg p={[X + dx, Y + 0.45 + 0.5 * k, -0.3]} r={[-0.9 * k, 0, dx * 0.25 * k]} top c={c} inner={inner} />
          <G p={[X + dx, Y + 0.45 - 0.1 * k, -0.3]} r={[0.7 * k, 0, 0]}>
            <HalfEgg p={[0, 0, 0]} r={[0, 0, 0]} top={false} c={c} inner={inner} />
            {/* «era osso»: grãos pela casca inteira, por dentro; um em cada três acende dourado */}
            {g > 0 ? Array.from({ length: 21 }, (_, i) => {
              const th = i * 2.4, ph = PI / 2 + 0.25 + ((i * 7) % 10) / 10 * 1.05, rr = 0.275, gold = i % 3 === 0;
              return <Sph key={i} rad={0.026 * g} ws={6} hs={4} p={[rr * Math.sin(ph) * Math.cos(th), rr * 1.3 * Math.cos(ph), rr * Math.sin(ph) * Math.sin(th)]} c={gold ? GOLD : CAL} o={{ emissive: gold ? GOLD : "#ffffff", ei: gold ? q(0.6 + 0.4 * Math.sin((t - T.terco2) * 9), 10) : 0.3 }} cast={false} />;
            }) : null}
          </G>
          {drop > 0 ? (
            <>
              <Cyl rt={0.42 * drop} h={0.03} seg={24} p={[X + dx, Y + 0.05, 0.55]} c="#fff8ec" o={{ opacity: 0.85, depthWrite: false }} cast={false} />
              <Sph rad={0.16} ws={16} hs={10} sc={[1, 0.6, 1]} p={[X + dx, lerp(Y + 0.7, Y + 0.1, drop), 0.55]} c="#ffb51e" />
            </>
          ) : null}
        </React.Fragment>
      ))}
    </>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => {
  const day = isDay(t), sleep = !day;
  // a galinha: no poleiro dormindo (noite) ou no comedouro bicando (manhã); fluxo do cálcio no começo, no «empresta» e no laço do fim
  const flow = inW(t, 0, T.dia) || inW(t, T.empresta, T.manha) || inW(t, T.amanha, T.end + 1) ? 1 : 0;
  const glow = inW(t, T.naoOsso, T.dia) || inW(t, T.empresta, T.manha) ? 1 : 0;
  const res = inW(t, T.naoOsso, T.dia) ? ease(t, T.reserva, T.reservaFim) : inW(t, T.empresta, T.manha) ? 0.6 : 0; // «osso de reserva»: a parede some e a reserva acende
  const henP: V3 = day ? STANDING : PERCHED;
  return (
    <>
      <Coop t={t} />
      <Hen t={t} p={henP} stand={day ? 1 : 0} sleep={sleep} xr={xray(t)} peck={day ? 1 : 0} flow={flow} refill={day ? ease(t, T.manha + 0.3, T.manha + 0.6) : 0} glow={glow} res={res} />
      <Blocks t={t} />
      <Belt t={t} />
      <Table t={t} />
    </>
  );
};
