// ECR3 «Garbo» · o LONGO REALISTA · capítulo 6 «Araceli», 384,9–454,4 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 6; entrega: H/MONTAGEM-cap6.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// Sem humor, sem impacto de anime, câmera lenta: os letreiros entram por esmaecimento (não pelo carimbo), um só mergulho (do arquivo
// para a casa de Hendon) e o resto em corte seco com som. A receita é a do abertura.tsx/cap4.tsx (Plano/F/V/PlanoView, o motor da foto
// e os efeitos IMPORTADOS do ../ecl1/cap45); os helpers privados de lá (gotas, Chuva, luzAnda) estão COPIADOS aqui.
// Peças: 5 fotos novas (public/edt/ecr3l/c6-*.jpg), a11-papeles da abertura, o clipe c6-k-vendada e a foto real de Araceli (1941).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PXF, PlanoView, fumo, kp, luz, nevoa, poeira, proj, r01, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import PAL from "./palavras-filme.json";

export const INICIO_CAP6 = 384.9;
export const FIM_CAP6 = 454.4;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);

// ---------- helpers copiados do abertura.tsx ----------
const luzAnda = (x0: number, y0: number, x1: number, y1: number, t0: number, t1: number, r: number, cor: string, o: number, a: number): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const u = sst((t - t0) / (t1 - t0));
  return luz(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Q - 0.02, r, cor, o, a, 4).r(t, c);
} });
// chuva escorrendo no vidro da janela (retângulo x0,y0–x1,y1 da foto)
const gotas = (x0: number, y0: number, x1: number, y1: number, n: number, s: number): Fx => ({ d: Q - 0.015, r: (t, c) => {
  const a = proj(c, x0, y0, Q - 0.015), b = proj(c, x1, y1, Q - 0.015), sc = PXF * a.k, hh = y1 - y0;
  return (
    <div style={{ position: "absolute", left: a.x, top: a.y, width: b.x - a.x, height: b.y - a.y, overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const v = 35 + 160 * r01(i, s + 1) * r01(i, s + 5), per = hh / v, f = (((t / per) + r01(i, s + 2)) % 1 + 1) % 1;
        const x = r01(i, s) * (x1 - x0) * sc, y = f * hh * sc, len = (5 + 22 * r01(i, s + 3)) * sc;
        return <div key={i} style={{ position: "absolute", left: x, top: y - len, width: 2.4 * sc, height: len, borderRadius: 3 * sc,
          background: "linear-gradient(180deg, rgba(225,232,240,0), rgba(235,240,246,.8))" }} />;
      })}
      {Array.from({ length: Math.round(n * 1.6) }, (_, i) => {
        const x = r01(i, s + 7) * (x1 - x0) * sc, y = r01(i, s + 8) * hh * sc, R = (1.4 + 2.2 * r01(i, s + 9)) * sc;
        return <div key={`b${i}`} style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%",
          opacity: 0.35 + 0.4 * Math.abs(Math.sin(t * (0.7 + r01(i, s + 4)) + i)), background: "radial-gradient(circle, rgba(240,244,250,.9), rgba(240,244,250,0) 70%)" }} />;
      })}
    </div>
  );
} });
// chuva em tela
const Chuva: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 110, o = 0.5 }) => (
  <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
    {Array.from({ length: n }, (_, i) => {
      const per = 0.45 + 0.35 * r01(i, 3), f = (((t / per) + r01(i, 4)) % 1 + 1) % 1, x = r01(i, 5) * (W + 200) - 100 + f * 60, y = -120 + f * (H + 240);
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2, height: 46 + 40 * r01(i, 6), transform: "rotate(-7deg)",
        background: "linear-gradient(180deg, rgba(200,214,235,0), rgba(214,226,244,.75))" }} />;
    })}
  </AbsoluteFill>
);
// pontinhos de luz que piscam (as janelas da cidade à noite)
const janelas = (pts: [number, number][], s: number): Fx => ({ d: Q - 0.02, r: (t, c) => (
  <>{pts.map(([x, y], i) => {
    const p = proj(c, x, y, Q - 0.02), R = 16 * PXF * p.k, o = 0.25 + 0.35 * Math.max(0, Math.sin(t * (0.6 + 0.5 * r01(i, s)) + 7 * r01(i, s + 1)));
    return <div key={i} style={{ position: "absolute", left: p.x - R, top: p.y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", opacity: o,
      background: "radial-gradient(circle, rgba(255,214,150,.9), rgba(0,0,0,0) 65%)" }} />;
  })}</>
) });

// ---------- texto: um por vez, entra devagar (sem carimbo) ----------
const LUGARES: { txt: string; de: number; ate: number }[] = [
  { txt: "ARCHIVOS NACIONALES BRITÁNICOS · 2016", de: 388.7, ate: 392.0 },
  { txt: "HENDON, LONDRES · 1943", de: 392.75, ate: 396.6 },
  { txt: "CAMP 020", de: 433.2, ate: 436.7 },
];
const Lugar: React.FC<{ t: number }> = ({ t }) => {
  const c = LUGARES.find((x) => t >= x.de && t < x.ate + 0.5);
  if (!c) return null;
  const e = outC((t - c.de) / 0.45), o = e * (1 - lin(t, c.ate, c.ate + 0.5));
  return (
    <div style={{ position: "absolute", right: 56, top: 50, opacity: o, transform: `translateY(${((1 - e) * -10).toFixed(1)}px) rotate(-1.5deg)` }}>
      <div style={{ background: "#efe5cf", padding: "10px 26px 8px", boxShadow: "0 8px 20px rgba(0,0,0,.55)", fontFamily: COURIER, fontWeight: 700, fontSize: 42,
        letterSpacing: 2, color: "#2a2018", whiteSpace: "nowrap" }}>{c.txt}</div>
    </div>
  );
};
const FaltaUnAno: React.FC<{ t: number }> = ({ t }) => {
  if (t < 414.7 || t >= 422.25) return null;
  const e = outC((t - 414.7) / 0.5), s = 1 - lin(t, 421.7, 422.2);
  return (
    <div style={{ position: "absolute", right: 70, top: 66, opacity: e * s, transform: `translateY(${((1 - e) * -12).toFixed(1)}px) rotate(-1.5deg)`,
      background: "#f3eee2", padding: "10px 26px 8px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#2a2018",
      whiteSpace: "nowrap" }}>FALTA 1 AÑO PARA EL DÍA D</div>
  );
};

// ---------- 6.1 → 6.2 · o mergulho no papel do arquivo (a história sai do papel) ----------
const PAPEL = { x: 484, y: 600 }; // a folha da esquerda do a11, em tela, no fim do plano 6.1
const noPapel = (t: number): React.CSSProperties => {
  if (t < 391.85) return {};
  const u = sst((t - 391.85) / 0.6);
  return { transform: `scale(${(1 + 2.2 * u).toFixed(4)})`, transformOrigin: `${PAPEL.x}px ${PAPEL.y}px`, filter: `blur(${(6 * u).toFixed(2)}px)` };
};
const doPapel = (t: number): React.CSSProperties => {
  if (t >= 392.6) return {};
  const u = sst((t - 392.1) / 0.5);
  return { transform: `scale(${(0.22 + 0.78 * u).toFixed(4)})`, transformOrigin: `${PAPEL.x}px ${PAPEL.y}px` };
};

// ---------- 6.9 · a foto real de Araceli, grande, e o cartão TEXTO REAL palavra a palavra ----------
type Pal = { text: string; start: number; end: number };
const CITA = (PAL as Pal[]).filter((w) => w.start >= 450.6 && w.start < 454.2);
const FOTO_W = 590;
const Final: React.FC<{ t: number }> = ({ t }) => {
  const e = outC((t - 447.35) / 0.9), push = 1 + 0.12 * lin(t, 447.35, 454.4), dx = -55 * lin(t, 447.35, 454.4);
  const eL = outC((t - 447.8) / 0.4) * (1 - lin(t, 449.3, 449.7));
  const eC = outC((t - 449.6) / 0.5);
  return (
    <AbsoluteFill style={{ background: "#0b0907" }}>
      <Borrado src={PUB("c6-01-sola")} t={t} a={447.0} b={454.4} s0={1.08} s1={1.22} luz={0.38} blur={12} />
      <Chuva t={t} n={170} o={0.55} />
      <div style={{ position: "absolute", left: 130, top: 56, opacity: e, transform: `translateX(${dx.toFixed(1)}px) scale(${push.toFixed(4)}) rotate(-1deg)`, transformOrigin: "50% 45%" }}>
        <div style={{ background: "#f3eee2", padding: 18, boxShadow: "0 22px 50px rgba(0,0,0,.7)" }}>
          <Img src={staticFile(PUB("arquivo/03-araceli-1941.jpg"))} maxRetries={10} style={{ width: FOTO_W, display: "block", filter: "contrast(1.05) sepia(.1)" }} />
        </div>
        <div style={{ textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 36, color: "#f3e8d2", textShadow: SOMBRA, marginTop: 16, opacity: eL,
          whiteSpace: "nowrap" }}>ARACELI · FOTO REAL · 1941</div>
      </div>
      {t >= 449.6 ? (
        <div style={{ position: "absolute", left: 840, top: 230, width: 1010, opacity: eC, transform: `translateY(${((1 - eC) * 22).toFixed(1)}px)`,
          background: "rgba(12,9,7,.86)", borderLeft: "8px solid #d9a441", padding: "28px 38px 26px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "#e0b257" }}>TEXTO REAL</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 1.5, color: "#e9d3a6", marginTop: 4 }}>ARCHIVOS NACIONALES BRITÁNICOS · 2016</div>
          <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 58, lineHeight: 1.24, color: "#f4e6c8", marginTop: 20 }}>
            <span style={{ opacity: CITA.length && t >= CITA[0].start - 0.05 ? 1 : 0 }}>“</span>
            {CITA.map((w, i) => (
              <span key={i} style={{ opacity: outC((t - w.start + 0.04) / 0.16) }}>{w.text.replace(/[.,]$/, "")}{i === CITA.length - 1 ? "”" : " "}</span>
            ))}
          </div>
          <div style={{ fontFamily: COURIER, fontSize: 30, lineHeight: 1.3, color: "#cbb994", marginTop: 16, opacity: outC((t - 450.2) / 0.5) }}>
            “it was Garbo's wife who paid the greatest price for her husband's work”</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={b + 0.1} de={de} vel={vel} />, ...extra });

// 384,9–392,35 · «Esta historia tiene un precio… En 2016, los archivos británicos la mostraron completa.»: os papéis do arquivo sob a
// lâmpada (a11 da abertura, outro enquadramento); a luz corre pela folha em «archivos británicos»; no fim a câmera mergulha na folha
{
  const n = "a11-papeles";
  F("6.1", 384.9, 392.35, { nome: n, cam: [kp(384.9, 768, 500, 1.02, Q), kp(392.4, 650, 680, 1.2, Q, "l")], luzCena: fogoLento(0.025),
    fx: [luz(214, 190, Q - 0.02, 300, "rgba(255,200,120,.65)", 0.38, 0.12, 3), luzAnda(150, 700, 620, 730, 389.8, 392.2, 170, "rgba(255,226,170,.5)", 0.38, 0.08),
      poeira(900, 0, 1400, 520, Q - 0.03, 60, 601, "255,236,210", 0.85), luz(1320, 300, Q - 0.04, 320, "rgba(220,225,235,.3)", 0.18, 0.1, 9)] },
    { estilo: noPapel });
}
// 392,35–406,25 · «Araceli… llega a Londres embarazada, y con un niño pequeño. Sin hablar inglés… Casi sin ver a su marido.»: ela e o
// menino na janela de Hendon; chuva no vidro, a luz fria da janela respira; a câmera anda devagar da família até o rosto dela e a chuva
{
  const n = "c6-01-sola";
  F("6.2", 392.35, 406.25, { nome: n, cam: [kp(392.35, 700, 392, 1.05, Q), kp(399.0, 780, 372, 1.12, Q), kp(406.3, 900, 330, 1.38, Q, "l")],
    fx: [gotas(1090, 30, 1500, 960, 120, 61), luz(1300, 420, Q - 0.03, 480, "rgba(205,218,236,.4)", 0.22, 0.08, 13),
      nevoa(1300, 700, Q - 0.02, 500, 300, -4, 0.1, 5, "215,222,232")] },
    { fade: 0.5, estilo: doPapel });
}
// 406,25–414,6 · «A mediados de 1943 no puede más. Y amenaza: o la dejan volver a España, o va a la embajada…»: a cozinha; ela aponta
// a porta, Harris tenta acalmá-la; poeira no feixe da janela, vapor da xícara, a lâmpada
{
  const n = "c6-02-amenaza";
  F("6.3", 406.25, 414.6, { nome: n, cam: [kp(406.25, 768, 540, 1.04, Q), kp(414.7, 720, 500, 1.12, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(0, 0, 320, 620, Q - 0.03, 60, 603, "255,240,215", 0.85), fumo(104, 740, Q - 0.02, 160, 22, 0.42, 4, "240,236,230", 4.5),
      luz(44, 570, Q - 0.02, 200, "rgba(255,200,120,.55)", 0.32, 0.1, 5), luz(130, 200, Q - 0.04, 320, "rgba(255,236,200,.35)", 0.22, 0.12, 7)] });
}
// 414,6–422,25 · «Faltaba un año para el Día D… Si ella hablaba, Garbo estaba perdido. Y con él, todo el engaño.»: corte para o rosto
// dela (a mesma foto, de perto), empurrão lento; «FALTA 1 AÑO PARA EL DÍA D» no alto à direita, longe do rosto
{
  const n = "c6-02-amenaza";
  F("6.4", 414.6, 422.25, { nome: n, cam: [kp(414.6, 565, 265, 1.6, Q), kp(422.3, 455, 228, 1.86, Q, "l")], luzCena: fogoLento(0.035),
    fx: [poeira(80, 0, 900, 560, Q - 0.03, 110, 605, "255,240,215", 0.95), luz(130, 200, Q - 0.04, 320, "rgba(255,236,200,.35)", 0.22, 0.12, 7),
      luz(300, 120, Q - 0.03, 260, "rgba(255,226,180,.35)", 0.2, 0.1, 17)] },
    { tela: (t) => <FaltaUnAno t={t} /> });
}
// 422,25–426,85 · «Y es el propio Garbo quien propone el plan: fingir que lo arrestaron. Por culpa de ella.»: Pujol (calvo) cochicha o
// plano a Harris à noite; a lâmpada pulsa, poeira na luz, as janelas da cidade piscam; a câmera chega devagar ao rosto dele
{
  const n = "c6-03-plan";
  F("6.5", 422.25, 426.85, { nome: n, cam: [kp(422.25, 768, 520, 1.05, Q), kp(426.9, 720, 430, 1.18, Q, "l")], luzCena: fogoLento(0.03),
    fx: [luz(118, 560, Q - 0.02, 260, "rgba(255,200,120,.6)", 0.35, 0.12, 3), poeira(0, 300, 520, 820, Q - 0.03, 50, 607, "255,236,200", 0.8),
      janelas([[1262, 230], [1330, 300], [1400, 180], [1460, 360], [1505, 260], [1290, 420], [1430, 440]], 61)] });
}
// 426,85–433,0 · «Los ingleses le dicen que su marido está preso. Le vendan los ojos. La llevan a un campo de interrogatorios.»: o clipe
// em dois trechos: Araceli vendada (0–2 s a 0,7×, até o fim de «Le vendan los ojos»), corte seco para a porta que fecha e o carro que
// parte na rua molhada (3,2–5 s a 0,55×)
V("6.6", 426.85, 429.76, "c6-k-vendada", 0, 0.7);
V("6.7", 429.76, 433.0, "c6-k-vendada", 3.15, 0.54);
// 433,0–437,0 · «Y ahí lo ve, "preso".»: pelo visor da porta da cela ela o vê (Pujol calvo, de cabeça baixa); poeira no feixe da
// janelinha, a lâmpada; a câmera entra devagar pelo visor; «CAMP 020»
{
  const n = "c6-04-ve-preso";
  F("6.8", 433.0, 437.0, { nome: n, cam: [kp(433.0, 800, 520, 1.08, Q), kp(437.05, 880, 440, 1.3, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(900, 150, 1380, 700, Q - 0.03, 60, 609, "255,236,200", 0.85), luz(1240, 190, Q - 0.03, 220, "rgba(255,236,200,.5)", 0.3, 0.12, 4),
      luz(1350, 380, Q - 0.02, 160, "rgba(255,200,120,.55)", 0.32, 0.12, 6)] });
}
// 437,0–442,0 · «Después la obligan a firmar una declaración: toda la culpa es suya… Solo entonces lo liberan.»: ela assina, o oficial
// em pé; poeira no feixe da janela, a lâmpada; a câmera desce devagar até a mão e o papel
{
  const n = "c6-05-firma";
  F("6.9", 437.0, 442.0, { nome: n, cam: [kp(437.0, 768, 500, 1.05, Q), kp(442.05, 640, 560, 1.2, Q, "l")], luzCena: fogoLento(0.02),
    fx: [poeira(0, 0, 420, 700, Q - 0.03, 70, 611, "255,240,215", 0.85), luz(154, 590, Q - 0.02, 220, "rgba(255,200,120,.6)", 0.35, 0.1, 8),
      luz(150, 250, Q - 0.04, 340, "rgba(235,235,240,.3)", 0.2, 0.12, 10)] });
}
// 442,0–447,35 · «El hombre que engañaba a los nazis usó el mismo truco con la mujer que le había abierto la puerta.»: de volta à janela
// de Hendon, agora das mãos (o menino segura a mão dela) a câmera recua devagar até ela inteira, sozinha na janela
{
  const n = "c6-01-sola";
  F("6.10", 442.0, 447.35, { nome: n, cam: [kp(442.0, 600, 700, 1.6, Q), kp(447.4, 720, 400, 1.1, Q, "l")],
    fx: [gotas(1090, 30, 1500, 960, 120, 63), luz(1300, 420, Q - 0.03, 480, "rgba(205,218,236,.4)", 0.22, 0.08, 15),
      poeira(250, 300, 1000, 1000, Q - 0.03, 40, 613, "225,230,240", 0.55), nevoa(400, 900, Q - 0.02, 900, 260, 5, 0.1, 9, "210,216,226")] });
}
// 447,35–454,4 · «El archivo británico que publicó esos papeles lo resume así: quien pagó el precio más alto… fue su esposa.»: a foto
// real de Araceli (1941), grande, empurrão lento, sobre a janela de chuva desfocada; o cartão TEXTO REAL entra em «lo resume así» e a
// frase aparece palavra a palavra; o original inglês por último
P.push({ id: "6.11", a: 447.35, b: 454.4, fade: 0.8, fundo: (t) => <Final t={t} /> });
export const PLANOS_CAP6 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap6: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP6 || t >= FIM_CAP6) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,12,6,.4) 100%)" }} />
      {atual.tela?.(t)}
      <Lugar t={t} />
    </AbsoluteFill>
  );
};
