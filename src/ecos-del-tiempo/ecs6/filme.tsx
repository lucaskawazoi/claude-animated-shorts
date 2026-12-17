// ECS6 «La abrían para que vieras que estaba vacía. Adentro iba un hombre» (El Turco) — Short em pé, 1080×1920, 62,97 s:
// o filme inteiro, preso às palavras de palavras.json (roteiro travado de 17/12, 15 falas). Planos e costuras:
//   ESC0 palco à luz de vela (0–7,87): quadro 0 = último quadro (laço); «Adentro» raio-X com o homem; «muñeco» o rosto;
//        «turco» a cabeça gira; «caja» empurrão no tabuleiro → dissolução em movimento
//   TAB  close do tabuleiro (7,87–11,57): a mão de madeira desce e pousa o cavalo em «movía»; sobe aos adversários, um por vez
//   PAL  palácio, 1809 (11,57–15,73): Napoleão trapaceia 1 · 2 · 3; RETRATO REAL · 1812 só junto dele → CORTE SECO em «pasó»
//   PAL2 (15,73–18,93): o Turco de frente varre o tabuleiro, as peças voam; «deshizo» → Napoleão recua; o cavalo cruza a lente
//   ESC1 palco de frente (18,93–23,57): o dono abre a porta 1 em «Una» e a 2 em «una»; GRABADO REAL · 1783 → mergulho nas engrenagens
//   ENG  engrenagens (23,57–26,63): a vela passa atrás, a luz atravessa
//   RX   o caixote em corte, raio-X (26,63–34): portas 1 · 2 · 3 acendem uma de cada vez; o homem desliza um passo antes
//   REG  régua (34–39,6): 1,80 m × caixa da altura de uma mesa; ele se dobra e entra → mergulho no vão do caixote
//   TEJ  quintal de tijolo, calor (39,6–45,47): o dono levanta a tampa; os rapazes no telhado; sai um homem
//   CHI  o rapaz (45,47–46,3) → mergulho no olho
//   TAQ  bilheteria (46,3–53,07): o jornal real de 1827 com o traço vermelho; a fila paga; 1827 → 1837 +10 AÑOS → mergulho na porta
//   MOS  o tabuleiro em silêncio (53,07–55,97): o mosquito pousa na mão de madeira; levanta voo contra a lente
//   HAB  Havana, 1838 (55,97–58,87): o homem de febre; a vela se apaga em «murió»
//   FIN  palco vazio (58,87–62,93): a plateia vai embora; o dono volta com a vela, abre as portas; o raio-X mostra a caixa VAZIA;
//        mergulho na portinha → o quadro 0 (laço); LAZ = o quadro 0 congelado
import "./medidas";
import React from "react";
import type { Layer, Mv } from "../vertical/motor";
import type { Shot } from "./motor";
import { mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, janelaL, Fundo, Stamp } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, surge, anda, PecaImg, Rotulo } from "./pecas";
import type { Pc } from "./pecas";
import { Glow, RaioX, TurcoP, Corte, Grande, Marcador, Anos, Jornal, Traco, io, Placa, Leque, Reflexo, Lupa } from "./pecas6";
import type { Faixas } from "./pecas6";
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
const U = 1 / 30, q = (f: number) => f / 30;
export const FIM = q(1889); // fim da última palavra («vacía.» 62,357) + 0,6 s
const T_TAB = q(236), T_PAL = q(347), T_PAL2 = q(472), T_ESC1 = q(568), T_ENG = q(707), T_RX = q(799), T_REG = q(1020), T_TEJ = q(1188),
  T_CHI = q(1380), T_TAQ = q(1389), T_MOS = q(1592), T_HAB = q(1679), T_FIN = q(1766), T_LAZ = q(1888); // T_LAZ exato: FIM − U em ponto flutuante dava 1e-14 a mais e o quadro 1888 ficava sem o LAZ

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
const ESC = cena("cen-escenario", [40, 37.34, 31.13, 12.07, 6], 1024, 1536);
const TAB = cena("cen-tablero", [40, 37.28, 19.94, 8.38, 6], 1024, 1536);
const PAL = cena("cen-palacio", [40, 37.66, 27.99, 13.73, 6], 1024, 1536);
const TEJ = cena("cen-tejados", [40, 17.31, 10.79, 8.92, 6], 1024, 1536);
const TAQ = cena("cen-taquilla", [40, 31.71, 17.99, 11.96, 6], 1024, 1536);
const HAB = cena("cen-habana", [40, 30.26, 19.34, 13.19, 6], 1024, 1536);

// portal em pé (9:16) pendurado na cena host, com o que está dentro da cena seguinte desenhado em px da pintura dela
const portalF = (host: Cena, [px, py]: V2, d: number, ph: number, nx: Cena, dentro: React.ReactNode, o: Partial<Layer> = {}) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host);
  return { layer: janelaL(nx, [], xw, yw, d, hp, 9 / 16, { moldura: "nenhuma", dentro, ...o }), alvo: [xw, yw] as V2, hp, d };
};
const glowL = (c: Cena, p: V2, d: number, s: number, o: { cor?: string; a?: number; fl?: [number, number] }, extra: Partial<Layer> = {}) =>
  Hc(c, (w, h) => <Glow w={w} h={h} {...o} />, p, d, s, s, extra);
const texto = (c: Cena, t: string, p: V2, d: number, pw: number, ph: number, from: number, extra: Partial<Layer> = {}, cor?: string, faixa?: boolean) =>
  Hc(c, (w, h) => <Grande w={w} h={h} t={t} from={from} cor={cor} faixa={faixa} />, p, d, pw, ph, { from, ...extra });
// sombra no pé (a mesma do motor) e brilho, para desenhar dentro de um portal
const Sombra: React.FC<{ p: Pc }> = ({ p }) => <div style={{ position: "absolute", left: p.px - p.ph * 0.21, top: p.py - p.ph * 0.03, width: p.ph * 0.42,
  height: p.ph * 0.05, background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />;
const GlowFoto: React.FC<{ p: V2; s: number; cor?: string; a?: number }> = ({ p, s, cor, a }) =>
  <div style={{ position: "absolute", left: p[0] - s / 2, top: p[1] - s / 2 }}><Glow w={s} h={s} cor={cor} a={a} /></div>;
const balanco = (t: number): Mv => ({ rot: 0.9 * Math.sin(t * 2.6), s: 1 + 0.008 * Math.sin(t * 5.2) }); // zero em t = 0 (laço)

// =====================================================================================================================
// ESC0 · 0 → 7,87 · «Abrían esta máquina de ajedrez para que vieras que estaba vacía. Adentro iba un hombre. Un muñeco
// vestido de turco, sentado sobre una caja,» Quadro 0 = último quadro: a frase grande no alto (index.tsx), o Turco com as
// portinhas abertas, o dono com a vela atrás, a plateia de costas. «Adentro» (3,15) raio-X: o homem dobrado lá dentro.
// =====================================================================================================================
const TU0: Pc = { src: "turco-abierto", px: 480, py: 880, ph: 400, d: 30.5 };
const DV0: Pc = { src: "dueno-vela", px: 660, py: 872, ph: 440, d: 31 };
const PUB: Pc = { src: "publico-siluetas", px: 512, py: 1300, ph: 200, d: 5.5 };
const GEAR: V2 = [449, 742], FLAMA: V2 = [556, 480], VAO: V2 = [533, 744], CAIXA: V2 = [480, 765];
const esc0Layers = (): Layer[] => [FONT, ...nitido(fatias(ESC)),
  Gente(ESC, DV0, { life: 0, mv: balanco }),
  glowL(ESC, FLAMA, 30.9, 120, { cor: "255,214,150", a: 0.7, fl: [0.4, 7.8] }),
  Gente(ESC, TU0, { life: 0, swap: [[4.95, "turco-cerrado.png"], [6.3, "turco-gira.png"]] }),
  glowL(ESC, GEAR, 30.3, 150, { a: 0.55, fl: [0.4, 4.9] }, { to: 5.2, mv: aparece(-1, 0.01, 4.85, 0.3) }),
  Hc(ESC, (w, h) => <RaioX w={w} h={h} s="corte-hombre" t0={3.15} />, CAIXA, 30.2, 262, 179, { from: 3.12, to: 5.0, mv: aparece(3.12, 0.04, 4.72, 0.22) }),
  L(ESC, PUB)];
const sESC0: Shot = { a: 0, b: T_TAB, fade: 0, hits: [4.11], flash: [4.11], focus: 30.5, layers: esc0Layers(),
  cam: [KV(0, [0, 0, 0]), KV(2.95, ver(ESC, [480, 720], 30.5, 1.22), 0, "io"), KV(3.6, ver(ESC, [480, 815], 30.5, 2.5), 0, "o"),
    KV(4.75, ver(ESC, [480, 815], 30.5, 2.55), 0, "l"), KV(5.75, ver(ESC, [455, 575], 30.5, 2.4), 0, "io"),
    KV(6.75, ver(ESC, [455, 560], 30.5, 3.0), 0, "o"), KV(7.45, ver(ESC, [480, 700], 30.5, 2.3), 0, "io"),
    KV(T_TAB + 0.2, ver(ESC, [485, 672], 30.5, 4.0), 0, "i")] };
// o quadro 0 dentro da portinha (mergulho final): pintura e peças nas posições de t = 0
const Esc0NaFoto: React.FC = () => <>
  <Sombra p={DV0} /><PecaImg p={{ ...DV0, base: true }} />
  <GlowFoto p={FLAMA} s={120} cor="255,214,150" a={0.7} />
  <Sombra p={TU0} /><PecaImg p={{ ...TU0, base: true }} />
  <GlowFoto p={GEAR} s={150} a={0.55} />
  <PecaImg p={PUB} />
</>;

// =====================================================================================================================
// TAB · 7,87 → 11,57 · «que movía las piezas solo. Y casi siempre ganaba.» A mão de madeira desce e pousa o cavalo em
// «movía»; a câmera sobe do outro lado do tabuleiro: um adversário por vez, a mão na testa (casaco de outra cor a cada um).
// =====================================================================================================================
const MANO: Pc = { src: "obj-mano-turco", px: 325, py: 857, ph: 360, d: 8.0 };
const manoMv = (t: number): Mv => {
  const k = 1 - outC(lin(t, 8.02, 8.4)), up = t > 8.95 && t < 9.4 ? Math.sin(((t - 8.95) / 0.45) * Math.PI) * 9 : 0;
  return { dx: dP(TAB, -50 * k), dy: dP(TAB, -170 * k - up), rot: -6 * k };
};
// conserto 1: sem os adversários (o boneco de cabelo escuro e casaco azul lia como Napoleão antes do Napoleão): «Y casi siempre
// ganaba» = o rei branco do adversário balança em «siempre» e tomba em «ganaba» (impacto), na casa livre ao lado do peão preto
const REI: Pc = { src: "obj-rey", px: 575, py: 830, ph: 190, d: 19.8 }; // a casa (575, 830) é da fatia p2 (19,94): o rei pousa nela
const reiMv = (t: number): Mv => {
  const bal = t > 10.3 && t < 10.62 ? 5 * Math.sin((t - 10.3) * 24) * (1 - (t - 10.3) / 0.4) : 0;
  const p = clamp((t - 10.62) / 0.28), reb = t > 10.9 && t < 11.12 ? -7 * Math.sin(((t - 10.9) / 0.22) * Math.PI) : 0;
  return { rot: -(bal + 84 * p * p + reb) }; // tomba para a esquerda, para a mão do Turco (à direita ficaria na frente de um peão mais perto)
};
const sTAB: Shot = { a: T_TAB, b: T_PAL, fade: 0.3, hits: [8.12, 10.9], flash: [], linhas: false, focus: (t) => 8 + 11.8 * lin(t, 9.9, 10.4), atmos: { poeira: 12, seed: 5 },
  layers: [FONT, ...fatias(TAB), Gente(TAB, REI, { life: 0, shadow: true, mv: reiMv }), L(TAB, MANO, { mv: manoMv })],
  cam: [KV(T_TAB - 0.15, ver(TAB, [410, 900], 8, 1.35)), KV(8.45, ver(TAB, [420, 950], 8, 1.6), 0, "o"), KV(9.6, ver(TAB, [425, 962], 8, 1.68), 0, "l"),
    KV(10.75, ver(TAB, [545, 860], 8, 1.95), 0, "io"), KV(10.95, ver(TAB, [560, 850], 8, 2.05), 0, "o"), KV(T_PAL + 0.15, ver(TAB, [575, 845], 8, 2.15), 0, "l")] };
const MosNaFoto: React.FC = () => <PecaImg p={MANO} />;

// =====================================================================================================================
// PAL · 11,57 → 15,73 · «Cuentan que Napoleón le hizo trampa tres veces. A la tercera,» Schönbrunn: o Turco à esquerda,
// Napoleão (boneco) à direita empurra o peão; 1 · 2 · 3 batem nas palavras; o 3 ganha o círculo em «tercera» (impacto).
// O cartão RETRATO REAL · 1812 (index.tsx) fica no alto à direita, logo acima do Napoleão, só enquanto ele está em quadro.
// =====================================================================================================================
const TUP: Pc = { src: "turco-cerrado", px: 380, py: 1200, ph: 420, d: 13.2 };
const NAP: Pc = { src: "napoleon-trampa", px: 608, py: 1200, ph: 376, d: 13.0, flip: true };
const pulso = (t: number, ts: number[]) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - 0.12) / 0.12, 2)), 0);
const PAL_ATM = { poeira: 10, seed: 11, raios: { x: 0.5, ang: 10, cor: "rgba(225,238,255,.5)", forca: 0.35 } };
const sPAL: Shot = { a: T_PAL, b: T_PAL2, fade: 0.3, hits: [14.71], flash: [14.71], focus: 13.1, atmos: PAL_ATM,
  layers: [FONT, ...fatias(PAL), Gente(PAL, TUP, { life: 0.2 }), Gente(PAL, NAP, { mv: (t) => ({ dx: dP(PAL, -12 * pulso(t, [12.81, 13.21, 13.5, 14.71])) }) }),
    // conserto 1: 1 · 2 · 3 no vazio acima da cabeça do Turco (janela), longe do cartão do retrato (no alto à direita) e sem nada por cima
    Hc(PAL, (w, h) => <Marcador w={w} h={h} ts={[12.81, 13.21, 13.5]} t3={14.71} />, [354, 661], 12.9, 210, 62, { from: 12.7 })],
  // conserto 1: de 12,95 em diante os dois inteiros no quadro (Turco 233–527, Napoleão 477–740 na pintura), câmera em leve empurrão
  cam: [KV(T_PAL - 0.15, ver(PAL, [480, 912], 13.2, 1.15)), KV(12.45, ver(PAL, [585, 905], 13, 1.4), 0, "io"), KV(12.95, ver(PAL, [487, 848], 13, 1.24), 0, "io"),
    KV(14.6, ver(PAL, [487, 850], 13, 1.29), 0, "l"), KV(14.84, ver(PAL, [487, 850], 13, 1.32), 0, "o"), KV(T_PAL2 + 0.1, ver(PAL, [487, 850], 13, 1.3), 0, "l")] };

// =====================================================================================================================
// PAL2 · 15,73 → 18,93 · «el muñeco pasó la mano por el tablero y le deshizo la partida.» Corte seco: o Turco DE FRENTE
// (turco-barre, espelhado para varrer na direção do Napoleão), as peças voam; «deshizo» impacto, Napoleão recua; o cavalo
// voa contra a lente e esconde a troca.
// =====================================================================================================================
const TB: Pc = { src: "turco-barre", px: 430, py: 1230, ph: 470, d: 12.6, flip: true };
const NS: Pc = { src: "napoleon-sorpresa", px: 735, py: 1235, ph: 410, d: 12.4, flip: true };
const voo = (src: string, ph: number, t0: number, vx: number, vy: number, rot: number, x0: number, g = 950) =>
  L(PAL, { src, px: x0, py: 945, ph, d: 12.3 }, { from: t0, mv: (t) => { const u = Math.max(0, t - t0); return { dx: dP(PAL, vx * u), dy: dP(PAL, vy * u + 0.5 * g * u * u), rot: rot * u }; } });
const sPAL2: Shot = { a: T_PAL2, b: T_ESC1, fade: 0, hits: [17.11], flash: [17.11], focus: 12.5, atmos: PAL_ATM,
  layers: [FONT, ...fatias(PAL),
    Gente(PAL, TB, { life: 0.3, mv: (t) => ({ dx: dP(PAL, -24 * (1 - outC(lin(t, T_PAL2, T_PAL2 + 0.22)))) }) }),
    Gente(PAL, NS, { mv: (t) => { const r = outC(lin(t, 17.11, 17.35)); return { dx: dP(PAL, 16 * r), rot: 3 * r }; } }),
    voo("obj-rey", 62, 15.78, 260, -560, 380, 440), voo("obj-caballo", 60, 15.84, 380, -420, -420, 420), voo("obj-peon", 46, 15.9, 200, -680, 300, 470),
    voo("obj-peon", 42, 15.96, 470, -300, -260, 400), voo("obj-caballo", 52, 16.02, 120, -760, 500, 455), voo("obj-rey", 50, 16.08, 330, -620, -340, 430),
    L(PAL, { src: "obj-caballo", px: 745, py: 960, ph: 70, d: 11.8 }, { from: 18.3, mv: (t) => { const p = lin(t, 18.3, T_ESC1 + 0.18); return { s: 1 + 21 * p * p * p, rot: 30 * p, dy: dP(PAL, 40 * p) }; } })],
  cam: [KV(T_PAL2, ver(PAL, [450, 950], 12.6, 1.5)), KV(16.5, ver(PAL, [560, 940], 12.5, 1.55), 0, "io"), KV(17.35, ver(PAL, [740, 950], 12.4, 1.95), 0, "o"),
    KV(18.3, ver(PAL, [745, 955], 12.4, 2.05), 0, "l"), KV(T_ESC1 + 0.2, ver(PAL, [745, 958], 12.4, 2.1), 0, "l")] };

// =====================================================================================================================
// ESC1 · 18,93 → 23,57 · «Antes de jugar, el dueño abría las puertitas de la caja. Una por una.» De frente, como a plateia:
// o dono entra pela direita e puxa as portas; a 1 (engrenagens) abre em «Una», a 2 em «una». GRABADO REAL · 1783 no canto.
// =====================================================================================================================
const DP1: Pc = { src: "dueno-puerta", px: 662, py: 900, ph: 380, d: 29.5 };
const entra = (t0: number, t1: number, de: number) => (t: number): Mv =>
  ({ dx: dP(ESC, de * (1 - outC(lin(t, t0, t1)))), dy: t > t0 && t < t1 ? -dP(ESC, 4) * Math.abs(Math.sin((t - t0) * 10)) : 0 });
const sESC1: Shot = { a: T_ESC1, b: T_ENG, fade: 0.35, hits: [22.46], flash: [], linhas: false, focus: 30.2, atmos: { poeira: 12, seed: 19 },
  layers: [FONT, ...fatias(ESC), Gente(ESC, DP1, { mv: entra(19.85, 20.45, 260) }),
    Hc(ESC, (w, h) => <TurcoP w={w} h={h} t1={22.46} t2={23.19} />, [480, 680], 30.5, 280, 400),
    glowL(ESC, GEAR, 30.3, 150, { a: 0.55, fl: [22.4, 24] }, { from: 22.46, mv: aparece(22.46, 0.25) }), L(ESC, PUB)],
  cam: [KV(T_ESC1 - 0.2, ver(ESC, [512, 690], 30.5, 1.15)), KV(20.3, ver(ESC, [520, 700], 30.5, 1.25), 0, "io"), KV(21.2, ver(ESC, [540, 725], 30.5, 1.6), 0, "io"),
    KV(22.6, ver(ESC, [540, 735], 30.5, 1.6), 0, "o"), KV(23.3, ver(ESC, [540, 737], 30.5, 1.62), 0, "o"), KV(T_ENG + 0.2, ver(ESC, GEAR, 30.5, 3.4), 0, "i")] };

// =====================================================================================================================
// ENG · 23,57 → 26,63 · «Con una vela atrás, para que vieras la luz pasar entre los engranes.» Close das engrenagens que
// giram; a vela passa atrás da esquerda para a direita e a luz atravessa (raios em «luz»).
// =====================================================================================================================
// conserto 1: a vela atravessa de ponta a ponta (entra à esquerda, passa por trás das engrenagens de 24,2 a 25,9, sai à direita);
// enquanto está atrás, o leque de raios sai entre os dentes e um brilho corre pelas engrenagens em «luz», «entre», «engranes»
const VELA_E: Pc = { src: "obj-vela", px: 520, py: 790, ph: 250, d: 8.6 };
const velaX = (t: number) => 250 + 540 * lin(t, 23.4, 26.75);
const velaDx = (t: number): Mv => ({ dx: dP(ESC, velaX(t) - 520) });
const atras = (t: number) => clamp((t - 24.25) / 0.45) * (1 - clamp((t - 25.85) / 0.4)); // a chama escondida atrás das engrenagens
const giraEng = (t: number): Mv => ({ rot: (t - T_ENG) * 9 });
const sENG: Shot = { a: T_ENG, b: T_RX, fade: 0.3, focus: 7.2, atmos: { raios: { x: 0.45, ang: 6, forca: 0.55 }, de: 25.0 },
  layers: [FONT, ...fatias(ESC), Hc(ESC, (w, h) => <Fundo w={w} h={h} bg="rgba(10,5,2,.8)" />, [512, 768], 11, 760, 1300),
    Hc(ESC, (w, h) => <Leque w={w} h={h} />, [465, 680], 8.8, 900, 900, { mv: (t) => ({ ...velaDx(t), o: 0.22 + 0.78 * atras(t) }) }),
    L(ESC, VELA_E, { mv: velaDx }), glowL(ESC, [465, 680], 8.0, 330, { a: 0.75, fl: [23.4, 26.8] }, { mv: velaDx }),
    L(ESC, { src: "obj-engranes", px: 512, py: 720, ph: 360, d: 7 }, { mv: giraEng }),
    Hc(ESC, (w, h) => <Reflexo w={w} h={h} s="obj-engranes" ts={[24.45, 25.16, 25.62, 26.04]} />, [512, 720], 6.98, 360 * (886 / 937), 360, { mv: giraEng })],
  cam: [KV(T_ENG - 0.2, ver(ESC, [480, 725], 7, 1.0)), KV(25.2, ver(ESC, [512, 720], 7, 1.1), 0, "io"), KV(26.05, ver(ESC, [552, 715], 7, 1.15), 0, "io"),
    KV(T_RX + 0.1, ver(ESC, [562, 712], 7, 1.18), 0, "l")] };

// =====================================================================================================================
// RX · 26,63 → 34 · «Pero nunca te dejaba ver todo por dentro al mismo tiempo. Adentro, el hombre se deslizaba de un lado
// a otro, siempre un paso antes que la puerta.» O caixote em corte (raio-X, ciano); a luz da vela (âmbar) acende UMA porta
// por vez: 1 em «todo», 3 em «mismo», 2 em «otro», 1 de novo em «puerta». O homem desliza para o lado escuro antes.
// =====================================================================================================================
const XM = (t: number) => 980 + (300 - 980) * io(lin(t, 30.76, 31.5)) + (980 - 300) * io(lin(t, 32.15, 32.85));
const LUZ: [Faixas, Faixas, Faixas] = [[[27.77, 28.58], [33.42, 99]], [[31.84, 32.5]], [[28.58, 29.55]]];
const sRX: Shot = { a: T_RX, b: T_REG, fade: 0, hits: [31.84], flash: [], linhas: false, focus: 10,
  layers: [FONT, Hc(ESC, (w, h) => <Fundo w={w} h={h} bg="radial-gradient(ellipse at 50% 45%, #10283a 0, #050b12 70%)" />, [512, 768], 12, 760, 1300),
    Hc(ESC, (w, h) => <Corte w={w} h={h} t0={T_RX} x={XM} luz={LUZ} so3={[28.3, 29.75]} />, [512, 720], 10, 660, 450)],
  // conserto 1: câmera 75 px mais baixa nos planos abertos (o caixote sobe na tela; o ③ da gaveta fica longe da legenda)
  cam: [KV(T_RX, ver(ESC, [512, 795], 10, 1.0)), KV(27.8, ver(ESC, [512, 790], 10, 1.04), 0, "io"), KV(29.1, ver(ESC, [512, 790], 10, 1.04), 0, "l"),
    KV(29.95, ver(ESC, [632, 690], 10, 1.5), 0, "io"), KV(30.76, ver(ESC, [632, 690], 10, 1.55), 0, "l"), KV(31.5, ver(ESC, [330, 690], 10, 1.5), 0, "io"),
    KV(31.9, ver(ESC, [512, 790], 10, 1.0), 0, "o"), KV(32.15, ver(ESC, [512, 790], 10, 1.01), 0, "l"), KV(32.85, ver(ESC, [600, 700], 10, 1.35), 0, "io"),
    KV(33.45, ver(ESC, [512, 790], 10, 1.03), 0, "o"), KV(T_REG + 0.1, ver(ESC, [512, 790], 10, 1.04), 0, "l")] };

// =====================================================================================================================
// REG · 34 → 39,6 · «Uno de los que se metían ahí medía más de un metro ochenta. En una caja del alto de una mesa.» No palco:
// o homem de pé ao lado da régua (o traço sobe do pé à cabeça; «1,80 m» em «ochenta»); a caixa ao lado da mesa, o traço das
// duas alturas e «≈ 75 cm» em «alto»; em «mesa» ele se dobra e entra; mergulho no vão do caixote → o quintal de 1827.
// =====================================================================================================================
const RG: Pc = { src: "obj-regla", px: 248, py: 882, ph: 360, d: 30.45, base: true };
const HP: Pc = { src: "hombre-de-pie", px: 300, py: 882, ph: 360, d: 30.5 };
const HA: Pc = { src: "hombre-agacha", px: 330, py: 882, ph: 250, d: 30.5 };
const BOX: Pc = { src: "corte-vacio", px: 450, py: 882, ph: 150, d: 30.4, base: true };
const MESA: Pc = { src: "obj-mesa", px: 630, py: 882, ph: 150, d: 30.6, base: true };
const TUT: Pc = { src: "turco-cerrado", px: 290, py: 1150, ph: 330, d: 16.9 };
const DUE: Pc = { src: "dueno-puerta", px: 470, py: 1152, ph: 375, d: 16.8 };
const CHT: Pc = { src: "chicos-techo", px: 770, py: 278, ph: 76, d: 10.6, rot: -9.5 };
const TejNaFoto: React.FC = () => <>
  <Sombra p={TUT} /><PecaImg p={{ ...TUT, base: true }} /><Sombra p={DUE} /><PecaImg p={{ ...DUE, base: true }} /><PecaImg p={CHT} />
</>;
const PT = portalF(ESC, [475, 795], 30.3, 76, TEJ, <TejNaFoto />, { from: 38.55, mv: aparece(38.6, 0.3) });
const KRD = ver(ESC, [475, 795], 30.3, 1.6);
const sREG: Shot = { a: T_REG, b: T_TEJ, fade: 0.27, hits: [36.05], flash: [36.05], focus: 30.4, atmos: { poeira: 10, seed: 23 },
  layers: [FONT, ...fatias(ESC), L(ESC, MESA), Gente(ESC, HP, { to: 38.54 }),
    Gente(ESC, HA, { from: 38.54, to: 38.8, mv: mvs(anda(38.56, 38.76, dP(ESC, 110)), aparece(38.54, 0.04, 38.62, 0.12)) }),
    L(ESC, RG), L(ESC, BOX), PT.layer,
    Hc(ESC, (w, h) => <Traco w={w} h={h} t0={35.27} vertical cor="#ffffff" />, [345, 702], 30.3, 6, 360, { from: 35.2, to: 38.9, mv: aparece(35.2, 0.01, 38.55, 0.15) }),
    texto(ESC, "1,80 m", [300, 486], 30.3, 182, 53, 36.05, { to: 38.9, mv: aparece(36, 0.01, 38.55, 0.15) }, "#ffd84a", true),
    Hc(ESC, (w, h) => <Traco w={w} h={h} t0={37.96} />, [565, 733], 30.3, 470, 4, { from: 37.9, to: 39.05, mv: aparece(37.9, 0.01, 38.6, 0.15) }),
    texto(ESC, "≈ 75 cm", [575, 694], 30.3, 280, 64, 37.96, { to: 39.05, mv: aparece(37.9, 0.01, 38.6, 0.15) }, "#ffd84a", true)],
  cam: [KV(T_REG - 0.15, ver(ESC, [345, 690], 30.5, 1.5)), KV(36.05, ver(ESC, [360, 680], 30.5, 1.6), 0, "io"), KV(36.55, ver(ESC, [360, 680], 30.5, 1.62), 0, "l"),
    KV(37.5, ver(ESC, [482, 760], 30.5, 1.16), 0, "io"), KV(38.6, ver(ESC, [476, 770], 30.5, 1.2), 0, "l"), KV(38.85, KRD, 0, "io"),
    ...mergulhoJanela(38.85, T_TEJ - U, [KRD[0], KRD[1]], KRD[2], PT.alvo, PT.d, PT.hp).slice(1)] };

// =====================================================================================================================
// TEJ · 39,6 → 45,47 · «Un día de calor, el dueño levantó la tapa para que entrara aire. Desde un techo, dos muchachos
// vieron salir a un hombre.» Quintal de tijolo sob sol branco. ⚠ 39,6–42,6: a faixa de 10% a 28% da altura fica sem texto
// (animação de curtir). «levantó» o dono ergue a tampa; câmera sobe aos rapazes no beiral; «salir» o homem sai do caixote.
// =====================================================================================================================
const SOL = { raios: { x: 0.42, ang: 8, cor: "rgba(255,246,215,.6)", forca: 0.45 } };
const sTEJ: Shot = { a: T_TEJ, b: T_CHI, fade: 0, hits: [45.14], flash: [45.14], desf: (t) => lin(t, T_TEJ, T_TEJ + 0.6),
  focus: (t) => 16.9 - 6.3 * lin(t, 42.95, 43.4) + 6.3 * lin(t, 44.5, 44.9), atmos: { ...SOL, poeira: 14, seed: 41, de: T_TEJ },
  layers: [FONT, ...fatias(TEJ), Gente(TEJ, TUT, { life: 0, swap: [[44.62, "hombre-sale.png"]] }), Gente(TEJ, DUE, { swap: [[40.66, "dueno-tapa.png"]] }),
    L(TEJ, CHT, { mv: (t) => ({ dy: dP(TEJ, 1.5 * Math.sin(t * 6)) }) })],
  cam: [KV(T_TEJ, [0, 0, 0]), KV(40.6, ver(TEJ, [360, 960], 17, 1.55), 0, "io"), KV(41.35, ver(TEJ, [367, 915], 17, 1.65), 0, "o"),
    KV(42.6, ver(TEJ, [367, 912], 17, 1.7), 0, "l"), KV(43.45, ver(TEJ, [765, 320], 10.6, 2.0), 0, "io"), KV(44.4, ver(TEJ, [760, 322], 10.6, 2.1), 0, "l"),
    // conserto 1: o homem saindo (suado, enxugando a testa) e o dono com a tampa, inteiros, de 44,95 a 46,0 em empurrão lento
    KV(44.95, ver(TEJ, [355, 985], 17, 1.55), 0, "io"), KV(T_CHI + 0.15, ver(TEJ, [360, 975], 17, 1.68), 0, "l")] };

// CHI · 46,0 → 46,3 · «publicó» — reação curta do rapaz de boca aberta; a câmera entra no olho dele (dissolve no jornal)
const CHO: Pc = { src: "chico-ojos", px: 512, py: 1180, ph: 760, d: 5.5 };
const sCHI: Shot = { a: T_CHI, b: T_TAQ, fade: 0, focus: 5.5, atmos: { ...SOL, poeira: 8, seed: 43 },
  layers: [FONT, ...fatias(TEJ), L(TEJ, CHO, { mv: (t) => ({ rot: 1.5 * Math.sin(t * 3) }) })],
  cam: [KV(T_CHI, ver(TEJ, [540, 1120], 5.5, 1.6)), KV(T_TAQ + 0.15, ver(TEJ, [565, 1188], 5.5, 8), 0, "i")] };

// =====================================================================================================================
// TAQ · 46,3 → 53,07 · «el periódico. Nadie lo creyó, y la gente siguió pagando. Diez años más.» O jornal real de 1827
// colado na bilheteria (DOCUMENTO REAL · 1827), traço vermelho sob «a human agent has always been concealed,»; a câmera recua:
// a fila continua, a mão paga as moedas; 1827 → 1837 e «+10 AÑOS»; mergulho na porta do teatro → o tabuleiro.
// =====================================================================================================================
const FA: Pc = { src: "fila", px: 420, py: 1250, ph: 190, d: 9.5, flip: true };
const FB: Pc = { src: "fila", px: 200, py: 1185, ph: 140, d: 11.6, flip: true };
const MON: Pc = { src: "obj-monedas", px: 800, py: 600, ph: 300, d: 11.7 };
const gota = (t: number, a: number) => Math.exp(-Math.pow((t - a) / 0.09, 2));
const PM = portalF(TAQ, [492, 822], 39.5, 300, TAB, <MosNaFoto />, { from: 51.6, mv: aparece(51.75, 0.4) });
const KW = ver(TAQ, [538, 765], 12, 1.33);
const sTAQ: Shot = { a: T_TAQ, b: T_MOS, fade: 0.3, hits: [51.71], flash: [], linhas: false, focus: (t) => (t < 48.2 ? 11.8 : 11.8 - 1.8 * lin(t, 48.2, 49)),
  atmos: { poeira: 12, seed: 29 },
  layers: [FONT, ...fatias(TAQ), PM.layer,
    Hc(TAQ, (w, h) => <Jornal w={w} h={h} t0={46.75} />, [880, 965], 11.8, 160, 125.4),
    Hc(TAQ, (w, h) => <Rotulo w={w} h={h} txt="DOCUMENTO REAL · 1827" />, [880, 885], 11.75, 160, 17, { mv: aparece(T_TAQ - 0.2, 0.01, 48.55, 0.2) }),
    // conserto 1: a lupa sobre a frase sublinhada, em duas linhas do próprio jornal («a human agent has» / «always been concealed,»)
    Hc(TAQ, (w, h) => <Lupa w={w} h={h} t0={46.95} />, [880, 972], 11.6, 161, 30, { from: 46.95, to: 48.45, mv: aparece(46.95, 0.12, 48.25, 0.2) }),
    Gente(TAQ, FB, { mv: anda(48.4, 51.6, dP(TAQ, 45), 4) }), Gente(TAQ, FA, { mv: anda(48.4, 51.6, dP(TAQ, 70), 6) }),
    L(TAQ, MON, { from: 49.2, to: 51.3, mv: (t) => ({ dx: dP(TAQ, 240 * (1 - outC(lin(t, 49.3, 49.8))) + 300 * io(lin(t, 50.75, 51.25))), dy: dP(TAQ, -6 * (gota(t, 49.6) + gota(t, 50.05))) }) }),
    glowL(TAQ, [690, 700], 11.6, 70, { cor: "255,250,220", a: 0.9 }, { from: 49.5, to: 50.4, mv: (t) => ({ o: Math.min(1, 1.4 * (gota(t, 49.62) + gota(t, 50.07))) }) }),
    // conserto 1: somem antes de a câmera subir no mergulho (o 1837 saía cortado no alto)
    Hc(TAQ, (w, h) => <Anos w={w} h={h} de={1827} ate={1837} t0={51.11} t1={51.6} />, [500, 470], 12, 230, 80, { from: 51.0, to: 52.5, mv: aparece(51.0, 0.01, 52.3, 0.15) }),
    Hc(TAQ, (w, h) => <Stamp txt="+10 AÑOS" from={51.71} rot={-8} w={w} h={h} />, [520, 570], 11.9, 300, 86, { from: 51.71, to: 52.5, mv: aparece(51.71, 0.01, 52.3, 0.15) })],
  // conserto 1: o recorte inteiro no quadro até o rótulo sumir (48,75: recua centrado no jornal; só depois vai à fila)
  cam: [KV(T_TAQ - 0.15, ver(TAQ, [880, 960], 11.8, 3.3)), KV(47.3, ver(TAQ, [880, 970], 11.8, 3.55), 0, "io"), KV(48.3, ver(TAQ, [880, 968], 11.8, 3.6), 0, "l"),
    KV(48.75, ver(TAQ, [862, 945], 11.8, 2.3), 0, "io"), KV(49.4, ver(TAQ, [600, 820], 12, 1.3), 0, "io"), KV(50.0, ver(TAQ, [790, 860], 11.9, 1.6), 0, "io"), KV(50.7, ver(TAQ, [790, 860], 11.9, 1.64), 0, "l"),
    KV(51.35, ver(TAQ, [540, 760], 12, 1.3), 0, "io"), KV(52.4, KW, 0, "l"),
    ...mergulhoJanela(52.4, T_MOS - U, [KW[0], KW[1]], KW[2], PM.alvo, PM.d, PM.hp).slice(1)] };

// =====================================================================================================================
// MOS · 53,07 → 55,97 · «A la máquina no la paró el periódico. La paró un mosquito.» A trilha cala. O tabuleiro parado, a
// mão de madeira com o cavalo; o mosquito chega em zigue-zague e pousa na mão em «mosquito» (impacto seco); levanta voo
// contra a lente (a troca para Havana).
// =====================================================================================================================
const MQ: Pc = { src: "obj-mosquito", px: 410, py: 830, ph: 70, d: 7.8 };
const mqMv = (t: number): Mv => {
  const p = io(lin(t, 53.3, 55.34)), k = 1 - p, voando = t < 55.34 || t > 55.75 ? 1 : 0, sai = lin(t, 55.75, T_HAB + 0.2);
  return { dx: dP(TAB, 300 * k + 40 * Math.sin(t * 7) * k), dy: dP(TAB, -380 * k + 30 * Math.sin(t * 11) * k - 60 * sai),
    s: (1 + 0.06 * Math.sin(t * 90) * voando) * (1 + 9 * sai * sai * sai), rot: 8 * Math.sin(t * 5) * k };
};
const sMOS: Shot = { a: T_MOS, b: T_HAB, fade: 0, hits: [55.34], flash: [55.34], linhas: false, desf: (t) => lin(t, T_MOS, T_MOS + 0.6), focus: 7.9,
  layers: [FONT, ...fatias(TAB), L(TAB, MANO), L(TAB, MQ, { from: 53.2, mv: mqMv })],
  cam: [KV(T_MOS, [0, 0, 0]), KV(54.1, ver(TAB, [430, 880], 8, 1.5), 0, "io"), KV(55.0, ver(TAB, [420, 850], 8, 2.2), 0, "io"),
    KV(55.55, ver(TAB, [415, 840], 8, 2.6), 0, "o"), KV(T_HAB + 0.15, ver(TAB, [415, 836], 8, 2.75), 0, "l")] };

// =====================================================================================================================
// HAB · 55,97 → 58,87 · «En La Habana, el hombre de adentro murió de fiebre amarilla.» O mosquito some no quarto; o homem
// alto na cama, com febre; «LA HABANA · 1838»; em «murió» a vela se apaga e o quarto escurece.
// =====================================================================================================================
// conserto 1: a cama encostada no criado-mudo (cabeceira junto da vela) e a câmera aberta e quase parada (z ≈ 0): a cama inteira,
// o homem e a vela que se apaga sempre dentro do quadro; «LA HABANA» / «1838» em duas linhas grandes sobre tarja escura
const CAMA: Pc = { src: "hombre-cama", px: 600, py: 1150, ph: 200, d: 9, flip: true, base: true };
const VH: Pc = { src: "obj-vela", px: 900, py: 700, ph: 160, d: 18.9, base: true };
const VA: Pc = { src: "obj-vela-apagada", px: 900, py: 700, ph: 185, d: 18.9, base: true };
const sHAB: Shot = { a: T_HAB, b: T_FIN, fade: 0.3, hits: [57.61], flash: [], linhas: false, tone: "saturate(.85)",
  focus: (t) => 9 + 5 * lin(t, 57.5, 57.9), atmos: { poeira: 10, seed: 47, raios: { x: 0.2, ang: -14, cor: "rgba(225,240,170,.45)", forca: 0.35 } },
  layers: [FONT, ...fatias(HAB), Hc(HAB, (w, h) => <Fundo w={w} h={h} bg="rgba(4,6,2,.55)" />, [512, 768], 19.2, 1150, 1650, { from: 57.61, mv: aparece(57.61, 0.5) }),
    L(HAB, VH, { to: 57.61 }), L(HAB, VA, { from: 57.61 }),
    glowL(HAB, [865, 552], 18.7, 170, { cor: "255,220,140", a: 0.8, fl: [55.9, 57.6] }, { to: 57.9, mv: aparece(55.8, 0.01, 57.61, 0.25) }),
    L(HAB, CAMA, { mv: (t) => ({ s: 1 + 0.006 * Math.sin(t * 3) }) }),
    // a câmera desviada para a vela deixa à mostra a beirada da fatia do chão da frente (p4) à direita e embaixo (confere.ts):
    // sombra de chão na mesma profundidade, que esconde a beirada e o preenchimento borrado do fundo
    Hc(HAB, (w, h) => <div style={{ width: w, height: h, background: "linear-gradient(rgba(10,8,4,0), rgba(10,8,4,.95) 35%)" }} />, [512, 1600], 5.9, 1700, 360),
    Hc(HAB, (w, h) => <div style={{ width: w, height: h, background: "linear-gradient(90deg, rgba(10,8,4,0), rgba(10,8,4,.95) 40%)",
      WebkitMaskImage: "linear-gradient(rgba(0,0,0,0), #000 17%)" }} />, [1070, 1475], 5.9, 340, 650),
    Hc(HAB, (w, h) => <Placa w={w} h={h} l1="LA HABANA" l2="1838" from={56.26} />, [545, 560], 12.5, 460, 190, { from: 56.2, to: 57.45, mv: aparece(56.2, 0.01, 57.2, 0.25) }),
    L(HAB, { src: "obj-mosquito", px: 610, py: 860, ph: 60, d: 7 }, { to: 56.9, mv: (t) => { const p = lin(t, T_HAB - 0.2, 56.9);
      return { s: 8 * Math.pow(1 - p, 3) + 0.25, dx: dP(HAB, 120 * p), dy: dP(HAB, 150 * p), o: 1 - lin(t, 56.6, 56.9) }; } })],
  cam: [KV(T_HAB - 0.15, ver(HAB, [644, 915], 13, 1.0)), KV(57.5, ver(HAB, [648, 910], 13, 1.012), 0, "io"),
    KV(T_FIN + 0.15, ver(HAB, [652, 905], 13, 1.02), 0, "l")] };

// =====================================================================================================================
// FIN · 58,87 → 62,93 · «Sin él, la gira se acabó. Y la máquina se quedó vacía.» O palco: a plateia vai embora; o dono volta
// com a vela; em «máquina» as portas abrem e o raio-X mostra a caixa VAZIA (o banco parado); mergulho na portinha escura,
// que é o quadro 0 (a frase do gancho volta por cima, index.tsx).
// =====================================================================================================================
const volta = entra(59.5, 60.55, 360);
const PF = portalF(ESC, VAO, 30.3, 92, ESC, <Esc0NaFoto />, { from: 61.25, mv: aparece(61.3, 0.3) });
const KFD = ver(ESC, VAO, 30.3, 2.3);
const sFIN: Shot = { a: T_FIN, b: T_LAZ, fade: 0.35, focus: 30.4, atmos: { poeira: 14, seed: 53 },
  layers: [FONT, ...fatias(ESC), Gente(ESC, DV0, { life: 0, mv: mvs(balanco, volta) }),
    glowL(ESC, FLAMA, 30.9, 120, { cor: "255,214,150", a: 0.7, fl: [59, 61.2] }, { mv: volta }),
    Gente(ESC, { ...TU0, src: "turco-cerrado" }, { life: 0, swap: [[60.79, "turco-abierto.png"]] }),
    glowL(ESC, GEAR, 30.3, 150, { a: 0.55 }, { from: 60.79, mv: aparece(60.79, 0.25) }), PF.layer,
    Hc(ESC, (w, h) => <RaioX w={w} h={h} s="corte-vacio" t0={60.95} />, CAIXA, 30.2, 262, 179, { from: 60.92, to: 61.6, mv: aparece(60.92, 0.04, 61.35, 0.22) }),
    L(ESC, PUB, { mv: (t) => ({ dy: dP(ESC, 280 * io(lin(t, 59.0, 60.2))) }) })],
  cam: [KV(T_FIN - 0.2, ver(ESC, [512, 800], 30.5, 1.1)), KV(60.3, ver(ESC, [505, 760], 30.5, 1.25), 0, "io"), KV(61.0, ver(ESC, [485, 760], 30.5, 1.9), 0, "o"),
    KV(61.45, KFD, 0, "io"), ...mergulhoJanela(61.45, T_LAZ, [KFD[0], KFD[1]], KFD[2], PF.alvo, PF.d, PF.hp).slice(1)] };

// LAZ · último quadro = quadro 0 (relógio das camadas congelado em 0; câmera em z = 0)
const sLAZ: Shot = { a: T_LAZ, b: FIM + 1, fade: 0, focus: 30.5, clock: () => 0, layers: esc0Layers(), cam: [KV(T_LAZ - U, [0, 0, 0])] };

export const SHOTS: Shot[] = [sESC0, sTAB, sPAL, sPAL2, sESC1, sENG, sRX, sREG, sTEJ, sCHI, sTAQ, sMOS, sHAB, sFIN, sLAZ];
