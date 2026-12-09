// Capítulo 2 (99,4–166,3 s): a taverna entra no jogo. Os colégios com tábua e giz, o dinheiro do arrependimento e o do
// vinho, o bulbo debaixo da neve, o papel «em junho eu desenterro», o comércio do vento, a fila de papéis e os Switsers
// 125 → 1.500. Tempos de palavras.json. Peças HTML deste capítulo ficam aqui (tábua que se apaga, terra em corte, geada,
// pergaminho com pena, balança, lousa, silhueta vazia, neve, moeda).
import React from "react";
import type { Layer, Mv, Shot } from "../ponzi/motor";
import { BG, CHALK, F, H, K, LABEL, O, P, T, clamp, head, outC, popIn, useNow } from "./kit";
import { Carimbo, Mesa, Pic, Placa } from "./pecas";

const GOLD = "#ffd84a";
const NOITE = "brightness(1.08)"; // a sala dos fundos é escura; levanta um pouco sem apagar os rostos
const rnd = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// ---------- peças deste capítulo ----------

const Moeda: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", boxSizing: "border-box", border: `${Math.round(size * 0.08)}px solid #9a6b0c`,
    background: "radial-gradient(circle at 35% 30%, #fff6c2 0, #f4c430 40%, #c08a12 100%)", boxShadow: "0 8px 18px rgba(0,0,0,.45)",
    display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: size * 0.52, color: "#9a6b0c" }}>G</div>
);

// tábua de madeira do colégio: o giz escreve da esquerda para a direita a partir de w0; em wipe um pano passa e apaga
const TB_H = 520, TB_W = Math.round((TB_H * 504) / 908);
const TabuaGiz: React.FC<{ txt: string; w0: number; wd?: number; wipe?: number; size?: number }> = ({ txt, w0, wd = 0.45, wipe = 1e9, size = 120 }) => {
  const NOW = useNow();
  const p = clamp((NOW - w0) / wd), q = clamp((NOW - wipe) / 0.55);
  const rx = -70 + (TB_W + 40) * outC((NOW - wipe) / 0.55);
  return (
    <div style={{ position: "relative", width: TB_W, height: TB_H }}>
      <Pic src="tabua.png" h={TB_H} />
      <div style={{ position: "absolute", left: 0, width: TB_W, top: TB_H * 0.4, textAlign: "center", fontFamily: "Baloo", fontSize: size, lineHeight: 1.1,
        whiteSpace: "nowrap", ...CHALK, clipPath: `inset(-10% ${(1 - p) * 100}% -10% ${q * 100}%)` }}>{txt}</div>
      {q > 0 && <div style={{ position: "absolute", left: 30, width: (TB_W - 60) * q, top: TB_H * 0.43, height: size * 0.95, borderRadius: 30,
        background: "rgba(240,235,225,.18)", filter: "blur(7px)" }} />}
      {NOW >= wipe && NOW < wipe + 0.75 && <div style={{ position: "absolute", left: rx, top: TB_H * 0.38 + 22 * Math.sin(NOW * 38), width: 160, height: 125,
        borderRadius: "45% 55% 50% 40%", background: "linear-gradient(140deg, #f4eddc, #c7ba9b)", boxShadow: "0 10px 18px rgba(0,0,0,.45)",
        transform: `rotate(${-15 + 25 * Math.sin(NOW * 30)}deg)` }} />}
    </div>
  );
};

// terra em corte, com neve por cima, pedras, camadas e raízes
const Terra: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const onda = (y: number, amp: number, k: number) =>
    `M0,${y} ` + Array.from({ length: Math.ceil(w / 120) + 1 }, (_, i) => `L${i * 120},${(y + amp * Math.sin(i * 0.9 + k)).toFixed(1)}`).join(" ");
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <linearGradient id="terra-cap2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e4828" /><stop offset=".35" stopColor="#4f3018" /><stop offset="1" stopColor="#22130a" />
        </linearGradient>
      </defs>
      <rect x={0} y={24} width={w} height={h - 24} fill="url(#terra-cap2)" />
      {[0.28, 0.5, 0.74].map((f, i) => <path key={i} d={onda(h * f, 14, i * 2)} stroke="rgba(0,0,0,.22)" strokeWidth={12} fill="none" />)}
      {Array.from({ length: 70 }, (_, i) => (
        <ellipse key={"t" + i} cx={rnd(i + 300, 1) * w} cy={60 + rnd(i + 300, 2) * (h - 90)} rx={30 + rnd(i + 300, 3) * 70} ry={14 + rnd(i + 300, 4) * 26}
          fill={rnd(i + 300, 5) > 0.5 ? "rgba(30,15,5,.28)" : "rgba(140,95,55,.22)"} />
      ))}
      {Array.from({ length: 110 }, (_, i) => (
        <ellipse key={i} cx={rnd(i, 1) * w} cy={60 + rnd(i, 2) * (h - 90)} rx={7 + rnd(i, 3) * 26} ry={5 + rnd(i, 4) * 16}
          fill={rnd(i, 5) > 0.6 ? "#8d7c6a" : rnd(i, 5) > 0.3 ? "#6a5848" : "#4a3a2c"} stroke="rgba(0,0,0,.25)" strokeWidth={2} />
      ))}
      {Array.from({ length: 260 }, (_, i) => (
        <circle key={"g" + i} cx={rnd(i + 900, 1) * w} cy={40 + rnd(i + 900, 2) * (h - 60)} r={2 + rnd(i + 900, 3) * 4} fill="rgba(200,160,110,.35)" />
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const x = (i + 0.5) * (w / 9) + (rnd(i, 6) - 0.5) * 120;
        return <path key={i} d={`M${x},30 Q${x + 40},${110 + rnd(i, 7) * 60} ${x - 20},${190 + rnd(i, 8) * 120}`} stroke="#a37c4c" strokeWidth={5} fill="none" opacity={0.7} />;
      })}
      <path d={onda(30, 10, 1) + ` L${w},0 L0,0 Z`} fill="#f3f6fb" />
      <path d={onda(32, 10, 1)} stroke="#c9d6e6" strokeWidth={6} fill="none" />
    </svg>
  );
};

// geada que cresce em volta do bulbo (o chão congelado: não dá para pegar)
const Gelo: React.FC<{ from: number; size: number }> = ({ from, size }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = outC((NOW - from) / 0.45), c = size / 2;
  return (
    <svg width={size} height={size} style={{ display: "block", transform: `scale(${0.25 + 0.75 * k})` }}>
      <defs>
        <radialGradient id="gelo-cap2">
          <stop offset="0" stopColor="rgba(150,205,255,0)" /><stop offset=".42" stopColor="rgba(120,190,255,.35)" /><stop offset=".8" stopColor="rgba(175,220,255,.78)" /><stop offset="1" stopColor="rgba(225,244,255,.95)" />
        </radialGradient>
      </defs>
      <circle cx={c} cy={c} r={c} fill="url(#gelo-cap2)" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.2, r0 = c * 0.5, r1 = c * (0.9 + 0.08 * rnd(i, 1));
        const P2 = (r: number, da = 0) => `${(c + r * Math.cos(a + da)).toFixed(1)},${(c + r * Math.sin(a + da)).toFixed(1)}`;
        return <path key={i} d={`M${P2(r0)} L${P2(r1)} M${P2(r0 + (r1 - r0) * 0.55)} L${P2(r0 + (r1 - r0) * 0.8, 0.12)} M${P2(r0 + (r1 - r0) * 0.55)} L${P2(r0 + (r1 - r0) * 0.8, -0.12)}`}
          stroke="#ffffff" strokeWidth={9} strokeLinecap="round" fill="none" />;
      })}
    </svg>
  );
};

// neve caindo (vento > 0 empurra para a direita)
const Neve: React.FC<{ w: number; h: number; n?: number; vento?: number; seed?: number }> = ({ w, h, n = 80, vento = 0, seed = 0 }) => {
  const NOW = useNow();
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: number) => rnd(i + seed * 101, k);
        const sz = 5 + r(1) * 11, v = 70 + r(2) * 110;
        const y = (((r(3) * h + NOW * v) % h) + h) % h;
        const x = (((r(4) * w + NOW * vento * (0.6 + r(5) * 0.8) + Math.sin(NOW * 1.3 + i) * 25) % w) + w) % w;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: "rgba(255,255,255,.88)",
          boxShadow: "0 0 6px rgba(255,255,255,.6)" }} />;
      })}
    </div>
  );
};

// pena de escrever (a ponta em baixo à esquerda)
const Pena: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg width={240} height={240} style={{ position: "absolute", left: x - 8, top: y - 232 }}>
    <path d="M8,232 Q70,120 232,8 Q140,150 8,232 Z" fill="#fbfaf5" stroke="#6b5a40" strokeWidth={4} />
    <path d="M8,232 L196,44" stroke="#6b5a40" strokeWidth={3} />
  </svg>
);

// pergaminho: duas linhas escritas à pena e o lacre que bate depois da última palavra
const Pergaminho: React.FC<{ l1: string; a1: number; d1: number; l2: string; a2: number; d2: number; selo: number }> = ({ l1, a1, d1, l2, a2, d2, selo }) => {
  const NOW = useNow();
  const p1 = clamp((NOW - a1) / d1), p2 = clamp((NOW - a2) / d2);
  const sk = NOW < selo ? 0 : 1 + 1.2 * (1 - outC((NOW - selo) / 0.12));
  const linha = (txt: string, p: number, top: number) => (
    <div style={{ position: "absolute", left: 70, top, fontFamily: "Baloo", fontSize: 70, lineHeight: 1.1, color: "#3a2210", whiteSpace: "nowrap",
      clipPath: `inset(-10% ${(1 - p) * 100}% -10% 0)` }}>{txt}</div>
  );
  const pena = p1 > 0 && p1 < 1 ? [p1, l1.length, 130] : p2 > 0 && p2 < 1 ? [p2, l2.length, 250] : null;
  return (
    <div style={{ position: "relative", width: 1000, height: 600, borderRadius: 14, background: "linear-gradient(170deg, #f6e7c4, #e8d1a0 60%, #dcc08a)",
      boxShadow: "0 30px 60px rgba(0,0,0,.5), inset 0 0 60px rgba(150,100,40,.35)" }}>
      <div style={{ position: "absolute", left: 70, top: 38, fontFamily: "Baloo", fontSize: 44, color: "#8a6a3e" }}>Haarlem, 1636</div>
      {linha(l1, p1, 130)}
      {linha(l2, p2, 250)}
      <svg width={420} height={80} style={{ position: "absolute", left: 70, top: 420, opacity: clamp((NOW - (a2 + d2)) / 0.3) }}>
        <path d="M5,50 C40,5 60,75 95,35 S150,10 170,50 S230,70 260,30 L400,40" stroke="#3a2210" strokeWidth={5} fill="none" strokeLinecap="round" />
      </svg>
      {sk > 0 && <div style={{ position: "absolute", left: 790, top: 400, width: 150, height: 150, borderRadius: "50%",
        background: "radial-gradient(circle at 38% 35%, #e65243, #a3150f 70%)", transform: `scale(${sk}) rotate(-12deg)`, boxShadow: "0 6px 14px rgba(0,0,0,.45)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: 70, color: "#6d0c07" }}>✿</div>}
      {pena && <Pena x={70 + pena[0] * pena[1] * 35} y={pena[2] + 70} />}
    </div>
  );
};

// balança de mercado: bulbos no prato da esquerda; o peso «1 LB» cai no da direita a partir de cai e ela se equilibra
const Balanca: React.FC<{ cai: number }> = ({ cai }) => {
  const NOW = useNow();
  const land = cai + 0.17, after = NOW - land;
  const ang = NOW < land ? -12 : -12 * Math.exp(-after * 8) * Math.cos(after * 14);
  const rad = (ang * Math.PI) / 180, L = 280, cx = 400, cy = 150;
  const lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
  const fall = clamp((NOW - cai) / 0.17);
  const prato = (x: number, y: number, k: number) => (
    <g key={k}>
      <line x1={x} y1={y} x2={x - 92} y2={y + 180} stroke="#3c3c3c" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + 92} y2={y + 180} stroke="#3c3c3c" strokeWidth={3} />
      <path d={`M${x - 105},${y + 180} Q${x},${y + 245} ${x + 105},${y + 180} Z`} fill="#c9a24a" stroke="#8a6a2a" strokeWidth={5} />
    </g>
  );
  return (
    <div style={{ position: "relative", width: 800, height: 620 }}>
      <svg width={800} height={620} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={cx - 16} y={cy} width={32} height={420} fill="#5a3a1c" />
        <rect x={cx - 110} y={560} width={220} height={44} rx={12} fill="#3f2810" />
        {prato(lx, ly, 0)}
        {prato(rx, ry, 1)}
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#9a7a32" strokeWidth={20} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={20} fill="#d8b35a" stroke="#8a6a2a" strokeWidth={4} />
      </svg>
      {[-58, 0, 58].map((dx, i) => (
        <div key={i} style={{ position: "absolute", left: lx + dx - 38, top: ly + 68 - (i === 1 ? 32 : 0) }}><Pic src="bulbo.png" h={120} /></div>
      ))}
      {NOW >= cai && (
        <div style={{ position: "absolute", left: rx - 62, top: ry + 104 - 430 * (1 - fall * fall), width: 124, height: 88, background: "linear-gradient(#5a5a5a, #2a2a2a)",
          clipPath: "polygon(18% 0, 82% 0, 100% 100%, 0 100%)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Baloo", fontSize: 38, color: "#fff", paddingTop: 8, boxSizing: "border-box" }}>1 LB</div>
      )}
    </div>
  );
};

// cebola roxa: o mesmo bulbo com outra cor (e ninguém distingue)
const Cebola: React.FC<{ h: number }> = ({ h }) => <Pic src="bulbo.png" h={h} style={{ filter: "hue-rotate(285deg) saturate(.85) brightness(.8)" }} />;

// lousa da taverna: «125» escrito a giz, riscado, e «1,500» que bate grande
const Lousa: React.FC<{ w1: number; risca: number; bate: number }> = ({ w1, risca, bate }) => {
  const NOW = useNow();
  const p = clamp((NOW - w1) / 0.5), r = clamp((NOW - risca) / 0.2);
  const k = NOW < bate ? 0 : 1 + 0.9 * (1 - outC((NOW - bate) / 0.14));
  return (
    <div style={{ position: "relative", width: 900, height: 700, boxSizing: "border-box", border: "28px solid #6b3f1f", borderRadius: 16,
      background: "radial-gradient(ellipse at 40% 35%, #35443c, #1f2a24 75%)", boxShadow: "0 24px 50px rgba(0,0,0,.55), inset 0 0 40px rgba(0,0,0,.5)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Baloo", fontSize: 62, ...CHALK }}>SWITSERS · 1 lb</div>
      <div style={{ position: "absolute", top: 105, width: "100%", textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: "Baloo", fontSize: 150, lineHeight: 1.1, ...CHALK, clipPath: `inset(-20% ${(1 - p) * 100}% -20% 0)` }}>125</span>
      </div>
      {r > 0 && <div style={{ position: "absolute", left: 250, top: 196, width: 345 * r, height: 16, borderRadius: 8, background: "#ff5c4a",
        transform: "rotate(-8deg)", transformOrigin: "0 50%", boxShadow: "0 0 8px rgba(255,92,74,.6)" }} />}
      {k > 0 && <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", fontFamily: "Baloo", fontSize: 230, lineHeight: 1.1,
        color: GOLD, textShadow: "0 0 14px rgba(255,216,74,.55)", transform: `scale(${k})` }}>1,500</div>}
    </div>
  );
};

// lugar vazio no fim da fila: o próximo que vai pagar mais
const Silhueta: React.FC<{ from: number; w: number; h: number }> = ({ from, w, h }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.2), o = 0.78 + 0.22 * Math.sin(NOW * 8);
  const traco: React.CSSProperties = { position: "absolute", border: "11px dashed #fff", boxSizing: "border-box", boxShadow: "0 0 10px rgba(0,0,0,.35)" };
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `scale(${k})`, transformOrigin: "50% 100%", opacity: o }}>
      <div style={{ ...traco, left: w * 0.3, top: 0, width: w * 0.4, height: w * 0.4, borderRadius: "50%" }} />
      <div style={{ ...traco, left: w * 0.1, top: w * 0.45, width: w * 0.8, height: h - w * 0.45, borderRadius: "42% 42% 10% 10%" }} />
      <div style={{ position: "absolute", left: 0, width: w, top: w * 0.2 - w * 0.26, textAlign: "center", fontFamily: "Baloo", fontSize: w * 0.4, lineHeight: 1.3, color: "#fff", ...LABEL }}>?</div>
    </div>
  );
};

// ---------- ajudantes de movimento ----------

// anda de x0 a x1 (mundo) entre a e a + dur, balançando o passo
const anda = (a: number, dur: number, x0: number, x1: number, d: number) => (t: number): Mv => {
  const p = clamp((t - a) / dur);
  return { dx: ((x0 + (x1 - x0) * p) * F) / d, dy: p > 0 && p < 1 ? -Math.abs(Math.sin(t * 9)) * 18 : 0 };
};
// comemora: n pulinhos a partir de a
const pula = (a: number, n = 3, dur = 0.9, alt = 70) => (t: number): Mv =>
  t < a || t > a + dur ? {} : { dy: -Math.abs(Math.sin(((t - a) / dur) * Math.PI * n)) * alt };
// papel voando no vento, da esquerda para a direita
const voa = (i: number, a: number, janela = 2.2, dur = 2.6, y0 = -330, spread = 760): Layer => {
  const r = (k: number) => rnd(i + 7, k);
  const d = 4.6 + r(1) * 4.2, start = a + r(2) * janela, yw = y0 + (r(3) - 0.5) * spread, hw = 70 + r(4) * 60;
  return O("contrato", -1500, yw, d, hw, { from: start, to: start + dur, sharp: d < 6,
    mv: (t) => { const s = t - start; return { dx: (s * 1200 * F) / d, dy: (Math.sin(s * 3 + i) * 90 * F) / d, rot: s * (r(5) > 0.5 ? 320 : -320) }; } });
};
const neve = (vento = 0, seed = 0, d = 8.5, yw = -100): Layer => H(<Neve w={2600} h={1500} n={vento ? 100 : 70} vento={vento} seed={seed} />, 2600, 1500, 0, yw, d, 1);
const mesa = (): Layer => H(<Mesa w={1700} h={260} />, 1700, 260, 0, 380, 6, 1); // tampo: topo em y ≈ 302 (mundo)

// fila de papéis (fila-papel: 5 pessoas; f = fração da largura da imagem onde está cada uma)
const FILA_X = -100, FILA_HW = 520, FILA_W = (FILA_HW * 1527) / 667;
const filaX = (f: number) => FILA_X - FILA_W / 2 + f * FILA_W;
const TAGS: [number, string, number][] = [[0.09, "100", 148.5], [0.28, "150", 148.85], [0.48, "200", 149.2], [0.69, "300", 149.55], [0.89, "450", 149.8]];
const VAGA = filaX(0.89) + 250;

// pilha de papéis que nunca seriam entregues: [x, rotação, instante]
const PILHA: [number, number, number][] = [[-20, -6, 143.44], [25, 8, 143.79], [-35, -14, 144.01], [15, 4, 144.38], [-10, 12, 144.82], [30, -9, 145.08]];

const hPad = head("padeiro", -80, 540), hTec = (x: number, hw = 560): [number, number] => head("tecelao", x, hw);

export const CAP2: Shot[] = [
  // 29 · «For years, tulips were a rich man's hobby.» — o jardim do ricaço; avanço no rosto em «rich»
  { a: 99.4, b: 101.75, focus: 6.6, layers: [BG("jardim-rico"), P("ricaco-vasos", -120, 6.6, 560),
      O("tulipa-listrada", -640, 130, 5.2, 420, { life: 0.6 }), O("tulipa-listrada", 600, 150, 5.4, 380, { life: 0.6 })],
    cam: [K(99.25, [-560, 20], 0.8, -2), K(100.0, [-420, -20], 1.1, -1, "l"), K(100.35, [-150, -110], 1.8, 0, "o"), K(100.55, [-140, -115], 1.9, 0, "l"),
      K(100.85, head("ricaco-vasos", -120, 560), 3.1, 1, "o", 30), K(101.9, head("ricaco-vasos", -120, 560), 3.35, 1, "l", 30)] },

  // 30 · «Then the tavern got involved.» — a rua de Haarlem; a câmera chicoteia até a placa da tulipa na taverna
  { a: 101.75, b: 103.3, focus: 8, layers: [BG("rua-haarlem"), neve(),
      P("holandeses-espanto", 300, 8, 560, { mv: (t) => ({ dx: (-(t - 101.4) * 260 * F) / 8, dy: -Math.abs(Math.sin(t * 9)) * 16 }) })],
    cam: [K(101.6, [250, -120], 0.8, 2), K(102.05, [150, -140], 1.0, 1, "l"), K(102.4, [-520, -330], 2.6, -2, "o"), K(103.45, [-540, -335], 3.0, -1, "l")] },

  // 31 · «In the summer of 1636, merchants started meeting in the back rooms of inns.» — «1636» salta; os mercadores entram e vão para os fundos
  { a: 103.3, b: 107.3, focus: 8, layers: [BG("taverna"), { ...T("1636", -260, -330, 9, 120, 103.94, LABEL), to: 105.0 },
      P("holandeses-espanto", 0, 8, 560, { mv: anda(104.45, 2.0, -1500, 250, 8) })],
    cam: [K(103.15, [-250, -200], 0.9, 1), K(103.9, [-200, -240], 1.2, 0, "l"), K(104.2, [-60, -290], 2.8, 0, "o"), K(104.75, [-70, -285], 2.9, 0, "l"),
      K(105.1, [-480, -80], 1.5, -1, "o"), K(106.15, [60, -80], 1.7, 0, "l"), K(106.5, [380, -80], 2.5, 1, "o"), K(107.45, [420, -90], 2.8, 1, "l")] },

  // 32 · «Then shopkeepers joined. Then craftsmen with a little savings.» — a sala dos fundos: padeiro, tecelão e vidreiro entram pulando; as economias
  { a: 107.3, b: 110.9, focus: 7, tone: NOITE, layers: [BG("taverna-noite"), P("holandeses-espanto", -520, 9, 560),
      P("padeiro", -80, 7, 540, { mv: popIn(107.65) }), P("tecelao", 330, 6.8, 540, { mv: popIn(109.18) }), P("vidreiro", 690, 7.3, 560, { mv: popIn(109.45) }),
      ...[0, 1, 2].map((i) => H(<Moeda size={90} />, 90, 90, 190 + i * 78, 50 - (i % 2) * 34, 6, 1, { mv: popIn(110.12 + i * 0.1) }))],
    cam: [K(107.15, [-80, -60], 1.0, -1), K(107.6, [-80, -80], 1.3, 0, "l"), K(107.95, hPad, 3.0, 0, "o"), K(109.1, hPad, 3.2, 0, "l"),
      K(109.45, hTec(330, 540), 2.9, 1, "o", -40), K(109.95, hTec(330, 540), 3.0, 1, "l", -40), K(110.35, [430, -40], 1.6, 0, "o"), K(111.05, [450, -50], 1.5, 0, "l")] },

  // 33 · «They called these clubs colleges. Every trader carried a wooden board.» — o colégio na mesa; placa; a tábua salta na frente
  { a: 110.9, b: 114.85, focus: 7.2, tone: NOITE, layers: [BG("taverna-noite"), P("colegio", 0, 7.2, 470),
      H(<Placa txt="COLLEGES" from={111.95} />, 760, 200, 0, -300, 7.6, 0.7, { from: 111.95 }),
      O("tabua", -280, -20, 6.4, 240, { mv: popIn(113.92), sharp: true })],
    cam: [K(110.75, [0, -40], 0.5, -1), K(111.9, [0, -120], 0.9, 0, "l"), K(112.25, [0, -230], 1.8, 0, "o"), K(112.95, [-60, -220], 1.9, 0, "l"),
      K(113.35, [-330, -110], 2.5, -1, "o"), K(113.9, [-320, -100], 2.6, -1, "l"), K(114.3, [-280, 0], 3.0, 0, "o"), K(115.0, [-270, 0], 3.2, 0, "l")] },

  // 34 · «A middleman chalked the price on both boards and shouted it out.» — giz na tábua da esquerda, na da direita, e o grito
  { a: 114.85, b: 118.0, focus: 6.8, tone: NOITE, layers: [BG("taverna-noite", 10, 1600), P("colegio", 60, 9.2, 470),
      P("padeiro", -520, 7.4, 540), P("tecelao", 520, 7.4, 540), P("intermediario", 0, 6.8, 580),
      H(<TabuaGiz txt="500" w0={115.44} />, TB_W, TB_H, -520, 130, 6.6, 0.75),
      H(<TabuaGiz txt="500" w0={116.3} />, TB_W, TB_H, 520, 130, 6.6, 0.75),
      T("500!", 130, -200, 6.0, 90, 117.04, { ...LABEL, color: GOLD })],
    cam: [K(114.7, [0, -140], 0.4, 0), K(115.35, [0, -130], 0.7, 0, "l"), K(115.7, [-520, 90], 2.5, -2, "o"), K(116.2, [-510, 90], 2.6, -2, "l"),
      K(116.55, [520, 90], 2.5, 2, "o"), K(116.95, [510, 90], 2.6, 2, "l"), K(117.3, head("intermediario", 0, 580), 3.2, 0, "o"), K(118.15, head("intermediario", 0, 580), 3.4, 0, "l")] },

  // 35 · «Changed your mind? Wipe the board, and pay a little "regret money."» — avanço no tecelão; o pano apaga a tábua; a moeda
  { a: 118.0, b: 122.0, focus: 6.6, tone: NOITE, layers: [BG("taverna-noite"), P("intermediario", 620, 8.6, 560),
      P("tecelao", -380, 6.8, 560), H(<TabuaGiz txt="500" w0={117.0} wipe={119.2} />, TB_W, TB_H, 260, -60, 6.4, 0.9),
      { ...T("?", -190, -240, 6.6, 110, 118.87, LABEL), to: 120.4 },
      T("REGRET MONEY", 40, -330, 7, 100, 120.76, { ...LABEL, color: GOLD }),
      H(<Moeda size={130} />, 130, 130, 40, -170, 6.2, 1, { mv: (t) => ({ ...popIn(120.8)(t), rot: 14 * Math.sin(t * 6) }) })],
    cam: [K(117.85, hTec(-380), 2.4, -1, undefined, -40), K(118.1, hTec(-380), 2.5, -1, "l", -40), K(118.4, hTec(-380), 3.3, 0, "o", -40), K(119.1, hTec(-380), 3.4, 0, "l", -40),
      K(119.45, [260, -60], 2.9, 1, "o"), K(120.35, [250, -60], 3.1, 1, "l"), K(120.95, [-20, -110], 1.3, 0, "o"), K(122.15, [-10, -120], 1.5, 0, "l")] },

  // 36 · «And on every deal, the buyer paid one more fee.» — o papel passa do vidreiro ao padeiro; «+1 FEE» e a moeda
  { a: 122.0, b: 125.0, focus: 6.9, tone: NOITE, layers: [BG("taverna-noite"), P("colegio", -100, 9.3, 470),
      P("padeiro", -430, 6.9, 540), P("vidreiro", 430, 6.9, 560),
      O("contrato", 300, -40, 6.3, 130, { sharp: true, mv: (t) => { const p = outC((t - 122.62) / 0.5); return { dx: (-560 * p * F) / 6.3, dy: (-60 * Math.sin(p * Math.PI) * F) / 6.3, rot: -20 * p }; } }),
      T("+1 FEE", -330, -270, 6.7, 100, 123.96, { ...LABEL, color: GOLD }),
      H(<Moeda size={110} />, 110, 110, -90, -270, 6.4, 1, { mv: popIn(124.0) })],
    cam: [K(121.85, [0, -80], 1.0, 1), K(122.5, [0, -80], 1.3, 0, "l"), K(122.85, [0, -60], 2.4, 0, "o"), K(123.3, [-80, -70], 2.5, 0, "l"),
      K(123.6, head("padeiro", -430, 540), 2.9, -1, "o"), K(123.95, head("padeiro", -430, 540), 3.0, -1, "l"), K(124.25, [-250, -200], 2.3, 0, "o"), K(125.15, [-240, -200], 2.5, 0, "l")] },

  // 37 · «It was called, I'm not making this up, wine money. But there was a problem.» — o taverneiro sorri; taças; a janela com neve
  { a: 125.0, b: 129.55, focus: 6.6, layers: [BG("taverna"),
      H(<Neve w={370} h={350} n={26} />, 370, 350, -456, -280, 9.95, 1, { from: 128.3 }),
      P("taverneiro", 150, 6.6, 560),
      O("taca-vinho", 400, -150, 6.2, 170, { mv: popIn(127.2), sharp: true }),
      T("WINE MONEY", 190, -300, 7.0, 80, 127.18, { ...LABEL, color: GOLD })],
    cam: [K(124.85, [100, -100], 0.8, 1), K(125.9, [150, -150], 1.6, 0, "l"), K(126.9, head("taverneiro", 150, 560), 2.4, 0, "l"),
      K(127.45, head("taverneiro", 150, 560), 3.3, 1, "o"), K(128.55, head("taverneiro", 150, 560), 3.4, 1, "l"),
      K(128.9, [-456, -280], 3.4, -2, "o"), K(129.7, [-456, -285], 3.9, -2, "l")] },

  // 38 · «In winter, tulips are underground. You couldn't see the bulb. You couldn't hold it.» — o campo nevado; a câmera desce à terra; geada
  { a: 129.55, b: 134.35, focus: (t) => (t < 130.6 ? 9 : 9 - 2.6 * outC((t - 130.6) / 0.5)), layers: [BG("campo-inverno"),
      neve(60, 1, 8, -250), H(<Terra w={3000} h={1400} />, 3000, 1400, 0, 534, 6.5, 1),
      O("bulbo", 0, 480, 6.4, 230, { sharp: true }),
      H(<Gelo from={133.92} size={900} />, 900, 900, 0, 480, 6.3, 1)],
    cam: [K(129.4, [0, -160], 0.2, 0), K(130.3, [0, -80], 0.5, 0, "l"), K(130.95, [0, 0], 0.8, 0, "l"), K(131.35, [0, 440], 2.2, 0, "o"),
      K(132.55, [0, 470], 2.5, 0, "l"), K(132.9, [0, 480], 3.1, 0, "o"), K(133.65, [0, 480], 3.2, 0, "l"), K(134.0, [0, 480], 3.7, 0, "o"), K(134.5, [0, 480], 3.8, 0, "l")] },

  // 39 · «So they traded a piece of paper.» — o notário escreve; o papel com lacre salta entre ele e o tecelão
  { a: 134.35, b: 136.35, focus: 6.8, layers: [BG("taverna"), P("tecelao", 430, 7.0, 540), P("notario", -420, 6.8, 560),
      O("contrato", 0, -70, 6.0, 200, { sharp: true, mv: (t) => ({ ...popIn(135.68)(t), rot: -30 * (1 - outC((t - 135.68) / 0.35)) }) })],
    cam: [K(134.2, [-420, -140], 1.5, -1), K(134.75, [-420, -130], 1.7, -1, "l"), K(135.1, head("notario", -420, 560), 2.9, 0, "o"),
      K(135.6, head("notario", -420, 560), 3.0, 0, "l"), K(135.95, [0, -70], 3.0, 0, "o"), K(136.5, [0, -70], 3.3, 0, "l")] },

  // 40 · «"In June, I dig it up, and it's yours."» — a pena escreve a promessa; o lacre bate depois de «yours»
  { a: 136.35, b: 139.3, focus: 5.8, layers: [BG("taverna"), P("notario", 420, 8.2, 560),
      H(<Pergaminho l1="In June, I dig it up," a1={136.42} d1={1.25} l2="and it's yours." a2={137.69} d2={0.75} selo={138.55} />, 1000, 600, 0, -40, 5.8, 0.62)],
    cam: [K(136.2, [-110, -80], 2.4, -1), K(136.55, [-90, -85], 3.0, -1, "l"), K(137.65, [40, -85], 3.3, 0, "l"), K(137.95, [-70, -50], 3.4, 0, "o"),
      K(138.45, [-30, -45], 3.5, 0, "l"), K(138.8, [-10, -25], 2.9, 1, "o"), K(139.45, [-5, -25], 3.0, 1, "l")] },

  // 41 · «The Dutch called it the wind trade. Because you were buying…» — papéis voando na rua; placa WINDHANDEL
  { a: 139.3, b: 142.05, focus: 8, layers: [BG("rua-haarlem"), neve(420),
      H(<Placa txt="WINDHANDEL" from={139.8} />, 900, 200, 120, -300, 8, 0.75),
      T("= WIND TRADE", 120, -170, 7.8, 70, 140.05, LABEL),
      ...Array.from({ length: 24 }, (_, i) => voa(i, 139.0, 2.6, 3.2))],
    cam: [K(139.15, [-250, -120], 0.6, -2), K(139.6, [-150, -160], 0.9, -1, "l"), K(139.95, [120, -260], 1.9, 0, "o"), K(140.6, [120, -250], 2.0, 0, "l"),
      K(140.95, [0, -120], 1.2, 1, "o"), K(142.2, [-120, -100], 1.8, 1, "l")] },

  // 42 · «wind.» — soco no rosto do tecelão; o papel voa da mão dele
  { a: 142.05, b: 143.4, focus: 6.5, layers: [BG("rua-haarlem"), neve(420, 2), P("tecelao", 0, 6.5, 560),
      O("contrato", -98, -163, 6.4, 100, { from: 142.16, sharp: true, mv: (t) => { const s = clamp((t - 142.16) / 1.2);
        return { dx: (620 * s * F) / 6.4, dy: ((-260 * s + 40 * Math.sin(s * 9)) * F) / 6.4, rot: 420 * s, s: 1 + 0.5 * s }; } }),
      ...Array.from({ length: 8 }, (_, i) => voa(i + 20, 141.7, 1.4))],
    cam: [K(141.95, hTec(0), 2.3, 0, undefined, -40), K(142.15, hTec(0), 2.4, 0, "l", -40), K(142.45, hTec(0), 3.5, 2, "o", -40), K(142.95, hTec(0), 3.55, 2, "l", -40),
      K(143.55, [380, -330], 2.9, 1, "o")] },

  // 43 · «Most of those papers were never meant to be delivered.» — a pilha de papéis cresce na mesa; carimbo
  { a: 143.4, b: 146.0, focus: 5.9, layers: [BG("taverna"), P("plateia-lance", 0, 9.2, 600), mesa(),
      ...PILHA.map(([x, rot, at], i) => O("contrato", x, 240 - i * 24, 5.9, 150, { sharp: true, mv: (t) => ({ ...popIn(at)(t), rot }) })),
      H(<Carimbo txt="NEVER DELIVERED" from={145.72} size={70} />, 680, 130, 0, 140, 5.6, 0.8)],
    cam: [K(143.25, [0, 60], 0.9, 1), K(143.75, [0, 100], 1.5, 0, "l"), K(144.1, [0, 150], 2.4, 0, "o"), K(145.4, [0, 140], 2.7, 0, "l"),
      K(145.95, [0, 140], 3.1, -1, "o"), K(146.15, [0, 140], 3.15, -1, "l")] },

  // 44 · «Nobody had the bulb. Nobody needed the bulb.» — o bulbo na caixa; a caixa fecha; recuo: eles só agitam papéis
  { a: 146.0, b: 148.4, focus: 6, layers: [BG("taverna"), P("padeiro", -520, 7.4, 540, { mv: pula(147.43) }), P("tecelao", 520, 7.4, 540, { mv: pula(147.5) }),
      mesa(), O("caixa-aberta", 0, 175, 6, 230, { sharp: true, to: 146.98 }),
      O("caixa-fechada", 0, 228, 6, 140, { sharp: true, from: 146.98, mv: (t) => ({ s: 1 + 0.12 * (1 - outC((t - 146.98) / 0.15)) }) })],
    cam: [K(145.85, [0, 150], 2.7, 0), K(146.6, [0, 160], 3.1, 0, "l"), K(146.95, [0, 165], 3.2, 0, "l"), K(147.6, [0, 120], 1.0, 0, "o"), K(148.55, [0, 110], 1.2, 0, "l")] },

  // 45 · «They only needed one thing: someone who'd pay more tomorrow.» — a fila do papel, preço subindo em cada mão; no fim, o lugar vazio
  { a: 148.4, b: 151.75, focus: 7, layers: [BG("rua-haarlem", 10, 1700), neve(0, 3), P("fila-papel", FILA_X, 7, FILA_HW),
      ...TAGS.map(([f, s, at]) => T(s, filaX(f), -265, 6.9, 80, at, LABEL)),
      H(<Silhueta from={149.96} w={330} h={700} />, 330, 700, VAGA, 330 - 245, 7, 1),
      T("???", VAGA, -265, 6.9, 90, 150.67, { ...LABEL, color: GOLD })],
    cam: [K(148.3, [filaX(0.09), -150], 2.1, -1), K(149.7, [filaX(0.69), -150], 2.3, 0, "l"), K(150.15, [VAGA, -120], 2.6, 1, "o"), K(150.9, [VAGA, -130], 2.7, 1, "l"),
      K(151.2, [VAGA, -150], 3.2, 0, "o"), K(151.9, [VAGA, -150], 3.3, 0, "l")] },

  // 46 · «In November, even the cheap bulbs joined the party,» — «NOVEMBER»; bulbos baratos saltam na mesa; a taverna vira festa
  { a: 151.75, b: 154.4, focus: 6, layers: [BG("taverna"), P("holandeses-espanto", 0, 8.8, 620, { swap: [[153.88, "plateia-lance.png"]] }),
      { ...T("NOVEMBER", -330, -330, 8, 110, 151.96, LABEL), to: 153.0 }, mesa(),
      ...Array.from({ length: 7 }, (_, i) => O("bulbo", -270 + i * 90, 255 - (i % 2) * 14, 5.9, 95, { sharp: true,
        mv: (t) => ({ ...popIn(152.85 + i * 0.08)(t), dy: t > 153.88 ? -Math.abs(Math.sin((t - 153.88) * 9 + i)) * 40 : 0 }) }))],
    cam: [K(151.6, [-250, -250], 1.3, -1), K(151.9, [-260, -260], 1.4, -1, "l"), K(152.25, [-320, -300], 2.3, 0, "o"), K(152.75, [-300, -290], 2.4, 0, "l"),
      K(153.1, [0, 210], 2.6, 0, "o"), K(153.8, [0, 200], 2.7, 0, "l"), K(154.15, [0, 40], 1.0, 1, "o"), K(154.55, [10, 30], 1.1, 1, "l")] },

  // 47 · «sold by the pound, like onions.» — a balança: o peso de 1 libra cai depois de «pound»; cebolas roxas saltam
  { a: 154.4, b: 156.55, focus: 6.4, layers: [BG("rua-haarlem", 10, 1600), neve(0, 4),
      H(<Balanca cai={155.3} />, 800, 620, -120, 330 - 159, 6.4, 0.8),
      ...[0, 1, 2].map((i) => H(<Cebola h={150 - i * 15} />, 100, 150, 300 + i * 85, 272 + i * 5 - (i === 1 ? 26 : 0), 6.2, 1, { mv: popIn(155.82 + i * 0.07) })),
      T("ONIONS", 385, 120, 6.3, 70, 155.82, LABEL)],
    cam: [K(154.25, [-60, 60], 1.0, 1), K(154.9, [-100, 90], 1.6, 0, "l"), K(155.25, [-120, 110], 3.0, 0, "o"), K(155.6, [-120, 110], 3.1, 0, "l"),
      K(156.05, [300, 220], 2.5, 1, "o"), K(156.7, [310, 220], 2.7, 1, "l")] },

  // 48 · «On New Year's Eve, a pound of a cheap bulb called Switsers» — a noite de ano-novo; «1 LB»; a placa SWITSERS
  { a: 156.55, b: 159.6, focus: 6, tone: NOITE, layers: [BG("taverna-noite"), P("plateia-lance", -100, 8.4, 600),
      T("DEC 31, 1636", -400, -360, 8.6, 100, 156.8, LABEL), mesa(),
      ...[[-90, 262], [0, 268], [90, 262], [-45, 228], [45, 228]].map(([x, y]) => O("bulbo", x, y, 5.9, 95, { sharp: true })),
      T("1 LB", 230, 150, 5.9, 70, 157.63, { ...LABEL, color: GOLD }),
      H(<Placa txt="SWITSERS" from={158.96} />, 720, 200, 0, 40, 6.1, 0.55, { from: 158.96 })],
    cam: [K(156.4, [-300, -200], 1.1, -2), K(156.75, [-320, -230], 1.3, -2, "l"), K(157.1, [-400, -330], 2.2, 0, "o"), K(157.55, [-380, -320], 2.3, 0, "l"),
      K(157.9, [60, 180], 2.5, 0, "o"), K(158.85, [40, 160], 2.6, 0, "l"), K(159.2, [0, 90], 2.9, 0, "o"), K(159.75, [0, 90], 3.0, 0, "l")] },

  // 49 · «cost a hundred and twenty-five guilders. One month later: fifteen hundred.» — a lousa: 125, riscado, 1,500 bate; os dois comemoram
  { a: 159.6, b: 164.0, focus: 7, layers: [BG("taverna"),
      H(<Lousa w1={159.85} risca={162.28} bate={162.87} />, 900, 700, 0, -170, 8, 0.8),
      P("padeiro", -470, 6.9, 540, { mv: pula(162.9) }), P("tecelao", 470, 6.9, 540, { mv: pula(162.95) })],
    cam: [K(159.45, [0, -160], 1.2, 1), K(159.8, [0, -170], 1.4, 1, "l"), K(160.25, [0, -250], 3.0, 0, "o"), K(161.5, [0, -245], 3.2, 0, "l"),
      K(161.95, [0, -150], 0.6, 0, "o"), K(162.8, [0, -150], 0.7, 0, "l"), K(163.1, [0, -130], 3.0, 2, "o"), K(163.55, [0, -130], 3.1, 2, "l"),
      K(164.15, [-470, -120], 2.4, -1, "o")] },

  // 50 · «That's five years of a skilled craftsman's pay.» — a oficina; «5 YEARS»; soco no rosto do carpinteiro
  { a: 164.0, b: 166.3, focus: 6.6, layers: [BG("oficina"), P("carpinteiro-1636", 200, 6.6, 560),
      T("5 YEARS", -330, -250, 7.4, 120, 164.27, { ...LABEL, color: GOLD })],
    cam: [K(163.85, [-100, -150], 1.0, 1), K(164.2, [-150, -170], 1.2, 1, "l"), K(164.5, [-300, -240], 2.4, 0, "o"), K(165.2, [-280, -230], 2.5, 0, "l"),
      K(165.55, head("carpinteiro-1636", 200, 560), 3.2, 1, "o", 30), K(166.45, head("carpinteiro-1636", 200, 560), 3.4, 1, "l", 30)] },
];
