// Capítulo 6 do roteiro v2 (249,44–287,74 s): «Capone», contado como LENDA. Uma câmera contínua:
// rua de Chicago na chuva (o Conde chega com a mala) → corte casado no paletó → escritório do Capone no escuro, a luz acende
// no «Al Capone» → o pedido ($50.000 → $100.000) → desconfiança → mergulho no maço → o cofre do Conde (teia de aranha: não
// tocou num dólar) → calendário (MARZO, ABRIL, MAYO) cuja figura é o escritório → a devolução, a mala aberta, Capone incrédulo,
// os capangas embolsando, o presente de $5.000 → a balança da reciprocidade → a lápide «Q.E.P.D.» (roubar o Capone) →
// aperto de mão → a cena vira quadro de museu («eso era arte») → mergulho no quadro vizinho: a oficina de falsificação.
// Marca de lenda: a tela inteira vira cartão-postal (borda serrilhada creme, vinheta sépia, carimbo do correio de Chicago e
// «Cuenta la leyenda» manuscrito), presa à câmera, de 250,2 s até a moldura do museu tomar o lugar.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME } from "../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, T, YELLOW, LABEL, clamp, mergulho, outC } from "./kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, figura, nitido, FONT, DS_ESC, Retrato, portalL, Fundo, Fumaca, GOLD } from "./camadas";
import type { Fig, V2 } from "./camadas";

// ---------- cortes (no quadro exato) ----------
const A0 = 249.44, B1 = 287.74;
const T_AB = 7572 / 30, T_BC = 7859 / 30, T_CD = 7961 / 30, T_DE = 8307 / 30, T_EF = 8475 / 30, T_FG = 8579 / 30;
const DS_CHI = [40, 31.18, 20.87, 12.31, 6.0];

// ---------- peças comuns ----------
const cov = (deg: number) => { const r = (Math.abs(deg) * Math.PI) / 180, k = Math.max(FRAME.W2 / FRAME.H2, FRAME.H2 / FRAME.W2); return Math.cos(r) + k * Math.sin(r); };
// camada desenhada na profundidade dg, mas vista como se estivesse no ponto P (mundo) da profundidade dp
const pinTo = (cam: Key[], P: V2, dp: number, dg: number) => (t: number): Mv => {
  const [, cx, cy, cz] = camAt(cam, t) as number[];
  const k = (dg - cz) / (dp - cz);
  return { dx: ((cx + (P[0] - cx) * k) * F) / dg, dy: ((cy + (P[1] - cy) * k) * F) / dg, s: (dp * (dg - cz)) / (dg * (dp - cz)) };
};
// pulo curto quando uma pose nova entra (como o swap do motor)
const pulo = (t0: number) => (t: number): Mv => ({ s: t >= t0 && t < t0 + 0.15 ? 1 + 0.05 * (1 - (t - t0) / 0.15) : 1 });
// respiração que some antes de um corte para quadro (no quadro, a pessoa está parada)
const vidaAte = (cut: number, k: number) => (t: number): Mv => { const a = 1 - lin(t, cut - 0.55, cut - 0.12); return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) }; };

// ---------- o cartão-postal (a marca de lenda), preso à tela ----------
const DECKLE = (() => {
  const r = (i: number) => ((Math.sin(i * 91.7 + 3.1) * 43758.5453) % 1 + 1) % 1;
  const m = 26, W = 1920, Hh = 1080, st = 22, j = 9, p: string[] = [];
  let i = 0;
  for (let x = m; x <= W - m; x += st) p.push(`${x.toFixed(0)},${(m + (r(i++) - 0.5) * j).toFixed(1)}`);
  for (let y = m; y <= Hh - m; y += st) p.push(`${(W - m + (r(i++) - 0.5) * j).toFixed(1)},${y.toFixed(0)}`);
  for (let x = W - m; x >= m; x -= st) p.push(`${x.toFixed(0)},${(Hh - m + (r(i++) - 0.5) * j).toFixed(1)}`);
  for (let y = Hh - m; y >= m; y -= st) p.push(`${(m + (r(i++) - 0.5) * j).toFixed(1)},${y.toFixed(0)}`);
  return `M-40,-40 H${W + 40} V${Hh + 40} H-40 Z M${p.join(" L")} Z`;
})();
const opPostal = (t: number) => lin(t, 250.15, 250.5) * (1 - lin(t, 284.3, 284.85));
const Postal: React.FC = () => {
  const NOW = useNow();
  const o = opPostal(NOW);
  if (o <= 0.001) return null;
  const esc = clamp((NOW - 250.2) / 0.85), escO = 1 - lin(NOW, 257.0, 257.6);
  const sk = 1 + 1.2 * (1 - outC((NOW - 251.05) / 0.12));
  return (
    <div style={{ width: 1920, height: 1080, position: "relative", opacity: o }}>
      <style>{`@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 46%, rgba(120,70,22,0) 50%, rgba(120,70,22,.30) 78%, rgba(80,44,12,.62) 100%)" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}>
        <path d={DECKLE} fill="#eadbb6" fillRule="evenodd" />
        <path d={DECKLE} fill="none" stroke="rgba(90,55,20,.35)" strokeWidth={3} />
      </svg>
      {escO > 0.01 ? (
        <div style={{ position: "absolute", left: 66, top: 38, fontFamily: "Caveat", fontSize: 66, color: "#fff6e2", whiteSpace: "nowrap", opacity: escO,
          textShadow: "0 3px 8px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.9)", clipPath: `inset(0 ${(1 - esc) * 100}% 0 0)`, transform: "rotate(-3deg)" }}>
          Cuenta la leyenda…
        </div>
      ) : null}
      {NOW >= 251.05 ? (
        <div style={{ position: "absolute", left: 1600, top: 46, width: 250, height: 150, transform: `rotate(-11deg) scale(${sk})`, opacity: 0.8, mixBlendMode: "multiply" }}>
          <svg viewBox="0 0 250 150" style={{ width: 250, height: 150 }}>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${48 + i * 18} q 12 -9 24 0 t 24 0 t 24 0 t 24 0 t 24 0`} fill="none" stroke="#5b2a14" strokeWidth={4} />)}
            <circle cx={180} cy={75} r={62} fill="none" stroke="#5b2a14" strokeWidth={6} />
            <circle cx={180} cy={75} r={50} fill="none" stroke="#5b2a14" strokeWidth={3} />
            <text x={180} y={70} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={24} fill="#5b2a14">CHICAGO</text>
            <text x={180} y={98} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={18} fill="#5b2a14">ILL.</text>
          </svg>
        </div>
      ) : null}
    </div>
  );
};
// a camada presa à câmera: uma fatia de tempo por vez, sempre um pouco à frente da câmera (na frente de todo o resto)
const postal = (cam: Key[], a: number, b: number): Layer[] => {
  const out: Layer[] = [], seg = 0.1;
  for (let t0 = a - 0.3; t0 < b + 0.3; t0 += seg) {
    if (t0 + seg < 250.1 || t0 > 284.9) continue;
    let z = -50;
    for (let t = t0 - 0.02; t <= t0 + seg + 0.02; t += 1 / 120) z = Math.max(z, camAt(cam, t)[3] as number);
    const d = Math.max(0.6, z + 0.28);
    out.push({ html: <Postal />, w: 1920, h: 1080, x: 0, y: 0, d, sharp: true, from: t0, to: t0 + seg - 1e-4,
      mv: (t) => { const [, cx, cy, cz, cr = 0] = camAt(cam, t) as number[]; return { dx: (cx * F) / d, dy: (cy * F) / d, s: (d - cz) / d / cov(cr), rot: -cr }; } });
  }
  return out;
};

// chuva fina (traços que descem inclinados), uma camada por profundidade
const Chuva: React.FC<{ w: number; h: number; n: number; seed: number; v: number }> = ({ w, h, n, seed, v }) => {
  const NOW = useNow();
  const r = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233 + seed) * 43758.5453) % 1 + 1) % 1;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const L = h * (0.025 + 0.03 * r(i, 1)), y = ((r(i, 2) * h + NOW * v * h) % (h + L)) - L;
        return <div key={i} style={{ position: "absolute", left: r(i, 3) * w, top: y, width: 2.2, height: L, transform: "rotate(12deg)",
          background: "linear-gradient(rgba(210,225,255,0), rgba(210,225,255,.55))", borderRadius: 2 }} />;
      })}
    </div>
  );
};

// brilho pulsando (cinza do charuto no escuro, dinheiro que reluz)
const Brilho: React.FC<{ w: number; h: number; cor: string; t0?: number }> = ({ w, h, cor, t0 = 0 }) => {
  const NOW = useNow();
  const k = 0.75 + 0.25 * Math.sin((NOW - t0) * 9) * Math.sin((NOW - t0) * 3.7);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: k, background: `radial-gradient(circle, ${cor} 0, rgba(255,160,60,.35) 30%, rgba(255,140,40,0) 70%)` }} />;
};
const Estrelas: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: "15% 10%", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,170,.55), rgba(255,220,120,0) 70%)", opacity: clamp(p / 0.2) }} />
      {[[0.2, 0.35, 0], [0.75, 0.25, 0.3], [0.55, 0.6, 0.6], [0.35, 0.7, 0.15], [0.85, 0.6, 0.45]].map(([x, y, ph], i) => {
        const s = Math.max(0, Math.sin((p - ph) * 7)) * clamp((p - ph) / 0.1);
        return <svg key={i} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x * w - h * 0.12, top: y * h - h * 0.12, width: h * 0.24, height: h * 0.24, transform: `scale(${s}) rotate(${p * 90}deg)` }}>
          <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" fill="#fff6c8" /></svg>;
      })}
    </div>
  );
};

// =====================================================================================================================
// A · rua de Chicago fatiada (249,44 → 252,4): chuva, o Conde chega andando com a mala; vira cartão-postal no «cuenta la
// leyenda»; a câmera mergulha no paletó dele (corte casado com o escritório).
// =====================================================================================================================
const CM = "conde-mala", CA_D = 12.31, CA_H = 555;
const [CA_X, CA_Y] = Wp(470, 812, CA_D);
const andaA = (t: number) => -1050 * (1 - outC(lin(t, 249.72, 251.6)));          // deslocamento em mundo
const bob = (t: number, a: number, b: number) => -Math.abs(Math.sin(t * 8.4)) * 9 * (1 - lin(t, b - 0.15, b)) * lin(t, a, a + 0.05);
const faceA = (t: number): V2 => { const f = face(CM, CA_X, CA_H, CA_Y); return [f[0] + andaA(t), f[1]]; };
const paletoA: V2 = pt(CM, CA_X, 0.42, 0.45, CA_H, CA_Y);
const camA: Key[] = [
  K(A0, [0, 0], 0, 0), K(250.35, [-160, 60], 1.2, 0, "io"), K(251.15, [CA_X + 60, 120], 3.4, -1, "io"),
  K(251.75, [faceA(251.75)[0] + 40, faceA(251.75)[1] + 120], 5.6, 0, "io"),
  // voo até o paletó (distância final 0,43 → mesmo enquadramento do primeiro quadro do escritório)
  ...mergulho(251.75, T_AB, [faceA(251.75)[0] + 40, faceA(251.75)[1] + 120], 5.6, paletoA, CA_D, (1400 * 0.43) / CA_D).slice(1),
];
const sA: Shot = { a: A0, b: T_AB, fade: 0,
  focus: (t) => (t < 250.6 ? 12.31 : CA_D),
  layers: [FONT, ...nitido(BGP("prof/cen-chicago-rua", DS_CHI)),
    Pg(CM, CA_X, CA_Y, CA_D, CA_H, { life: 0, mv: (t) => ({ dx: (andaA(t) * F) / CA_D, dy: (bob(t, 249.72, 251.6) * F) / CA_D, rot: Math.sin(t * 8.4) * 1.5 * (1 - lin(t, 251.45, 251.6)) }) }),
    H((w, h) => <Chuva w={w} h={h} n={70} seed={1} v={1.3} />, -300, -100, 9.5, 3600, 2200, { from: A0 + 0.3 }),
    H((w, h) => <Chuva w={w} h={h} n={45} seed={7} v={1.7} />, -300, -100, 7.0, 2700, 1700, { from: A0 + 0.3, mv: (t) => ({ o: 0.8 * (1 - lin(t, 251.9, 252.2)) }) }),
    ...postal(camA, A0, T_AB)],
  cam: camA };

// =====================================================================================================================
// B · escritório do Capone fatiado (252,4 → 261,95): sai do paletó, o escritório no escuro (só a brasa do charuto);
// a luz acende no «Al Capone»; o pedido ($50.000 → $100.000 em 2 meses); desconfiança; o maço; mergulho no maço.
// =====================================================================================================================
const DE = 10.81;
const CON: V2 = Wp(620, 880, DE), CAP: V2 = Wp(930, 880, DE), CAPG: V2 = Wp(1090, 690, 18.64);
const CO_H = 508, CP_H = 520, CG_H = 662;
const CD = "v6-capone-desconfia", CS = "c1-capone-serio";
const andaB = (t: number) => -150 * (1 - outC(lin(t, T_AB - 0.05, 253.1)));
const paletoB = (t: number): V2 => { const p = pt(CM, CON[0], 0.42, 0.45, CO_H, CON[1]); return [p[0] + andaB(t), p[1]]; };
const capF: V2 = face(CD, CAP[0], CP_H, CAP[1]);
const conF: V2 = face("conde-apresenta", CON[0], CO_H, CON[1], true);
const brasa: V2 = pt(CD, CAP[0], 0.32, 0.3, CP_H, CAP[1]);
const maco: V2 = pt(CS, CAP[0], 0.18, 0.46, CP_H, CAP[1]);
const camB: Key[] = [
  K(T_AB, paletoB(T_AB), DE - 0.4, 0), K(253.05, [40, 130], 2.2, 0, "o"), K(254.25, [150, 140], 3.0, 0, "l"),
  K(254.95, [capF[0] - 30, capF[1] + 70], 3.4, 0, "l"), K(255.15, capF, 6.6, 0, "o", 30), K(255.9, capF, 6.3, -1, "l", 30),
  K(256.55, [10, 120], 2.4, 0, "io"), K(257.65, [conF[0] + 70, conF[1] - 20], 4.2, 1, "io"), K(258.85, [capF[0] - 120, capF[1] - 10], 3.6, 0, "io"), K(259.5, [capF[0] - 100, capF[1] - 5], 3.8, 0, "l"),
  K(259.98, capF, 6.0, 0, "o", 20), K(260.95, capF, 6.35, 1, "l", 20), K(261.5, maco, 7.0, 0, "io"),
  ...mergulho(261.5, T_BC, maco, 7.0, maco, DE, (1400 * 0.4) / DE).slice(1),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, hits: [254.99], atmos: { poeira: 14, seed: 61 },
  focus: DE,
  layers: [FONT, ...BGP("prof/cen-capone-escritorio", DS_ESC),
    Pg("v6-capangas", CAPG[0], CAPG[1], 18.64, CG_H, { life: 0.6 }),
    Pg(CM, CON[0], CON[1], DE, CO_H, { life: 0, to: 256.0, mv: (t) => ({ dx: (andaB(t) * F) / DE, dy: (bob(t, T_AB, 253.1) * F) / DE, rot: Math.sin(t * 8.4) * 1.5 * (1 - lin(t, 252.95, 253.1)) }) }),
    Pg("conde-apresenta", CON[0], CON[1], DE, CO_H, { flip: true, from: 256.0, mv: pulo(256.0) }),
    Pg(CD, CAP[0], CAP[1], DE, CP_H, { swap: [[261.47, CS + ".png"]] }),
    // o escuro: tudo apagado, menos uma luz fraca no Conde; acende no «Al Capone»
    H((w, h) => <Fundo w={w} h={h} bg={`radial-gradient(circle at 50% 52%, rgba(12,6,2,.12) 0, rgba(8,4,2,.58) ${0.13 * w}px, rgba(4,2,1,.86) ${0.27 * w}px)`} />, CON[0], 180, 5.9, 2300, 1500,
      { to: 255.2, mv: (t) => ({ o: lin(t, 252.56, 252.8) * (1 - lin(t, 254.97, 255.12)) }) }),
    { ...H((w, h) => <Brilho w={w} h={h} cor="rgba(255,120,40,.95)" />, 0, 0, 5.85, 34, 34, { to: 255.2 }), mv: pinTo(camB, brasa, DE, 5.85) },
    T("  AL CAPONE  ", CAP[0], -12, 10.6, 36, 254.99, GOLD, 0.25, 256.35),   // logo acima do chapéu do Capone
    T("$50.000", CON[0] + 70, -15, 10.6, 50, 256.49, YELLOW, 0, 259.55),
    T("× 2 = $100.000", CAP[0] - 30, -52, 10.6, 46, 258.46, YELLOW, 0.2, 259.55),
    T("EN 2 MESES", CAP[0] - 30, 4, 10.6, 32, 258.96, LABEL, 0, 259.55),
    ...postal(camB, T_AB, T_BC)],
  cam: camB };

// =====================================================================================================================
// C · o quarto do Conde (261,95 → 265,37): do maço guardado no cofre, teia de aranha («ni un dólar»), o Conde tramando;
// o calendário perde MARZO e ABRIL; a figura de MAYO é o escritório do Capone — mergulho nela.
// =====================================================================================================================
const MAC: V2 = Wp(988, 424, 10), MAC_H = 57 * PX;
const CPN = "conde-pensa", CPN_H = 500 * PX;
const [CPN_X, CPN_Y] = Wp(330, 815, 10);
const CAL: V2 = Wp(765, 272, 10), CAL_W = 150 * PX, CAL_H = 196 * PX;
const PIC: V2 = Wp(765, 227, 10), PIC_HP = 91 * PX;
const TEIA: V2 = Wp(948, 222, 10), TEIA2: V2 = Wp(948, 462, 10), TEIA_W = 125, TEIA_H = 160;
// pessoas do escritório (D) — também dentro da figura do calendário
const D_CONDE: Fig = { src: "conde-cara-longa", x: CON[0], yF: CON[1], d: DE, hw: CO_H };
const D_CAPO: Fig = { src: CD, x: CAP[0], yF: CAP[1], d: DE, hw: CP_H };
const D_CAPG: Fig = { src: "v6-capangas", x: CAPG[0], yF: CAPG[1], d: 18.64, hw: CG_H };

const Teia: React.FC<{ w: number; h: number; t0: number; t1: number; vira?: boolean }> = ({ w, h, t0, t1, vira }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1);
  const fios = 9, voltas = 7, R = Math.hypot(w, h);
  const aneis = Array.from({ length: voltas }, (_, k) => {
    const rr = (R * (k + 1)) / (voltas + 0.5), pts = Array.from({ length: fios }, (_, i) => { const a = (Math.PI / 2) * (i / (fios - 1)); return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; });
    return `M${pts.join(" Q")}`.replace(/Q/g, " L ");
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "hidden", transform: vira ? "scaleY(-1)" : undefined }}>
      <g stroke="rgba(235,235,240,.8)" strokeWidth={w * 0.012} fill="none" strokeLinecap="round">
        {Array.from({ length: fios }, (_, i) => { const a = (Math.PI / 2) * (i / (fios - 1)); return <line key={i} x1={0} y1={0} x2={Math.cos(a) * R} y2={Math.sin(a) * R} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(p * 1.6)} />; })}
        {aneis.map((d, k) => <path key={k} d={d} opacity={clamp(p * voltas * 1.25 - k)} />)}
      </g>
    </svg>
  );
};
const MESES: [string, string][] = [["MARZO", "cen-chicago-rua"], ["ABRIL", "cen-beco-chicago"], ["MAYO", ""]];
const Folha: React.FC<{ w: number; h: number; mes: string; img: string }> = ({ w, h, mes, img }) => {
  const k = w / 150;
  return (
    <div style={{ width: w, height: h, background: "linear-gradient(#f6eedb, #eadcbc)", boxShadow: "0 4px 10px rgba(0,0,0,.45)", position: "relative", borderRadius: 3 * k }}>
      {img ? <Img src={staticFile(`ecos/${img}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 7 * k, top: 6.5 * k, width: 136 * k, height: 91 * k, objectFit: "cover" }} /> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 103 * k, textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 21 * k, color: "#9a1c1c", letterSpacing: 2 * k }}>{mes}</div>
      <div style={{ position: "absolute", left: 12 * k, right: 12 * k, top: 133 * k, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", rowGap: 2 * k,
        fontFamily: "Georgia, serif", fontSize: 8.5 * k, color: "#3b3328", textAlign: "center" }}>
        {Array.from({ length: 31 }, (_, i) => <div key={i}>{i + 1}</div>)}
      </div>
    </div>
  );
};
const arranca = (t0: number) => (t: number): Mv => { const p = clamp((t - t0) / 0.38); return { dy: -p * 240, dx: p * 140, rot: p * 32, o: 1 - p * p }; };
const camC: Key[] = [
  K(T_BC, MAC, 10 - 0.83, 0), K(262.7, [MAC[0] - 40, MAC[1] + 40], 6.6, 0, "o"),
  K(263.45, [Wp(700, 560, 10)[0], Wp(700, 560, 10)[1]], 2.0, -1, "io"),
  K(264.0, [PIC[0], PIC[1] + 70], 4.8, 0, "io"), K(264.55, [PIC[0], PIC[1] + 30], 5.4, 0, "l"),
  ...mergulho(264.58, T_CD, [PIC[0], PIC[1] + 28], 5.45, PIC, 10, PIC_HP).slice(1),
];
const sC: Shot = { a: T_BC, b: T_CD, fade: 0, atmos: { poeira: 12, seed: 23 },
  focus: 10,
  layers: [FONT, BG("cen-cofre"),
    { ...Pg("v6-macos", MAC[0], MAC[1] + MAC_H / 2, 10, MAC_H, { life: 0, shadow: false }), d: 9.995 },
    H((w, h) => <Teia w={w} h={h} t0={262.45} t1={263.55} />, TEIA[0] + TEIA_W / 2, TEIA[1] + TEIA_H / 2, 9.99, TEIA_W, TEIA_H),
    H((w, h) => <Teia w={w} h={h} t0={262.75} t1={263.6} vira />, TEIA2[0] + 45, TEIA2[1] - 55, 9.99, 90, 110),
    Pg(CPN, CPN_X, CPN_Y, 10, CPN_H, { life: 1 }),
    H((w, h) => <Fundo w={w} h={h} bg="linear-gradient(#5a3a22, #3a2412)" />, CAL[0], CAL[1] - 4, 9.999, CAL_W + 10, CAL_H + 14),
    H((w, h) => <Folha w={w} h={h} mes={MESES[2][0]} img="" />, CAL[0], CAL[1], 9.998, CAL_W, CAL_H),
    portalL((w, h) => <Retrato bg="cen-capone-escritorio" figs={[D_CAPG, D_CAPO, D_CONDE]} w={w} h={h} moldura="foto" />, PIC[0], PIC[1], 9.997, PIC_HP),
    H((w, h) => <Folha w={w} h={h} mes={MESES[1][0]} img={MESES[1][1]} />, CAL[0], CAL[1], 9.996, CAL_W, CAL_H, { to: 264.85, mv: arranca(264.45) }),
    H((w, h) => <Folha w={w} h={h} mes={MESES[0][0]} img={MESES[0][1]} />, CAL[0], CAL[1], 9.995, CAL_W, CAL_H, { to: 264.5, mv: arranca(264.1) }),
    ...postal(camC, T_BC, T_CD)],
  cam: camC };

// =====================================================================================================================
// D · a devolução (265,37 → 276,9): sai da figura do calendário; cara longa; «el negocio fracasó» (gráfico que despenca);
// a mala aberta cai no tapete e reluz; Capone incrédulo; os capangas embolsando («nadie devolvía nada»); o presente.
// =====================================================================================================================
const CI = "v6-capone-incredulo", CPR = "v6-capone-presente";
const conDF: V2 = face("conde-cara-longa", CON[0], CO_H, CON[1]);
const capIF: V2 = face(CI, CAP[0], CP_H, CAP[1]);
const capPF: V2 = face(CPR, CAP[0], CP_H, CAP[1], true);
const presente: V2 = pt(CPR, CAP[0], 0.86, 0.26, CP_H, CAP[1], true);
const MALA: V2 = Wp(775, 905, DE), MALA_H = 175;
const capgF: V2 = [CAPG[0], CAPG[1] - CG_H * 0.75];
const cai = (t0: number, t1: number, alto: number) => (t: number): Mv => {
  const p = clamp((t - t0) / (t1 - t0)), q = t - t1;
  const quica = q > 0 ? Math.abs(Math.sin(q * 16)) * Math.exp(-q * 9) * 22 : 0;
  return { dy: -((1 - p * p) * alto + quica), o: clamp((t - t0) / 0.05) };
};
const Grafico: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.5);
  return (
    <svg viewBox="0 0 220 160" style={{ width: w, height: h }}>
      <path d="M14 8 V146 H210" fill="none" stroke="rgba(250,248,240,.9)" strokeWidth={6} strokeLinecap="round" />
      <path d="M22 30 L70 52 L96 40 L132 96 L156 84 L196 138" fill="none" stroke="#e0302a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <path d="M178 138 L200 142 L198 118" fill="none" stroke="#e0302a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.95 ? 1 : 0} />
    </svg>
  );
};
const camD: Key[] = [
  K(T_CD, [0, 0], 0, 0), K(266.15, conDF, 5.4, 0, "o", 40), K(266.95, [conDF[0] + 15, conDF[1] + 30], 5.6, 1, "l", 40),
  K(267.7, [10, 60], 2.6, 0, "io"), K(268.5, [MALA[0] - 20, 250], 3.0, 0, "io"), K(268.78, [MALA[0], MALA[1] - 60], 6.6, 0, "o"),
  K(270.25, [MALA[0] + 15, MALA[1] - 55], 6.9, -1, "l"), K(270.7, capIF, 6.3, 0, "o", 20), K(272.25, capIF, 6.65, 1, "l", 20),
  K(273.0, [640, capgF[1] + 40], 4.5, 0, "io"), K(274.45, [660, capgF[1] + 35], 4.9, -1, "l"),
  K(275.05, [capPF[0] - 60, capPF[1] + 40], 5.2, 0, "io"), K(275.3, [capPF[0] - 90, capPF[1] + 30], 6.0, 0, "o"),
  K(276.3, [20, 100], 3.4, 0, "io"), K(277.3, [20, 90], 3.0, 0, "l"),
];
const sD: Shot = { a: T_CD, b: T_DE, fade: 0, hits: [275.16], atmos: { poeira: 14, seed: 31 },
  focus: (t) => DE + (18.64 - DE) * lin(t, 272.55, 272.85) * (1 - lin(t, 274.45, 274.75)),
  layers: [FONT, ...nitido(BGP("prof/cen-capone-escritorio", DS_ESC)),
    figura(D_CAPG, T_CD, 2.2, { swap: [[272.43, "v6-capangas-pegam.png"]] }),
    figura(D_CONDE, T_CD, 0.7, { to: 267.27 }),
    Pg("conde-desculpa", CON[0], CON[1], DE, CO_H, { from: 267.27, to: 275.2, mv: pulo(267.27) }),
    Pg("conde-surpreso", CON[0], CON[1], DE, CO_H, { from: 275.2, mv: pulo(275.2) }),
    figura(D_CAPO, T_CD, 1.6, { swap: [[270.44, CI + ".png"]], to: 274.62 }),
    Pg(CPR, CAP[0], CAP[1], DE, CP_H, { flip: true, from: 274.62, mv: pulo(274.62) }),
    Pg("v6-maleta-dinheiro", MALA[0], MALA[1], DE - 0.02, MALA_H, { from: 268.45, life: 0, mv: cai(268.45, 268.68, 700) }),
    H((w, h) => <Estrelas w={w} h={h} t0={269.55} />, MALA[0], MALA[1] - MALA_H * 0.6, DE - 0.04, 280, 170, { from: 269.55, to: 272.4 }),
    H((w, h) => <Grafico w={w} h={h} t0={267.6} />, 20, -40, 10.6, 220, 160, { from: 267.6, to: 268.9 }),
    T("?!", capIF[0] + 140, capIF[1] - 60, 10.6, 130, 270.62, YELLOW, 0, 272.4),
    T("$5.000", presente[0] - 10, presente[1] - 85, 10.6, 52, 275.16, GOLD, 0.2, 277.2),
    ...postal(camD, T_CD, T_DE)],
  cam: camD };

// =====================================================================================================================
// E · a reciprocidade (276,9 → 282,5): a balança dourada entre os dois; «honesto» pesa o prato do Conde; «le debo» (o
// presente) volta a equilibrar; «Y el Conde lo sabía» — piscadela.
// =====================================================================================================================
const BAL: V2 = [10, -40], BAL_D = 10.5, BAL_W = 600, BAL_H = 420;
const mola = (u: number) => (u <= 0 ? 0 : 1 - Math.exp(-u * 6) * Math.cos(u * 14));
const angBal = (t: number) => 16 * mola(t - 278.5) * (1 - mola(t - 280.88));
const Balanca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const th = (angBal(NOW) * Math.PI) / 180, pop = outC((NOW - 276.93) / 0.25);
  const E = (s: number): V2 => [300 + s * 230 * Math.cos(th), 60 + (s < 0 ? 1 : -1) * 230 * Math.sin(th)];
  const prato = (s: number, conteudo: React.ReactNode, rot: string, tRot: number) => {
    const [ex, ey] = E(s), py = ey + 165;
    return (
      <g key={s}>
        <line x1={ex} y1={ey} x2={ex - 62} y2={py} stroke="#8a6a24" strokeWidth={3} />
        <line x1={ex} y1={ey} x2={ex + 62} y2={py} stroke="#8a6a24" strokeWidth={3} />
        <line x1={ex} y1={ey} x2={ex} y2={py - 4} stroke="#8a6a24" strokeWidth={3} />
        <g transform={`translate(${ex} ${py})`}>{conteudo}</g>
        <path d={`M${ex - 78} ${py} Q ${ex} ${py + 48} ${ex + 78} ${py} Z`} fill="url(#ouro)" stroke="#5a3608" strokeWidth={3} />
        <text x={ex} y={py + 86} textAnchor="middle" fontFamily="Baloo" fontSize={40} fill="#ffd84a" stroke="#000" strokeWidth={9} paintOrder="stroke"
          opacity={clamp((NOW - tRot) / 0.12)}>{rot}</text>
      </g>
    );
  };
  const cair = (t0: number) => { const p = clamp((NOW - t0) / 0.24); return { y: -(1 - p * p) * 320, o: clamp((NOW - t0) / 0.05) }; };
  const cm = cair(278.26), cg = cair(280.64);
  return (
    <svg viewBox="0 0 600 420" style={{ width: w, height: h, overflow: "visible", opacity: clamp((NOW - 276.93) / 0.1), transform: `scale(${0.6 + 0.4 * pop})` }}>
      <defs><linearGradient id="ouro" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6d77c" /><stop offset="0.5" stopColor="#c9962e" /><stop offset="1" stopColor="#7a4d10" /></linearGradient></defs>
      <rect x={291} y={60} width={18} height={318} fill="url(#ouro)" stroke="#5a3608" strokeWidth={3} />
      <path d="M220 410 L380 410 L352 376 L248 376 Z" fill="url(#ouro)" stroke="#5a3608" strokeWidth={3} />
      <g transform={`rotate(${-angBal(NOW)} 300 60)`}>
        <rect x={66} y={53} width={468} height={14} rx={7} fill="url(#ouro)" stroke="#5a3608" strokeWidth={3} />
      </g>
      <circle cx={300} cy={60} r={16} fill="url(#ouro)" stroke="#5a3608" strokeWidth={3} />
      {prato(-1, NOW >= 278.26 ? <image href={staticFile("ecos/v6-maleta-dinheiro.png")} x={-62} y={-96 + cm.y} width={124} height={102} opacity={cm.o} /> : null, "HONESTO", 278.3)}
      {prato(1, NOW >= 280.64 ? <g opacity={cg.o} transform={`translate(0 ${cg.y})`}>
        <image href={staticFile("ecos/v6-macos.png")} x={-52} y={-74} width={104} height={75} />
        <path d="M-14 -80 q-22 -18 -4 -24 q10 0 18 18 q8 -18 18 -18 q18 6 -4 24 Z" fill="#d42020" stroke="#7a0c0c" strokeWidth={2} /></g> : null, "LE DEBO", 280.17)}
    </svg>
  );
};
const D_SOR = "conde-sorriso";
const conSF: V2 = face(D_SOR, CON[0], CO_H, CON[1]);
const pratoE = (s: number): V2 => [BAL[0] + s * 230, BAL[1] - BAL_H / 2 + 60 + 190];
const camE: Key[] = [
  K(T_DE - 0.2, [20, 40], 1.6, 0), K(277.9, [10, -20], 2.3, 0, "io"), K(278.75, [pratoE(-1)[0] + 30, pratoE(-1)[1] + 40], 4.1, 1, "io"),
  K(279.6, [pratoE(-1)[0] + 60, pratoE(-1)[1] + 30], 4.0, 0, "l"), K(280.55, [pratoE(1)[0] - 30, pratoE(1)[1] + 20], 4.2, -1, "io"),
  K(281.15, [10, -10], 2.5, 0, "io"), K(281.95, [-60, conSF[1] + 25], 6.0, 0, "o"), K(282.8, [-55, conSF[1] + 30], 6.2, 1, "l"),   // a piscadela com a balança inteira (LE DEBO dentro)
];
const sE: Shot = { a: T_DE, b: T_EF, atmos: { poeira: 12, seed: 37 },
  focus: (t) => (t < 281.3 ? BAL_D : DE),
  layers: [FONT, ...BGP("prof/cen-capone-escritorio", DS_ESC),
    Pg("v6-capangas-pegam", CAPG[0], CAPG[1], 18.64, CG_H, { life: 0.6 }),
    Pg("conde-calmo", CON[0], CON[1], DE, CO_H, { to: 281.46 }),
    Pg(D_SOR, CON[0], CON[1], DE, CO_H, { from: 281.46, mv: pulo(281.46) }),
    Pg(CPR, CAP[0], CAP[1], DE, CP_H, { flip: true }),
    H((w, h) => <Balanca w={w} h={h} />, BAL[0], BAL[1], BAL_D, BAL_W, BAL_H, { from: 276.9 }),
    T("  RECIPROCIDAD  ", BAL[0], BAL[1] - BAL_H / 2 - 50, BAL_D - 0.1, 44, 276.93, GOLD, 0.35),
    ...postal(camE, T_DE, T_EF)],
  cam: camE };

// =====================================================================================================================
// F · «Robarle a Capone era morir» (282,5 → 285,97): a luz cai, a lápide «Q.E.P.D.» brota do tapete (soco no «morir»);
// volta a luz, fumaça do charuto cobre a troca para o aperto de mão; a câmera recua até a pintura inteira (vira quadro).
// =====================================================================================================================
const LAP_D = 6.2, LAP: V2 = Wp(520, 985, LAP_D), LAP_H = 225;   // lápide no tapete da frente (fatia p4)
const PAR: Fig = { src: "c1-capone-aperto", x: (CON[0] + CAP[0]) / 2, yF: CON[1], d: DE, hw: 560 };
const capF2: V2 = face(CD, CAP[0], CP_H, CAP[1]);
const Lapide: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const sobe = outC(lin(NOW, 283.8, 284.2)), desce = lin(NOW, 284.42, 284.75) ** 2;
  const y = (1 - sobe + desce) * h, tremor = NOW > 283.8 && NOW < 284.25 ? Math.sin(NOW * 90) * w * 0.012 : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: tremor, top: y, width: w, height: h }}>
        <Img src={staticFile("ecos/v6-lapida.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
        <div style={{ position: "absolute", left: w * 0.12, width: w * 0.72, top: h * 0.2, textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700,
          color: "#4d4d50", textShadow: "0 2px 0 rgba(255,255,255,.35), 0 -1px 0 rgba(0,0,0,.4)" }}>
          <div style={{ fontSize: w * 0.17, letterSpacing: w * 0.005 }}>Q.E.P.D.</div>
          <div style={{ fontSize: w * 0.12, fontStyle: "italic", marginTop: h * 0.04, lineHeight: 1.1 }}>le robó<br />a Capone</div>
        </div>
      </div>
    </div>
  );
};
const Poeira: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp(p / 0.08) * (1 - lin(NOW, t0 + 0.35, t0 + 0.8)) }}>
      {[-0.32, -0.12, 0.1, 0.3].map((x, i) => { const r = h * (0.35 + 0.3 * clamp(p / 0.5)); return <div key={i} style={{ position: "absolute", left: w * (0.5 + x * (1 + p)) - r, top: h * 0.7 - r - p * h * 0.15,
        width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(190,170,150,.8), rgba(190,170,150,0) 70%)" }} />; })}
    </div>
  );
};
const camF: Key[] = [
  K(T_EF - 0.15, [capF2[0] - 70, capF2[1] + 60], 3.1, 0), K(283.25, [capF2[0] - 10, capF2[1] + 20], 4.6, 0, "io"),
  K(283.72, [-20, 300], 1.0, 0, "io"), K(283.95, [-40, 310], 1.6, 0, "o"),
  K(284.4, [-30, 305], 1.7, 1, "l"), K(285.0, [PAR.x, 150], 2.4, 0, "io"),
  K(T_FG, [0, 0], 0, 0, "i"),
];
const sF: Shot = { a: T_EF, b: T_FG, hits: [283.8],
  focus: DE,
  layers: [FONT, ...nitido(BGP("prof/cen-capone-escritorio", DS_ESC)),
    figura(D_CAPG, T_EF, 2.2, { mv: vidaAte(T_FG, 2.2) }),
    Pg("conde-sorriso", CON[0], CON[1], DE, CO_H, { to: 283.8 }),
    Pg("conde-surpreso", CON[0], CON[1], DE, CO_H, { from: 283.8, to: 284.75, mv: pulo(283.8) }),
    Pg(CD, CAP[0], CAP[1], DE, CP_H, { to: 284.75 }),
    Pg(PAR.src, PAR.x, PAR.yF, DE, PAR.hw, { from: 284.75, life: 0, mv: vidaAte(T_FG, 0.8) }),
    H((w, h) => <Lapide w={w} h={h} />, LAP[0], LAP[1] - LAP_H / 2, LAP_D - 0.02, LAP_H * (854 / 1153), LAP_H, { from: 283.75, to: 284.8 }),
    H((w, h) => <Poeira w={w} h={h} t0={283.8} />, LAP[0], LAP[1] - 18, LAP_D - 0.04, 250, 84, { from: 283.8, to: 284.7 }),
    H((w, h) => <Fumaca w={w} h={h} t0={284.5} />, PAR.x, 40, 8.6, 900, 620, { from: 284.5, to: 285.3 }),
    H((w, h) => <Fundo w={w} h={h} bg="radial-gradient(ellipse at 50% 50%, rgba(80,10,4,.12) 0, rgba(50,6,2,.55) 20%, rgba(14,2,1,.86) 42%)" />, -260, 260, 5.9, 2300, 1500,
      { from: 282.4, to: 284.75, mv: (t) => ({ o: lin(t, 282.6, 282.95) * (1 - lin(t, 284.4, 284.7)) }) }),
    ...postal(camF, T_EF, T_FG)],
  cam: camF };

// =====================================================================================================================
// G · o museu (285,97 → 287,74): o escritório é um quadro na galeria (soco no «arte»), com a placa; a câmera corre para o
// quadro vizinho — a oficina de falsificação, sem ninguém — e mergulha até ele encher a tela.
// =====================================================================================================================
const Q1: V2 = Wp(470, 255, 10), Q2: V2 = Wp(1130, 255, 10), Q_HP = 260 * PX;
const meio: V2 = Wp(800, 470, 10);
const recua = mergulho(T_FG, 286.45, meio, 0.2, Q1, 10, Q_HP).map(([t, ...r]) => [T_FG + 286.45 - t, ...r] as unknown as Key).reverse()
  .map((k, i) => (i === 0 ? k : ([...k.slice(0, 5), "l"] as unknown as Key)));
const Placa: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(135deg, #9c7424, #f2d483 40%, #b48a32 70%, #e9c56c)", border: `${h * 0.05}px solid #5a3a10`,
    borderRadius: h * 0.08, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,.5)",
    fontFamily: "Georgia, serif", color: "#3a2408" }}>
    <div style={{ fontSize: h * 0.34, fontWeight: 700, letterSpacing: h * 0.02 }}>EL REGALO DE CAPONE</div>
    <div style={{ fontSize: h * 0.2, fontStyle: "italic" }}>óleo · Chicago</div>
  </div>
);
const camG: Key[] = [...recua, K(286.62, [meio[0] + 15, meio[1] - 5], 0.45, 0, "l"), ...mergulho(286.64, B1, [meio[0] + 16, meio[1] - 6], 0.47, Q2, 10, Q_HP).slice(1)];
const sG: Shot = { a: T_FG, b: B1, fade: 0, hits: [286.41], atmos: { poeira: 10, seed: 41 },
  focus: 10,
  layers: [FONT, BG("v6-cen-museu"),
    portalL((w, h) => <Retrato bg="cen-capone-escritorio" figs={[D_CAPG, PAR]} w={w} h={h} moldura="ouro" />, Q1[0], Q1[1], 9.99, Q_HP),
    portalL((w, h) => <Retrato bg="cen-oficina-falsificacao" figs={[]} w={w} h={h} moldura="ouro" />, Q2[0], Q2[1], 9.99, Q_HP),
    H((w, h) => <Placa w={w} h={h} />, Q1[0], Wp(470, 452, 10)[1], 9.98, 250, 62),
    Pg("c1-damas", Wp(640, 800, 10)[0], Wp(640, 800, 10)[1], 9.9, 420, { mv: (t) => ({ dx: (900 * (1 - outC(lin(t, 286.0, 286.6))) * F) / 9.9, dy: (bob(t, 286.0, 286.6) * F) / 9.9 }) })],
  cam: camG };

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE, sF, sG];
