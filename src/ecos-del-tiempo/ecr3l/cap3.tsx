// ECR3 «Garbo» · o LONGO REALISTA · capítulo 3 («la puerta»), 168,4–237,5 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 3; entrega: H/MONTAGEM-cap3.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// Mesma receita do abertura.tsx: Plano/F/V/PlanoView, a foto inteira com vida por código (../ecl1/cap45), cortes secos com som.
// Fotos novas em public/edt/ecr3l/ (c2-04-lisboa, c2-06-escucha, c3-01…c3-04), o clipe c3-k-llegada em …/clips/, a prova real
// 05-tomas-harris em …/arquivo/. A ficha do GARBO é a MESMA da abertura (Ficha exportada de lá, com o tempo deslocado).
// Um mergulho só (a marca do canal): do quadrinho do Pujol que chega a Londres no mapa para o clipe da chegada (214,8–215,3).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL } from "../ecl1/filme";
import { COURIER, Clip, Foto, PlanoView, Prova, camDe, fumo, kp, luz, nevoa, poeira, proj, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import { Papel } from "../ecl1/cap7";
import { Ficha } from "./abertura";

export const INICIO_CAP3 = 168.4;
export const FIM_CAP3 = 237.5;

const W = 1920, H = 1080, Q = 10;
// caminhos (como no abertura.tsx): dir() do cap45 = «edt/ecl1/cap45/», o Clip = «edt/ecl1/<src>.mp4», a Prova = «edt/ecl1/arquivo/<src>.jpg»
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const ARQ = (n: string) => `../../ecr3l/arquivo/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);

// ---------- peças de tela ----------
// letreiro de lugar/época (o mesmo desenho do Letreiro da abertura)
const Letreiro: React.FC<{ t: number; txt: string; de: number; ate: number }> = ({ t, txt, de, ate }) => {
  if (t < de || t >= ate + 0.4) return null;
  const fs = 48, p = outC((t - de) / 0.12), w = txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, ate, ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={txt} from={de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};
// rótulo de pessoa (o desenho do Nome do ECL1, com o subtítulo legível: ≥ 30 px)
const Rotulo: React.FC<{ t: number; from: number; to?: number; txt: string; sub?: string; x: number; y: number; fs?: number; alinha?: "e" | "c" }> =
  ({ t, from, to, txt, sub, x, y, fs = 54, alinha = "c" }) => {
    if (t < from || (to !== undefined && t >= to)) return null;
    const p = outC((t - from) / 0.3), s = to === undefined ? 0 : lin(t, to - 0.25, to);
    return (
      <div style={{ position: "absolute", left: x, top: y, opacity: p * (1 - s), transform: `translate(${alinha === "c" ? "-50%" : "0"}, ${((1 - p) * 24).toFixed(1)}px)`,
        background: "rgba(24,15,9,.84)", borderLeft: "9px solid #d9a441", padding: "8px 26px 10px", boxShadow: "0 6px 18px rgba(0,0,0,.45)" }}>
        <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: fs, color: "#f6ead2", letterSpacing: 3, lineHeight: 1.1, whiteSpace: "nowrap" }}>{txt}</div>
        {sub ? <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 32, color: "#e0b257", letterSpacing: 3, lineHeight: 1.25, whiteSpace: "nowrap" }}>{sub}</div> : null}
      </div>
    );
  };
// faixa de texto embaixo (sobre a mesa, nunca sobre rosto)
const Faixa: React.FC<{ t: number; a: number; b: number; txt: string; fs?: number; y?: number; cor?: string }> = ({ t, a, b, txt, fs = 58, y = 900, cor = "#fff6e6" }) => {
  if (t < a || t >= b) return null;
  const e = outC((t - a) / 0.3), s = 1 - lin(t, b - 0.25, b);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: y, textAlign: "center", opacity: e * s, transform: `translateY(${((1 - e) * 18).toFixed(1)}px)` }}>
      <span style={{ display: "inline-block", background: "rgba(10,8,6,.78)", padding: "10px 36px 8px", fontFamily: CINZEL, fontWeight: 800, fontSize: fs,
        letterSpacing: 4, color: cor, boxShadow: "0 10px 30px rgba(0,0,0,.55)", whiteSpace: "nowrap" }}>{txt}</span>
    </div>
  );
};
const Baixo: React.FC<{ o?: number; de?: number }> = ({ o = 0.7, de = 55 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(0deg, rgba(6,5,8,${o}) 0%, rgba(6,5,8,${(o * 0.6).toFixed(2)}) ${de - 25}%, rgba(6,5,8,0) ${de}%)` }} />
);
// um recorte de foto num quadrinho (cx, cy = ponto da foto 1536×1024 no centro; s = escala)
const Quadrinho: React.FC<{ n: string; w: number; h: number; cx: number; cy: number; s: number }> = ({ n, w, h, cx, cy, s }) => (
  <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "#000" }}>
    <Img src={staticFile(PUB(`${n}.jpg`))} maxRetries={10} style={{ position: "absolute", width: 1536 * s, height: 1024 * s, left: w / 2 - cx * s, top: h / 2 - cy * s }} />
  </div>
);

// 3.1 · a mensagem interceptada e a linha até o Pujol em Lisboa
const Intercepta: React.FC<{ t: number }> = ({ t }) => {
  if (t < 173.35) return null;
  const e = outC((t - 173.35) / 0.3), uL = sst((t - 176.15) / 0.45), eQ = outC((t - 176.45) / 0.3), s = 1 - lin(t, 178.85, 179.15);
  const BX = 975, BY = 770, QX = 1440, QY = 590; // fim do bloco · canto do quadrinho
  return (
    <AbsoluteFill style={{ opacity: s }}>
      <div style={{ position: "absolute", left: 70, top: 700, opacity: e, transform: `translateY(${((1 - e) * 26).toFixed(1)}px) rotate(-1deg)`, background: "#efe8d6",
        padding: "14px 30px 16px", boxShadow: "0 14px 34px rgba(0,0,0,.7)", borderTop: "6px solid #8a2a20" }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#7a2a1e", letterSpacing: 2 }}>MENSAJE ALEMÁN INTERCEPTADO</div>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 46, color: "#221a12", whiteSpace: "nowrap" }}>AGENTE NUEVO · "EN INGLATERRA"</div>
      </div>
      {t >= 176.15 ? (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={BX} y1={BY} x2={BX + (QX - BX) * uL} y2={BY + (QY + 150 - BY) * uL} stroke="#d8382c" strokeWidth={6} strokeLinecap="round" strokeDasharray="16 10" />
        </svg>
      ) : null}
      {t >= 176.45 ? (
        <div style={{ position: "absolute", left: QX, top: QY, opacity: eQ, transform: `scale(${(0.85 + 0.15 * eQ).toFixed(3)}) rotate(1.5deg)`, background: "#f3eee2", padding: 12,
          boxShadow: "0 16px 36px rgba(0,0,0,.7)" }}>
          <Quadrinho n="c2-04-lisboa" w={400} h={280} cx={760} cy={330} s={0.44} />
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 40, color: "#2a2018", textAlign: "center", marginTop: 6 }}>EN LISBOA</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 3.2 · o diário real de Guy Liddell (tradução + o original em inglês, menor)
const Diario: React.FC<{ t: number }> = ({ t }) => {
  if (t < 180.0) return null;
  const e = outC((t - 180.0) / 0.35), eQ = outC((t - 181.25) / 0.35), s = 1 - lin(t, 185.7, 186.0);
  return (
    <div style={{ position: "absolute", left: 56, top: 250, width: 760, opacity: e * s, background: "rgba(12,9,7,.86)", borderLeft: "8px solid #d9a441",
      padding: "26px 34px 24px", boxShadow: "0 14px 40px rgba(0,0,0,.65)", transform: `translateY(${((1 - e) * 22).toFixed(1)}px)` }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#e0b257" }}>TEXTO REAL</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 1.5, color: "#e9d3a6", marginTop: 4 }}>DIARIO DE GUY LIDDELL · 30/01/1942</div>
      <div style={{ fontFamily: "Fell, Georgia, serif", fontStyle: "italic", fontSize: 56, lineHeight: 1.22, color: "#f4e6c8", marginTop: 18, opacity: eQ }}>
        “tan inexactos que no valen nada”</div>
      <div style={{ fontFamily: COURIER, fontSize: 30, lineHeight: 1.3, color: "#cbb994", marginTop: 14, opacity: eQ }}>“so grossly inaccurate as to be completely valueless”</div>
    </div>
  );
};

// 3.3 · tela dividida: uma foto em meia tela (a câmera da foto no centro da metade)
const Metade: React.FC<{ lado: "e" | "d"; f: FotoP; t: number; entra?: number }> = ({ lado, f, t, entra }) => {
  const u = entra === undefined ? 1 : sst((t - entra) / 0.4);
  if (u <= 0) return null;
  const x0 = lado === "e" ? 0 : W / 2 + 6 + (1 - u) * (W / 2);
  return (
    <div style={{ position: "absolute", left: x0, top: 0, width: W / 2 - 6, height: H, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -W / 4, top: 0, width: W, height: H }}><Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} /></div>
    </div>
  );
};

// ---------- o mapa (b07b): Lisboa → Londres «con más de un tropiezo», e o Pujol que viaja pela seta ----------
const LIS: [number, number] = [357, 843], LON: [number, number] = [795, 312];
const ROTA: [number, number][] = [LIS, [292, 735], [345, 650], [300, 575], [420, 505], [560, 450], [690, 380], LON];
const parcial = (pts: [number, number][], u: number): [number, number][] => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0);
  let falta = u * tot; const out: [number, number][] = [pts[0]];
  for (let i = 0; i < L.length; i++) {
    if (falta >= L[i]) { out.push(pts[i + 1]); falta -= L[i]; continue; }
    const k = falta / L[i]; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]); break;
  }
  return out;
};
// avanço da seta com dois tropeços (para, treme e segue): 205,9 → 208,9 («…llega por fin a los ingleses»)
const avanco = (t: number) => {
  if (t < 205.95) return 0;
  if (t < 206.7) return 0.33 * sst((t - 205.95) / 0.75);
  if (t < 207.45) return 0.33 - 0.03 * Math.sin(Math.PI * clamp((t - 206.7) / 0.35));
  if (t < 208.0) return 0.33 + 0.3 * sst((t - 207.45) / 0.55);
  if (t < 208.25) return 0.63 - 0.02 * Math.sin(Math.PI * clamp((t - 208.0) / 0.25));
  return 0.63 + 0.37 * sst((t - 208.25) / 0.65);
};
const NOMEMAPA: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 46, paintOrder: "stroke" };
const CAM_MAPA = [kp(205.85, 580, 585, 1.0, Q), kp(215.35, 600, 570, 1.08, Q, "l")];
const VIAGEM = (t: number) => sst((t - 212.1) / 2.3); // o quadrinho do Pujol de Lisboa a Londres («un espía en el que los alemanes confían. Él mismo.»)
const mapaFx: Fx = { d: Q - 0.02, r: (t, c) => {
  const P = (q: [number, number]) => { const p = proj(c, q[0], q[1], Q - 0.02); return [p.x, p.y] as [number, number]; };
  const lis = P(LIS), lon = P(LON), u = avanco(t), eLis = outC((t - 205.95) / 0.25), eLon = outC((t - 208.9) / 0.25);
  const pr = parcial(ROTA, u).map(P), fim = pr[pr.length - 1], ant = pr.length > 1 ? pr[pr.length - 2] : fim;
  const ang = (Math.atan2(fim[1] - ant[1], fim[0] - ant[0]) * 180) / Math.PI;
  const ponto = (q: [number, number], e: number) => <g opacity={e}><circle cx={q[0]} cy={q[1]} r={22 * e} fill="rgba(200,40,30,.25)" /><circle cx={q[0]} cy={q[1]} r={11} fill="#b3261e" stroke="#f6ecd4" strokeWidth={3} /></g>;
  const v = VIAGEM(t), pq = P(parcial(ROTA, v)[parcial(ROTA, v).length - 1]);
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {ponto(lis, eLis)}
        <text x={lis[0] - 26} y={lis[1] + 16} textAnchor="end" opacity={eLis} style={NOMEMAPA} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>LISBOA</text>
        {u > 0 ? <polyline points={pr.map((p) => p.map((x) => x.toFixed(1)).join(",")).join(" ")} fill="none" stroke="#b3261e" strokeWidth={7} strokeLinecap="round"
          strokeLinejoin="round" strokeDasharray="20 12" /> : null}
        {u > 0.02 && u < 0.999 ? <polygon points="0,-13 24,0 0,13" fill="#b3261e" transform={`translate(${fim[0].toFixed(1)} ${fim[1].toFixed(1)}) rotate(${ang.toFixed(1)})`} /> : null}
        {t >= 208.9 ? ponto(lon, eLon) : null}
        {t >= 208.9 ? <text x={lon[0] + 28} y={lon[1] - 18} opacity={eLon} style={NOMEMAPA} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>LONDRES</text> : null}
      </svg>
      {t >= 211.95 ? (
        <div style={{ position: "absolute", left: pq[0] - 105, top: pq[1] - 150, opacity: outC((t - 211.95) / 0.2), background: "#f3eee2", padding: 8,
          boxShadow: "0 12px 28px rgba(0,0,0,.7)", transform: `rotate(${(-2 + 3 * v).toFixed(2)}deg)` }}>
          <Quadrinho n="c2-04-lisboa" w={194} h={194} cx={750} cy={300} s={0.5} />
        </div>
      ) : null}
    </>
  );
} };
// o mergulho: o mapa cresce para dentro do quadrinho do Pujol (214,8–215,35) e o clipe da chegada nasce de lá
const MERG0 = 214.8, MERG1 = 215.35;
const noMapa = (t: number): React.CSSProperties => {
  if (t < MERG0) return {};
  const u = sst((t - MERG0) / (MERG1 - MERG0)), c = camDe(CAM_MAPA, t), p = proj(c, LON[0], LON[1], Q - 0.02);
  return { transform: `scale(${(1 + 3.2 * u).toFixed(4)})`, transformOrigin: `${p.x.toFixed(1)}px ${(p.y - 53).toFixed(1)}px`, filter: `blur(${(5 * u).toFixed(2)}px)` };
};
const daChegada = (t: number): React.CSSProperties => {
  if (t >= MERG1 + 0.5) return {};
  const u = sst((t - MERG1) / 0.5);
  return { transform: `scale(${(1.18 - 0.18 * u).toFixed(4)})`, transformOrigin: "40% 45%", filter: u < 1 ? `blur(${(3 * (1 - u)).toFixed(2)}px)` : undefined };
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => {
  const fim = Math.min(b + 0.1, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};

// 168,4–179,15 · «Los británicos interceptaban los mensajes… un agente nuevo, que decía estar en Inglaterra. Eran los de Pujol. Pero ellos
// no lo sabían.»: a sala de escuta (continua do cap. 2); a câmera corre devagar da janela para as mesas; poeira nos fachos, as lâmpadas.
// Em «agente nuevo» (173,49) o bloco da mensagem; em «Eran los de Pujol» (176,15) a linha vermelha até o quadrinho do Pujol «EN LISBOA»
{
  const n = "c2-06-escucha";
  F("3.1", 168.4, 179.15, { nome: n, cam: [kp(168.4, 721, 559, 1.138, Q, "l"), kp(179.2, 610, 620, 1.36, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(0, 0, 720, 620, Q - 0.03, 120, 301, "255,240,215", 0.9), luz(240, 120, Q - 0.04, 420, "rgba(240,236,220,.35)", 0.25, 0.18, 4),
      luz(880, 40, Q - 0.02, 160, "rgba(255,200,130,.55)", 0.3, 0.12, 6), luz(1490, 120, Q - 0.02, 150, "rgba(255,200,130,.5)", 0.3, 0.12, 8),
      luz(850, 520, Q - 0.02, 180, "rgba(255,200,120,.55)", 0.3, 0.12, 9), nevoa(800, 300, Q - 0.02, 1300, 260, 8, 0.12, 5, "230,225,215")] },
    { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 173.2) / 0.4) }}><Baixo o={0.6} de={50} /></AbsoluteFill>, tela: (t) => <Intercepta t={t} /> });
}
// 179,15–186,0 · «Uno de sus jefes anotó en su diario que eran tan inexactos que no valían nada. Los ingleses leían a un espía que no
// encontraban.»: Liddell escreve à noite (Londres na janela); chuva no vidro, fumaça do cinzeiro, a lâmpada; o cartão TEXTO REAL à esquerda
{
  const n = "c3-01-diario";
  F("3.2", 179.15, 186.0, { nome: n, cam: [kp(179.15, 740, 480, 1.02, Q), kp(186.05, 870, 590, 1.2, Q, "l")], luzCena: fogoLento(0.03),
    fx: [luz(1310, 270, Q - 0.02, 300, "rgba(255,200,120,.6)", 0.35, 0.14, 3), fumo(1000, 790, Q - 0.02, 340, 34, 0.62, 11, "230,226,220", 3.8),
      nevoa(340, 380, Q - 0.03, 600, 380, 6, 0.1, 7, "200,210,230"), poeira(900, 200, 1500, 800, Q - 0.03, 50, 311, "255,236,200", 0.75)] },
    { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 179.9) / 0.4) }}><AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(6,5,8,.55) 0%, rgba(6,5,8,.35) 40%, rgba(6,5,8,0) 55%)" }} /></AbsoluteFill>,
      tela: (t) => <Diario t={t} /> });
}
// 186,0–190,45 · «Y Pujol buscaba a los ingleses. Faltaba alguien que los uniera.»: tela dividida, a escuta à esquerda; o quarto de Lisboa
// entra pela direita em «Pujol buscaba» (186,74); em «Faltaba alguien» (188,88) a faixa no meio, sobre as mesas
P.push({ id: "3.3", a: 186.0, b: 190.45, fundo: (t) => (
  <AbsoluteFill style={{ background: "#0b0907" }}>
    <Metade lado="e" t={t} f={{ nome: "c2-06-escucha", cam: [kp(186.0, 560, 520, 1.15, Q), kp(190.5, 600, 500, 1.24, Q, "l")], luzCena: fogoLento(0.02),
      fx: [poeira(0, 0, 720, 620, Q - 0.03, 90, 331, "255,240,215", 0.9)] }} />
    <Metade lado="d" t={t} entra={186.05} f={{ nome: "c2-04-lisboa", cam: [kp(186.05, 760, 470, 1.12, Q), kp(190.5, 750, 420, 1.22, Q, "l")], luzCena: fogoLento(0.03),
      fx: [poeira(1000, 0, 1536, 700, Q - 0.03, 80, 341, "255,240,210", 0.9), luz(240, 300, Q - 0.02, 220, "rgba(255,200,120,.55)", 0.3, 0.12, 2)] }} />
  </AbsoluteFill>
), tela: (t) => <Faixa t={t} a={188.85} b={190.45} txt="FALTABA ALGUIEN QUE LOS UNIERA" fs={60} y={70} /> });
// 190,45–197,1 · «Quien abrió la puerta fue Araceli, su esposa. Ella había llevado en persona algunos de los primeros mensajes…»: Araceli
// anda pela rua de Lisboa com o elétrico atrás; a câmera recua devagar diante dela; poeira no sol, o farol do elétrico. «ARACELI» em 191,8
{
  const n = "c3-02-araceli-calle";
  F("3.4", 190.45, 197.1, { nome: n, cam: [kp(190.45, 760, 430, 1.16, Q), kp(197.15, 790, 480, 1.04, Q, "l")],
    fx: [poeira(500, 0, 1536, 700, Q - 0.03, 110, 351, "255,240,210", 0.85), luz(1312, 628, Q - 0.02, 90, "rgba(255,236,180,.8)", 0.45, 0.15, 4),
      nevoa(1250, 300, Q - 0.04, 900, 260, 10, 0.18, 6, "235,228,210")] },
    { tela: (t) => <Rotulo t={t} from={191.75} to={196.9} txt="ARACELI" x={1060} y={470} fs={62} alinha="e" /> });
}
// 197,1–205,85 · «Ahora, sin decirle nada a su marido, va a ver a un agregado naval de Estados Unidos. También en Lisboa. El agregado le
// cree.»: a sala do adido; a câmera vai do rosto dela (o pedido) ao adido que anota (o «le cree»). Rótulo dele em «agregado naval» (200,46)
{
  const n = "c3-03-agregado";
  F("3.5", 197.1, 205.85, { nome: n, cam: [kp(197.1, 640, 400, 1.2, Q), kp(201.0, 760, 470, 1.06, Q), kp(205.9, 1000, 600, 1.2, Q, "l")], luzCena: fogoLento(0.025),
    fx: [poeira(1100, 0, 1536, 700, Q - 0.03, 120, 361, "255,240,210", 0.9), luz(1350, 200, Q - 0.04, 420, "rgba(255,236,200,.35)", 0.22, 0.2, 5),
      luz(490, 470, Q - 0.02, 170, "rgba(255,200,120,.6)", 0.35, 0.12, 7), nevoa(1250, 420, Q - 0.03, 600, 300, 6, 0.1, 3, "240,230,210")] },
    { tela: (t) => <Rotulo t={t} from={200.4} to={205.7} txt="AGREGADO NAVAL DE EE. UU." sub="LISBOA" x={1290} y={600} fs={48} /> });
}
// 205,85–215,35 · «Y con más de un tropiezo, el caso llega por fin a los ingleses. Ahora Pujol sí tiene algo que ofrecer: un espía en el
// que los alemanes confían. Él mismo.»: o mapa da abertura; a seta Lisboa→Londres tropeça duas vezes e chega em «ingleses» (208,9);
// o quadrinho do Pujol viaja pela seta (212,1–214,4); «ÉL MISMO» (214,36); mergulho no quadrinho (214,8–215,35)
F("3.6", 205.85, MERG1, { nome: "b07b-mapa", cam: CAM_MAPA,
  fx: [poeira(200, 200, 1200, 1000, Q - 0.03, 130, 371, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    { d: Q - 0.025, r: (t, c) => luz(250 + 450 * sst((t - 205.85) / 9.5), 760 - 380 * sst((t - 205.85) / 9.5), Q - 0.025, 420, "rgba(255,236,190,.42)", 0.35, 0.12).r(t, c) }, mapaFx] },
  { estilo: noMapa, tela: (t) => (t >= 214.3 && t < MERG0 + 0.25 ? <Papel t={t} from={214.3} txt="ÉL MISMO" x={W / 2} /> : null) });
// 215,35–221,4 · «En abril de 1942, Pujol aterriza en Inglaterra. Por fin, del lado que él quería.»: o clipe inteiro (0,83×): o hidroavião
// no cais, ele pisa o cais e segura o chapéu ao vento no fim. «PLYMOUTH · ABRIL DE 1942»
V("3.7", MERG1, 221.4, "c3-k-llegada", 0, DUR_CLIP / (221.45 - MERG1), { estilo: daChegada,
  tela: (t) => <Letreiro t={t} txt="PLYMOUTH · ABRIL DE 1942" de={215.5} ate={219.2} /> });
// 221,4–228,35 · «Los ingleses le ponen su nombre en clave: Garbo. Como Greta Garbo, la estrella de cine. Porque era muy buen actor.»: a
// MESMA ficha da abertura (tempo deslocado: «NOMBRE EN CLAVE:» datilografa em ≈ 222,0; o carimbo GARBO cai em «Garbo.» 223,58, aqui por
// cima para ter o impacto no tempo do filme); sem imagem de Greta Garbo, só as duas faixas embaixo
const DESL = 26.74 - 223.58;
P.push({ id: "3.8", a: 221.4, b: 228.35, fundo: (t) => {
  const tA = Math.min(t + DESL, 26.7), push = 1 + 0.035 * lin(tA, 23.24, 27.8), mais = 1 + 0.04 * lin(t, 221.4, 228.4);
  return (
    <AbsoluteFill style={{ transform: `scale(${mais.toFixed(4)})`, transformOrigin: "50% 40%" }}>
      <Ficha t={tA} />
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: "50% 45%" }}>
        {t >= 223.58 ? <div style={{ position: "absolute", left: 1220 - 300, top: 420 - 102 }}><div style={{ position: "relative", isolation: "isolate" }}>
          <Stamp txt="GARBO" from={223.58} rot={-7} w={600} h={204} /></div></div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}, tela: (t) => <>
  <Faixa t={t} a={224.4} b={226.6} txt="COMO GRETA GARBO, ESTRELLA DE CINE" fs={46} y={760} />
  <Faixa t={t} a={226.65} b={228.35} txt="MUY BUEN ACTOR" fs={54} y={752} cor="#ffd27a" />
</> });
// 228,35–232,4 · «Desde ahora, Garbo es Pujol. Un solo hombre, dos nombres.»: o Pujol que escreve sorrindo (o clipe da abertura, outro trecho:
// de 1,2 s, 0,8×); «JUAN PUJOL = GARBO» grande embaixo, sobre a mesa, em «Garbo es Pujol» (229,16)
V("3.9", 228.35, 232.4, "a06-pujol-escribe", 1.2, 0.8, { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 228.9) / 0.4) }}><Baixo o={0.75} de={45} /></AbsoluteFill>,
  tela: (t) => (t < 229.1 ? null : (
    <div style={{ position: "absolute", left: 0, width: W, top: 630, textAlign: "center", opacity: outC((t - 229.1) / 0.3) * (1 - lin(t, 232.1, 232.4)) }}>
      <span style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 104, letterSpacing: 8, color: "#fff6e6", whiteSpace: "nowrap",
        textShadow: "0 6px 26px rgba(0,0,0,.95), 0 3px 0 #2a1a10", display: "inline-block", transform: `scale(${(1.06 - 0.06 * outC((t - 229.1) / 0.35)).toFixed(3)})` }}>
        JUAN PUJOL <span style={{ color: "#e0b257" }}>=</span> GARBO</span>
    </div>
  )) });
// 232,4–237,5 · «Y le dan un compañero: Tomás Harris, un oficial británico que hablaba un español perfecto.»: o aperto de mão (Harris à
// esquerda, Pujol à direita, calvo); poeira na janela, a lâmpada; «TOMÁS HARRIS · MI5» embaixo dele (233,84) e a foto real (234,7) no meio
{
  const n = "c3-04-harris";
  F("3.10", 232.4, FIM_CAP3, { nome: n, cam: [kp(232.4, 780, 480, 1.03, Q), kp(237.55, 720, 470, 1.12, Q, "l")], luzCena: fogoLento(0.025),
    fx: [poeira(900, 0, 1536, 600, Q - 0.03, 130, 381, "255,240,215", 0.9), luz(1260, 140, Q - 0.04, 420, "rgba(255,240,215,.35)", 0.22, 0.2, 3),
      luz(1080, 410, Q - 0.02, 170, "rgba(255,200,120,.6)", 0.35, 0.12, 5)] },
    { tela: (t) => <>
      <Rotulo t={t} from={233.8} txt="TOMÁS HARRIS" sub="MI5" x={420} y={780} fs={58} />
      <Prova t={t} a={234.65} b={FIM_CAP3 + 0.4} src={ARQ("05-tomas-harris")} w={250} titulo="FOTO REAL · 1942" x={790} y={70} />
    </> });
}
export const PLANOS_CAP3 = P;

// ---------- o capítulo 3 no tempo do filme (só dentro da janela; fundo opaco) ----------
export const FilmeCap3: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP3 || t >= FIM_CAP3) return null;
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
    </AbsoluteFill>
  );
};
