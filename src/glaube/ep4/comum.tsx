// Küster Konrad ep. 4 «Katholisch, evangelisch, orthodox»: medidas e peças comuns aos quatro capítulos.
// Só o dono do episódio edita este arquivo; os capítulos (cap1…cap4.tsx) importam daqui e não o mudam.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer } from "../../ponzi/motor";
import { F, FACE, FOLHA, FRAKTUR, H, PLACA, RUBI, T, TINTA, mergulho, useNow } from "../kit";
import { boneco, pose } from "../boneco";
import type { Chave, Rig } from "../boneco";

// ---------- costuras entre capítulos (quadro do filme; segundo = quadro / 30) ----------
// O capítulo N vai de Q[N-1] a Q[N]: o 1º plano começa em a = Q[N-1]/30 e o último termina em b = Q[N]/30, sem buraco.
// O que há no ÚLTIMO quadro de um capítulo é o que há no PRIMEIRO do seguinte (fade: 0 no plano que abre):
//   652  cap1→cap2  o cenário `korinth` inteiro (mergulho num portal sem gente) = nitido(BGP("korinth")), câmera [0, 0], z = 0
//   1530 cap2→cap3  preto chapado (as luzes do estúdio apagam)
//   2346 cap3→cap4  papel chapado FOLHA (#fbf4e2): o cartão do quadro de cortiça enche a lente; o cap4 abre nesse papel
//   3234 cap4→cap5  papel chapado FACE (#f3e6c4): uma folha cruza a lente; o cap5 abre nela e ela cai
//   4125 cap5→cap6  vermelho chapado RUBI (#8e1b1b): a tinta do carimbo enche a lente; o cap6 abre nela
//   5226 fim        o quadro 0 exato (abertura() sem argumentos, câmera [0, 0], z = 0)
export const Q = [0, 652, 1530, 2346, 3234, 4125, 5226] as const;

// ---------- pontos da pintura (px da pintura 1024×1536; vire mundo com Wp(px, py, d da fatia)) ----------
export const KIRCHEN = { kath: [195, 860], ev: [527, 860], orth: [865, 880] } as const;       // porta de cada igreja (`dreikirchen`)
export const SPITZEN = { kath: [195, 170], ev: [527, 255], orth: [865, 395] } as const;      // alto de cada igreja (placa acima)
export const HAGIA = { altar: [538, 1040], kreuz: [538, 960], stufen: [538, 1215], patriarch: [730, 1150] } as const; // tampo do altar, cruz, pé dos degraus

// ---------- o quadro 0 (e o último quadro): o quadro de papel com as três igrejas ----------
// Medidas em px de tela com a câmera em [0, 0], z = 0 (origem no centro do quadro 1080×1920).
export const D_WAND = 16, D_BILD = 12, D_KONRAD = 9;
export const BILD = { hp: 1500, y: -30 };                     // a pintura inteira: 1000 × 1500 px, centro em (0, −30)
export const BILD_W: [number, number] = [0, (BILD.y * D_BILD) / F];   // centro do quadro em mundo (alvo de mergulho: d = D_BILD, hp = BILD.hp)
const CORTES = [0, 378 / 1024, 688 / 1024, 1];               // onde o quadro racha: um painel por igreja
// O quadro: `split` 0 = inteiro (quadro 0); 1 = três painéis afastados, o vão aceso em vermelho.
export const Bild: React.FC<{ w: number; h: number; split?: (t: number) => number }> = ({ w, h, split }) => {
  const t = useNow(), s = split ? split(t) : 0;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", inset: `${h * 0.01}px ${w * 0.02}px`, background: RUBI, opacity: Math.min(1, s * 3) }} />
      {[0, 1, 2].map((i) => {
        const x0 = CORTES[i] * w, x1 = CORTES[i + 1] * w, dir = i - 1;
        return (
          <div key={i} style={{ position: "absolute", left: x0, top: 0, width: x1 - x0 + 0.6, height: h, overflow: "hidden",
            transform: `translate(${dir * 30 * s}px, ${Math.abs(dir) * 14 * s}px) rotate(${dir * 1.5 * s}deg)`, transformOrigin: "50% 100%" }}>
            <Img src={staticFile("glaube/dreikirchen.jpg")} maxRetries={10} style={{ position: "absolute", left: -x0, top: 0, width: w, height: h }} />
          </div>
        );
      })}
    </div>
  );
};
export const KONRAD0: Rig = { expr: "neutral", olhar: [-10, -16], cab: -4 };   // o Konrad do quadro 0: olhando para o quadro
// Camadas do quadro 0. Sem argumentos = o quadro 0 exato (é assim que o último plano do filme termina).
// O cap. 1 passa `split` (o quadro racha) e as chaves do Konrad (a 1ª em t > 0; a base já é KONRAD0).
export const abertura = (split?: (t: number) => number, konrad: Chave[] = []): Layer[] => [
  H((w, h) => <div style={{ width: w, height: h, background: "radial-gradient(circle at 50% 38%, #6a4416 0%, #2a1b0a 55%, #120c05 100%)" }} />,
    0, 0, D_WAND, (1400 * D_WAND) / F, (2300 * D_WAND) / F),
  H((w, h) => <div style={{ width: w, height: h, background: TINTA }} />, BILD_W[0], BILD_W[1], D_BILD + 0.05, (1036 * D_BILD) / F, (1536 * D_BILD) / F),
  H((w, h) => <Bild w={w} h={h} split={split} />, BILD_W[0], BILD_W[1], D_BILD, (1000 * D_BILD) / F, (BILD.hp * D_BILD) / F),
  T("WAS IST DER UNTERSCHIED?", 0, (-872 * D_BILD) / F, D_BILD, 62, -1, PLACA),
  boneco("konrad", (330 * D_KONRAD) / F, (925 * D_KONRAD) / F, D_KONRAD, (330 * D_KONRAD) / F, pose(konrad, KONRAD0), { sharp: true }),
];

// ---------- papéis ----------
const linhas = (n: number, cor = "rgba(17,17,17,.55)") => Array.from({ length: n }, (_, i) => (
  <div key={i} style={{ height: "0.22em", margin: "0.5em 0", width: `${[92, 78, 88, 64, 84, 70][i % 6]}%`, background: cor, borderRadius: 4 }} />));
// Contracheque: `konf` = as duas letras («rk» ou «ev»); a linha da confissão é a única em vermelho.
export const Lohnzettel: React.FC<{ w: number; h: number; konf: string }> = ({ w, h, konf }) => (
  <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.012}px solid ${TINTA}`, boxSizing: "border-box", padding: `${h * 0.05}px ${w * 0.07}px`,
    fontFamily: "Anton", color: TINTA, fontSize: h * 0.05, lineHeight: 1.15 }}>
    <div style={{ fontSize: h * 0.085, borderBottom: `${h * 0.008}px solid ${TINTA}`, paddingBottom: h * 0.012 }}>LOHNABRECHNUNG</div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: h * 0.04 }}><span>Brutto</span><span>3.200,00 €</span></div>
    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Lohnsteuer</span><span>− 412,00 €</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: h * 0.035, padding: `${h * 0.02}px ${w * 0.03}px`,
      background: "rgba(142,27,27,.12)", border: `${h * 0.008}px solid ${RUBI}`, color: RUBI }}>
      <span>Konfession</span><span style={{ fontSize: h * 0.17, lineHeight: 0.95 }}>{konf}</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: h * 0.03 }}><span>Kirchensteuer</span><span>− 37,08 €</span></div>
    <div style={{ marginTop: h * 0.03, fontSize: h * 0.04 }}>{linhas(4)}</div>
  </div>
);
// Página do credo em latim (o artigo do Espírito Santo). wort: "tarja" = a palavra coberta de vermelho; "rot" = FILIOQUE à
// mostra em vermelho; "fehlt" = o lugar vazio (o credo do Oriente).
export const CredoSeite: React.FC<{ w: number; h: number; wort: "tarja" | "rot" | "fehlt"; titel?: string }> = ({ w, h, wort, titel = "Credo" }) => {
  const fs = h * 0.062;
  const peca = wort === "tarja" ? <span style={{ display: "inline-block", width: "4.4em", height: "0.95em", background: RUBI, verticalAlign: "-0.12em", borderRadius: fs * 0.08 }} />
    : wort === "rot" ? <span style={{ color: RUBI }}>Filioque</span>
    : <span style={{ display: "inline-block", width: "4.4em", height: "0.95em", borderBottom: `${fs * 0.07}px dashed ${RUBI}`, verticalAlign: "-0.12em" }} />;
  return (
    <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.012}px solid ${TINTA}`, boxSizing: "border-box", padding: `${h * 0.06}px ${w * 0.08}px`,
      fontFamily: FRAKTUR, color: TINTA, fontSize: fs, lineHeight: 1.32, textAlign: "center" }}>
      <div style={{ fontSize: fs * 1.7, color: RUBI, marginBottom: h * 0.02 }}>{titel}</div>
      <div>Et in Spiritum Sanctum,</div>
      <div>Dominum et vivificantem:</div>
      <div style={{ whiteSpace: "nowrap" }}>qui ex Patre {peca} procedit.</div>
      <div>Qui cum Patre et Filio</div>
      <div>simul adoratur …</div>
    </div>
  );
};
// O Bannbrief de 1054: pergaminho com selo de cera e fita. Texto só em riscos (não inventar latim).
export const Bannbrief: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, bottom: h * 0.16, background: FACE, border: `${h * 0.014}px solid ${TINTA}`, boxSizing: "border-box",
      padding: `${h * 0.08}px ${w * 0.1}px`, fontSize: h * 0.07 }}>
      <div style={{ fontFamily: FRAKTUR, fontSize: h * 0.13, color: TINTA, textAlign: "center", lineHeight: 1 }}>Anno 1054</div>
      {linhas(5)}
    </div>
    <div style={{ position: "absolute", left: "50%", bottom: 0, width: h * 0.07, height: h * 0.2, marginLeft: -h * 0.035, background: RUBI }} />
    <div style={{ position: "absolute", left: "50%", bottom: 0, width: h * 0.26, height: h * 0.26, marginLeft: -h * 0.13, borderRadius: "50%",
      background: RUBI, border: `${h * 0.014}px solid ${TINTA}`, boxSizing: "border-box" }} />
  </div>
);
// Rolo de papiro (a carta de Paulo): o texto vai como filho.
export const Papyrus: React.FC<{ w: number; h: number; children?: React.ReactNode }> = ({ w, h, children }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.07, bottom: h * 0.07, background: "#ecd9a6", borderLeft: `${w * 0.012}px solid ${TINTA}`,
      borderRight: `${w * 0.012}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
      padding: `0 ${w * 0.07}px`, textAlign: "center", fontFamily: FRAKTUR, color: TINTA }}>{children}</div>
    {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: -w * 0.03, right: -w * 0.03, [i ? "bottom" : "top"]: 0, height: h * 0.09,
      background: "#b98d3e", border: `${h * 0.012}px solid ${TINTA}`, borderRadius: h * 0.05, boxSizing: "border-box" }} />)}
  </div>
);
// Saída do laço (cap. 6): a câmera recua de DENTRO da pintura até o quadro 0. Em t0 o quadro de papel enche a tela exatamente
// como o cenário `dreikirchen` em z = 0 (corte invisível vindo de nitido(BGP("dreikirchen")), câmera [0, 0], z = 0, sem peças
// nem gente); em t1 a câmera está em [0, 0], z = 0 sobre abertura(). Use t1 ≤ 5224/30 e segure até o fim.
export const saida = (t0: number, t1: number): Key[] => {
  const ida = mergulho(t0, t1, [0, 0], 0, BILD_W, D_BILD, BILD.hp);
  return ida.map((k, i) => { const r = ida[ida.length - 1 - i]; return [k[0], r[1], r[2], r[3], 0, "l"] as Key; });
};
