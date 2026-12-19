// ECR3 «Garbo» · o LONGO REALISTA · capítulo 4 «los veintisiete», 237,5–292,5 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 4; entrega: H/MONTAGEM-cap4.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// A receita é a do abertura.tsx (Plano/F/V/PlanoView, o motor da foto e os efeitos IMPORTADOS do ../ecl1/cap45); os poucos helpers
// privados de lá (letreiro, apaga, svgFx) estão COPIADOS aqui para não mexer no arquivo que três montadores editam ao mesmo tempo.
// Peças: 4 fotos novas (public/edt/ecr3l/c4-*.jpg), o organograma real, a08-fichas e a05-gerbers da abertura, e o clipe a04-viuda (outro trecho).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PXF, PlanoView, camDe, fumo, kp, luz, nevoa, nome, poeira, proj, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import { Papel } from "../ecl1/cap7";

export const INICIO_CAP4 = 237.5;
export const FIM_CAP4 = 292.5;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const SERIF = "Georgia, 'Times New Roman', 'Liberation Serif', serif";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);

// ---------- helpers copiados do abertura.tsx ----------
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "LONDRES · 1942", de: 237.75, ate: 240.9 },
  { txt: "LIVERPOOL · 1942", de: 271.75, ate: 274.9 },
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
// o rosto se apaga até a cor do papel (a dissolução da abertura; id próprio porque aqui várias começam quase juntas)
const apaga = (id: string, poly: [number, number][], t0: number, dur: number, c0: string, c1: string): Fx => ({ d: Q - 0.01, r: (t, c) => {
  const u = sst((t - t0) / dur);
  if (u <= 0) return null;
  const P = poly.map(([x, y]) => proj(c, x, y, Q - 0.01));
  const pts = P.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, filter: "blur(2.5px)" }}>
      <defs><linearGradient id={`ap4${id}`} x1={P[0].x} y1={P[0].y} x2={P[2].x} y2={P[2].y} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
      <polygon points={pts} fill={`url(#ap4${id})`} opacity={u} />
    </svg>
  );
} });
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number], k: number) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P, proj(c, 768, 512, Q - 0.02).k)}</svg>;
} });
const Selo: React.FC<{ t: number; from: number; txt: string; x: number; y: number; w: number; h?: number; rot?: number }> = ({ t, from, txt, x, y, w, h = w * 0.34, rot = -8 }) =>
  t < from ? null : (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 }}>
      <div style={{ position: "absolute", inset: `${h * 0.08}px ${w * 0.04}px`, background: "rgba(239,229,207,.85)", transform: `rotate(${rot}deg)`, borderRadius: 6 }} />
      <div style={{ position: "relative", isolation: "isolate" }}><Stamp txt={txt} from={from} rot={rot} w={w} h={h} /></div>
    </div>
  );

// ---------- 4.1 → 4.2 · o mergulho no papel da máquina de escrever ----------
const PAPEL = { x: 925, y: 718 }; // a folha na máquina, em tela, no fim do plano 4.1
const naMaquina = (t: number): React.CSSProperties => {
  if (t < 242.05) return {};
  const u = sst((t - 242.05) / 0.8);
  return { transform: `scale(${(1 + 2.4 * u).toFixed(4)})`, transformOrigin: `${PAPEL.x}px ${PAPEL.y}px`, filter: `blur(${(6 * u).toFixed(2)}px)` };
};
const daMaquina = (t: number): React.CSSProperties => {
  if (t >= 242.85) return {};
  const u = sst((t - 242.35) / 0.5);
  return { transform: `scale(${(0.22 + 0.78 * u).toFixed(4)})`, transformOrigin: `${PAPEL.x}px ${PAPEL.y}px` };
};

// ---------- 4.2 · o organograma real: GARBO acende no centro; os 27 em volta acendem um a um e o contador sobe ----------
const ORG_W = 1100, ORG_S = ORG_W / 1278, ORG_H = Math.round(908 * ORG_S);
const GARBO_BOX = [524, 341, 767, 428]; // a caixa «GARBO» no documento (px da imagem 1278×908)
// os 27 personagens (centro do texto de cada um no documento), em ordem de acender: de perto para longe do GARBO
const NOS_ORG: [number, number][] = ([[428, 389], [300, 383], [456, 267], [572, 211], [680, 211], [794, 211], [909, 211], [1024, 200], [656, 694], [767, 678],
  [524, 683], [389, 678], [522, 806], [422, 794], [656, 806], [900, 683], [1019, 683], [902, 794], [1020, 806], [1020, 578], [1128, 572], [1156, 689],
  [1133, 794], [258, 698], [139, 678], [167, 789], [272, 794]] as [number, number][])
  .map((p) => ({ p, d: Math.hypot(p[0] - 645, p[1] - 384) })).sort((a, b) => a.d - b.d).map((x) => x.p);
const ACENDE0 = 248.5, ACENDE1 = 249.95;
const Organograma4: React.FC<{ t: number }> = ({ t }) => {
  const push = 1 + 0.035 * lin(t, 242.6, 251.3), e = outC((t - 243.0) / 0.3);
  const nAcesos = t < ACENDE0 ? 0 : Math.min(27, 1 + Math.floor((t - ACENDE0) / ((ACENDE1 - ACENDE0) / 26)));
  const g = outC((t - 246.82) / 0.25), pulso = 0.75 + 0.25 * Math.sin((t - 246.82) * 5);
  const [bx0, by0, bx1, by1] = GARBO_BOX.map((v) => v * ORG_S);
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("c4-01-escriben")} t={t} a={242.6} b={251.3} s0={1.12} s1={1.17} luz={0.24} blur={11} />
      <div style={{ position: "absolute", left: 74, top: 60, padding: 14, background: "#f3eee2", boxShadow: "0 20px 44px rgba(0,0,0,.65)",
        transform: `scale(${push.toFixed(4)}) rotate(-0.6deg)`, transformOrigin: "50% 45%" }}>
        <Img src={staticFile(PUB("arquivo/04-organograma.jpg"))} maxRetries={10} style={{ width: ORG_W, display: "block" }} />
        <svg width={ORG_W} height={ORG_H} style={{ position: "absolute", left: 14, top: 14, overflow: "visible" }}>
          {t >= 246.82 ? <rect x={bx0 - 6} y={by0 - 6} width={bx1 - bx0 + 12} height={by1 - by0 + 12} rx={6} fill="rgba(255,214,120,.16)" stroke="#e8a92c"
            strokeWidth={5} opacity={g * pulso} style={{ filter: "drop-shadow(0 0 8px rgba(255,200,90,.95)) drop-shadow(0 0 18px rgba(255,190,80,.7))" }} /> : null}
          {NOS_ORG.slice(0, nAcesos).map(([x, y], i) => {
            const t0 = ACENDE0 + i * ((ACENDE1 - ACENDE0) / 26), u = outC((t - t0) / 0.2);
            return <circle key={i} cx={x * ORG_S} cy={y * ORG_S} r={(30 + 12 * (1 - u))} fill="none" stroke="#e8a92c" strokeWidth={3.5} opacity={0.9 * u}
              style={{ filter: "drop-shadow(0 0 5px rgba(255,200,90,.9))" }} />;
          })}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 1230, top: 80, width: 660, textAlign: "center", fontFamily: COURIER, color: "#f3e8d2", textShadow: SOMBRA, opacity: e }}>
        <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>DOCUMENTO REAL</div>
        <div style={{ fontSize: 32, marginTop: 6 }}>Archivos Nacionales</div>
        <div style={{ fontSize: 32 }}>británicos</div>
      </div>
      {nAcesos > 0 ? (
        <div style={{ position: "absolute", left: 1230, top: 300, width: 660, textAlign: "center" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 300, lineHeight: 1, color: nAcesos === 27 ? "#ffd27a" : "#f6ead2", textShadow: "0 8px 30px rgba(0,0,0,.9)",
            transform: `scale(${(nAcesos === 27 ? 1 + 0.08 * Math.sin(Math.PI * clamp((t - ACENDE1) / 0.3)) : 1).toFixed(3)})` }}>{nAcesos}</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 60, letterSpacing: 5, color: "#f6ead2", textShadow: SOMBRA, opacity: outC((t - 250.2) / 0.25) }}>PERSONAJES</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- 4.3 · as fichas: foco em uma por palavra; «Ninguno existía» apaga os retratos ----------
const FOCOS: { t0: number; t1: number; x: number; y: number }[] = [
  { t0: 251.5, t1: 252.8, x: 1335, y: 585 },  // o soldado (quepe)
  { t0: 252.8, t1: 255.0, x: 941, y: 569 },   // a secretária
  { t0: 255.0, t1: 256.74, x: 294, y: 728 },  // o primo (chapéu)
  { t0: 256.74, t1: 260.1, x: 797, y: 776 },  // o venezuelano (o rapaz de baixo)
];
const foco: Fx = { d: Q - 0.005, r: (t, c) => {
  const on = clamp((t - 251.45) / 0.25) * (1 - clamp((t - 259.95) / 0.3));
  if (on <= 0) return null;
  let i = FOCOS.findIndex((f) => t < f.t1);
  if (i < 0) i = FOCOS.length - 1;
  const f = FOCOS[i], g = FOCOS[Math.max(0, i - 1)], u = i === 0 ? 1 : sst((t - f.t0 + 0.04) / 0.3);
  const p = proj(c, g.x + (f.x - g.x) * u, g.y + (f.y - g.y) * u, Q - 0.005), R = 95 * PXF * p.k;
  return <AbsoluteFill style={{ opacity: on, background: `radial-gradient(circle at ${p.x.toFixed(1)}px ${p.y.toFixed(1)}px, rgba(8,5,3,0) ${R.toFixed(0)}px, rgba(8,5,3,.74) ${(R * 1.7).toFixed(0)}px)` }} />;
} };
// a luz quente na ficha do venezuelano enquanto ela está em destaque
const LUZ_VEN = luz(797, 776, Q - 0.02, 150, "rgba(255,220,150,.55)", 0.55, 0.08, 5);
const luzVenezolano: Fx = { d: Q - 0.02, r: (t, c) => (t >= 256.78 && t < 260.1
  ? <AbsoluteFill style={{ opacity: outC((t - 256.78) / 0.3) * (1 - lin(t, 259.8, 260.1)) }}>{LUZ_VEN.r(t, c)}</AbsoluteFill> : null) };
const ETIQUETAS: { a: number; b: number; l1: string; l2?: string; oro?: boolean }[] = [
  { a: 251.54, b: 252.82, l1: "SOLDADO", l2: "estadounidense" },
  { a: 252.87, b: 254.95, l1: "SECRETARIA", l2: "del Ministerio de Guerra" },
  { a: 255.07, b: 256.72, l1: "PRIMO", l2: "en Búfalo" },
  { a: 256.78, b: 260.0, l1: "VENEZOLANO · GLASGOW", oro: true },
];
const Etiqueta4: React.FC<{ t: number }> = ({ t }) => {
  const c = ETIQUETAS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const e = outC((t - c.a) / 0.22), s = c.oro ? 1 - lin(t, 259.7, 260.0) : 1;
  const bate = c.oro ? 1 + 0.06 * Math.sin(Math.PI * clamp((t - 258.72) / 0.3)) : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 52, textAlign: "center", opacity: e * s }}>
      <div style={{ display: "inline-block", background: c.oro ? "#f6dfa2" : "#f3eee2", padding: "8px 26px 8px", boxShadow: c.oro ? "0 0 0 5px #b3261e, 0 12px 30px rgba(0,0,0,.7)" : "0 10px 24px rgba(0,0,0,.6)",
        transform: `translateY(${(1 - e) * -26}px) rotate(-1.5deg) scale(${((1.15 - 0.15 * e) * bate).toFixed(3)})` }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 46, color: "#2a2018", whiteSpace: "nowrap" }}>{c.l1}</div>
        {c.l2 ? <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 32, color: "#4a3d30", whiteSpace: "nowrap", marginTop: 2 }}>{c.l2}</div> : null}
      </div>
    </div>
  );
};
// os retratos visíveis no fim do plano (retângulo da foto de cada ficha, px da foto 1536×1024), o venezuelano primeiro
const RETRATOS: [number, number, number, number][] = [[750, 728, 844, 826], [610, 637, 679, 726], [752, 499, 827, 584], [899, 524, 983, 614], [986, 686, 1082, 789],
  [898, 786, 970, 870], [604, 455, 684, 539], [999, 449, 1083, 545], [1166, 605, 1252, 707], [406, 599, 481, 689], [248, 680, 340, 776], [1284, 535, 1381, 625]];
const apagaFichas: Fx[] = RETRATOS.map(([x0, y0, x1, y1], i) =>
  apaga(`f${i}`, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 260.1 + (i === 0 ? 0 : 0.12 + i * 0.06), 0.5, "rgb(214,192,158)", "rgb(178,152,116)"));

// ---------- 4.4 · o mapa: a rede acende pelo país a partir de Londres; um fio fica vermelho («la culpa»); Garbo fica de fora ----------
const NM: [number, number][] = [[980, 154], [874, 271], [836, 357], [983, 307], [946, 374], [729, 403], [871, 471], [986, 493], [914, 564], [746, 517],
  [874, 636], [1057, 660], [986, 721], [836, 686], [743, 771], [1100, 629], [807, 221], [900, 86]];
const LONDRES = 11, CULPA: [number, number] = [8, 7];
// arestas em ordem de acender (busca em largura a partir de Londres)
const ARESTAS: [number, number][] = [[11, 15], [11, 12], [11, 10], [12, 13], [10, 13], [10, 8], [15, 7], [13, 14], [8, 6], [8, 7], [14, 9], [7, 4], [6, 9],
  [6, 4], [9, 5], [4, 2], [4, 3], [5, 2], [2, 1], [3, 1], [3, 0], [1, 16], [16, 17], [0, 17]];
const REDE0 = 263.0, REDE1 = 266.5, ROJO = 268.26;
const redeFx = svgFx((t, P, k) => {
  const passo = (REDE1 - REDE0) / ARESTAS.length, apagaResto = 1 - 0.62 * sst((t - ROJO) / 0.3);
  const out: React.ReactNode[] = [];
  const alcancado = new Map<number, number>([[LONDRES, REDE0]]);
  ARESTAS.forEach(([a, b], i) => {
    const t0 = REDE0 + i * passo, u = sst((t - t0) / (passo * 2.2));
    if (!alcancado.has(b)) alcancado.set(b, t0 + passo * 2.2);
    if (u <= 0) return;
    const [x0, y0] = P(NM[a][0], NM[a][1]), [x1, y1] = P(NM[b][0], NM[b][1]);
    const culpa = (a === CULPA[0] && b === CULPA[1]) && t >= ROJO;
    const r = culpa ? sst((t - ROJO) / 0.25) : 0, pul = culpa ? 0.8 + 0.2 * Math.sin((t - ROJO) * 7) : 1;
    out.push(<line key={`a${i}`} x1={x0} y1={y0} x2={x0 + (x1 - x0) * u} y2={y0 + (y1 - y0) * u} stroke={culpa ? "#e3241a" : "#ffd98a"} strokeWidth={(culpa ? 3.5 + 4 * r : 3.2) * k}
      strokeLinecap="round" opacity={culpa ? pul : 0.9 * apagaResto}
      style={{ filter: culpa ? "drop-shadow(0 0 6px rgba(255,40,20,.95)) drop-shadow(0 0 16px rgba(255,30,10,.7))" : "drop-shadow(0 0 5px rgba(255,210,120,.9))" }} />);
  });
  alcancado.forEach((t0, n) => {
    const u = outC((t - t0) / 0.25);
    if (u <= 0) return;
    const [x, y] = P(NM[n][0], NM[n][1]), garbo = n === LONDRES && t >= 270.48, ug = garbo ? outC((t - 270.48) / 0.3) : 0;
    const cor = garbo ? "#ffd27a" : (n === CULPA[0] || n === CULPA[1]) && t >= ROJO ? "#ff5a3c" : "#ffe7b0";
    out.push(<g key={`n${n}`} opacity={garbo ? 1 : u * (n === CULPA[0] || n === CULPA[1] ? 1 : apagaResto)}>
      <circle cx={x} cy={y} r={(7 + 10 * ug) * k} fill={cor} style={{ filter: "drop-shadow(0 0 8px rgba(255,215,130,.95))" }} />
      {garbo ? <circle cx={x} cy={y} r={(26 + 8 * Math.sin((t - 270.48) * 5)) * k} fill="none" stroke="#ffd27a" strokeWidth={4} opacity={ug} /> : null}
    </g>);
  });
  if (t >= 270.75) {
    const [x, y] = P(NM[LONDRES][0], NM[LONDRES][1]), e = outC((t - 270.75) / 0.25);
    out.push(<text key="garbo" x={x + 34 * k} y={y - 26 * k} opacity={e} style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 52, letterSpacing: 4, paintOrder: "stroke" }}
      fill="#ffd27a" stroke="#120c06" strokeWidth={9}>GARBO</text>);
  }
  return <>{out}</>;
});

// ---------- 4.5 · gaivotas por código sobre o porto (px da foto) ----------
const GAIVOTAS: [number, number, number, number, number][] = [[200, 150, 38, 1.0, 0.3], [620, 90, -30, 0.8, 1.7], [980, 220, 26, 0.7, 2.9], [1300, 120, -44, 0.9, 4.1], [420, 260, 52, 1.2, 5.3]];
const gaivotasFx = svgFx((t, P, k) => (
  <>{GAIVOTAS.map(([x0, y0, v, tam, s], i) => {
    const tt = t - 271.6, [x, y] = P(x0 + v * tt, y0 + 6 * Math.sin(tt * 1.3 + s)), a = 0.5 + 0.5 * Math.sin(tt * (7 + i) + s), L = 14 * tam * k * PXF;
    return <path key={i} d={`M ${x - L} ${y - L * 0.5 * a} Q ${x - L * 0.45} ${y - L * 0.55 * a - 3} ${x} ${y} Q ${x + L * 0.45} ${y - L * 0.55 * a - 3} ${x + L} ${y - L * 0.5 * a}`}
      fill="none" stroke="rgba(235,238,240,.9)" strokeWidth={2.6 * tam * k} strokeLinecap="round" />;
  })}</>
));

// ---------- 4.7 · o recorte da esquela: sai da mão dele, mostra-se à esquerda e voa para o envelope ----------
const CAM_RECORTE = [kp(283.35, 780, 400, 1.0, Q), kp(288.05, 760, 560, 1.1, Q, "l")];
const Recorte: React.FC<{ t: number }> = ({ t }) => {
  if (t < 285.0 || t >= 288.0) return null;
  const c = camDe(CAM_RECORTE, t), mao = proj(c, 744, 752, Q), env = proj(c, 944, 892, Q);
  const MEIO = { x: 420, y: 440 };
  const u = sst((t - 285.0) / 0.55), v = sst((t - 287.25) / 0.6);
  const x = v > 0 ? MEIO.x + (env.x - MEIO.x) * v : mao.x + (MEIO.x - mao.x) * u, y = v > 0 ? MEIO.y + (env.y - MEIO.y) * v : mao.y + (MEIO.y - mao.y) * u;
  const s = v > 0 ? 1 - 0.86 * v : 0.16 + 0.84 * u, o = (v > 0 ? 1 - lin(t, 287.6, 287.95) : outC((t - 285.0) / 0.2));
  const circ = sst((t - 285.8) / 0.7);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s.toFixed(4)}) rotate(${(-3 + 2 * v).toFixed(2)}deg)`, opacity: o }}>
      <div style={{ width: 600, padding: "18px 26px 24px", background: "linear-gradient(160deg, #ece3cc, #d6c8a6)", boxShadow: "0 22px 50px rgba(0,0,0,.7)",
        clipPath: "polygon(0 2%, 4% 0, 30% 1.5%, 62% 0, 97% 1%, 100% 4%, 99% 40%, 100% 75%, 98% 100%, 60% 98.5%, 25% 100%, 1% 98%, 0 60%)" }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, letterSpacing: 9, color: "#211a12", textAlign: "center", borderBottom: "3px solid #3a3127", paddingBottom: 2 }}>DEATHS</div>
        <div style={{ fontFamily: SERIF, fontSize: 28, lineHeight: 1.3, color: "rgba(40,32,24,.75)", marginTop: 14, whiteSpace: "nowrap", overflow: "hidden" }}><b>ASHWORTH.</b>—Nov. 20, at Walton…</div>
        <div style={{ position: "relative", fontFamily: SERIF, fontSize: 32, lineHeight: 1.3, color: "#17110b", marginTop: 14 }}>
          <b>GERBERS.</b>—Nov. 19, at Bootle, after a long illness, WILLIAM…
          <svg width={600} height={130} style={{ position: "absolute", left: -26, top: -20, overflow: "visible" }}>
            <ellipse cx={300} cy={62} rx={292} ry={62} fill="none" stroke="#3b3a3c" strokeWidth={5} opacity={0.82} pathLength={1} strokeDasharray={`${circ.toFixed(4)} 1`} />
          </svg>
        </div>
        <div style={{ fontFamily: SERIF, fontSize: 28, lineHeight: 1.3, color: "rgba(40,32,24,.75)", marginTop: 16, whiteSpace: "nowrap", overflow: "hidden" }}><b>HUGHES.</b>—Nov. 21, at Anfield…</div>
      </div>
      <div style={{ marginTop: 14, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#f3e8d2", textShadow: SOMBRA, opacity: 1 - v }}>RECONSTRUCCIÓN</div>
    </div>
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

// 237,5–242,85 · «En Londres, Garbo y Harris se sientan a escribir. Y la red empieza a crecer.»: os dois à mesa à noite (Pujol calvo
// no alto, Harris de tweed); vapor da xícara, poeira na luz da lâmpada, a lâmpada pulsa; «LONDRES · 1942»; no fim a câmera mergulha na
// folha da máquina de escrever (242,05–242,85) e o organograma nasce dela
{
  const n = "c4-01-escriben";
  F("4.1", 237.5, 242.6, { nome: n, cam: [kp(237.5, 740, 520, 1.06, Q), kp(242.9, 720, 580, 1.16, Q, "l")], luzCena: fogoLento(0.03),
    fx: [fumo(345, 815, Q - 0.02, 170, 24, 0.45, 2, "240,236,230", 4.5), poeira(0, 250, 760, 820, Q - 0.03, 80, 401, "255,236,200", 0.85),
      luz(110, 380, Q - 0.02, 260, "rgba(255,200,120,.6)", 0.35, 0.12, 4), luz(1360, 260, Q - 0.04, 300, "rgba(200,215,240,.3)", 0.2, 0.15, 7)] },
    { estilo: naMaquina });
}
// 242,6–251,3 · «Este es el organigrama real… Garbo, en el centro. Y alrededor, veintisiete personajes.»: o documento (legível; só
// anéis por cima); «GARBO» acende em «Garbo» (246,82); os 27 acendem de perto para longe e o contador sobe até 27 em «veintisiete»
P.push({ id: "4.2", a: 242.6, b: 251.3, fade: 0.5, estilo: daMaquina, fundo: (t) => <Organograma4 t={t} /> });
// 251,3–261,55 · os quatro personagens nas fichas (a08 da abertura): foco numa ficha por palavra, uma etiqueta por vez no alto; em
// «venezolano» a etiqueta dourada e a câmera sobe até ele (sai de baixo da legenda); em «Acuérdate de él» chega mais perto; em «Ninguno existía» os retratos se apagam
{
  const n = "a08-fichas";
  F("4.3", 251.3, 261.55, { nome: n, cam: [kp(251.3, 790, 560, 1.0, Q), kp(256.7, 800, 572, 1.04, Q), kp(258.2, 797, 680, 1.25, Q), kp(260.05, 797, 694, 1.37, Q), kp(261.6, 797, 700, 1.44, Q, "l")],
    luzCena: fogoLento(0.02),
    fx: [poeira(900, 0, 1536, 500, Q - 0.03, 50, 403, "255,236,200", 0.85), luz(200, 200, Q - 0.02, 260, "rgba(255,190,110,.5)", 0.3, 0.12, 8), foco,
      luzVenezolano, ...apagaFichas] },
    { tela: (t) => <Etiqueta4 t={t} /> });
}
// 261,55–271,6 · «¿Por qué tantos? Los alemanes querían una red… la culpa puede ser de uno de ellos. Nunca de Garbo.»: o mapa com fios na
// parede; a rede acende a partir de Londres (263,0–266,5); em «la culpa» (268,26) um fio fica vermelho e o resto esmaece; em «Nunca de
// Garbo» Londres fica dourada com «GARBO» ao lado
{
  const n = "c4-02-mapa-red";
  F("4.4", 261.55, 271.6, { nome: n, cam: [kp(261.55, 920, 500, 1.22, Q), kp(271.7, 935, 520, 1.34, Q, "l")], luzCena: fogoLento(0.025),
    fx: [poeira(0, 0, 700, 900, Q - 0.03, 90, 405, "255,240,215", 0.8), luz(1290, 610, Q - 0.02, 220, "rgba(255,200,120,.55)", 0.32, 0.12, 6),
      luz(150, 300, Q - 0.04, 380, "rgba(235,235,240,.3)", 0.2, 0.15, 9), redeFx] });
}
// 271,6–279,5 · «Por eso "muere" William Gerbers… De ese puerto salió una gran flota que él nunca reportó.»: o comboio deixa Liverpool
// de dia; fumaça das chaminés, gaivotas, névoa no rio; «LIVERPOOL · 1942»; «NUNCA REPORTADA» em «nunca reportó» (278,41)
{
  const n = "c4-03-flota";
  F("4.5", 271.6, 279.5, { nome: n, cam: [kp(271.6, 750, 525, 1.05, Q), kp(279.6, 860, 500, 1.24, Q, "l")],
    fx: [fumo(513, 428, Q - 0.02, 260, 50, 0.45, 3, "190,190,192", 6), fumo(1242, 412, Q - 0.03, 200, 40, 0.4, 5, "170,170,174", 7),
      fumo(1325, 420, Q - 0.03, 180, 36, 0.38, 7, "170,170,174", 7.5), fumo(1437, 398, Q - 0.03, 170, 34, 0.36, 9, "170,170,174", 8),
      nevoa(900, 560, Q - 0.02, 1500, 120, 12, 0.18, 4, "200,206,212"), gaivotasFx] },
    { tela: (t) => <Selo t={t} from={278.41} txt="NUNCA REPORTADA" x={1320} y={215} w={920} h={170} rot={-5} /> });
}
// 279,5–283,35 · «La excusa: estaba enfermo. Después, "muere".»: o retrato de Gerbers da abertura, mais perto; «ENFERMO» em «enfermo»;
// em «muere» (282,63) o rosto se apaga de novo
{
  const n = "a05-gerbers";
  F("4.6", 279.5, 283.35, { nome: n, cam: [kp(279.5, 740, 545, 1.08, Q), kp(283.4, 765, 565, 1.28, Q, "l")], luzCena: fogoLento(0.02),
    fx: [apaga("g", [[452, 375], [859, 329], [1031, 712], [529, 787]], 282.63, 0.7, "rgb(168,138,104)", "rgb(132,104,76)"),
      poeira(1000, 0, 1536, 600, Q - 0.03, 40, 407, "255,236,200", 0.8)] },
    { tela: (t) => (t >= 280.69 && t < 282.55 ? <Papel t={t} from={280.69} txt="ENFERMO" x={W / 2} /> : null) });
}
// 283,35–288,0 · «Los ingleses le piden a un periódico de verdad que publique su esquela. Garbo manda el recorte…»: Pujol recorta o aviso;
// a câmera desce do rosto às mãos; o recorte (a página da abertura em miniatura, «RECONSTRUCCIÓN») sai da mão, o lápis o circula, e voa
// para o envelope em «manda el recorte»
{
  const n = "c4-04-recorte";
  F("4.7", 283.35, 288.0, { nome: n, cam: CAM_RECORTE, luzCena: fogoLento(0.025),
    fx: [luz(124, 356, Q - 0.02, 240, "rgba(255,200,120,.55)", 0.32, 0.12, 3), poeira(1050, 0, 1536, 760, Q - 0.03, 90, 409, "255,240,215", 0.85),
      luz(1450, 300, Q - 0.04, 340, "rgba(255,236,200,.3)", 0.2, 0.15, 11)] },
    { tela: (t) => <Recorte t={t} /> });
}
// 288,0–292,5 · «…a Madrid. Y meses después, la viuda entra a la red.»: a viúva escreve (o clipe da abertura, outro trecho: de 1,15 s
// a 0,85×); «LA VIUDA» em «viuda» (290,44)
V("4.8", 288.0, 292.5, "a04-viuda", 1.15, 0.85, { tela: (t) => nome(t, "LA VIUDA", undefined, 290.44, 1530, 640, 292.45, 110) });
export const PLANOS_CAP4 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap4: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP4 || t >= FIM_CAP4) return null;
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
