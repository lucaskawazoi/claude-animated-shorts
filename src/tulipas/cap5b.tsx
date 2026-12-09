// Capítulo 5b (336,65–384,55 s): o que aconteceu de verdade (calote, tribunal, contratos congelados, 3,5 %), a confiança
// quebrada no aperto de mão, e de onde vieram as lendas (panfletos de 1637 → Mackay 1841): o livro incha como bolha e estoura.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, F, G, H, K, LABEL, O, P, T, chuva, clamp, head, outC, popIn, useNow } from "./kit";
import { Brilho, Carimbo, Mesa, Placa } from "./pecas";
import MED from "./medidas.json";

const DIM = MED as unknown as Record<string, { w: number; h: number }>;
// centro da cabeça para recortes sem medida de rosto (hx, hy = fração da imagem); flip espelha em torno de xw
const cab = (src: string, xw: number, hw: number, hx: number, hy: number, flip = false): [number, number] => {
  const w = (hw * DIM[src].w) / DIM[src].h, x = xw - w / 2 + hx * w;
  return [flip ? 2 * xw - x : x, G - hw + hy * hw];
};
// anda dxw (mundo) entre a e b, com passada
const anda = (a: number, b: number, dxw: number, d: number) => (t: number) => {
  const p = clamp((t - a) / (b - a));
  return { dx: (dxw * p * F) / d, dy: t > a && t < b ? -Math.abs(Math.sin((t - a) * 11)) * 14 : 0 };
};
const rnd = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const YEL: React.CSSProperties = { ...LABEL, color: "#ffd84a" };

// ---------- peças deste capítulo ----------

// martelo do juiz: ergue, desce em «at» no bloco, quica
const Martelo: React.FC<{ at: number }> = ({ at }) => {
  const NOW = useNow();
  let r: number;
  if (NOW < at - 0.2) r = 42 * outC((NOW - (at - 0.95)) / 0.45);
  else if (NOW < at) { const p = (NOW - (at - 0.2)) / 0.2; r = 42 - 44 * p * p; }
  else r = -2 + 2 * outC((NOW - at) / 0.3) + 6 * Math.sin(clamp((NOW - at) / 0.3) * Math.PI);
  const hit = NOW >= at && NOW < at + 0.3;
  const ink = "#1c0f06";
  return (
    <div style={{ position: "relative", width: 640, height: 360 }}>
      <div style={{ position: "absolute", left: 35, top: 262, width: 210, height: 60, borderRadius: "50%", background: "linear-gradient(#8a5a2e,#3e220f)", border: `7px solid ${ink}` }} />
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${r}deg)`, transformOrigin: "560px 182px" }}>
        <div style={{ position: "absolute", left: 150, top: 166, width: 430, height: 32, borderRadius: 16, background: "linear-gradient(#b07a44,#6b4020)", border: `6px solid ${ink}` }} />
        <div style={{ position: "absolute", left: 80, top: 100, width: 112, height: 165, borderRadius: 24, border: `8px solid ${ink}`,
          background: "linear-gradient(90deg,#4a2a12,#9a6634 45%,#4a2a12)" }} />
        <div style={{ position: "absolute", left: 80, top: 118, width: 128, height: 14, background: "#d9a640", border: `4px solid ${ink}` }} />
        <div style={{ position: "absolute", left: 80, top: 232, width: 128, height: 14, background: "#d9a640", border: `4px solid ${ink}` }} />
      </div>
      {hit && [-40, 0, 40].map((a, i) => (
        <div key={i} style={{ position: "absolute", left: 140 + a * 2.6, top: 200 - Math.abs(a) * 0.6, width: 12, height: 64, borderRadius: 6, background: "#fff",
          border: `4px solid ${ink}`, transform: `rotate(${a}deg) translateY(${-30 * outC((NOW - at) / 0.3)}px)`, opacity: 1 - (NOW - at) / 0.3 }} />
      ))}
    </div>
  );
};

// pilha de contratos que congela a partir de «at»: tinta azul-gelo, brilho frio e cristais
const CRISTAIS: [number, number, number][] = [[150, 120, 34], [640, 150, 28], [300, 60, 22], [520, 330, 36], [120, 360, 26], [400, 210, 30],
  [690, 300, 22], [230, 250, 20], [580, 70, 24], [360, 400, 22]];
const Gelo: React.FC<{ at: number }> = ({ at }) => {
  const NOW = useNow();
  const e = outC((NOW - at) / 0.55);
  const papeis: [number, number, number, number][] = [[-230, 70, -14, 290], [190, 80, 12, 290], [-50, 40, 4, 310], [-170, -40, -24, 270], [130, -50, 20, 270], [0, -110, -6, 290]];
  // dois papéis empilhados (o normal e o congelado) em dissolução: girar o matiz aos poucos passaria por verde
  const gelo = "hue-rotate(172deg) saturate(.7) brightness(1.22) drop-shadow(0 0 16px rgba(205,238,255,.95))";
  return (
    <div style={{ position: "relative", width: 800, height: 500 }}>
      <div style={{ position: "absolute", left: 40, top: 20, width: 720, height: 460, borderRadius: "50%", opacity: e,
        background: "radial-gradient(ellipse, rgba(200,235,255,.55), rgba(160,215,255,.25) 45%, rgba(160,215,255,0) 70%)" }} />
      {papeis.map(([x, y, r, h], i) => [0, 1].map((g) => (
        <Img key={i + "-" + g} src={staticFile("tulipas/contrato.png")} maxRetries={10}
          style={{ position: "absolute", left: 400 + x, top: 250 + y, height: h, transform: `translate(-50%,-50%) rotate(${r}deg)`,
            filter: g ? gelo : undefined, opacity: g ? e : 1 }} />
      )))}
      <svg width={800} height={500} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 0 6px rgba(120,200,255,.9))" }}>
        {CRISTAIS.map(([x, y, s], i) => {
          const k = outC((NOW - at - 0.05 - i * 0.045) / 0.2);
          if (k <= 0) return null;
          return (
            <g key={i} transform={`translate(${x},${y}) scale(${k})`} stroke="#f2fbff" strokeWidth={5} strokeLinecap="round">
              {[0, 60, 120].map((a) => <line key={a} x1={-s} y1={0} x2={s} y2={0} transform={`rotate(${a})`} />)}
              {[0, 60, 120, 180, 240, 300].map((a) => <line key={"b" + a} x1={s * 0.55} y1={0} x2={s * 0.8} y2={s * 0.22} transform={`rotate(${a})`} strokeWidth={3} />)}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// moedinha que gira no ar
const Moeda: React.FC = () => {
  const NOW = useNow();
  return <div style={{ width: 70, height: 70, borderRadius: "50%", boxSizing: "border-box", transform: `scaleX(${0.2 + 0.8 * Math.abs(Math.cos(NOW * 16))})`,
    background: "radial-gradient(circle at 35% 35%, #fff6c0, #f2c230 45%, #b8860b)", border: "6px solid #5e4206" }} />;
};

// palavra que leva um risco vermelho em «risca»
const Riscado: React.FC<{ txt: string; size: number; from: number; risca: number }> = ({ txt, size, from, risca }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.6 + 0.4 * outC((NOW - from) / 0.15), p = outC((NOW - risca) / 0.16);
  return (
    <div style={{ position: "relative", width: "max-content", transform: `scale(${k})`, fontFamily: "Baloo", fontSize: size, lineHeight: 1.2, color: "#fff", ...LABEL }}>
      {txt}
      <div style={{ position: "absolute", left: "-4%", top: "44%", width: `${108 * p}%`, height: size * 0.16, background: "#d42020", border: "6px solid #000",
        borderRadius: 10, transform: "rotate(-7deg)", transformOrigin: "0 50%" }} />
    </div>
  );
};

// um braço (ombro à esquerda, mão à direita da caixa 1500x600); a mão passa um pouco do meio para o aperto
const Braco: React.FC<{ manga: string }> = ({ manga }) => {
  const ink = "#120c08";
  return (
    <div style={{ position: "relative", width: 1500, height: 600 }}>
      <div style={{ position: "absolute", left: -40, top: 205, width: 1320, height: 190, border: `9px solid ${ink}`, borderRadius: "0 60px 60px 0",
        background: `linear-gradient(rgba(255,255,255,.22), rgba(255,255,255,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35)), ${manga}` }} />
      {[980, 1120].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 230, width: 10, height: 120, borderRadius: 5, background: "rgba(0,0,0,.35)", transform: "rotate(18deg)" }} />)}
      <div style={{ position: "absolute", left: 1250, top: 176, width: 110, height: 248, background: "radial-gradient(circle at 30% 30%, #fff, #e9e1d2)", border: `8px solid ${ink}`, borderRadius: 40 }} />
      <div style={{ position: "absolute", left: 1330, top: 196, width: 270, height: 208, borderRadius: "50%", border: `8px solid ${ink}`,
        background: "radial-gradient(circle at 38% 30%, #5a4c44, #1d1714 55%)" }} />
      <div style={{ position: "absolute", left: 1452, top: 160, width: 112, height: 84, borderRadius: "50%", border: `8px solid ${ink}`,
        background: "radial-gradient(circle at 40% 30%, #5a4c44, #221b17 60%)" }} />
    </div>
  );
};
// aperto de mão: os braços chegam em «chega», sacodem e se soltam com tranco em «quebra»
const Aperto: React.FC<{ chega: number; quebra: number }> = ({ chega, quebra }) => {
  const NOW = useNow();
  const inn = outC((NOW - chega) / 0.28), br = outC((NOW - quebra) / 0.16);
  const sep = (1 - inn) * 900 + br * 330;
  const dy = NOW > chega + 0.3 && NOW < quebra ? Math.sin((NOW - chega - 0.3) * 20) * 16 : 0;
  const rot = br * 7;
  return (
    <div style={{ position: "relative", width: 3000, height: 600 }}>
      <div style={{ position: "absolute", left: 1500, top: 0, transform: `translateY(${dy}px) scaleX(-1)`, transformOrigin: "50% 50%" }}>
        <div style={{ transform: `translateX(${-sep}px) rotate(${rot}deg)`, transformOrigin: "0% 50%" }}><Braco manga="#6b4a2e" /></div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${dy}px)` }}>
        <div style={{ transform: `translateX(${-sep}px) rotate(${rot}deg)`, transformOrigin: "0% 50%" }}><Braco manga="#2a221d" /></div>
      </div>
    </div>
  );
};

// rachadura que se desenha de cima para baixo em «at»
const RACHA = "M150,0 L112,90 L178,170 L118,262 L192,352 L128,444 L186,532 L124,622 L172,712 L140,800";
const Racha: React.FC<{ at: number }> = ({ at }) => {
  const NOW = useNow();
  if (NOW < at) return null;
  const p = outC((NOW - at) / 0.14), L = 1100;
  const dash = { strokeDasharray: L, strokeDashoffset: L * (1 - p) };
  return (
    <svg width={300} height={800} style={{ overflow: "visible" }}>
      <path d={RACHA} fill="none" stroke="#000" strokeWidth={26} strokeLinejoin="round" {...dash} />
      <path d={RACHA} fill="none" stroke="#fff" strokeWidth={11} strokeLinejoin="round" {...dash} />
      <path d="M118,262 L50,300 L20,360 M186,532 L250,560 L290,620" fill="none" stroke="#000" strokeWidth={16} strokeDasharray={400} strokeDashoffset={400 * (1 - outC((NOW - at - 0.08) / 0.12))} />
      <path d="M118,262 L50,300 L20,360 M186,532 L250,560 L290,620" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray={400} strokeDashoffset={400 * (1 - outC((NOW - at - 0.08) / 0.12))} />
    </svg>
  );
};

// contador de anos que corre de «de» até «ate» entre a e b e bate grande no fim
const Ano: React.FC<{ a: number; b: number; de: number; ate: number }> = ({ a, b, de, ate }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const p = clamp((NOW - a) / (b - a)), land = NOW >= b;
  const y = Math.round(de + (ate - de) * Math.pow(p, 1.25));
  const k = land ? 1 + 0.35 * (1 - outC((NOW - b) / 0.18)) : 0.85 + 0.15 * outC((NOW - a) / 0.15);
  return (
    <div style={{ width: 700, height: 260, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <div style={{ fontFamily: "Baloo", fontSize: 210, lineHeight: 1, ...LABEL, WebkitTextStroke: "14px #000", color: land ? "#ffd84a" : "#fff" }}>{y}</div>
    </div>
  );
};

// o livro de Mackay com título dourado na capa (caixa = 592/911 da altura)
const Livro: React.FC<{ h: number }> = ({ h }) => {
  const k = h / 911, gold: React.CSSProperties = { color: "#f3cf63", textShadow: `0 ${3 * k}px 0 #3a1d08`, lineHeight: 1.05 };
  return (
    <div style={{ position: "relative", width: 592 * k, height: h }}>
      <Img src={staticFile("tulipas/livro-mackay.png")} style={{ height: h, display: "block" }} maxRetries={10} />
      <div style={{ position: "absolute", left: 0.385 * 592 * k, width: 0.56 * 592 * k, top: 0.27 * h, textAlign: "center", fontFamily: "Baloo" }}>
        <div style={{ ...gold, fontSize: 38 * k }}>EXTRAORDINARY</div>
        <div style={{ ...gold, fontSize: 66 * k }}>POPULAR</div>
        <div style={{ ...gold, fontSize: 58 * k }}>DELUSIONS</div>
        <div style={{ ...gold, fontSize: 30 * k, marginTop: 40 * k }}>C. MACKAY · 1841</div>
      </div>
    </div>
  );
};

// o livro dentro de uma bolha de sabão que nasce em «nasce», incha e estoura em «estoura» (caixa 1100x1100)
const BolhaLivro: React.FC<{ nasce: number; estoura: number }> = ({ nasce, estoura }) => {
  const NOW = useNow();
  if (NOW >= estoura + 0.07) return null;
  const g = clamp((NOW - nasce) / (estoura - nasce));
  const sw = 1 + 0.45 * Math.pow(g, 1.5), wob = NOW > nasce ? 0.03 * g * Math.sin(NOW * 12) : 0;
  const end = NOW >= estoura ? 1 + 0.25 * ((NOW - estoura) / 0.07) : 1, op = NOW >= estoura ? 1 - (NOW - estoura) / 0.07 : 1;
  const ring = NOW >= nasce ? outC((NOW - nasce) / 0.22) : 0;
  return (
    <div style={{ position: "relative", width: 1100, height: 1100, opacity: op, transform: `scale(${sw * end * (1 + wob)}, ${sw * end * (1 - wob)})` }}>
      {ring > 0 && <div style={{ position: "absolute", inset: 0, borderRadius: "50%", transform: `scale(${ring})`,
        background: "radial-gradient(circle, rgba(255,255,255,0) 56%, rgba(170,225,255,.28) 74%, rgba(255,180,235,.5) 88%, rgba(255,255,255,.85) 96%, rgba(255,255,255,0) 100%)" }} />}
      <div style={{ position: "absolute", left: 550, top: 550, transform: "translate(-50%,-50%)" }}><Livro h={560} /></div>
      {ring > 0 && <div style={{ position: "absolute", left: 230, top: 170, width: 210, height: 120, borderRadius: "50%", transform: `rotate(-35deg) scale(${ring})`,
        background: "radial-gradient(ellipse, rgba(255,255,255,.85), rgba(255,255,255,0) 70%)" }} />}
    </div>
  );
};

// clarão e anel do estouro
const Flash: React.FC<{ at: number }> = ({ at }) => {
  const NOW = useNow();
  if (NOW < at || NOW > at + 0.45) return null;
  const p = (NOW - at) / 0.45;
  return (
    <div style={{ position: "relative", width: 1200, height: 1200 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 1 - p, transform: `scale(${0.3 + 1.6 * outC(p)})`,
        background: "radial-gradient(circle, rgba(255,255,255,.95) 0, rgba(255,245,210,.6) 30%, rgba(255,255,255,0) 60%)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 1 - p, transform: `scale(${0.4 + 1.9 * outC(p)})`, border: "26px solid #fff" }} />
    </div>
  );
};

// livro/papel voando da esquerda para a direita (a corrente dos que copiaram)
const voa = (src: string, i: number, a: number, yc: number, hw: number, dur = 1.7): Layer => {
  // os que passam na frente do contador (d < 6,1) vão pela metade de baixo, para não tapar o ano
  const d = 4.3 + rnd(i, 1) * 4.5, start = a + i * 0.085, v = 950 + rnd(i, 3) * 650, sp = rnd(i, 4) > 0.5 ? 260 : -260;
  const yw = d < 6.1 ? -110 + rnd(i, 2) * 80 : yc + (rnd(i, 2) - 0.5) * 620;
  return O(src, -1300, yw, d, hw * (0.75 + 0.5 * rnd(i, 5)) * (d < 6.1 ? 0.5 : 1), {
    from: start, to: start + dur, mv: (t) => ({ dx: ((t - start) * v * F) / d, dy: (Math.sin((t - start) * 5 + i) * 60 * F) / d, rot: (t - start) * sp }),
  });
};
// pedaço que sai voando do estouro em (x0, y0)
const estouro = (src: string, i: number, at: number, x0: number, y0: number, hw: number): Layer => {
  const ang = i * 2.39996 + rnd(i, 7) * 0.5, sp = 650 + rnd(i, 8) * 700, d = 4.2 + rnd(i, 9) * 2.6, rs = (rnd(i, 10) > 0.5 ? 1 : -1) * (300 + rnd(i, 11) * 300);
  return O(src, x0, y0, d, hw * (0.6 + 0.7 * rnd(i, 12)), {
    from: at, sharp: true,
    mv: (t) => { const s = t - at, r = sp * s * (1 - 0.3 * s); return { dx: (Math.cos(ang) * r * F) / d, dy: ((Math.sin(ang) * r + 260 * s * s) * F) / d, rot: s * rs, s: 0.4 + 0.6 * outC(s / 0.12) }; },
  });
};
// papel que voa de (x0,y0) para dentro do livro em (x1,y1) encolhendo
const entra = (src: string, st: number, x0: number, y0: number, x1: number, y1: number, d: number, hw: number): Layer =>
  O(src, x0, y0, d, hw, {
    from: st, to: st + 0.42, sharp: true,
    mv: (t) => { const p = clamp((t - st) / 0.42), e = outC(p); return { dx: ((x1 - x0) * e * F) / d, dy: (((y1 - y0) * e - 160 * Math.sin(p * Math.PI)) * F) / d, s: 1 - 0.85 * p, rot: -30 + 60 * p }; },
  });

// ---------- posições ----------
const VID = 330, CARP = -300;                                         // plano 1: vendedor e comprador
const hCarp = head("carpinteiro-1636", CARP, 540);
const hTec = cab("tecelao", 0, 560, 0.62, 0.2);
const hPreg = head("pregador", -380, 600);
const hNot = head("notario", -330, 560), hNotR = cab("notario", 330, 560, 0.451, 0.223, true);
const hMack = cab("mackay", 180, 580, 0.58, 0.13);
const moeda = (a: number, b: number, x0: number, y0: number, x1: number, y1: number, d: number) => (t: number) => {
  const p = clamp((t - a) / (b - a));
  return { dx: ((x1 - x0) * p * F) / d, dy: (((y1 - y0) * p - 330 * 4 * p * (1 - p)) * F) / d };
};

export const CAP5B: Shot[] = [
  // 1 · «What really happened? Buyers just… didn't pay.» — taverna: o comprador vira as costas e sai; o vendedor fica com o papel
  { a: 336.65, b: 339.85, focus: 6.8, layers: [BG("taverna"), P("vidreiro", VID, 6.8, 560),
      P("carpinteiro-1636", CARP, 6.8, 540, { to: 338.87 }),
      P("carpinteiro-1636", CARP, 6.8, 540, { from: 338.87, flip: true, mv: anda(338.87, 340.2, -360, 6.8) })],
    cam: [K(336.5, [0, -90], 0.5, -2), K(337.7, [30, -110], 1.3, 0, "l"), K(338.15, hCarp, 2.9, -1, "o", 20), K(338.8, hCarp, 3.1, -1, "l", 20),
      K(339.2, [-20, -100], 1.4, 1, "o"), K(339.95, [120, -95], 1.8, 1, "l")] },

  // 2 · «Even the orphans' top bid was probably never paid.» — o salão de Alkmaar, os órfãos e o contrato; NEVER PAID
  { a: 339.85, b: 343.05, focus: 7.2, tone: "saturate(.75)", layers: [BG("salao-leilao"), P("orfaos", -150, 7.2, 330, { life: 0.5 }),
      O("contrato", 420, 40, 5.8, 250, { sharp: true, mv: (t) => ({ rot: -6 + 3 * Math.sin(t * 2) }) }),
      H(<Carimbo txt="NEVER PAID" from={342.58} size={90} />, 620, 140, 420, 40, 5.5, 0.75)],
    cam: [K(339.7, [-150, -40], 1.0, 2), K(340.5, [-170, 30], 2.4, 0, "o"), K(341.2, [-120, 30], 2.5, 0, "l"), K(341.6, [380, 40], 2.0, -1, "o"),
      K(342.5, [410, 40], 2.3, -1, "l"), K(342.75, [420, 40], 2.5, -2, "o"), K(343.2, [425, 40], 2.6, -2, "l")] },

  // 3 · «…went to court.» (o carimbo segura o «Sellers») — o vendedor entra no tribunal; o martelo bate logo depois de «court»
  { a: 343.05, b: 344.25, focus: 8.7, layers: [BG("tribunal"), P("juizes", 0, 9, 420, { life: 0.3 }),
      H(<Mesa w={1900} h={170} />, 1900, 170, 0, 300, 8.8, 1), H(<Martelo at={343.98} />, 640, 360, 300, 170, 8.7, 0.7),
      P("vidreiro", -640, 6.4, 560, { mv: anda(342.95, 343.65, 280, 6.4) })],
    cam: [K(342.9, [-560, -80], 1.2, -2), K(343.45, [-320, -100], 1.5, 0, "l"), K(343.75, [260, 150], 3.3, 1, "o"), K(343.98, [270, 160], 3.5, 1, "l"),
      K(344.1, [270, 150], 3.2, -1, "o"), K(344.4, [275, 150], 3.3, 0, "l")] },

  // 4 · «The government froze every tulip contract.» — os juízes; desce para a pilha de contratos que congela; FROZEN
  { a: 344.25, b: 346.9, focus: (t) => (t < 344.95 ? 9 : 5.5), layers: [BG("tribunal"), P("juizes", 0, 9, 420, { life: 0.3 }),
      H(<Mesa w={1600} h={260} />, 1600, 260, 0, 400, 5.6, 1), H(<Gelo at={344.95} />, 800, 500, 0, 245, 5.5, 0.55),
      H(<Carimbo txt="FROZEN" from={346.68} size={100} />, 430, 150, 40, 215, 5.2, 0.8)],
    cam: [K(344.1, [0, -110], 1.6, 1), K(344.85, [0, -100], 2.1, 0, "l"), K(345.25, [0, 230], 2.6, 0, "o"), K(346.4, [0, 235], 3.0, 0, "l"),
      K(346.75, [20, 225], 3.3, -2, "o"), K(347.05, [20, 225], 3.4, -2, "l")] },

  // 5 · «A year later, Haarlem let buyers walk away by paying three and a half percent.» — a rua de Haarlem; eles vão embora,
  //     a moedinha voa para a mão do vendedor; «3.5%» salta
  { a: 346.9, b: 351.0, focus: 7, layers: [BG("rua-haarlem"),
      H(<Placa txt="HAARLEM, 1638" from={347.66} />, 1300, 200, 250, -330, 8.5, 0.6, { to: 349.2, mv: (t) => ({ dy: (-900 * Math.pow(clamp((t - 348.7) / 0.35), 2) * F) / 8.5 }) }),
      P("vidreiro", 420, 7, 560),
      P("padeiro", -440, 7.3, 540, { to: 348.69 }), P("padeiro", -440, 7.3, 540, { from: 348.69, flip: true, mv: anda(348.69, 351.1, -450, 7.3) }),
      P("tecelao", -160, 7, 550, { to: 348.69 }), P("tecelao", -160, 7, 550, { from: 348.69, flip: true, mv: anda(348.69, 351.1, -450, 7) }),
      H(<Moeda />, 70, 70, -300, -100, 6.9, 1, { from: 349.55, mv: moeda(349.55, 350.72, -300, -100, 555, -50, 6.9) }),
      T("3.5%", 60, -230, 7, 150, 349.67, YEL)],
    cam: [K(346.75, [500, -300], 0.6, 2), K(347.55, [320, -270], 1.0, 0, "l"), K(348.0, [250, -300], 1.6, 0, "o"), K(348.75, [-220, -110], 1.7, -1, "o"),
      K(349.35, [-260, -120], 1.8, -1, "l"), K(349.85, [0, -170], 1.5, 0, "o"), K(350.55, [330, -130], 1.8, 1, "o"), K(351.15, [350, -125], 1.9, 1, "l")] },

  // 6 · «Most paid nothing at all.» — o tecelão de perto, de ombros que sobem; «0%» salta
  { a: 351.0, b: 352.65, focus: 6.2, layers: [BG("rua-haarlem"), P("padeiro", -480, 7.6, 540),
      P("tecelao", 0, 6.2, 560, { mv: (t) => (t > 351.85 && t < 352.45 ? { rot: 5 * Math.sin((t - 351.85) * 21), dy: -Math.abs(Math.sin((t - 351.85) * 10.5)) * 18 } : {}) }),
      T("0%", 250, -180, 6, 120, 351.52, YEL)],
    cam: [K(350.85, [-100, -60], 1.0, -2), K(351.5, [hTec[0] + 20, hTec[1] + 20], 2.9, 0, "o"), K(352.8, [hTec[0] + 30, hTec[1] + 15], 3.1, 0, "l")] },

  // 7 · «The real damage wasn't money. It was trust. In a country that ran on a…» — o canal; MONEY riscado, TRUST; os dois se aproximam
  { a: 352.65, b: 356.45, focus: 7, layers: [BG("canal-1636"),
      P("vidreiro", -400, 7, 560, { mv: anda(355.45, 356.4, 230, 7) }),
      P("tecelao", 400, 7, 560, { flip: true, mv: anda(355.45, 356.4, -230, 7) }),
      H(<Riscado txt="MONEY" size={120} from={353.63} risca={354.04} />, 430, 150, -200, -330, 6.8, 0.9),
      T("TRUST", 200, -330, 6.8, 140, 354.6, YEL)],
    cam: [K(352.5, [-200, -150], 1.0, -2), K(353.6, [-160, -250], 2.0, 0, "o"), K(354.6, [110, -260], 2.2, 1, "o"), K(355.3, [120, -255], 2.4, 1, "l"),
      K(355.75, [0, -120], 0.9, 0, "o"), K(356.6, [0, -110], 1.3, 0, "l")] },

  // 8 · «handshake, people had broken their word.» — o aperto de mão de perto; solta com tranco e racha
  { a: 356.45, b: 358.95, focus: 6, layers: [BG("canal-1636"),
      H(<Aperto chega={356.45} quebra={357.8} />, 3000, 600, 0, -60, 6, 0.55), H(<Racha at={358.08} />, 300, 800, 0, -60, 5.9, 0.5)],
    cam: [K(356.3, [0, -50], 1.8, -1), K(356.75, [0, -55], 2.6, 0, "o"), K(357.7, [0, -55], 2.9, 0, "l"), K(357.95, [0, -60], 2.2, 3, "o"),
      K(358.5, [0, -60], 2.4, -1, "o"), K(359.1, [0, -60], 2.6, 0, "l")] },

  // 9 · «So where did the horror stories come from? Moralists…» — praça: o pregador com o panfleto; a plateia espantada
  { a: 358.95, b: 361.8, focus: 7, layers: [BG("praca-mercado"), P("holandeses-espanto", 320, 7.6, 560), P("pregador", -380, 6.8, 600)],
    cam: [K(358.8, [320, -120], 1.0, 2), K(359.65, [335, -95], 2.4, 0, "o"), K(360.6, [60, -120], 1.6, 0, "l"), K(361.1, hPreg, 3.0, -1, "o", 20),
      K(361.95, hPreg, 3.2, -1, "l", 20)] },

  // 10 · «…and printers. In 1637,» — a gráfica: o panfleto sai da prensa; «1637» salta
  { a: 361.8, b: 364.25, focus: 8.8, layers: [BG("grafica"),
      ...Array.from({ length: 8 }, (_, i) => chuva("panfleto", i, 362.55, -200, 1600, 70, 3)),
      O("panfleto", -360, -150, 8.8, 260, { sharp: true,
        mv: (t) => ({ s: popIn(362.47)(t).s * (1 + 0.35 * outC((t - 362.6) / 0.6)), dy: (-130 * outC((t - 362.47) / 0.45) * F) / 8.8, rot: -4 + 2 * Math.sin(t * 2.4) }) }),
      T("1637", 120, -250, 7.2, 140, 362.9, YEL)],
    cam: [K(361.65, [-385, -250], 1.2, -2), K(362.4, [-370, -170], 2.2, 0, "o"), K(362.95, [-60, -200], 2.0, 1, "o"), K(364.4, [0, -200], 2.3, 1, "l")] },

  // 11 · «a Haarlem printer sold pamphlets» — o impressor; três panfletos pulam
  { a: 364.25, b: 366.25, focus: 6.6, layers: [BG("grafica"), P("notario", -250, 6.8, 560),
      ...([[130, -110, -10], [310, -130, -2], [490, -110, 7]] as const).map(([x, y, r], i) =>
        O("panfleto", x, y, 6.4, 300, { sharp: true, mv: (t) => ({ ...popIn(365.56 + i * 0.2)(t), rot: r }) }))],
    cam: [K(364.1, [-100, -120], 1.2, 2), K(364.9, head("notario", -250, 560), 2.8, 0, "o", 30), K(365.55, [250, -120], 1.9, -1, "o"), K(366.4, [300, -120], 2.2, -1, "l")] },

  // 12 · «starring two characters called True-mouth and Greedy-goods.» — os dois do panfleto, nome por nome
  { a: 366.25, b: 369.65, focus: 6.6, tone: "sepia(.15)", layers: [BG("grafica"),
      H(<Brilho size={520} />, 520, 520, -202, -84, 6.8, 1, { from: 367.65 }), H(<Brilho size={520} />, 520, 520, 130, -110, 6.8, 1, { from: 368.6 }),
      P("verdade-ganancia", 0, 6.6, 560), T("TRUE-MOUTH", -202, -265, 6.4, 78, 367.65, LABEL), T("GREEDY-GOODS", 150, -275, 6.4, 78, 368.6, YEL)],
    cam: [K(366.1, [0, -100], 0.8, -2), K(367.0, [0, -120], 1.5, 0, "l"), K(367.7, [-202, -150], 2.7, -1, "o"), K(368.4, [-190, -150], 2.8, -1, "l"),
      K(368.7, [140, -165], 2.7, 1, "o"), K(369.8, [150, -165], 3.0, 1, "l")] },

  // 13 · «Then writers copied writers» — o arquivo: um escritor, a página voa, outro escritor
  { a: 369.65, b: 371.3, focus: 6.8, layers: [BG("arquivo"),
      P("notario", -330, 6.8, 560, { mv: popIn(369.99) }), P("notario", 330, 6.8, 560, { flip: true, mv: popIn(370.81) }),
      O("panfleto", -300, 60, 6.4, 170, { from: 370.43, to: 370.86, sharp: true,
        mv: (t) => { const p = clamp((t - 370.43) / 0.42); return { dx: (600 * p * F) / 6.4, dy: (-300 * 4 * p * (1 - p) * F) / 6.4, rot: 360 * p }; } })],
    cam: [K(369.5, [-330, -90], 1.6, -2), K(370.1, hNot, 2.4, 0, "o", 10), K(370.45, [-150, -60], 2.0, 0, "l"), K(370.9, hNotR, 2.4, 1, "o", 10),
      K(371.45, [hNotR[0] + 10, hNotR[1]], 2.6, 1, "l")] },

  // 14 · «for two hundred years, until 1841,» — livros e panfletos voando; o ano corre de 1637 e bate em 1841
  { a: 371.3, b: 373.75, focus: 6, tone: "sepia(.35)", layers: [BG("arquivo"),
      ...Array.from({ length: 28 }, (_, i) => voa(i % 3 === 1 ? "panfleto" : "livro-mackay", i, 370.9, -60, 220, 2.4)),
      H(<Ano a={371.3} b={372.72} de={1637} ate={1841} />, 700, 260, 0, -200, 6, 0.6)],
    cam: [K(371.15, [-150, -80], 1.4, -2), K(372.6, [80, -100], 1.8, 0, "l"), K(372.8, [40, -150], 2.4, 0, "o"), K(373.9, [50, -150], 2.6, 0, "l")] },

  // 15 · «when a Scottish journalist named Charles Mackay» — o escritório de 1841; o nome salta
  { a: 373.75, b: 376.2, focus: 6.6, layers: [BG("estudo-1841"), P("mackay", 180, 6.6, 580), T("CHARLES MACKAY", 200, -340, 6.4, 72, 375.12, LABEL)],
    cam: [K(373.6, [450, -150], 0.8, 2), K(374.45, [250, -170], 1.6, 0, "l"), K(375.15, [210, -230], 2.0, 0, "o"), K(375.6, [hMack[0], -215], 2.6, -1, "o"),
      K(376.35, [hMack[0], -210], 2.8, -1, "l")] },

  // 16 · «put the juiciest parts in a famous book.» — páginas entram no livro; o livro pula com o título
  { a: 376.2, b: 378.45, focus: 6.2, layers: [BG("estudo-1841"), P("mackay", 430, 7.6, 580),
      H(<Brilho size={700} />, 700, 700, -60, -40, 6.3, 1, { from: 377.6 }),
      H(<Livro h={700} />, 455, 700, -60, -40, 6.2, 0.5, { mv: (t) => ({ s: 1 + 0.14 * Math.sin(clamp((t - 377.6) / 0.25) * Math.PI) }) }),
      entra("panfleto", 376.6, -700, -300, -60, -40, 5.8, 200), entra("contrato", 376.82, -650, 200, -60, -40, 5.8, 170),
      entra("panfleto", 377.04, -720, -60, -60, -40, 5.8, 190)],
    cam: [K(376.05, [300, -140], 1.4, 2), K(376.75, [-30, -60], 2.2, 0, "o"), K(377.55, [-50, -50], 2.6, 0, "l"), K(377.8, [-60, -45], 3.2, 0, "o"),
      K(378.6, [-60, -45], 3.4, 0, "l")] },

  // 17 · «And we've repeated it ever since.» — cópias do livro pulam uma atrás da outra, sumindo no fundo do arquivo
  { a: 378.45, b: 380.4, focus: 6.6, layers: [BG("arquivo"),
      ...([[-480, -20, 5.6, 378.74, 0.62], [-180, -50, 6.4, 378.96, 0.55], [110, -70, 7.2, 379.34, 0.5], [380, -90, 8.0, 379.5, 0.45], [630, -110, 8.8, 379.7, 0.4]] as const)
        .map(([x, y, d, at, s]) => H(<Livro h={700} />, 455, 700, x, y, d, s, { mv: popIn(at) }))],
    cam: [K(378.3, [-460, -60], 1.6, -2), K(379.0, [-200, -70], 1.8, 0, "o"), K(379.6, [150, -90], 1.6, 1, "o"), K(380.55, [350, -100], 1.4, 1, "l")] },

  // 18 · «So the biggest bubble of the tulip mania… might be the story itself.» — o livro numa bolha que incha e ESTOURA
  { a: 380.4, b: 384.55, focus: 6, layers: [BG("estudo-1841"),
      H(<Brilho size={900} />, 900, 900, 0, -40, 6.3, 1, { to: 384.0 }),
      H(<BolhaLivro nasce={381.06} estoura={384.0} />, 1100, 1100, 0, -40, 6, 0.6),
      H(<Flash at={384.0} />, 1200, 1200, 0, -40, 5.8, 1),
      ...Array.from({ length: 22 }, (_, i) => estouro(i % 3 === 0 ? "contrato" : "panfleto", i, 384.0, 0, -40, 150))],
    cam: [K(380.25, [0, -40], 0.6, -2), K(381.1, [0, -40], 1.3, 0, "o"), K(382.6, [0, -40], 1.6, 0, "l"), K(382.85, [0, -40], 1.9, 1, "o"),
      K(383.95, [0, -40], 2.1, 0, "l"), K(384.1, [0, -40], 1.4, -3, "o"), K(384.7, [0, -40], 1.2, -1, "l")] },
];
