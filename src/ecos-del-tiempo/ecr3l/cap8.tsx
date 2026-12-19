// ECR3 «Garbo» · o LONGO REALISTA · capítulo 8 «las dos medallas», 536,45–598,25 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 8; entrega: H/MONTAGEM-cap8.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// A receita é a do abertura.tsx (Plano/F/V/PlanoView, o motor da foto e os efeitos IMPORTADOS do ../ecl1/cap45); os helpers privados
// de lá (letreiro, svgFx, Lado) e o organograma do cap4 estão COPIADOS aqui (o abertura.tsx não é editado).
// Peças: 4 fotos novas (public/edt/ecr3l/c8-*.jpg; a Cruz de Ferro gerada tem o centro LISO, sem símbolo — a foto real 12-cruz-de-ferro
// tem suástica e NÃO entra), a foto real 02 (Pujol disfarçado, KV 2/70 → arquivo/02-pujol-1944.jpg), o organograma real; da abertura e
// dos caps. anteriores o mapa b07b, a03-oficina-madrid, c3-01-diario e os clipes a06-pujol-escribe, c7-k-radio e a12-puerta (outros trechos).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PXF, PlanoView, fumo, kp, luz, poeira, proj, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";

export const INICIO_CAP8 = 536.45;
export const FIM_CAP8 = 598.25;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);

// ---------- helpers copiados do abertura.tsx / cap4.tsx ----------
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "LONDRES · 1944", de: 563.39, ate: 566.9 },
  { txt: "ÁVILA · 1945", de: 592.96, ate: 595.9 },
];
const Letreiro: React.FC<{ t: number }> = ({ t }) => {
  const c = LETREIROS.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = 48, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number], k: number) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P, proj(c, 768, 512, Q - 0.02).k)}</svg>;
} });
// um efeito que só existe a partir de t0 (entra em 0,6 s)
const desde = (fx: Fx, t0: number): Fx => ({ d: fx.d, r: (t, c) => (t >= t0 ? <AbsoluteFill style={{ opacity: outC((t - t0) / 0.6) }}>{fx.r(t, c)}</AbsoluteFill> : null) });
// o reflexo que corre pelo metal da medalha (px da foto)
const brilho = (px: number, py: number, t0: number, dur = 0.8): Fx => ({ d: Q - 0.01, r: (t, c) => {
  const u = (t - t0) / dur;
  if (u < 0 || u > 1) return null;
  const p = proj(c, px - 110 + 220 * u, py - 50 + 100 * u, Q - 0.01), R = 80 * p.k * PXF, a = 0.7 * Math.sin(Math.PI * u);
  return <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle at ${p.x.toFixed(1)}px ${p.y.toFixed(1)}px, rgba(255,248,230,${a.toFixed(3)}) 0px, rgba(255,240,210,0) ${R.toFixed(0)}px)` }} />;
} });
// etiqueta de papel no alto, centrada (o desenho do cap4)
const Etiqueta: React.FC<{ t: number; a: number; b: number; l1: string; l2?: string; a2?: number }> = ({ t, a, b, l1, l2, a2 = a }) => {
  if (t < a || t >= b) return null;
  const e = outC((t - a) / 0.22), s = 1 - lin(t, b - 0.3, b), e2 = outC((t - a2) / 0.25);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 52, textAlign: "center", opacity: e * s }}>
      <div style={{ display: "inline-block", background: "#f3eee2", padding: "8px 26px 8px", boxShadow: "0 10px 24px rgba(0,0,0,.6)",
        transform: `translateY(${(1 - e) * -26}px) rotate(-1.5deg) scale(${(1.15 - 0.15 * e).toFixed(3)})` }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 48, color: "#2a2018", whiteSpace: "nowrap" }}>{l1}</div>
        {l2 && t >= a2 ? <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 34, color: "#4a3d30", whiteSpace: "nowrap", marginTop: 2, opacity: e2 }}>{l2}</div> : null}
      </div>
    </div>
  );
};

// ---------- 8.1 · o mapa: 21 divisões acendem no Pas-de-Calais; um exército de fumaça em Kent ----------
// pontos da foto b07b (1536×1024), conferidos num recorte com grade: Calais ≈ (830, 352); Kent ≈ (790, 320)
const CALAIS: [number, number] = [828, 352];
const DIVS: [number, number][] = Array.from({ length: 21 }, (_, i) => {
  const col = i % 7, row = Math.floor(i / 7);
  return [772 + col * 22 + (row % 2) * 9 + 3 * Math.sin(i * 2.7), 370 + row * 21 + 3 * Math.cos(i * 1.9)] as [number, number];
}).map((p) => ({ p, d: Math.hypot(p[0] - CALAIS[0], p[1] - CALAIS[1]) })).sort((a, b) => a.d - b.d).map((x) => x.p);
const BLINDADAS = new Set([4, 11]); // «two armoured divisions and 19 infantry divisions» (MI5)
const FANTASMAS: [number, number][] = [[742, 300], [764, 312], [786, 300], [806, 314], [752, 326], [776, 330], [798, 334], [818, 326]];
const DIV0 = 540.06, DIV1 = 541.6, HUMO = 543.62;
const mapaFx = svgFx((t, P, k) => {
  const out: React.ReactNode[] = [];
  const passo = (DIV1 - DIV0) / 20, n = t < DIV0 ? 0 : Math.min(21, 1 + Math.floor((t - DIV0) / passo));
  const ico = (x: number, y: number, s: number, key: string, blind: boolean, cor: string, fill: string, o: number, dash?: string) => {
    const w = 20 * s * k, h = 13 * s * k;
    return <g key={key} opacity={o} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fill} stroke={cor} strokeWidth={2.4} strokeDasharray={dash} />
      {blind ? <ellipse cx={0} cy={0} rx={w * 0.32} ry={h * 0.28} fill="none" stroke={cor} strokeWidth={2.2} strokeDasharray={dash} />
        : <><line x1={-w / 2} y1={-h / 2} x2={w / 2} y2={h / 2} stroke={cor} strokeWidth={2} strokeDasharray={dash} /><line x1={-w / 2} y1={h / 2} x2={w / 2} y2={-h / 2} stroke={cor} strokeWidth={2} strokeDasharray={dash} /></>}
    </g>;
  };
  DIVS.slice(0, n).forEach(([x0, y0], i) => {
    const t0 = DIV0 + i * passo, u = outC((t - t0) / 0.18), [x, y] = P(x0, y0);
    out.push(ico(x, y, 1 + 0.6 * (1 - u), `d${i}`, BLINDADAS.has(i), "#7a1410", "rgba(239,229,207,.92)", u));
  });
  // o exército de fumaça: contornos tracejados que tremem sobre o sudeste da Inglaterra
  if (t >= HUMO) FANTASMAS.forEach(([x0, y0], i) => {
    const u = outC((t - HUMO - i * 0.08) / 0.4), fl = 0.55 + 0.35 * Math.sin((t - HUMO) * (4 + i) + i);
    const [x, y] = P(x0 + 2 * Math.sin(t * 1.3 + i), y0 + 1.5 * Math.cos(t * 1.1 + i));
    out.push(ico(x, y, 0.9, `f${i}`, i % 3 === 1, "rgba(250,246,236,.95)", "rgba(220,220,224,.18)", u * fl, "5 4"));
  });
  // Calais: ponto e nome
  const eC = outC((t - 542.62) / 0.25), [cx, cy] = P(CALAIS[0], CALAIS[1]);
  if (t >= 542.62) out.push(<g key="cal" opacity={eC}>
    <circle cx={cx} cy={cy} r={(16 + 10 * Math.sin((t - 542.62) * 5)) * eC} fill="rgba(200,40,30,.25)" />
    <circle cx={cx} cy={cy} r={9} fill="#b3261e" stroke="#f6ecd4" strokeWidth={3} />
    <text x={cx - 22} y={cy - 16} textAnchor="end" style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 48, paintOrder: "stroke" }} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>CALAIS</text>
  </g>);
  // «21 DIVISIONES / según el MI5» abaixo do aglomerado; o número sobe com os ícones
  if (n > 0) {
    const [lx, ly] = P(850, 452), e = outC((t - DIV0) / 0.25), bate = n === 21 ? 1 + 0.07 * Math.sin(Math.PI * clamp((t - DIV1) / 0.3)) : 1;
    out.push(<g key="lab" opacity={e}>
      <text x={lx} y={ly} textAnchor="middle" transform={`translate(${lx} ${ly}) scale(${bate.toFixed(3)}) translate(${-lx} ${-ly})`}
        style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 70, letterSpacing: 4, paintOrder: "stroke" }} fill={n === 21 ? "#ffd27a" : "#f6ecd4"} stroke="#140e08" strokeWidth={11}>{n} DIVISIONES</text>
      <text x={lx} y={ly + 52} textAnchor="middle" opacity={outC((t - 540.6) / 0.3)} style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 38, paintOrder: "stroke" }}
        fill="#f6ecd4" stroke="#140e08" strokeWidth={8}>según el MI5</text>
    </g>);
  }
  return <>{out}</>;
});

// ---------- 8.5 · o cartão TEXTO REAL do diário de Guy Liddell (17/06/1944) ----------
const Diario: React.FC<{ t: number }> = ({ t }) => {
  if (t < 557.85) return null;
  const e = outC((t - 557.85) / 0.35), eQ = outC((t - 560.8) / 0.35), s = 1 - lin(t, 562.65, 562.95);
  return (
    <div style={{ position: "absolute", left: 1064, top: 220, width: 800, opacity: e * s, background: "rgba(12,9,7,.86)", borderLeft: "8px solid #d9a441",
      padding: "26px 34px 24px", boxShadow: "0 14px 40px rgba(0,0,0,.65)", transform: `translateY(${((1 - e) * 22).toFixed(1)}px)` }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#e0b257" }}>TEXTO REAL</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 1.5, color: "#e9d3a6", marginTop: 4 }}>DIARIO DE GUY LIDDELL · 17/06/1944</div>
      <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 50, lineHeight: 1.22, color: "#f4e6c8", marginTop: 18, opacity: eQ }}>
        “para mantener su moral (porque lo estamos bombardeando)”</div>
      <div style={{ fontFamily: COURIER, fontSize: 30, lineHeight: 1.3, color: "#cbb994", marginTop: 14, opacity: eQ }}>“to maintain his morale (as he is being bombed by us at moment)”</div>
    </div>
  );
};
const Lado: React.FC<{ o?: number }> = ({ o = 0.6 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(270deg, rgba(6,5,8,${o}) 0%, rgba(6,5,8,${(o * 0.65).toFixed(2)}) 40%, rgba(6,5,8,0) 58%)` }} />
);

// ---------- 8.6 · o tranco da bomba em «bombas» ----------
const tranco = (t0: number) => (t: number): React.CSSProperties => {
  const u = t - t0;
  if (u < 0 || u > 0.7) return {};
  const a = 14 * Math.exp(-u * 6);
  return { transform: `translate(${(a * Math.sin(u * 61)).toFixed(2)}px, ${(a * Math.cos(u * 47)).toFixed(2)}px) scale(1.02)`, filter: `brightness(${(1 + 0.35 * Math.exp(-u * 10)).toFixed(3)})` };
};

// ---------- 8.8 · as duas medalhas lado a lado (por código: metade da Cruz, metade do MBE) ----------
const Metade: React.FC<{ t: number; src: string; cx: number; cy: number; lado: "e" | "d"; entra: number; rotulo: string; rot: number; cor: string }> = ({ t, src, cx, cy, lado, entra, rotulo, rot, cor }) => {
  const u = sst((t - entra) / 0.45);
  if (u <= 0) return null;
  const s = 1.62 + 0.1 * lin(t, entra, 574.5), x0 = lado === "e" ? 0 : W / 2, dx = (lado === "e" ? -1 : 1) * (1 - u) * W / 2;
  const fl = 1 + 0.04 * Math.sin(t * 2.3 + (lado === "e" ? 0 : 1.7)) + 0.02 * Math.sin(t * 5.7);
  const eR = outC((t - rot) / 0.25);
  return (
    <div style={{ position: "absolute", left: x0 + dx, top: 0, width: W / 2, height: H, overflow: "hidden", background: "#0b0907" }}>
      <Img src={staticFile(PUB(`${src}.jpg`))} maxRetries={10} style={{ position: "absolute", width: 1536 * s, height: 1024 * s,
        left: 480 - cx * s + (lado === "e" ? -18 : 18) * lin(t, entra, 574.5), top: 450 - cy * s, filter: `brightness(${fl.toFixed(3)})` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 40%, rgba(8,5,3,.55) 100%)" }} />
      {t >= rot ? (
        <div style={{ position: "absolute", left: 0, width: W / 2, top: 742, textAlign: "center", opacity: eR, transform: `translateY(${((1 - eR) * 18).toFixed(1)}px)` }}>
          <span style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 66, letterSpacing: 6, color: cor, textShadow: "0 6px 24px rgba(0,0,0,.95), 0 2px 0 #1a100a" }}>{rotulo}</span>
        </div>
      ) : null}
    </div>
  );
};
const Medallas: React.FC<{ t: number }> = ({ t }) => {
  const g = sst((t - 571.48) / 0.5);
  return (
    <AbsoluteFill style={{ background: "#0b0907" }}>
      <Metade t={t} src="c8-01-cruz" cx={752} cy={648} lado="e" entra={570.5} rotulo="ALEMANIA" rot={572.7} cor="#f3e8d2" />
      <Metade t={t} src="c8-03-mbe" cx={780} cy={612} lado="d" entra={571.45} rotulo="INGLATERRA" rot={573.24} cor="#f3e8d2" />
      <div style={{ position: "absolute", left: W / 2 - 2, top: H * (0.5 - 0.5 * g), width: 4, height: H * g, background: "linear-gradient(180deg, rgba(232,169,44,0), #e8a92c 20%, #e8a92c 80%, rgba(232,169,44,0))",
        boxShadow: "0 0 14px rgba(255,200,90,.8)" }} />
    </AbsoluteFill>
  );
};

// ---------- 8.9 · a foto real de Pujol disfarçado (KV 2/70), grande, sobre Londres desfocada ----------
const FOTO_W = 450;
const Disfarce: React.FC<{ t: number }> = ({ t }) => {
  const e = outC((t - 574.4) / 0.5), push = 1 + 0.12 * lin(t, 574.4, 579.9), eL = outC((t - 574.9) / 0.4), rot = -1.6 + 2.0 * lin(t, 574.4, 579.9);
  const u = t - 574.4;
  return (
    <AbsoluteFill style={{ background: "#0b0907" }}>
      <Borrado src={PUB("c8-02-bombas")} t={t} a={574.4} b={579.9} s0={1.1} s1={1.38} ox={-140} luz={0.36 + 0.05 * Math.sin(t * 2.3)} blur={12} />
      {/* fumaça cinza que atravessa a rua desfocada, atrás da foto */}
      {[0, 1, 2, 3].map((i) => {
        const x = ((i * 560 + u * (70 + 25 * i)) % 2400) - 400, y = 180 + i * 210 + 30 * Math.sin(u * 0.9 + i);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 760, height: 380, borderRadius: "50%", filter: "blur(40px)",
          background: "radial-gradient(ellipse, rgba(190,190,196,.5) 0%, rgba(190,190,196,0) 70%)", opacity: 0.8 + 0.2 * Math.sin(u * 1.7 + i) }} />;
      })}
      {/* a lanterna da polícia varre a rua atrás dele (ida e volta) */}
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(ellipse 360px 520px at ${(960 + 900 * Math.sin(u * 1.15 - 1.2)).toFixed(0)}px ${(560 + 60 * Math.sin(u * 0.8)).toFixed(0)}px, rgba(255,246,220,.5) 0%, rgba(255,240,210,.18) 45%, rgba(255,240,210,0) 75%)` }} />
      <div style={{ position: "absolute", left: W / 2 - 300, width: 600, top: 70, opacity: e, transform: `translateY(${((1 - e) * 40).toFixed(1)}px) scale(${push.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`, transformOrigin: "50% 40%" }}>
        <div style={{ background: "#f3eee2", padding: 18, boxShadow: "0 22px 50px rgba(0,0,0,.7)", width: FOTO_W, margin: "0 auto" }}>
          <Img src={staticFile(PUB("arquivo/02-pujol-1944.jpg"))} maxRetries={10} style={{ width: FOTO_W, display: "block", filter: "contrast(1.05) sepia(.1)" }} />
        </div>
        <div style={{ textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 38, color: "#f3e8d2", textShadow: SOMBRA, marginTop: 14, opacity: eL, whiteSpace: "nowrap" }}>
          FOTO REAL · AÑOS CUARENTA</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8.10 · o organograma real: GARBO apaga (ele «se esconde»), a caixa 3 (Deputy Chief) acende: «EL VENEZOLANO» ----------
const ORG_W = 1100, ORG_S = ORG_W / 1278;
const GARBO_BOX = [524, 341, 767, 428], DEP_BOX = [224, 636, 318, 730]; // px do documento 1278×908
const SUB3: [number, number][] = [[137, 690], [148, 797], [272, 797]]; // os três «agentes» do venezuelano: 3(1), 3(2), 3(3)
const APAGA_G = 580.28, ACENDE_3 = 582.08, SUBS = [584.93, 585.45, 585.86];
const Organograma8: React.FC<{ t: number }> = ({ t }) => {
  const push = 1 + 0.07 * sst((t - 579.8) / 7.2), e = outC((t - 579.85) / 0.3);
  const [gx0, gy0, gx1, gy1] = GARBO_BOX.map((v) => v * ORG_S), [dx0, dy0, dx1, dy1] = DEP_BOX.map((v) => v * ORG_S);
  const uG = sst((t - APAGA_G) / 0.5), g3 = outC((t - ACENDE_3) / 0.25), pulso = 0.78 + 0.22 * Math.sin((t - ACENDE_3) * 5);
  const eTag = outC((t - (ACENDE_3 + 0.12)) / 0.25);
  const OX = 14 + 271 * ORG_S, OY = 14 + 683 * ORG_S;
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("c4-01-escriben")} t={t} a={579.8} b={587.0} s0={1.14} s1={1.2} luz={0.24} blur={11} />
      <div style={{ position: "absolute", left: 74, top: 60, padding: 14, background: "#f3eee2", boxShadow: "0 20px 44px rgba(0,0,0,.65)",
        transform: `scale(${push.toFixed(4)}) rotate(-0.6deg)`, transformOrigin: `${OX.toFixed(0)}px ${OY.toFixed(0)}px` }}>
        <Img src={staticFile(PUB("arquivo/04-organograma.jpg"))} maxRetries={10} style={{ width: ORG_W, display: "block" }} />
        <svg width={ORG_W} height={908 * ORG_S} style={{ position: "absolute", left: 14, top: 14, overflow: "visible" }}>
          {/* GARBO: primeiro brilha, depois some na sombra */}
          <rect x={gx0 - 6} y={gy0 - 6} width={gx1 - gx0 + 12} height={gy1 - gy0 + 12} rx={6} fill="rgba(255,214,120,.14)" stroke="#e8a92c" strokeWidth={5}
            opacity={e * (1 - uG)} style={{ filter: "drop-shadow(0 0 8px rgba(255,200,90,.9))" }} />
          <rect x={gx0 - 4} y={gy0 - 4} width={gx1 - gx0 + 8} height={gy1 - gy0 + 8} rx={4} fill="rgba(28,22,16,.78)" opacity={uG} />
          {t >= ACENDE_3 ? <rect x={dx0 - 7} y={dy0 - 7} width={dx1 - dx0 + 14} height={dy1 - dy0 + 14} rx={6} fill="rgba(255,214,120,.18)" stroke="#e8a92c"
            strokeWidth={6} opacity={g3 * pulso} style={{ filter: "drop-shadow(0 0 8px rgba(255,200,90,.95)) drop-shadow(0 0 20px rgba(255,190,80,.7))" }} /> : null}
          {SUB3.map(([x, y], i) => {
            if (t < SUBS[i]) return null;
            const u = outC((t - SUBS[i]) / 0.22), f = t >= 585.98 ? 0.55 + 0.45 * Math.sin((t - 585.98) * 9 + i) : 1;
            return <circle key={i} cx={x * ORG_S} cy={y * ORG_S} r={34 + 14 * (1 - u)} fill="none" stroke="#e8a92c" strokeWidth={3.5} strokeDasharray={t >= 585.98 ? "8 6" : undefined}
              opacity={0.92 * u * f} style={{ filter: "drop-shadow(0 0 5px rgba(255,200,90,.9))" }} />;
          })}
        </svg>
        {t >= ACENDE_3 + 0.12 ? (
          <div style={{ position: "absolute", left: 14 + 258 * ORG_S, top: 14 + 545 * ORG_S, transform: `translate(-50%, -50%) translateY(${((1 - eTag) * -20).toFixed(1)}px) rotate(-2deg) scale(${(1.12 - 0.12 * eTag).toFixed(3)})`,
            opacity: eTag, background: "#f6dfa2", padding: "6px 20px", boxShadow: "0 0 0 4px #b3261e, 0 10px 24px rgba(0,0,0,.6)", whiteSpace: "nowrap",
            fontFamily: COURIER, fontWeight: 700, fontSize: 44, color: "#2a2018" }}>EL VENEZOLANO</div>
        ) : null}
      </div>
      <div style={{ position: "absolute", left: 1290, top: 80, width: 600, textAlign: "center", fontFamily: COURIER, color: "#f3e8d2", textShadow: SOMBRA, opacity: e }}>
        <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>DOCUMENTO REAL</div>
        <div style={{ fontSize: 32, marginTop: 6 }}>Archivos Nacionales</div>
        <div style={{ fontSize: 32 }}>británicos</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => {
  const fim = Math.min(b + 0.1, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};

// 536,45–546,15 · «Según el servicio secreto británico, durante julio y agosto veintiuna divisiones alemanas siguieron en la zona de
// Calais. Esperando a un ejército de humo.»: o mapa da abertura, perto do canal; em «veintiuna» (540,06–541,6) 21 ícones de divisão
// acendem no Pas-de-Calais e o número sobe até 21 («según el MI5» embaixo); CALAIS em «Calais» (542,74); em «humo» (543,62) um exército
// de contornos tracejados treme sobre o sudeste da Inglaterra, com fumaça subindo dele
F("8.1", 536.45, 546.15, { nome: "b07b-mapa", cam: [kp(536.45, 760, 420, 1.3, Q), kp(539.9, 812, 378, 1.78, Q), kp(546.2, 828, 372, 1.98, Q, "l")],
  fx: [poeira(500, 150, 1200, 700, Q - 0.03, 110, 801, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    desde(fumo(770, 330, Q - 0.025, 150, 60, 0.4, 3, "236,234,230", 5.5), HUMO), desde(fumo(805, 330, Q - 0.025, 130, 50, 0.35, 5, "236,234,230", 6), HUMO + 0.2),
    mapaFx] });
// 546,15–550,55 · «Ese verano, Alemania premia a su mejor espía en Inglaterra:»: Pujol escreve, divertido (o clipe da abertura, outro trecho)
V("8.2", 546.15, 550.55, "a06-pujol-escribe", 0.6, 0.95);
// 550,55–554,55 · «la Cruz de Hierro, por méritos extraordinarios.»: a cruz (centro liso) na mesa, ao lado do rádio; empurrão até ela;
// um reflexo corre pelo metal em «Cruz» (550,83); a etiqueta CRUZ DE HIERRO e, em «méritos» (552,4), «"MÉRITOS EXTRAORDINARIOS"»
{
  const n = "c8-01-cruz";
  F("8.3", 550.55, 554.55, { nome: n, cam: [kp(550.55, 770, 560, 1.12, Q), kp(554.6, 752, 620, 1.42, Q, "l")], luzCena: fogoLento(0.03),
    fx: [poeira(250, 0, 900, 600, Q - 0.03, 110, 803, "255,236,200", 0.9), luz(140, 110, Q - 0.02, 240, "rgba(255,200,120,.6)", 0.35, 0.12, 3),
      luz(1360, 340, Q - 0.02, 160, "rgba(255,190,110,.45)", 0.3, 0.15, 6), brilho(752, 640, 550.83), brilho(752, 640, 553.2, 0.9)] },
    { tela: (t) => <Etiqueta t={t} a={550.83} b={554.5} l1="CRUZ DE HIERRO" l2="«MÉRITOS EXTRAORDINARIOS»" a2={552.4} /> });
}
// 554,55–556,35 · «Se la anuncian por radio.»: o operador no manipulador Morse (o clipe do cap. 7, outro trecho)
V("8.4", 554.55, 556.35, "c7-k-radio", 2.4, 1);
// 556,35–562,95 · «Un jefe del espionaje inglés anotó en su diario el otro motivo de los alemanes: subirle la moral a su espía.»: Liddell
// escreve à noite (a foto do cap. 3, outro enquadramento); o cartão TEXTO REAL à direita (ele fica à esquerda) em «anotó» (557,89), a frase em «subirle» (560,83)
{
  const n = "c3-01-diario";
  F("8.5", 556.35, 562.95, { nome: n, cam: [kp(556.35, 950, 505, 1.12, Q), kp(563.0, 922, 492, 1.22, Q, "l")], luzCena: fogoLento(0.03),
    fx: [luz(1310, 270, Q - 0.02, 300, "rgba(255,200,120,.6)", 0.35, 0.14, 3), fumo(1000, 790, Q - 0.02, 340, 34, 0.62, 813, "230,226,220", 3.8),
      poeira(900, 200, 1500, 800, Q - 0.03, 50, 815, "255,236,200", 0.75)] },
    { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 557.6) / 0.4) }}><Lado /></AbsoluteFill>, tela: (t) => <Diario t={t} /> });
}
// 562,95–567,45 · «Porque Londres, donde él vivía, estaba bajo las bombas de los propios alemanes.»: rua de Londres depois da bomba;
// fumaça sobe dos escombros e do fundo; «LONDRES · 1944» em «Londres»; em «bombas» (565,71) um tranco e um clarão
{
  const n = "c8-02-bombas";
  F("8.6", 562.95, 567.45, { nome: n, cam: [kp(562.95, 760, 500, 1.06, Q), kp(567.5, 800, 470, 1.18, Q, "l")],
    fx: [fumo(124, 420, Q - 0.02, 320, 80, 0.45, 821, "200,200,202", 6), fumo(764, 360, Q - 0.03, 260, 60, 0.4, 823, "190,190,194", 7),
      fumo(1424, 300, Q - 0.03, 300, 90, 0.5, 825, "120,120,124", 6.5), fumo(1150, 380, Q - 0.03, 200, 50, 0.3, 827, "200,200,204", 7.5),
      poeira(800, 300, 1536, 900, Q - 0.03, 60, 829, "230,228,224", 0.6)] },
    { estilo: tranco(565.71) });
}
// 567,45–570,5 · «Meses después, en secreto, Inglaterra le da la suya.»: o MBE no estojo aberto; empurrão; um reflexo na prata; «MBE · INGLATERRA»
{
  const n = "c8-03-mbe";
  F("8.7", 567.45, 570.5, { nome: n, cam: [kp(567.45, 780, 560, 1.08, Q), kp(570.55, 780, 600, 1.34, Q, "l")], luzCena: fogoLento(0.025),
    fx: [poeira(0, 100, 700, 700, Q - 0.03, 100, 831, "255,236,200", 0.85), luz(1260, 80, Q - 0.02, 260, "rgba(255,200,120,.55)", 0.32, 0.12, 4),
      brilho(780, 640, 568.95, 0.8)] },
    { tela: (t) => <Etiqueta t={t} a={568.95} b={570.45} l1="MBE · INGLATERRA" /> });
}
// 570,5–574,4 · «Un hombre. Dos medallas. Una de cada bando.»: tela dividida por código; a Cruz entra pela esquerda em «Un hombre», o MBE pela
// direita em «Dos medallas», o fio dourado no meio; «ALEMANIA» em «Una» (572,7), «INGLATERRA» em «cada» (573,24)
P.push({ id: "8.8", a: 570.5, b: 574.4, fundo: (t) => <Medallas t={t} /> });
// 574,4–579,8 · «Ese año, en la historia que le cuentan a Madrid, Garbo tiene que esconderse de la policía inglesa.»: a foto real de Pujol
// disfarçado (barba e óculos; KV 2/70), grande, sobre a rua bombardeada desfocada
P.push({ id: "8.9", a: 574.4, b: 579.8, fade: 0.3, fundo: (t) => <Disfarce t={t} /> });
// 579,8–586,95 · «¿Y quién queda al mando de la red? El venezolano de Glasgow. Un hombre que no existe, dirigiendo a otros que tampoco.»:
// o organograma real; GARBO brilha e apaga em «queda» (580,28); a caixa 3 (Deputy Chief) acende em «venezolano» (582,08) com a etiqueta;
// os três agentes dele ganham anéis em «dirigiendo / otros / que» e piscam tracejados em «tampoco»
P.push({ id: "8.10", a: 579.8, b: 586.95, fundo: (t) => <Organograma8 t={t} /> });
// 586,95–591,3 · «Termina la guerra. Enviado por los ingleses, Pujol va a España»: Pujol diante da porta, de costas (o clipe da abertura, outro trecho, 0,9×)
V("8.11", 586.95, 591.3, "a12-puerta", 1.0, 0.9);
// 591,3–592,9 · «a ver a su antiguo jefe alemán.»: o oficial alemão (à paisana) no escritório de Madri, empurrão rápido
{
  const n = "a03-oficina-madrid";
  F("8.12", 591.3, 592.9, { nome: n, cam: [kp(591.3, 770, 450, 1.16, Q), kp(592.95, 760, 420, 1.3, Q, "l")], luzCena: fogoLento(0.025),
    fx: [fumo(1168, 770, Q - 0.02, 300, 34, 0.55, 841, "226,222,216", 4.2), poeira(880, 60, 1500, 760, Q - 0.03, 70, 843, "255,236,200", 0.85),
      luz(140, 470, Q - 0.02, 190, "rgba(255,190,110,.6)", 0.35, 0.12, 5)] });
}
// 592,9–598,25 · «Según el informe británico, el hombre lo recibe conmovido. Todavía le creía.»: o reencontro em Ávila (o mesmo oficial,
// mais velho, aperta a mão de Pujol); poeira na luz da janela, a lâmpada; empurrão lento até os dois; «ÁVILA · 1945» no letreiro
{
  const n = "c8-04-reencuentro";
  F("8.13", 592.9, 598.25, { nome: n, cam: [kp(592.9, 770, 480, 1.06, Q), kp(598.3, 745, 450, 1.18, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(1150, 0, 1536, 800, Q - 0.03, 90, 851, "255,240,215", 0.85), luz(1800, 760, Q - 0.02, 160, "rgba(255,200,120,.55)", 0.3, 0.12, 4),
      luz(1400, 300, Q - 0.04, 360, "rgba(255,236,200,.3)", 0.2, 0.15, 9)] });
}
export const PLANOS_CAP8 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap8: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP8 || t >= FIM_CAP8) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,12,6,.4) 100%)" }} />
      {atual.tela?.(t)}
      <Letreiro t={t} />
    </AbsoluteFill>
  );
};
