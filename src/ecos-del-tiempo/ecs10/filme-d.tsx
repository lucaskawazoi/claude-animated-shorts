// ECS10, capítulo D (116,67–173 s): ela não soltou a menina; as cartas guardadas 30 anos; o papel vira tela e o filho de quadradinhos
// se monta; as 238; «va a caer por mamá»; o truque do banco; a ligação, e o quadro 0 de novo (laço).
import "./medidas";
import React from "react";
import { Img } from "remotion";
import GEN_ from "./gente.json";
import type { Layer, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { aparece, Contador, Hc, KV, L, mvs, ptP, ver, voa, Xis } from "./pecas";
import type { Pc } from "./pecas";
import { Balao, CEN, CH, D, DF, Dentro, Folha, fundo, Gv, img, iris, Letra, mergulho, some, sombra, treme, troca } from "./comum";
import { BARE, CartaDentro, chal, COC, ESCR, EST, FPE, FPH, halo, hoy0, HOY, JD, JPE, JPH, MAE, MAOH, MANO0, MESA, MESAH, OFI, prova } from "./quadro0";
import { Jul, JulImg } from "./tinta";
import { FIM, FIM_Q, q, T_D, U, VERDE } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import { clamp, outC } from "../vertical/kit";

const Z0: [number, number, number] = [0, 0, 0];


// ---------- D1 · 116,67–118,5 · pero ella no soltó a Julia ----------
const T1 = 118.5;
const D1: Shot = {
  a: T_D, b: T1, focus: 10, fade: 0.26, desf: () => 0,
  cam: [KV(T_D, ver(COC, [512, 768], DF, 1.0, 0)), KV(T1, ver(COC, [520, 772], DF, 1.09, 0), 0, "l")],
  layers: [...fundo(COC, true),
    L(COC, { src: "manos-tinta", px: 291, py: 640, ph: 980, d: DF }, { to: 117.55, mv: (t) => ({ dy: 5 * Math.sin(t * 3) }) }),
    L(COC, { src: "manos-tinta-b", px: 146, py: 616, ph: 940, d: DF }, { from: 117.55, mv: (t) => ({ dy: 5 * Math.sin(t * 3), s: 1 + 0.05 * (1 - lin(t, 117.55, 117.75)) }) }),
  ],
  atmos: { poeira: 16 },
};

// ---------- D1b · 118,5–120,7 · al año siguiente todavía le buscaba familia ----------
const EMB = CEN("cen-embajada"), T2 = 120.7;
const D1b: Shot = {
  a: T1, b: T2, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T1, ver(EMB, [512, 800], D, 1.05, 0), 0), KV(119.0, ver(EMB, [512, 820], D, 1.12, 0), 0, "l"), KV(119.55, ver(EMB, [600, 760], D, 1.4, 0), 0, "io"), KV(120.0, ver(EMB, [500, 830], DF, 1.12, 0), 0, "io"), KV(T2, ver(EMB, [500, 830], DF, 1.17, 0), 0, "l")],
  layers: [...fundo(EMB), sombra(EMB, [330, 1345], 320), sombra(EMB, [690, 1345], 360),
    Gv(EMB, { src: "bare-telegrama", px: 330, py: 1340, ph: 740, d: D, base: true }, T1, 1, { swap: troca([119.45, "bare-telegrama-b"]) }),
    Gv(EMB, { src: "embajador-1", px: 690, py: 1340, ph: 800, d: D, base: true }, T1, 2, { swap: troca([119.45, "embajador-2"]) }),
    prova(EMB, "bare-7", [500, 830], 760, DF - 0.15, { mv: mvs(() => ({ rot: -3 }), voa(119.6, 119.95, 400, 500, 18)) }, [[0.08, 0.655, 0.84, 0.07, 120.0]]),
  ],
  atmos: { poeira: 14 },
};

// ---------- D2 · 120,7–126,28 · treinta años después ----------
const SAL = CEN("cen-sala-1940"), T3 = 126.2;
const VIE: Pc = { src: "vieja-1", px: 385, py: 1345, ph: 800, d: D, base: true };
const CAJ = ptP(VIE, 0.5, 0.44);
const JV: [number, number] = [738, 1345];
const D2: Shot = {
  a: T2, b: T3, focus: 10, fade: 0.3, desf: () => 0,
  cam: [KV(T2, ver(SAL, [440, 850], D, 1.12, 0)), KV(121.6, ver(SAL, [430, 850], D, 1.18, 0), 0, "l"), KV(122.5, ver(SAL, [CAJ[0], CAJ[1] - 30], D, 1.95, 0), 0, "io"), KV(123.2, ver(SAL, [CAJ[0], CAJ[1] - 34], D, 2.02, 0), 0, "l"), KV(124.0, ver(SAL, [512, 780], D, 1.03, 0), 0, "io"), KV(T3, ver(SAL, [545, 800], D, 1.12, 0), 0, "l")],
  layers: [...fundo(SAL), sombra(SAL, [385, 1350], 520), halo(SAL, [JV[0] - 10, 1030], 470, 860, { mv: aparece(123.7, 0.8) }, "255,236,200", 0.55),
    Gv(SAL, VIE, T2, 1, { shadow: false, swap: troca([121.45, "vieja-2"], [122.2, "vieja-1"], [124.1, "vieja-2"]) }),
    sombra(SAL, JV, 240, { mv: aparece(124.2, 0.5) }, 0.3),
    Jul(SAL, "jul-mano", JV, 560, D - 0.04, [[123.75, "nace", 0.8], [124.55, "t3"]], { life: 0.4, from: 123.75 }),
  ],
  atmos: { poeira: 26, raios: { x: 0.42, ang: 10, cor: "rgba(160,185,255,.5)", forca: 0.4 } },
};

// ---------- D3 · 126,2–129,75 · cambia el papel por una pantalla ----------
const OFH = CEN("cen-escritorio-hoy"), TLA = CEN("cen-tela"), T4 = 128.45;
const ESCH: Pc = { ...ESCR, src: "obj-escritorio-hoy", ph: 330 };
const ESH: Pc = { ...EST, src: "est-hoy-1", ph: 510 };
const PAN = iris(OFI, [512, 768], DF - 0.6, 1230, 127.5, 127.95, OFH, <Dentro ps={[ESH, ESCH]} />);
const D3: Shot = {
  a: T3, b: 127.95, focus: 10, fade: 0.24, desf: () => 0,
  cam: [KV(T3, ver(OFI, [505, 830], D, 1.22, 0)), KV(126.9, ver(OFI, [505, 820], D, 1.28, 0), 0, "l"), KV(127.5, Z0, 0, "io")],
  layers: [...fundo(OFI), Gv(OFI, { ...EST, src: "est-mira" }, T3, 1, { shadow: false, swap: troca([126.75, "est-mira-b"]) }), L(OFI, ESCR), PAN.layer],
  atmos: { poeira: 18, raios: { x: 0.3, ang: 14, cor: "rgba(150,190,255,.5)", forca: 0.4 } },
};
const D3b: Shot = {
  a: 127.95, b: T4, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(127.95, Z0), KV(T4, ver(OFH, [505, 800], D, 1.3, 0), 0, "io")],
  layers: [...fundo(OFH), L(OFH, ESH), L(OFH, ESCH)],
};
// os pares: à esquerda do «es», 1910; à direita, hoje, e o filho se monta um terço por vez
const bilhete = (txt: string, t0: number, t1: number, fs: number, y = 760) => Hc(TLA, (a, b) => <Folha w={a} h={b}><Letra txt={txt} t0={t0} t1={t1} x={a * 0.07} y={b * 0.3} fs={fs} pena={a * 0.85} /></Folha>, [512, y], DF, 620, 420, { mv: () => ({ rot: -4 }) });
const T5 = 129.8, T6 = 131.0;
const P1a: Shot = { a: T4, b: T5, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T4, ver(TLA, [480, 770], DF, 1.18, 0), -1), KV(T5, ver(TLA, [500, 770], DF, 1.27, 0), 0, "l")],
  layers: [...fundo(TLA), bilhete("Soy tu familia", 128.5, 129.35, 145)] };
const etapas: [number, number, number][] = [[129.95, 0.5, 9], [132.2, 0.5, 17], [135.3, 0.5, 23]];
const monta = (t: number) => { // do fio do pé à cabeça, um pedaço por mentira
  let n = -1; etapas.forEach(([a, dur, ate]) => { if (t >= a) n = n + (ate - n) * outC(lin(t, a, a + dur)); });
  if (n < 0) return ""; if (n >= 22.9) return `tinta/hijo-t2-${Math.floor(t * 7.5) % 3}.png`;
  return `tinta/hijo-nace-${String(Math.floor(n)).padStart(2, "0")}.png`;
};
const MP: Pc = { src: "hoy-lee-1", px: 330, py: 1345, ph: 760, d: D, base: true };
const FP2: [number, number] = [700, 1345];
const chat = (txt: string, t0: number, w: number, x: number, fs = 0.4) => Hc(HOY, (a, b) => <Balao w={a} h={b} txt={txt} t0={t0} fs={b * fs} />, [x, 470], DF - 0.4, w, 118);
const P1b: Shot = { a: T5, b: T6, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T5, ver(HOY, [512, 790], D, 1.02, 0)), KV(T6, ver(HOY, [512, 800], D, 1.1, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [FPE[0], FPE[1] - 330], 500, 900, {}, "140,220,255", 0.45), Gv(HOY, MAE, T5, 1, { shadow: false }), sombra(HOY, FPE, 260, {}, 0.3),
    Jul(HOY, "hijo", FPE, FPH, JD, [], { life: 0.3, seq: monta }), L(HOY, MESAH), chat("Mamá, soy yo", 130.05, 440, 500)] };
const CEL = CEN("cen-celda"), T7 = 132.0, T8 = 133.85;
const PRE: Pc = { src: "est-preso-1", px: 493, py: 1190, ph: 620, d: D, base: true };
const BAR: Pc = { src: "obj-silla-barrotes", px: 512, py: 1330, ph: 760, d: DF, base: true };
const P2a: Shot = { a: T6, b: T7, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T6, ver(CEL, [512, 800], D, 1.2, 0), 1), KV(T7, ver(CEL, [512, 790], D, 1.3, 0), 0, "l")],
  layers: [...fundo(CEL), Gv(CEL, PRE, T6, 1, { shadow: false }), L(CEL, BAR),
    Hc(CEL, (a, b) => <Folha w={a} h={b}><Letra txt="Estoy preso" t0={131.12} t1={131.6} x={a * 0.09} y={b * 0.2} fs={b * 0.6} /></Folha>, [512, 528], DF - 0.4, 430, 128, { mv: () => ({ rot: -3 }) })],
  atmos: { poeira: 16, raios: { x: 0.5, ang: 12, forca: 0.5 } } };
const mae2 = (cut: number, sw: [number, string][], extra = {}) => Gv(HOY, MP, cut, 1, { swap: troca(...sw), ...extra });
// o filho de quadradinhos muda de pose (hijo · hijo-b suplica · hijo-c mão na cabeça); cada pose é uma camada com começo e fim
const hijo = (pe: [number, number], ph: number, ps: [number, string][], fim = 999): Layer[] => ps.map(([a, n], i) => Jul(HOY, n, pe, ph, JD, [[a, "t2"]], { life: 0.3, from: a, to: ps[i + 1]?.[0] ?? fim }));
const P2b: Shot = { a: T7, b: T8, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T7, ver(HOY, [512, 780], D, 1.02, 0)), KV(T8, ver(HOY, [500, 800], D, 1.14, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [FP2[0], FP2[1] - 330], 500, 900, {}, "140,220,255", 0.45), sombra(HOY, [330, 1350], 300), sombra(HOY, FP2, 260, {}, 0.3),
    mae2(T7, [[132.95, "hoy-lee-2"]]), Jul(HOY, "hijo", FP2, 660, JD, [], { life: 0.3, seq: monta }), chat("Se me rompió el celular", 132.1, 620, 512, 0.36)] };
const DEP = CEN("cen-deposito"), T9 = 135.2, T10 = 136.95;
const P3a: Shot = { a: T8, b: T9, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T8, ver(DEP, [512, 900], D, 1.25, 0), -1), KV(T9, ver(DEP, [512, 890], D, 1.36, 0), 0, "l")],
  layers: [...fundo(DEP), sombra(DEP, [512, 1335], 700, {}, 0.75), L(DEP, { src: "obj-baul", px: 512, py: 1330, ph: 400, d: D, base: true }, { mv: treme(134.2, 0.9, 6) }),
    Hc(DEP, (a, b) => <Contador w={a} h={b} n={49} t0={133.95} t1={134.3} />, [512, 735], DF - 0.3, 420, 270)],
  atmos: { poeira: 18, raios: { x: 0.55, ang: 4, forca: 0.45 } } };
const P3b: Shot = { a: T9, b: T10, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T9, ver(HOY, [512, 780], D, 1.02, 0)), KV(135.8, ver(HOY, [512, 780], D, 1.05, 0), 0, "l"), KV(136.4, ver(HOY, [512, 745], D, 1.12, 0), 0, "io"), KV(T10, ver(HOY, [512, 745], D, 1.15, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [FP2[0], FP2[1] - 330], 500, 900, {}, "140,220,255", 0.45), sombra(HOY, [330, 1350], 300), sombra(HOY, FP2, 260, {}, 0.4),
    Gv(HOY, { ...MP, src: "hoy-lee-2" }, T9, 1, { swap: troca([136.1, "hoy-lee-1"]) }), Jul(HOY, "hijo", FP2, 660, JD, [], { life: 0.3, seq: monta, to: 136.19 }), ...hijo(FP2, 660, [[136.19, "hijo-b"]]), chat("Lo necesito hoy", 135.25, 480, 512)] };

// ---------- D4 · 136,95–140,85 · felicidades ----------
const T11 = 138.3, T12 = 140.85;
const D4: Shot = {
  a: T10, b: T11, focus: 10, fade: 0.16, desf: () => 0,
  cam: [KV(T10, ver(OFH, [505, 780], D, 1.2, 0)), KV(137.12, ver(OFH, [505, 705], D, 1.36, 0), 0, "o"), KV(T11, ver(OFH, [505, 700], D, 1.44, 0), 0, "l")],
  layers: [...fundo(OFH), Gv(OFH, ESH, T10, 1, { shadow: false }), L(OFH, ESCH)],
  hits: [137.05], flash: [], linhas: false,
};
const MC: Pc = { src: "mano-celular-f", px: 520, py: 900, ph: 1080, d: DF };
const tela = (fx: number, fy: number) => ptP(MC, fx, fy);
const Chat: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), msgs: [string, number][] = [["Mamá, soy yo", 138.45], ["Se me rompió el celular", 138.85], ["Lo necesito hoy", 139.25]];
  return (
    <div style={{ width: w, height: h, background: "#efe9df", borderRadius: w * 0.03, overflow: "hidden", fontFamily: "Baloo", fontWeight: 800, color: "#1b1d2a" }}>
      <div style={{ background: "#4a3f78", color: "#fff", fontSize: w * 0.085, padding: `${h * 0.03}px ${w * 0.05}px ${h * 0.018}px`, whiteSpace: "nowrap" }}>Número nuevo</div>
      <div style={{ padding: w * 0.05, display: "flex", flexDirection: "column", gap: h * 0.025, alignItems: "flex-start" }}>
        {msgs.map(([m, t0]) => { const k = outC(clamp((NOW - t0) / 0.18)); return <div key={m} style={{ background: "#fff", borderRadius: w * 0.05, padding: `${w * 0.035}px ${w * 0.05}px ${w * 0.02}px`, fontSize: w * 0.095, lineHeight: 1.08, maxWidth: w * 0.78, opacity: NOW < t0 ? 0 : 1, transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: "0 100%", boxShadow: "0 3px 8px rgba(0,0,0,.2)" }}>{m}</div>; })}
      </div>
    </div>
  );
};
// a tela da peça é furada: o conteúdo entra POR TRÁS da mão (o polegar fica por cima do vidro)
const LT = tela(0.6575, 0.5)[0] - tela(0.3405, 0.5)[0], HT = tela(0.5, 0.4995)[1] - tela(0.5, 0.0505)[1], CT: [number, number] = [tela(0.499, 0)[0], tela(0, 0.2754)[1]];
const naTela = (no: (w: number, h: number) => React.ReactNode, extra = {}) => Hc(HOY, no, CT, DF + 0.004, LT, HT, extra);
const D4b: Shot = {
  a: T11, b: T12, focus: 10, fade: 0.18, desf: () => 0,
  cam: [KV(T11, ver(HOY, [CT[0], 800], DF, 1.06, 0)), KV(139.6, ver(HOY, [CT[0], 770], DF, 1.2, 0), 0, "l"), KV(140.05, ver(HOY, [CT[0], 720], DF, 1.42, 0), 0, "io"), KV(T12, ver(HOY, [CT[0], 720], DF, 1.48, 0), 0, "l")],
  layers: [...fundo(HOY, true), L(HOY, MC, { mv: (t) => ({ rot: 0.5 * Math.sin(t * 2.2) }) }), naTela((a, b) => <Chat w={a} h={b} />, { mv: (t: number) => ({ rot: 0.5 * Math.sin(t * 2.2) }) })],
};

// ---------- D5 · 140,85–147,35 · 238 víctimas; ¿fueron tontos? no ----------
const NOI = CEN("cen-noche"), T13 = 144.75, T14 = 147.35;
const GEN: Record<string, number[][]> = GEN_;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// 237 pessoas em 15 fileiras (com ela, 238): as 8 de gente-lee, espalhadas; atrás menores e mais escuras
const GW = 760, GH = 660, FILAS = 15;
const alt = (k: number) => 58 * (205 / 58) ** (k / (FILAS - 1)); // altura da pessoa na fileira k (0 = fundo)
const GENTE = (() => {
  const inv = Array.from({ length: FILAS }, (_, k) => 1 / alt(k)), tot = inv.reduce((a, b) => a + b, 0), n = inv.map((x) => Math.round((237 * x) / tot));
  n[0] += 237 - n.reduce((a, b) => a + b, 0);
  return n.map((m, k) => Array.from({ length: m }, (_, c) => ({ x: ((c + 0.5 + (k % 2 ? 0.22 : -0.22) + (r01(k * 40 + c, 5) - 0.5) * 0.3) / m) * GW, quem: 1 + ((c * 3 + k * 5 + Math.floor(r01(k * 40 + c, 6) * 2)) % 8), i: k * 40 + c })));
})();
const Gente: React.FC<{ w: number; h: number }> = ({ w }) => {
  const NOW = useNow(), e = w / GW;
  return (
    <div style={{ width: w, height: GH * e, position: "relative" }}>
      {GENTE.map((fila, k) => {
        const H = alt(k), pe = 70 + (GH - 90) * ((H - 58) / (205 - 58)), z = 1 - k / (FILAS - 1);
        const nasce = lin(NOW, 141.45 + 1.9 * z, 141.75 + 1.9 * z);
        return (
          <React.Fragment key={k}>
            {/* o chão escuro da ladeira, para nenhum buraco mostrar os telhados */}
            <div style={{ position: "absolute", left: 0, width: w, top: (pe - H * 0.62) * e, height: (GH + 120 - pe + H * 0.62) * e, opacity: nasce, background: `linear-gradient(rgba(13,14,34,0), rgba(13,14,34,.62) 14%, rgba(13,14,34,.62) calc(100% - ${120 * e}px), rgba(13,14,34,.09) calc(100% - ${62 * e}px), rgba(13,14,34,.015) calc(100% - ${26 * e}px), rgba(13,14,34,0))` }} />
            {fila.map(({ x, quem, i }) => {
              const t0 = 141.45 + 1.9 * z + 0.3 * r01(i, 1), p = outC(clamp((NOW - t0) / 0.22)); if (p <= 0) return null;
              const olha = NOW >= 145.7 + 0.75 * z + 0.12 * r01(i, 7), pulo = olha ? 1 - lin(NOW, 145.7 + 0.75 * z + 0.12 * r01(i, 7), 145.95 + 0.75 * z + 0.12 * r01(i, 7)) : 0;
              const est = olha ? "mira" : "lee", [bw, bh] = GEN[est][quem - 1], ih = H * e * (bh / 460), iw = ih * (bw / bh);
              return (
                <div key={i} style={{ position: "absolute", left: x * e - iw / 2, top: pe * e - ih, width: iw, height: ih, transformOrigin: "50% 100%", transform: `translateY(${(1 - p) * ih * 0.35 - pulo * ih * 0.03}px) scale(${0.75 + 0.25 * p})`, opacity: p }}>
                  <div style={{ position: "absolute", left: "-35%", top: "4%", width: "170%", height: "62%", background: "radial-gradient(closest-side, rgba(205,190,255,.5), rgba(205,190,255,0))", opacity: olha ? 0.55 : 0.85 + 0.15 * Math.sin(NOW * 3 + i) }} />
                  <Img src={img(`gente-${est}-${quem}`)} maxRetries={10} style={{ position: "absolute", width: "100%", height: "100%" }} />
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      {/* o fundo da multidão mergulha na noite */}
      <div style={{ position: "absolute", left: 0, width: w, top: 0, height: "62%", opacity: lin(NOW, 143, 143.7), background: "linear-gradient(rgba(5,14,44,0), rgba(5,14,44,.62) 9%, rgba(5,14,44,0))" }} />
    </div>
  );
};
const LEE: Pc = { src: "hoy-lee-1", px: 512, py: 1385, ph: 500, d: D, base: true };
const D5: Shot = {
  a: T12, b: T13, focus: 10, fade: 0.24, desf: () => 0,
  cam: [KV(T12, ver(NOI, [512, 1090], D, 1.5, 0)), KV(141.5, ver(NOI, [512, 1050], D, 1.42, 0), 0, "l"), KV(143.2, ver(NOI, [512, 806], D, 1.04, 0), 0, "io"), KV(T13, ver(NOI, [512, 804], D, 1.07, 0), 0, "l")],
  layers: [...fundo(NOI), Hc(NOI, (a, b) => <Gente w={a} h={b} />, [512, 1010], D + 0.03, GW, GH),
    sombra(NOI, [512, 1388], 330, {}, 0.8), Gv(NOI, LEE, T12, 1, { swap: troca([143.2, "hoy-lee-2"]) }),
    Hc(NOI, (a, b) => <Contador w={a} h={b} n={238} t0={141.6} t1={143.78} />, [512, 560], DF - 0.3, 560, 330, { from: 142.9 }),
  ],
  hits: [143.78], flash: [], linhas: false,
};
const D5b: Shot = {
  a: T13, b: T14, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T13, ver(NOI, [512, 804], D, 1.07, 0)), KV(146.6, ver(NOI, [512, 900], D, 1.24, 0), 0, "io"), KV(146.85, ver(NOI, [512, 930], D, 1.36, 0), 0, "o"), KV(T14, ver(NOI, [512, 930], D, 1.39, 0), 0, "l")],
  layers: [...fundo(NOI), Hc(NOI, (a, b) => <Gente w={a} h={b} />, [512, 1010], D + 0.03, GW, GH),
    sombra(NOI, [512, 1388], 330, {}, 0.8), Gv(NOI, LEE, T12, 1, { swap: troca([T13, "hoy-lee-2"], [145.05, "hoy-lee-3"], [146.55, "hoy-mira"]) })],
  hits: [146.82], flash: [], linhas: false,
};

// ---------- D6 · 147,35–155,6 · solo quiso cuidar a una niña; va a caer por mamá ----------
const T15 = 151.0, T16 = 153.1, T17 = 155.6;
const JX: [number, number] = [640, 1335], JXH = 570;
const CHA: Pc = { src: "bare-chal", px: 360, py: 1335, ph: 640, d: D, base: true };
const D6: Shot = {
  a: T14, b: T15, focus: 10, fade: 0.26, desf: () => 0,
  cam: [KV(T14, ver(COC, [512, 800], D, 1.03, 0)), KV(148.8, ver(COC, [508, 860], D, 1.1, 0), 0, "l"), KV(149.6, ver(COC, [494, 950], D, 1.25, 0), 0, "io"), KV(T15, ver(COC, [494, 950], D, 1.3, 0), 0, "l")],
  layers: [...fundo(COC), halo(COC, [640, 1000], 560, 940), sombra(COC, [360, 1340], 440), sombra(COC, JX, 270, {}, 0.45),
    Gv(COC, CHA, T14, 1, { shadow: false, swap: troca([149.4, "bare-chal-b"]) }),
    Jul(COC, "jul-triste", JX, JXH, JD, [[T14, "t3"]], { life: 0, to: 149.4 }), Jul(COC, "jul-parada-b", JX, JXH, JD, [[149.4, "t3"]], { life: 0, from: 149.4 }),
    chal(COC, "jul-parada-b", JX, JXH, JD - 0.02, { mv: (t) => { const p = outC(lin(t, 148.55, 149.2)); return { dx: (1 - p) * -150, dy: (1 - p) * -90 - Math.sin(Math.PI * p) * 70, rot: (1 - p) * -22, s: 0.75 + 0.25 * p }; } }),
  ],
  atmos: { poeira: 22, raios: { x: 0.36, ang: 16, forca: 0.55 } },
};
const D6b: Shot = {
  a: T15, b: T16, focus: 10, fade: 0.24, desf: () => 0,
  cam: [KV(T15, ver(HOY, [512, 800], D, 1.06, 0)), KV(152.0, ver(HOY, [500, 820], D, 1.12, 0), 0, "l"), KV(152.5, ver(HOY, [342, 755], D, 1.86, 0), 0, "io"), KV(T16, ver(HOY, [342, 755], D, 1.94, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [FP2[0], FP2[1] - 330], 500, 900, {}, "140,220,255", 0.45), sombra(HOY, [330, 1350], 300), sombra(HOY, FP2, 260, {}, 0.4),
    Gv(HOY, { ...MP, src: "hoy-lee-3" }, T15, 1, { swap: troca([152.34, "hoy-lee-1"]) }), ...hijo(FP2, 660, [[T15, "hijo-c"], [151.75, "hijo-b"]])],
};
const D6c: Shot = {
  a: T16, b: T17, focus: 10, fade: 0.26, desf: () => 0,
  cam: [KV(T16, ver(HOY, [512, 780], D, 1.03, 0)), KV(154.0, ver(HOY, [520, 800], D, 1.12, 0), 0, "l"), KV(154.9, ver(HOY, [MAOH[0] - 30, MAOH[1] + 30], D, 2.35, 0), 0, "io"), KV(T17, ver(HOY, [MAOH[0] - 30, MAOH[1] + 30], D, 2.5, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [FPE[0], FPE[1] - 330], 500, 900, {}, "140,220,255", 0.45), Gv(HOY, MAE, T16, 1, { shadow: false }), sombra(HOY, FPE, 260, {}, 0.4),
    Jul(HOY, "hijo", FPE, FPH, JD, [[T16, "t2"]], { life: 0.3 }), L(HOY, MESAH)],
  atmos: { poeira: 16, raios: { x: 0.36, ang: 16, forca: 0.4 } },
};

// ---------- D7 · 155,6–162,2 · el truco de aquel banco: llama al número de siempre ----------
const BAN = CEN("cen-banco"), T18 = 157.75, T19 = 159.0, T20 = 162.25;
const D7: Shot = {
  a: T17, b: T18, focus: 10, fade: 0.22, desf: () => 0,
  cam: [KV(T17, ver(BAN, [512, 740], D, 1.35, 0)), KV(156.6, ver(BAN, [512, 740], D, 1.42, 0), 0, "l"), KV(157.2, ver(BAN, [555, 765], D, 1.44, 0), 0, "io"), KV(T18, ver(BAN, [560, 765], D, 1.5, 0), 0, "l")],
  layers: [...fundo(BAN), Gv(BAN, { src: "banquero-2", px: 505, py: 1000, ph: 560, d: D, base: true }, T17, 1, { shadow: false, swap: troca([156.7, "banquero-1"]) }),
    L(BAN, { src: "obj-escritorio", px: 512, py: 1405, ph: 440, d: DF, base: true })],
  atmos: { poeira: 14, raios: { x: 0.5, ang: 8, forca: 0.4 } },
};
const D7b: Shot = {
  a: T18, b: T19, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T18, ver(HOY, [512, 790], D, 1.02, 0)), KV(T19, ver(HOY, [490, 790], D, 1.09, 0), 0, "io")],
  layers: [...fundo(HOY), halo(HOY, [FP2[0], FP2[1] - 330], 500, 900, {}, "140,220,255", 0.45), sombra(HOY, [330, 1350], 300), sombra(HOY, FP2, 260, {}, 0.4),
    Gv(HOY, { ...MP, src: "hoy-lee-3" }, T18, 1, {}), ...hijo(FP2, 660, [[T18, "hijo-c"]])],
};
const Contactos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), aper = lin(NOW, 159.99, 160.1), lig = NOW >= 160.98, pul = 1 + 0.03 * Math.sin(NOW * 9);
  const item = (nome: string, sub: string, cor: string, y: number, vivo: boolean) => (
    <div style={{ position: "absolute", left: w * 0.04, right: w * 0.04, top: y, height: h * 0.2, borderRadius: w * 0.05, background: vivo ? "#dff7d2" : "#fff", border: `${w * 0.014}px solid ${vivo ? VERDE : "#ddd6cc"}`, display: "flex", alignItems: "center", gap: w * 0.04, padding: `0 ${w * 0.04}px`, transform: vivo ? `scale(${pul})` : undefined, opacity: vivo || NOW < 159.99 ? 1 : 0.55 }}>
      <div style={{ width: w * 0.17, height: w * 0.17, borderRadius: "50%", background: cor, flexShrink: 0 }} />
      <div style={{ lineHeight: 1.05 }}><div style={{ fontSize: w * 0.12 }}>{nome}</div><div style={{ fontSize: w * 0.072, color: "#5a5666", whiteSpace: "nowrap" }}>{sub}</div></div>
    </div>);
  return (
    <div style={{ width: w, height: h, background: "#efe9df", borderRadius: w * 0.03, overflow: "hidden", position: "relative", fontFamily: "Baloo", fontWeight: 800, color: "#1b1d2a" }}>
      <div style={{ background: "#4a3f78", color: "#fff", fontSize: w * 0.085, padding: `${h * 0.03}px ${w * 0.05}px ${h * 0.018}px` }}>{lig ? "Llamando…" : "Mis contactos"}</div>
      {item("???", "número nuevo", "#b9b2c9", h * 0.17, false)}
      {item("Hijo", "el de siempre", "#2f6b4a", h * 0.42, NOW >= 159.99)}
      <div style={{ position: "absolute", left: w * 0.5 - w * 0.15, top: h * 0.7, width: w * 0.3, height: w * 0.3, borderRadius: "50%", background: VERDE, transform: `scale(${1 - 0.14 * aper + (lig ? 0.1 * Math.abs(Math.sin(NOW * 6)) : 0)})`, boxShadow: `0 0 0 ${w * 0.04 * (lig ? Math.abs(Math.sin(NOW * 6)) : 0)}px rgba(37,180,92,.35)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg viewBox="0 0 24 24" width="58%" height="58%" fill="#fff"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z" /></svg></div>
    </div>
  );
};
const D7c: Shot = {
  a: T19, b: T20, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T19, ver(HOY, [CT[0], 820], DF, 1.02, 0)), KV(159.85, ver(HOY, [CT[0], 780], DF, 1.12, 0), 0, "l"), KV(160.3, ver(HOY, [CT[0], 690], DF, 1.42, 0), 0, "io"), KV(T20, ver(HOY, [CT[0], 692], DF, 1.5, 0), 0, "l")],
  layers: [...fundo(HOY, true), L(HOY, MC, { mv: (t) => ({ rot: 0.5 * Math.sin(t * 2.2) }) }), naTela((a, b) => <Contactos w={a} h={b} />, { mv: (t: number) => ({ rot: 0.5 * Math.sin(t * 2.2) }) }),
    Hc(HOY, (a, b) => <Xis w={a} h={b} t0={160.2} />, [CT[0] - LT * 0.355, CT[1] - HT * 0.23], DF - 0.02, 92, 92)],
};

// ---------- D8 · 162,25–173 · la llamada; y el cuadro 0 otra vez ----------
const TAL = CEN("cen-taller"), T21 = 165.22, T22 = 168.2, FQ = q(FIM_Q - 12);
const ML: Pc = { src: "hoy-llama-1", px: 400, py: 1440, ph: 850, d: DF, base: true };
const F3: [number, number] = [735, 1345];
const Ondas: React.FC<{ w: number; h: number; ts: [number, number][] }> = ({ w, h, ts }) => { // o tom da ligação: anéis que saem do telefone
  const NOW = useNow(), v = ts.find(([a, b]) => NOW >= a && NOW <= b + 0.3); if (!v) return null;
  return <svg width={w} height={h} style={{ overflow: "visible" }}>{[0, 1, 2].map((i) => { const u = ((NOW - v[0]) * 1.5 + i / 3) % 1; return <circle key={i} cx={w / 2} cy={h / 2} r={w * 0.12 + w * 0.38 * u} fill="none" stroke="#fff" strokeWidth={w * 0.022} opacity={(1 - u) * 0.95 * (1 - lin(NOW, v[1], v[1] + 0.3))} />; })}</svg>;
};
const OUV = ptP(ML, 0.27, 0.36);
const D8: Shot = {
  a: T20, b: T21, focus: 10, fade: 0.22, desf: () => 0,
  cam: [KV(T20, ver(HOY, [500, 830], D, 1.08, 0)), KV(163.6, ver(HOY, [500, 820], D, 1.14, 0), 0, "l"), KV(164.2, ver(HOY, [505, 815], DF, 1.2, 0), 0, "io"), KV(T21, ver(HOY, [510, 812], DF, 1.27, 0), 0, "l")],
  layers: [...fundo(HOY), halo(HOY, [F3[0], F3[1] - 330], 480, 900, {}, "140,220,255", 0.45), sombra(HOY, F3, 260, {}, 0.35),
    ...hijo(F3, 650, [[T20, "hijo-b"], [164.02, "hijo-c"]]), Gv(HOY, ML, T20, 1, { shadow: false }),
    Hc(HOY, (a, b) => <Ondas w={a} h={b} ts={[[162.27, 163.27], [164.02, 165.02]]} />, OUV, DF - 0.05, 420, 420)],
};
const HL: Pc = { src: "hijo-llama-1", px: 512, py: 1310, ph: 800, d: D, base: true };
const D8b: Shot = {
  a: T21, b: T22, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T21, ver(TAL, [512, 850], D, 1.05, 0)), KV(166.3, ver(TAL, [512, 840], D, 1.1, 0), 0, "l"), KV(166.55, ver(TAL, [500, 760], D, 1.36, 0), 0, "io"), KV(T22, ver(TAL, [500, 755], D, 1.46, 0), 0, "l")],
  layers: [...fundo(TAL), Gv(TAL, HL, T21, 1, { shadow: false, swap: troca([166.36, "hijo-llama-2-b"], [167.0, "hijo-llama-2"], [167.34, "hijo-llama-2-b"], [168.05, "hijo-llama-2"]) })],
  atmos: { poeira: 26, raios: { x: 0.3, ang: 18, forca: 0.55 } },
};
const PF = iris(HOY, [512, 768], DF - 0.7, 1230, 172.9, FQ, COC, <><CartaDentro /><Dentro ps={[BARE]} /><JulImg nome="jul-mano" pe={JPE} ph={JPH} ps={[[0, "t3"]]} /><Dentro ps={[MANO0, MESA]} /></>);
const D8c: Shot = {
  a: T22, b: FQ, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T22, ver(HOY, [470, 820], D, 1.1, 0)), KV(169.9, ver(HOY, [470, 810], D, 1.18, 0), 0, "l"), KV(170.9, ver(HOY, [415, 785], DF, 1.42, 0), 0, "io"), KV(172.7, ver(HOY, [415, 780], DF, 1.53, 0), 0, "l"), KV(173.15, Z0, 0, "io")],
  layers: [...fundo(HOY), halo(HOY, [F3[0], F3[1] - 330], 480, 900, { mv: some(168.9, 1.2) }, "140,220,255", 0.45), sombra(HOY, F3, 260, { mv: some(168.9, 1) }, 0.35),
    Jul(HOY, "hijo-c", F3, 650, JD, [[T22, "t2"], [168.75, "borra", 1.35]], { life: 0.3 }),
    Gv(HOY, { ...ML, src: "hoy-llama-3" }, T22, 1, { shadow: false, swap: troca([169.75, "hoy-llama-1"], [170.95, "hoy-llama-2"]) }), PF.layer],
  atmos: { poeira: 18, raios: { x: 0.36, ang: 16, forca: 0.45 }, de: 169 },
};
const LAZO: Shot = { a: FQ, b: FIM + 1, fade: 0, focus: 10, clock: () => 0, desf: () => 0, layers: hoy0(), cam: [KV(q(FIM_Q - 13), Z0)] };

export const SHOTS_D: Shot[] = [D1, D1b, D2, D3, D3b, P1a, P1b, P2a, P2b, P3a, P3b, D4, D4b, D5, D5b, D6, D6b, D6c, D7, D7b, D7c, D8, D8b, D8c, LAZO];
export const SHOTS = SHOTS_D;
export const CARTOES_D: Cartao[] = [];
export const ROTULOS_D: Rotulo[] = [
  { a: 116.95, b: 118.4, txt: "NO LA SOLTÓ", cor: "branco" },
  { a: 118.65, b: 119.55, txt: "UN AÑO DESPUÉS", cor: "branco" },
  { a: 119.9, b: 120.6, txt: "CARTA REAL · 1911" },
  { a: 120.9, b: 122.15, txt: "30 AÑOS DESPUÉS", cor: "branco" },
  { a: 126.4, b: 127.5, txt: "1910", cor: "branco" },
  { a: 128.55, b: 129.7, txt: "1910", cor: "branco" },
  { a: 129.9, b: 130.95, txt: "HOY", cor: "ouro" },
  { a: 131.1, b: 131.95, txt: "1910", cor: "branco" },
  { a: 132.1, b: 133.8, txt: "HOY", cor: "ouro" },
  { a: 133.95, b: 135.15, txt: "1910", cor: "branco" },
  { a: 135.3, b: 136.85, txt: "HOY", cor: "ouro" },
  { a: 137.05, b: 138.25, txt: "FELICIDADES", cor: "ouro", grande: true },
  { a: 141.05, b: 144.6, txt: "ESPAÑA · 2024", cor: "branco" },
  { a: 146.82, b: 147.3, txt: "NO", cor: "ouro", grande: true },
  { a: 147.6, b: 149.2, txt: "LA SEÑORA BARE", cor: "branco" },
  { a: 151.2, b: 153.0, txt: "TU MAMÁ", cor: "ouro" },
  { a: 155.8, b: 158.9, txt: "EL TRUCO DEL BANCO", cor: "verde" },
  { a: 160.05, b: 162.1, txt: "EL NÚMERO DE SIEMPRE", cor: "verde" },
];
