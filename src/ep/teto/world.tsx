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
const CONC = "#b4b5b0", ROSE = "#e9a6b8", STEEL = "#86aee6", RUST = "#7e3a1c", RUST_L = "#b85a2a", HI = "#ffd23f", TILE = "#cfe7ec", TILE_D = "#a9cdd6", WHITE = "#f3f1ea", SLATE = "#56606e";
const STEEL_O = { metal: 0.08, rough: 0.5 }; // azul de verdade: com mais metal o aço saía cinza como o concreto sem proteção
const q = (x: number, n = 20) => Math.round(x * n) / n; // ponytail: opacidade/cor em degraus para o cache de materiais não crescer
const inW = (t: number, a: number, b: number) => t >= a && t < b;

/** uma seta amarela reta com ponta triangular, apontando para +y local */
const Arrow: React.FC<{ p: V3; r: V3; sc: number }> = ({ p, r, sc }) => (
  <G p={p} r={r} sc={sc}>
    <Box s={[0.06, 0.2, 0.03]} p={[0, 0.1, 0]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
    <Cyl rt={0} rb={0.09} h={0.13} p={[0, 0.26, 0]} seg={3} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
  </G>
);
/** setas saindo de um círculo (centro c, raio r) no plano do corte (+z): para baixo e para os lados, para onde a casca vai */
const Arrows: React.FC<{ c: V3; r: number; k: number; t: number; s?: number }> = ({ c, r, k, t, s = 1 }) => (
  <>
    {[-PI / 2, -PI / 4, -3 * PI / 4, 0, PI].map((a, i) => {
      const d = r + (0.06 + 0.05 * Math.sin(t * 9 + i)) * s;
      return <Arrow key={i} p={[c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, c[2]]} r={[0, 0, a - PI / 2]} sc={k * s} />;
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
    const b = ease(t, T.inchando + 0.2, T.inchando + 0.9);
    return { push: 0.03 * b, tilt: 0.08 * b, fall: 0, crack: ease(t, T.inchando + 0.75, T.inchando + 0.95), rusty: true, white: true, ring: 1.55 };
  }
  // gancho e volta: meio solta, pendurada pela ponta de trás; em «empurrado» desce mais e fica (o último quadro é o 1º)
  const kick = inW(t, T.empurrado, T.dentro) ? 0.03 * ease(t, T.empurrado + 0.1, T.empurrado + 0.4) : 0;
  return { push: 0.035 + kick, tilt: 0.2 + kick * 2, fall: 0, crack: 0, rusty: true, white: false, ring: 1.55 };
};
/** a tinta que o rolo deixa: comprimento pintado (0..1) */
const painted = (t: number) => (inW(t, T.pintar, T.certo) ? ease(t, T.pintar + 0.25, T.esconde + 0.2) : 0);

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
      <Cyl rt={0.02} h={0.9} p={[0.95, 1.75, ZB + 0.14]} c="#c7ccd1" o={{ metal: 0.6, rough: 0.3 }} />
      <Cyl rt={0.11} rb={0.05} h={0.08} p={[0.95, 2.22, ZB + 0.24]} r={[0.5, 0, 0]} c="#c7ccd1" o={{ metal: 0.6, rough: 0.3 }} />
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
      {Array.from({ length: 28 }, (_, i) => <Cyl key={i} rt={BR * 1.28} h={0.012} p={[X0, BY, ZA + 0.04 + i * 0.07]} r={[PI / 2, 0, 0]} seg={10} c={s.rusty ? RUST : STEEL} o={s.rusty ? { rough: 1 } : STEEL_O} cast={false} />)}
      {/* a ferrugem gorda em volta da barra da história, no corte da beira: disco cheio que cobre a ponta (sem miolo de cano) */}
      {s.ring > 1.01 ? <Cyl rt={BR * s.ring} h={0.045} p={[X0, BY, Z1 + 0.006]} r={[PI / 2, 0, 0]} c={RUST_L} o={{ rough: 1 }} /> : null}
      {inW(t, T.empurra, T.basta) ? <Arrows c={[X0, BY, Z1 + 0.03]} r={BR * s.ring} k={ease(t, T.empurra, T.empurra + 0.25)} t={t} s={0.22} /> : null}
      {/* no gancho, «empurrado»: setas do ferro para baixo, sobre a casca */}
      {inW(t, T.empurrado, T.dentro) ? [0.15, 0.6, 1.05].map((z, i) => <Arrow key={i} p={[X0, BY - BR - 0.01, z]} r={[0, 0, PI]} sc={0.42 * ease(t, T.empurrado, T.empurrado + 0.25)} />) : null}
      {/* caroços de ferrugem no ferro exposto: depois que a casca cai e, na pintura, até onde o rolo ainda não passou */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const z = ZA + 0.2 + i * 0.32, show = gone || (s.white && z > ZA + L * pnt + 0.05) || (s.rusty && !s.white && s.tilt > 0.15);
        return show ? <Box key={i} s={[0.05, 0.025, 0.07]} p={[X0 + (rnd(i) - 0.5) * 0.03, BY - BR - 0.005, z]} r={[0, rnd(i + 9), 0]} c={RUST_L} cast={false} /> : null;
      })}
      {/* mancha no teto (de baixo) */}
      {(() => {
        const wet = inW(t, T.chegando, T.ferrugem) ? ease(t, T.chegando + 0.1, T.enferruja + 0.6) : 1, sc = lerp(0.4, 1, wet);
        return [[0, 0.5, 0.62], [-0.32, 0.1, 0.42], [0.3, 0.95, 0.45], [0.22, -0.2, 0.36], [-0.25, 1.05, 0.33]].map(([dx, z, r], i) => (
          <Cyl key={i} rt={r * sc} h={0.001} seg={28} p={[X0 + dx * sc, CY - 0.002 - i * 0.0006, z]} c="#6e5233" o={{ opacity: q(lerp(0.05, 0.2, wet)), depthWrite: false }} cast={false} />
        ));
      })()}
      {inW(t, T.chegando, T.ferrugem) ? (() => {
        const ph = Math.max(0, t - T.chegando - 0.15) % 1.3, g = clamp(ph / 0.6), u = clamp((ph - 0.65) / 0.55), y = CY - 0.02 - 0.012 * g - u * u * 2.5;
        return <Sph rad={0.014 + 0.014 * g} p={[X0, y, 1.15]} sc={[1, 1.3, 1]} c="#9fd3f0" o={{ opacity: q(1 - u * 0.5) }} cast={false} />;
      })() : null}
      {/* a casca: presa atrás (z = ZA), empurrada para baixo e inclinada; cai e assenta no chão. A rachadura reta corre
          embaixo dela, na linha do ferro. Na pintura, o remendo branco cresce atrás do rolo */}
      <G p={[X0, CY - s.push + fy, ZA]} r={[onFloor ? 0 : frot, onFloor ? 0.05 : 0, 0]}>
        <Box s={[W, HC, Lc]} p={[0, HC / 2, Lc / 2]} c={s.white ? "#bab5a8" : CONC} />{/* remendo pintado: off-white escuro, que perto da luz não vira painel aceso */}
        {!s.white ? <Quad w={W - 0.01} h={Lc - 0.01} p={[0, -0.002, Lc / 2]} r={[PI / 2, 0, 0]} c="#6e5233" o={{ opacity: 0.38, depthWrite: false }} /> : null}
        <Box s={[0.07, 0.006, Lc - 0.002]} p={[0, HC + 0.003, Lc / 2]} c={RUST_L} cast={false} />
        {s.crack > 0 && !gone ? <Box s={[0.022, 0.004, Lc * s.crack]} p={[0, -0.003, (Lc * s.crack) / 2]} c="#2a2724" cast={false} recv={false} /> : null}
      </G>
      {/* a casca que caiu antes continua no chão enquanto o teto é pintado */}
      {inW(t, T.pintar, T.certo) ? <Box s={[W, HC, L]} p={[X0, 0.05 + HC / 2, ZA + L / 2]} r={[0, 0.05, 0]} c={CONC} /> : null}
      {/* tinta: faixa branca lisa que o rolo deixa no teto, e o rolo */}
      {pnt > 0 ? <Quad w={W + 0.5} h={L * pnt} p={[X0, CY - 0.006, ZA + (L * pnt) / 2]} r={[PI / 2, 0, 0]} c="#dcd8cc" o={{ rough: 1 }} /> : null}
      {inW(t, T.pintar - 0.1, T.esconde + 1.15) ? (() => { const din = 1 - ease(t, T.pintar - 0.1, T.pintar + 0.25), out = ease(t, T.esconde + 0.2, T.esconde + 1.1); return (
        <G p={[X0 - 1.9 * din - 1.3 * out, CY - 0.07, ZA + L * pnt]}>{/* o rolo entra deslizando pela esquerda e, depois de «esconde», sai por ela devagar (nunca surge nem some no quadro) */}
          <Cyl rt={0.065} h={0.5} r={[0, 0, PI / 2]} c="#f6f4ee" />
          <Box s={[0.03, 0.03, 0.12]} p={[0.27, -0.03, 0]} c="#e0262b" />
          <Box s={[0.03, 1.1, 0.03]} p={[0.27, -0.6, 0.22]} r={[-0.4, 0, 0]} c="#e0262b" />
        </G>
      ); })() : null}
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
  // o plano abre com o filete que a ponta do ferro já mostrava; cresce a partir de «ocupa». c final 0,24: o aço perde ~13% do
  // raio, folga que se vê no celular quando o paquímetro mede (a 1ª leitura do crítico achou 3%, invisível)
  const c = 0.12 * ease(t, T.enferruja, T.ferrugem) + 0.12 * ease(t, T.ocupa, T.comeu + 0.1);
  const ratio = lerp(2, 6, ease(t, T.duas + 0.1, T.comeu));
  return { c, rc: R0 * Math.sqrt(1 - c), ro: R0 * Math.sqrt(1 - c + ratio * c) };
};
const Lab: React.FC<{ t: number }> = ({ t }) => {
  if (!(inW(t, T.dentro - 0.3, T.presa + 0.3) || inW(t, T.certo - 0.3, T.proxima + 0.3))) return null;
  const [X, , Z] = LAB, fix = t >= T.certo - 0.3, f = fix ? Y0 + BH : front(t), { rc, ro } = rustAt(fix ? T.comeu + 1 : t);
  // conserto: a casca solta cai; a ferrugem some (limpa); o paquímetro fecha na barra
  const drop = fix ? ease(t, T.tirar, T.tirar + 0.6) : 0, clean = fix ? ease(t, T.limpar + 0.05, T.limpar + 0.6) : 0;
  const push = Math.max(0, ro - R0) * 0.9, rOut = lerp(ro, rc, clean), cal = fix ? ease(t, T.ver + 0.1, T.ver + 0.6) : 0;
  const slide = fix ? ease(t, T.limpar + 0.6, T.ver + 0.1) : 0, lost = fix ? ease(t, T.quanto, T.quanto + 0.3) : 0;
  const dots = inW(t, T.ar, T.ferrugem); // sem bolinhas passando na frente da barra quando ela enferruja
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
      {t >= T.ferrugem + 0.3 ? <mesh position={[X, YB, FZ + 0.05]} material={mat("#ffffff", { emissive: "#ffffff", ei: 0.6, opacity: q(t >= T.certo - 0.3 ? 1 : ease(t, T.ferrugem + 0.3, T.ocupa)) })}><torusGeometry args={[R0, 0.009, 6, 64]} /></mesh> : null}{/* o anel do tamanho antigo (fino, para não cobrir o filete) acende aos poucos antes de «ocupa»: de estalo, ele cobria o filete e a ferrugem parecia encolher */}
      {/* proteção: aura azul em volta da barra enquanto o concreto em volta está rosado */}
      {inW(t, T.dentro, T.chegando + 0.4) ? <mesh position={[X, YB, FZ + 0.03]} material={mat("#7cc8ff", { emissive: "#7cc8ff", ei: 0.7, opacity: q(0.75 * (1 - ease(t, T.chegando - 0.3, T.chegando + 0.3))) })}><torusGeometry args={[R0 + 0.07, 0.035, 6, 48]} /></mesh> : null}
      {/* ar entrando por baixo (branco) e, depois de «quando chega», umidade (azul) */}
      {dots ? Array.from({ length: 16 }, (_, i) => {
        const u = (t * 0.45 + rnd(i)) % 1, x = X - 1.35 + 2.7 * rnd(i + 3), y = Y0 - 0.8 + u * (Math.max(front(t), Y0) - Y0 + 0.8);
        const wet = t > T.chegando + 0.2 && i % 2 === 0;
        return <Sph key={i} rad={wet ? 0.06 : 0.045} p={[x, y, FZ + 0.06]} c={wet ? "#4fa3e0" : "#ffffff"} o={{ opacity: q(0.9 * Math.sin(PI * u) * ease(t, T.ar, T.ar + 0.5)) }} cast={false} />;
      }) : null}
      {/* o que o ferro perdeu: a faixa entre o aço limpo e o anel branco, acesa em «quanto» */}
      {lost > 0 ? <mesh position={[X, YB, FZ + 0.034]} material={mat("#ff7a4d", { emissive: "#ff7a4d", ei: q(0.35 + 0.25 * Math.sin(t * 8)), opacity: q(lost) })}><ringGeometry args={[rc, R0, 64]} /></mesh> : null}
      {/* paquímetro: entra deslizando pela direita; a garra de cima desce até encostar no AÇO (não no anel), garras finas */}
      {slide > 0 ? (
        <G p={[X + lerp(2.6, 0.75, slide), YB, FZ + 0.045]}>
          <Box s={[0.08, 1.7, 0.012]} p={[0, 0, 0]} c="#d8dde2" o={{ metal: 0.2, rough: 0.4 }} />
          {[...Array(9)].map((_, i) => <Box key={i} s={[0.05, 0.01, 0.004]} p={[-0.05, -0.8 + i * 0.2, 0.008]} c="#3a4047" cast={false} />)}
          <Box s={[0.85, 0.022, 0.012]} p={[-0.42, -rc - 0.011, 0]} c="#d8dde2" o={{ metal: 0.2, rough: 0.4 }} />
          <Box s={[0.85, 0.022, 0.012]} p={[-0.42, lerp(0.75, rc + 0.011, cal), 0]} c={HI} o={{ emissive: HI, ei: 0.3 }} />
        </G>
      ) : null}
    </>
  );
};

// ---------- a lupa: a camada de aço que vira ferrugem × a folha de papel ----------
// Em cima, o corte grande em miniatura (mesmas cores) com um quadradinho na borda de baixo da barra; duas linhas descem
// até a JANELA ampliada, na mesma orientação: aço em cima, a camada, concreto embaixo. A folha de papel entra pela
// direita, deitada, na altura da camada. Em «rachar», a camada vira ferrugem, incha para baixo e a racha desce até a
// face de baixo. A pílula «MAIS FINA QUE PAPEL» sai antes do inchaço (a ferrugem inchada fica maior que o papel).
const Mag: React.FC<{ t: number }> = ({ t }) => {
  if (!inW(t, T.basta - 0.3, T.reta + 0.3)) return null;
  const [X, , Z] = MAG, hL = 0.12, E = 2.45, WL = X - 1.4, WR = X + 0.7, WT = 3.05, WB = 1.5; // camada, borda do aço, janela
  const k = ease(t, T.camada, T.camada + 0.5), sw = ease(t, T.rachar, T.rachar + 0.5), hR = hL * lerp(1, 3, sw); // incha 3× (entre 2 e 6)
  const cr = ease(t, T.rachar + 0.3, T.rachar + 0.8), gap = 0.06 * ease(t, T.rachar + 0.5, T.rachar + 0.9), dn = hR - hL; // o concreto desce o que a ferrugem inchou
  const pIn = ease(t, T.papel, T.papel + 0.5), mx = X - 0.35, my = 3.78, mr = 0.26; // miniatura: centro e raio da barra
  const F = Z + 0.3; // plano da moldura e das linhas
  return (
    <>
      <Box s={[12, 0.1, 6]} p={[X, -0.05, Z]} c="#cfc8ba" />
      <Box s={[12, 7, 0.2]} p={[X, 3.5, Z - 2]} c={SLATE} />
      {/* a miniatura do corte grande: concreto (rosado em cima, cinza embaixo), a barra com ferrugem e o anel branco */}
      <Box s={[1.5, 0.95, 0.3]} p={[mx, my + 0.05, Z]} c={CONC} />
      <Quad w={1.5} h={0.3} p={[mx, my + 0.375, Z + 0.152]} c={ROSE} o={{ opacity: 0.85 }} />
      <Cyl rt={mr * 1.2} h={0.32} p={[mx, my, Z]} r={[PI / 2, 0, 0]} seg={40} c={RUST_L} o={{ rough: 1 }} />
      <Cyl rt={mr * 0.95} h={0.34} p={[mx, my, Z]} r={[PI / 2, 0, 0]} seg={40} c={STEEL} o={STEEL_O} />
      <mesh position={[mx, my, Z + 0.18]} material={mat("#ffffff", { emissive: "#ffffff", ei: 0.6 })}><torusGeometry args={[mr, 0.01, 6, 48]} /></mesh>
      {/* o quadradinho na borda de baixo da barra e as duas linhas até a janela */}
      {[[0, 0.09, 0.2, 0.014], [0, -0.09, 0.2, 0.014], [0.09, 0, 0.014, 0.2], [-0.09, 0, 0.014, 0.2]].map(([dx, dy, w, h], i) => (
        <Box key={i} s={[w, h, 0.01]} p={[mx + dx, my - mr + dy, Z + 0.2]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />
      ))}
      {[[mx - 0.1, WL], [mx + 0.1, WR]].map(([x0, x1], i) => {
        const y0 = my - mr - 0.1, dx = x1 - x0, dy = WT - y0, len = Math.hypot(dx, dy);
        return <Box key={i} s={[0.014, len, 0.01]} p={[(x0 + x1) / 2, (y0 + WT) / 2, F]} r={[0, 0, Math.atan2(-dx, dy)]} c={HI} o={{ emissive: HI, ei: 0.5 }} cast={false} />;
      })}
      {/* a janela ampliada: aço (azul) em cima; a camada (amarela; vira ferrugem e incha); concreto embaixo, que racha */}
      <Box s={[WR - WL, WT - E - hL, 0.4]} p={[(WL + WR) / 2, (WT + E + hL) / 2, Z]} c={STEEL} o={STEEL_O} />
      <Box s={[WR - WL, hR, 0.4]} p={[(WL + WR) / 2, E + hL - hR / 2, Z]} c={sw >= 0.3 ? RUST_L : k > 0.05 ? HI : STEEL} o={sw >= 0.3 ? { rough: 1 } : k > 0.05 ? { emissive: HI, ei: q(0.35 * k) } : STEEL_O} />
      {/* linha branca = a borda antiga do aço (como o anel branco do corte grande) */}
      {sw > 0 ? <Box s={[WR - WL, 0.012, 0.01]} p={[(WL + WR) / 2, E, Z + 0.21]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} /> : null}
      {[-1, 1].map((sd) => {
        const w = (WR - WL) / 2 - gap / 2, x = (WL + WR) / 2 + sd * (gap / 2 + w / 2), h = E - dn - WB;
        return <Box key={sd} s={[w, h, 0.4]} p={[x, WB + h / 2, Z]} r={[0, 0, sd * 0.03 * cr]} c={CONC} />;
      })}
      {cr > 0 ? <Box s={[0.03, (E - dn - WB) * cr, 0.01]} p={[(WL + WR) / 2, E - dn - ((E - dn - WB) * cr) / 2, Z + 0.21]} c="#2a2724" cast={false} /> : null}
      {/* moldura da janela; embaixo dela uma faixa da cor da parede esconde o concreto que desceu */}
      <Box s={[WR - WL + 0.1, 0.05, 0.05]} p={[(WL + WR) / 2, WT + 0.025, F]} c={HI} o={{ emissive: HI, ei: 0.4 }} cast={false} />
      <Box s={[WR - WL + 0.1, 0.05, 0.05]} p={[(WL + WR) / 2, WB - 0.025, F]} c={HI} o={{ emissive: HI, ei: 0.4 }} cast={false} />
      {[WL - 0.025, WR + 0.025].map((x, i) => <Box key={i} s={[0.05, WT - WB + 0.1, 0.05]} p={[x, (WT + WB) / 2, F]} c={HI} o={{ emissive: HI, ei: 0.4 }} cast={false} />)}
      <Box s={[WR - WL + 0.1, 0.5, 0.1]} p={[(WL + WR) / 2, WB - 0.3, Z + 0.22]} c={SLATE} cast={false} />
      {/* a folha de papel entra pela direita, deitada, na altura da camada: o dobro da espessura dela */}
      <G p={[lerp(X + 3.2, WR + 0.85, pIn), E, Z]}>
        <Box s={[1.6, 2 * hL, 0.4]} p={[0, hL, 0]} c="#ffffff" o={{ rough: 0.95, emissive: "#ffffff", ei: 0.35 }} />
      </G>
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
