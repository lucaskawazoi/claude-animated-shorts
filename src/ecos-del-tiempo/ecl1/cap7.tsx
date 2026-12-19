// ECL1 «Pompeya, la última semana» · bloco 7 «La noche», JÁ NO TEMPO DO FILME (455,3–553,9 s): entra só no EdtEcl1Filme1a8
// (filme1a8.tsx), sem título, sem legenda própria e sem preto. Pedido: H/MONTADOR-cap78.md (parte A); entrega: H/MONTAGEM-cap7.md.
// Clímax: 6 clipes Kling (public/edt/ecl1/cap78/e7-k1…k6) + 7 fotos inteiras com vida por código (chama, pó, pedra, luz) +
// a régua «CASI 3 M», o mapa da baía (cap45) com ESTABIA acesa, três cartões «TEXTO REAL» (Plínio, Cartas 6.16 e 6.20) e a
// Pregunta do bloco 1 com a versão da noite. O motor da foto e os efeitos são os do cap45.tsx (importados, não copiados).
// Junção 6→7 (subida): a câmera sobe da lamparina da família (e6-quedaron) pelo teto e sai sobre os telhados à noite (e7-k1);
// a camada do bloco 6 desce com `subida` (aplicada no filme1a8.tsx), a do bloco 7 desce de cima com o mesmo relógio.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL, Pregunta, Vira } from "./filme";
import type { Frase } from "./filme";
import { Borrado, COURIER, Clip, Foto, Mapa, PXF, PlanoView, chama, fogo, kp, luz, nome, pomes, r01, sst } from "./cap45";
import type { FotoP, Fx, Plano } from "./cap45";

const W = 1920, H = 1080, Q = 10; // fotos inteiras num plano só (as do bloco 7 não foram fatiadas): Ken Burns + vida por código
export const FIM7 = 553.9; // o k6 segue até aqui; o B (cap8.tsx) cobre de 552,6 em diante

// ---------- junção 6→7: a câmera sobe ----------
export const J67 = { a: 455.3, b: 456.3 };
const u67 = (t: number) => sst((t - J67.a) / (J67.b - J67.a));
// camada do bloco 6 (no filme1a8.tsx): desce um quadro inteiro e um pouco mais (a faixa escura entre as duas é o teto)
export const subida = (t: number): React.CSSProperties => {
  if (t < J67.a) return {};
  const u = u67(t), bl = 9 * Math.sin(Math.PI * u);
  return { transform: `translateY(${(u * H * 1.06).toFixed(1)}px)`, filter: `blur(${bl.toFixed(2)}px) brightness(${(1 - 0.45 * u).toFixed(3)})` };
};
const desce = (t: number): React.CSSProperties => {
  if (t >= J67.b) return {};
  const u = u67(t), bl = 9 * Math.sin(Math.PI * u);
  return { transform: `translateY(${((u - 1) * H * 1.06).toFixed(1)}px)`, filter: `blur(${bl.toFixed(2)}px)` };
};

// ---------- clipes: os que já chegaram; os outros saem da foto com vida por código ----------
const TEM = new Set(["e7-k1-noche-pomez", "e7-k2-techo", "e7-k3-barcos-ceniza", "e7-k4-llamas", "e7-k5-miseno-temblor", "e7-k6-almohadas"]); // os 6 chegaram (18/12 ≈ 23h40)
const DUR: Record<string, number> = { "e7-k1-noche-pomez": 5.04, "e7-k2-techo": 3.04, "e7-k3-barcos-ceniza": 5.04, "e7-k4-llamas": 5.04,
  "e7-k5-miseno-temblor": 3.04, "e7-k6-almohadas": 5.04 };
// vida de reserva para cada clipe (px da foto 1536×1024; o quadro 16:9 do clipe é y 80–944)
const FB: Record<string, { fx: Fx[]; luz?: (t: number) => number; treme?: number }> = {
  "e7-k1-noche-pomez": { fx: [luz(1000, 150, Q - 0.02, 420, "rgba(255,70,30,.7)", 0.35, 0.3, 11), pomes(0, 0, 1536, 1024, Q - 0.05, 150, 7101, 454, 620, 50, 6)] },
  "e7-k2-techo": { fx: [pomes(700, 120, 900, 900, Q - 0.05, 70, 7201, 464, 520, 10, 5.5), chama("e7-k2-techo", "fb72", 545, 300, 40, 70, Q, 5)],
    luz: (t) => fogo(t, 0.08) },
  "e7-k3-barcos-ceniza": { fx: [pomes(0, 0, 1536, 1024, Q - 0.05, 110, 7301, 472, 260, 70, 3.2, "150,146,140")] },
  "e7-k4-llamas": { fx: [luz(1100, 400, Q - 0.02, 460, "rgba(255,90,30,.75)", 0.4, 0.35, 12), pomes(0, 0, 1536, 600, Q - 0.05, 50, 7401, 497, 160, 40, 3, "255,150,80")] },
  "e7-k5-miseno-temblor": { fx: [pomes(200, 0, 1300, 1024, Q - 0.05, 80, 7501, 509, 300, 0, 3, "200,190,176")], treme: 24 },
  "e7-k6-almohadas": { fx: [pomes(900, 0, 1536, 1024, Q - 0.05, 80, 7601, 545, 620, 40, 6)] },
};
const enq = 1.25 / PXF; // escala em que a foto inteira mostra exatamente o quadro 16:9 do clipe
const tremor = (t: number, A: number) => A * (0.6 * Math.sin(t * 31) + 0.4 * Math.sin(t * 53 + 1.3));
const FotoDoClipe: React.FC<{ n: string; a: number; b: number; t: number }> = ({ n, a, b, t }) => {
  const f = FB[n], A = f.treme ?? 0;
  const cam = A ? [kp(a, 768, 512, enq * 1.04, Q), kp(b, 768, 512, enq * 1.1, Q)] : [kp(a, 768, 512, enq * 1.02, Q), kp(b, 768, 500, enq * 1.12, Q, "l")];
  return (
    <AbsoluteFill style={A ? { transform: `translate(${tremor(t, A).toFixed(1)}px, ${tremor(t + 7, A * 0.7).toFixed(1)}px) scale(1.05)` } : undefined}>
      <Foto nome={n} plano={Q} inteira cam={cam} fx={f.fx} luzCena={f.luz} t={t} />
    </AbsoluteFill>
  );
};
// o último quadro do clipe, parado, com aproximação lenta (o pedaço que sobra quando a fala é mais longa que o clipe)
const Fim: React.FC<{ n: string; t: number; a: number; b: number; s0?: number; s1?: number; filtro?: string }> = ({ n, t, a, b, s0 = 1, s1 = 1.06, filtro }) => {
  const s = s0 + (s1 - s0) * lin(t, a, b);
  return <Img src={staticFile(`edt/ecl1/cap78/${n}-fim.jpg`)} maxRetries={10} style={{ position: "absolute", left: (W - W * s) / 2, top: (H - H * s) / 2,
    width: W * s, height: H * s, filter: filtro }} />;
};
// clipe de a a b, começando em `de` s do clipe, na velocidade vel; quando acaba antes de b, congela o último quadro.
// Sem o clipe (ainda não chegou): a foto (o 1º quadro) com vida por código.
const clipe = (n: string, a: number, b: number, de = 0, vel = 1, filtro?: string) => (t: number) => {
  if (!TEM.has(n)) return <AbsoluteFill style={{ filter: filtro }}><FotoDoClipe n={n} a={a} b={b} t={t} /></AbsoluteFill>;
  const fimClipe = a + (DUR[n] - de) / vel - 0.04;
  return t < fimClipe ? <Clip src={`cap78/${n}`} a={a} b={Math.min(b, fimClipe)} de={de} vel={vel} filtro={filtro} /> : <Fim n={n} t={t} a={fimClipe} b={b + 3} filtro={filtro} />;
};

// ---------- efeitos novos do bloco 7 ----------
// cinza que sobe do chão do quadro (o pátio enchendo): faixa cinza com grão, borda de cima desfocada, de 0 a `alto` px
const Sobe: React.FC<{ t: number; t0: number; t1: number; alto: number }> = ({ t, t0, t1, alto }) => {
  const h = alto * sst((t - t0) / (t1 - t0));
  return h < 1 ? null : (
    <div style={{ position: "absolute", left: -30, width: W + 60, bottom: -30, height: h + 90, filter: "blur(6px)", opacity: 0.92,
      background: "radial-gradient(circle at 30% 30%, rgba(170,162,148,.9) 0 3px, rgba(0,0,0,0) 4px) 0 0 / 21px 17px, radial-gradient(circle at 70% 60%, rgba(96,90,82,.9) 0 4px, rgba(0,0,0,0) 5px) 0 0 / 29px 25px, linear-gradient(0deg, rgba(92,86,78,1) 0%, rgba(98,92,84,.95) 60%, rgba(98,92,84,0) 100%)" }} />
  );
};

// ---------- a régua: a camada de pedra sobe ao lado de uma silhueta de 1,7 m até «CASI 3 M» ----------
const Regua3m: React.FC<{ t: number }> = ({ t }) => {
  const y0 = 800, m = 175, x0 = 860, x1 = 1460; // chão em y 800; 1 m = 175 px
  const alto = 2.8 * m * sst((t - 461.7) / 2.75), casi = outC((t - 463.8) / 0.35), e = outC((t - 460.4) / 0.4);
  const pedra = Array.from({ length: 46 }, (_, i) => {
    const f = ((r01(i, 3) + (t - 460) * (0.9 + 0.5 * r01(i, 5))) % 1 + 1) % 1, x = 820 + r01(i, 7) * 720;
    return <rect key={i} x={x + 30 * f} y={-40 + f * (y0 - alto + 40)} width={5 + 4 * r01(i, 9)} height={14 + 8 * r01(i, 9)} rx={3} fill="#9a9182" opacity={0.75} transform={`rotate(-8 ${x} 0)`} />;
  });
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: e }}>
      <defs>
        <pattern id="pomez7" width="38" height="30" patternUnits="userSpaceOnUse">
          <rect width="38" height="30" fill="#6e665a" /><circle cx="8" cy="7" r="6" fill="#a39a8a" /><circle cx="26" cy="12" r="7" fill="#8b8273" />
          <circle cx="15" cy="23" r="5" fill="#b4ab9b" /><circle cx="33" cy="26" r="4" fill="#958c7d" />
        </pattern>
      </defs>
      {pedra}
      {/* a silhueta (1,7 m) de pé à esquerda da camada: escala humana, sem ninguém soterrado */}
      <g transform={`translate(640 ${y0}) scale(${(1.7 * m / 300).toFixed(4)})`} fill="#1b1410" stroke="#f3e6c8" strokeWidth={3}>
        <circle cx={0} cy={-272} r={26} />
        <path d="M -40 -238 Q 0 -250 40 -238 L 52 -120 L 34 -118 L 30 -60 L 22 0 L 4 0 L 0 -70 L -4 0 L -22 0 L -30 -60 L -34 -118 L -52 -120 Z" />
      </g>
      <text x={640} y={y0 + 56} textAnchor="middle" style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 40 }} fill="#f3e6c8" stroke="#120c08" strokeWidth={6} paintOrder="stroke">1,7 M</text>
      {/* a camada */}
      <rect x={x0} y={y0 - alto} width={x1 - x0} height={alto} fill="url(#pomez7)" />
      <rect x={x0} y={y0 - alto} width={x1 - x0} height={alto} fill="rgba(20,12,8,.25)" />
      <line x1={x0 - 20} y1={y0 - alto} x2={x1 + 20} y2={y0 - alto} stroke="#f3e6c8" strokeWidth={4} opacity={0.8} />
      <line x1={420} y1={y0} x2={1600} y2={y0} stroke="#f3e6c8" strokeWidth={6} />
      {/* régua em metros */}
      <line x1={1540} y1={y0} x2={1540} y2={y0 - 3.2 * m} stroke="#f3eee2" strokeWidth={6} />
      {[1, 2, 3].map((k) => (
        <g key={k}><line x1={1518} y1={y0 - k * m} x2={1562} y2={y0 - k * m} stroke="#f3eee2" strokeWidth={6} />
          <text x={1580} y={y0 - k * m + 14} style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 42 }} fill="#fff" stroke="#120c08" strokeWidth={7} paintOrder="stroke">{k} M</text></g>
      ))}
      <text x={(x0 + x1) / 2} y={y0 - alto - 34} textAnchor="middle" opacity={casi} transform={`translate(0 ${(1 - casi) * 20})`}
        style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 84, letterSpacing: 4 }} fill="#ffb08a" stroke="#120c08" strokeWidth={10} paintOrder="stroke">CASI 3 M</text>
    </svg>
  );
};

// ---------- cartão de citação (o latim se escreve e vira espanhol, como no 6.2) ----------
const LA: React.CSSProperties = { fontFamily: FELL, color: "#f4e6c8", textShadow: "0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)" };
const FONTE: React.CSSProperties = { color: "#e9d3a6", textShadow: "0 2px 10px rgba(0,0,0,.95)" };
const Cita: React.FC<{ x: number; y: number; w: number; h: number; la: { t: string; w: [number, number] }[]; sai: number; frases: Frase[]; fonte: string; laFs?: number; esFs?: number }> =
  ({ x, y, w, h, la, sai, frases, fonte, laFs = 64, esFs = 84 }) => (
    <div style={{ position: "absolute", left: x, top: y }}>
      <Vira w={w} h={h} la={la} laSt={LA} laFs={laFs} sai={sai} frases={frases} esFs={esFs} fonte={fonte} fonteFs={42} fonteSt={FONTE} />
    </div>
  );
// escurece um lado do quadro (onde o cartão fica), o outro segue vivo
const Lado: React.FC<{ lado: "e" | "d"; o?: number }> = ({ lado, o = 0.78 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${lado === "e" ? "90deg" : "270deg"}, rgba(8,5,3,${o}) 0%, rgba(8,5,3,${(o * 0.75).toFixed(2)}) 42%, rgba(8,5,3,0) 68%)` }} />
);
// papelzinho «ADENTRO» / «AFUERA» da tela dividida
export const Papel: React.FC<{ t: number; from: number; txt: string; x: number }> = ({ t, from, txt, x }) => {
  const e = outC((t - from) / 0.25);
  return t < from ? null : (
    <div style={{ position: "absolute", left: x, top: 70, transform: `translateX(-50%) translateY(${(1 - e) * -24}px) rotate(-2deg)`, opacity: e, background: "#f3eee2",
      padding: "8px 22px 6px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#2a2018" }}>{txt}</div>
  );
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, inteira: f.inteira, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => P.push({ id, a, b, fundo: clipe(n, a, b, de, vel), ...extra });

// 1 · 455,3–460,36 · (respiro) «La piedra siguió cayendo toda la tarde y toda la noche.»: os telhados à noite sob a pedra (Kling);
// desce de cima na junção (a câmera saiu pelo teto da família); carimbo «LA NOCHE» (filme1a8.tsx)
// (por cima do clipe, pedra-pomes por código: no clipe ela quase não se lê em tela pequena)
const CHUVA71 = pomes(0, -120, 1536, 1024, Q, 70, 7102, 455.0, 640, 50, 6);
V("7.1", J67.a, 460.36, "e7-k1-noche-pomez", 0, 1, { estilo: desce, veu: (t) => <>{CHUVA71.r(t, { x: 0, y: 0, z: 0 })}</> });
// 2 · 460,36–465,9 · «Al sur del volcán, donde estaba Pompeya, la capa llegó a casi tres metros»: a régua por código sobre os telhados
// desfocados; a camada sobe ao lado da silhueta de 1,7 m e para em 2,8 m: «CASI 3 M» na palavra «casi»
P.push({ id: "7.2", a: 460.36, b: 465.9, fundo: (t) => (
  <AbsoluteFill style={{ background: "#0b0705" }}>
    <Borrado src="edt/ecl1/cap78/e7-k1-noche-pomez" t={t} a={460.36} b={465.9} s0={1.1} s1={1.2} luz={0.44} blur={9} />
    <Regua3m t={t} />
  </AbsoluteFill>
) });
// 3 · 465,9–469,15 · «Y con ese peso, los techos empezaron a ceder.»: o teto cede, a pedra entra pelas frestas (Kling, 0,93×)
V("7.3", 465.9, 469.15, "e7-k2-techo", 0, 0.93);
// 4 · 469,15–473,19 · «Muchos de los que se quedaron esperaban adentro, bajo esos techos.»: a família de olhos no teto; empurrão lento;
// pó caindo do teto, a lamparina e a vela tremem, a luz pulsa
{
  const n = "e7-03-adentro";
  F("7.4", 469.15, 473.19, { nome: n, plano: Q, inteira: true, cam: [kp(469.15, 720, 560, 1.1, Q), kp(473.3, 650, 600, 1.3, Q, "l")], luzCena: (t) => fogo(t, 0.08),
    fx: [luz(598, 790, Q - 0.02, 300, "rgba(255,160,70,.6)", 0.35, 0.25, 7), chama(n, "ch74a", 598, 800, 64, 96, Q, 5), chama(n, "ch74b", 1200, 420, 44, 80, Q, 4),
      pomes(250, -40, 1350, 1024, Q - 0.05, 80, 7041, 468.6, 150, 8, 2.6, "214,204,188")] });
}
// 5 · 473,19–480,34 · «Mientras tanto, esa tarde, en el mar, sobre los barcos del almirante ya caía ceniza. Dudó…»: o 1º quadro parado com
// cinza por código, a câmera recua até o enquadramento do clipe; o clipe segue (ele hesita e aponta)
{
  const n = "e7-k3-barcos-ceniza";
  F("7.5a", 473.19, 475.3, { nome: n, plano: Q, inteira: true, cam: [kp(473.19, 800, 470, enq * 1.14, Q), kp(475.3, 768, 512, enq, Q, "o")],
    fx: [pomes(0, 0, 1536, 1024, Q - 0.05, 110, 7051, 472.5, 260, 70, 3.2, "150,146,140")] });
}
V("7.5", 475.3, 480.25, "e7-k3-barcos-ceniza", 0, 1);
// 6 · 480,25–485,48 · «Y dijo: “La fortuna ayuda a los valientes. Vamos a casa de Pomponiano”»: o fim do clipe (ele aponta), parado,
// e o cartão à esquerda: «Fortes fortuna iuvat» vira espanhol — TEXTO REAL · PLINIO, CARTAS 6.16
P.push({ id: "7.6", a: 480.25, b: 485.48, fundo: (t) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: `blur(${(10 * clamp((t - 480.3) / 0.5)).toFixed(1)}px) brightness(${(1 - 0.55 * clamp((t - 480.3) / 0.5)).toFixed(3)})` }}>
      {TEM.has("e7-k3-barcos-ceniza") ? <Fim n="e7-k3-barcos-ceniza" t={t} a={480.25} b={485.48} s0={1.0} s1={1.07} />
        : <Foto nome="e7-k3-barcos-ceniza" plano={Q} inteira cam={[kp(480.25, 768, 512, enq, Q), kp(485.48, 800, 500, enq * 1.07, Q)]} fx={FB["e7-k3-barcos-ceniza"].fx} t={t} />}
    </AbsoluteFill>
  </AbsoluteFill>
), tela: () => (
  <Cita x={310} y={80} w={1300} h={720} la={[{ t: "Fortes fortuna iuvat", w: [480.35, 480.95] }]} sai={480.98}
    frases={[{ l: ["La fortuna ayuda", "a los valientes."], a: 481.01, b: 483.4, hl: 482.58 }, { l: ["Vamos a casa", "de Pomponiano."], a: 483.46, b: 485.48 }]}
    fonte="TEXTO REAL · PLINIO, CARTAS 6.16" esFs={92} laFs={72} />
) });
// 7 · 485,48–488,3 · «Su amigo Pomponiano vivía en Estabia, en la costa…»: o mapa da baía (bloco 5) já desenhado; a rota pelo mar sai de
// Miseno e ESTABIA acende em «Estabia»
P.push({ id: "7.7", a: 485.48, b: 488.3, fundo: (t) => <Mapa t={t} a={484.3} b={488.6} foco={{ n: "ESTABIA", t: 486.95, de: "MISENO" }} /> });
// 8 · 488,3–491,75 · «…a pocos kilómetros de Pompeya. Y tenía miedo.»: Pomponiano na praia de Estábia olha a coluna; empurrão para ele.
// Vida: o mar brilha e mexe, a coluna sobe, cinza fina caindo
{
  const n = "e7-05-pomponiano";
  F("7.8", 488.3, 491.75, { nome: n, plano: Q, inteira: true, cam: [kp(488.3, 780, 500, 1.1, Q), kp(491.85, 690, 440, 1.32, Q, "l")],
    fx: [chama(n, "ch78", 1150, 600, 760, 220, Q, 7, 0.7), pomes(0, -40, 1536, 1024, Q - 0.05, 70, 7081, 487.8, 300, 60, 3, "120,114,108")] });
}
// 9 · 491,75–498,5 · «Para calmarlo, el almirante se bañó, cenó y se mostró alegre… o fingió estarlo.»: o jantar; a câmera fica no
// almirante sorrindo e, em «o fingió», corre para o anfitrião que não come
{
  const n = "e7-06-cena";
  F("7.9", 491.75, 498.5, { nome: n, plano: Q, inteira: true, cam: [kp(491.75, 660, 470, 1.3, Q), kp(496.6, 560, 420, 1.5, Q, "l"), kp(497.5, 1050, 430, 1.5, Q), kp(498.6, 1068, 440, 1.54, Q, "l")],
    luzCena: (t) => fogo(t, 0.08), fx: [chama(n, "ch79a", 59, 315, 50, 80, Q, 4), chama(n, "ch79b", 131, 720, 60, 90, Q, 5), chama(n, "ch79c", 1397, 779, 60, 90, Q, 5),
      chama(n, "ch79d", 1173, 480, 44, 70, Q, 4), chama(n, "ch79e", 1499, 120, 50, 90, Q, 5), luz(131, 710, Q - 0.02, 240, "rgba(255,160,70,.55)", 0.3, 0.25, 9)] });
}
// 10 · 498,5–504,95 · «En el monte brillaban llamas enormes. Él repetía que eran casas de campo abandonadas, ardiendo.»: (Kling, 0,78×)
V("7.10", 498.5, 504.95, "e7-k4-llamas", 0, 0.78);
// 11 · 504,95–510,07 · «Lo decía… como remedio contra el miedo. Y se fue a dormir.»: o almirante deitado; empurrão lento para o rosto;
// a lamparina baixa até «dormir» e a luz do quarto cai; lá fora a pedra na janela
{
  const n = "e7-07-dormir";
  F("7.11", 504.95, 510.07, { nome: n, plano: Q, inteira: true, cam: [kp(504.95, 760, 520, 1.08, Q), kp(510.1, 600, 470, 1.32, Q, "l")],
    luzCena: (t) => fogo(t, 0.05) * (1 - 0.38 * sst((t - 506.8) / 2.6)),
    fx: [chama(n, "ch711", 240, 704, 60, 90, Q, 4), chama(n, "ch711b", 768, 128, 50, 90, Q, 5), pomes(1330, 150, 1536, 700, Q - 0.05, 40, 7111, 504.4, 560, 30, 5)] });
}
// 12 · 510,07–517,45 · «Esa misma noche, en Miseno, la tierra tembló tanto que… se volteaba.»: a biblioteca de Miseno; o 1º quadro parado
// treme pouco; em «tembló» entra o clipe (0,75×) com a câmera tremendo por código; carimbo «MISENO»
{
  const n = "e7-k5-miseno-temblor";
  F("7.12a", 510.07, 512.39, { nome: n, plano: Q, inteira: true, cam: [kp(510.07, 790, 500, enq * 1.1, Q), kp(512.39, 768, 512, enq, Q, "o")], luzCena: (t) => fogo(t, 0.05),
    fx: [pomes(200, 0, 1300, 1024, Q - 0.05, 30, 7121, 511.4, 200, 0, 2.6, "200,190,176")] }, { estilo: (t) => ({ transform: `translate(${tremor(t, 4 * sst((t - 511.6) / 0.8)).toFixed(1)}px, 0)` }) });
}
V("7.12", 512.39, 517.45, "e7-k5-miseno-temblor", 0, 0.75, { estilo: (t) => {
  const A = 14 * (1 - 0.6 * sst((t - 515.6) / 1.6));
  return { transform: `translate(${tremor(t, A).toFixed(1)}px, ${tremor(t + 3, A * 0.6).toFixed(1)}px) rotate(${(tremor(t + 9, A) * 0.04).toFixed(3)}deg) scale(1.04)` };
} });
// 13 · 517,45–521,07 · «Plinio pidió un libro de Tito Livio y se puso a leer.»: Plínio lê, a mãe à porta; empurrão para ele; a lamparina
{
  const n = "e7-08-plinio-lee";
  F("7.13", 517.45, 521.07, { nome: n, plano: Q, inteira: true, cam: [kp(517.45, 780, 520, 1.08, Q), kp(521.1, 660, 540, 1.3, Q, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [chama(n, "ch713", 406, 736, 56, 84, Q, 5), chama(n, "ch713b", 96, 192, 50, 90, Q, 5), chama(n, "ch713c", 1360, 400, 50, 90, Q, 5),
      luz(406, 720, Q - 0.02, 260, "rgba(255,160,70,.55)", 0.3, 0.25, 13)] });
}
// 14 · 521,07–526,08 · «Años después escribió: “No sé si llamarlo serenidad o imprudencia.”»: Plínio adulto escreve (o clipe da abertura,
// lento); em «escribió» ele desfoca e o latim de 6.20.5 vira espanhol — TEXTO REAL · PLINIO, CARTAS 6.20
P.push({ id: "7.14", a: 521.07, b: 526.08, fundo: (t) => {
  const d = clamp((t - 522.2) / 0.6);
  return <AbsoluteFill style={{ filter: d > 0 ? `blur(${(10 * d).toFixed(1)}px) brightness(${(1 - 0.55 * d).toFixed(3)})` : undefined }}>
    <Clip src="real/r02-plinio" a={521.07} b={526.08} de={1.0} vel={0.6} />
  </AbsoluteFill>;
}, tela: () => (
  <Cita x={310} y={80} w={1300} h={720} la={[{ t: "Dubito, constantiam vocare", w: [522.3, 522.75] }, { t: "an imprudentiam debeam", w: [522.75, 523.15] }]} sai={523.18}
    frases={[{ l: ["No sé si llamarlo", "serenidad o imprudencia."], a: 523.21, b: 526.08, hl: 524.96 }]} fonte="TEXTO REAL · PLINIO, CARTAS 6.20" esFs={88} />
) });
// 15 · 526,08–528,09 · «Tenía diecisiete años»: de volta ao rapaz lendo, de perto; o rótulo do bloco 5 «PLINIO · 17 AÑOS»
{
  const n = "e7-08-plinio-lee";
  F("7.15", 526.08, 528.09, { nome: n, plano: Q, inteira: true, cam: [kp(526.08, 610, 420, 1.36, Q), kp(528.2, 580, 400, 1.5, Q, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [chama(n, "ch715", 406, 736, 56, 84, Q, 5), chama(n, "ch715b", 96, 192, 50, 90, Q, 5)] },
    { tela: (t) => nome(t, "PLINIO · 17 AÑOS", undefined, 526.4, 1480, 640, 528.0, 150) });
}
// 16 · 528,09–534,93 · «En Estabia, el patio se llenaba de ceniza y piedra. Un poco más, y el almirante no habría podido salir de su cuarto.»:
// o pátio à noite; pedra caindo forte, o nível sobe na porta do quarto; empurrão para a porta; carimbo «ESTABIA»
{
  const n = "e7-09-patio";
  F("7.16", 528.09, 534.93, { nome: n, plano: Q, inteira: true, cam: [kp(528.09, 768, 520, 1.05, Q), kp(535.0, 710, 500, 1.34, Q, "l")], luzCena: (t) => fogo(t, 0.05),
    fx: [chama(n, "ch716a", 330, 230, 50, 90, Q, 5), chama(n, "ch716b", 1456, 240, 50, 90, Q, 5),
      pomes(0, -60, 1536, 1024, Q - 0.05, 170, 7161, 527.6, 700, 60, 6.5)] },
    { veu: (t) => <Sobe t={t} t0={529.0} t1={534.9} alto={190} /> });
}
// 17 · 534,93–539,85 · «Lo despertaron. Y discutieron entre todos una versión de la pregunta de esta historia:»: o almirante acordado,
// todos falando; a câmera corre de quem aponta o teto ao almirante e a quem aponta a porta
{
  const n = "e7-10-discusion";
  F("7.17", 534.93, 539.85, { nome: n, plano: Q, inteira: true, cam: [kp(534.93, 560, 470, 1.3, Q), kp(537.4, 720, 450, 1.34, Q), kp(539.9, 940, 470, 1.38, Q, "l")],
    luzCena: (t) => fogo(t, 0.06), fx: [chama(n, "ch717a", 304, 784, 56, 84, Q, 5), chama(n, "ch717b", 502, 384, 50, 80, Q, 5)] });
}
// 18 · 539,85–541,93 · «¿quedarse bajo techo, o salir?»: a Pregunta do bloco 1 com a versão da noite, sobre a discussão escura (a trilha cala)
P.push({ id: "7.18", a: 539.85, b: 541.93, fundo: (t) => (
  <AbsoluteFill style={{ background: "#0b0705" }}>
    <Borrado src="edt/ecl1/cap78/e7-10-discusion" t={t} a={539.85} b={541.93} s0={1.12} s1={1.18} luz={0.34} blur={8} />
  </AbsoluteFill>
), tela: () => <div style={{ position: "absolute", left: 160, top: 300 }}><Pregunta w={1600} h={240} from={539.86} l1="¿QUEDARSE BAJO TECHO," l2="O SALIR?" /></div> });
// 19 · 541,93–546,51 · «Adentro, las casas se mecían con los temblores. Afuera, caían piedras.»: tela dividida, ADENTRO (o tremor de
// Miseno) × AFUERA (a pedra nos telhados); cada metade acende na sua palavra
P.push({ id: "7.19", a: 541.93, b: 546.51, fundo: (t) => {
  const vira = sst((t - 544.6) / 0.35), metade = (n: string, x: number, o: number, de: number, vel: number) => (
    <div style={{ position: "absolute", left: x, top: 0, width: W / 2 - 4, height: H, overflow: "hidden", filter: `brightness(${o.toFixed(3)})` }}>
      <div style={{ position: "absolute", left: -W / 4, top: 0, width: W, height: H }}>{clipe(n, 541.93, 546.51, de, vel)(t)}</div>
    </div>
  );
  return <AbsoluteFill style={{ background: "#0b0705" }}>
    {metade("e7-k5-miseno-temblor", 0, 1 - 0.62 * vira, 0.2, 0.62)}
    {metade("e7-k1-noche-pomez", W / 2 + 4, 0.38 + 0.62 * vira, 0.4, 1)}
  </AbsoluteFill>;
}, tela: (t) => <><Papel t={t} from={541.95} txt="ADENTRO" x={W / 4} /><Papel t={t} from={544.78} txt="AFUERA" x={(3 * W) / 4} /></> });
// 20 · 546,51–553,9 · «Eligieron salir. “Se ataron almohadas a la cabeza con lienzos; era la defensa contra lo que caía.”»: as almofadas
// (Kling, 0,68×) e o cartão à direita (o latim de 6.16.16 vira espanhol); segue até 553,9 (o B faz a junção 7→8 por cima de 552,6)
V("7.20", 546.51, FIM7, "e7-k6-almohadas", 0, 0.68, { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 547.0) / 0.4) * (1 - clamp((t - 552.3) / 0.4)) }}><Lado lado="d" o={0.8} /></AbsoluteFill>,
  tela: () => (
    <Cita x={960} y={60} w={920} h={700} la={[{ t: "Cervicalia capitibus imposita", w: [546.7, 547.2] }, { t: "linteis constringunt", w: [547.2, 547.65] }]} sai={547.68}
      frases={[{ l: ["Se ataron almohadas", "a la cabeza con lienzos;"], a: 547.72, b: 550.36 }, { l: ["era la defensa", "contra lo que caía."], a: 550.4, b: 552.65, hl: 551.82 }]}
      fonte="TEXTO REAL · PLINIO, CARTAS 6.16" laFs={56} esFs={70} />
  ) });
export const PLANOS_CAP7 = P;

// ---------- o bloco 7 no tempo do filme ----------
export const FilmeCap7: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < P[0].a || t >= FIM7) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)", ...desce(t) }} />
      {atual.tela?.(t)}
    </AbsoluteFill>
  );
};
