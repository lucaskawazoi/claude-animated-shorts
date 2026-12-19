// ECR3 «Garbo» · o LONGO REALISTA · capítulo 7 «el mensaje» (o clímax), 454,4–536,45 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 7; entrega: H/MONTAGEM-cap7.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// A receita é a do abertura.tsx (Plano/F/V/PlanoView, o motor da foto e os efeitos IMPORTADOS do ../ecl1/cap45); os helpers privados de
// lá (Letreiro, Selo, svgFx) estão COPIADOS aqui, como no cap4.tsx, para não mexer no arquivo que vários montadores usam.
// Peças: 3 fotos novas (public/edt/ecr3l/c7-0{1,2,3}-*.jpg), 2 clipes novos (clips/c7-k-desembarco, c7-k-radio, inteiros), 3 provas IWM
// (arquivo/07, 08, 10), e da abertura o mapa b07b (duas vezes), a03-oficina-madrid e o clipe a06-pujol-escribe (outro trecho).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PlanoView, Prova, camDe, fumo, kp, luz, nevoa, poeira, proj, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import PALF from "./palavras-filme.json";

export const INICIO_CAP7 = 454.4;
export const FIM_CAP7 = 536.45;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const ARQ = (n: string) => `../../ecr3l/arquivo/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);
type Wd = { text: string; start: number; end: number };
const PAL = PALF as Wd[];

// ---------- helpers copiados do abertura.tsx ----------
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "1944", de: 454.64, ate: 458.1 },
  { txt: "6 DE JUNIO DE 1944", de: 482.0, ate: 484.45 },
  { txt: "3:00 A. M.", de: 484.81, ate: 489.4 },
  { txt: "9 DE JUNIO DE 1944", de: 508.24, ate: 511.7 },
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
const Selo: React.FC<{ t: number; from: number; txt: string; x: number; y: number; w: number; h?: number; rot?: number }> = ({ t, from, txt, x, y, w, h = w * 0.34, rot = -8 }) =>
  t < from ? null : (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 }}>
      <div style={{ position: "absolute", inset: `${h * 0.08}px ${w * 0.04}px`, background: "rgba(239,229,207,.85)", transform: `rotate(${rot}deg)`, borderRadius: 6 }} />
      <div style={{ position: "relative", isolation: "isolate" }}><Stamp txt={txt} from={from} rot={rot} w={w} h={h} /></div>
    </div>
  );
// véu escuro de um lado (para o texto não brigar com a foto)
const Lado: React.FC<{ lado: "e" | "d"; o?: number }> = ({ lado, o = 0.7 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${lado === "e" ? 90 : 270}deg, rgba(8,6,4,${o}) 0%, rgba(8,6,4,${o * 0.6}) 35%, rgba(8,6,4,0) 62%)` }} />
);
// número grande que conta até o valor (CINZEL), com uma ou duas linhas embaixo
const Grande: React.FC<{ t: number; cx: number; top: number; w: number; num?: { de: number; ate: number; v: number; pre?: string; fs: number };
  linhas: { txt: string; de: number; fs: number }[]; fim: number }> = ({ t, cx, top, w, num, linhas, fim }) => {
  const s = 1 - lin(t, fim - 0.25, fim);
  const fmt = (n: number) => n.toLocaleString("es-ES").replace(/,/g, ".").replace(/\s/g, ".");
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top, width: w, textAlign: "center", opacity: s }}>
      {num && t >= num.de ? (() => {
        const u = outC((t - num.de) / (num.ate - num.de)), v = Math.round(num.v * u), cheio = u >= 1;
        const bate = cheio ? 1 + 0.07 * Math.sin(Math.PI * clamp((t - num.ate) / 0.3)) : 1;
        return <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: num.fs, lineHeight: 1, color: cheio ? "#ffd27a" : "#f6ead2", whiteSpace: "nowrap",
          textShadow: "0 8px 30px rgba(0,0,0,.9)", transform: `scale(${bate.toFixed(3)})` }}>{num.pre ?? ""}{fmt(v)}</div>;
      })() : null}
      {linhas.map((l, i) => t >= l.de ? (
        <div key={i} style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: l.fs, letterSpacing: 4, lineHeight: 1.15, color: "#f6ead2", textShadow: SOMBRA, marginTop: 10,
          whiteSpace: "nowrap", opacity: outC((t - l.de) / 0.25), transform: `translateY(${(1 - outC((t - l.de) / 0.25)) * 18}px)` }}>{l.txt}</div>
      ) : null)}
    </div>
  );
};

// ---------- o mapa (b07b): pontos da foto 1536×1024, conferidos num recorte ampliado do Canal da Mancha ----------
const NORM: [number, number] = [750, 412];    // as praias, a leste da península de Cotentin
const CALAIS: [number, number] = [822, 350];  // a ponta da França diante de Dover
const DOVER: [number, number] = [816, 327];
const SETA_A: [number, number] = [700, 262], SETA_C: [number, number] = [800, 236], SETA_B: [number, number] = [819, 336];
const PATTON_C: [number, number] = [782, 306];
const NOME: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 46, paintOrder: "stroke" };
const ponto = (x: number, y: number, e: number, k: string, cor = "#b3261e", pul = 0) => (
  <g key={k} opacity={e}><circle cx={x} cy={y} r={(20 + 8 * pul) * e} fill="rgba(200,40,30,.25)" /><circle cx={x} cy={y} r={11} fill={cor} stroke="#f6ecd4" strokeWidth={3} /></g>
);
// a seta falsa: curva grossa da Inglaterra até Calais, que se desenha (u) e pulsa
const seta = (P: (x: number, y: number) => [number, number], u: number, o: number, pul: number, k: string) => {
  const a = P(...SETA_A), c = P(...SETA_C), b = P(...SETA_B);
  const ang = Math.atan2(b[1] - c[1], b[0] - c[0]), L = 46, A = 0.5;
  const ponta = `${b[0] + 12 * Math.cos(ang)},${b[1] + 12 * Math.sin(ang)} ${b[0] - L * Math.cos(ang - A)},${b[1] - L * Math.sin(ang - A)} ${b[0] - L * Math.cos(ang + A)},${b[1] - L * Math.sin(ang + A)}`;
  const d = `M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`, sw = 18 + 4 * pul;
  return (
    <g key={k} opacity={o} style={{ filter: `drop-shadow(0 0 ${6 + 10 * pul}px rgba(255,60,30,.8)) drop-shadow(0 4px 6px rgba(0,0,0,.6))` }}>
      <path d={d} fill="none" stroke="#f6ecd4" strokeWidth={sw + 8} strokeLinecap="round" pathLength={1} strokeDasharray={`${u.toFixed(4)} 1`} />
      <path d={d} fill="none" stroke="#c81e1e" strokeWidth={sw} strokeLinecap="round" pathLength={1} strokeDasharray={`${u.toFixed(4)} 1`} />
      {u > 0.97 ? <polygon points={ponta} fill="#c81e1e" stroke="#f6ecd4" strokeWidth={4} strokeLinejoin="round" /> : null}
    </g>
  );
};
const mapaFx = (fase: "a" | "b") => svgFx((t, P) => {
  const n = P(...NORM), ca = P(...CALAIS), dv = P(...DOVER);
  const out: React.ReactNode[] = [];
  if (fase === "a") {
    const eN = outC((t - 458.38) / 0.3), dimN = 1 - 0.45 * sst((t - 462.16) / 0.4);
    const uS = sst((t - 462.16) / 1.6), eC = outC((t - 463.86) / 0.25), pul = t >= 463.86 ? 0.5 + 0.5 * Math.sin((t - 463.86) * 6) : 0;
    if (t >= 458.38) out.push(<g key="n" opacity={dimN}>{ponto(n[0], n[1], eN, "np")}
      <text x={n[0] - 10} y={n[1] + 66} textAnchor="middle" opacity={eN} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={9}>NORMANDÍA</text></g>);
    if (t >= 462.16) out.push(seta(P, uS, 1, pul, "s"));
    if (t >= 463.86) out.push(ponto(ca[0], ca[1], eC, "cp", "#c81e1e", pul),
      <text key="ct" x={ca[0] + 30} y={ca[1] + 16} opacity={eC} style={{ ...NOME, fontSize: 54 }} fill="#f6ecd4" stroke="#1a140e" strokeWidth={9}>CALAIS</text>);
    // «el punto de Francia más cercano a Inglaterra»: o estreito Dover–Calais pisca
    if (t >= 464.74) {
      const u = sst((t - 464.74) / 0.4), pl = 0.6 + 0.4 * Math.sin((t - 464.74) * 8);
      out.push(<line key="dv" x1={dv[0]} y1={dv[1]} x2={dv[0] + (ca[0] - dv[0]) * u} y2={dv[1] + (ca[1] - dv[1]) * u} stroke="#fff2c4" strokeWidth={7} strokeDasharray="10 8"
        opacity={pl} style={{ filter: "drop-shadow(0 0 6px rgba(255,236,170,.95))" }} />);
    }
  } else {
    // 514,1–519,2: Normandía apagada; o exército de Patton brilha no sudeste da Inglaterra; a seta volta para Calais
    const ep = outC((t - 514.89) / 0.3), pp = 0.75 + 0.25 * Math.sin((t - 514.89) * 5), pc = P(...PATTON_C);
    const uS = t < 516.79 ? 1 : sst((t - 516.79) / 0.8), pul = t >= 518.39 ? 0.5 + 0.5 * Math.sin((t - 518.39) * 7) : 0.3;
    out.push(<g key="n" opacity={0.5}>{ponto(n[0], n[1], 1, "np", "#8a7a66")}
      <text x={n[0] - 10} y={n[1] + 66} textAnchor="middle" style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={9}>NORMANDÍA</text></g>);
    if (t >= 514.89) out.push(<g key="pt" opacity={ep}>
      <ellipse cx={pc[0]} cy={pc[1]} rx={150 * (0.9 + 0.1 * pp)} ry={70 * (0.9 + 0.1 * pp)} fill="rgba(255,200,90,.28)" stroke="#e8a92c" strokeWidth={5}
        style={{ filter: "drop-shadow(0 0 10px rgba(255,200,90,.9))" }} />
      <text x={pc[0] - 160} y={pc[1] + 18} textAnchor="end" style={{ ...NOME, fontSize: 54 }} fill="#ffd27a" stroke="#1a140e" strokeWidth={9}>PATTON</text></g>);
    out.push(seta(P, t < 516.79 ? 1 : uS, t < 516.79 ? 0.45 : 1, pul, "s"), ponto(ca[0], ca[1], 1, "cp", "#c81e1e", pul),
      <text key="ct" x={ca[0] + 30} y={ca[1] + 16} style={{ ...NOME, fontSize: 54 }} fill="#f6ecd4" stroke="#1a140e" strokeWidth={9}>CALAIS</text>);
  }
  return <>{out}</>;
});

// ---------- 7.1 → 7.2 · o mergulho em Calais: a câmera entra no ponto e o exército fantasma nasce dele ----------
const CAM_MAPA = [kp(454.4, 760, 470, 1.15, Q), kp(458.4, 765, 410, 1.7, Q), kp(463.9, 790, 375, 1.95, Q), kp(467.6, 815, 360, 2.2, Q, "l")];
const pontoCalais = (t: number) => proj(camDe(CAM_MAPA, t), CALAIS[0], CALAIS[1], Q);
const CAL_FIM = pontoCalais(467.6);
const naCalais = (t: number): React.CSSProperties => {
  if (t < 467.05) return {};
  const u = sst((t - 467.05) / 0.55), p = pontoCalais(t);
  return { transform: `scale(${(1 + 3 * u).toFixed(4)})`, transformOrigin: `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`, filter: `blur(${(7 * u).toFixed(2)}px)` };
};
const deCalais = (t: number): React.CSSProperties => {
  if (t >= 467.85) return {};
  const u = sst((t - 467.35) / 0.5);
  return { transform: `scale(${(0.2 + 0.8 * u).toFixed(4)})`, transformOrigin: `${CAL_FIM.x.toFixed(1)}px ${CAL_FIM.y.toFixed(1)}px` };
};

// ---------- 7.6 · o Morse por código: a linha de Londres manda «TROPAS SALIERON»; a de Madrid fica muda ----------
const MORSE: Record<string, string> = { T: "-", R: ".-.", O: "---", P: ".--.", A: ".-", S: "...", L: ".-..", I: "..", E: ".", N: "-." };
const SINAIS: { u0: number; n: number }[] = [];
let UNIDADES = 0;
"TROPAS SALIERON".split("").forEach((ch, i, arr) => {
  if (ch === " ") { UNIDADES += 4; return; }
  MORSE[ch].split("").forEach((s, j, sy) => { const n = s === "-" ? 3 : 1; SINAIS.push({ u0: UNIDADES, n }); UNIDADES += n + (j < sy.length - 1 ? 1 : 0); });
  if (i < arr.length - 1 && arr[i + 1] !== " ") UNIDADES += 3;
});
const MANDA0 = 488.75, MANDA1 = 493.3, MUDO = 494.89;
const Morse: React.FC<{ t: number }> = ({ t }) => {
  if (t < 488.6) return null;
  const e = outC((t - 488.6) / 0.3), s = 1 - lin(t, 495.6, 495.9), PX = 860 / UNIDADES, agora = ((t - MANDA0) / (MANDA1 - MANDA0)) * UNIDADES;
  const escuta = clamp((t - MANDA1) / (MUDO - MANDA1 + 0.6)), alarme = t >= MUDO ? 0.55 + 0.45 * Math.sin((t - MUDO) * 12) : 0, cursor = Math.floor(t * 2.5) % 2 === 0;
  const LBL: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 36, color: "#e9dcc0", letterSpacing: 1 };
  return (
    <div style={{ position: "absolute", left: 50, top: 50, width: 1060, height: 240, opacity: e * s, background: "rgba(10,8,6,.82)", borderLeft: "6px solid #d9a441",
      boxShadow: "0 12px 34px rgba(0,0,0,.6)" }}>
      <div style={{ ...LBL, position: "absolute", left: 26, top: 38 }}>LONDRES</div>
      <div style={{ ...LBL, position: "absolute", left: 26, top: 148, color: t >= MUDO ? "#ff8a70" : "#e9dcc0" }}>MADRID</div>
      <svg width={1060} height={240} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={230} y1={62} x2={1030} y2={62} stroke="rgba(233,220,192,.18)" strokeWidth={2} />
        {SINAIS.filter((g) => g.u0 < agora).map((g, i) => (
          <rect key={i} x={230 + g.u0 * PX * 0.92} y={42} width={Math.max(9, g.n * PX * 0.92)} height={40} rx={4} fill="#ffcf6a"
            opacity={g.u0 + g.n > agora ? 1 : 0.85} style={{ filter: "drop-shadow(0 0 4px rgba(255,200,90,.9))" }} />
        ))}
        <line x1={230} y1={170} x2={230 + 790 * escuta} y2={170} stroke={t >= MUDO ? "#ff6a50" : "rgba(233,220,192,.75)"} strokeWidth={6} opacity={t >= MUDO ? alarme : 1} />
        {t >= MANDA1 && cursor ? <rect x={236 + 790 * escuta} y={150} width={16} height={40} fill={t >= MUDO ? "#ff6a50" : "#e9dcc0"} /> : null}
      </svg>
    </div>
  );
};

// ---------- 7.7 · a bronca, palavra a palavra, com o cartão TEXTO REAL (no lado sem rosto) ----------
const CITA = PAL.filter((w) => w.start >= 498.0 && w.start < 503.5);
const Bronca: React.FC<{ t: number }> = ({ t }) => {
  if (t < 497.8) return null;
  const e = outC((t - 497.8) / 0.3), s = 1 - lin(t, 503.75, 504.0);
  return (
    <div style={{ position: "absolute", left: 50, top: 150, width: 680, opacity: e * s, background: "rgba(12,9,7,.86)", borderLeft: "8px solid #d9a441",
      padding: "34px 38px 30px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
      <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 52, lineHeight: 1.26, color: "#f4e6c8" }}>
        <span style={{ opacity: CITA.length && t >= CITA[0].start - 0.05 ? 1 : 0 }}>“</span>
        {CITA.map((w, i) => (
          <span key={i} style={{ opacity: outC((t - w.start + 0.04) / 0.14) }}>{w.text}{i === CITA.length - 1 ? "”" : " "}</span>
        ))}
      </div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: "#e9d3a6", marginTop: 22, whiteSpace: "nowrap" }}>TEXTO REAL · MENSAJE DE GARBO</div>
    </div>
  );
};

// ---------- 7.10 · o teletipo por código (sem águia, sem símbolo): datilografa, o coronel sublinha em vermelho, o carimbo de rota ----------
const TL: { txt: string; a: number; b: number; cab?: boolean }[] = [
  { txt: "TELETIPO · 22:30 · 9 DE JUNIO DE 1944", a: 519.3, b: 520.2, cab: true },
  { txt: "AGENTE EN LONDRES INFORMA:", a: 520.2, b: 520.9 },
  { txt: "EL DESEMBARCO EN NORMANDÍA ES UNA", a: 520.9, b: 521.75 },
  { txt: "MANIOBRA DE DISTRACCIÓN.", a: 521.75, b: 522.35 },
  { txt: "EL EJÉRCITO DE PATTON SIGUE EN INGLATERRA.", a: 522.4, b: 523.35 },
  { txt: "EL ATAQUE PRINCIPAL VENDRÁ DESPUÉS.", a: 523.35, b: 524.05 },
];
const PW = 1240, PH = 640, LX = 66, LY = (i: number) => 92 + i * 80 + (i > 0 ? 30 : 0), FS = 40, CW = FS * 0.6;
// a câmera do teletipo: [t, centro x, centro y no papel, escala]
const VIS: [number, number, number, number][] = [[519.2, 620, 330, 0.95], [524.3, 620, 330, 1.02], [525.55, 600, LY(3) - 12, 1.3], [527.45, 605, LY(3) - 12, 1.32],
  [528.35, 640, 360, 1.04], [529.7, 640, 360, 1.06]];
const vis = (t: number) => {
  let i = VIS.findIndex((k) => t < k[0]);
  if (i <= 0) return VIS[i === 0 ? 0 : VIS.length - 1];
  const a = VIS[i - 1], b = VIS[i], u = sst((t - a[0]) / (b[0] - a[0]));
  return [t, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
};
const SUB0 = 525.86, SUB1 = 526.55;
const Teletipo: React.FC<{ t: number }> = ({ t }) => {
  const [, fx, fy, s] = vis(t);
  const subW = "MANIOBRA DE DISTRACCIÓN".length * CW, u = sst((t - SUB0) / (SUB1 - SUB0)), y3 = LY(3) + 12;
  const sub = Array.from({ length: 25 }, (_, i) => { const x = LX - 6 + (subW + 12) * (i / 24); return `${x.toFixed(1)},${(y3 + 3 * Math.sin(i * 1.9) + i * 0.25).toFixed(1)}`; }).join(" ");
  return (
    <AbsoluteFill style={{ background: "#0b0806" }}>
      <Borrado src={PUB("a03-oficina-madrid")} t={t} a={519.2} b={529.6} s0={1.12} s1={1.2} luz={0.3} blur={12} />
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${(W / 2 - fx * s).toFixed(1)}px, ${(H / 2 - fy * s).toFixed(1)}px) scale(${s.toFixed(4)})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, background: "linear-gradient(175deg, #f1e7c9, #e2d4ad)", transform: "rotate(-0.5deg)",
          boxShadow: "0 26px 60px rgba(0,0,0,.7)", clipPath: "polygon(0 0, 100% 0, 100% 97%, 96% 100%, 90% 97.5%, 84% 100%, 78% 97.5%, 72% 100%, 66% 97.5%, 60% 100%, 54% 97.5%, 48% 100%, 42% 97.5%, 36% 100%, 30% 97.5%, 24% 100%, 18% 97.5%, 12% 100%, 6% 97.5%, 0 100%)" }}>
          {[22, PW - 22].map((x) => Array.from({ length: 9 }, (_, j) => <div key={`${x}${j}`} style={{ position: "absolute", left: x - 7, top: 30 + j * 68, width: 14, height: 14,
            borderRadius: "50%", background: "rgba(60,48,34,.35)" }} />))}
          {TL.map((l, i) => {
            const n = Math.round(l.txt.length * lin(t, l.a, l.b));
            if (n <= 0) return null;
            return <div key={i} style={{ position: "absolute", left: LX, top: LY(i) - FS, fontFamily: COURIER, fontWeight: 700, fontSize: l.cab ? 36 : FS, whiteSpace: "nowrap",
              color: l.cab ? "#5a4a36" : "#1e1710", letterSpacing: 0, borderBottom: l.cab ? "2px solid rgba(60,48,34,.5)" : undefined, paddingBottom: l.cab ? 10 : 0 }}>
              {l.txt.slice(0, n)}{n < l.txt.length ? "▌" : ""}</div>;
          })}
          <div style={{ position: "absolute", left: LX, top: LY(5) + 34, fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#8a3a2a" }}>RECONSTRUCCIÓN</div>
          {t >= SUB0 ? <svg width={PW} height={PH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <polyline points={sub} fill="none" stroke="#c4161c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${u.toFixed(4)} 1`} opacity={0.9} />
          </svg> : null}
          <Selo t={t} from={528.51} txt="HITLER" x={1065} y={578} w={320} h={116} rot={-7} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 7.13 · «LLEGARÁ SEMANAS DESPUÉS»: papel numa linha, no céu à direita (longe das silhuetas dos comandantes)
const Fim: React.FC<{ t: number }> = ({ t }) => {
  const e = outC((t - 534.96) / 0.25);
  return <div style={{ position: "absolute", right: 70, top: 64, transform: `translateY(${(1 - e) * -24}px) rotate(-2deg)`, opacity: e, background: "#f3eee2",
    padding: "8px 22px 6px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#2a2018", whiteSpace: "nowrap" }}>LLEGARÁ SEMANAS DESPUÉS</div>;
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => {
  const fim = Math.min(b + 0.1, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};
// a prova real num cartão, sobre ela mesma desfocada
const prova = (src: string, a: number, b: number, w: number, x: number, y: number, titulo = "FOTO REAL · SEÑUELOS BRITÁNICOS", oy = 0) => (t: number) => (
  <AbsoluteFill style={{ background: "#0c0a08" }}>
    <Borrado src={PUB(`arquivo/${src}`)} t={t} a={a} b={b} s0={1.15} s1={1.22} oy={oy} luz={0.32} blur={14} />
    <Prova t={t} a={a} b={b + 0.4} src={ARQ(src)} w={w} titulo={titulo} x={x} y={y} />
  </AbsoluteFill>
);

// 454,4–467,6 · «1944. Los aliados preparan el desembarco en Normandía. Y Garbo tiene una misión: que Hitler crea que la invasión de
// verdad vendrá por Calais. El punto de Francia más cercano a Inglaterra.»: o mapa da abertura, agora no Canal da Mancha; «1944»;
// NORMANDÍA na palavra (458,38); a seta falsa se desenha da Inglaterra para Calais (462,16–463,8); CALAIS em «Calais» (463,86);
// o estreito Dover–Calais pisca; no fim a câmera mergulha em Calais (467,05–467,6)
F("7.1", 454.4, 467.6, { nome: "b07b-mapa", cam: CAM_MAPA, luzCena: fogoLento(0.02),
  fx: [poeira(560, 120, 1000, 640, Q - 0.03, 60, 701, "255,236,200", 0.8), luz(160, 120, Q - 0.04, 420, "rgba(255,210,140,.35)", 0.25, 0.1, 3), mapaFx("a")] },
  { estilo: naCalais });
// 467,6–472,65 · «Para eso existe un ejército fantasma: ciento cincuenta mil hombres que no existen»: as lanchas falsas (IWM) nascem
// de Calais; o contador sobe a 150.000 em «ciento cincuenta mil», «HOMBRES / QUE NO EXISTEN» em «hombres»
P.push({ id: "7.2", a: 467.6, b: 472.65, fade: 0.5, estilo: deCalais, fundo: prova("07-lanchas-falsas", 467.4, 472.65, 900, 80, 100),
  tela: (t) => <Grande t={t} cx={1480} top={270} w={760} fim={472.65} num={{ de: 470.22, ate: 471.1, v: 150000, fs: 132 }}
    linhas={[{ txt: "HOMBRES", de: 471.17, fs: 62 }, { txt: "QUE NO EXISTEN", de: 471.62, fs: 62 }]} /> });
// 472,65–475,0 · «al mando de un general real, Patton.»: o Sherman inflável (IWM), cartão à direita; «GENERAL / PATTON» à esquerda
P.push({ id: "7.3", a: 472.65, b: 475.0, fundo: prova("08-sherman-inflavel", 472.65, 475.0, 860, 960, 110),
  tela: (t) => <Grande t={t} cx={480} top={300} w={800} fim={475.0} linhas={[{ txt: "GENERAL", de: 473.27, fs: 60 }, { txt: "PATTON", de: 473.76, fs: 118 }]} /> });
// 475,0–479,1 · «Entre Garbo y Madrid van y vienen más de quinientos mensajes de radio.»: Pujol escreve (clipe da abertura, outro
// trecho); o contador sobe a «+ DE 500» em «más de quinientos», «MENSAJES DE RADIO» em «mensajes»
V("7.4", 475.0, 479.1, "a06-pujol-escribe", 0.75, 1, { veu: () => <Lado lado="d" o={0.78} />,
  tela: (t) => <Grande t={t} cx={1560} top={330} w={640} fim={479.1} num={{ de: 476.71, ate: 477.5, v: 500, pre: "+ DE ", fs: 120 }}
    linhas={[{ txt: "MENSAJES", de: 477.53, fs: 62 }, { txt: "DE RADIO", de: 477.9, fs: 62 }]} /> });
// 479,1–482,0 · «Otros agentes dobles cuentan la misma historia.»: os soldados carregam o Sherman murcho (IWM), cartão no centro
P.push({ id: "7.5", a: 479.1, b: 482.0, fundo: prova("10-sherman-murcho", 479.1, 482.0, 820, 530, 120) });
// 482,0–488,5 · «Seis de junio. El Día D. A las tres de la mañana, Garbo intenta avisar a Madrid: las tropas ya salieron.»: o
// desembarco (Kling), inteiro a 0,77×; «6 DE JUNIO DE 1944», depois «3:00 A. M.» em «tres de la mañana» (letreiros)
V("7.6", 482.0, 488.5, "c7-k-desembarco", 0, 0.77);
// 488,5–495,9 · «Otra vez una verdad que llegaría tarde. Pero esta vez, ni eso: el operador alemán no contesta.»: o operador no Morse
// com Pujol ao lado (Kling, inteiro a 0,68×; no fim Pujol olha o relógio); a linha de Londres manda «TROPAS SALIERON» em Morse e a de
// Madrid fica muda; em «no contesta» (494,89) a linha muda pisca vermelha
V("7.7", 488.5, 495.9, "c7-k-radio", 0, 0.68, { tela: (t) => <Morse t={t} /> });
// 495,9–504,0 · «Después, Garbo los regaña: "No puedo aceptar excusas ni negligencia. Si no fuera por mis ideales, abandonaría este
// trabajo."»: Pujol aponta o papel ao operador; a frase real palavra a palavra no lado da lâmpada, cartão «TEXTO REAL · MENSAJE DE GARBO»
F("7.8", 495.9, 504.0, { nome: "c7-01-regana", cam: [kp(495.9, 660, 430, 1.08, Q), kp(504.1, 600, 395, 1.26, Q, "l")], luzCena: fogoLento(0.03),
  fx: [luz(110, 370, Q - 0.02, 240, "rgba(255,200,120,.6)", 0.35, 0.12, 4), poeira(0, 200, 600, 800, Q - 0.03, 70, 703, "255,236,200", 0.85),
    luz(1000, 300, Q - 0.04, 260, "rgba(200,215,240,.25)", 0.18, 0.12, 6), luz(1140, 520, Q - 0.04, 120, "rgba(255,220,160,.45)", 0.3, 0.15, 8)] },
  { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 497.6) / 0.4) * (1 - clamp((t - 503.7) / 0.3)) }}><Lado lado="e" o={0.6} /></AbsoluteFill>,
    tela: (t) => <Bronca t={t} /> });
// 504,0–507,9 · «Un espía falso, regañando a los nazis por no escucharlo.»: o oficial alemão da abertura lê a bronca; a câmera chega
// ao rosto dele; fumaça do cigarro, poeira na luz da persiana
F("7.9", 504.0, 507.9, { nome: "a03-oficina-madrid", cam: [kp(504.0, 790, 470, 1.1, Q), kp(507.95, 800, 420, 1.32, Q, "l")], luzCena: fogoLento(0.02),
  fx: [fumo(1180, 760, Q - 0.02, 230, 30, 0.42, 2, "225,222,215", 5), poeira(1050, 0, 1536, 700, Q - 0.03, 90, 705, "255,240,215", 0.85),
    luz(120, 480, Q - 0.02, 220, "rgba(255,200,120,.55)", 0.32, 0.12, 5), luz(1400, 300, Q - 0.04, 360, "rgba(255,236,200,.3)", 0.2, 0.15, 9)] });
// 507,9–514,1 · «Nueve de junio. Garbo manda el mensaje que lo hizo famoso. Normandía es una distracción.»: Pujol escreve à noite com
// o Big Ben na janela; vapor do chá, a lâmpada pulsa; «9 DE JUNIO DE 1944» (letreiro)
F("7.10", 507.9, 514.1, { nome: "c7-02-mensaje", cam: [kp(507.9, 740, 480, 1.04, Q), kp(514.15, 820, 445, 1.26, Q, "l")], luzCena: fogoLento(0.03),
  fx: [fumo(1142, 724, Q - 0.02, 150, 20, 0.45, 3, "240,236,230", 4.5), luz(1460, 400, Q - 0.02, 260, "rgba(255,200,120,.6)", 0.35, 0.12, 6),
    luz(40, 700, Q - 0.03, 160, "rgba(255,200,120,.45)", 0.3, 0.12, 7), luz(1160, 420, Q - 0.04, 300, "rgba(200,215,240,.25)", 0.18, 0.15, 10),
    poeira(1250, 300, 1536, 900, Q - 0.03, 50, 707, "255,236,200", 0.85)] });
// 514,1–519,2 · «El ejército de Patton sigue en Inglaterra. El ataque decisivo vendrá después, por otro lado.»: volta o mapa; PATTON
// acende no sudeste da Inglaterra em «Patton» (514,89); a seta para Calais se redesenha em «ataque» (516,79) e pulsa em «por otro lado»
F("7.11", 514.1, 519.2, { nome: "b07b-mapa", cam: [kp(514.1, 790, 345, 2.0, Q), kp(519.3, 805, 340, 2.25, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(600, 150, 1000, 600, Q - 0.03, 50, 709, "255,236,200", 0.8), mapaFx("b")] });
// 519,2–529,6 · «Según los documentos alemanes capturados, esa noche el mensaje llega al alto mando. Un coronel subraya en rojo las
// palabras maniobra de distracción. Y el mensaje llega a manos de Hitler.»: o teletipo datilografa; a câmera desce à linha; o traço
// vermelho em «maniobra de distracción» (525,86); o carimbo de rota «HITLER» em «manos» (528,51)
P.push({ id: "7.12", a: 519.2, b: 529.6, fundo: (t) => <Teletipo t={t} /> });
// 529,6–536,45 · «Al día siguiente, una división blindada que iba camino a Normandía recibe la orden de detenerse. Llegará semanas
// después.»: a coluna de Panther em silhueta ao pôr do sol; poeira da estrada, fumaça do escape; a câmera para em «detenerse»;
// carimbo «ALTO» em «orden» (533,66); «LLEGARÁ SEMANAS DESPUÉS» em «Llegará» (534,96)
F("7.13", 529.6, 536.45, { nome: "c7-03-tanques", cam: [kp(529.6, 800, 430, 1.06, Q), kp(534.04, 690, 450, 1.24, Q, "o"), kp(536.6, 688, 451, 1.245, Q, "l")],
  luzCena: fogoLento(0.015),
  fx: [nevoa(1000, 540, Q - 0.02, 900, 110, 14, 0.32, 3, "210,150,100"), fumo(880, 400, Q - 0.02, 200, 34, 0.4, 4, "70,62,58", 4),
    fumo(1130, 470, Q - 0.03, 140, 24, 0.35, 6, "90,80,72", 4.5), luz(1190, 318, Q - 0.04, 320, "rgba(255,190,110,.55)", 0.4, 0.1, 11),
    poeira(300, 300, 1536, 800, Q - 0.03, 90, 711, "255,210,150", 0.85)] },
  { tela: (t) => <>
    {t < 534.9 ? <Selo t={t} from={533.66} txt="ALTO" x={1330} y={250} w={420} h={170} rot={-6} /> : null}
    {t >= 534.96 ? <Fim t={t} /> : null}
  </> });
export const PLANOS_CAP7 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap7: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP7 || t >= FIM_CAP7) return null;
  const vs: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vs.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vs.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,12,6,.4) 100%)" }} />
      {atual.tela?.(t)}
      <Letreiro t={t} />
    </AbsoluteFill>
  );
};
