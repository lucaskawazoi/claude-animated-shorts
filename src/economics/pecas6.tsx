// Peças do capítulo 6 do episódio da lavanderia («The Economics Of», pista 5, 268,51–328,49 s): tudo o que vai pregado na
// parede do Max. Papéis tipografados (a empresa, os registros federais, a CNBC), o adesivo do Brody com o asterisco e o
// rodapé, o laço «fabricante empresta → dono compra», a garantia pessoal com a casa, os cartões de quem recebe com o
// carimbo PAID, o celular que paga, a polaroide que é o portal do interior. Cada peça é desenhada numa tela virtual larga
// (V px) e reduzida ao tamanho da camada: o texto nunca nasce com 5 px. Nada de SVG com <text> nem drop-shadow dentro de
// recorte (lições da amostra: quadro preto).
import React from "react";
import { Img } from "remotion";
import { clamp, outC } from "./kit";
import { useNow, lin } from "./camadas";
import { src, PETROLEO, CREME, OURO, VERMELHO } from "./pecas";

const MONO = "'Courier New', Courier, monospace", BAL = "Baloo", MAO = "Caveat, Baloo";
const TINTA = "#1f2a33", CINZA = "#55606a", VERDE = "#1d7f6a";
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));

// tela virtual: desenha os filhos numa caixa V × V·h/w e reduz ao tamanho da camada
const Tela: React.FC<{ w: number; h: number; V: number; children: React.ReactNode }> = ({ w, h, V, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: V, height: (V * h) / w, transform: `scale(${w / V})`, transformOrigin: "0 0" }}>{children}</div>
);
// tachinha vista de frente
const Pino: React.FC<{ x: number; y: number; r: number; cor?: string }> = ({ x, y, r, cor = "#c0392b" }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%",
    background: `radial-gradient(circle at 35% 32%, #fff 0, ${cor} 38%, #5a0f0f 100%)`, boxShadow: "0 4px 6px rgba(0,0,0,.45)" }} />
);

// papel pregado: aparece em «from» com um tapa (escala e giro que assentam) e a tachinha no alto
export const Papel: React.FC<{ w: number; h: number; from: number; rot?: number; V?: number; fundo?: string; pino?: string | null; children: React.ReactNode }> =
  ({ w, h, from, rot = 0, V = 600, fundo, pino = "#c0392b", children }) => {
    const NOW = useNow();
    if (NOW < from) return null;
    const p = outC((NOW - from) / 0.16);
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - from) / 0.05), transform: `rotate(${rot + 7 * (1 - p)}deg) scale(${1 + 0.22 * (1 - p)})` }}>
        <Tela w={w} h={h} V={V}>
          <div style={{ position: "absolute", inset: 0, background: fundo ?? "linear-gradient(#fdfaf1, #efe6cf)", boxShadow: "0 12px 24px rgba(0,0,0,.45)" }} />
          {children}
          {pino ? <Pino x={V / 2} y={V * 0.03} r={V * 0.032} cor={pino} /> : null}
        </Tela>
      </div>
    );
  };

// círculo de marcador vermelho que se desenha (k de 0 a 1) em volta do elemento pai (position: relative)
export const Circulo: React.FC<{ k: number; grosso?: number }> = ({ k, grosso = 6 }) => k <= 0 ? null : (
  <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", left: "-12%", top: "-28%", width: "124%", height: "156%", overflow: "visible" }}>
    <path d="M8 26 C8 6 92 4 94 24 C96 44 14 48 6 30 C2 20 20 10 40 8" fill="none" stroke={VERMELHO} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(k)} vectorEffect="non-scaling-stroke" style={{ strokeWidth: grosso }} />
  </svg>
);
// sublinhado de marcador
const Risca: React.FC<{ k: number; cor?: string; grosso?: number }> = ({ k, cor = VERMELHO, grosso = 7 }) => k <= 0 ? null : (
  <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{ position: "absolute", left: "-3%", bottom: "-0.32em", width: "106%", height: "0.5em", overflow: "visible" }}>
    <path d="M2 6 C30 3 60 8 98 4" fill="none" stroke={cor} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(k)}
      vectorEffect="non-scaling-stroke" style={{ strokeWidth: grosso }} />
  </svg>
);
// texto que se «escreve» da esquerda para a direita a partir de t0 em dur segundos
const Escreve: React.FC<{ t0: number; dur?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ t0, dur = 0.35, style, children }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur);
  if (p <= 0) return null;
  return <div style={{ clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)`, ...style }}>{children}</div>;
};

// ---------- a etiqueta da pista (cartão com tachinha, «CLUE 5» e a pergunta datilografada) ----------
export const CartaoPista: React.FC<{ w: number; h: number; from: number; pergunta: number }> = ({ w, h, from, pergunta }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const s = bate(NOW, from, 1.4, 0.14), r = 3 - 8 * (1 - outC((NOW - from) / 0.14));
  const txt = "WHO DOES IT PRINT FOR?", n = Math.floor(clamp((NOW - pergunta) / 0.7) * txt.length);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(${r}deg)` }}>
      <Img src={src("cartao-caso.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <Tela w={w} h={h} V={600}>
        <div style={{ position: "absolute", left: 40, top: 150, fontFamily: BAL, fontSize: 92, color: "#fff", background: VERMELHO, borderRadius: 14,
          padding: "6px 26px 0", transform: "rotate(-4deg)", lineHeight: 1.1, letterSpacing: 3 }}>CLUE 5</div>
        <div style={{ position: "absolute", left: 44, top: 300, width: 520, fontFamily: MONO, fontWeight: 700, fontSize: 46, color: TINTA, lineHeight: 1.15 }}>
          {txt.slice(0, n)}<span style={{ opacity: n < txt.length && NOW >= pergunta ? 1 : 0 }}>▌</span></div>
      </Tela>
    </div>
  );
};

// ---------- a polaroide (moldura; a foto em si é o portal PortalJ, camada à parte, casada nesta janela) ----------
// a moldura tem largura 1 e altura POL_H (em largura); a foto 1,5:1 ocupa [FX, FY] com largura FW
export const POL_H = 1.04, FX = 0.07, FY = 0.07, FW = 0.86;
export const Polaroide: React.FC<{ w: number; h: number; from: number; legenda: string }> = ({ w, h, from, legenda }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const fh = (FW * w) / 1.5;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", boxShadow: "0 8px 16px rgba(0,0,0,.45)", borderRadius: h * 0.012 }} />
      <div style={{ position: "absolute", left: FX * w, top: FY * w, width: FW * w, height: fh, background: "#2b3a3a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: FY * w + fh, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: MAO, fontSize: h * 0.15, color: "#24325e", whiteSpace: "nowrap" }}>{legenda}</div>
    </div>
  );
};

// ---------- adesivo dourado com texto (o 96% do Brody, que ganha asterisco no «footnote», e o «BUNDLE» do fim) ----------
export const AdesivoTxt: React.FC<{ w: number; h: number; t0: number; grande: string; miudo: string; rot?: number; asterisco?: number; ate?: number }> =
  ({ w, h, t0, grande, miudo, rot = -10, asterisco = 1e9, ate = 1e9 }) => {
    const NOW = useNow();
    if (NOW < t0 || NOW >= ate) return null;
    const s = bate(NOW, t0, 1.2, 0.13), a = NOW >= asterisco ? bate(NOW, asterisco, 1.5, 0.15) : 0;
    return (
      <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg) scale(${s})` }}>
        <Img src={src("adesivo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BAL,
          color: "#5a3a06", lineHeight: 0.9 }}>
          <div style={{ fontSize: h * (grande.length > 4 ? 0.21 : 0.36), letterSpacing: grande.length > 4 ? 1 : -1, position: "relative" }}>{grande}
            {a > 0 ? <span style={{ position: "absolute", left: "96%", top: "-0.2em", color: VERMELHO, fontSize: "1.05em", transform: `scale(${a})`, display: "inline-block" }}>*</span> : null}
          </div>
          <div style={{ fontSize: h * 0.11, letterSpacing: 2, marginTop: h * 0.03 }}>{miudo}</div>
        </div>
      </div>
    );
  };

// ---------- 1. a empresa: a citação do prospecto, com o 40% circulado ----------
export const PapelEmpresa: React.FC<{ w: number; h: number; from: number; circula: number }> = ({ w, h, from, circula }) => {
  const NOW = useNow(), k = lin(NOW, circula, circula + 0.3);
  return (
    <Papel w={w} h={h} from={from} rot={-1.5}>
      <div style={{ position: "absolute", left: 34, right: 34, top: 44, fontFamily: MONO, fontWeight: 700, fontSize: 31, color: PETROLEO, letterSpacing: 1,
        borderBottom: `5px solid ${PETROLEO}`, paddingBottom: 8, whiteSpace: "nowrap" }}>THE COMPANY BEHIND THE 96%</div>
      <div style={{ position: "absolute", left: 34, right: 30, top: 120, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: TINTA, lineHeight: 1.22 }}>
        “We estimate that we hold approximately <span style={{ position: "relative", color: "#0d3f3c", fontSize: 46 }}>40%<Circulo k={k} grosso={7} /></span> of
        the commercial laundry market in North America.”</div>
      <div style={{ position: "absolute", left: 34, right: 30, bottom: 30, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: CINZA, lineHeight: 1.25 }}>
        Alliance Laundry IPO prospectus, 2025 — company's own estimate</div>
    </Papel>
  );
};

// ---------- o laço desenhado pelo Max: o fabricante empresta, o dono compra as máquinas dele ----------
// t: [MAKER, seta de cima, OWNER, «$ loan», seta de baixo, «$ machines»]
export const Laco: React.FC<{ w: number; h: number; t: number[] }> = ({ w, h, t }) => {
  const NOW = useNow();
  const VH = (600 * h) / w;
  const arco = (d: string, a: number, b: number) => (
    <path d={d} fill="none" stroke={VERMELHO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1}
      strokeDashoffset={1 - lin(NOW, a, b)} />
  );
  const ponta = (x: number, y: number, ang: number, a: number) => NOW < a ? null : (
    <path d="M -24 -15 L 0 0 L -24 15" transform={`translate(${x} ${y}) rotate(${ang})`} fill="none" stroke={VERMELHO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  );
  const rot = (txt: string, x: number, y: number, t0: number, fs: number, cor = VERMELHO) => (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", whiteSpace: "nowrap" }}>
      <Escreve t0={t0} dur={0.25} style={{ fontFamily: MAO, fontSize: fs, color: cor, lineHeight: 1 }}>{txt}</Escreve>
    </div>
  );
  const y0 = VH * 0.5;
  const aparece = outC(lin(NOW, t[0] - 0.15, t[0] + 0.05));
  if (aparece <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${1.5 + 5 * (1 - aparece)}deg) scale(${0.8 + 0.2 * aparece})`, opacity: aparece }}>
      <Tela w={w} h={h} V={600}>
        {/* bilhete creme onde o Max desenha (no cortiça o marcador some) e a fita que o prende */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fbf3c4, #f2e6a6)", boxShadow: "0 10px 20px rgba(0,0,0,.4)" }} />
        <div style={{ position: "absolute", left: 250, top: -18, width: 100, height: 40, background: "rgba(240,232,210,.75)", transform: "rotate(-3deg)" }} />
        <svg viewBox={`0 0 600 ${VH}`} style={{ position: "absolute", left: 0, top: 0, width: 600, height: VH, overflow: "visible" }}>
          {arco(`M 115 ${y0 - 48} C 200 ${y0 - 135} 400 ${y0 - 135} 482 ${y0 - 52}`, t[1], t[1] + 0.45)}{ponta(482, y0 - 52, 44, t[1] + 0.45)}
          {arco(`M 485 ${y0 + 48} C 400 ${y0 + 135} 200 ${y0 + 135} 118 ${y0 + 52}`, t[4], t[4] + 0.45)}{ponta(118, y0 + 52, 224, t[4] + 0.45)}
        </svg>
        {rot("MAKER", 105, y0, t[0], 64, "#173b3a")}
        {rot("OWNER", 497, y0, t[2], 64, "#173b3a")}
        {rot("$ loan", 300, y0 - 128, t[3], 54)}
        {rot("$ machines", 300, y0 + 128, t[5], 54)}
      </Tela>
    </div>
  );
};

// ---------- o rodapé do 96% (tira de papel que desenrola) e as notas do Max ----------
export const Rodape: React.FC<{ w: number; h: number; from: number; sublinha: number }> = ({ w, h, from, sublinha }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.3));
  if (p <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", clipPath: `inset(-30% ${(1 - p) * 100}% -30% 0)` }}>
      <Tela w={w} h={h} V={600}>
        <div style={{ position: "absolute", inset: 0, background: "#fdfaf1", boxShadow: "0 6px 12px rgba(0,0,0,.4)" }} />
        <div style={{ position: "absolute", left: 18, right: 8, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: MONO, fontWeight: 700,
          fontSize: 31, color: TINTA, whiteSpace: "nowrap" }}>
          <span style={{ color: VERMELHO, marginRight: 6 }}>*</span>counts loans&nbsp;<span style={{ position: "relative", color: VERMELHO }}>NOT<Risca k={lin(NOW, sublinha, sublinha + 0.2)} /></span>&nbsp;written off</div>
      </Tela>
    </div>
  );
};
// «LENDER ✓» e «YOU ?», escritos a marcador (o ✓ é traço, não fonte)
export const NotaMax: React.FC<{ w: number; h: number; txt: string; t0: number; marca: "v" | "?"; t1: number }> = ({ w, h, txt, t0, marca, t1 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Tela w={w} h={h} V={600}>
        <div style={{ position: "absolute", left: 10, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
          <Escreve t0={t0} dur={0.3} style={{ fontFamily: MAO, fontSize: 150, color: "#173b3a", lineHeight: 1 }}>{txt}</Escreve>
        </div>
        {marca === "v" ? (
          <svg viewBox="0 0 100 100" style={{ position: "absolute", right: 30, top: 25, width: 150, height: 150, overflow: "visible" }}>
            <path d="M 8 55 L 38 86 L 94 12" fill="none" stroke={VERDE} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" pathLength={1}
              strokeDasharray={1} strokeDashoffset={1 - lin(NOW, t1, t1 + 0.2)} />
          </svg>
        ) : NOW >= t1 ? (
          <div style={{ position: "absolute", right: 60, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: MAO, fontSize: 190, color: VERMELHO,
            transform: `scale(${bate(NOW, t1, 0.8, 0.14)})` }}>?</div>
        ) : null}
      </Tela>
    </div>
  );
};

// ---------- 2. os registros federais: duas fileiras de 20 empréstimos (verde = pago, vermelho = deu errado) ----------
export type TFed = { r1: number; q1: number; v1: number; r2: number; q2: number; ver: number; v2: number; duvida: number };
export const PapelFederal: React.FC<{ w: number; h: number; from: number; t: TFed }> = ({ w, h, from, t }) => {
  const NOW = useNow();
  const linha = (top: number, aQ: number, vermelhos: number[], tVerm: number) => (
    <div style={{ position: "absolute", left: 34, top, display: "flex", gap: 5 }}>
      {Array.from({ length: 20 }, (_, i) => {
        const ta = aQ + i * 0.025, vis = clamp((NOW - ta) / 0.06), j = vermelhos.indexOf(i), tv = tVerm + j * 0.03, vermelho = j >= 0 && NOW >= tv;
        return <div key={i} style={{ width: 22, height: 30, borderRadius: 4, opacity: vis, transform: `scale(${vermelho ? bate(NOW, tv, 0.5, 0.12) : 0.6 + 0.4 * vis})`,
          background: vermelho ? VERMELHO : VERDE, boxShadow: "inset 0 -4px 0 rgba(0,0,0,.25)" }} />;
      })}
    </div>
  );
  return (
    <Papel w={w} h={h} from={from} rot={1.2}>
      <div style={{ position: "absolute", left: 34, right: 34, top: 44, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: PETROLEO, letterSpacing: 1,
        borderBottom: `5px solid ${PETROLEO}`, paddingBottom: 6, whiteSpace: "nowrap" }}>FEDERAL LOAN RECORDS</div>
      <div style={{ position: "absolute", left: 34, top: 106, fontFamily: MONO, fontWeight: 700, fontSize: 23, color: CINZA }}>government-backed loans to laundromats</div>
      <div style={{ position: "absolute", left: 34, top: 158, opacity: clamp((NOW - t.r1) / 0.15), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: TINTA }}>Made in the calm 2010s</div>
      {linha(203, t.q1, [19], t.q1 + 0.55)}
      {NOW >= t.v1 ? <div style={{ position: "absolute", left: 34, top: 244, fontFamily: BAL, fontSize: 50, color: VERDE, lineHeight: 1.1, whiteSpace: "nowrap",
        transform: `scale(${bate(NOW, t.v1, 0.3, 0.12)})`, transformOrigin: "0 50%" }}>≈ 95% paid{NOW >= t.duvida ? <span style={{ fontFamily: MAO, color: VERMELHO,
          fontSize: 70, marginLeft: 18, display: "inline-block", transform: `scale(${bate(NOW, t.duvida, 0.8, 0.14)})` }}>proves little?</span> : null}</div> : null}
      <div style={{ position: "absolute", left: 34, top: 340, opacity: clamp((NOW - t.r2) / 0.15), fontFamily: MONO, fontWeight: 700, fontSize: 25, color: TINTA, whiteSpace: "nowrap" }}>Made in 2007, right before the crash</div>
      {linha(383, t.q2, [2, 5, 8, 11, 14, 17, 19], t.ver)}
      {NOW >= t.v2 ? <div style={{ position: "absolute", left: 34, top: 424, fontFamily: BAL, fontSize: 44, color: VERMELHO, lineHeight: 1.1, whiteSpace: "nowrap",
        transform: `scale(${bate(NOW, t.v2, 0.3, 0.12)})`, transformOrigin: "0 50%" }}>more than 1 in 3 went bad</div> : null}
      <div style={{ position: "absolute", left: 34, right: 30, bottom: 26, fontFamily: MONO, fontWeight: 700, fontSize: 21, color: CINZA, lineHeight: 1.25 }}>
        Our count from SBA 7(a) FOIA data (as of Sept 30, 2026)</div>
    </Papel>
  );
};

// recorte de manchete (prova real, marca 6 da âncora): papel de jornal, título com o texto exato da matéria e a fonte
export const Manchete: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => (
  <Papel w={w} h={h} from={from} rot={-1.5} pino="#2c3e50" fundo="linear-gradient(#f2eee2, #e6dfcc)">
    <div style={{ position: "absolute", left: 22, right: 22, top: 30, borderTop: `3px solid ${TINTA}`, borderBottom: `1px solid ${TINTA}`, height: 6 }} />
    <div style={{ position: "absolute", left: 22, right: 22, top: 46, fontFamily: "Georgia, 'Times New Roman', 'DejaVu Serif', serif", fontWeight: 700,
      fontSize: 37, lineHeight: 1.08, color: "#141414", letterSpacing: -0.3 }}>38-year-old nurse quit her job to run a laundromat full-time…</div>
    <div style={{ position: "absolute", left: 22, right: 22, bottom: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: CINZA, whiteSpace: "nowrap" }}>CNBC Make It · Dec 2, 2025</div>
  </Papel>
);

// ---------- a garantia pessoal: a assinatura que se desenha, «PERSONAL GUARANTEE» sublinhado ----------
export const Garantia: React.FC<{ w: number; h: number; from: number; assina: number; sublinha: number }> = ({ w, h, from, assina, sublinha }) => {
  const NOW = useNow();
  const garrancho = "M10 60 C24 18 34 86 48 46 S70 10 82 50 S100 84 112 40 S132 14 146 52 S166 80 178 36 S198 20 214 50 S236 70 250 30 L268 58 L300 34";
  return (
    <Papel w={w} h={h} from={from} rot={-2} pino="#1d5fa8">
      <div style={{ position: "absolute", left: 34, top: 42, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: TINTA }}>LOAN AGREEMENT</div>
      <div style={{ position: "absolute", left: 34, top: 104, fontFamily: BAL, fontSize: 48, color: VERMELHO, lineHeight: 1.1, whiteSpace: "nowrap" }}>
        <span style={{ position: "relative" }}>PERSONAL GUARANTEE<Risca k={lin(NOW, sublinha, sublinha + 0.25)} grosso={9} /></span></div>
      <div style={{ position: "absolute", left: 34, top: 190, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: CINZA }}>Signed by the owner, personally:</div>
      <div style={{ position: "absolute", left: 34, right: 40, top: 330, height: 4, background: "#2e3642" }} />
      <svg viewBox="0 0 310 100" style={{ position: "absolute", left: 60, top: 230, width: 430, height: 110, overflow: "visible" }}>
        <path d={garrancho} fill="none" stroke="#1d3f8a" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - lin(NOW, assina, assina + 0.5)} />
      </svg>
    </Papel>
  );
};
// a casa desenhada a marcador e o nome escrito embaixo
export const Casa: React.FC<{ w: number; h: number; t0: number; nome: number }> = ({ w, h, t0, nome }) => {
  const NOW = useNow();
  const tr = (d: string, a: number, b: number) => <path d={d} fill="none" stroke={VERMELHO} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"
    pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(NOW, a, b)} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Tela w={w} h={h} V={600}>
        <svg viewBox="0 0 600 600" style={{ position: "absolute", left: 0, top: 0, width: 600, height: 600, overflow: "visible" }}>
          {tr("M 110 250 L 300 90 L 490 250", t0, t0 + 0.15)}
          {tr("M 150 220 L 150 430 L 450 430 L 450 220", t0 + 0.12, t0 + 0.3)}
          {tr("M 260 430 L 260 320 L 340 320 L 340 430", t0 + 0.28, t0 + 0.38)}
          {tr("M 380 140 L 380 90 L 420 90 L 420 175", t0 + 0.36, t0 + 0.44)}
        </svg>
        <div style={{ position: "absolute", left: -100, right: -100, top: 450, display: "flex", justifyContent: "center" }}>
          <Escreve t0={nome} dur={0.3} style={{ fontFamily: MAO, fontSize: 120, color: "#173b3a", lineHeight: 1, whiteSpace: "nowrap" }}>Paul's house</Escreve>
        </div>
      </Tela>
    </div>
  );
};
// barbante vermelho entre duas tachinhas: (0, ·) → (1, ·) da camada, com barriga; desenha-se em [t0, t0 + 0.3]
export const Fio: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = lin(NOW, t0, t0 + 0.3);
  if (p <= 0) return null;
  return (
    <svg viewBox="0 0 100 20" preserveAspectRatio="none" style={{ width: w, height: h, overflow: "visible" }}>
      <path d="M 2 4 Q 50 19 98 4" fill="none" stroke="#c4161c" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}
        vectorEffect="non-scaling-stroke" style={{ strokeWidth: Math.max(2, h * 0.14) }} />
    </svg>
  );
};

// ---------- quem recebe: cartão pautado com o nome e o carimbo PAID (o do dono fica com «?») ----------
export const CartaoPago: React.FC<{ w: number; h: number; from: number; nome: string; pago?: number; duvida?: number }> = ({ w, h, from, nome, pago = 1e9, duvida = 1e9 }) => {
  const NOW = useNow();
  return (
    <Papel w={w} h={h} from={from} rot={nome === "YOU" ? 2 : -1} pino={nome === "YOU" ? "#d4a017" : "#1d5fa8"}
      fundo="repeating-linear-gradient(#fbf8ef 0 54px, #9fb8d6 54px 57px), #fbf8ef">
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 5, background: "#e07a7a" }} />
      <div style={{ position: "absolute", left: 26, right: 20, top: 40, bottom: 0, display: "flex", alignItems: "center", justifyContent: "flex-start", fontFamily: BAL,
        fontSize: nome.length > 9 ? 64 : 92, color: TINTA, whiteSpace: "nowrap", letterSpacing: 1, lineHeight: 1 }}>{nome}</div>
      {NOW >= pago ? (
        <div style={{ position: "absolute", right: 14, top: -14, fontFamily: BAL, fontSize: 64, color: "#c81e1e", border: "8px solid #c81e1e", borderRadius: 12,
          padding: "6px 18px 0", lineHeight: 1, background: "rgba(255,255,255,.55)", transform: `rotate(-12deg) scale(${bate(NOW, pago, 1.4, 0.14)})`,
          opacity: clamp((NOW - pago) / 0.04), letterSpacing: 4 }}>PAID</div>
      ) : null}
      {NOW >= duvida ? <div style={{ position: "absolute", right: 40, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: MAO, fontSize: 210, color: VERMELHO,
        lineHeight: 1, transform: `scale(${bate(NOW, duvida, 0.8, 0.14)})` }}>?</div> : null}
    </Papel>
  );
};

// ---------- 3. a CNBC: silhueta (pessoa real: nunca boneco), e as duas barras do Max (faturamento × salário) ----------
const Silhueta: React.FC = () => (
  <svg viewBox="0 0 200 230" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
    <path d="M 100 34 C 72 34 60 56 62 82 C 63 104 74 122 88 128 L 86 146 C 50 152 20 172 12 230 L 188 230 C 180 172 150 152 114 146 L 112 128
      C 126 122 137 104 138 82 C 140 66 136 54 128 46 C 136 58 150 70 146 96 C 160 80 152 50 136 40 C 126 34 114 34 100 34 Z" fill="#0b2a29" />
  </svg>
);
export type TCnbc = { cresce1: number; rotulo1: number; cresce2: number; rotulo2: number };
export const PapelCNBC: React.FC<{ w: number; h: number; from: number; t: TCnbc }> = ({ w, h, from, t }) => {
  const NOW = useNow();
  const BASE = 500, ALT = 300, a1 = outC(lin(NOW, t.cresce1, t.cresce1 + 0.9)), a2 = outC(lin(NOW, t.cresce2, t.cresce2 + 0.25));
  const barra = (x: number, alt: number, a: number, cor: string) => a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: BASE - alt * a, width: 112, height: alt * a, background: `repeating-linear-gradient(135deg, ${cor} 0 14px, rgba(255,255,255,.2) 14px 22px)`,
      border: `6px solid ${cor}`, borderBottom: "none", borderRadius: "6px 6px 0 0", boxSizing: "border-box" }} />
  );
  const rotulo = (x: number, y: number, t0: number, txt: string, cor: string) => NOW < t0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: 150, textAlign: "center", fontFamily: BAL, fontSize: 40, color: cor, whiteSpace: "nowrap",
      transform: `scale(${bate(NOW, t0, 0.35, 0.12)})` }}>{txt}</div>
  );
  return (
    <Papel w={w} h={h} from={from} rot={1.5}>
      <div style={{ position: "absolute", left: 30, right: 30, top: 40, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: PETROLEO, whiteSpace: "nowrap",
        borderBottom: `5px solid ${PETROLEO}`, paddingBottom: 6 }}>CNBC Make It, Dec 2, 2025</div>
      <div style={{ position: "absolute", left: 30, top: 110, width: 190, height: 230, background: "linear-gradient(#bfd6cf, #8fb3a8)", border: "6px solid #fbf8ef",
        boxShadow: "0 3px 8px rgba(0,0,0,.35)", overflow: "hidden" }}><Silhueta /></div>
      <div style={{ position: "absolute", left: 24, top: 360, width: 210, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: TINTA, lineHeight: 1.2 }}>Former nurse, Arizona</div>
      {barra(270, ALT, a1, VERDE)}
      {barra(430, (ALT * 66) / 475, a2, VERMELHO)}
      <div style={{ position: "absolute", left: 250, right: 20, top: BASE, height: 5, background: TINTA }} />
      {rotulo(251, BASE - ALT * a1 - 54, t.rotulo1, "$475,000", VERDE)}
      {rotulo(411, BASE - ((ALT * 66) / 475) * a2 - 54, t.rotulo2, "$66,000", VERMELHO)}
      <div style={{ position: "absolute", left: 250, top: BASE + 12, width: 150, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: CINZA, lineHeight: 1.15 }}>
        revenue, 2024</div>
      {NOW >= t.cresce2 ? <div style={{ position: "absolute", left: 405, top: BASE + 12, width: 175, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: CINZA,
        lineHeight: 1.15 }}>her salary, she says</div> : null}
    </Papel>
  );
};

// ---------- o celular que paga: tela com «play» e corações; a etiqueta +$22,000 ----------
// tela do celular.png em fração da imagem [x, y, largura, altura]
export const TELA_CEL: [number, number, number, number] = [0.085, 0.065, 0.83, 0.87];
const Coracao: React.FC<{ x: number; y: number; r: number; o: number; s: number }> = ({ x, y, r, o, s }) => (
  <svg viewBox="0 0 100 90" style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 1.8 * r, opacity: o, transform: `scale(${s})` }}>
    <path d="M50 86 C 20 62 2 46 2 26 C 2 10 14 2 27 2 C 38 2 46 9 50 18 C 54 9 62 2 73 2 C 86 2 98 10 98 26 C 98 46 80 62 50 86 Z" fill="#ff4d6d" />
  </svg>
);
export const TelaPost: React.FC<{ w: number; h: number; liga: number }> = ({ w, h, liga }) => {
  const NOW = useNow(), o = clamp((NOW - liga) / 0.15);
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", borderRadius: w * 0.1, overflow: "hidden", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#1f3d3b, #0b1d1c)" }} />
      <div style={{ position: "absolute", left: w * 0.36, top: h * 0.4, width: 0, height: 0, borderTop: `${w * 0.15}px solid transparent`, borderBottom: `${w * 0.15}px solid transparent`,
        borderLeft: `${w * 0.26}px solid ${CREME}` }} />
      {Array.from({ length: 7 }, (_, i) => {
        const t0 = liga + 0.1 + i * 0.3, u = (NOW - t0) / 1.1;
        if (u < 0 || u > 1) return null;
        return <Coracao key={i} x={w * (0.68 + 0.13 * Math.sin(i * 2.1))} y={h * (0.84 - 0.62 * u)} r={w * 0.1} o={1 - u * u} s={0.7 + 0.5 * u} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.06, textAlign: "center", fontFamily: BAL, fontSize: w * 0.15, color: OURO, letterSpacing: 2 }}>POSTED</div>
    </div>
  );
};
export const Etiqueta22: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => (
  <Papel w={w} h={h} from={from} rot={-3} pino="#d4a017" fundo="linear-gradient(#fff6d6, #f3e3a8)">
    <div style={{ position: "absolute", left: 0, right: 0, top: 34, textAlign: "center", fontFamily: BAL, fontSize: 118, color: VERDE, lineHeight: 1 }}>+$22,000</div>
    <div style={{ position: "absolute", left: 16, right: 16, top: 158, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: TINTA, lineHeight: 1.15 }}>
      six months of posting online,<br />2024 · she says</div>
    <div style={{ position: "absolute", left: 16, right: 16, bottom: 12, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: CINZA }}>CNBC Make It, Dec 2, 2025</div>
  </Papel>
);
