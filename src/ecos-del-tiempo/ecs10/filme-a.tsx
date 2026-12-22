// ECS10, capítulo A (0–29,67 s): o quadro 0 e a menina que se desfaz na carta; a mesma mãe hoje; «el estafador eres tú»; o oceano;
// o 1º problema; e o nascimento de Julia, desenhada à pena dentro da cozinha (o plano impossível).
import "./medidas";
import React from "react";
import type { Layer, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { aparece, Hc, KV, L, mvs, ptP, surge, ver, voa } from "./pecas";
import type { Pc } from "./pecas";
import { Balao, CEN, CH, D, DF, Dentro, Folha, fundo, Gv, Hilos, iris, Letra, mergulho, Sello, some, sombra, troca, vis } from "./comum";
import { carta0, CARTA0, COC, ESCR, EST, FPE, FPH, halo, HOY, JD, JPE, MAE, MESAH, mesa1910, OFI, prova } from "./quadro0"; import { mano0 } from "./quadro0";
import { desenho, Jul, ptJ } from "./tinta";
import { OURO, q, T_B, U, VERDE } from "./tempos";
import { lin, useNow, Wc } from "../vertical/camadas";
import { F, outC } from "../vertical/kit";

const Z0: [number, number, number] = [0, 0, 0];

// ela sorri para a menina; a menina olha para nós, séria, e se apaga
const olha0 = desenho("jul-mano", [[-1, "t3"]]), olha1 = desenho("jul-mano-b", [[0, "t3"], [2.02, "borra", 0.72]]);
// ---------- A1 · 0–6,5 · ela segura a mão da menina; a menina vira linha solta; a linha vira a carta ----------
const A1: Shot = {
  a: 0, b: 6.5, focus: 10, fade: 0,
  cam: [KV(0, Z0), KV(0.35, Z0), KV(1.0, ver(COC, [528, 915], D, 1.12, 30), 0, "io"), KV(1.95, ver(COC, [545, 905], D, 1.16, 20), 0, "io"), KV(2.75, ver(COC, [520, 900], D, 1.13, 0), 0, "io"),
    KV(3.5, ver(COC, [560, 895], D, 1.2, 0), 0, "io"), KV(4.35, ver(COC, [640, 850], DF, 1.3, 30), 1.2, "io"), KV(5.5, ver(COC, [650, 860], DF, 1.38, 20), 0.6, "l"), KV(6.35, Z0, 0, "io")],
  layers: [...fundo(COC), carta0({ to: 3.12 }),
    ...mesa1910(0, troca([0.5, "bare-mesa-c"], [2.36, "bare-mesa-b"], [4.2, "bare-mesa-c"], [5.7, "bare-mesa"]), undefined, { seq: (t) => (t < 0.97 ? olha0(t) : olha1(t).replace("-nace-", "-va-")) }), mano0(1.72, { to: 2.4 }),
    prova(COC, "bare-4", [672, 925], 630, DF - 0.05, { from: 3.12, mv: (t) => { const k = 1 - outC(lin(t, 3.12, 3.6)); return { dx: k * (CARTA0.p[0] - 672) * 1.5625, dy: k * (CARTA0.p[1] - 925) * 1.5625, s: 1 + k * (CARTA0.ph / 630 - 1), rot: 3 + k * (CARTA0.rot - 3) }; } }),
  ],
  hits: [2.45], flash: [], linhas: false,
  atmos: { poeira: 16, raios: { x: 0.36, ang: 16, forca: 0.42 } },
};

// ---------- A2 · 6,5–11,17 · a mesma mãe, a mesma pose, hoje: a carta é o telefone, e dele sai «o filho» ----------
const FONE: Pc = { src: "obj-telefono", px: 672, py: 925, ph: 600, d: DF - 0.05, rot: 3 };
const TELA = ptP(MAE, 0.27, 0.55); // o telefone na mão esquerda dela
const T3 = q(335);                  // 11,17: do outro lado da carta
const P3 = iris(HOY, TELA, DF - 0.3, 60, 10.42, T3 - U, OFI, <Dentro ps={[EST, ESCR]} />);
const A2: Shot = {
  a: 6.5, b: T3, focus: 10, limpa: 0.8,
  cam: [KV(6.5, Z0), KV(7.2, Z0), KV(8.1, ver(HOY, [640, 880], DF, 1.38, 20), 0, "io"), KV(8.6, ver(HOY, [640, 880], DF, 1.42, 20), 0, "l"), KV(9.25, Z0, 0, "io"), KV(10.1, ver(HOY, [512, 775], D, 1.05, 0), 0, "l"),
    ...mergulho(10.2, T3 - U, ver(HOY, [505, 780], D, 1.06, 0), P3)],
  layers: [...fundo(HOY),
    Gv(HOY, MAE, 6.5, 1, { shadow: false }),
    halo(HOY, [FPE[0], FPE[1] - 330], 520, 900, { mv: aparece(8.5, 0.5) }, "140,220,255", 0.55),
    sombra(HOY, FPE, 260, { mv: aparece(8.9, 0.6) }, 0.35),
    Jul(HOY, "hijo", FPE, FPH, JD, [[8.42, "nace", 1.15], [9.57, "t2"]], { life: 0.3 }),
    L(HOY, MESAH),
    L(HOY, FONE, { mv: some(8.42, 0.4) }),
    Hc(HOY, (a, b) => <div style={{ width: a, height: b, background: "#4a3f78", color: "#fff", fontFamily: "Baloo", fontWeight: 800, fontSize: b * 0.5, borderRadius: `${b * 0.42}px ${b * 0.42}px 0 0`, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>Número nuevo</div>, [685, 684], DF - 0.06, 246, 70, { mv: mvs(() => ({ rot: 3 }), some(8.42, 0.4)) }),
    Hc(HOY, (a, b) => <Balao w={a} h={b} txt={"Hola, mamá"} t0={7.75} dig={0.7} fs={b * 0.36} />, [682, 850], DF - 0.08, 236, 92, { mv: some(8.42, 0.3) }),
    P3.layer,
  ],
  atmos: { poeira: 10, raios: { x: 0.36, ang: 16, forca: 0.3 } },
};

// ---------- A3 · 11,17–14,6 · del otro lado: el estafador eres tú ----------
const T4 = 14.62;
const A3: Shot = {
  a: T3, b: T4, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T3, Z0), KV(11.6, Z0), KV(12.7, ver(OFI, [450, 880], D, 1.35, 30), -1, "io"), KV(13.3, ver(OFI, [470, 840], D, 1.42, 20), -0.5, "l"), KV(13.95, ver(OFI, [500, 760], D, 1.75, -40), 0, "o"), KV(14.12, ver(OFI, [500, 760], D, 1.95, -40), 0, "o"), KV(14.62, ver(OFI, [500, 760], D, 2.02, -40), 0, "l")],
  layers: [...fundo(OFI),
    Gv(OFI, EST, T3, 2, { shadow: false, swap: troca([12.0, "est-escribe-b"], [12.55, "est-escribe"], [12.95, "est-escribe-b"], [13.36, "est-mira"], [14.2, "est-mira-b"]) }),
    L(OFI, ESCR),
  ],
  hits: [14.12], atmos: { poeira: 14, raios: { x: 0.3, ang: 14, cor: "rgba(150,190,255,.5)", forca: 0.4 }, de: T3 },
};

// ---------- A4 · 14,6–18,35 · a carta cruza o oceano e cai num povoado mineiro ----------
const MAPA = CEN("cen-mapa"), PUE = CEN("cen-pueblo");
const ESP: [number, number] = [780, 660], EUA: [number, number] = [335, 440];
const arco = (u: number): [number, number] => { const m: [number, number] = [560, 380], a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u; return [a * ESP[0] + b * m[0] + c * EUA[0], a * ESP[1] + b * m[1] + c * EUA[1]]; };
const DM = CH - 0.4, kM = 1.5625;
const Rota: React.FC<{ w: number; h: number; t0: number; t1: number; cor: string }> = ({ w, h, t0, t1, cor }) => {
  const p = lin(useNow(), t0, t1), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2;
  const pts = Array.from({ length: 41 }, (_, i) => arco((i / 40) * e)).map(([x, y]) => `${(x / 1024) * w},${(y / 1536) * h}`).join(" ");
  return <svg width={w} height={h} style={{ overflow: "visible" }}><polyline points={pts} fill="none" stroke={cor} strokeWidth={13} strokeLinecap="round" strokeDasharray="4 30" /></svg>;
};
const T4b = 16.55, T5 = q(551); // 18,37
const P4 = iris(MAPA, EUA, DM - 0.1, 90, 15.62, T4b - U, PUE);
const vooSobre = (t: number) => { const p = lin(t, 14.72, 15.72), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, [x, y] = arco(e); return { dx: (x - ESP[0]) * kM, dy: (y - ESP[1]) * kM, rot: -22 + 34 * e, s: 1 + 0.5 * Math.sin(Math.PI * e), o: 1 - lin(t, 15.72, 15.85) }; };
const A4: Shot = {
  a: T4, b: T4b, focus: 10, fade: 0.24, desf: () => 0,
  cam: [KV(T4, ver(MAPA, [700, 640], DM, 1.45)), KV(15.0, ver(MAPA, [660, 600], DM, 1.45), 0, "i"), KV(15.72, ver(MAPA, [420, 500], DM, 1.35), 0, "io"), ...mergulho(15.8, T4b - U, ver(MAPA, [400, 490], DM, 1.36), P4)],
  layers: [...fundo(MAPA),
    Hc(MAPA, (a, b) => <Rota w={a} h={b} t0={14.72} t1={15.72} cor="#d62a2a" />, [512, 768], DM + 0.05, 1024, 1536),
    L(MAPA, { src: "obj-sobre", px: ESP[0], py: ESP[1], ph: 110, d: DM }, { mv: vooSobre }),
    P4.layer,
  ],
};
const CASA: [number, number] = [802, 1165];
const COR: Pc = { src: "bare-cortina-1", px: 420, py: 1320, ph: 700, d: D, base: true };
const P5 = iris(PUE, CASA, CH - 0.1, 70, 17.5, T5 - U, COC, <Dentro ps={[{ ...COR, src: "bare-lee" }]} />);
const A4b: Shot = {
  a: T4b, b: T5, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T4b, Z0), KV(16.75, Z0), KV(17.45, ver(PUE, [640, 1050], CH, 1.7), 0, "io"), ...mergulho(17.5, T5 - U, ver(PUE, [650, 1055], CH, 1.72), P5)],
  layers: [...fundo(PUE), P5.layer],
  atmos: { poeira: 12, de: T4b },
};

// ---------- A5 · 18,37–21,2 · 1º problema: não vai te contestar ----------
const T6 = 21.1;
const LEE: Pc = { ...COR, src: "bare-lee" };
const A5: Shot = {
  a: T5, b: T6, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T5, Z0), KV(18.6, Z0), KV(19.35, ver(COC, [470, 860], D, 1.62, 0), 0, "io"), KV(20.2, ver(COC, [470, 870], D, 1.68, 0), 0.8, "l"), KV(21.1, ver(COC, [600, 950], D, 1.35, 0), 0, "io")],
  layers: [...fundo(COC), sombra(COC, [420, 1320], 300),
    Gv(COC, LEE, T5, 3, { ...vis(T5, 19.3) }),
    Gv(COC, { ...LEE, src: "bare-lee-b" }, T5, 3, { ...vis(19.3, 20.35) }),
    // desiste: a carta vai para o prato em cima da mesa
    Gv(COC, { ...LEE, src: "bare-parada-b", ph: 690 }, T5, 3, { from: 20.35 }),
    L(COC, { src: "obj-mesa", px: 850, py: 1420, ph: 330, d: DF - 0.2, base: true }),
    L(COC, { src: "obj-sobre", px: 640, py: 1100, ph: 88, d: DF - 0.22, rot: -8 }, { mv: voa(20.3, 20.62, -240, -330, -70) }),
  ],
  atmos: { poeira: 14, raios: { x: 0.36, ang: 16, forca: 0.4 }, de: T5 },
};

// ---------- A6 · 21,1–22,86 · «soy tu familia», escrito à pena ----------
const TEL = CEN("cen-tela"), T7 = 22.86;
const A6: Shot = {
  a: T6, b: T7, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T6, ver(TEL, [470, 670], DF, 1.16), -3), KV(22.5, ver(TEL, [546, 770], DF, 1.05), -1, "io"), KV(T7, ver(TEL, [546, 775], DF, 1.08), -1, "l")],
  layers: [...fundo(TEL),
    Hc(TEL, (a, b) => <Folha w={a} h={b}>
      <Letra txt="soy tu" t0={21.36} t1={21.75} x={a * 0.12} y={b * 0.2} fs={a * 0.27} pena={a * 0.95} />
      <Letra txt="familia" t0={21.85} t1={22.4} x={a * 0.12} y={b * 0.42} fs={a * 0.3} pena={a * 0.95} />
    </Folha>, [512, 800], DF, 660, 900, { mv: () => ({ rot: -2 }) }),
  ],
};

// ---------- A7 · 22,86–29,67 · o plano impossível: a pena desenha Julia dentro da cozinha ----------
const JP: [number, number] = [668, 1330], JH = 640, NA = 22.98, NB = 24.7;
// a pena corre pelo contorno, da cabeça aos pés, com o vaivém de quem hachura
const PEN0: [number, number] = [668, 700];
const caneta = (t: number) => {
  const p = lin(t, NA, NB), ida = outC(lin(t, 22.86, NA + 0.1)), sai = lin(t, NB, NB + 0.35), y = p * 610;
  const amp = 120 * Math.sin(Math.PI * Math.min(1, p * 1.15 + 0.12));
  return { dx: (Math.sin(t * 15) * amp + (1 - ida) * 500 + sai * 420) * kM, dy: (y + 14 * Math.sin(t * 31) + (1 - ida) * 260 + sai * 300) * kM, rot: 5 * Math.sin(t * 15 + 0.6), o: 1 - lin(t, NB + 0.2, NB + 0.35) };
};
const PENA: Pc = { src: "mano-pluma", px: PEN0[0] + 0.49 * 0.93 * 560, py: PEN0[1] + 0.48 * 560, ph: 560, d: DF - 0.6 };
const VE: Pc = { src: "bare-parada", px: 330, py: 1325, ph: 720, d: D, base: true };
const SILLA: Pc = { src: "bare-silla", px: 420, py: 1330, ph: 690, d: D, base: true };
const ASS = ptP(SILLA, 0.86, 0.71);
const JS = 540, JSP: [number, number] = [ASS[0] + 14, 1345];
// nome, escola e letra: escritos ao lado dela e, em «mentira», sugados para dentro dela
const escrita = (txt: string, t0: number, t1: number, [x, y]: [number, number], fs: number, rot = -4) =>
  Hc(COC, (a, b) => <div style={{ width: a, height: b, position: "relative", display: "flex", justifyContent: "center", textShadow: "0 0 14px rgba(255,246,220,.95), 0 0 30px rgba(255,246,220,.8)" }}><div style={{ position: "relative", height: b }}><span style={{ visibility: "hidden", fontFamily: "Caveat", fontWeight: 700, fontSize: b * 0.8, whiteSpace: "nowrap" }}>{txt}</span><Letra txt={txt} t0={t0} t1={t1} x={0} y={b * 0.1} fs={b * 0.8} rot={rot} /></div></div>, [x, y], DF - 0.1, 260, fs, {
    mv: (t) => { const p = lin(t, 27.2, 27.62) ** 2; return { dx: (JP[0] - x) * kM * p, dy: (JP[1] - 400 - y) * kM * p, rot: p * 40, s: 1 - 0.8 * p, o: 1 - lin(t, 27.5, 27.64) }; } });
const A7: Shot = {
  a: T7, b: T_B, focus: 10, fade: 0.22, desf: () => 0,
  cam: [KV(T7, ver(COC, [545, 890], D, 1.1, 0), 1.2), KV(24.0, ver(COC, [540, 960], D, 1.16, 0), 0.4, "io"), KV(24.8, ver(COC, [512, 900], D, 1.06), 0, "io"), KV(25.3, ver(COC, [750, 900], D, 1.3, 0), -0.6, "io"), KV(26.95, ver(COC, [752, 890], D, 1.33, 0), -0.8, "l"),
    KV(27.55, ver(COC, [520, 900], D, 1.08), 0, "io"), KV(28.4, ver(COC, [560, 960], D, 1.25), 0, "io"), KV(T_B, ver(COC, [600, 960], D, 1.42), 0.5, "l")],
  layers: [...fundo(COC),
    halo(COC, [JP[0], JP[1] - 330], 540, 980, { mv: mvs(aparece(T7, 0.4), some(27.35, 0.5)) }),
    sombra(COC, [330, 1325], 300, { to: 27.3 }), sombra(COC, JP, 260, { mv: aparece(24.4, 0.4), to: 27.5 }, 0.25),
    // ela vê a menina aparecer: espanto, ternura, e vai buscar uma cadeira
    Gv(COC, VE, T7, 1, { ...vis(T7, 27.3), swap: troca([23.55, "bare-sorpresa"], [24.75, "bare-parada"], [26.1, "bare-parada-b"]) }),
    Jul(COC, "jul-parada", JP, JH, JD, [[NA, "nace", NB - NA], [NB, "t1"], [27.05, "t2"], [27.62, "borra", 0.3]], { to: 27.95 }),
    L(COC, PENA, { mv: caneta }),
    halo(COC, [885, 860], 330, 560, { mv: mvs(aparece(24.9, 0.4), some(27.5, 0.3)) }, "255,246,220", 0.5),
    escrita("Julia", 25.0, 25.45, [868, 715], 150),
    escrita("su escuela", 25.6, 26.05, [866, 855], 68, 3),
    escrita("su letra", 26.4, 26.9, [872, 960], 84, -3),
    // a cadeira
    sombra(COC, [420, 1330], 420, { mv: aparece(27.3, 0.2) }),
    Gv(COC, SILLA, 27.3, 1, { from: 27.3, mv: (t) => ({ dx: -(1 - outC(lin(t, 27.3, 27.75))) * 420 }) }),
    Jul(COC, "jul-sentada", JSP, JS, JD - 0.05, [[27.95, "t2"]], { mv: (t) => ({ dy: -(1 - outC(lin(t, 27.95, 28.2))) * 60, o: lin(t, 27.95, 28.1) }) }),
    Hc(COC, (a, b) => <Sello w={a} h={b} txt="RESUELTO" from={29.05} cor={VERDE} rot={-9} />, [655, 655], DF - 0.5, 330, 104),
  ],
  hits: [27.69, 29.05], flash: [], linhas: false,
  atmos: { poeira: 20, raios: { x: 0.36, ang: 16, forca: 0.45 } },
};

export const SHOTS_A: Shot[] = [A1, A2, A3, A4, A4b, A5, A6, A7];
export const SHOTS = SHOTS_A;
export const CARTOES_A: Cartao[] = [];
export const ROTULOS_A: Rotulo[] = [
  { a: 4.82, b: 6.3, txt: "CARTA REAL · 1910" },
  { a: 7.05, b: 9.5, txt: "LA MISMA CARTA", cor: "branco" },
  { a: 9.6, b: 10.2, txt: "HOY", cor: "ouro" },
  { a: 11.5, b: 13.2, txt: "RECREACIÓN", cor: "cinza" },
  { a: 13.36, b: 14.66, txt: "EL ESTAFADOR ERES TÚ", cor: "ouro" },
  { a: 14.95, b: 17.3, txt: "ELLA · 1910", cor: "branco" },
  { a: 18.42, b: 21.0, txt: "PROBLEMA 1" },
  { a: 23.7, b: 27.0, txt: "LE INVENTAS A JULIA", cor: "branco" },
];
