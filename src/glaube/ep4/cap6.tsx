// Küster Konrad ep. 4, capítulo 6 (137,5 → 174,2 s, quadros 4125–5226): o fim e o laço.
// Abre no vermelho RUBI chapado (costura do cap. 5) que abre em íris para `dreikirchen` à noite; Konrad de costas na praça,
// cartões riscados (BANN 1054 · LUTHERS STREIT), os vãos entre as igrejas acendem; a câmera avança (passa das fatias da frente),
// «Wer hat das letzte Wort?», pousa na porta de cada igreja (papst + cadeira e chaves · bispos em roda de cadeiras · livro aberto);
// recua à praça: Konrad de perto (dedo erguido, chaves brilham), a página do credo com FILIOQUE em vermelho, papst e patriarch
// de Nizäa; em 165,63 a palavra se solta (impacto). «Und du:» a noite volta ao entardecer, a placa PAPST · KONZIL · SCHRIFT?,
// o versículo. Em 173,08 tudo some; corte para `abertura()` e a câmera recua até o quadro 0 exato (o laço).
import React from "react";
import { Freeze, Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, FRAKTUR, H, K, PX, RUBI, T, TINTA, Wp, backOut, clamp, lin, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Caminho } from "../boneco";
import { Q, abertura, saida } from "./comum";

const DD = DS.dreikirchen ?? [40, 40, 21.12, 14.75, 6.0];
const P2 = DD[2], P4 = DD[4];
const DP = P2 - 0.02;            // peças apoiadas nas igrejas (fatia p2)
const D4 = P4 - 0.02;            // gente na praça (fatia p4)
const X2 = (px: number) => ((px - 512) * PX * P2) / F;       // pintura → mundo na fatia das igrejas
const Y2 = (py: number) => ((py - 768) * PX * P2) / F;
const A = Q[5] / 30, B = Q[6] / 30;           // 137,5 e 174,2
const T_NOITE_FIM = 168.6;                    // daí em diante o cenário é o nitido(BGP) puro (idêntico ao quadro 0)
const T_VAZIO = 173.08, T_CORTE = 173.2, T_REC = 174.1;

// ---------- câmera ----------
const ZK = 10.5;                              // passa das fatias p3/p4: só as igrejas e o céu
const KATH: V2 = [X2(205), Y2(935) - 290], ORTH: V2 = [X2(880), Y2(925) - 290], EVAN: V2 = [X2(530), Y2(925) - 290];
const CAM1: Key[] = [
  K(A, [0, 0], 0), K(138.9, [0, 0], 0.12, 0, "l"),
  K(139.25, [0, -60], 0.6, 0, "o"), K(140.6, [0, -60], 0.7, 0, "l"),
  K(140.95, [30, -30], 0.95, 1.2, "o"), K(142.1, [30, -30], 1.0, 1.2, "l"),
  K(142.45, [0, 0], 0.1, 0, "o"), K(143.7, [0, 0], 0.2, 0, "l"),
  K(145.2, [0, -170], 8.8, 0, "o"), K(146.9, [0, -170], 8.9, 0, "l"),         // o mergulho passa das fatias da frente; pousa na placa
  K(147.4, KATH, ZK, 0, "o"), K(148.6, KATH, ZK, 0, "l"),
  K(149.1, ORTH, ZK, 0, "o"), K(150.9, ORTH, ZK, 0, "l"),
  K(151.4, EVAN, ZK, 0, "o"), K(152.41, EVAN, ZK, 0, "l"),
  K(152.96, [0, 0], 0.5, 0, "o"), K(154.79, [0, 0], 0.5, 0, "l"),               // volta à praça: o Konrad de perto
  K(155.1, [0, -30], 0.85, 0, "o"), K(157.4, [0, -30], 0.85, 0, "l"),
  K(157.75, [0, 0], 0.5, 0, "o"), K(166.12, [0, 0], 0.5, 0, "l"),
];
const CAM2: Key[] = [K(166.12, [0, 0], 0.5), K(166.75, [0, 0], 0, 0, "o"), K(T_CORTE, [0, 0], 0, 0, "l")];
const zAt = (t: number) => (t < 166.12 ? camAt(CAM1, t)[3] : camAt(CAM2, t)[3]);
const fundePraca = (t: number) => 1 - lin(zAt(t), 1.9, 3.5);          // a praça some quando a câmera sobe (e volta ao descer)

// ---------- a noite ----------
const NOITE = (t: number) => 1 - lin(t, 166.4, 168.4);
const filtro = (n: number) => (n <= 0.001 ? "none" : `sepia(${n.toFixed(3)}) hue-rotate(${(190 * n).toFixed(0)}deg) saturate(${(1 + 0.5 * n).toFixed(2)}) brightness(${(1 - 0.55 * n).toFixed(3)})`);
const Fatia: React.FC<{ src: string }> = ({ src }) => {
  const n = NOITE(useNow()), url = staticFile(`glaube/prof/${src}`);
  const st: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "block" };
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <Img src={url} maxRetries={10} style={st} />
      {n > 0.001 ? <Img src={url} maxRetries={10} style={{ ...st, opacity: n, filter: filtro(1) }} /> : null}
    </div>
  );
};
const fatias = (): Layer[] => DD.map((d, i) => {
  const L: Layer = { html: <Fatia src={`dreikirchen-p${i}.png`} />, w: 1600, h: 2400, x: 0, y: 0, d, sharp: true, to: T_NOITE_FIM };
  if (i === 4) L.mv = (t) => ({ o: fundePraca(t) });
  if (i === 3) L.mv = (t) => ({ o: 1 - lin(zAt(t), 8.5, 10) });
  return L;
});
// janelas acesas (blobs âmbar sobre as janelas das três igrejas), só de noite
const JANELAS: [number, number, number][] = [[110, 460, 34], [270, 460, 34], [110, 690, 34], [270, 700, 34], [110, 820, 34], [270, 820, 34], [193, 668, 62], [192, 870, 46],
  [528, 570, 30], [527, 745, 40], [470, 810, 30], [583, 810, 30], [437, 820, 26], [617, 820, 26], [527, 885, 36],
  [865, 750, 40], [765, 790, 30], [960, 790, 30], [865, 640, 34], [865, 885, 40], [765, 880, 26], [958, 880, 26]];
const Fenster: React.FC = () => {
  const o = 0.9 * NOITE(useNow());
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", opacity: o }}>
      {JANELAS.map(([x, y, r], i) => (
        <div key={i} style={{ position: "absolute", left: x * 1.5625 - r * 1.5625, top: y * 1.5625 - r * 1.5625, width: r * 3.125, height: r * 3.125, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,196,84,.8) 0%, rgba(255,160,50,.4) 38%, rgba(255,140,40,0) 70%)" }} />))}
    </div>
  );
};

// ---------- íris vermelha da abertura (a tinta do carimbo abre) ----------
const Iris: React.FC = () => {
  const t = useNow(), p = lin(t, A, 138.1);
  const r = 1320 * outC(p);
  const mask = p <= 0 ? undefined : `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) ${r}px, #000 ${r + 5}px)`;
  return <div style={{ width: "100%", height: "100%", background: RUBI, WebkitMaskImage: mask, maskImage: mask }} />;
};

// ---------- peças de papel e cenário ----------
const Pl: React.FC<{ w: number; h: number; lines: string[]; t0: number; cor?: string; pulso?: number }> = ({ w, h, lines, t0, cor = FACE, pulso }) => {
  const t = useNow(), pop = (0.6 + 0.4 * backOut((t - t0) / 0.22, 2)) * (pulso !== undefined && t >= pulso ? 1 + 0.14 * Math.max(0, 1 - (t - pulso) / 0.2) : 1);
  const n = lines.length, mx = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(h / (n * 1.2 + 0.7), w / (mx * 0.56 + 1.3));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop})`, background: cor, color: TINTA, border: `${fs * 0.09}px solid ${TINTA}`, borderRadius: fs * 0.14,
        boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.4)`, padding: `${fs * 0.18}px ${fs * 0.5}px`, fontFamily: "Anton", fontSize: fs, lineHeight: 1.15, textAlign: "center", whiteSpace: "nowrap" }}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};
const Ort: React.FC<{ w: number; h: number; txt: string; t0: number }> = ({ w, h, txt, t0 }) => {
  const t = useNow(), p = 0.6 + 0.4 * backOut((t - t0) / 0.22, 2);
  const fs = Math.min(h * 0.62, w / (txt.length * 0.56 + 1.6));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${p})`, background: TINTA, color: FACE, borderLeft: `${fs * 0.2}px solid ${RUBI}`, padding: `${fs * 0.15}px ${fs * 0.35}px`,
        fontFamily: "Anton", fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
const Karte: React.FC<{ w: number; h: number; txt: string; t0: number; s0: number }> = ({ w, h, txt, t0, s0 }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - t0) / 0.22, 2), p = lin(t, s0, s0 + 0.14);
  const fs = Math.min(h * 0.62, w / (txt.length * 0.56 + 1.4));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", transform: `scale(${pop}) rotate(${t0 < 140 ? -2 : 1.5}deg)`, background: FACE, color: TINTA, border: `${fs * 0.09}px solid ${TINTA}`,
        borderRadius: fs * 0.12, boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.45)`, padding: `${fs * 0.16}px ${fs * 0.45}px`, fontFamily: "Anton", fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap" }}>
        {txt}
        <div style={{ position: "absolute", left: "3%", top: "50%", height: fs * 0.16, marginTop: -fs * 0.08, width: `${p * 94}%`, background: RUBI, transform: "rotate(-2deg)" }} />
      </div>
    </div>
  );
};
const Fenda: React.FC<{ t0: number }> = ({ t0 }) => {
  const t = useNow(), o = lin(t, t0, t0 + 0.22) * (0.88 + 0.12 * Math.sin(t * 9));
  return <div style={{ width: "100%", height: "100%", opacity: o,
    background: "radial-gradient(ellipse at 50% 58%, rgba(235,48,36,.95) 0%, rgba(200,34,30,.65) 32%, rgba(140,20,20,0) 70%)" }} />;
};
const Boden: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, rgba(27,33,52,0) 0%, rgba(27,33,52,.85) 2.5%, #1b2133 5%, #151b2b 13%, #0c0f19 38%, #07090f 100%)" }} />
);
// primeiro plano das portas: o povo de cada igreja, de costas (como o cap. 4), preso à lente; noite: quase preto, filete âmbar fraco
const LW6 = 1300, LH6 = 2200;
const POVO: [number, number, number, number, number][] = [[40, 1380, 64, 300, 0], [190, 1440, 70, 310, 1.3], [340, 1350, 66, 290, 2.1], [490, 1445, 72, 320, 0.7],
  [640, 1365, 64, 300, 2.9], [790, 1440, 70, 310, 1.9], [930, 1355, 66, 290, 0.4], [1060, 1430, 72, 320, 2.5]];
const Povo: React.FC = () => {
  const t = useNow(), o = lin(t, 147.0, 147.25) * (1 - lin(t, 152.3, 152.55));
  return <div style={{ position: "absolute", inset: 0, opacity: o, filter: "blur(2.5px)" }}>
    {POVO.map(([x, y, r, sw, ph], i) => (
      <div key={i} style={{ position: "absolute", left: x + 110 - sw / 2, top: y + 140, width: sw, height: 700, transformOrigin: "50% 100%",
        transform: `translateX(${Math.sin(t * 1.1 + ph) * 9}px) rotate(${Math.sin(t * 0.8 + ph) * 1.4}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: r * 1.85, width: sw, height: 700 - r * 1.85, background: "#07090f", borderRadius: `${r * 1.1}px ${r * 1.1}px 0 0`,
          boxShadow: "inset 0 5px 0 rgba(247,201,72,.5)" }} />
        <svg width={sw} height={r * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={sw / 2} cy={r} r={r} fill="#07090f" />
          {i % 3 === 1 ? <path d={`M${sw / 2 - r * 1.1} ${r * 0.55} Q${sw / 2} ${-r * 0.5} ${sw / 2 + r * 1.1} ${r * 0.55} Z`} fill="#07090f" /> : null}
          <path d={`M${sw / 2 - r * 0.92} ${r * 0.62} A ${r} ${r} 0 0 1 ${sw / 2 + r * 0.92} ${r * 0.62}`} fill="none" stroke={AMBAR} strokeOpacity={0.55} strokeWidth={5} /></svg>
      </div>))}
  </div>;
};
const povoLente: Layer = { html: <div style={{ width: LW6, height: LH6, position: "relative" }}><Povo /></div>, w: LW6, h: LH6, x: 0, y: 0, d: 12.9, sharp: true, from: 146.95, to: 152.6,
  mv: (t) => { const c = camAt(CAM1, t); return { dx: (c[1] * F) / 12.9, dy: (c[2] * F) / 12.9, s: (12.9 - c[3]) / 12.9 }; } };
const Stuhl: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 100 160" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
    <rect x="22" y="4" width="56" height="84" rx="6" fill={FACE} stroke={TINTA} strokeWidth="5" />
    <rect x="32" y="16" width="36" height="56" rx="4" fill={RUBI} />
    <rect x="10" y="88" width="80" height="18" rx="4" fill={FACE} stroke={TINTA} strokeWidth="5" />
    <path d="M18 106 V156 M82 106 V156" stroke={TINTA} strokeWidth="9" strokeLinecap="round" />
  </svg>
);
const Chaves: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), g = lin(t, t0, t0 + 0.2) * (0.8 + 0.2 * Math.sin(t * 8)), pop = 0.5 + 0.5 * backOut((t - t0) / 0.25, 2);
  const chave = (rot: number) => (
    <g transform={`rotate(${rot} 80 80)`}>
      <circle cx="80" cy="30" r="20" fill="none" stroke={AMBAR} strokeWidth="11" />
      <path d="M80 50 V148 M80 112 h24 M80 132 h18" stroke={AMBAR} strokeWidth="11" strokeLinecap="round" fill="none" />
    </g>);
  return (
    <svg viewBox="0 0 160 160" width={w} height={h} style={{ overflow: "visible", display: "block", transform: `scale(${pop})` }}>
      <circle cx="80" cy="80" r="76" fill={`rgba(247,201,72,${0.45 * g})`} />
      {chave(-32)}{chave(32)}
    </svg>
  );
};
const Lesepult: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), g = lin(t, t0, t0 + 0.25) * (0.75 + 0.25 * Math.sin(t * 7));
  return (
    <svg viewBox="0 0 200 300" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <ellipse cx="100" cy="92" rx="118" ry="84" fill={`rgba(247,201,72,${0.4 * g})`} />
      <path d="M92 130 H108 L116 292 H84 Z" fill={TINTA} />
      <path d="M50 296 H150" stroke={TINTA} strokeWidth="12" strokeLinecap="round" />
      <path d="M18 128 L100 150 L182 128 L182 150 L100 172 L18 150 Z" fill={TINTA} />
      <path d="M22 118 L98 134 L98 56 L22 40 Z" fill={FOLHA} stroke={TINTA} strokeWidth="4" strokeLinejoin="round" />
      <path d="M178 118 L102 134 L102 56 L178 40 Z" fill={FOLHA} stroke={TINTA} strokeWidth="4" strokeLinejoin="round" />
      <path d="M36 62 L84 74 M36 78 L84 90 M36 94 L84 106 M164 62 L116 74 M164 78 L116 90 M164 94 L116 106" stroke="rgba(17,17,17,.55)" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 56 V134" stroke={TINTA} strokeWidth="4" />
      <text x="60" y="34" textAnchor="middle" fontFamily={FRAKTUR} fontSize="26" fill={RUBI}>Bibel</text>
    </svg>
  );
};
// a página do credo (FILIOQUE em vermelho); em 165,63 a palavra sai e fica o vão tracejado. buch = capa de livro aberto atrás
const T_ESTALO = 165.63, T_LOS = 165.45;       // a palavra começa a se soltar em T_LOS (início de «weg»); em T_ESTALO o vão fica limpo (impacto)
const Credo: React.FC<{ w: number; h: number; t0: number; buch?: boolean }> = ({ w, h, t0, buch }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - t0) / 0.22, 2), gone = t >= T_LOS;
  const fs = h * 0.058;
  const lin1 = (y: number, s: string) => <div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, textAlign: "center" }}>{s}</div>;
  return (
    <div style={{ width: w, height: h, transform: `scale(${pop})`, position: "relative", boxSizing: "border-box", padding: buch ? h * 0.035 : 0,
      background: buch ? TINTA : "transparent", borderRadius: h * 0.025 }}>
      <div style={{ position: "relative", width: "100%", height: "100%", background: FOLHA, border: `${h * 0.012}px solid ${TINTA}`, boxSizing: "border-box",
        fontFamily: FRAKTUR, color: TINTA, fontSize: fs }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "5%", textAlign: "center", fontSize: fs * 1.8, color: RUBI }}>Credo</div>
        {lin1(23, "Et in Spiritum Sanctum,")}{lin1(31, "Dominum et vivificantem:")}{lin1(39, "qui ex Patre")}
        <div style={{ position: "absolute", left: "50%", top: "53%", transform: "translate(-50%, -50%)", whiteSpace: "nowrap", lineHeight: 1 }}>
          {gone ? <div style={{ width: fs * 8.6, height: fs * 2.2, borderBottom: `${fs * 0.14}px dashed ${RUBI}` }} />
            : <div style={{ fontSize: fs * 2.7, color: RUBI }}>Filioque</div>}
        </div>
        {lin1(70, "procedit. Qui cum Patre")}{lin1(78, "et Filio simul adoratur …")}
      </div>
    </div>
  );
};
const Fetzen: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.06}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: FRAKTUR, color: RUBI, fontSize: h * 0.62, lineHeight: 1 }}>Filioque</div>
);
const Namen: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - 166.5) / 0.22, 2);
  const fs = Math.min(h * 0.55, w / 12.5);
  const partes: [string, number][] = [["PAPST", 166.84], ["KONZIL", 167.38], ["SCHRIFT?", 168.13]];
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop})`, background: FACE, color: TINTA, border: `${fs * 0.09}px solid ${TINTA}`, borderRadius: fs * 0.14, boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.4)`,
        padding: `${fs * 0.2}px ${fs * 0.5}px`, fontFamily: "Anton", fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap", display: "flex", gap: fs * 0.32, alignItems: "center" }}>
        {partes.map(([s, t0], i) => {
          const lit = t >= t0, k = lit ? 1 + 0.12 * Math.max(0, 1 - (t - t0) / 0.25) : 1;
          return (
            <React.Fragment key={s}>
              {i > 0 ? <span style={{ color: RUBI }}>·</span> : null}
              <span style={{ background: lit ? AMBAR : "transparent", padding: `0 ${fs * 0.14}px`, borderRadius: fs * 0.1, transform: `scale(${k})`, display: "inline-block" }}>{s}</span>
            </React.Fragment>);
        })}
      </div>
    </div>
  );
};
const Vers: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pop = 0.7 + 0.3 * backOut((t - 170.55) / 0.25, 2);
  const o = (a: number) => lin(t, a, a + 0.12);
  const fs = Math.min(h * 0.26, w / 11.5);
  return (
    <div style={{ width: w, height: h, transform: `scale(${pop})`, background: FOLHA, border: `${h * 0.02}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: `0 ${h * 0.035}px 0 rgba(0,0,0,.4)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FRAKTUR, color: TINTA, fontSize: fs, lineHeight: 1.15, textAlign: "center" }}>
      <div style={{ whiteSpace: "nowrap" }}>
        <span style={{ opacity: o(170.63) }}>Ein </span><span style={{ opacity: o(170.75), color: RUBI }}>HERR, </span><span style={{ opacity: o(171.51) }}>ein Glaube,</span>
      </div>
      <div style={{ opacity: o(172.3) }}>eine Taufe.</div>
      <div style={{ fontFamily: "Anton", fontSize: fs * 0.56, color: RUBI, marginTop: fs * 0.2, opacity: o(170.7) }}>Epheser 4,5</div>
    </div>
  );
};

// ---------- gente ----------
const kon0 = pose([                                                        // o Konrad de costas na praça (abertura)
  [0, { costas: true, expr: "neutral" }],
  [138.85, { bd1: -105, bd2: -20, cab: 8 }], [140.7, { bd1: -6, bd2: -4, cab: -8 }],
  [142.32, { bd1: -80, bd2: -20, be1: 80, be2: 20, cab: 0 }, 0.25], [143.4, { bd1: -6, bd2: -4, be1: 6, be2: 4 }],
]);
const konRig = pose([
  [0, { expr: "wissend", olhar: [12, -6], boca: "fala" }],
  [152.96, { expr: "wissend", olhar: [10, -8] }],
  [154.79, { expr: "wissend", bd1: -135, bd2: -12, cab: -4, olhar: [14, -10] }], ...pulo(154.79, 26),
  [156.03, { expr: "nachdenklich", olhar: [-14, -6] }],
  [156.8, { expr: "wissend", bd1: -6, bd2: -4, cab: 0, olhar: [0, 0] }], ...pulo(156.8, 30),
  [157.55, { expr: "verwirrt", bd1: -70, bd2: -80, be1: 70, be2: 80, olhar: [0, 22] }],
  [157.87, { expr: "aha" }], [158.5, { expr: "wissend", olhar: [0, 24] }],
  [160.46, { expr: "ueberrascht", olhar: [-16, 0] }], ...andar(160.46, 0.4),
  [166.3, { expr: "wissend", bd1: -140, bd2: -10, olhar: [10, -10] }], ...pulo(166.5, 24),
  [168.13, { expr: "aha", olhar: [0, -12] }],
  [170.6, { expr: "ehrfuerchtig", bd1: -6, bd2: -4, cab: -6, olhar: [0, -16] }],
]);
const Y_KON = 355;
const konCam: Caminho = (t) => {
  const o = 1;
  const b = t < 160.46 ? { x: 0, y: Y_KON, k: 1 }
    : t < 166.3 ? vem(160.46, 0.4, [0, Y_KON], [-900, Y_KON], 1, 1, (p) => p)(t)
    : vem(166.3, 0.4, [0, 900], [0, 663], 0.9, 0.9)(t);
  return { ...b, o: o * clamp(fundePraca(t) * 1.5) };
};
const papstRig = pose([
  [0, { expr: "ehrfuerchtig", olhar: [0, 6] }],
  ...andar(160.2, 0.9),
  [161.2, { expr: "wissend", bd1: -60, bd2: -70, be1: 60, be2: 70 }],
  [165.14, { expr: "verwirrt", bd1: -40, bd2: -60 }], [165.4, { bd1: -40, bd2: -20, be1: 40, be2: 20 }],
  [166.2, { expr: "ueberrascht" }], ...andar(166.3, 0.5),
]);
const patriarchRig = pose([
  [0, { expr: "neutral", olhar: [0, 6] }],
  ...andar(160.3, 0.9),
  [161.4, { expr: "wissend", bd1: -60, bd2: -70, be1: 60, be2: 70 }],
  [165.14, { expr: "ueberrascht" }], [166.2, { expr: "schock" }], ...andar(166.3, 0.5),
]);
const Y_PAIR = 190;
const papstCam: Caminho = (t) => (t < 166.3 ? vem(160.2, 0.9, [520, Y_PAIR], [-130, Y_PAIR], 1, 1, (p) => p)(t) : vem(166.3, 0.5, [-130, Y_PAIR], [-1100, Y_PAIR], 1, 1, (p) => p)(t));
const patriarchCam: Caminho = (t) => (t < 166.3 ? vem(160.3, 0.9, [700, Y_PAIR], [130, Y_PAIR], 1, 1, (p) => p)(t) : vem(166.3, 0.5, [130, Y_PAIR], [1100, Y_PAIR], 1, 1, (p) => p)(t));
// igrejas: gente e peças nas portas (d = fatia das igrejas − 0,02; pés no pórtico)
const HWI = 760;
const papstIgreja = pose([[0, { expr: "ehrfuerchtig", olhar: [-14, 0] }], [148.01, { expr: "wissend", bd1: -130, bd2: -10, olhar: [-18, -10] }], ...pulo(148.01, 28)]);
const patrIgreja = [0, 1].map((i) => pose([[0, { expr: "neutral", olhar: [i ? -12 : 12, 4] }],
  [149.8 + i * 0.1, { expr: "wissend", bd1: i ? -50 : -6, bd2: i ? -60 : -4, be1: i ? 6 : 55, be2: i ? 4 : 65, olhar: [i ? -16 : 16, 0] }], ...pulo(150.15 + i * 0.05, 24)]));
const luteranerRig = pose([[0, { expr: "ehrfuerchtig", olhar: [-14, 4] }], [152.11, { expr: "begeistert", bd1: -120, bd2: -10, olhar: [-18, 0] }], ...pulo(152.11, 28)]);
const CADEIRAS: [number, number, number][] = [[-300, -150, 1.15], [-150, -50, 1.25], [0, 0, 1.35], [150, -50, 1.25], [300, -150, 1.15]];   // dx, dy, escala (roda vista de frente)
const CH_W = 130, CH_H = 208;

// ---------- as camadas ----------
const px2 = (sx: number, d: number, z: number) => (sx * (d - z)) / F;          // tamanho de mundo que aparece com `sx` px na câmera em z
const yKath = Y2(935), yEv = Y2(925);
const fadeK = (t: number) => ({ o: 1 - lin(t, 148.32, 148.58) }), fadeO = (t: number) => ({ o: lin(t, 148.95, 149.15) * (1 - lin(t, 150.64, 150.88)) });
const gente = (nome: string, xw: number, yF: number, d: number, hw: number, rig: ReturnType<typeof pose>, ex: object = {}) =>
  boneco(nome, xw, yF, d, hw, rig, { sharp: true, ...ex });
const LAYERS: Layer[] = [
  ...fatias(),
  ...nitido(BGP("dreikirchen")).map((l) => ({ ...l, from: T_NOITE_FIM })),
  H(() => <Fenster />, 0, 0, P2 - 0.03, (1600 * P2) / F, (2400 * P2) / F, { to: T_NOITE_FIM }),
  // íris vermelha (a costura): a tinta chapada abre
  H(() => <Iris />, 0, 0, 5, 650, 1100, { to: 138.15 }),
  // Konrad de costas, longe: some quando a câmera sobe
  boneco("konrad", 0, 495, D4, 270, kon0, { sharp: true, to: 144.5, mv: (t) => ({ o: 1 - lin(zAt(t), 3.0, 4.5) }) }),
  // cartões riscados
  H((w, h) => <Karte w={w} h={h} txt="BANN 1054" t0={138.85} s0={140.0} />, 0, -430, 9, px2(560, 9, 0.6) * 1.0, px2(150, 9, 0.6), { from: 138.85, to: 142.25 }),
  H((w, h) => <Karte w={w} h={h} txt="LUTHERS STREIT" t0={140.7} s0={141.7} />, 0, -250, 9, px2(620, 9, 0.7), px2(150, 9, 0.7), { from: 140.7, to: 142.25 }),
  // os vãos entre as igrejas acendem em vermelho (atrás das igrejas)
  H(() => <Fenda t0={142.32} />, Wp(380, 700, 30)[0], Wp(380, 700, 30)[1], 30, (170 * PX * 30) / F, (760 * PX * 30) / F, { from: 142.32, to: 147.0 }),
  H(() => <Fenda t0={142.8} />, Wp(690, 720, 30)[0], Wp(690, 720, 30)[1], 30, (170 * PX * 30) / F, (760 * PX * 30) / F, { from: 142.8, to: 147.0 }),
  // «Wer hat das letzte Wort?»
  H((w, h) => <Pl w={w} h={h} lines={["WER HAT DAS", "LETZTE WORT?"]} t0={145.58} pulso={146.39} />, 0, -763, 20, px2(820, 20, 8.8), px2(330, 20, 8.8), { from: 145.58, to: 146.9, mv: (t) => ({ o: 1 - lin(t, 146.62, 146.88) }) }),
  // chão desenhado das três portas (tapa a borda da fatia p2 quando a câmera passa da fatia p3): entra quando p3 sai
  H(() => <Boden />, 0, Y2(935) - 40 + 1700, P2 - 0.01, 4400, 3400, { from: 146.5, to: 153.2, mv: (t) => ({ o: lin(zAt(t), 8.5, 10) }) }),
  povoLente,
  // católicos: cadeira + chaves, papst
  H((w, h) => <Stuhl w={w} h={h} />, X2(205) - 300, yKath - 254, DP, 320, 507, { from: 146.9, to: 148.6, mv: fadeK }),
  H((w, h) => <Chaves w={w} h={h} t0={148.01} />, X2(205) - 300, yKath - 760, DP - 0.01, 340, 340, { from: 146.9, to: 148.6, mv: fadeK }),
  gente("papst", X2(205) + 260, yKath, DP, HWI, papstIgreja, { from: 146.9, to: 148.6, mv: fadeK }),
  T("PAPST", X2(205) + 260, yKath - 1080, DP - 0.1, 56, 148.01, { fontFamily: "Anton", lineHeight: 1, background: FACE, color: TINTA, border: "3px solid #111", borderRadius: 6, padding: "4px 12px", boxShadow: "0 4px 0 rgba(0,0,0,.4)" }, 0, 148.6),
  // ortodoxos: roda de cadeiras, dois patriarcas
  ...CADEIRAS.map(([dx, dy, k], i) => H((w, h) => <Stuhl w={w} h={h} />, X2(880) + dx, yEv + dy - (CH_H * k) / 2, DP + 0.02 + (dy < 0 ? 0.01 : 0), CH_W * k, CH_H * k, { from: 148.95, to: 150.9, mv: fadeO })),
  gente("patriarch", X2(880) - 380, yEv + 10, DP - 0.04, HWI, patrIgreja[0], { from: 148.95, to: 150.9, mv: fadeO }),
  gente("patriarch", X2(880) + 380, yEv + 10, DP - 0.04, HWI, patrIgreja[1], { from: 148.95, to: 150.9, mv: fadeO }),
  T("KONZIL", X2(880), yEv - 1080, DP - 0.1, 56, 150.15, { fontFamily: "Anton", lineHeight: 1, background: FACE, color: TINTA, border: "3px solid #111", borderRadius: 6, padding: "4px 12px", boxShadow: "0 4px 0 rgba(0,0,0,.4)" }, 0, 150.9),
  // evangélicos: livro aberto no atril, lutheraner
  H((w, h) => <Lesepult w={w} h={h} t0={152.0} />, X2(530) - 260, yEv - 321, DP, 440, 660, { from: 151.3, to: 152.6 }),
  gente("lutheraner", X2(530) + 260, yEv, DP, HWI, luteranerRig, { from: 151.3, to: 152.6 }),
  T("SCHRIFT", X2(530) + 260, yEv - 1080, DP - 0.1, 56, 152.11, { fontFamily: "Anton", lineHeight: 1, background: FACE, color: TINTA, border: "3px solid #111", borderRadius: 6, padding: "4px 12px", boxShadow: "0 4px 0 rgba(0,0,0,.4)" }, 0, 152.6),
  // Konrad de perto na praça; chaves que brilham; página do credo
  boneco("konrad", 0, Y_KON, D4, 548, konRig, { sharp: true, from: 152.4, to: T_VAZIO, caminho: konCam }),
  H(() => {
    const Glow: React.FC = () => { const t = useNow(); return <div style={{ width: "100%", height: "100%", opacity: 0.85 * lin(t, 154.79, 155.0) * (1 - lin(t, 157.2, 157.5)) * (0.8 + 0.2 * Math.sin(t * 9)),
      background: "radial-gradient(circle, rgba(247,201,72,.95) 0%, rgba(247,201,72,.4) 35%, rgba(247,201,72,0) 70%)" }} />; };
    return <Glow />;
  }, 50.7, Y_KON - 163.5, D4 - 0.08, 150, 150, { from: 154.79, to: 157.5 }),
  H((w, h) => <Credo w={w} h={h} t0={157.55} />, 0, 324, 5.9, px2(800, 5.9, 0.5), px2(700, 5.9, 0.5),
    { from: 157.55, to: 160.95, mv: (t) => ({ dx: (konCam(t).x ?? 0) * (F / 5.9) }) }),
  // papst e patriarch de Nizäa com o livro aberto
  gente("papst", 0, Y_PAIR, D4, 480, papstRig, { from: 160.1, to: 167.0, caminho: papstCam }),
  gente("patriarch", 0, Y_PAIR, D4, 480, patriarchRig, { from: 160.2, to: 167.0, caminho: patriarchCam }),
  H((w, h) => <Credo w={w} h={h} t0={160.75} buch />, 0, 324, 5.9, px2(800, 5.9, 0.5), px2(700, 5.9, 0.5),
    { from: 160.75, to: 167.0, mv: (t) => ({ dy: lin(t, 166.55, 166.95) * 700 }) }),
  H((w, h) => <Fetzen w={w} h={h} />, 0, 324, 5.89, px2(380, 5.89, 0.5), px2(110, 5.89, 0.5),
    { from: T_LOS, to: 166.3, mv: (t) => { const u = clamp((t - T_LOS) / 0.7), p = 1 - (1 - u) * (1 - u); return { dx: 220 * p, dy: -820 * p, rot: 520 * p, s: 1 - 0.45 * p, o: 1 - lin(u, 0.75, 1) }; } }),
  // cartão de lugar (mesmo estilo dos outros: tinta, letra marfim, borda rubi), no topo
  H((w, h) => <Ort w={w} h={h} txt="NIZÄA · 2025" t0={162.31} />, 0, -425, 5.5, px2(560, 5.5, 0.5), px2(120, 5.5, 0.5), { from: 162.31, to: 165.0 }),
  // «Und du:» a placa das três respostas e o versículo
  H((w, h) => <Namen w={w} h={h} />, 0, -1160, 20, 1880, 440, { from: 166.5, to: 170.55 }),
  H((w, h) => <Vers w={w} h={h} />, 0, -120, 3, 288, 132, { from: 170.55, to: T_VAZIO }),
];

const s1: Shot = { a: A, b: 166.12, fade: 0, cam: CAM1, focus: 8, layers: LAYERS, atmos: { poeira: 14, seed: 61 }, hits: [T_ESTALO] };
const s2: Shot = { a: 166.12, b: T_CORTE, cam: CAM2, focus: 8, layers: LAYERS };
// o laço: o papel enche a tela e a câmera recua até o quadro 0; as camadas congeladas no instante 0 (nem a respiração do Konrad difere)
const s3: Shot = { a: T_CORTE, b: B, fade: 0, cam: saida(T_CORTE, T_REC), focus: 12,
  layers: abertura().map((l) => (l.html ? { ...l, html: <Freeze frame={0}>{l.html}</Freeze> } : l)), clock: () => 0 };
export const CAP6: Shot[] = [s1, s2, s3];
