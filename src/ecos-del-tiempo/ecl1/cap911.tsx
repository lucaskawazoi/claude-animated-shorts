// ECL1 «Pompeya, la última semana» · blocos 9 «Lo que encontraron», 10 «Las pistas» e 11 «Los huecos» + a tela final, JÁ NO TEMPO DO
// FILME (633,2–823,0 s): entra só no EdtEcl1Filme1a11 (filme1a11.tsx), POR CIMA do fim do bloco 8 (que no 1a11 não escurece); sem título
// e sem legenda própria (a legenda é a do filme). Pedido: H/MONTADOR-cap911.md; entrega: H/MONTAGEM-cap911.md.
// Quase tudo é reaproveitamento: planos inteiros dos blocos anteriores tocados por `Trecho` (o mesmo componente, deslocado no tempo:
// FilmeReal, FilmeCap2, FilmeCap45, FilmeCap7), as mesmas fotos e clipes, e gráficos por código (contador, campo de pontos, silhuetas,
// linha do tempo, a pergunta final, o cartão do Alcatraz). Novas: e10-01 (os recibos de 1875), e11-01 (Fiorelli), e11-k1/k2 (o gesso).
// Regras: nada de foto moderna de Pompeia; os moldes só como a nossa recriação (e11-k2-molde), sem close; o terço de cima da tela fica
// livre de 680,2 a 683,2 (lá entra depois a animação de curtir); legenda fora do cartão do Alcatraz.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, Pregunta } from "./filme";
import { BordaEntra, MEIO, Trecho, VeuSai, entra, sai } from "./filme1a4";
import type { Junta } from "./filme1a4";
import { ModoFilme } from "./modo-filme";
import { FilmeReal, ancora } from "./real";
import { FilmeCap2 } from "./cap2";
import { Borrado, COURIER, Clip, FilmeCap45, Foto, PXF, PlanoView, Prova, chama, ds, fogo, kp, luz, nevoa, nome, pomes, poeira, r01, sst } from "./cap45";
import type { FotoP, Plano } from "./cap45";
import { FilmeCap7, Papel } from "./cap7";

const W = 1920, H = 1080;
export const INI911 = 633.2;   // a passagem 8→9 começa aqui (quadro 18996; o 1a8 é idêntico até 18843)
export const FIM911 = 823.0;   // 24690 quadros (voz até 811,18; tela final até 823,0)
const K = "cap911/";
const cinza = (x0: number, y0: number, x1: number, y1: number, d: number, n: number, s: number, t0: number, v = 150, vx = 36, tam = 3.2) =>
  pomes(x0, y0, x1, y1, d, n, s, t0, v, vx, tam, "206,202,196");
const mil = (n: number) => n.toLocaleString("de-DE"); // 1.150 · 10.000

const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: f.plano, inteira: f.inteira, fundo: (t) => <Foto {...f} t={t} />, ...extra });
const V = (id: string, a: number, b: number, src: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={src} a={a} b={b + 0.1} de={de} vel={vel} />, ...extra });
// um plano de outro bloco, inteiro, no tempo novo: o componente do bloco tocado por Trecho (off = tempo novo − tempo antigo)
const R = (id: string, a: number, b: number, off: number, bloco: React.ReactNode, extra: Partial<Plano> = {}, hi?: number) =>
  P.push({ id, a, b, fundo: () => <Trecho a={a} b={b + 0.05} off={off} hi={hi}><ModoFilme.Provider value={MEIO}>{bloco}</ModoFilme.Provider></Trecho>, ...extra });

// ---------- peças de tela ----------
const sh = "0 6px 26px rgba(0,0,0,.9), 0 3px 0 #2a1a10";
// o contador «1.150» (bloco 9): rola de 0 até 1.150 em «unas mil ciento cincuenta»; depois sobe e fica pequeno em cima do campo de pontos
const Contador: React.FC<{ t: number }> = ({ t }) => {
  if (t < 635.2 || t >= 643.3) return null;
  const n = Math.round(1150 * outC(clamp((t - 636.45) / 1.3))), sobe = sst((t - 638.9) / 0.6);
  const fs = 210 - 100 * sobe, top = 300 - 170 * sobe, o = clamp((t - 635.2) / 0.4) * (1 - lin(t, 643.0, 643.3));
  const rot = clamp((t - 637.84) / 0.3) * (1 - sst((t - 638.7) / 0.3));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: 0, width: W, top, textAlign: "center", fontFamily: CINZEL, fontWeight: 900, fontSize: fs, color: "#fff6e6",
        letterSpacing: 4, textShadow: "0 0 30px rgba(0,0,0,.8), " + sh }}>{mil(n)}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 560, textAlign: "center", opacity: rot }}>
        <span style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#2a2018", background: "#f3eee2", padding: "8px 22px 6px",
          boxShadow: "0 10px 24px rgba(0,0,0,.6)" }}>PERSONAS ENCONTRADAS</span>
      </div>
    </AbsoluteFill>
  );
};
// campo de pontos (1 ponto = 10 pessoas): os 115 acesos (as 1.150 encontradas) e, em «diez mil» e «veinte mil», os 1.000 e depois mais
// 1.000 apagados (a faixa da população: entre 10 mil e 20 mil)
const COLS = 100, ROWS = 20, ESP = 14, X0 = (W - COLS * ESP) / 2 + ESP / 2, Y0 = 392;
const ACESOS = (() => { const s = new Set<number>(); let k = 0; while (s.size < 115) { s.add(Math.floor(r01(k, 7) * 1000)); k++; } return s; })();
const Pontos: React.FC<{ t: number }> = ({ t }) => {
  if (t < 639.0 || t >= 643.3) return null;
  const o = 1 - lin(t, 643.0, 643.3), dots: React.ReactNode[] = [];
  for (let i = 0; i < COLS * ROWS; i++) {
    const r = Math.floor(i / COLS), c = i % COLS, x = X0 + c * ESP, y = Y0 + r * ESP;
    if (ACESOS.has(i)) {
      const e = outC((t - 639.1 - (i % 37) * 0.012) / 0.2);
      if (e > 0) dots.push(<circle key={i} cx={x} cy={y} r={4.6 * (0.6 + 0.4 * e)} fill="#ffc46a" opacity={e} />);
    } else {
      const t0 = r < 10 ? 641.62 + r * 0.035 : 642.2 + (r - 10) * 0.045, e = outC((t - t0) / 0.18);
      if (e > 0) dots.push(<circle key={i} cx={x} cy={y} r={4} fill={r < 10 ? "rgba(236,228,214,.42)" : "rgba(236,228,214,.24)"} opacity={e} />);
    }
  }
  const lab = (txt: string, from: number, y: number) => (
    <div style={{ position: "absolute", left: X0 + COLS * ESP + 6, top: y - 30, fontFamily: CINZEL, fontWeight: 800, fontSize: 46, color: "#f3e6c8",
      opacity: outC((t - from) / 0.25), textShadow: sh, whiteSpace: "nowrap" }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 52% 30% at 50% 47%, rgba(0,0,0,.55), rgba(0,0,0,0) 100%)" }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>{dots}</svg>
      {t >= 641.73 ? lab(mil(10000), 641.73, Y0 + 9.5 * ESP) : null}
      {t >= 642.27 ? lab(mil(20000), 642.27, Y0 + 19.5 * ESP) : null}
      <div style={{ position: "absolute", left: 0, width: W, top: 700, textAlign: "center", opacity: outC((t - 639.4) / 0.3) }}>
        <span style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 38, color: "#f3e6c8", textShadow: sh }}>
          <span style={{ color: "#ffc46a" }}>●</span> = 10 PERSONAS</span>
      </div>
    </AbsoluteFill>
  );
};
// 10 silhuetas: 4 acendem (pedra) e depois as outras 6 (correntes); em «dentro de casas» elas recuam para a casa aparecer
const Boneco: React.FC<{ cor: string; o: number }> = ({ cor, o }) => (
  <svg width={100} height={230} viewBox="0 0 100 230" style={{ opacity: o }}>
    <circle cx={50} cy={30} r={22} fill={cor} />
    <path d="M18 70 Q50 52 82 70 L88 150 L72 152 L70 228 L54 228 L50 160 L46 228 L30 228 L28 152 L12 150 Z" fill={cor} />
  </svg>
);
const Siluetas: React.FC<{ t: number }> = ({ t }) => {
  if (t < 649.3 || t >= 661.4) return null;
  const o = clamp((t - 649.3) / 0.4) * (1 - lin(t, 661.0, 661.4)) * (1 - 0.6 * sst((t - 654.8) / 0.6) + 0.6 * sst((t - 656.6) / 0.5));
  const x0 = (W - (10 * 100 + 9 * 40)) / 2, top = 340;
  const tag = (txt: string, from: number, cx: number) => t < from ? null : (
    <div style={{ position: "absolute", left: cx, top: top + 250, transform: `translateX(-50%) translateY(${((1 - outC((t - from) / 0.25)) * -20).toFixed(1)}px) rotate(-2deg)`,
      opacity: outC((t - from) / 0.25), background: "#f3eee2", padding: "8px 22px 6px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700,
      fontSize: 50, color: "#2a2018", whiteSpace: "nowrap" }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 32% at 50% 48%, rgba(0,0,0,.5), rgba(0,0,0,0) 100%)" }} />
      {Array.from({ length: 10 }, (_, i) => {
        const pedra = i < 4, from = pedra ? 651.05 + i * 0.16 : 658.08 + (i - 4) * 0.1, e = outC((t - from) / 0.25);
        const cor = e > 0 ? (pedra ? `rgba(255,${176 + 20 * e},${96 + 10 * e},${0.35 + 0.6 * e})` : `rgba(${200 + 30 * e},${70 + 20 * e},${50},${0.35 + 0.6 * e})`) : "rgba(236,228,214,.32)";
        return <div key={i} style={{ position: "absolute", left: x0 + i * 140, top: top + 9 * Math.sin(t * 2.2 + i * 0.9), transform: `scale(${(1 + 0.1 * Math.sin(Math.PI * clamp(e))).toFixed(3)})` }}><Boneco cor={cor} o={1} /></div>;
      })}
      {tag("PIEDRA", 653.6, x0 + 1.5 * 140 + 50)}
      {tag("CORRIENTES", 658.75, x0 + 6.5 * 140 + 50)}
    </AbsoluteFill>
  );
};
// a linha do tempo: «UN INSTANTE» riscado; NUBE · TARDE · NOCHE · MAÑANA (os marcos do bloco 5) acendendo com a voz
type Lt = { de: number; ate: number; inst: number; risca: number; cajas: number; on: [number, number, number, number] };
const Linha: React.FC<{ t: number; l: Lt }> = ({ t, l }) => {
  if (t < l.de || t >= l.ate) return null;
  const o = clamp((t - l.de) / 0.4) * (1 - lin(t, l.ate - 0.4, l.ate)), ei = outC((t - l.inst) / 0.3), rk = sst((t - l.risca) / 0.3);
  const M = ["NUBE", "TARDE", "NOCHE", "MAÑANA"];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,0,0,.5), rgba(0,0,0,0) 100%)" }} />
      {t >= l.inst ? (
        <div style={{ position: "absolute", left: 0, width: W, top: 300, display: "flex", justifyContent: "center", opacity: ei * (1 - 0.45 * rk) }}>
          <div style={{ position: "relative", fontFamily: CINZEL, fontWeight: 900, fontSize: 120, color: "#fff6e6", letterSpacing: 6, textShadow: sh,
            transform: `scale(${(1.15 - 0.15 * ei).toFixed(3)})`, whiteSpace: "nowrap" }}>
            UN INSTANTE
            <div style={{ position: "absolute", left: -20, top: "52%", height: 14, width: `calc(${(rk * 100).toFixed(1)}% + ${(40 * rk).toFixed(1)}px)`,
              background: "#c8321e", transform: "rotate(-4deg)", boxShadow: "0 2px 8px rgba(0,0,0,.6)", borderRadius: 4 }} />
          </div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, width: W, top: 560, display: "flex", justifyContent: "center", alignItems: "center", gap: 0, opacity: clamp((t - l.cajas) / 0.4) }}>
        {M.map((m, i) => {
          const on = t >= l.on[i], e = outC((t - l.on[i]) / 0.25), ok = i > 0 && t >= Math.max(l.on[i], l.on[i - 1]);
          return (
            <React.Fragment key={m}>
              {i ? <div style={{ width: 110, height: 6, background: ok ? "#f3e6c8" : "rgba(243,230,200,.3)" }} /> : null}
              <div style={{ position: "relative" }}>
                <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 52, padding: "10px 22px 8px", color: on ? "#2a2018" : "rgba(243,230,200,.45)",
                  background: on ? "#f3eee2" : "rgba(243,238,226,.08)", border: "3px solid rgba(243,230,200,.55)", whiteSpace: "nowrap",
                  transform: `scale(${(1 + 0.12 * Math.sin(Math.PI * clamp(e))).toFixed(3)})` }}>{m}</div>
                {i === 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 36,
                  color: "#f3e6c8", opacity: on ? 1 : 0, textShadow: sh }}>≈ 13 H</div> : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
// fundo dos gráficos: a coluna (e6-k3) borrada e escura, com aproximação lenta
const Coluna: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => (
  <AbsoluteFill style={{ background: "#0b0705" }}>
    <Borrado src="edt/ecl1/cap45/e6-k3-columna" t={t} a={a} b={b} s0={1.06} s1={1.16} luz={0.3} blur={7} />
  </AbsoluteFill>
);
// a pergunta do fim, linha a linha com a voz (o desenho da Pregunta do bloco 1, letra menor para caber)
const PreguntaFim: React.FC<{ t: number }> = ({ t }) => {
  if (t < 792.1 || t >= 797.9) return null;
  const e1 = lin(t, 792.16, 792.85), e2 = lin(t, 794.74, 795.6), o = 1 - lin(t, 797.4, 797.9);
  const st: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 900, fontSize: 64, color: "#fff6e6", letterSpacing: 2, lineHeight: 1.3, whiteSpace: "nowrap", textShadow: sh };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 330, display: "flex", flexDirection: "column", alignItems: "center", opacity: o }}>
      <div style={{ ...st, clipPath: `inset(-30% ${(1 - e1) * 100}% -30% 0)` }}>¿TE HABRÍAS IDO ESA TARDE…</div>
      <div style={{ ...st, color: "#ffb08a", clipPath: `inset(-30% ${(1 - e2) * 100}% -30% 0)` }}>O TE HABRÍAS QUEDADO BAJO TU TECHO?</div>
    </div>
  );
};
// a tela final: o quadro do vídeo do Alcatraz à direita (≈ 1/3 da largura, 16:9, borda fina), onde o YouTube põe o vídeo da tela final;
// a legenda (top 860) fica abaixo dele
export const CARTAO = { x: 1180, y: 300, w: 640, h: 360 };
const TelaFinal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 803.0) return null;
  const e = outC((t - 803.1) / 0.45), c = CARTAO;
  const etq = (txt: string, from: number, top: number) => (
    <div style={{ position: "absolute", left: c.x, width: c.w, top, textAlign: "center", opacity: outC((t - from) / 0.3) }}>
      <span style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 38, color: "#2a2018", background: "#f3eee2", padding: "6px 16px 4px",
        boxShadow: "0 8px 20px rgba(0,0,0,.6)", whiteSpace: "nowrap" }}>{txt}</span>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: c.x, top: c.y, width: c.w, height: c.h, opacity: e, transform: `translateX(${((1 - e) * 80).toFixed(1)}px)`,
        border: "3px solid #efe5cf", boxShadow: "0 18px 50px rgba(0,0,0,.75)", overflow: "hidden", background: "#000" }}>
        <Img src={staticFile(`edt/ecl1/${K}alcatraz-capa.jpg`)} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover",
          transform: `scale(${(1.04 - 0.04 * clamp((t - 803.1) / 8)).toFixed(4)})` }} />
      </div>
      {etq("LA FUGA DE ALCATRAZ · 1962", 803.3, c.y - 70)}
      {etq("2013 · UNA CARTA", 806.69, c.y + c.h + 26)}
    </AbsoluteFill>
  );
};
// carimbos do canto (o desenho do filme1a8.tsx, letra 48 px)
const CARIMBOS911 = [{ txt: "HASTA HOY", de: 634.75, ate: 638.6 }, { txt: "1875", de: 735.15, ate: 738.2 }, { txt: "1863", de: 751.6, ate: 754.05 }];
const Carimbo911: React.FC<{ t: number }> = ({ t }) => {
  const c = CARIMBOS911.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = 48, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};

// ======================= BLOCO 9 · «Lo que encontraron» (633,2–680,6) =======================
// 0 · 633,2–634,6 · junção 8→9: o abraço (e8-07, que no 1a11 não escurece) fica sob uma luz cinza que sobe; ela vira o fundo dos dados
P.push({ id: "9.0", a: INI911, b: 634.6, ate: 635.2, fundo: (t) => (
  <AbsoluteFill style={{ opacity: sst((t - 633.3) / 1.1) * 0.86,
    background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgb(150,147,142) 0%, rgb(104,101,97) 70%, rgb(70,68,65) 100%)" }} />
) });
// 1 · 634,6–643,16 · «Hasta hoy, en Pompeya se han encontrado unas mil ciento cincuenta personas. En una ciudad donde vivían… entre diez
// mil y veinte mil.»: a rua coberta de cinza (e8-04), escura e sem cor, sob a luz cinza; o contador e o campo de pontos; carimbo «HASTA HOY»
{
  const n = "e8-04-calle-ceniza", q = 10;
  const cam = [kp(634.1, 800, 560, 1.08, q), kp(643.3, 690, 470, 1.42, q, "l")];
  P.push({ id: "9.1", a: 634.6, b: 643.16, fade: 1.0, fotoCam: cam, foto: n, plano: q, inteira: true, fundo: (t) => (
    <AbsoluteFill>
      <Foto nome={n} plano={q} inteira cam={cam} t={t} luzCena={() => 0.55} tom="saturate(0.25)"
        fx={[cinza(0, -50, 1536, 1024, q - 0.1, 320, 9101, 633.5, 230, 40, 5.4), nevoa(500, 640, q - 0.05, 1500, 260, 20, 0.22, 2, "200,198,194")]} />
      <AbsoluteFill style={{ background: "rgb(96,94,90)", opacity: 0.86 - 0.64 * sst((t - 634.6) / 1.0) }} />
    </AbsoluteFill>
  ), tela: (t) => <><Contador t={t} /><Pontos t={t} /></> });
}
// 3 · 643,16–649,31 · «No sabemos cuántos huyeron. Lo más probable es que la mayoría se fuera con la lluvia de piedra.»: o portão com gente
// saindo (o 6.13–6.14 do bloco 6): o 1º quadro parado recua até o enquadramento do clipe e o clipe anda
{
  const n = "e6-k6-se-van", q = 10;
  F("9.3", 643.16, 646.3, { nome: n, plano: q, inteira: true, cam: [kp(643.16, 760, 500, 1.1 * 1.25 / PXF, q), kp(646.3, 768, 512, 1.25 / PXF, q, "o")], luzCena: () => 0.9,
    fx: [pomes(0, -100, 1536, 1024, q - 0.1, 110, 9131, 642.9, 700, 70)] });
}
V("9.3v", 646.3, 649.31, "cap45/e6-k6-se-van", 0, 0.96);
// 4 · 649,31–657,07 · «De los que se encontraron, casi cuatro de cada diez estaban en la capa de piedra. La mayoría, dentro de casas.»: a
// família que ficou (e7-03), escura; 10 silhuetas, 4 acendem e «PIEDRA»; em «dentro de casas» a casa clareia e as silhuetas recuam
{
  const n = "e7-03-adentro", q = 10;
  F("9.4", 649.31, 657.07, { nome: n, plano: q, inteira: true, cam: [kp(649.31, 820, 540, 1.06, q), kp(657.2, 700, 600, 1.3, q, "l")],
    luzCena: (t) => fogo(t, 0.08) * (0.42 + 0.4 * sst((t - 654.74) / 1.0)),
    fx: [chama(n, "lamp94", 602, 800, 60, 90, q - 0.01, 6, 1.5), luz(602, 805, q - 0.02, 280, "rgba(255,166,80,.75)", 0.5, 0.25, 1),
      chama(n, "vela94", 1194, 414, 44, 80, q - 0.01, 5, 1.3), luz(1194, 420, q - 0.02, 160, "rgba(255,170,90,.7)", 0.35, 0.2, 2),
      poeira(300, 100, 1300, 800, q - 0.1, 70, 9141, "255,226,180", 0.8), cinza(150, -30, 1450, 900, q - 0.1, 220, 9142, 649.0, 240, 20, 4.4)] },
    { tela: (t) => <Siluetas t={t} /> });
}
// 5 · 657,07–661,26 · «Los otros seis, en las corrientes ardientes de la mañana.»: a nuvem engole os telhados (e8-k3) e as outras 6 acendem
V("9.5", 657.07, 661.26, "cap78/e8-k3-oleada-pompeya", 0, 1.0, { estilo: () => ({ filter: "brightness(0.72)" }), tela: (t) => <Siluetas t={t} /> });
// 6 · 661,26–669,0 · «Es decir: a la mayoría no la mató la piedra de la tarde. La mató lo que llegó después de una noche entera.»: a onda
V("9.6", 661.26, 669.0, "cap78/e8-k2-oleada", 0, 0.63);
// 7 · 669,0–680,6 · «Solemos imaginar a Pompeya sorprendida en un instante. No fue así: entre la nube y las corrientes hubo una tarde y una
// noche enteras.»: a linha do tempo sobre a coluna borrada; «UN INSTANTE» entra e é riscado em «No fue así». Tudo sai até 680,0
const L9: Lt = { de: 669.0, ate: 680.0, inst: 671.7, risca: 673.3, cajas: 673.9, on: [675.2, 677.11, 678.0, 675.77] };
P.push({ id: "9.7", a: 669.0, b: 680.6, fade: 0.5, fundo: (t) => <Coluna t={t} a={669.0} b={681.2} />, tela: (t) => <Linha t={t} l={L9} /> });

// ======================= BLOCO 10 · «Las pistas» (680,6–750,8) =======================
// 1 · 680,6–686,14 · «Entonces: si la tierra avisó durante días, ¿por qué algunos se quedaron?»: a rua sob a cinza com alguém na porta (o S20 do
// bloco 1, mais lento) e a MESMA pergunta do começo, no mesmo lugar, mas só em «¿por qué» (684,08): o terço de cima fica livre até 683,2
{
  const cam = (t: number) => { const p = outC(lin(t, 680.1, 686.14)); return ancora(1.2 + 0.55 * p, 925, 575, 925 + 35 * p, 575 + 45 * p); };
  const janela = "radial-gradient(ellipse 120px 210px at 925px 585px, #000 35%, rgba(0,0,0,0) 100%)";
  P.push({ id: "10.1", a: 680.6, b: 686.14, fade: 1.0, fundo: (t) => {
    const c = cam(t);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})` }}>
          <Clip src="real/r16-umbral" a={680.1} b={686.25} de={0.05} vel={0.62} />
          <Clip src="real/r16-umbral" a={680.1} b={686.25} de={0.05} vel={0.62} filtro="brightness(2.1) contrast(1.06)"
            estilo={{ WebkitMaskImage: janela, maskImage: janela, opacity: 0.85 }} />
        </div>
      </AbsoluteFill>
    );
  }, tela: (t) => t >= 684.08 ? <div style={{ position: "absolute", left: 210, top: 40 }}><Pregunta w={1500} h={310} from={684.08} /></div> : null });
}
// 2 · 686,14–689,79 · «Nadie lo dejó escrito. Pero esta historia deja pistas.»: o manuscrito real (Vat. lat. 1777) e o cartão dele
P.push({ id: "10.2", a: 686.14, b: 689.79, fundo: (t) => (
  <AbsoluteFill style={{ background: "#0b0705" }}>
    <Borrado src="edt/ecl1/arquivo/plinio-vat-lat-1777" t={t} a={686.14} b={689.79} s0={1.16} s1={1.5} ox={-110 * lin(t, 686.14, 689.79)} luz={0.6} blur={1.5} ar={1.816} />
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.35 + 0.1 * Math.sin(t * 7.1) * Math.sin(t * 2.3),
      background: "radial-gradient(ellipse 40% 50% at 30% 60%, rgba(255,170,90,.55), rgba(0,0,0,0) 100%)" }} />
  </AbsoluteFill>
), tela: (t) => <ProvaM t={t} /> });
// 3 · 689,79–694,67 · «El aviso se parecía a lo de siempre: en Campania, temblaba siempre.»: o tremor do começo do filme (r01, a rua que treme)
V("10.3", 689.79, 694.67, "real/r01-calle", 0, 1);
// 4 · 694,67–698,78 · «La ciudad ya había sobrevivido a un terremoto, y se había quedado.»: os andaimes do ano 62 (o 5.7 do bloco 5, inteiro)
R("10.4", 694.67, 698.78, 694.67 - 322.94, <FilmeCap45 />);
// 5 · 698,78–706,14 · «Hasta el que más sabía tranquilizaba a los demás: el almirante llamó casas abandonadas a las llamas, y se fue a dormir.»:
// as chamas na encosta (o 7.10) e, em «y se fue a dormir», o almirante deitado (o começo do 7.11)
R("10.5", 698.78, 704.9, 698.78 - 498.5, <FilmeCap7 />);
R("10.5b", 704.9, 706.14, 704.9 - 504.95, <FilmeCap7 />);
// 6 · 706,14–711,7 · «Y con la piedra cayendo, no había una respuesta obvia: ¿el techo, o la calle?»: a tela dividida do bloco 7 (o tremor de
// Miseno × a pedra nos telhados); «EL TECHO» em «techo», «LA CALLE» em «calle», e cada metade acende na sua palavra
P.push({ id: "10.6", a: 706.14, b: 711.7, fundo: (t) => {
  const vira = sst((t - 710.7) / 0.35), metade = (n: string, x: number, o: number, de: number, vel: number) => (
    <div style={{ position: "absolute", left: x, top: 0, width: W / 2 - 4, height: H, overflow: "hidden", filter: `brightness(${o.toFixed(3)})` }}>
      <div style={{ position: "absolute", left: -W / 4, top: 0, width: W, height: H }}><Clip src={`cap78/${n}`} a={706.14} b={711.8} de={de} vel={vel} /></div>
    </div>
  );
  return <AbsoluteFill style={{ background: "#0b0705" }}>
    {metade("e7-k5-miseno-temblor", 0, 1 - 0.62 * vira, 0.2, 0.62)}
    {metade("e7-k1-noche-pomez", W / 2 + 4, 0.38 + 0.62 * vira, 0.4, 0.8)}
  </AbsoluteFill>;
}, tela: (t) => <><Papel t={t} from={709.6} txt="EL TECHO" x={W / 4} /><Papel t={t} from={710.75} txt="LA CALLE" x={(3 * W) / 4} /></> });
// 7 · 711,7–719,43 · «Además, no todos podían elegir. Iris era esclava: en esta historia, la que menos podía decidir.»: Iris de perto (o 13b do
// bloco 3) e Iris sozinha varrendo de madrugada (o 14)
R("10.7", 711.7, 714.01, 711.7 - 52.45, <FilmeCap2 />);
R("10.7b", 714.01, 719.43, 714.01 - 54.95, <FilmeCap2 />);
// 8 · 719,43–725,89 · «De ella, de Successus y de Severus quedaron los nombres en esa pared. No sabemos qué fue de ninguno.»: a parede, «SEVERUS»
// riscado em «Severus» (o 12), e a cinza que cobre a base da parede (o 15, clipe k8)
R("10.8", 719.43, 722.03, 720.46 - 47.95, <FilmeCap2 />);
R("10.8b", 722.03, 725.89, 722.03 - 60.79, <FilmeCap2 />);
// 9 · 725,89–731,82 · «Cecilio, muy probablemente, ya había muerto: después del terremoto, nadie vuelve a nombrarlo.»: a casa dele, a cadeira vazia
{
  const n = "c1-08-silla", q = ds(n, 2);
  F("10.9", 725.89, 731.82, { nome: n, plano: q, cam: [kp(725.89, 800, 560, 1.12, q), kp(731.9, 880, 610, 1.3, q, "l")], luzCena: (t) => fogo(t, 0.03) * 0.9,
    fx: [poeira(100, 100, 1300, 900, ds(n, 2) - 0.2, 70, 9191, "255,236,200", 0.8), luz(300, 300, ds(n, 2), 420, "rgba(255,226,170,.5)", 0.3, 0.12, 4),
      nevoa(700, 600, ds(n, 1), 1200, 300, 18, 0.14, 3, "255,236,210")] });
}
// 10 · 731,82–738,5 · «Pero sus recibos se quedaron. Aparecieron en su casa en 1875, muchos quemados.»: a escavação de 1875, as tábuas
// queimadas na caixa, a chama da lanterna; carimbo «1875»
{
  const n = "e10-01-recibos-1875", q = 10;
  F("10.10", 731.82, 738.5, { nome: n, plano: q, inteira: true, cam: [kp(731.82, 760, 500, 1.06, q), kp(738.6, 800, 580, 1.3, q, "l")],
    luzCena: (t) => fogo(t, 0.06),
    fx: [chama(n, "lant1010", 670, 466, 52, 84, q - 0.01, 6, 1.5), luz(670, 470, q - 0.02, 330, "rgba(255,170,80,.8)", 0.45, 0.28, 3),
      poeira(400, 200, 1300, 900, q - 0.1, 60, 91010, "255,226,180", 0.75), nevoa(900, 760, q - 0.05, 1200, 240, 16, 0.12, 5, "220,210,196")] });
}
// 11 · 738,5–744,04 · «¿Y Julia? No sabemos si huyó, si se quedó, ni si seguía viva en el 79.»: os banhos dela (o bloco 2), a água brilha, vapor
{
  const n = "c1-12-banos", q = ds(n, 2);
  F("10.11", 738.5, 744.04, { nome: n, plano: q, cam: [kp(738.5, 720, 560, 1.12, q), kp(744.1, 760, 600, 1.24, q, "l")],
    fx: [chama(n, "agua1011", 540, 820, 700, 360, q, 7, 0.8), nevoa(600, 700, ds(n, 2) - 0.2, 1100, 260, 22, 0.2, 4, "250,246,240"),
      poeira(300, 100, 1300, 700, ds(n, 2) - 0.3, 40, 91011, "255,236,200", 0.6)] });
}
// 12 · 744,04–750,8 · «Sabemos que su anuncio ofrecía cinco años más. Y que esperó bajo la ceniza hasta que alguien lo copió.»: o anúncio de
// perto (o S8 do bloco 1: «cinco años» acende junto com a voz) e a cópia de 1756 (o S12, carimbo «1756» antes de «copió»), que segura parada,
// aproxima e escurece na junção 10→11
R("10.12", 744.04, 747.1, 745.5 - 32.37, <FilmeReal />);
R("10.12b", 747.1, 750.8, 747.1 - 45.55, <FilmeReal />, {
  ate: 751.4, estilo: (t) => ({ transform: `scale(${(1 + 0.07 * sst((t - 749.9) / 1.5)).toFixed(4)})`, filter: `brightness(${(1 - 0.55 * sst((t - 750.1) / 1.2)).toFixed(3)})` }) }, 48.38);

// ======================= BLOCO 11 · «Los huecos» (750,8–823,0) =======================
// 1 · 750,8–763,8 · «En 1863, un arqueólogo, Giuseppe Fiorelli, notó algo en la ceniza endurecida: huecos. Los cuerpos se habían deshecho. Pero
// la ceniza había guardado su forma.»: Fiorelli ajoelhado diante do buraco na cinza; carimbo «1863»; nome dele em «Giuseppe»; depois a câmera vai
// ao buraco escuro e entra nele (junção para o gesso)
export const J1011: Junta = { z0: 762.9, z1: 763.95, s1: 3.2, i0: 763.8, i1: 764.4, cx: 960, cy: 560, cor: "10,8,6", veu: 0.85, luz: false };
{
  const n = "e11-01-fiorelli", q = 10;
  F("11.1", 750.8, 763.8, { nome: n, plano: q, inteira: true,
    cam: [kp(750.3, 820, 470, 1.08, q), kp(758.9, 900, 450, 1.22, q), kp(762.9, 1070, 590, 1.85, q, "io")],
    luzCena: (t) => 1 - 0.25 * sst((t - 761.6) / 2.0),
    fx: [poeira(200, 100, 1500, 900, q - 0.1, 70, 9111, "255,240,214", 0.7), nevoa(400, 900, q - 0.05, 1400, 220, 26, 0.18, 3, "230,224,214"),
      cinza(0, -50, 1536, 1024, q - 0.15, 50, 9112, 750.0, 60, 70, 2.6)] },
    { fade: 1.0, ate: 764.4, estilo: (t) => sai(t, J1011), veu: (t) => <VeuSai t={t} j={J1011} />,
      tela: (t) => nome(t, "GIUSEPPE FIORELLI", "ARQUEÓLOGO", 754.28, 1330, 150, 758.9) });
}
// 3 · 763,8–768,97 · «Fiorelli llenó esos huecos con yeso líquido.»: o gesso entra no buraco (Kling), abrindo do escuro
V("11.3", 763.8, 768.97, `${K}e11-k1-yeso`, 0, 0.94, { estilo: (t) => entra(t, { ...J1011 }), veu: (t) => <BordaEntra t={t} j={J1011} /> });
// 4 · 768,97–772,3 · «Cuando el yeso endureció, aparecieron personas.»: a nossa recriação do molde (de longe, pincel, sem close)
V("11.4", 768.97, 773.0, `${K}e11-k2-molde`, 0, 1.0);
// 5 · 772,3–776,14 · «Son algunos de los que se quedaron, o de los que no alcanzaron a irse.»: do molde branco à família com a lamparina (o 6.15)
{
  const n = "e6-quedaron", q = ds(n, 2);
  F("11.5", 772.3, 776.14, { nome: n, plano: q, cam: [kp(771.6, 760, 520, 1.04, q), kp(776.3, 748, 516, 1.14, q, "l")], luzCena: (t) => fogo(t, 0.06),
    fx: [luz(804, 500, q, 320, "rgba(255,160,70,.6)", 0.4, 0.25, 3), chama(n, "lamp115", 804, 494, 50, 80, q, 5),
      pomes(1120, 300, 1300, 1000, q - 0.2, 30, 9115, 771.0, 500, 30), poeira(600, 300, 1100, 900, q - 0.1, 40, 9116, "255,226,180", 0.6)] }, { fade: 1.4 });
}
// 6 · 776,14–780,6 · «Si alguien te dice que en Pompeya todo pasó en un instante, cuéntale que no.»: a linha do tempo do bloco 9, curta
const L11: Lt = { de: 776.14, ate: 780.75, inst: 778.59, risca: 780.17, cajas: 776.2, on: [776.4, 776.6, 776.8, 777.0] };
P.push({ id: "11.6", a: 776.14, b: 780.6, fundo: (t) => <Coluna t={t} a={776.14} b={780.75} />, tela: (t) => <Linha t={t} l={L11} /> });
// 7 · 780,6–784,4 · «El testigo de esta historia lo vio durar más de un día.»: Plínio escreve (r02, o começo do filme); nome em «testigo»
V("11.7", 780.6, 784.4, "real/r02-plinio", 0, 1, { tela: (t) => nome(t, "PLINIO EL JOVEN", "TESTIGO", 781.35, 1450, 400) });
// 8 · 784,4–788,4 · «Si vives donde tiembla, esta pregunta no queda tan lejos.»: a cozinha de hoje (r03): a lâmpada balança, o celular acende
V("11.8", 784.4, 788.4, "real/r03-cocina", 0, 1);
const CINZA_FIM = cinza(0, -120, 1536, 1100, 10, 480, 9119, 788.0, 150, 44, 5.4); // a cinza que cai na frente da coluna, até a tela final
// 9 · 788,4–823,0 · «Con la tierra temblando como siempre y la piedra cayendo, ¿te habrías ido esa tarde… o te habrías quedado bajo tu techo?»
// + a tela final: a coluna (e6-k3) anda e depois quase para (0,04×), borra e escurece; a pergunta linha a linha; em «Alcatraz» o cartão
P.push({ id: "11.9", a: 788.4, b: FIM911, fundo: (t) => {
  const bl = 6 * sst((t - 792.0) / 1.5) + 5 * sst((t - 797.4) / 1.0), br = 1 - 0.4 * sst((t - 792.0) / 1.5) - 0.18 * sst((t - 797.4) / 1.0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter: `blur(${bl.toFixed(2)}px) brightness(${br.toFixed(3)})` }}>
        <AbsoluteFill style={{ transform: `scale(${(1 + 0.04 * sst((t - 792) / 2) + 0.12 * lin(t, 797.4, FIM911)).toFixed(4)})` }}>
          <Clip src="cap45/e6-k3-columna" a={788.4} b={792.0} de={0} vel={1} />
          <Clip src="cap45/e6-k3-columna" a={792.0} b={FIM911 + 0.1} de={3.6} vel={0.04} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: 0.6 + 0.3 * sst((t - 797.4) / 1.0) }}>{CINZA_FIM.r(t, { x: 0, y: 0, z: 0 })}</AbsoluteFill>
    </AbsoluteFill>
  );
}, tela: (t) => <><PreguntaFim t={t} /><TelaFinal t={t} /></> });
export const PLANOS_CAP911 = P;

// o cartão do manuscrito (o do bloco 5), em «Nadie lo dejó escrito»: a mesma carta, que não diz por que ficaram
const ProvaM: React.FC<{ t: number }> = ({ t }) =>
  <Prova t={t} a={686.45} b={689.79} src="plinio-vat-lat-1777" w={560} titulo="MANUSCRITO REAL · SIGLO XIV" sub="Vat. lat. 1777 · Cartas de Plinio" x={640} y={80} />;

export const FilmeCap911: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INI911) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, fim = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= fim) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  const preto = lin(t, FIM911 - 1.0, FIM911 - 0.03);
  return (
    <AbsoluteFill>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ opacity: clamp((t - 634.1) / 0.9), background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(25,12,5,.42) 100%)" }} />
      {atual.tela?.(t)}
      <Carimbo911 t={t} />
      {preto > 0 ? <AbsoluteFill style={{ background: "#050302", opacity: preto }} /> : null}
    </AbsoluteFill>
  );
};
