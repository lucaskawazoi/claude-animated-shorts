// Mundo do episódio «teto» (Mundo em Peças, MEP31): o teto estufado foi empurrado pelo ferro enferrujado lá de dentro.
// BANHEIRO (origem): casa de boneca sem a parede da frente (z = +1,4); a laje do teto está cortada nessa beira, então o
// corte mostra as barras por dentro. Uma barra (X0) é a da história: a faixa de concreto embaixo dela (a casca) estufa e cai.
// LAB (x = 60): o CORTE GRANDE da mesma laje, como maquete presa entre dois tocos de parede de azulejo (é um teto); ali
// também o conserto. MAG: a lupa da camada de aço que vira ferrugem, ao lado de uma folha de papel.
// Cores: concreto ROSADO = ainda protege; CINZA = perdeu a proteção; aço AZUL-AÇO; ferrugem MARROM; anel branco = o
// tamanho que a barra tinha; setas AMARELAS = a ferrugem empurrando.
import React from "react";
import { Box, Cyl, G, Quad, Sph, V3, clamp, ease, lerp, mat, rnd } from "../../toy/kit";
import { T } from "./cues";

const PI = Math.PI;
export const CY = 2.6, ST = 0.24, Z1 = 1.4, ZB = -1.5, X0 = 0.3, BR = 0.03, BY = CY + 0.035 + BR; // teto, laje, beira cortada, fundo, barra da história
const XS = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5];
const W = 0.36, ZA = -0.6, HC = BY - CY, L = Z1 - ZA; // a casca: largura, começo (z), espessura (até o centro da barra), comprimento
export const LAB: V3 = [60, 0, 0], MAG: V3 = [60, 0, 40];
const CONC = "#b4b5b0", ROSE = "#e9a6b8", STEEL = "#a9bccd", RUST = "#7e3a1c", RUST_L = "#b85a2a", HI = "#ffd23f", TILE = "#cfe7ec", TILE_D = "#a9cdd6", WHITE = "#f3f1ea", SLATE = "#56606e";
const STEEL_O = { metal: 0.25, rough: 0.45 };
const q = (x: number, n = 20) => Math.round(x * n) / n; // ponytail: opacidade/cor em degraus para o cache de materiais não crescer
const inW = (t: number, a: number, b: number) => t >= a && t < b;

/** setas amarelas em volta de um círculo (centro c, raio r), no plano do corte (+z) */
const Arrows: React.FC<{ c: V3; r: number; k: number; t: number; s?: number }> = ({ c, r, k, t, s = 1 }) => (
  <>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * 2 * PI + PI / 8, d = r + (0.12 + 0.06 * Math.sin(t * 9 + i)) * s;
      return (
        <G key={i} p={[c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, c[2]]} r={[0, 0, a - PI / 2]} sc={k * s}>
          <Box s={[0.07, 0.22, 0.03]} p={[0, 0.06, 0]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
          <Box s={[0.18, 0.06, 0.03]} p={[0, 0.2, 0]} r={[0, 0, PI / 4]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
        </G>
      );
    })}
  </>
);

// ---------- o banheiro ----------
/** estado da casca da barra X0 no banheiro, por plano */
const casca = (t: number) => {
  if (inW(t, T.chegando, T.ferrugem)) { // «quando chega no ferro, com umidade, o ferro enferruja»: teto inteiro; a ponta da barra escurece
    const k = ease(t, T.enferruja, T.enferruja + 0.7);
    return { push: 0, tilt: 0, fall: 0, crack: 0, rusty: k > 0.5, white: false, ring: lerp(1.0, 1.15, k) };
  }
  if (inW(t, T.presa, T.basta)) { // «presa no concreto, ela empurra»: casca inteira, o ferro incha e ela dá um tranco
    const k = ease(t, T.empurra, T.empurra + 0.3);
    return { push: 0.02 * k, tilt: 0, fall: 0, crack: 0, rusty: true, white: false, ring: lerp(1.15, 1.5, ease(t, T.presa, T.empurra)) };
  }
  if (inW(t, T.reta, T.pintar)) { // a rachadura reta; estufa; cai
    const b = ease(t, T.estufa + 0.1, T.cai - 0.25), f = clamp((t - T.cai + 0.25) / 0.6);
    return { push: 0.02 + 0.02 * b, tilt: 0.09 * b, fall: f, crack: ease(t, T.reta + 0.15, T.desenha + 0.3), rusty: true, white: false, ring: 1.55 };
  }
  if (inW(t, T.pintar, T.certo)) { // pintou por cima (remendo branco atrás do rolo); estufa de novo e racha
    const b = ease(t, T.inchando, T.inchando + 0.8);
    return { push: 0.03 * b, tilt: 0.08 * b, fall: 0, crack: ease(t, T.inchando + 0.4, T.inchando + 0.9), rusty: true, white: true, ring: 1.55 };
  }
  // gancho e volta: pendurada; em «empurrado», um tranco
  const kick = inW(t, T.empurrado, T.dentro) ? Math.sin(PI * clamp((t - T.empurrado - 0.1) / 0.35)) * 0.025 : 0;
  return { push: 0.035 + kick, tilt: 0.13 + kick * 2, fall: 0, crack: 1, rusty: true, white: false, ring: 1.55 };
};
/** a tinta que o rolo deixa: comprimento pintado (0..1) */
const painted = (t: number) => (inW(t, T.pintar, T.certo) ? ease(t, T.pintar + 0.1, T.esconde + 0.2) : 0);

const Bathroom: React.FC<{ t: number }> = ({ t }) => {
  const s = casca(t), pnt = painted(t);
  const fy = lerp(0, -(CY - 0.05), s.fall * s.fall), frot = s.tilt + 1.2 * s.fall * (1 - s.fall); // cai girando para a frente
  const gone = s.fall > 0, onFloor = s.fall >= 1, Lc = s.white ? Math.max(0.001, L * pnt) : L;
  return (
    <>
      {/* a luz do banheiro: clareia o teto por baixo */}
      <pointLight position={[0.3, 1.1, 0.5]} intensity={9} distance={7} decay={2} color="#fff3e0" />
      {/* chão, paredes de azulejo, chuveiro, toalha */}
      <Box s={[3.4, 0.1, 3.0]} p={[0, -0.05, -0.05]} c="#e7e3dc" />
      {[-1, 0, 1, 2, 3].map((i) => <Box key={i} s={[0.012, 0.004, 2.9]} p={[-1.1 + i * 0.55, 0.002, -0.05]} c="#c9c4bb" cast={false} />)}
      <Box s={[3.4, CY, 0.1]} p={[0, CY / 2, ZB + 0.05]} c={TILE} />
      <Box s={[0.1, CY, 2.9]} p={[-1.7, CY / 2, -0.05]} c={TILE} />
      <Box s={[0.1, CY, 2.9]} p={[1.7, CY / 2, -0.05]} c={TILE} />
      {[0.5, 1.0, 1.5, 2.0].map((y) => <Box key={y} s={[3.3, 0.012, 0.004]} p={[0, y, ZB + 0.102]} c={TILE_D} cast={false} />)}
      {[-1.1, -0.55, 0, 0.55, 1.1].map((x) => <Box key={x} s={[0.012, CY, 0.004]} p={[x, CY / 2, ZB + 0.102]} c={TILE_D} cast={false} />)}
      <Box s={[3.3, 0.06, 0.02]} p={[0, 1.25, ZB + 0.11]} c="#4f8fa1" cast={false} />
      <Cyl rt={0.02} h={0.9} p={[1.25, 1.75, ZB + 0.14]} c="#c7ccd1" o={{ metal: 0.6, rough: 0.3 }} />
      <Cyl rt={0.11} rb={0.05} h={0.08} p={[1.25, 2.22, ZB + 0.24]} r={[0.5, 0, 0]} c="#c7ccd1" o={{ metal: 0.6, rough: 0.3 }} />
      <Box s={[0.5, 0.04, 0.04]} p={[-1.62, 1.3, -0.3]} r={[0, PI / 2, 0]} c="#c7ccd1" />
      <Box s={[0.03, 0.55, 0.42]} p={[-1.63, 1.02, -0.3]} c="#f0b54a" />
      {/* a laje: parte de cima inteira; a camada de baixo em três (esquerda, casca, direita) e o fundo atrás da casca */}
      <Box s={[3.5, CY + ST - BY, Z1 - ZB]} p={[0, (BY + CY + ST) / 2, (Z1 + ZB) / 2]} c={CONC} />
      <Box s={[1.75 + X0 - W / 2, HC, Z1 - ZB]} p={[(-1.75 + X0 - W / 2) / 2, CY + HC / 2, (Z1 + ZB) / 2]} c={CONC} />
      <Box s={[1.75 - X0 - W / 2, HC, Z1 - ZB]} p={[(1.75 + X0 + W / 2) / 2, CY + HC / 2, (Z1 + ZB) / 2]} c={CONC} />
      <Box s={[W, HC, ZA - ZB]} p={[X0, CY + HC / 2, (ZA + ZB) / 2]} c={CONC} />
      {/* as barras (ao longo de z); só as pontas aparecem, no corte da beira */}
      {XS.map((x) => (x === X0 ? null : <Cyl key={x} rt={BR} h={Z1 - ZB + 0.02} p={[x, BY, (Z1 + ZB) / 2 + 0.01]} r={[PI / 2, 0, 0]} c={STEEL} o={STEEL_O} />))}
      <Cyl rt={BR} h={Z1 - ZB + 0.02} p={[X0, BY, (Z1 + ZB) / 2 + 0.01]} r={[PI / 2, 0, 0]} c={s.rusty ? RUST : STEEL} o={s.rusty ? { rough: 1 } : STEEL_O} />
      {/* a ferrugem gorda em volta da barra da história, no corte da beira */}
      {s.ring > 1.01 ? <Cyl rt={BR * s.ring} h={0.03} p={[X0, BY, Z1 + 0.003]} r={[PI / 2, 0, 0]} c={RUST_L} o={{ rough: 1 }} /> : null}
      {inW(t, T.empurra, T.basta) ? <Arrows c={[X0, BY, Z1 + 0.03]} r={BR * s.ring} k={ease(t, T.empurra, T.empurra + 0.25)} t={t} s={0.22} /> : null}
      {gone ? [0, 1, 2, 3, 4, 5].map((i) => <Box key={i} s={[0.05, 0.025, 0.07]} p={[X0 + (rnd(i) - 0.5) * 0.03, BY - BR - 0.005, ZA + 0.2 + i * 0.32]} r={[0, rnd(i + 9), 0]} c={RUST_L} cast={false} />) : null}
      {/* mancha no teto (de baixo) */}
      {(() => {
        const wet = inW(t, T.chegando, T.ferrugem) ? ease(t, T.chegando + 0.1, T.enferruja + 0.6) : 1, sc = lerp(0.4, 1, wet);
        return <Quad w={1.4 * sc} h={2.2 * sc} p={[X0, CY - 0.003, 0.35 + 0.4 * (1 - sc)]} r={[PI / 2, 0, 0]} c="#8a6a4a" o={{ opacity: q(lerp(0.06, 0.32, wet)), depthWrite: false }} />;
      })()}
      {inW(t, T.chegando, T.ferrugem) ? (() => {
        const ph = Math.max(0, t - T.chegando - 0.15) % 1.3, g = clamp(ph / 0.6), u = clamp((ph - 0.65) / 0.55), y = CY - 0.02 - 0.012 * g - u * u * 2.5;
        return <Sph rad={0.014 + 0.014 * g} p={[X0, y, 1.15]} sc={[1, 1.3, 1]} c="#9fd3f0" o={{ opacity: q(1 - u * 0.5) }} cast={false} />;
      })() : null}
      {/* a casca: presa atrás (z = ZA), empurrada para baixo e inclinada; cai e assenta no chão. A rachadura reta corre
          embaixo dela, na linha do ferro. Na pintura, o remendo branco cresce atrás do rolo */}
      <G p={[X0, CY - s.push + fy, ZA]} r={[onFloor ? 0 : frot, onFloor ? 0.05 : 0, 0]}>
        <Box s={[W, HC, Lc]} p={[0, HC / 2, Lc / 2]} c={s.white ? WHITE : CONC} />
        <Box s={[0.07, 0.006, Lc - 0.002]} p={[0, HC + 0.003, Lc / 2]} c={RUST_L} cast={false} />
        {s.crack > 0 && !gone ? <Box s={[0.022, 0.004, Lc * s.crack]} p={[0, -0.003, (Lc * s.crack) / 2]} c="#2a2724" cast={false} recv={false} /> : null}
      </G>
      {/* a casca que caiu antes continua no chão enquanto o teto é pintado */}
      {inW(t, T.pintar, T.certo) ? <Box s={[W, HC, L]} p={[X0, 0.05 + HC / 2, ZA + L / 2]} r={[0, 0.05, 0]} c={CONC} /> : null}
      {/* tinta: faixa branca lisa que o rolo deixa no teto, e o rolo */}
      {pnt > 0 ? <Quad w={W + 0.5} h={L * pnt} p={[X0, CY - 0.006, ZA + (L * pnt) / 2]} r={[PI / 2, 0, 0]} c={WHITE} o={{ opacity: 0.95 }} /> : null}
      {inW(t, T.pintar, T.esconde + 0.5) ? (
        <G p={[X0, CY - 0.07, ZA + L * pnt]}>
          <Cyl rt={0.065} h={0.5} r={[0, 0, PI / 2]} c="#f6f4ee" />
          <Box s={[0.03, 0.03, 0.9]} p={[0.27, -0.12, 0.45]} r={[0.25, 0, 0]} c="#e0262b" />
        </G>
      ) : null}
      {/* gota que pinga da mancha (gancho e volta) */}
      {inW(t, 0, T.dentro) || inW(t, T.proxima, 999) ? (() => {
        const u = ((t + 0.4) % 1.4) / 1.4;
        return <Sph rad={0.022} p={[X0 - 0.28, CY - 0.02 - u * u * 2.5, 0.9]} c="#9fd3f0" o={{ opacity: q(1 - u * 0.6) }} cast={false} />;
      })() : null}
    </>
  );
};

// ---------- o corte grande (e o conserto) ----------
const R0 = 0.4, Y0 = 2.2, CV = 0.6, YB = Y0 + CV + R0, BW = 3.0, BH = 2.2, BD = 0.8, WC = 1.4, FZ = LAB[2] + BD / 2;
/** frente da perda de proteção (y), subindo da face de baixo: chega na barra em «quando chega» */
const front = (t: number) => (t < T.ar ? Y0 : lerp(Y0, YB - R0 * 0.2, ease(t, T.ar + 0.2, T.chegando)) + 0.5 * ease(t, T.chegando, T.ferrugem + 1.5));
/** quanto do aço virou ferrugem (c) e quanto ela ocupa (2 a 6 vezes) */
const rustAt = (t: number) => {
  const c = 0.03 * ease(t, T.enferruja, T.ferrugem) + 0.09 * ease(t, T.ferrugem + 0.1, T.comeu + 0.1);
  const ratio = lerp(2, 6, ease(t, T.duas + 0.1, T.comeu));
  return { c, rc: R0 * Math.sqrt(1 - c), ro: R0 * Math.sqrt(1 - c + ratio * c) };
};
const Lab: React.FC<{ t: number }> = ({ t }) => {
  if (!(inW(t, T.dentro - 0.3, T.presa + 0.3) || inW(t, T.certo - 0.3, T.proxima + 0.3))) return null;
  const [X, , Z] = LAB, fix = t >= T.certo - 0.3, f = fix ? Y0 + BH : front(t), { rc, ro } = rustAt(fix ? T.comeu + 1 : t);
  // conserto: a casca solta cai; a ferrugem some (limpa); o paquímetro fecha na barra
  const drop = fix ? ease(t, T.certo + 0.25, T.certo + 0.85) : 0, clean = fix ? ease(t, T.limpar + 0.05, T.limpar + 0.6) : 0;
  const push = Math.max(0, ro - R0) * 0.9, rOut = lerp(ro, rc, clean), cal = fix ? ease(t, T.ver + 0.1, T.ver + 0.6) : 0;
  const dots = inW(t, T.ar, T.presa);
  return (
    <>
      <Box s={[14, 0.1, 8]} p={[X, -0.05, Z]} c="#cfc8ba" />
      <Box s={[14, 7, 0.2]} p={[X, 3.5, Z - 3]} c={SLATE} />
      {/* tocos de parede de azulejo segurando o pedaço de laje: é um teto */}
      {[-1, 1].map((sd) => <Box key={sd} s={[0.4, BH + Y0 + 0.4, BD + 0.3]} p={[X + sd * (BW / 2 + 0.2), (BH + Y0 + 0.4) / 2, Z]} c={TILE} />)}
      {[-1, 1].map((sd) => [0.6, 1.2, 1.8].map((y) => <Box key={`${sd}${y}`} s={[0.4, 0.02, 0.01]} p={[X + sd * (BW / 2 + 0.2), y, Z + BD / 2 + 0.155]} c={TILE_D} cast={false} />))}
      {/* concreto: de cima (inteiro), os dois lados de baixo e a casca embaixo da barra (empurrada; no conserto, sai) */}
      <Box s={[BW, BH - CV, BD]} p={[X, Y0 + CV + (BH - CV) / 2, Z]} c={CONC} />
      <Box s={[(BW - WC) / 2, CV, BD]} p={[X - (BW + WC) / 4, Y0 + CV / 2, Z]} c={CONC} />
      <Box s={[(BW - WC) / 2, CV, BD]} p={[X + (BW + WC) / 4, Y0 + CV / 2, Z]} c={CONC} />
      {drop < 1 ? <Box s={[WC, CV, BD]} p={[X, Y0 + CV / 2 - push - drop * drop * 2.6, Z + drop * 0.8]} r={[drop * 0.6, 0, 0]} c={CONC} /> : null}
      {/* o rosado (ainda protege) acima da frente; abaixo, cinza */}
      {f < Y0 + BH ? <Quad w={BW} h={Y0 + BH - f} p={[X, (f + Y0 + BH) / 2, FZ + 0.004]} c={ROSE} o={{ opacity: 0.85 }} /> : null}
      {f > Y0 + 0.02 && f < Y0 + BH ? <Box s={[BW, 0.025, 0.01]} p={[X, f, FZ + 0.008]} c="#c75b7a" cast={false} /> : null}
      {/* a barra (ponta no corte): aço que afina, ferrugem em volta, anel branco do tamanho antigo */}
      {rOut > rc + 0.003 && t >= T.enferruja ? <Cyl rt={rOut} h={BD + 0.03} p={[X, YB, Z]} r={[PI / 2, 0, 0]} c={RUST_L} seg={48} o={{ rough: 1 }} /> : null}
      <Cyl rt={rc} h={BD + 0.06} p={[X, YB, Z]} r={[PI / 2, 0, 0]} c={STEEL} seg={48} o={STEEL_O} />
      {t >= T.ferrugem ? <mesh position={[X, YB, FZ + 0.05]} material={mat("#ffffff", { emissive: "#ffffff", ei: 0.6 })}><torusGeometry args={[R0, 0.014, 6, 64]} /></mesh> : null}
      {/* proteção: aura azul em volta da barra enquanto o concreto em volta está rosado */}
      {inW(t, T.dentro, T.chegando + 0.4) ? <mesh position={[X, YB, FZ + 0.03]} material={mat("#7cc8ff", { emissive: "#7cc8ff", ei: 0.7, opacity: q(0.75 * (1 - ease(t, T.chegando - 0.3, T.chegando + 0.3))) })}><torusGeometry args={[R0 + 0.07, 0.035, 6, 48]} /></mesh> : null}
      {/* ar entrando por baixo (branco) e, depois de «quando chega», umidade (azul) */}
      {dots ? Array.from({ length: 16 }, (_, i) => {
        const u = (t * 0.45 + rnd(i)) % 1, x = X - 1.35 + 2.7 * rnd(i + 3), y = Y0 - 0.8 + u * (Math.max(front(t), Y0) - Y0 + 0.8);
        const wet = t > T.chegando + 0.2 && i % 2 === 0;
        return <Sph key={i} rad={wet ? 0.06 : 0.045} p={[x, y, FZ + 0.06]} c={wet ? "#4fa3e0" : "#ffffff"} o={{ opacity: q(0.9 * Math.sin(PI * u)) }} cast={false} />;
      }) : null}
      {/* paquímetro: a garra de cima desce até encostar na barra limpa (a de baixo fica no fundo do furo) */}
      {cal > 0 ? (
        <G p={[X + 0.75, YB, FZ + 0.12]}>
          <Box s={[0.08, 1.7, 0.04]} p={[0, 0, 0]} c="#d8dde2" o={{ metal: 0.5, rough: 0.3 }} />
          {[...Array(9)].map((_, i) => <Box key={i} s={[0.05, 0.01, 0.01]} p={[-0.05, -0.8 + i * 0.2, 0.02]} c="#3a4047" cast={false} />)}
          <Box s={[0.85, 0.06, 0.04]} p={[-0.42, -rc - 0.03, 0]} c="#d8dde2" o={{ metal: 0.5, rough: 0.3 }} />
          <Box s={[0.85, 0.06, 0.04]} p={[-0.42, lerp(0.75, rc + 0.03, cal), 0]} c={HI} o={{ emissive: HI, ei: 0.3 }} />
        </G>
      ) : null}
    </>
  );
};

// ---------- a lupa: a camada de aço que vira ferrugem × a folha de papel ----------
const Mag: React.FC<{ t: number }> = ({ t }) => {
  if (!inW(t, T.basta - 0.3, T.reta + 0.3)) return null;
  const [X, , Z] = MAG, top = 1.6, hL = 0.12; // topo do aço; a camada (0,05 mm na escala da folha de 0,1 mm)
  const k = ease(t, T.camada, T.camada + 0.6), sw = ease(t, T.rachar - 0.1, T.rachar + 0.5), hR = hL * lerp(1, 4, sw); // a ferrugem ocupa ~4× (entre 2 e 6)
  const cr = ease(t, T.rachar + 0.35, T.rachar + 0.8), gap = 0.08 * ease(t, T.rachar + 0.6, T.rachar + 1.0);
  const pIn = ease(t, T.papel + 0.05, T.papel + 0.55), h = k < 1 ? hL : hR;
  return (
    <>
      <Box s={[12, 0.1, 6]} p={[X, -0.05, Z]} c="#cfc8ba" />
      <Box s={[12, 6, 0.2]} p={[X, 3, Z - 2]} c={SLATE} />
      <Box s={[3.0, top - hL, 1]} p={[X - 0.6, (top - hL) / 2, Z]} c={STEEL} o={STEEL_O} />
      {/* a camada: acesa em amarelo, depois marrom, e incha */}
      <Box s={[3.0, h, 1]} p={[X - 0.6, top - hL + h / 2, Z]} c={k < 0.5 ? HI : RUST_L} o={k < 0.5 ? { emissive: HI, ei: 0.4 * (1 - k) } : { rough: 1 }} />
      {/* o concreto em cima, empurrado; racha no meio e as metades se afastam */}
      <Box s={[1.5 - gap, 0.9, 1]} p={[X - 1.35 - gap / 2, top - hL + hR + 0.45, Z]} c={CONC} />
      <Box s={[1.5 - gap, 0.9, 1]} p={[X + 0.15 + gap / 2, top - hL + hR + 0.45, Z]} r={[0, 0, -0.04 * cr]} c={CONC} />
      {cr > 0 ? <Box s={[0.035, 0.9 * cr, 0.01]} p={[X - 0.6, top - hL + hR + (0.9 * cr) / 2, Z + 0.51]} c="#2a2724" cast={false} /> : null}
      {/* a folha de papel entra pela direita, deitada, alinhada com a camada: mais grossa que ela */}
      <G p={[lerp(X + 4.5, X + 1.75, pIn), top - hL, Z]}>
        <Box s={[1.6, 2 * hL, 1]} p={[0, hL, 0]} c="#ffffff" o={{ rough: 0.95 }} />
        <Box s={[1.6, 0.004, 1.004]} p={[0, hL, 0]} c="#d6d6d6" cast={false} />
      </G>
      {/* colchetes: a camada e a folha */}
      {pIn > 0.6 ? <Box s={[0.05, hL, 0.02]} p={[X + 0.95, top - hL / 2, Z + 0.52]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} /> : null}
      {pIn > 0.6 ? <Box s={[0.05, 2 * hL, 0.02]} p={[X + 2.6, top, Z + 0.52]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.3 }} cast={false} /> : null}
    </>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Bathroom t={t} />
    <Lab t={t} />
    <Mag t={t} />
  </>
);
