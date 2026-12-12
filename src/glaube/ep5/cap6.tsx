// Küster Konrad ep. 5, capítulo 6 (140,3 → 168,5 s, quadros 4209–5055): a resposta, a tese, o Bundestag, a pergunta e o laço.
// Abre no vermelho RUBI chapado: a câmera está colada no caminho vermelho da mesa da `stube` à noite (dentro do anel da coroa)
// e recua até a sala inteira; «WARUM VIER?» volta; as 4 velas acendem em «Kerzen»; cartão «ROM: 4 SONNTAGE»; a sombra da roda de
// Wichern encolhe na parede (cartão «HAMBURG: DAS RAD SCHRUMPFT») e vira a sombra da coroa de 4; o Konrad se levanta para a tese
// (câmera travada, uma vela acesa ao lado); a câmera vai à janela, que acende com o Bundestag, e mergulha nela. No saguão, a coroa
// de 24 velas no chão; as 24 acendem em «Kerzen»; «BUNDESTAG» na palavra (impacto); «Und du:» o Konrad de perto, placa
// «GLAUBE ODER BRAUCH?»; o saguão escurece no versículo (Johannes 1,5, sem música) e só a coroa brilha; a câmera mergulha numa
// chama até o âmbar encher a lente; o âmbar abre na chama da coroa da mesa e a câmera recua até o quadro 0; as 4 velas apagam
// juntas no fim de «vier.» e o último plano é abertura() exato.
import React from "react";
import { Freeze, Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, DS, F, FACE, FOLHA, FRAKTUR, H, K, PX, RUBI, T, TINTA, PLACA, backOut, lin, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Chave } from "../boneco";
import { D_KONRAD, D_KRANZ, D_MESA, D_PLACA0, KONRAD0, KRANZ0, KRANZ_W, Kranz, Mesa, Q, abertura, chama0, pxw, velaXY } from "./comum";

const A = Q[5] / 30, B = Q[6] / 30;                       // 140,3 e 168,5
const T_BT = 4676 / 30;                                    // corte janela → Bundestag (fim do mergulho)
const T_DU = 4828 / 30, T_VERS = 4934 / 30;                // divisões do saguão (o impacto não vaza; o versículo sem raios)
const T_LAR = 4994 / 30;                                   // âmbar chapado: corte saguão → mesa
const T_FIM = 5041 / 30;                                   // fim de «vier.» (168,03): as 4 velas apagam; daqui ao fim, o quadro 0
const DST = DS.stube ?? [40, 38.21, 33.95, 18.57, 6];
const DBT = DS.bundestag ?? [40, 29.74, 19.28, 13.75, 6];

// mundo de um ponto de tela (sx, sy) para a câmera [cx, cy, z], na profundidade d
type C3 = [number, number, number];
const W = (sx: number, sy: number, d: number, c: C3): V2 => [c[0] + ((sx - 540) * (d - c[2])) / F, c[1] + ((sy - 960) * (d - c[2])) / F];
const px2 = (sx: number, d: number, z: number) => (sx * (d - z)) / F;      // mundo que aparece com sx px na câmera em z

// ---------- cenário com filtro (noite na sala, escuridão no saguão) ----------
const Fatia: React.FC<{ src: string; f: (t: number) => string }> = ({ src, f }) => {
  const t = useNow(), fl = f(t);
  return <Img src={staticFile(`glaube/prof/${src}`)} maxRetries={10}
    style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "block", filter: fl === "none" ? undefined : fl }} />;
};
const fatias = (nome: string, ds: number[], f: (t: number) => string, extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  ds.map((d, i) => ({ html: <div style={{ position: "relative", width: 1600, height: 2400 }}><Fatia src={`${nome}-p${i}.png`} f={f} /></div>,
    w: 1600, h: 2400, x: 0, y: 0, d, sharp: true, ...extra(i) }));
const NOITE = "brightness(0.42) saturate(0.82)";             // noite em âmbar escuro (como o cap. 3): o azul do canal é só o do estúdio

// camada presa à lente (não anda com a câmera): centro na tela (sx, sy), w × h px de tela; d tem de ficar à frente de tudo
const lente = (cam: Key[], d: number, sx: number, sy: number, w: number, h: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t), k = (d - c[3]) / d, o = extra.mv ? extra.mv(t).o : undefined;
    return { dx: ((c[1] + ((sx - 540) * (d - c[3])) / F) * F) / d, dy: ((c[2] + ((sy - 960) * (d - c[3])) / F) * F) / d, s: k, o }; },
});

// ---------- peças ----------
// cartão de papel com dois tempos (1ª linha na palavra, 2ª na outra), preso por um fio vermelho que sobe para fora do quadro
const Karte: React.FC<{ w: number; h: number; l1: string; l2: string; t1: number; t2: number }> = ({ w, h, l1, l2, t1, t2 }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - t1) / 0.22, 2);
  const on2 = t >= t2, pop2 = on2 ? 0.6 + 0.4 * backOut((t - t2) / 0.22, 2) : 1;
  const fs = Math.min(h / 3.1, w / (Math.max(l1.length, l2.length) * 0.56 + 1.4));
  const sw = 1 + 0.8 * Math.sin(t * 1.7);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${sw}deg)`, transformOrigin: "50% -60%" }}>
      <div style={{ position: "relative", transform: `scale(${pop})`, background: FACE, color: TINTA, border: `${fs * 0.09}px solid ${TINTA}`, borderRadius: fs * 0.12,
        boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.45)`, padding: `${fs * 0.16}px ${fs * 0.45}px`, fontFamily: "Anton", fontSize: fs, lineHeight: 1.12, textAlign: "center", whiteSpace: "nowrap" }}>
        <div style={{ position: "absolute", left: "50%", bottom: "100%", width: fs * 0.08, marginLeft: -fs * 0.04, height: 1400, background: RUBI }} />
        <div style={{ position: "absolute", left: "50%", top: -fs * 0.12, width: fs * 0.24, height: fs * 0.24, marginLeft: -fs * 0.12, borderRadius: "50%", background: RUBI, border: `${fs * 0.05}px solid ${TINTA}` }} />
        <div style={{ color: RUBI }}>{l1}</div>
        <div style={{ visibility: on2 ? "visible" : "hidden", transform: `scale(${pop2})` }}>{l2}</div>
      </div>
    </div>
  );
};
// a sombra da roda na parede: a roda de 24 velas (rad 1) encolhe em «schrumpfen musste» e em «übrig» vira a coroa de 4
const Schatten: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 146.97, 147.77)), k = 1 - 0.68 * p, vier = t >= 148.85;
  const pop = vier ? 1 + 0.1 * Math.max(0, 1 - (t - 148.85) / 0.2) : 1, o = lin(t, 146.9, 147.0) * 0.85;
  return (
    <div style={{ width: w, height: h, opacity: o, filter: "brightness(0)", transform: `scale(${k * pop})`, transformOrigin: "50% 74%" }}>
      {vier ? <Kranz w={w} h={h} n={4} id="ks4" /> : <Kranz w={w} h={h} n={24} rad={1} id="ks24" />}
    </div>
  );
};
const Glut: React.FC<{ o: (t: number) => number }> = ({ o }) => {
  const t = useNow(), v = o(t) * (0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 5.3));
  return <div style={{ width: "100%", height: "100%", opacity: v,
    background: "radial-gradient(ellipse at 50% 50%, rgba(247,201,72,.55) 0%, rgba(247,190,60,.22) 38%, rgba(247,190,60,0) 70%)" }} />;
};
// a janela da sala, de noite, acende com o saguão do Bundestag (portal recortado no vidro; as cortinas ficam na frente)
const P_W = 547, P_H = 820, D_PORTAL = 39;
const JANELA = { x0: 655, x1: 916, y0: 172, y1: 638 };          // vidro da janela na pintura
const PORTAL_C: V2 = [787, 403];                                 // centro do portal na pintura
const Janela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), o = lin(t, 154.86, 155.0);
  const fx = (px: number) => ((px - (PORTAL_C[0] - P_W / 2 / PX)) / (P_W / PX)) * 100, fy = (py: number) => ((py - (PORTAL_C[1] - P_H / 2 / PX)) / (P_H / PX)) * 100;
  const clip = `inset(${fy(JANELA.y0)}% ${100 - fx(JANELA.x1)}% ${100 - fy(JANELA.y1)}% ${fx(JANELA.x0)}%)`;
  return (
    <div style={{ width: w, height: h, opacity: o, clipPath: clip }}>
      <Img src={staticFile("glaube/bundestag.jpg")} maxRetries={10} style={{ width: w, height: h, objectFit: "cover", display: "block" }} />
    </div>
  );
};
// íris de âmbar presa à lente, com o furo centrado em (540, 1300) de tela: fecha (aberta → chapada) ou abre
const Iris: React.FC<{ t0: number; t1: number; abre: boolean; sy?: number }> = ({ t0, t1, abre, sy = 1300 }) => {
  const t = useNow(), p = lin(t, t0, t1), r = 1700 * (abre ? Math.pow(p, 1.6) : Math.pow(1 - p, 1.6));
  const mask = r <= 0.5 ? undefined : `radial-gradient(circle at 700px ${sy + 240}px, rgba(0,0,0,0) ${r}px, #000 ${r + 4}px)`;
  return <div style={{ width: 1400, height: 2400, background: AMBAR, WebkitMaskImage: mask, maskImage: mask }} />;
};
const Plakat: React.FC<{ w: number; h: number; t0: number; txt: string; pulso?: number }> = ({ w, h, t0, txt, pulso }) => {
  const t = useNow(), pop = (0.6 + 0.4 * backOut((t - t0) / 0.22, 2)) * (pulso !== undefined && t >= pulso ? 1 + 0.12 * Math.max(0, 1 - (t - pulso) / 0.2) : 1);
  const fs = Math.min(h * 0.62, w / (txt.length * 0.56 + 1.4));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop})`, background: TINTA, color: FACE, borderLeft: `${fs * 0.22}px solid ${RUBI}`, padding: `${fs * 0.14}px ${fs * 0.4}px`,
        fontFamily: "Anton", fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap", boxShadow: `0 ${fs * 0.12}px 0 rgba(0,0,0,.4)` }}>{txt}</div>
    </div>
  );
};
// a pergunta: GLAUBE · ODER · BRAUCH? (cada lado acende na palavra)
const Frage: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pop = 0.6 + 0.4 * backOut((t - 161.21) / 0.22, 2);
  const fs = Math.min(h * 0.56, w / 11.6);
  const parte = (s: string, t0: number) => {
    const lit = t >= t0, k = lit ? 1 + 0.12 * Math.max(0, 1 - (t - t0) / 0.25) : 1;
    return <span style={{ background: lit ? AMBAR : "transparent", padding: `0 ${fs * 0.14}px`, borderRadius: fs * 0.1, transform: `scale(${k})`, display: "inline-block" }}>{s}</span>;
  };
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop})`, background: FACE, color: TINTA, border: `${fs * 0.09}px solid ${TINTA}`, borderRadius: fs * 0.14, boxShadow: `0 ${fs * 0.14}px 0 rgba(0,0,0,.4)`,
        padding: `${fs * 0.2}px ${fs * 0.4}px`, fontFamily: "Anton", fontSize: fs, lineHeight: 1.1, whiteSpace: "nowrap", display: "flex", gap: fs * 0.3, alignItems: "center" }}>
        {parte("GLAUBE", 162.97)}<span style={{ color: RUBI }}>ODER</span>{parte("BRAUCH?", 164.21)}
      </div>
    </div>
  );
};
// o versículo (Johannes 1,5), palavra a palavra
const Vers: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), pop = 0.75 + 0.25 * backOut((t - 164.55) / 0.25, 2);
  const o = (a: number) => lin(t, a, a + 0.1), fs = h * 0.24;
  return (
    <div style={{ width: w, height: h, transform: `scale(${pop})`, background: FOLHA, border: `${h * 0.025}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: `0 ${h * 0.04}px 0 rgba(0,0,0,.5)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FRAKTUR, color: TINTA, fontSize: fs, lineHeight: 1.12, textAlign: "center" }}>
      <div style={{ whiteSpace: "nowrap" }}>
        <span style={{ opacity: o(164.62) }}>„Das </span><span style={{ opacity: o(164.8), color: RUBI }}>Licht </span><span style={{ opacity: o(164.95) }}>scheint</span>
      </div>
      <div style={{ whiteSpace: "nowrap" }}><span style={{ opacity: o(165.22) }}>in der </span><span style={{ opacity: o(165.44) }}>Finsternis.“</span></div>
      <div style={{ fontFamily: "Anton", fontSize: fs * 0.68, color: RUBI, marginTop: fs * 0.1, opacity: o(164.62) }}>Johannes 1,5</div>
    </div>
  );
};
// fumaça das 4 velas recém-apagadas (só nos primeiros 0,3 s do plano final; o último quadro é o quadro 0 limpo)
const Fumo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), u = lin(t, T_FIM, T_FIM + 0.3);
  const vh = h * 0.36;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      {[0, 1, 2, 3].map((i) => { const [fx, fy] = velaXY(i), x = fx * w, y = fy * h;
        return <path key={i} d={`M${x} ${y} q${vh * 0.18} ${-vh * 0.2} 0 ${-vh * 0.4} t0 ${-vh * 0.4}`} fill="none" stroke={FACE} strokeOpacity={0.8 * (1 - u)}
          strokeWidth={4} strokeLinecap="round" transform={`translate(0 ${-vh * 0.3 * u})`} />; })}
    </svg>
  );
};
const Dim: React.FC<{ e: (t: number) => number; children: React.ReactNode }> = ({ e, children }) => {
  const v = e(useNow());
  return <div style={{ width: "100%", height: "100%", filter: v > 0.001 ? `brightness(${1 - 0.55 * v})` : undefined }}>{children}</div>;
};

// ================= 1. a sala à noite (140,3 → 155,87) =================
const KX = pxw(-390, D_KONRAD), KY = pxw(1900 - 960, D_KONRAD), KH = pxw(620, D_KONRAD);   // o Konrad do quadro 0
const kranzLayer = (luz: (i: number, t: number) => number, id: string, extra: Partial<Layer> = {}) =>
  H((w, h) => <Kranz w={w} h={h} luz={luz} id={id} />, KRANZ_W[0], KRANZ_W[1], D_KRANZ, pxw(KRANZ0.w, D_KRANZ), pxw(KRANZ0.h, D_KRANZ), { sharp: true, ...extra });
const mesaLayer = H((w, h) => <Mesa w={w} h={h} />, 0, pxw(1560 + 200 - 960, D_MESA), D_MESA, pxw(1400, D_MESA), pxw(400, D_MESA), { sharp: true });

// câmera (mundo): T_RUBI = colada no caminho vermelho, dentro do anel da coroa (a coroa fica atrás da lente e não é desenhada)
// O vermelho chapado (a toalha colada na lente) segura até 4213 e sai num corte seco para a mesa de perto, com a toalha
// vermelha em primeiro plano; daí a câmera recua até a sala inteira (o recuo de dentro do anel quebrava o 2º quadro: f4210).
const T_RUBI_FIM = 4213 / 30;
const F_TOALHA: V2 = [-30, 60], Z_TOALHA = 0.6;
const F_WIDE: V2 = [0, 60], F_KR: V2 = [-30, 25], F_ROM: V2 = [-50, 0], F_RAD: V2 = [-150, 15];
// a tese: o Konrad dá a volta e fica na frente da mesa (d 6,5, pés no chão da frente), grande à esquerda, rosto em (380, 700);
// a coroa acesa à direita, chamas em y ≈ 1180–1410 (terço de baixo)
const Z_TH = 0.5, F_TH: V2 = [-27.6, 40], D_KT = 6.5;
const KT_HW = 813, KT_X = F_TH[0] + ((380 - 540) * (D_KT - Z_TH)) / F, KT_ROSTO = F_TH[1] + ((700 - 960) * (D_KT - Z_TH)) / F;
const KT_Y = KT_ROSTO + (509 * KT_HW) / 627;
const Z_FE = 2.0, F_FE: V2 = [590, -731];
const PORTAL_W: V2 = [(PORTAL_C[0] - 512) * PX * D_PORTAL / F, (PORTAL_C[1] - 768) * PX * D_PORTAL / F];
const mergulho = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / 2400), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
const CAM1: Key[] = [
  K(A, F_TOALHA, Z_TOALHA), K(T_RUBI_FIM, F_TOALHA, Z_TOALHA - 0.05, 0, "l"),
  K(141.25, F_WIDE, -0.8, 0, "o"), K(141.9, F_WIDE, -0.7, 0, "l"),
  K(142.3, F_KR, 0.45, 0, "o"), K(143.05, F_KR, 0.5, 0, "l"),
  K(143.42, F_ROM, 0.3, 0, "o"), K(146.6, F_ROM, 0.35, 0, "l"),
  K(146.95, F_RAD, 0.9, 0, "o"), K(149.2, F_RAD, 1.0, 0, "l"),
  K(149.65, F_TH, Z_TH, 0, "o"), K(153.45, F_TH, Z_TH, 0, "l"),          // a tese: travada
  K(153.95, F_FE, Z_FE, 0, "o"), K(154.95, F_FE, Z_FE + 0.1, 0, "l"),
  ...mergulho(154.95, T_BT, F_FE, Z_FE + 0.1, PORTAL_W, D_PORTAL, P_H),
];

const konN: Chave[] = [
  [0, { expr: "nachdenklich", olhar: [16, 14], cab: 4, boca: "fala" }],
  [141.21, { expr: "wissend", olhar: [0, 2], cab: 0, bd1: -120, bd2: -30 }], ...pulo(141.21, 22),
  [142.16, { expr: "aha", olhar: [16, 8], bd1: -55, bd2: -10 }],
  [142.53, { expr: "begeistert" }], ...pulo(142.53, 26),
  [143.24, { expr: "wissend", olhar: [6, -16], bd1: -150, bd2: -6, cab: -4 }],
  [144.67, { expr: "aha", olhar: [0, -10] }],
  [145.73, { bd1: -6, bd2: -4, cab: 0, olhar: [-10, -14] }],
  [146.51, { expr: "nachdenklich", olhar: [-16, -16], cab: -6 }],
  [146.97, { expr: "ueberrascht", bd1: -90, bd2: -20, be1: 90, be2: 20 }], ...pulo(146.97, 22),
  [147.77, { bd1: -40, bd2: -60, be1: 40, be2: 60, expr: "verwirrt" }],
  [148.85, { expr: "aha", olhar: [-12, -12], bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [149.4, { expr: "wissend", olhar: [0, 0], cab: 0 }],
  [149.89, { bd1: 25, bd2: 125 }],                                            // «bin überzeugt»: a mão no peito
  [150.43, { expr: "begeistert" }], ...pulo(150.43, 20),
  [150.92, { expr: "wissend", bd1: -150, bd2: -8 }],                         // dedo erguido
  [151.45, { cab: -9 }, 0.12], [151.62, { cab: 9 }, 0.12], [151.8, { cab: -6 }, 0.12], [152.0, { cab: 0 }, 0.15],   // «keine Kerzen»
  [152.59, { expr: "ehrfuerchtig", olhar: [0, -10], bd1: -45, bd2: -40, be1: 45, be2: 40 }],
  [153.31, { bd1: -6, bd2: -4, be1: 6, be2: 4 }],
  [153.98, { expr: "verwirrt", olhar: [18, -16], cab: 6 }],
  [154.86, { expr: "ueberrascht", bd1: -110, bd2: -20 }], ...pulo(154.86, 24),
];
const konRig = pose(konN.filter(([t]) => t < 149), KONRAD0);
const konRigT = pose([[0, { expr: "wissend", olhar: [0, 0], boca: "fala" }], ...andar(149.15, 0.45), ...konN.filter(([t]) => t >= 149.3)]);

const L1: Layer[] = [
  ...fatias("stube", DST, () => NOITE, (i) => (i === 3 ? { mv: (t) => ({ o: 1 - lin(t, 155.05, 155.25) }), to: 155.3 } : {})),
  // a luz das velas na parede (atrás da coroa e da mesa)
  H(() => <Glut o={(t) => 0.55 * lin(t, 142.53, 142.75)} />, pxw(630 - 540, 18.5), pxw(1300 - 960, 18.5), 18.5, px2(1500, 18.5, 0), px2(1300, 18.5, 0), { from: 142.5 }),
  // a sombra da roda na parede
  H((w, h) => <Schatten w={w} h={h} />, (470 - 512) * PX * 38.1 / F, (600 - 768) * PX * 38.1 / F, 38.1, px2(1300, 38.1, 0.5), px2(884, 38.1, 0.5), { from: 146.9, to: 149.6 }),
  // a janela que vira portal (entre a parede e o vidro)
  H((w, h) => <Janela w={w} h={h} />, PORTAL_W[0], PORTAL_W[1], D_PORTAL, (P_W * D_PORTAL) / F, (P_H * D_PORTAL) / F, { from: 154.8 }),
  // o Konrad atrás da mesa sai pela esquerda em «übrig waren» e volta pela frente da mesa para a tese
  // (um de cada vez: o sentado sai pela borda até 149,15; só então o em pé começa a entrar)
  boneco("konrad", KX, KY, D_KONRAD, KH, pose([...konN.filter(([t]) => t < 148.9), ...andar(148.9, 0.25)], KONRAD0),
    { sharp: true, to: 149.15, caminho: vem(148.9, 0.25, [KX, KY], [KX - 600, KY], 1, 1, (p) => p) }),
  boneco("konrad", KT_X, KT_Y, D_KT, KT_HW, konRigT, { sharp: true, from: 149.15, caminho: vem(149.15, 0.45, [KT_X - 650, KT_Y], [KT_X, KT_Y]) }),
  mesaLayer,
  kranzLayer((i, t) => (t >= 142.53 ? 1 : 0), "kn"),
  H(() => <Glut o={(t) => 0.5 * lin(t, 142.53, 142.7)} />, pxw(630 - 540, 6.95), pxw(1330 - 960, 6.95), 6.95, px2(900, 6.95, 0), px2(700, 6.95, 0), { from: 142.5 }),
  T("WARUM VIER?", 0, pxw(330 - 960, D_PLACA0), D_PLACA0, 92, 141.39, PLACA, 0, 143.1),
  lente(CAM1, 3, 540, 960, 1400, 2400, <div style={{ width: 1400, height: 2400, background: RUBI }} />, { to: T_RUBI_FIM - 0.001 }),
  // os dois cartões perto da lente
  // os dois cartões presos à lente (não andam quando a câmera vai do cartão de Roma para a parede)
  lente(CAM1, 3.5, 540, 470, 820, 360, <Karte w={820} h={360} l1="ROM:" l2="4 SONNTAGE" t1={143.34} t2={143.6} />, { from: 143.34, to: 146.6 }),
  lente(CAM1, 3.5, 540, 400, 900, 380, <Karte w={900} h={380} l1="HAMBURG:" l2="DAS RAD SCHRUMPFT" t1={146.85} t2={147.39} />, { from: 146.85, to: 149.15 }),
];
const s1: Shot = { a: A, b: T_BT, fade: 0, cam: CAM1, focus: 8, layers: L1, atmos: { poeira: 12, seed: 61 } };

// ================= 2. o saguão do Bundestag (155,87 → 166,47) =================
const D3 = DBT[3] - 0.01;                                    // a coroa no chão do saguão (fatia p3)
const DK = DBT[2] - 0.01;                                    // o Konrad no chão junto às portas (fatia p2), atrás da coroa
const KB_W = 740, KB_H = 500;                                 // a coroa grande, px de tela em z = 0
const KB_C: V2 = [0, ((1165 - 768) * PX * D3) / F - 0.24 * ((KB_H * D3) / F)];   // anel no chão em y 1165 da pintura; box: anel em 0,74 h
const KONB = { x: ((280 - 512) * PX * DK) / F, y: ((1065 - 768) * PX * DK) / F, h: (700 * DK) / F };
const escuro = (t: number) => lin(t, 164.55, 165.35);
const filtroB = (t: number) => { const e = escuro(t); return e <= 0.001 ? "none" : `brightness(${(1 - 0.82 * e).toFixed(3)}) saturate(${(1 - 0.3 * e).toFixed(3)})`; };
const luz24 = (i: number, t: number) => (t >= 158.33 + i * 0.008 ? 1 : 0);
// a chama da vela 5 (a da frente, no meio): alvo do mergulho final
const CH5: V2 = (() => { const [fx, fy] = velaXY(5, 24), w = (KB_W * D3) / F, h = (KB_H * D3) / F;
  return [KB_C[0] + (fx - 0.5) * w, KB_C[1] + (fy - 0.5) * h - h * 0.045]; })();
const chamaEm = (z: number, alvo: V2, d: number, sy = 1300): V2 => [alvo[0], alvo[1] - ((sy - 960) * (d - z)) / F];   // câmera que põe o alvo em (540, sy)

const B1: V2 = [-80, -20], B2: V2 = [-260, 250], B3: V2 = [-250, 100];
const KON_ROSTO_Y = KONB.y - (19 + 490) * (KONB.h / 627);
const Z_DU = 5.0, BDU: V2 = [KONB.x + (90 * (DK - Z_DU)) / F, KON_ROSTO_Y + (280 * (DK - Z_DU)) / F];   // rosto do Konrad em (450, 680)
const BV: V2 = [-200, 150], Z_V = 2.5;
const Z_CH = D3 - 1.45;
const CAM2: Key[] = [
  K(T_BT, [0, 0], 0),
  K(156.35, B1, 1.0, 0, "o"), K(157.0, B1, 1.1, 0, "l"),
  K(157.45, B2, 1.8, 0, "o"), K(159.35, B2, 1.9, 0, "l"),
  K(159.75, B3, 3.2, 0, "o"), K(160.95, B3, 3.3, 0, "l"),
  K(161.3, BDU, Z_DU, 0, "o"), K(164.25, BDU, Z_DU, 0, "l"),
  K(164.5, BV, Z_V, 0, "o"), K(166.21, BV, Z_V, 0, "l"),             // o versículo: travada
  K(166.29, chamaEm(Z_V + 2.5, CH5, D3), Z_V + 2.5, 0, "i"),
  K(T_LAR, chamaEm(Z_CH, CH5, D3), Z_CH, 0, "l"),
];
const konB: Chave[] = [
  [0, { expr: "ehrfuerchtig", olhar: [16, 10], boca: "fala" }],
  [156.3, { expr: "wissend", olhar: [4, 0] }],
  [157.46, { expr: "wissend", bd1: -62, bd2: -14, olhar: [16, 8] }],
  [158.33, { expr: "aha" }], ...pulo(158.33, 24),
  [159.01, { expr: "begeistert", bd1: -140, bd2: -10, be1: 140, be2: 10 }], ...pulo(159.01, 34),
  [159.63, { expr: "wissend", bd1: -110, bd2: -20, be1: 6, be2: 4, olhar: [10, -16], cab: 6 }],
  [160.97, { expr: "wissend", olhar: [0, 4], cab: 0, bd1: -80, bd2: -30 }], ...pulo(161.21, 22),
  [162.06, { expr: "nachdenklich", bd1: -6, bd2: -4, olhar: [-6, -8] }],
  [162.97, { expr: "ehrfuerchtig", bd1: -140, bd2: -10, olhar: [10, -12] }],
  [163.43, { expr: "skeptisch", bd1: -6, bd2: -4, be1: 140, be2: 10, olhar: [-10, -12] }],
  [164.3, { expr: "ehrfuerchtig", be1: 6, be2: 4, olhar: [16, 12], cab: 4 }],
];
const konBRig = pose(konB);
const KONB_L = boneco("konrad", KONB.x, KONB.y, DK, KONB.h, konBRig, { sharp: true });
const someP4 = (t: number) => ({ o: 1 - lin(t, 166.21, 166.3) });       // a fatia da frente sai antes de a câmera mergulhar no chão
const LB: Layer[] = [
  ...fatias("bundestag", DBT, filtroB, (i) => (i === 4 ? { to: 166.3, mv: someP4 } : {})),
  // chão escuro sob a fatia da frente (a pintura acaba em y 1536)
  H(() => <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #2a1a0c 0%, #140b05 30%, #0b0603 100%)" }} />,
    0, 720 + 700, DBT[4] + 0.01, 3000, 1400, { to: 166.3, mv: someP4 }),
  // brilho em volta da coroa (forte no escuro)
  H(() => <Glut o={(t) => 0.35 * lin(t, 158.33, 158.6) + 0.6 * escuro(t)} />, KB_C[0], KB_C[1] - (40 * D3) / F, D3 + 0.02, (1500 * D3) / F, (1000 * D3) / F, { from: 158.3 }),
  { ...KONB_L, html: <Dim e={escuro}>{KONB_L.html}</Dim> },
  H((w, h) => <Kranz w={w} h={h} n={24} luz={luz24} id="kb" />, KB_C[0], KB_C[1], D3, (KB_W * D3) / F, (KB_H * D3) / F, { sharp: true }),
];
// placas presas à lente
const LB_LENTE: Layer[] = [
  lente(CAM2, 5.5, 540, 440, 900, 230, <Plakat w={900} h={230} t0={159.01} txt="BUNDESTAG" />, { from: 159.01, to: 160.75 }),
  lente(CAM2, 5.6, 540, 400, 1000, 230, <Frage w={1000} h={230} />, { from: 161.21, to: 164.42 }),
  lente(CAM2, 5.7, 540, 380, 960, 400, <Vers w={960} h={400} />, { from: 164.55, to: 166.25 }),
  lente(CAM2, Z_CH + 0.3, 540, 960, 1400, 2400, <Iris t0={166.21} t1={166.44} abre={false} />, { from: 166.21 }),
];
const LB_ALL = [...LB, ...LB_LENTE];
const atmB = { poeira: 14, seed: 83 };
const s2: Shot = { a: T_BT, b: T_DU, fade: 0, cam: CAM2, focus: 14, layers: LB_ALL, hits: [159.01], atmos: { ...atmB, raios: { x: 0.5, ang: 0, forca: 0.3 } } };
const s3: Shot = { a: T_DU, b: T_VERS, fade: 0, cam: CAM2, focus: 14, layers: LB_ALL, atmos: { ...atmB, raios: { x: 0.5, ang: 0, forca: 0.3 } } };
const s4: Shot = { a: T_VERS, b: T_LAR, fade: 0, cam: CAM2, focus: 14, layers: LB_ALL, atmos: atmB };

// ================= 3. a mesa: do âmbar ao quadro 0 (166,47 → 168,5) =================
const CH3 = chama0(3), Z_A = 5.2;
const CAM_A: Key[] = [
  K(T_LAR, chamaEm(Z_A, CH3, D_KRANZ, 1380), Z_A),
  K(166.75, chamaEm(Z_A - 0.2, CH3, D_KRANZ, 1380), Z_A - 0.2, 0, "l"),
  K(167.95, [0, 0], 0, 0, "o"), K(T_FIM, [0, 0], 0, 0, "l"),
];
const konA: Chave[] = [
  [0, { expr: "wissend", olhar: [4, 0], cab: 0, boca: "fala" }],
  [166.97, { expr: "wissend", olhar: [14, 10], bd1: -50, bd2: -20 }],
  [167.41, { expr: "nachdenklich", olhar: [16, 14], cab: 4, bd1: -6, bd2: -4 }],
];
// a placa «WARUM VIER?» do quadro 0 só entra quando cabe inteira no quadro (167,2; a conta da câmera dá o topo em y ≈ 100),
// com o pulo assentado antes de 168,03: no corte para o quadro 0 ela é a mesma
const s5: Shot = { a: T_LAR, b: T_FIM, fade: 0, cam: CAM_A, focus: 10,
  layers: [...abertura(() => 1, konA, [lente(CAM_A, Z_A + 0.35, 540, 960, 1400, 2400, <Iris t0={T_LAR} t1={166.75} abre sy={1380} />, { to: 166.76 })])
    .filter((l) => l.d !== D_PLACA0), T("WARUM VIER?", 0, pxw(330 - 960, D_PLACA0), D_PLACA0, 92, 167.2, PLACA)] };
// o laço: o quadro 0 exato (camadas do quadro 0 congeladas no instante 0) e a fumaça das 4 velas, que some antes do fim
const FUMO = H((w, h) => <Fumo w={w} h={h} />, KRANZ_W[0], KRANZ_W[1], D_KRANZ - 0.01, pxw(KRANZ0.w, D_KRANZ), pxw(KRANZ0.h, D_KRANZ), { to: T_FIM + 0.31 });
const s6: Shot = { a: T_FIM, b: B, fade: 0, cam: [[T_FIM, 0, 0, 0, 0]], focus: 10,
  layers: [...abertura().map((l) => (l.html ? { ...l, html: <Freeze frame={0}>{l.html}</Freeze> } : l)), FUMO] };

export const CAP6: Shot[] = [s1, s2, s3, s4, s5, s6];
