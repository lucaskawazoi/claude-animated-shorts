// ECL1 «Pompeya, la última semana» · a MESMA abertura (75,6 s, 16:9) no traço ULTRA-REALISTA que o Lucas escolheu na Ilha
// (ECH, 17/12): composição EdtEcl1Real. Mesma voz, tempos, textos da época, cartões, selos e legendas da EdtEcl1Abertura
// (filme.tsx, de onde vêm os componentes); os cenários desenhados viram clipes Kling (public/edt/ecl1/real/, pedidos em
// H/pedidos/real/). Regras (Lucas 17/12, movimento com intenção): o movimento vem DO clipe; câmera digital só nos fundos
// parados (r06 painel, r10 papel, as duas pinturas) e no mergulho da rachadura (≤ 0,6 s); corte seco entre lugares;
// pintura → realista por dissolução (1,2 s). Texto preso ao suporte (painel, papel, parede) anda junto com a câmera.
// Entrega: H/MONTAGEM-real.md.
import React, { useContext } from "react";
import { ModoFilme } from "./modo-filme";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption, FPS } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import { Stamp, lin } from "../camadas";
import { outC } from "../kit";
import { ANUNCIO, CARDS, Escrito, FELL, Nome, PENA, PINTADO, Pintura, Pregunta, Quadro, RISCO, SELOS, SeloTela, Titulo, Vira, escuroAt } from "./filme";
import type { Fila, Frase } from "./filme";
import Wd from "./palavras.json";

const D = "edt/ecl1/real/", W = 1920, H = 1080;
type Word = { text: string; start: number; end: number };

// ---------- câmera sobre o quadro: tela = (x, y) + s · fonte ----------
type Cam = { s: number; x: number; y: number };
const io = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
// ponto (ox, oy) do quadro na posição (qx, qy) da tela, escala s; preso para a borda do quadro nunca aparecer
export const ancora = (s: number, ox: number, oy: number, qx: number, qy: number): Cam => {
  const k = Math.max(1, s);
  return { s: k, x: Math.min(0, Math.max(W - k * W, qx - k * ox)), y: Math.min(0, Math.max(H - k * H, qy - k * oy)) };
};

// ---------- clipe: OffthreadVideo dentro de uma Sequence (o tempo do vídeo é relativo; o resto usa o tempo absoluto) ----------
const Clip: React.FC<{ src: string; a: number; b: number; de?: number; vel?: number; filtro?: string; estilo?: React.CSSProperties }> =
  ({ src, a, b, de = 0, vel = 1, filtro, estilo }) => (
    <Sequence from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)} layout="none">
      <OffthreadVideo src={staticFile(`${D}${src}.mp4`)} trimBefore={Math.round(de * FPS)} playbackRate={vel} muted
        style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: filtro, ...estilo }} />
    </Sequence>
  );
// fundo parado 1536×1024 com o corte 16:9 do coordenador (crop=1536:864:0:80) → 1920×1080
const Parado: React.FC<{ src: string }> = ({ src }) =>
  <Img src={staticFile(`${D}${src}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: -100, width: W, height: 1280 }} />;

// ---------- texto no papel em perspectiva: caixa w×h levada ao quadrilátero (homografia em matrix3d) ----------
type P2 = [number, number];
const homografia = (w: number, h: number, q: [P2, P2, P2, P2]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q; // cima-esq, cima-dir, baixo-dir, baixo-esq
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
};
const bil = (q: [P2, P2, P2, P2], u: number, v: number): P2 => {
  const [A, B, C, Dd] = q;
  return [0, 1].map((i) => (1 - u) * (1 - v) * A[i] + u * (1 - v) * B[i] + u * v * C[i] + (1 - u) * v * Dd[i]) as P2;
};
const NoPapel: React.FC<{ q: [P2, P2, P2, P2]; w: number; h: number; children: React.ReactNode }> = ({ q, w, h, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0", transform: homografia(w, h, q) }}>{children}</div>
);

// ---------- peças de tela ----------
// nome colado em quem ele nomeia (centro cx, cy); letra do nome 60 px, do subtítulo 30 px
const nome = (t: number, nm: string, sub: string | undefined, from: number, cx: number, cy: number, to?: number, h = 150) =>
  t >= from && (to === undefined || t < to) ? (
    <div style={{ position: "absolute", left: cx - 600, top: cy - h / 2 }}><Nome w={1200} h={h} nome={nm} sub={sub} from={from} to={to} /></div>
  ) : null;
// carimbo sobre fundo escuro: etiqueta de papel (o carimbo em multiply some na madeira escura)
// (fs = letra do carimbo; a largura sai do texto: ≈ 0,56 fs por letra)
const Etiqueta: React.FC<{ txt: string; from: number; fs: number; rot: number }> = ({ txt, from, fs, rot }) => {
  const t = useCurrentFrame() / FPS, p = outC((t - from) / 0.12), w = txt.length * fs * 0.56 + fs * 1.2;
  return (
    <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(${rot}deg) scale(${0.9 + 0.1 * p})`, opacity: p,
      boxShadow: "0 10px 24px rgba(0,0,0,.6)", isolation: "isolate" }}>
      <Stamp txt={txt} from={from} rot={0} w={w} h={fs / 0.55} />
    </div>
  );
};
const TINTA_CLARA: React.CSSProperties = { fontFamily: FELL, color: "#f4e6c8", textShadow: "0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)" };
// cartão de perto do grafite da taberna (reboco), com o texto que se risca e vira espanhol
const Reboco: React.FC<{ w: number; h: number; from: number; children: React.ReactNode }> = ({ w, h, from, children }) => {
  const t = useCurrentFrame() / FPS, p = outC((t - from) / 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: p, transform: `translateY(${(1 - p) * 30}px) rotate(-1.5deg)`,
      background: "radial-gradient(ellipse at 40% 35%, #e9e1d2, #cfc3ae 75%, #b9ab93)", boxShadow: "0 18px 40px rgba(0,0,0,.65), inset 0 0 40px rgba(90,70,50,.35)",
      border: "3px solid rgba(70,52,36,.55)" }}>{children}</div>
  );
};
// buraco na rachadura com a escavação (quadro 0 do r09) dentro, fixa na tela: o mergulho termina no 1º quadro do clipe seguinte
const POLI = "polygon(6% 3%, 22% 0%, 31% 4%, 47% 1%, 58% 5%, 74% 0%, 94% 4%, 100% 19%, 96% 33%, 100% 52%, 97% 71%, 100% 88%, 92% 100%, 71% 96%, 55% 100%, 38% 97%, 21% 100%, 4% 95%, 0% 77%, 3% 58%, 0% 38%, 4% 20%)";
const Fenda: React.FC<{ cx: number; cy: number; L: number; filtro: string }> = ({ cx, cy, L, filtro }) => (
  <>
    <div style={{ position: "absolute", left: cx - L * 0.56, top: cy - L * 0.56, width: L * 1.12, height: L * 1.12, background: "#140d08", clipPath: POLI }} />
    <div style={{ position: "absolute", left: cx - L / 2, top: cy - L / 2, width: L, height: L, clipPath: POLI, overflow: "hidden" }}>
      <Img src={staticFile(`${D}r09-q0.jpg`)} maxRetries={10} style={{ position: "absolute", left: L / 2 - cx, top: L / 2 - cy, width: W, height: H, filter: filtro }} />
    </div>
  </>
);

// ---------- planos ----------
type Plano = { id: string; a: number; b: number; cam?: (t: number) => Cam; fundo: (t: number) => React.ReactNode; tela?: (t: number) => React.ReactNode };
const P: Plano[] = [];
const COPISTA = "brightness(1.16) contrast(1.04)";

// S1 · 0–6,0 · a rua treme no próprio clipe; título no quadro 0 (Sobre), no canto escuro das ânforas, longe do rosto de Iris
P.push({ id: "S1", a: 0, b: 6.0, fundo: () => <Clip src="r01-calle" a={0} b={6.0} /> });
// S2 · 6,0–7,85 · Plínio escreve; nome sobre a janela (o rosto fica em x 820–1000); cartão do manuscrito à esquerda (CARDS)
P.push({ id: "S2", a: 6.0, b: 7.85, fundo: () => <Clip src="r02-plinio" a={6.0} b={7.85} />,
  tela: (t) => nome(t, "PLINIO EL JOVEN", "TESTIGO · CARTAS 6.20", 6.3, 1450, 400) });
// S3 · 7,85–13,45 · o mesmo clipe continua (o empurrão do Kling chega ao rolo), lento e desfocado; um texto por vez:
// o latim se escreve e fica ≈ 1,5 s, some; cada frase em espanhol entra sozinha no tempo da voz (como na desenhada)
{
  const la = [{ t: "Praecesserat per multos dies", w: [7.88, 8.15] as [number, number] }, { t: "tremor terrae, minus formidolosus", w: [8.15, 8.45] as [number, number] },
    { t: "quia Campaniae solitus.", w: [8.45, 8.65] as [number, number] }];
  const frases: Frase[] = [
    { l: ["Hubo temblores", "durante muchos días,"], a: 9.6, b: 10.45 },
    { l: ["poco temidos", "porque son normales"], a: 10.45, b: 11.88 },
    { l: ["en Campania."], a: 11.88, b: 14 },
  ];
  P.push({ id: "S3", a: 7.85, b: 13.45, cam: () => ancora(1.06, 960, 540, 960, 540),
    fundo: (t) => { const k = lin(t, 7.85, 8.3); return <Clip src="r02-plinio" a={7.85} b={13.45} de={1.85} vel={0.56} filtro={`blur(${9 * k}px) brightness(${1 - 0.48 * k})`} />; },
    tela: () => (
      <div style={{ position: "absolute", left: 310, top: 90 }}>
        <Vira w={1300} h={720} la={la} laSt={TINTA_CLARA} laFs={72} sai={9.42} frases={frases} esFs={92} fonte="TEXTO REAL · CARTAS 6.20" fonteFs={46}
          fonteSt={{ color: "#e9d3a6", textShadow: "0 2px 10px rgba(0,0,0,.95)" }} />
      </div>
    ) });
}
// S4–S5 · 13,45–19,6 · a cozinha de hoje: a lâmpada balança e o celular acende NO clipe (o celular acende em 1,5 s do
// clipe = 14,98 s: o som phone-buzz foi para 14,98); em «deja de ser normal» o escuro vai ao preto (Sobre, 19,2–19,6)
P.push({ id: "S4", a: 13.45, b: 19.6, fundo: () => <Clip src="r03-cocina" a={13.45} b={19.6} vel={0.98} /> });
// S6 · 19,6–24,9 · Julia diante da parede branca; nome à direita do rosto (rosto em x 600–800)
P.push({ id: "S6", a: 19.6, b: 24.9, fundo: () => <Clip src="r04-julia-llega" a={19.6} b={24.9} vel={0.95} />,
  tela: (t) => nome(t, "JULIA FÉLIX", "PROPIETARIA", 22.86, 1210, 300) });
// S7 · 24,9–27,2 · o pintor pinta, Julia aponta (sem texto: o latim entra no painel de perto)
P.push({ id: "S7", a: 24.9, b: 27.2, fundo: () => <Clip src="r05-pintor" a={24.9} b={27.2} /> });
// S8 · 27,2–34,0 · o painel de perto (fundo parado, empurrão lento); o anúncio CIL IV 1136 termina de se pintar e vira
// espanhol uma frase por vez (tempos da desenhada); texto preso ao painel
{
  const W8: [number, number][] = [[25.1, 25.55], [25.55, 25.95], [25.95, 26.35], [26.35, 27.0], [27.25, 27.43], [27.43, 27.61], [27.61, 27.79], [27.79, 27.97], [27.97, 28.15]];
  const la = ANUNCIO.map((f, i) => ({ t: f.la, fs: f.fs, w: W8[i] }));
  const frases: Frase[] = [
    { l: ["UN BAÑO DE LUJO,", "TIENDAS", "Y DEPARTAMENTOS"], a: 29.28, b: 30.82 },
    { l: ["SE RENTAN", "EN LAS PROPIEDADES", "DE JULIA FÉLIX"], a: 30.82, b: 32.08 },
    { l: ["POR CINCO AÑOS", "SEGUIDOS"], a: 32.08, b: 35, hl: 32.37 },
  ];
  P.push({ id: "S8", a: 27.2, b: 34.0, cam: (t) => ancora(1 + 0.07 * io(lin(t, 27.2, 34.0)), 950, 440, 960, 450),
    fundo: () => (
      <>
        <Parado src="r06-panel" />
        <div style={{ position: "absolute", left: 250, top: 60 }}>
          <Vira w={1400} h={800} la={la} laSt={PINTADO} laFs={52} laLh={1.16} sai={29.1} frases={frases} esFs={84} area={0.84} fonte="TEXTO REAL · CIL IV 1136"
            fonteFs={46} fonteSt={{ color: "#6b4a2a" }} />
        </div>
      </>
    ) });
}
// S9 · 34,0–37,2 · Julia pensa; «5 AÑOS» carimbado na parede pintada (câmera do clipe parada)
P.push({ id: "S9", a: 34.0, b: 37.2, fundo: () => <Clip src="r07-julia-piensa" a={34.0} b={37.2} />,
  tela: (t) => (t >= 34.1 ? <div style={{ position: "absolute", left: 1590 - 200, top: 600 - 68 }}><Stamp txt="5 AÑOS" from={34.1} rot={-7} w={400} h={136} /></div> : null) });
// S10 · 37,2–42,33 · corte seco na parede rachada (o clipe quase não se move): empurrão lento para a rachadura; carimbo preso
// à parede; em 41,73 o mergulho (0,6 s): a câmera acelera para dentro da fenda, que se abre com a escavação dentro
{
  const ox = 980, oy = 430;
  const cam = (t: number): Cam => {
    if (t < 41.73) { const p = io(lin(t, 37.2, 41.73)); return ancora(1 + 0.12 * p, ox, oy, mix(ox, 965, p), mix(oy, 480, p)); }
    const p = lin(t, 41.73, 42.33) ** 2.2;
    return ancora(1.12 + 2.4 * p, ox, oy, mix(965, 960, p), mix(480, 540, p));
  };
  P.push({ id: "S10", a: 37.2, b: 42.33, cam,
    fundo: (t) => (
      <>
        <Clip src="r08-grieta" a={37.2} b={42.33} vel={0.98} />
        {t >= 37.85 && t < 40.6 ? (
          <div style={{ position: "absolute", left: 1400 - 200, top: 690 - 68, opacity: 1 - lin(t, 40.35, 40.6) }}>
            <Stamp txt="TERREMOTO DEL AÑO 62" from={37.85} rot={-6} w={400} h={136} />
          </div>
        ) : null}
      </>
    ),
    tela: (t) => {
      if (t < 41.85) return null;
      const c = cam(t), L = 30 + 4300 * lin(t, 41.85, 42.33) ** 2.4;
      return <Fenda cx={c.x + c.s * ox} cy={c.y + c.s * oy} L={L} filtro={COPISTA} />;
    } });
}
// S11 · 42,33–45,55 · a escavação de 1756 (o clipe começa no quadro em que o mergulho terminou); nome à direita do copista
P.push({ id: "S11", a: 42.33, b: 45.55, fundo: () => <Clip src="r09-copista" a={42.33} b={45.55} filtro={COPISTA} />,
  tela: (t) => nome(t, "UN COPISTA", "AÑO 1756", 43.4, 1450, 250) });
// S12 · 45,55–48,4 · o papel de 1756 (fundo parado, empurrão lento): a cópia se escreve a pena, presa ao papel em perspectiva;
// carimbo «1756» na margem direita do próprio papel
{
  const papel: [P2, P2, P2, P2] = [[116, 390], [1096, 296], [1572, 992], [205, 1080]];
  const dentro: [P2, P2, P2, P2] = [bil(papel, 0.05, 0.04), bil(papel, 0.95, 0.04), bil(papel, 0.95, 0.72), bil(papel, 0.05, 0.72)];
  const filas: Fila[] = ANUNCIO.map((f, i) => ({ la: f.la, fs: f.fs, w: [45.7 + i * 0.17, 45.95 + i * 0.17] as [number, number] }));
  P.push({ id: "S12", a: 45.55, b: 48.4, cam: (t) => ancora(1 + 0.05 * io(lin(t, 45.55, 48.4)), 640, 600, 640, 600),
    fundo: () => (
      <>
        <Parado src="r10-papel" />
        <NoPapel q={dentro} w={1000} h={780}>
          <Escrito w={1000} h={780} filas={filas} y0={0.07} lh={0.083} fs={0.058} la={PENA} fonte={"TEXTO REAL · COPIADO EN 1756"} fy={0.86}
            fonteSt={{ color: "#4a3420", fontSize: 780 * 0.05 }} />
          {/* carimbo no canto de cima à direita do papel, fora das linhas */}
          <div style={{ position: "absolute", left: 1000 * 0.84 - 180, top: 780 * 0.05 - 61 }}><Stamp txt="1756" from={47.48} rot={-12} w={360} h={122} /></div>
        </NoPapel>
      </>
    ) });
}
// S13 · 48,4–55,6 · «Pompeya» de Bakałowicz (1885): empurrão lento até o rapaz que escreve na parede, que dissolve (52,5–53,7)
// na Julia realista no mesmo ponto da tela; o clipe vai a 0,45× para o rosto ainda estar visível no nome (54,91)
{
  const ASP = 1200 / 1976;
  P.push({ id: "S13", a: 48.4, b: 55.6,
    fundo: (t) => {
      const p = io(lin(t, 48.4, 53.7)), hp = mix(1000, 1750, p), wp = hp * ASP, u = mix(0.5, 0.32, p), v = mix(0.5, 0.28, p), X = mix(960, 850, p), Y = mix(540, 230, p);
      const o = 1 - lin(t, 52.5, 53.7);
      return (
        <>
          <Clip src="r11-esquina" a={52.5} b={55.6} vel={0.45} />
          {o > 0 ? (
            <AbsoluteFill style={{ opacity: o }}>
              <AbsoluteFill style={{ background: "#0d0906" }} />
              <div style={{ position: "absolute", left: X - u * wp, top: Y - v * hp }}><Pintura w={wp} h={hp} src="bakalowicz-1885" /></div>
            </AbsoluteFill>
          ) : null}
        </>
      );
    },
    tela: (t) => nome(t, "JULIA FÉLIX", undefined, 54.91, 1260, 280, undefined, 110) });
}
// S14 · 55,6–57,4 · Successus olha por cima do ombro já no começo; nome à direita do rosto
P.push({ id: "S14", a: 55.6, b: 57.4, fundo: () => <Clip src="r12-successus" a={55.6} b={57.4} />,
  tela: (t) => nome(t, "SUCCESSUS", "TEJEDOR", 55.67, 1450, 240) });
// S15 · 57,4–60,3 · a taberna: Iris atravessa; nome ao lado dela até 58,45; depois o grafite em cartão de perto (um texto por vez)
{
  const filas: Fila[] = [
    { la: "DIXI, SCRIPSI:", es: "LO DIJE, LO ESCRIBÍ:", w: [58.45, 58.65], v: 59.05 },
    { la: "AMAS HIREDEM", es: "AMAS A IRIS,", w: [58.65, 58.85], v: 59.2 },
    { la: "QUAE TE NON CURAT", es: "QUE NO TE HACE CASO", w: [58.85, 59.0], v: 59.35 },
  ];
  P.push({ id: "S15", a: 57.4, b: 60.3, fundo: () => <Clip src="r13-taberna" a={57.4} b={60.3} />,
    tela: (t) => (
      <>
        {nome(t, "IRIS", "ESCLAVA", 57.5, 560, 230, 58.45)}
        {t >= 58.4 ? (
          <div style={{ position: "absolute", left: 60, top: 400 }}>
            <Reboco w={740} h={420} from={58.4}>
              <Escrito w={740} h={420} filas={filas} y0={0.19} lh={0.2} fs={0.12} esK={1.05} la={RISCO} fonte={"GRAFITI REAL · CIL IV 8258–8259"} fy={0.8}
                fonteSt={{ color: "#3e3026", fontSize: 32 }} />
            </Reboco>
          </div>
        ) : null}
      </>
    ) });
}
// S16 · 60,3–64,0 · Cecílio conta moedas e escreve; nome à esquerda (no pátio claro); aquarela de Bazzani no cartão (CARDS);
// «TABLILLAS · AÑOS 15–62» em etiqueta sobre a pilha de tábuas
P.push({ id: "S16", a: 60.3, b: 64.0, fundo: () => <Clip src="r14-cecilio" a={60.3} b={64.0} />,
  tela: (t) => (
    <>
      {nome(t, "CECILIO", "BANQUERO", 60.35, 450, 230, 61.95)}
      {t >= 62.4 ? <div style={{ position: "absolute", left: 70, top: 700, opacity: 1 - lin(t, 63.78, 64.0) }}><Etiqueta txt="TABLILLAS · AÑOS 15–62" from={62.4} fs={40} rot={-4} /></div> : null}
    </>
  ) });
// S17 · 64,0–67,02 · «El último día de Pompeya» (Briulov, 1833) em tela cheia, empurrão lento; dissolve (65,2–66,4) na rua
// sob a cinza (r15, aberto)
P.push({ id: "S17", a: 64.0, b: 67.02,
  fundo: (t) => {
    const s = 1 + 0.05 * io(lin(t, 64.0, 66.4)), o = 1 - lin(t, 65.2, 66.4), hq = 1348;
    return (
      <>
        <Clip src="r15-ceniza" a={65.2} b={70.6} />
        {o > 0 ? <div style={{ position: "absolute", left: 0, top: (H - hq) / 2, opacity: o, transformOrigin: "50% 50%", transform: `scale(${s})` }}><Quadro w={W} h={hq} src="bryullov-1833" /></div> : null}
      </>
    );
  } });
// S18 · 67,02–70,6 · impacto em «destruida»: corte seco para mais perto da mesma rua (sem tranco; clarão de 3 quadros no Sobre)
// (o r15 segue rodando da S17: um clipe só de 65,2 a 70,6)
P.push({ id: "S18", a: 67.02, b: 70.6, cam: () => ancora(1.22, 860, 560, 960, 560), fundo: () => <Clip src="r15-ceniza" a={65.2} b={70.6} /> });
// S19 · 70,6–72,54 · «si la tierra avisó durante días»: Julia diante do anúncio, o fim do mesmo clipe da S9
P.push({ id: "S19", a: 70.6, b: 72.54, fundo: () => <Clip src="r07-julia-piensa" a={70.6} b={72.54} de={3.08} /> });
// S20 · 72,54–75,57 · a rua sob a cinza com alguém na porta (x 900–950, y 450–700): a câmera se aproxima devagar da porta e
// uma janela de luz clareia só a porta; a pergunta grande em cima, sem cobrir a porta
{
  const cam = (t: number) => { const p = outC(lin(t, 72.54, 75.57)); return ancora(mix(1.2, 1.75, p), 925, 575, mix(925, 960, p), mix(575, 620, p)); };
  const janela = "radial-gradient(ellipse 120px 210px at 925px 585px, #000 35%, rgba(0,0,0,0) 100%)";
  P.push({ id: "S20", a: 72.54, b: 75.57, cam,
    fundo: () => (
      <>
        <Clip src="r16-umbral" a={72.54} b={75.57} de={0.3} />
        <Clip src="r16-umbral" a={72.54} b={75.57} de={0.3} filtro="brightness(2.1) contrast(1.06)"
          estilo={{ WebkitMaskImage: janela, maskImage: janela, opacity: 0.85 }} />
      </>
    ),
    tela: () => <div style={{ position: "absolute", left: 210, top: 40 }}><Pregunta w={1500} h={310} from={72.54} /></div> });
}
export const PLANOS_REAL = P;

// ---------- por cima: título (no canto escuro das ânforas, sem tremer: o clipe já treme), escuro, clarão, selos ----------
const SobreReal: React.FC = () => {
  const t = useCurrentFrame() / FPS, escuro = escuroAt(t), clarao = t >= 67.02 && t < 67.12 ? 0.55 * (1 - lin(t, 67.02, 67.12)) : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Titulo t={t} left={64} top={40} k={0.8} treme={false} />
      {escuro > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: escuro }} /> : null}
      {clarao > 0 ? <AbsoluteFill style={{ background: "#fff3e0", opacity: clarao }} /> : null}
      {SELOS.filter((s) => t >= s.a && t < s.b).map((s) => <SeloTela key={s.titulo} s={s} t={t} />)}
    </AbsoluteFill>
  );
};

const PlanoView: React.FC<{ p: Plano; t: number }> = ({ p, t }) => {
  const c = p.cam?.(t) ?? { s: 1, x: 0, y: 0 };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})` }}>{p.fundo(t)}</div>
      {p.tela?.(t)}
    </AbsoluteFill>
  );
};
export const FilmeReal: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = P.find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PlanoView key={p.id} p={p} t={t} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
      <Evidencias cards={CARDS} />
      <SobreReal />
      {useContext(ModoFilme) ? null : <Caption W={Wd as Word[]} top={() => 860} />}
    </AbsoluteFill>
  );
};
