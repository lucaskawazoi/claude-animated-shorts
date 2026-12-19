// ECS8 · capítulo D (T_D = 127,867 → FIM, «prueba, castigo, fecho» + laço), preso às palavras da voz final (palavras.json).
// Ajudantes copiados de ../ecs7l/filme-a.tsx (Num, Faixa, Iris, iris, mergulho, tela), nunca importados de lá.
//   IMP   a oficina gráfica (127,87–132,40): abre vazia em [0,0,0]; folhas saem da rotativa e caem nas pilhas; pílula
//         «14 CAPÍTULOS» (catorce); as pilhas dobram, «× 2» dourado em «duplicaron»; um jornal entra girando e para de pé
//         → mergulho na foto da primeira página (o general no salão)
//   SAL   o salão (132,40–134,70): o general nos microfones, dedo erguido; balão cinza «NO HABÍA CONTRABANDO» em «no»;
//         um jornal inteiro cruza a lente em «Entonces el periódico» (a resposta do jornal)
//   RED   a redação (134,70–138,43): o marinheiro oferece a câmera (obturador em «cámara»); o repórter com o maço de fotos
//         → mergulho nas fotos (íris) → a mesa vista de cima
//   MESA  a mesa (138,43–139,93): três fotos caem uma a uma (rima com o gancho) → mergulho na do meio
//   FOTO  dentro da foto, em sépia (139,93–142,77): os três amigos no convés e, atrás, as caixas; a lupa desenhada pousa
//         numa caixa e mostra a marca de fábrica genérica (losango com estrela, sem letra), brilho dourado em «marca»
//         (impacto) → íris na lente → a porta do jornal (a sépia sai em 0,5 s)
//   PUE   a porta do jornal à noite (142,77–151,10): aberta e acesa; fecha em «con el periódico», cadeado, carimbo
//         «CERRADO» em «cerrado» (impacto); Velasco na rua: o envelope chega à mão dele e volta empurrado; «Tuvo que dejar
//         la Marina» troca para a pose do boné nas mãos → mergulho no boné
//   GOR   a mesa vazia (151,10–152,27): o boné sozinho, câmera segura → mergulho no caderno fechado
//   LIB   o escritório de 1970 (152,27–168,53): o livro aberto, pílula «1970»; o repórter 15 anos depois entra, flashes em
//         «famoso», faixa «GABRIEL GARCÍA MÁRQUEZ» em «Gabriel» (impacto leve em «García»); o título acende nas páginas
//         com a voz → íris na página direita com o mar e a balsa (<MarNaFoto />)
//   LAÇO  mar0() de q(FIM_Q − 12) ao fim (o último quadro = o quadro 0)
import "./medidas";
import React from "react";
import type { Key, Layer, Mv, Shot } from "./motor";
import { camAt } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, BG, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, PecaImg, ptP, portal, anda, aparece } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { mar0, MarNaFoto, CEN_MAR } from "./quadro0";
import { OURO, CINZA, VERMELHO, T_D, U, q, FIM, FIM_Q } from "./tempos";

// ---------- tempos dos planos (quadros inteiros) ----------
const T_SAL = q(3972), T_RED = q(4041), T_MESA = q(4153), T_FOTO = q(4198), T_PUE = q(4283), T_GOR = q(4533), T_LIB = q(4568);
const T_LACO = q(FIM_Q - 12), T_ENCHE = q(FIM_Q - 13);
const SEPIA = "sepia(1) contrast(1.1) brightness(0.94)"; // = o filtro da Janela com sépia cheia (a foto do portal)
const TINTA = "#1e1818";

// ---------- cenas ----------
const IMP = cena("cen-imprenta", [40, 17.52, 17.52, 11.22, 6], 1024, 1536); // «seguro»: a fita de papel não se rasga de lado
const SAL = cena("cen-salon", [40, 37.97, 28.5, 12.62, 6], 1024, 1536);
const RED = cena("cen-redaccion", [40, 31.25, 16.61, 7.72, 6], 1024, 1536);
const CUB = cena("cen-cubierta", [40, 21.34, 11.09, 8.54, 6], 1024, 1536);
const PUE = cena("cen-puerta", [40, 17.76, 17.76, 12.48, 6], 1024, 1536); // «seguro»: o poste não se parte
const MESA = cena("cen-mesa", [], 1024, 1536); // vista de cima: o .jpg inteiro, plano
const LIB = cena("cen-libro", [], 1024, 1536); // o livro: o .jpg inteiro, plano
const bgPlano = (nome: string) => BG(nome, 10, 2400, 0, 1024 / 1536);

// ---------- movimentos ----------
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

// ---------- ajudantes copiados do ECS7 longo (capítulo A) ----------
// selo dourado em pílula (o «× 2»): acende NA palavra com um pulo
const Selo: React.FC<{ w: number; h: number; t0: number; txt: string; cor?: string }> = ({ w, h, t0, txt, cor = OURO }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - t0) / 0.2));
  return (
    <div style={{ width: w, height: h, borderRadius: h / 2, boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.85), 0 ${h * 0.05}px 0 rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.7, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06}px solid ${OURO}`, borderRadius: h * 0.16, padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 }}>{t}</div>
    </div>
  );
};
// portal redondo (íris): nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
type Portal = { layer?: Layer; alvo: V2; hp: number; d: number };
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode): Portal => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw], hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: Portal): Key[] =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// camada presa à tela (segue a câmera)
const tela = (keys: Key[], d: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({ html, w, h, x: 0, y: 0, d, sharp: true,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; }, ...extra });

// ---------- jornal desenhado (sem letra legível: blocos e linhas cinza) ----------
const linhas = (g: number, cor = "#9a9282", fundo = "#ece4cf") => `repeating-linear-gradient(${fundo} 0 ${g * 0.62}px, ${cor} ${g * 0.62}px ${g}px)`;
const Jornal: React.FC<{ w: number; h: number; sombra?: boolean }> = ({ w, h, sombra = true }) => (
  <div style={{ width: w, height: h, background: "#ece4cf", boxShadow: sombra ? "0 10px 26px rgba(0,0,0,.45)" : undefined, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: "6%", right: "6%", top: "4%", height: "8%", background: TINTA }} />
    <div style={{ position: "absolute", left: "6%", right: "6%", top: "13.5%", height: "0.8%", background: TINTA }} />
    <div style={{ position: "absolute", left: "6%", width: "88%", top: "17%", height: "4.6%", background: "#3a332c" }} />
    <div style={{ position: "absolute", left: "6%", width: "58%", top: "23%", height: "4.6%", background: "#3a332c" }} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: `${6 + i * 30}%`, width: "27%", top: "31%", bottom: "4%", background: linhas(h * 0.022) }} />)}
  </div>
);

// =====================================================================================================================
// IMP · 127,87 → 132,40 · «El periódico lo publicó en catorce capítulos, y las ventas casi se duplicaron.»
// =====================================================================================================================
const PILHAS: V2[] = [[335, 1330], [455, 1338], [575, 1330]]; // pé de cada pilha (px da pintura), no corredor da frente
// Conserto 1: o repórter vê o jornal sair (a oficina não fica mais 4,5 s sem ninguém); entra pela esquerda e para inteiro
const REPI: Pc = { src: "reportero-fotos", px: 190, py: 1470, ph: 540, d: 5.8, base: true };
const ENTRA_I = 128.3, PARA_I = 128.95;
const PIL_W = 105, PIL_H = 240, BOCA: V2 = [650, 720]; // a boca da rotativa, de onde saem as folhas
const DUPLICARON = 131.33;
const repiMv = (t: number): Mv => ({ dx: -dP(IMP, 380) * (1 - outC(lin(t, ENTRA_I, PARA_I))),
  dy: (anda(ENTRA_I, PARA_I, 0, 8)(t).dy ?? 0) - dP(IMP, 14 * bump(t, DUPLICARON + 0.08, 0.12)) });
// conserto 2: cada pilha só existe a partir da 1ª folha que pousa nela (folha i = k, 128,3 + 0,17k + 0,62 s de voo). Antes,
// a folha de cima (o traço branco) aparecia em 128,4 com altura zero: três traços soltos na faixa da legenda até 128,6.
const POUSA = (k: number) => 128.92 + 0.17 * k;
const cresce = (k: number, t: number) => 0.42 * outC(lin(t, POUSA(k), 130.3)) + 0.58 * outC(lin(t, 130.4 + 0.12 * k, 131.25 + 0.08 * k));
const Pilha: React.FC<{ w: number; h: number; k: number }> = ({ w, h, k }) => {
  const NOW = useNow(), g = cresce(k, NOW), hh = h * g;
  if (NOW < POUSA(k)) return <div style={{ width: w, height: h }} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: hh, background: linhas(h * 0.024, "#8f8774", "#efe8d6"),
        boxShadow: "inset -8px 0 10px rgba(0,0,0,.35), 0 6px 12px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: "-3%", right: "-3%", bottom: hh - h * 0.03, height: h * 0.04, background: "#f6f0e0", boxShadow: "0 2px 3px rgba(0,0,0,.35)" }} />
    </div>
  );
};
// folhas voando da rotativa para as pilhas (camada que cobre x 150–700, y 650–1350 da pintura)
const FOL_X0 = 150, FOL_Y0 = 650, FOL_W = 550, FOL_H = 700;
const Folhas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = w / FOL_W;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 18 }, (_, i) => {
        const t0 = 128.3 + i * 0.17, u = (NOW - t0) / 0.62;
        if (u <= 0 || u >= 1) return null;
        const p = PILHAS[i % 3], topo = p[1] - PIL_H * cresce(i % 3, t0 + 0.62);
        const x = BOCA[0] + (p[0] - BOCA[0]) * u, y = BOCA[1] + (topo - BOCA[1]) * u - 160 * Math.sin(Math.PI * u);
        const r = (i % 2 ? 1 : -1) * 420 * u;
        return <div key={i} style={{ position: "absolute", left: (x - FOL_X0 - 36) * k, top: (y - FOL_Y0 - 26) * k, width: 72 * k, height: 52 * k,
          transform: `rotate(${r}deg) scaleY(${0.55 + 0.45 * Math.abs(Math.cos(u * 6 + i))})` }}><Jornal w={72 * k} h={52 * k} sombra={false} /></div>;
      })}
    </div>
  );
};
// o jornal que entra girando e para de pé: a foto da 1ª página é a janela para o salão (o general)
const GEN: Pc = { src: "general-microfono", px: 360, py: 1340, ph: 760, d: 5.9, base: true };
const NJ: V2 = [560, 1000], NJ_D = 5.5, NJ_W = 260, NJ_H = 370, FOTO_DY = 45, FOTO_H = 210;
const NJ_A = 131.45, NJ_B = 131.9;
const JornalFoto: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / NJ_W, hf = FOTO_H * k, wf = (hf * 9) / 16, cy = h / 2 + FOTO_DY * k;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "#ece4cf", boxShadow: "0 16px 36px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: "6%", right: "6%", top: "3.5%", height: "8%", background: TINTA }} />
      <div style={{ position: "absolute", left: "6%", right: "6%", top: "12.8%", height: "0.8%", background: TINTA }} />
      <div style={{ position: "absolute", left: "6%", width: "88%", top: "15.5%", height: "4.4%", background: "#3a332c" }} />
      <div style={{ position: "absolute", left: "6%", width: "7%", top: "25%", bottom: "4%", background: linhas(h * 0.022) }} />
      <div style={{ position: "absolute", left: "16%", width: w * 0.5 - wf / 2 - w * 0.19, top: "25%", bottom: "4%", background: linhas(h * 0.022) }} />
      <div style={{ position: "absolute", right: "6%", width: w * 0.5 - wf / 2 - w * 0.09, top: "25%", bottom: "4%", background: linhas(h * 0.022) }} />
      <div style={{ position: "absolute", left: w / 2 - wf / 2 - 3 * k, top: cy - hf / 2 - 3 * k, width: wf + 6 * k, height: hf + 6 * k, background: TINTA }} />
      <div style={{ position: "absolute", left: w / 2 - wf / 2, top: cy - hf / 2 }}>
        <Janela c={SAL} figs={[]} w={wf} h={hf} moldura="nenhuma" dentro={<PecaImg p={GEN} />} />
      </div>
    </div>
  );
};
const P_SAL: Portal = { alvo: Wc(IMP, NJ[0], NJ[1] + FOTO_DY, NJ_D), hp: FOTO_H * pxc(IMP), d: NJ_D };
const KIMP: Cam = ver(IMP, [565, 990], 5.9, 1.22); // o repórter já saiu pela esquerda (nunca cortado parado)
const sIMP: Shot = { a: T_D, b: T_SAL, fade: 0, focus: (t) => (t < 130.5 ? 11.2 : 6), desf: desf(T_D), atmos: { poeira: 10, seed: 41, de: T_D + 0.2 },
  layers: [FONT, ...fatias(IMP),
    ...PILHAS.map(([x, y], k) => Hc(IMP, (w, h) => <Pilha w={w} h={h} k={k} />, [x, y - PIL_H / 2], 5.9, PIL_W, PIL_H, { from: 128.4 })),
    Hc(IMP, (w, h) => <Folhas w={w} h={h} />, [FOL_X0 + FOL_W / 2, FOL_Y0 + FOL_H / 2], 5.95, FOL_W, FOL_H, { from: 128.25, to: 131.4 }),
    Hc(IMP, (w, h) => <Selo w={w} h={h} t0={DUPLICARON} txt="× 2" />, [450, 725], 5.9, 210, 120, { from: DUPLICARON }),
    Gente(IMP, REPI, { from: ENTRA_I, life: 0.6, mv: repiMv }),
    Hc(IMP, (w, h) => <JornalFoto w={w} h={h} />, NJ, NJ_D, NJ_W, NJ_H, { from: NJ_A,
      mv: (t) => { const p = outC(lin(t, NJ_A, NJ_B)); return { rot: 720 * (1 - p), s: 0.08 + 0.92 * p }; } })],
  cam: [KV(T_D, [0, 0, 0]), KV(128.95, ver(IMP, [365, 955], 5.9, 1.1), 0, "io"), KV(129.9, ver(IMP, [368, 958], 5.9, 1.12), 0, "l"),
    KV(130.85, ver(IMP, [374, 962], 5.9, 1.14), 0, "io"), KV(131.55, ver(IMP, [380, 962], 5.9, 1.15), 0, "l"), KV(131.95, KIMP, 0, "io"),
    ...mergulho(132.0, T_SAL - U, KIMP, P_SAL).slice(1)] };

// =====================================================================================================================
// SAL · 132,40 → 134,70 · «El gobierno lo desmintió: no había contrabando.» Termina com um jornal cruzando a lente.
// =====================================================================================================================
const NO_HABIA = 133.59, DESMINTIO = 132.74;
const Balao: React.FC<{ w: number; h: number; t0: number; txt: string }> = ({ w, h, t0, txt }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 0.55 + 0.45 * outC((NOW - t0) / 0.18), hb = h * 0.78;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: "8% 100%" }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M ${w * 0.16} ${hb * 0.82} L ${w * 0.02} ${h * 0.99} L ${w * 0.34} ${hb * 0.9} Z`} fill={CINZA} stroke={TINTA} strokeWidth={h * 0.035} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: hb, background: CINZA, border: `${h * 0.035}px solid ${TINTA}`, borderRadius: hb * 0.45,
        boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: hb * 0.3, lineHeight: 1.02,
        color: TINTA, textAlign: "center", whiteSpace: "pre", paddingTop: hb * 0.05 }}>{txt}</div>
    </div>
  );
};
// o jornal inteiro que cruza a lente (direita → esquerda) e cobre o quadro em T_RED: presente nos dois planos
const HOJA_W = 1900, HOJA_H = 2600, HOJA_D = 4.2;
const hojaX = (t: number) => 2100 * (1 - 2 * lin(t, T_RED - 0.28, T_RED + 0.28));
const Hoja: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, transform: `translateX(${hojaX(NOW).toFixed(1)}px) rotate(6deg)` }}><Jornal w={w} h={h} /></div>;
};
const hoja = (keys: Key[]) => tela(keys, HOJA_D, HOJA_W, HOJA_H, <Hoja w={HOJA_W} h={HOJA_H} />, { from: T_RED - 0.3, to: T_RED + 0.3 });
const CAM_SAL: Key[] = [KV(T_SAL, [0, 0, 0]), KV(133.1, ver(SAL, [390, 770], 5.9, 1.4), 0, "o"), KV(133.55, ver(SAL, [400, 760], 5.9, 1.4), 0, "l"),
  KV(133.9, ver(SAL, [480, 715], 5.9, 1.3), 0, "o"), KV(134.8, ver(SAL, [500, 705], 5.9, 1.28), 0, "l")];
const sSAL: Shot = { a: T_SAL, b: T_RED, fade: 0, focus: 5.9, desf: desf(T_SAL),
  layers: [FONT, ...fatias(SAL),
    Gente(SAL, GEN, { life: 0.5, mv: (t) => ({ rot: -1.6 * bump(t, DESMINTIO + 0.1, 0.14) + 1.2 * bump(t, NO_HABIA + 0.15, 0.14) }) }),
    Hc(SAL, (w, h) => <Balao w={w} h={h} t0={NO_HABIA} txt={"NO HABÍA\nCONTRABANDO"} />, [585, 560], 5.8, 330, 170, { from: NO_HABIA }),
    hoja(CAM_SAL)],
  cam: CAM_SAL };

// =====================================================================================================================
// RED · 134,70 → 138,43 · «Entonces el periódico buscó a los marineros que llevaban cámara, y les compró las fotos del viaje.»
// =====================================================================================================================
const MCAM: Pc = { src: "marinero-camara", px: 340, py: 1560, ph: 880, d: 5.9, base: true };
const REP: Pc = { src: "reportero-fotos", px: 680, py: 1560, ph: 880, d: 5.9, base: true };
const CAMARA = 136.66, OBTURADOR = 137.09, FOTOS = 137.71;
const Flash: React.FC<{ w: number; h: number; ts: number[] }> = ({ w, h, ts }) => {
  const NOW = useNow(), o = ts.reduce((s, a) => s + (NOW >= a ? Math.exp(-(NOW - a) / 0.09) : 0), 0);
  if (o < 0.01) return null;
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: Math.min(1, o),
    background: "radial-gradient(circle, rgba(255,255,255,.98) 0, rgba(255,250,235,.55) 28%, rgba(255,255,255,0) 68%)" }} />;
};
const PHOT = ptP(REP, 0.5, 0.29); // o maço de fotos nas mãos dele
const W_MESA = iris(RED, PHOT, 5.85, 150, 137.95, T_MESA - U, MESA);
const KRF: Cam = ver(RED, [PHOT[0], PHOT[1] - 10], 5.9, 1.55);
const CAM_RED: Key[] = [KV(T_RED, ver(RED, [510, 950], 5.9, 1.05)), KV(135.6, ver(RED, [490, 945], 5.9, 1.1), 0, "l"),
  KV(136.3, ver(RED, [355, 900], 5.9, 1.45), 0, "o"), KV(137.1, ver(RED, [352, 905], 5.9, 1.5), 0, "l"),
  KV(137.62, ver(RED, [680, 905], 5.9, 1.5), 0, "io"), KV(137.92, KRF, 0, "l"), ...mergulho(137.95, T_MESA - U, KRF, W_MESA).slice(1)];
const sRED: Shot = { a: T_RED, b: T_MESA, fade: 0, focus: 5.9,
  layers: [FONT, ...fatias(RED),
    Gente(RED, MCAM, { life: 0.6, mv: (t) => ({ dy: -dP(RED, 10 * bump(t, CAMARA + 0.08, 0.12)), s: 1 + 0.03 * bump(t, CAMARA + 0.08, 0.12) }) }),
    Hc(RED, (w, h) => <Flash w={w} h={h} ts={[OBTURADOR]} />, ptP(MCAM, 0.5, 0.42), 5.85, 220, 220, { from: OBTURADOR, to: OBTURADOR + 0.5 }),
    Gente(RED, REP, { life: 0.6, mv: (t) => ({ rot: 1.8 * bump(t, FOTOS + 0.06, 0.12) }) }),
    W_MESA.layer!, hoja(CAM_RED)],
  cam: CAM_RED };

// =====================================================================================================================
// MESA · 138,43 → 139,93 · «Al fondo de esas fotos de amigos,» três fotos caem na mesa → mergulho na do meio (sépia)
// =====================================================================================================================
const GRUPO: Pc = { src: "marineros-grupo", px: 560, py: 1350, ph: 560, d: 5.9, base: true };
const FOTO_PH = 300, SEP_FIXA: [number, number] = [999, 1000]; // sépia cheia o tempo todo
const cai = (t0: number, rot: number) => (t: number): Mv => { const p = outC(lin(t, t0, t0 + 0.28)); return { s: 1 + 1.3 * (1 - p) - 0.03 * bump(t, t0 + 0.3, 0.05), rot: rot + 28 * (1 - p), o: t >= t0 ? 1 : 0 }; };
const fotoMesa = (p: V2, t0: number, rot: number, dentro: React.ReactNode) =>
  portal(MESA, p, 9.9, FOTO_PH, 9 / 16, CUB, dentro, { moldura: "foto", sepia: SEP_FIXA, from: t0, mv: cai(t0, rot) });
const F1 = fotoMesa([330, 640], 138.5, -10, <PecaImg p={{ ...GRUPO, px: 430, flip: true }} />);
const F2 = fotoMesa([690, 760], 138.78, 8, <PecaImg p={{ ...GRUPO, px: 640, ph: 470 }} />);
const F3 = fotoMesa([495, 860], 139.03, 0, <PecaImg p={GRUPO} />);
const KM: Cam = ver(MESA, [495, 850], 10, 1.2);
const sMESA: Shot = { a: T_MESA, b: T_FOTO, fade: 0, focus: 10,
  layers: [FONT, bgPlano("cen-mesa"), F1.layer, F2.layer, F3.layer],
  cam: [KV(T_MESA, [0, 0, 0]), KV(139.28, KM, 0, "io"), ...mergulho(139.32, T_FOTO - U, KM, F3).slice(1)] };

// =====================================================================================================================
// FOTO · 139,93 → 142,77 · «…en alta mar, se veían las cajas. Con su marca de fábrica.» Dentro da foto, em sépia.
// =====================================================================================================================
const MK: V2 = [778, 470], MK_D = 11.0, MARCA = 141.59, LUPA_R = 85;
// a marca de fábrica genérica: losango com estrela, sem letra
const Emblema: React.FC<{ s: number; cor: string; brilho?: number }> = ({ s, cor, brilho = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    {brilho > 0 ? <polygon points="50,2 98,50 50,98 2,50" fill="none" stroke={OURO} strokeWidth={10 + 8 * brilho} opacity={brilho} /> : null}
    <polygon points="50,6 94,50 50,94 6,50" fill="none" stroke={cor} strokeWidth={7} />
    <polygon points="50,24 55.9,41.9 74.7,41.9 59.4,53 65.3,71 50,60 34.7,71 40.6,53 25.3,41.9 44.1,41.9" fill={cor} />
  </svg>
);
const MarcaCaixa: React.FC<{ w: number; h: number }> = ({ w }) => <div style={{ opacity: 0.72 }}><Emblema s={w} cor="#3a2410" /></div>;
const Lupa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), R = w / 3, c = w / 2, g = NOW >= MARCA ? Math.exp(-(NOW - MARCA) / 0.45) : 0, aceso = NOW >= MARCA ? 1 : 0;
  const anel = clamp((NOW - MARCA) / 0.6);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: c + R * 0.62, top: c + R * 0.62, width: R * 1.25, height: R * 0.32, background: "linear-gradient(#5a3a1e, #2e1d0e)",
        borderRadius: R * 0.1, transform: "rotate(45deg)", transformOrigin: "0 50%", boxShadow: "0 4px 8px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: c - R, top: c - R, width: 2 * R, height: 2 * R, borderRadius: "50%", overflow: "hidden",
        background: "radial-gradient(circle at 45% 40%, #d8b277, #b28650 75%)", boxShadow: `0 0 0 ${R * 0.12}px #3b3b3b, 0 0 0 ${R * 0.17}px #1e1818, 0 8px 18px rgba(0,0,0,.55)` }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle, rgba(255,210,74,${(0.9 * g + 0.3 * aceso).toFixed(3)}) 0, rgba(255,210,74,0) 62%)` }} />
        <div style={{ position: "absolute", left: R * 0.3, top: R * 0.3, transform: `scale(${1 + 0.18 * g})` }}><Emblema s={R * 1.4} cor="#3a2410" brilho={aceso * (0.45 + 0.55 * g)} /></div>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.45) 0, rgba(255,255,255,0) 30%)" }} />
      </div>
      {anel > 0 && anel < 1 ? <div style={{ position: "absolute", left: c - R * (1.1 + anel), top: c - R * (1.1 + anel), width: 2 * R * (1.1 + anel), height: 2 * R * (1.1 + anel),
        borderRadius: "50%", border: `${R * 0.08}px solid rgba(255,210,74,${(1 - anel).toFixed(3)})` }} /> : null}
    </div>
  );
};
const lupaMv = (t: number): Mv => { const p = outC(lin(t, 141.0, 141.45)); return { dx: dP(CUB, 330 * (1 - p)), dy: dP(CUB, 160 * (1 - p) + 4 * Math.sin(t * 2.2) * p), rot: 0 }; };
const W_PUE = iris(CUB, MK, MK_D - 0.02, (2 * LUPA_R * 0.95) / 0.5625, 142.02, T_PUE - U, PUE, <PortaNaFoto />);
const KMK: Cam = ver(CUB, [690, 545], 11.09, 1.5); // fora do centro: a fatia da frente (d 6) mostraria a beirada direita
const sFOTO: Shot = { a: T_FOTO, b: T_PUE, fade: 0, tone: SEPIA, hits: [MARCA], flash: [MARCA], linhas: false,
  focus: (t) => 6 + 5.1 * lin(t, 140.6, 141.15), desf: desf(T_FOTO),
  layers: [FONT, ...fatias(CUB),
    Gente(CUB, GRUPO, { life: 0.5 }),
    Hc(CUB, (w, h) => <MarcaCaixa w={w} h={h} />, MK, MK_D + 0.05, 44, 44),
    Hc(CUB, (w, h) => <Lupa w={w} h={h} />, MK, MK_D, LUPA_R * 3, LUPA_R * 3, { from: 140.98, mv: lupaMv }),
    W_PUE.layer!],
  cam: [KV(T_FOTO, [0, 0, 0]), KV(140.55, ver(CUB, [560, 930], 5.9, 1.22), 0, "io"), KV(141.25, ver(CUB, [685, 555], 11.09, 1.45), 0, "io"),
    KV(142.0, KMK, 0, "l"), ...mergulho(142.04, T_PUE - U, KMK, W_PUE).slice(1)] };

// =====================================================================================================================
// PUE · 142,77 → 151,10 · «Según el reportero, las represalias terminaron, meses después, con el periódico cerrado. A
// Velasco le ofrecieron sobornos, y no desmintió ni una línea. Tuvo que dejar la Marina.»
// =====================================================================================================================
const PORTA: V2 = [695, 640], PORTA_W = 222, PORTA_H = 632, FECHA0 = 145.95, FECHA1 = 146.42, CERRADO = 146.62;
// a porta dupla do jornal: aberta e acesa por dentro; as duas folhas fecham em «con el periódico»
// Conserto 1: o repórter («según el reportero») de pé no vão, contra a luz, recua um passo quando as folhas começam a
// fechar e some atrás delas; a luz deixou de ser um bloco chapado (corredor com paredes na sombra, lâmpada no alto, chão)
const REPP: Pc = { src: "reportero-fotos", px: 0, py: 0, ph: 0, d: 0, base: true }; // posição dada dentro da porta
function Porta({ w, h }: { w: number; h: number }) {
  const NOW = useNow(), c = 0.14 + 0.86 * inOut(lin(NOW, FECHA0, FECHA1)), luz = 1 - lin(NOW, FECHA1 - 0.12, FECHA1);
  const recua = 1 - 0.05 * inOut(lin(NOW, FECHA0 - 0.35, FECHA0 + 0.25)), resp = 1 + 0.01 * Math.sin(NOW * 5.2 + 1.3);
  const folha = (lado: number) => (
    <div style={{ position: "absolute", top: 0, [lado < 0 ? "left" : "right"]: 0, width: (w / 2) * c, height: h, overflow: "hidden",
      background: "linear-gradient(90deg, #36200f, #573820 50%, #36200f)", boxShadow: "inset 0 0 0 2px #1a0f07" }}>
      <div style={{ position: "absolute", left: "16%", right: "16%", top: "5%", height: "41%", border: `${w * 0.014}px solid #24150a` }} />
      <div style={{ position: "absolute", left: "16%", right: "16%", top: "52%", height: "43%", border: `${w * 0.014}px solid #24150a` }} />
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "#2a1a0c" }}>
      <div style={{ position: "absolute", inset: 0, opacity: luz }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#6b3e18 0, #c98a45 22%, #f2c27c 52%, #d99a55 74%, #6a3d18 100%)" }} />
        <div style={{ position: "absolute", left: "24%", right: "24%", top: "14%", bottom: "24%", background: "linear-gradient(#ffe7b8, #f6cf8e 70%, #e0a865)",
          boxShadow: "0 0 40px 18px rgba(255,214,150,.55)", filter: `blur(${(w * 0.025).toFixed(1)}px)` }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 12%, rgba(255,246,214,.95) 0, rgba(255,214,140,.45) 14%, rgba(255,200,120,0) 34%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(38,18,6,.82) 0, rgba(38,18,6,.25) 20%, rgba(38,18,6,0) 30%, rgba(38,18,6,0) 70%, rgba(38,18,6,.25) 80%, rgba(38,18,6,.82) 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "24%", background: "linear-gradient(rgba(120,70,28,.35), rgba(48,24,8,.9))" }} />
        <div style={{ position: "absolute", left: "22%", right: "22%", bottom: h * 0.012, height: h * 0.035, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(25,12,4,.6), rgba(25,12,4,0) 70%)" }} />
        <div style={{ position: "absolute", inset: 0, transform: `scale(${recua}) scaleY(${resp})`, transformOrigin: "50% 97%" }}>
          <PecaImg p={{ ...REPP, px: w / 2, py: h * 0.97, ph: h * 0.74 }} filtro="brightness(0.9) sepia(0.15)" />
        </div>
      </div>
      {folha(-1)}{folha(1)}
    </div>
  );
}
function PortaNaFoto() {
  return <div style={{ position: "absolute", left: PORTA[0] - PORTA_W / 2, top: PORTA[1] - PORTA_H / 2 }}><Porta w={PORTA_W} h={PORTA_H} /></div>;
}
const LuzDegrau: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), luz = 1 - lin(NOW, FECHA1 - 0.12, FECHA1);
  return <div style={{ width: w, height: h, opacity: 0.7 * luz, background: "radial-gradient(ellipse at 50% 0%, rgba(255,200,110,.8) 0, rgba(255,180,90,0) 70%)" }} />;
};
const Cadeado: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const u = NOW - t0, dy = -h * 0.7 * Math.pow(Math.max(0, 1 - u / 0.14), 2) + h * 0.04 * Math.exp(-u / 0.1) * Math.sin(u * 45);
  return (
    <svg width={w} height={h} viewBox="0 0 150 170" style={{ transform: `translateY(${dy.toFixed(1)}px)`, overflow: "visible" }}>
      <path d="M30 46 Q75 78 120 46" stroke="#1e1818" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M30 46 Q75 78 120 46" stroke="#a8adb4" strokeWidth={9} fill="none" strokeDasharray="13 5" strokeLinecap="round" />
      <path d="M55 98 V76 a20 20 0 0 1 40 0 V98" stroke="#1e1818" strokeWidth={15} fill="none" />
      <path d="M55 98 V76 a20 20 0 0 1 40 0 V98" stroke="#a8adb4" strokeWidth={9} fill="none" />
      <rect x={38} y={92} width={74} height={64} rx={9} fill="#c9a43c" stroke="#1e1818" strokeWidth={6} />
      <circle cx={75} cy={118} r={8} fill="#1e1818" /><rect x={71.5} y={121} width={7} height={20} fill="#1e1818" />
    </svg>
  );
};
const Carimbo: React.FC<{ w: number; h: number; t0: number; txt: string }> = ({ w, h, t0, txt }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 0.9 * (1 - outC((NOW - t0) / 0.13));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(246,239,224,.93)", border: `${h * 0.09}px solid ${VERMELHO}`, borderRadius: h * 0.12, padding: `${h * 0.03}px ${h * 0.24}px 0`,
        fontFamily: "Baloo", fontSize: h * 0.64, lineHeight: 1.1, color: VERMELHO, letterSpacing: h * 0.03, whiteSpace: "nowrap",
        transform: `rotate(-8deg) scale(${k})`, boxShadow: "0 8px 20px rgba(0,0,0,.5)" }}>{txt}</div>
    </div>
  );
};
const VEL: Pc = { src: "velasco-rechaza", px: 330, py: 1390, ph: 700, d: 5.9, base: true };
const VELG: Pc = { ...VEL, src: "velasco-gorra" };
const SOBORNOS = 148.24, EMPUJA = 149.19, TUVO = 150.47;
const PALMA = ptP(VEL, 0.12, 0.29);
const SOBRE: Pc = { src: "obj-sobre", px: PALMA[0] - 66, py: PALMA[1] + 12, ph: 130, d: 5.85, rot: -6 };
const sobreMv = (t: number): Mv => ({ dx: -dP(PUE, 430 * (1 - outC(lin(t, 147.75, 148.4))) + 620 * Math.pow(lin(t, EMPUJA, 149.55), 2)),
  dy: -dP(PUE, 6 * Math.sin(t * 3)), rot: 8 * lin(t, EMPUJA, 149.55) });
const CAPP = ptP(VELG, 0.5, 0.52); // o boné nas mãos dele
const GORRA: Pc = { src: "obj-gorra", px: 470, py: 760, ph: 210, d: 9.95 };
const W_GOR = iris(PUE, CAPP, 5.85, 175, 150.66, T_GOR - U, MESA, <PecaImg p={GORRA} />);
const KCAP: Cam = ver(PUE, CAPP, 5.9, 1.7);
const CAM_PUE: Key[] = [KV(T_PUE, [0, 0, 0]), KV(143.9, ver(PUE, [600, 700], 17.76, 1.2), 0, "io"), KV(145.3, ver(PUE, [610, 660], 17.76, 1.3), 0, "l"),
  KV(146.0, ver(PUE, [615, 650], 17.76, 1.33), 0, "o"), KV(147.05, ver(PUE, [615, 640], 17.76, 1.36), 0, "l"),
  KV(147.85, ver(PUE, [340, 960], 5.9, 1.35), 0, "io"), KV(149.1, ver(PUE, [338, 965], 5.9, 1.4), 0, "l"), KV(149.6, ver(PUE, [336, 962], 5.9, 1.42), 0, "o"),
  KV(150.35, ver(PUE, [345, 985], 5.9, 1.45), 0, "io"), KV(150.64, KCAP, 0, "io"), ...mergulho(150.68, T_GOR - U, KCAP, W_GOR).slice(1)];
const puePlano = {
  layers: [FONT, ...fatias(PUE),
    Hc(PUE, (w, h) => <Porta w={w} h={h} />, PORTA, 17.7, PORTA_W, PORTA_H),
    Hc(PUE, (w, h) => <LuzDegrau w={w} h={h} />, [695, 1030], 12.4, 420, 160),
    Hc(PUE, (w, h) => <Cadeado w={w} h={h} t0={FECHA1} />, [695, 690], 17.6, 150, 170, { from: FECHA1 }),
    Hc(PUE, (w, h) => <Carimbo w={w} h={h} t0={CERRADO} txt="CERRADO" />, [650, 550], 17.5, 330, 104, { from: CERRADO, mv: aparece(CERRADO, 0.01, 147.25, 0.25) }),
    Gente(PUE, VEL, { from: 146.9, life: 0.6, swap: [[TUVO, "velasco-gorra.png"]],
      mv: (t) => ({ dx: -dP(PUE, 8 * bump(t, EMPUJA + 0.1, 0.12)), s: 1 + 0.03 * bump(t, EMPUJA + 0.1, 0.12) - 0.02 * bump(t, TUVO + 0.15, 0.2) }) }),
    L(PUE, SOBRE, { from: 147.7, to: 149.6, mv: sobreMv }),
    W_GOR.layer!],
  cam: CAM_PUE, focus: (t: number) => (t < 147.3 ? 17.7 : 5.9), desf: desf(T_PUE) };
// a sépia da foto sai em 0,5 s depois de entrar na porta (o portal era sépia: o 1º quadro casa com ele)
const T_COR = T_PUE + 0.45;
const sPUE0: Shot = { ...puePlano, a: T_PUE, b: T_COR, fade: 0, tone: SEPIA };
const sPUE: Shot = { ...puePlano, a: T_COR, b: T_GOR, fade: 0.5, hits: [CERRADO], flash: [CERRADO] };

// =====================================================================================================================
// GOR · 151,10 → 152,27 · «…la Marina.» O boné sozinho na mesa vazia; a câmera segura → mergulho no caderno fechado
// =====================================================================================================================
const CAD: V2 = [770, 228];
const W_LIB = iris(MESA, CAD, 9.98, 300, 151.83, T_LIB - U, LIB);
const KG: Cam = ver(MESA, [540, 690], 10, 1.12);
const sGOR: Shot = { a: T_GOR, b: T_LIB, fade: 0, focus: 10,
  layers: [FONT, bgPlano("cen-mesa"), L(MESA, GORRA, { mv: (t) => ({ rot: 0.6 * Math.sin((t - T_GOR) * 2) }) }), W_LIB.layer!],
  cam: [KV(T_GOR, [0, 0, 0]), KV(151.8, KG, 0, "io"), ...mergulho(151.84, T_LIB - U, KG, W_LIB).slice(1)] };

// =====================================================================================================================
// LIB · 152,27 → 168,53 · «En 1970, el reportero publicó la historia como libro. Ya era famoso: se llamaba Gabriel García
// Márquez. Y le puso un título que lo cuenta todo: Relato de un náufrago… proclamado héroe de la patria, besado por las
// reinas de la belleza… y luego aborrecido por el gobierno y olvidado para siempre.»
// =====================================================================================================================
const REPL: Pc = { src: "reportero-libro", px: 250, py: 1640, ph: 1100, d: 9.6, base: true };
const ENTRA = 153.3, SAI = 158.9, GABRIEL = 157.22, GARCIA = 157.63, FAMOSO = 155.92;
// Conserto 1: entra em 0,6 s (antes eram ≈ 3 s meio fora do quadro, sem rosto) e a câmera o recebe inteiro
const replMv = (t: number): Mv => {
  const e = anda(ENTRA, ENTRA + 0.6, 0, 8)(t), s = anda(SAI, SAI + 0.7, -dP(LIB, 620), 8)(t);
  return { dx: -dP(LIB, 420) * (1 - outC(lin(t, ENTRA, ENTRA + 0.6))) + (s.dx ?? 0), dy: (e.dy ?? 0) + (s.dy ?? 0) };
};
type Linha = { txt: string; a: number; b: number; cor: string; borda?: string; y: number; fs: number };
const Pagina: React.FC<{ w: number; h: number; ls: Linha[]; rot: number }> = ({ w, h, ls, rot }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg) scaleY(0.9)` }}>
      {ls.map((l, i) => {
        if (NOW < l.a) return null;
        const p = lin(NOW, l.a, l.a + Math.min(0.9, l.b - l.a)), k = 1 + 0.12 * (1 - outC((NOW - l.a) / 0.2));
        return <div key={i} style={{ position: "absolute", left: MARGEM * w, right: 0, top: l.y * h - (l.fs * h) / 2, height: l.fs * h * 1.1, display: "flex", justifyContent: "flex-start" }}>
          <span style={{ display: "inline-block", fontFamily: "Baloo", fontSize: l.fs * h, lineHeight: 1.1, color: l.cor, whiteSpace: "nowrap", transform: `scale(${k})`, transformOrigin: "0 50%",
            clipPath: `inset(-20% ${((1 - p) * 100).toFixed(1)}% -20% -5%)`,
            WebkitTextStroke: l.borda ? `${(l.fs * h * 0.09).toFixed(1)}px ${l.borda}` : undefined, paintOrder: "stroke fill", letterSpacing: l.fs * h * 0.02 }}>{l.txt}</span>
        </div>;
      })}
    </div>
  );
};
const PAG_E: V2 = [330, 1112], PAG_D: V2 = [778, 1114], PAG_W = 410, PAG_HH = 230, MARGEM = 0.08;
const cabe = (txt: string, max: number) => Math.min(max, 0.84 * PAG_W / (txt.length * 0.6) / PAG_HH);
const tit = (txt: string, a: number, b: number, y: number, cor = "#2a2018", borda?: string, fs = cabe(txt, 0.2)): Linha => ({ txt, a, b, y, cor, borda, fs });
const ESQ: Linha[] = [tit("RELATO DE", 161.25, 161.7, 0.3), tit("UN NÁUFRAGO…", 161.8, 162.61, 0.6)];
const ESQ_FS = Math.min(...ESQ.map((l) => l.fs)); ESQ.forEach((l) => { l.fs = ESQ_FS; }); // as duas linhas no mesmo corpo
const GRIS = "#4f565e"; // cinza escuro: lê no creme da página (o cinza claro do canal sumia)
const DIR_FS = cabe("BESADO POR LAS REINAS", 0.17); // a linha mais longa da página dá o corpo de todas
const DIR: Linha[] = [tit("HÉROE DE LA PATRIA", 163.28, 164.14, 0.12, "#2a2018", undefined, DIR_FS), tit("BESADO POR LAS REINAS", 164.27, 165.9, 0.31, OURO, "#4a2c06", DIR_FS),
  tit("ABORRECIDO", 166.33, 166.69, 0.5, GRIS, undefined, DIR_FS), tit("POR EL GOBIERNO", 166.73, 167.17, 0.69, GRIS, undefined, DIR_FS),
  tit("OLVIDADO PARA SIEMPRE", 167.25, 168.32, 0.88, GRIS, undefined, DIR_FS)];
const W_MAR = iris(LIB, PAG_D, 9.97, 400, 167.95, T_ENCHE, CEN_MAR, <MarNaFoto />);
const KFIM: Cam = ver(LIB, [782, 1122], 10, 1.66, -100);
const sLIB: Shot = { a: T_LIB, b: T_LACO, fade: 0, focus: 10, hits: [GARCIA], flash: [], linhas: false,
  layers: [FONT, bgPlano("cen-libro"),
    Gente(LIB, REPL, { from: ENTRA, to: SAI + 0.75, life: 0.6, mv: replMv }),
    Hc(LIB, (w, h) => <Flash w={w} h={h} ts={[FAMOSO + 0.05]} />, [70, 690], 9.5, 320, 320, { from: FAMOSO, to: FAMOSO + 0.6 }),
    Hc(LIB, (w, h) => <Flash w={w} h={h} ts={[FAMOSO + 0.4]} />, [470, 640], 9.5, 320, 320, { from: FAMOSO + 0.3, to: FAMOSO + 1 }),
    Hc(LIB, (w, h) => <Faixa w={w} h={h} t="GABRIEL GARCÍA MÁRQUEZ" from={GABRIEL} cor={OURO} fs={0.5} lado={0.22} />, [262, 880], 9.55, 500, 58, { from: GABRIEL, to: SAI - 0.05 }),
    Hc(LIB, (w, h) => <Pagina w={w} h={h} ls={ESQ} rot={-1.5} />, PAG_E, 9.99, PAG_W, PAG_HH, { from: 161.2 }),
    Hc(LIB, (w, h) => <Pagina w={w} h={h} ls={DIR} rot={7} />, PAG_D, 9.99, PAG_W, PAG_HH, { from: 163.2 }),
    W_MAR.layer!],
  cam: [KV(T_LIB, [0, 0, 0]), KV(153.2, ver(LIB, [540, 1000], 10, 1.12), 0, "io"), KV(154.05, ver(LIB, [282, 850], 9.6, 1.27), 0, "io"),
    KV(156.1, ver(LIB, [276, 838], 9.6, 1.3), 0, "l"), KV(157.2, ver(LIB, [266, 835], 9.6, 1.36), 0, "l"),
    KV(158.75, ver(LIB, [258, 840], 9.6, 1.42), 0, "l"), KV(159.9, ver(LIB, [560, 1080], 10, 1.2), 0, "io"), KV(160.9, ver(LIB, [530, 1090], 10, 1.24), 0, "l"),
    KV(161.6, ver(LIB, PAG_E, 10, 1.5, -100), 0, "io"), KV(162.9, ver(LIB, [335, 1112], 10, 1.55, -100), 0, "l"),
    KV(163.55, ver(LIB, [778, 1088], 10, 1.6, -100), 0, "io"), KV(165.3, ver(LIB, [778, 1102], 10, 1.64, -100), 0, "l"),
    KV(166.6, ver(LIB, [780, 1112], 10, 1.65, -100), 0, "io"), KV(167.9, KFIM, 0, "l"), ...mergulho(167.95, T_ENCHE, KFIM, W_MAR).slice(1)] };

// =====================================================================================================================
// LAÇO · o último plano é o quadro 0 (mar0, relógio congelado em t = 0, sem desfoque)
// =====================================================================================================================
const sLACO: Shot = { a: T_LACO, b: FIM + 1, fade: 0, focus: 10, clock: () => 0, desf: () => 0, layers: mar0(), cam: [KV(T_ENCHE, [0, 0, 0])] };

export const SHOTS_D: Shot[] = [sIMP, sSAL, sRED, sMESA, sFOTO, sPUE0, sPUE, sGOR, sLIB, sLACO];
export const CARTOES_D: Cartao[] = []; // capítulo sem prova real (as fotos dos marinheiros são desenho do canal)
export const ROTULOS_D: Rotulo[] = [
  { a: 128.89, b: 130.6, txt: "14 CAPÍTULOS" },
  { a: 132.35, b: 133.5, txt: "EL GOBIERNO" },
  { a: 135.84, b: 137.25, txt: "MARINEROS CON CÁMARA" },
  { a: 138.55, b: 140.5, txt: "LAS FOTOS" },
  { a: 142.85, b: 144.85, txt: "SEGÚN EL REPORTERO" },
  { a: 144.95, b: 146.45, txt: "MESES DESPUÉS" },
  { a: SOBORNOS, b: 149.55, txt: "SOBORNOS" },
  { a: 149.63, b: 150.45, txt: "NI UNA LÍNEA", cor: "ouro" },
  { a: 151.1, b: 151.95, txt: "DEJÓ LA MARINA", cor: "cinza" },
  { a: 152.2, b: 154.3, txt: "1970" },
  { a: FAMOSO, b: 157.1, txt: "YA ERA FAMOSO", cor: "ouro" },
  { a: 159.58, b: 160.95, txt: "EL TÍTULO", cor: "branco" },
];
export const SHOTS = SHOTS_D; // para o confere.ts
