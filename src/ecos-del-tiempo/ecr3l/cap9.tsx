// ECR3 «Garbo» · o LONGO REALISTA · capítulo 9 «morirse de mentira», 598,25–676,7 s no tempo do filme (EdtEcr3lFilme). A elegia:
// câmera lenta, vento e mar, dissoluções onde o tempo passa, cortes secos só onde muda de lugar.
// Pedido: H/MONTADOR-longo02.md § Capítulo 9; entrega: H/MONTAGEM-cap9.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// A receita é a do abertura.tsx (Plano/F/V/PlanoView, o motor da foto e os efeitos IMPORTADOS do ../ecl1/cap45); os helpers privados
// de lá (Letreiro, svgFx, a citação palavra a palavra) estão COPIADOS aqui: o abertura.tsx não foi tocado.
// Peças: 6 fotos novas (public/edt/ecr3l/c9-*.jpg), o clipe novo c9-k-cruces, 3 provas reais (arquivo/15, 17, 18), c3-02-araceli-calle
// do cap. 3 e o clipe a10-silencio da abertura (outro trecho).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { COURIER, Clip, Foto, PXF, PlanoView, fumo, kp, luz, nevoa, nome, poeira, proj, r01, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import PAL from "./palavras-filme.json";

export const INICIO_CAP9 = 598.25;
export const FIM_CAP9 = 676.7;

type Word = { text: string; start: number; end: number };
const PALAVRAS = PAL as Word[];
const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const respira = (k: number) => (t: number) => 1 + k * Math.sin(t * 1.3) + 0.4 * k * Math.sin(t * 3.1 + 1);

// ---------- helpers copiados do abertura.tsx / cap4.tsx ----------
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "VENEZUELA · 1945", de: 601.0, ate: 605.2 },
  { txt: "LAGUNILLAS · VENEZUELA", de: 632.1, ate: 636.6 },
  { txt: "NORMANDÍA · 1984", de: 655.65, ate: 658.2 },
  { txt: "CHORONÍ · VENEZUELA", de: 666.72, ate: 668.95 },
];
const Letreiro: React.FC<{ t: number }> = ({ t }) => {
  const c = LETREIROS.find((x) => t >= x.de && t < x.ate + 0.4);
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
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number], k: number) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P, proj(c, 768, 512, Q - 0.02).k)}</svg>;
} });
// gaivotas por código (px da foto), como no cap. 4
const gaivotas = (t0: number, G: [number, number, number, number, number][]) => svgFx((t, P, k) => (
  <>{G.map(([x0, y0, v, tam, s], i) => {
    const tt = t - t0, [x, y] = P(x0 + v * tt, y0 + 6 * Math.sin(tt * 1.1 + s)), a = 0.5 + 0.5 * Math.sin(tt * (5 + i) + s), L = 14 * tam * k * PXF;
    return <path key={i} d={`M ${x - L} ${y - L * 0.5 * a} Q ${x - L * 0.45} ${y - L * 0.55 * a - 3} ${x} ${y} Q ${x + L * 0.45} ${y - L * 0.55 * a - 3} ${x + L} ${y - L * 0.5 * a}`}
      fill="none" stroke="rgba(235,238,240,.9)" strokeWidth={2.4 * tam * k} strokeLinecap="round" />;
  })}</>
));
// brilho do sol na água: pontos que piscam numa faixa (px da foto)
const brilho = (x0: number, y0: number, x1: number, y1: number, n: number, s: number, o = 0.9): Fx => ({ d: Q - 0.03, r: (t, c) => (
  <React.Fragment>
    {Array.from({ length: n }, (_, i) => {
      const f = 0.5 + 0.5 * Math.sin(t * (2.2 + 3 * r01(i, s)) + i * 1.7);
      if (f < 0.55) return null;
      const p = proj(c, x0 + r01(i, s + 1) * (x1 - x0) + 4 * Math.sin(t * 0.6 + i), y0 + r01(i, s + 2) * (y1 - y0), Q - 0.03), R = (2 + 3 * r01(i, s + 3)) * p.k * ((f - 0.55) / 0.45);
      return <div key={i} style={{ position: "absolute", left: p.x - 3 * R, top: p.y - R, width: 6 * R, height: 2 * R, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(255,250,235,.95), rgba(255,245,220,0) 70%)", opacity: o }} />;
    })}
  </React.Fragment>
) });

// ---------- prova real em tela cheia (foto de lugar, nunca redesenhada): empurrão lento + o que vive por cima, preso à foto ----------
const Real: React.FC<{ src: string; ar: number; t: number; a: number; b: number; s0: number; s1: number; dx?: number; dy?: number; children?: React.ReactNode }> =
  ({ src, ar, t, a, b, s0, s1, dx = 0, dy = 0, children }) => {
    const u = sst((t - a) / (b - a)), s = s0 + (s1 - s0) * u, w = Math.max(W, H * ar), h = w / ar;
    return (
      <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: (W - w) / 2, top: (H - h) / 2, width: w, height: h, transform: `translate(${(dx * u).toFixed(1)}px, ${(dy * u).toFixed(1)}px) scale(${s.toFixed(4)})` }}>
          <Img src={staticFile(PUB(`arquivo/${src}.jpg`))} maxRetries={10} style={{ width: w, height: h, display: "block", filter: "contrast(1.03) saturate(.9)" }} />
          {children}
        </div>
      </AbsoluteFill>
    );
  };

// ---------- 9.4 · o telegrama por código, ao lado dela, linha a linha no tempo da voz ----------
const LINHAS_TEL: { txt: string; de: number }[] = [{ txt: "JUAN PUJOL", de: 615.8 }, { txt: "MALARIA", de: 616.74 }, { txt: "ÁFRICA", de: 617.51 }];
const Telegrama: React.FC<{ t: number }> = ({ t }) => {
  if (t < 614.3) return null;
  const e = outC((t - 614.3) / 0.4), s = 1 - lin(t, 618.0, 618.35);
  return (
    <div style={{ position: "absolute", left: 1300, top: 130, width: 560, opacity: e * s, transform: `translateY(${(1 - e) * 40}px) rotate(2deg)` }}>
      <div style={{ background: "linear-gradient(170deg, #efe2bd, #dcc996)", padding: "22px 30px 30px", boxShadow: "0 22px 46px rgba(0,0,0,.7)" }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: "#2a2018", textAlign: "center", borderBottom: "3px double #3a3127", paddingBottom: 6 }}>TELEGRAMA</div>
        {LINHAS_TEL.map((l, i) => {
          const u = clamp((t - l.de) / 0.35), n = Math.round(l.txt.length * u);
          return (
            <div key={i} style={{ marginTop: 18, background: "rgba(255,252,240,.9)", padding: "6px 14px", minHeight: 58, opacity: t >= l.de ? 1 : 0, boxShadow: "0 1px 3px rgba(0,0,0,.25)" }}>
              <span style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 46, color: "#17110b", letterSpacing: 3, whiteSpace: "nowrap" }}>{l.txt.slice(0, n)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- citação real palavra a palavra (a Citacao da abertura), num lado sem rosto ----------
const Citacao: React.FC<{ t: number; a: number; b: number; w0: number; w1: number; x: number; y: number; w: number; fs: number; rodape: string[]; abre?: string; fecha?: string }> =
  ({ t, a, b, w0, w1, x, y, w, fs, rodape, abre = "“", fecha = "”" }) => {
    if (t < a || t >= b + 0.3) return null;
    const CITA = PALAVRAS.filter((p) => p.start >= w0 && p.start < w1);
    const e = outC((t - a) / 0.3), s = 1 - lin(t, b, b + 0.3);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, opacity: e * s, background: "rgba(12,9,7,.84)", borderLeft: "8px solid #d9a441",
        padding: "30px 34px 26px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
        <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: fs, lineHeight: 1.28, color: "#f4e6c8" }}>
          <span style={{ opacity: CITA.length && t >= CITA[0].start - 0.05 ? 1 : 0 }}>{abre}</span>
          {CITA.map((p, i) => (
            <span key={i} style={{ opacity: outC((t - p.start + 0.04) / 0.14) }}>{p.text.replace(/[.,]$/, "")}{i === CITA.length - 1 ? fecha : " "}</span>
          ))}
        </div>
        {rodape.map((r, i) => (
          <div key={i} style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: "#e9d3a6", marginTop: i === 0 ? 20 : 4, whiteSpace: "nowrap" }}>{r}</div>
        ))}
      </div>
    );
  };

// ---------- 9.13 · a lápide: o epitáfio gravado na placa por código (preso à foto), e «GARBO» que aparece e some ----------
const PLACA = { x: 746, y0: 382, y1: 560 }; // a placa cinza de c9-06-lapida (px da foto 1536×1024: x 592–900)
const EPI: { txt: string; de: number; y: number; fs: number; pal?: boolean }[] = [
  { txt: "JUAN PUJOL GARCÍA", de: 670.72, y: 440, fs: 23 },
  { txt: "Recuerdo de su esposa,", de: 672.44, y: 476, fs: 17, pal: true },
  { txt: "hijos y nietos", de: 673.64, y: 501, fs: 17, pal: true },
];
export const lapidaFx = svgFx((t, P, k) => {
  const out: React.ReactNode[] = [];
  // gravado: a letra escura e funda, com a borda de baixo clara (luz baixa da tarde); palavra a palavra por fill-opacity no tspan
  const grava = (key: string, x: number, y: number, fs: number, fam: string, ls: number, pal: { w: string; o: number }[]) => {
    const [sx, sy] = P(x, y), F = fs * PXF * k;
    out.push(<g key={key} style={{ fontFamily: fam, fontSize: F, letterSpacing: ls * F, fontWeight: 700 }}>
      <text x={sx} y={sy + 0.07 * F} textAnchor="middle" fill="rgb(236,230,214)">{pal.map((p, j) => <tspan key={j} fillOpacity={0.55 * p.o}>{p.w}{j < pal.length - 1 ? " " : ""}</tspan>)}</text>
      <text x={sx} y={sy} textAnchor="middle" fill="rgb(22,20,18)">{pal.map((p, j) => <tspan key={j} fillOpacity={0.93 * p.o}>{p.w}{j < pal.length - 1 ? " " : ""}</tspan>)}</text>
    </g>);
  };
  EPI.forEach((l, i) => {
    if (t < l.de - 0.05) return;
    if (!l.pal) { grava(`e${i}`, PLACA.x, l.y, l.fs, CINZEL, 0.05, [{ w: l.txt, o: outC((t - l.de) / 0.45) }]); return; }
    const pal = l.txt.split(" "), ws = PALAVRAS.filter((p) => p.start >= l.de - 0.05 && p.start < l.de + 2.2).slice(0, pal.length);
    grava(`e${i}`, PLACA.x, l.y, l.fs, SERIF_GRAV, 0.02, pal.map((w, j) => ({ w, o: outC((t - (ws[j]?.start ?? l.de + j * 0.3) + 0.05) / 0.3) })));
  });
  // «Ni una palabra de Garbo»: GARBO acende em ouro embaixo do epitáfio e se desfaz antes do fim do capítulo
  if (t >= 675.55) {
    const [sx, sy] = P(PLACA.x, 534), F = 20 * PXF * k, o = outC((t - 675.55) / 0.3) * (1 - sst((t - 676.1) / 0.5)), bl = 6 * sst((t - 676.1) / 0.5);
    out.push(<text key="garbo" x={sx} y={sy} textAnchor="middle" opacity={o} fill="#f0c25a"
      style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: F, letterSpacing: 0.18 * F, filter: `blur(${bl.toFixed(2)}px) drop-shadow(0 0 8px rgba(255,200,90,.95)) drop-shadow(0 0 18px rgba(255,190,80,.6))` }}>GARBO</text>);
  }
  return <>{out}</>;
});
const SERIF_GRAV = "Georgia, 'Times New Roman', 'Liberation Serif', serif";

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => {
  const fim = Math.min(b + 0.6, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};
const R = (id: string, a: number, b: number, el: (t: number) => React.ReactNode, extra: Partial<Plano> = {}) => P.push({ id, a, b, fundo: el, ...extra });

// 598,25–600,7 · «Garbo tenía que desaparecer.»: o gesto de silêncio da abertura (outro trecho: de 1,5 s a 0,85×; o dedo chega nos
// lábios em «desaparecer»); escurece devagar enquanto o barco entra por dissolução
V("9.1", 598.25, 600.7, "a10-silencio", 1.5, 0.85, { veu: (t) => <AbsoluteFill style={{ background: "#000", opacity: 0.55 * sst((t - 599.9) / 0.8) }} /> });
// 600,7–609,0 · «A fines de 1945, Pujol se va a Venezuela, el país del espía venezolano que había inventado, con Araceli y los niños.»:
// os dois na amurada, montanhas e baía; empurrão lento para eles; névoa na serra, brilho do sol no mar, gaivotas, fumaça do navio ao longe
{
  const n = "c9-01-barco";
  F("9.2", 600.7, 609.0, { nome: n, cam: [kp(600.4, 780, 500, 1.04, Q), kp(609.1, 700, 440, 1.17, Q, "l")], luzCena: respira(0.015),
    fx: [nevoa(1150, 190, Q - 0.04, 900, 160, 9, 0.22, 3, "235,238,242"), brilho(820, 430, 1536, 700, 70, 901), fumo(1345, 412, Q - 0.03, 120, 22, 0.35, 4, "200,200,204", 7),
      gaivotas(600.7, [[1000, 120, 30, 0.8, 0.3], [1280, 210, -24, 0.7, 1.9], [1450, 90, 18, 0.6, 3.1]])] },
    { fade: 0.6 });
}
// 609,0–613,45 · «Pocos años después, ella regresa a España con sus tres hijos. Él se queda.»: Araceli na rua (a do cap. 3), desfocada
// como lembrança; ela anda para a câmera e se afasta dele: o foco some de vez em «Él se queda»
{
  const n = "c3-02-araceli-calle";
  F("9.3", 609.0, 613.45, { nome: n, cam: [kp(608.6, 770, 450, 1.12, Q), kp(613.5, 790, 480, 1.03, Q, "l")], tom: "saturate(.75) sepia(.12)",
    fx: [poeira(500, 0, 1536, 700, Q - 0.03, 90, 351, "255,240,210", 0.85), nevoa(1250, 300, Q - 0.04, 900, 260, 10, 0.2, 6, "235,228,210")] },
    { fade: 0.8, estilo: (t) => ({ filter: `blur(${(2.2 + 4.5 * sst((t - 612.3) / 1.0)).toFixed(2)}px)` }) });
}
// 613,45–618,35 · «Y entonces le avisan a su esposa: Juan Pujol murió de malaria, en África.»: Araceli lê o papel; o telegrama por código
// à direita (sobre a janela), uma linha por palavra
{
  const n = "c9-02-telegrama";
  F("9.4", 613.45, 618.35, { nome: n, cam: [kp(613.45, 760, 500, 1.04, Q), kp(618.4, 735, 455, 1.16, Q, "l")], luzCena: respira(0.012),
    fx: [poeira(1150, 0, 1536, 760, Q - 0.03, 70, 903, "255,240,215", 0.85), luz(1400, 380, Q - 0.04, 330, "rgba(255,236,200,.35)", 0.22, 0.12, 5),
      luz(70, 500, Q - 0.02, 170, "rgba(255,200,120,.55)", 0.3, 0.1, 2)] },
    { tela: (t) => <Telegrama t={t} /> });
}
// 618,35–631,85 · «Era la última mentira de Garbo… en España, sus hijos crecieron sin él. Uno de ellos lo creía muerto.»: a sala vazia,
// o retrato do pai na cômoda e três mochilas no cabide (sem crianças: o gerador as barra); a câmera vai devagar até as mochilas em «sus
// hijos crecieron» e volta ao retrato, chegando perto, em «lo creía muerto». Poeira na luz da janela, a lâmpada respira
const HIJOS_FX = [poeira(0, 0, 700, 800, Q - 0.03, 110, 905, "255,240,215", 0.9), luz(190, 260, Q - 0.04, 420, "rgba(255,230,190,.35)", 0.25, 0.1, 3),
  luz(1145, 430, Q - 0.02, 160, "rgba(255,200,120,.5)", 0.28, 0.1, 6)];
{
  const n = "c9-03-hijos";
  F("9.5", 618.35, 631.85, { nome: n, cam: [kp(618.35, 820, 490, 1.03, Q), kp(623.0, 915, 440, 1.17, Q), kp(628.5, 960, 380, 1.25, Q), kp(629.7, 960, 385, 1.27, Q),
    kp(631.95, 750, 405, 1.6, Q, "l")], luzCena: respira(0.015), fx: HIJOS_FX }, { fade: 0.5 });
}
// 631,85–635,0 · «Durante casi cuarenta años, nadie sabe quién es.»: a prova real de Lagunillas (o lago de Maracaibo com as torres de
// petróleo, pôr do sol); o sol pulsa e brilha na água
R("9.6", 631.85, 633.6, (t) => (
  <Real src="18-lagunillas" ar={4 / 3} t={t} a={631.85} b={633.7} s0={1.0} s1={1.3} dx={120} dy={-70}>
    <div style={{ position: "absolute", left: "17%", top: "47%", width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -260, top: -260, width: 520, height: 520, borderRadius: "50%", opacity: 0.55 + 0.15 * Math.sin(t * 2.1),
        background: "radial-gradient(circle, rgba(255,230,170,.75), rgba(255,170,90,0) 65%)" }} />
    </div>
    <div style={{ position: "absolute", left: "8%", top: "86%", width: "22%", height: "10%", opacity: 0.45 + 0.4 * Math.sin(t * 5.3) * Math.sin(t * 2.2),
      background: "radial-gradient(ellipse, rgba(255,215,140,.8), rgba(255,180,90,0) 70%)", filter: "blur(6px)" }} />
    <div style={{ position: "absolute", left: `${-20 + 6 * (t - 631.85)}%`, top: "30%", width: "70%", height: "30%", opacity: 0.22,
      background: "radial-gradient(ellipse, rgba(255,210,170,.8), rgba(255,210,170,0) 70%)", filter: "blur(20px)" }} />
    {/* garças em silhueta cruzando o pôr do sol (a vida do plano: a foto é um degradê quase liso) */}
    {[[8, 30, 5.5, 1.0, 0.2], [18, 36, 5.0, 0.8, 1.4], [-4, 26, 6.2, 0.9, 2.6], [30, 22, 4.4, 0.7, 3.3], [2, 40, 5.8, 1.1, 4.1]].map(([x0, y0, v, tam, ph], i) => {
      const tt = t - 631.55, a = Math.sin(tt * 6.5 + ph), L = 26 * tam;
      return <svg key={i} width={2 * L} height={L} style={{ position: "absolute", left: `${x0 + v * tt}%`, top: `${y0 - 0.6 * tt + 0.8 * Math.sin(tt + ph)}%`, overflow: "visible" }}>
        <path d={`M 0 ${L * (0.5 - 0.45 * a)} Q ${L * 0.5} ${L * (0.45 - 0.5 * a)} ${L} ${L * 0.55} Q ${L * 1.5} ${L * (0.45 - 0.5 * a)} ${2 * L} ${L * (0.5 - 0.45 * a)}`}
          fill="none" stroke="rgba(40,16,10,.85)" strokeWidth={3.2 * tam} strokeLinecap="round" />
      </svg>;
    })}
  </Real>
), { fade: 0.6 });
// 635,0–641,45 · «Da clases de idiomas para una petrolera, junto al lago de Maracaibo. Se vuelve a casar. Tiene otros tres hijos.»:
// Pujol (calvo no alto) dá aula; pela janela, a torre de petróleo no lago; empurrão lento; poeira na luz, o brilho do lago lá fora
{
  const n = "c9-04-clase";
  F("9.7", 633.6, 641.45, { nome: n, cam: [kp(633.6, 740, 480, 1.04, Q), kp(641.5, 720, 430, 1.15, Q, "l")], luzCena: respira(0.012),
    fx: [brilho(20, 640, 380, 780, 40, 907, 0.8), luz(200, 330, Q - 0.04, 360, "rgba(255,245,225,.35)", 0.24, 0.12, 4),
      poeira(250, 100, 1100, 800, Q - 0.03, 90, 909, "255,240,215", 0.85)] });
}
// 641,45–648,55 · «En 1984, el historiador británico Nigel West por fin da con él. Y su nombre sale en los periódicos.»: o historiador
// ao telefone sobre o livro aberto; poeira no feixe da janela, a lâmpada pulsa; «NIGEL WEST · 1984» à esquerda dele, sobre a estante
{
  const n = "c9-05-historiador";
  F("9.8", 641.45, 648.55, { nome: n, cam: [kp(641.45, 780, 480, 1.05, Q), kp(648.6, 800, 425, 1.18, Q, "l")], luzCena: respira(0.012),
    fx: [poeira(1050, 0, 1536, 700, Q - 0.03, 110, 911, "255,240,215", 0.9), luz(1300, 400, Q - 0.02, 230, "rgba(255,200,120,.6)", 0.33, 0.12, 7),
      luz(1450, 150, Q - 0.04, 380, "rgba(235,238,245,.3)", 0.2, 0.15, 8)] },
    { tela: (t) => nome(t, "NIGEL WEST", "1984", 644.69, 430, 330, 648.4, 150) });
}
// 648,55–655,45 · «En Madrid, su hijo Jorge le dice a un periódico: "No hemos tenido ningún tipo de contacto con mi padre en treinta y
// cinco años."»: a sala dos filhos de novo, escura, a câmera perto do retrato do pai (à direita); a citação real à esquerda, palavra a palavra
{
  const n = "c9-03-hijos";
  F("9.9", 648.55, 655.45, { nome: n, cam: [kp(648.55, 560, 420, 1.5, Q), kp(655.5, 590, 410, 1.62, Q, "l")], tom: "brightness(.42) saturate(.8)", fx: HIJOS_FX },
    { fade: 0.5, tela: (t) => <Citacao t={t} a={650.85} b={655.05} w0={651.1} w1={654.6} x={70} y={170} w={760} fs={54}
      rodape={["— JORGE, SU HIJO", "TEXTO REAL · LA VANGUARDIA, 1984"]} /> });
}
// 655,45–662,55 · «Ese año camina por las playas de Normandía, y le duelen las enormes ristras de cruces de los que allí cayeron.»: o
// clipe inteiro do Pujol velho entre as cruzes (de 0 a 0,7×: no fim ele tira os óculos e enxuga os olhos, em «cayeron»);
// «NORMANDÍA · 1984» e depois as palavras dele à direita, longe do rosto
V("9.10", 655.45, 662.85, "c9-k-cruces", 0, 0.7, { tela: (t) => <Citacao t={t} a={658.55} b={662.0} w0={658.8} w1={660.6} x={1380} y={300} w={500} fs={46}
  abre="«…" fecha="…»" rodape={["— JUAN PUJOL", "TEXTO REAL · EL PAÍS, 1984"]} /> });
// 662,85–666,6 · «Murió en Caracas, en 1988.»: a prova real da rua de Choroní (sol, casas coloniais); a sombra de uma nuvem passa;
// entra por um mergulho no preto depois do clipe (o clipe acaba em 662,55)
R("9.11", 662.85, 666.6, (t) => (
  <Real src="15-choroni-rua" ar={4 / 3} t={t} a={662.55} b={666.7} s0={1.04} s1={1.13} dx={-40} dy={-8}>
    <div style={{ position: "absolute", left: `${-70 + 22 * (t - 662.55)}%`, top: "-10%", width: "80%", height: "130%", opacity: 0.32,
      background: "radial-gradient(ellipse 50% 50%, rgba(20,24,40,.85), rgba(20,24,40,0) 75%)", filter: "blur(30px)" }} />
    <div style={{ position: "absolute", left: "60%", top: "0%", width: "30%", height: "30%", opacity: 0.3 + 0.1 * Math.sin(t * 1.7),
      background: "radial-gradient(ellipse, rgba(255,250,225,.7), rgba(255,250,225,0) 70%)", filter: "blur(14px)" }} />
  </Real>
), { fade: 0.6 });
// 666,6–669,1 · «Está enterrado en Choroní, un pueblo junto al mar.»: a prova real das lanchas no mar; a câmera vai com elas; o sol
// pisca na água; «CHORONÍ · VENEZUELA» em «Choroní»
R("9.12", 666.6, 669.1, (t) => (
  <Real src="17-choroni-lanchas" ar={1.5} t={t} a={666.6} b={669.2} s0={1.06} s1={1.16} dx={-70} dy={30}>
    {Array.from({ length: 60 }, (_, i) => {
      const f = 0.5 + 0.5 * Math.sin(t * (2.5 + 3 * r01(i, 77)) + i * 1.3);
      if (f < 0.6) return null;
      const R0 = (2.5 + 3 * r01(i, 78)) * ((f - 0.6) / 0.4);
      return <div key={i} style={{ position: "absolute", left: `${r01(i, 79) * 100}%`, top: `${r01(i, 80) * 100}%`, width: 6 * R0, height: 2 * R0, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(255,255,245,.95), rgba(255,255,245,0) 70%)" }} />;
    })}
  </Real>
));
// 669,1–676,7 · «Su lápida dice: "Juan Pujol García. Recuerdo de su esposa, hijos y nietos." Ni una palabra de Garbo.»: o túmulo junto ao
// mar; a câmera chega até a placa (que é pequena na foto) e o epitáfio aparece gravado nela, palavra a palavra; «GARBO» acende e some
{
  const n = "c9-06-lapida";
  F("9.13", 669.1, 676.7, { nome: n, cam: [kp(669.1, 770, 480, 1.06, Q), kp(670.65, PLACA.x, 470, 1.95, Q), kp(676.75, PLACA.x, 472, 2.12, Q, "l")], luzCena: respira(0.012),
    fx: [brilho(1150, 200, 1536, 360, 45, 913, 0.85), nevoa(1300, 250, Q - 0.04, 700, 120, 6, 0.15, 5, "255,235,205"), lapidaFx] },
    { fade: 0.5 });
}
export const PLANOS_CAP9 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap9: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP9 || t >= FIM_CAP9) return null;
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
      <Letreiro t={t} />
    </AbsoluteFill>
  );
};
