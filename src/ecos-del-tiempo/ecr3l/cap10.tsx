// ECR3 «Garbo» · o LONGO REALISTA · capítulo 10 «lo que quería oír», 676,7–766,0 s no tempo do filme (EdtEcr3lFilme), com a tela final.
// Pedido: H/MONTADOR-longo02.md § Capítulo 10; entrega: H/MONTAGEM-cap10.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// Quase tudo é reaproveitamento: fotos da abertura e dos caps. 2, 7 e 9 (c2-02, a08, a09, a11, b07b, c7-02, c9-06), os clipes a10 e b09
// (outros trechos e velocidades), o organograma real e peças por código (a lista 1-2-3, o cartão MI5, a página de jornal do ABC, a
// pergunta, o fundo da tela final). A receita é a do abertura.tsx (Plano/F/V/PlanoView e os efeitos IMPORTADOS do ../ecl1/cap45); os
// helpers privados de lá (svgFx, luzAnda, chama da foto, Selo, PapelJ, Lado, Organograma, Pregunta com tempo próprio) estão COPIADOS aqui:
// o abertura.tsx não é editado.
import { lapidaFx } from "./cap9";
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PlanoView, chama, kp, luz, nevoa, poeira, proj, r01, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import { Papel } from "../ecl1/cap7";
import PAL from "./palavras-filme.json";

export const INICIO_CAP10 = 676.7;
export const FIM_CAP10 = 766.0;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const SERIF = "Georgia, 'Times New Roman', 'Liberation Serif', serif";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);
type Word = { text: string; start: number; end: number };
const PALAVRAS = PAL as Word[];

// ---------- helpers copiados do abertura.tsx ----------
const ch = (n: string, id: string, px: number, py: number, rw: number, rh: number, forca = 5, vel = 1) => chama(IMG(n), id, px, py, rw, rh, Q, forca, vel);
const luzAnda = (x0: number, y0: number, x1: number, y1: number, t0: number, t1: number, r: number, cor: string, o: number, a: number): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const u = sst((t - t0) / (t1 - t0));
  return luz(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Q - 0.02, r, cor, o, a, 4).r(t, c);
} });
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number]) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P)}</svg>;
} });
const Selo: React.FC<{ t: number; from: number; txt: string; x: number; y: number; w: number; h?: number; rot?: number; fundo?: boolean }> = ({ t, from, txt, x, y, w, h = w * 0.34, rot = -8, fundo }) =>
  t < from ? null : (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 }}>
      {fundo ? <div style={{ position: "absolute", inset: `${h * 0.08}px ${w * 0.04}px`, background: "rgba(239,229,207,.85)", transform: `rotate(${rot}deg)`, borderRadius: 6 }} /> : null}
      <div style={{ position: "relative", isolation: "isolate" }}><Stamp txt={txt} from={from} rot={rot} w={w} h={h} /></div>
    </div>
  );
const PapelJ = (t: number, a: number, b: number, txt: string, x = W / 2) => (t >= a && t < b ? <Papel t={t} from={a} txt={txt} x={x} /> : null);
const Lado: React.FC<{ lado: "e" | "d"; o?: number }> = ({ lado, o = 0.7 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${lado === "e" ? "90deg" : "270deg"}, rgba(6,5,8,${o}) 0%, rgba(6,5,8,${(o * 0.7).toFixed(2)}) 38%, rgba(6,5,8,0) 62%)` }} />
);
// a Pregunta do ../ecl1/filme, com o tempo da 2ª linha livre (ali ela entra 0,45 s depois da 1ª)
const Pregunta: React.FC<{ t: number; w: number; h: number; from: number; from2: number; l1: string; l2: string }> = ({ t, w, h, from, from2, l1, l2 }) => {
  const e1 = lin(t, from, from + 0.55), e2 = lin(t, from2, from2 + 0.6);
  const st: React.CSSProperties = { fontFamily: CINZEL, fontWeight: 900, fontSize: h * 0.36, color: "#fff6e6", letterSpacing: h * 0.02, lineHeight: 1.12,
    whiteSpace: "nowrap", textShadow: "0 6px 26px rgba(0,0,0,.9), 0 3px 0 #2a1a10" };
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...st, clipPath: `inset(-30% ${(1 - e1) * 100}% -30% 0)` }}>{l1}</div>
      <div style={{ ...st, color: "#ffb08a", clipPath: `inset(-30% ${(1 - e2) * 100}% -30% 0)` }}>{l2}</div>
    </div>
  );
};

// ---------- 10.1–10.3 · a lista que se monta: 1 ESPÍA · 2 UNA RED · 3 LA CUENTA (no lado sem rosto) ----------
const LISTA: { n: string; w: string; t: number }[] = [
  { n: "1", w: "ESPÍA", t: 681.61 }, { n: "2", w: "UNA RED", t: 683.76 }, { n: "3", w: "LA CUENTA", t: 685.11 },
];
const Lista: React.FC<{ t: number }> = ({ t }) => {
  if (t < LISTA[0].t - 0.05 || t >= 686.5) return null;
  const s = 1 - lin(t, 686.2, 686.5);
  return (
    <div style={{ position: "absolute", left: 70, top: 230, opacity: s, background: "rgba(8,9,14,.8)", borderLeft: "10px solid #d9a441", padding: "16px 44px 20px 30px",
      boxShadow: "0 10px 30px rgba(0,0,0,.6)" }}>
      {LISTA.map((r, i) => {
        if (t < r.t - 0.05) return <div key={i} style={{ height: 130 }} />;
        const e = outC((t - r.t + 0.05) / 0.25), atual = i === LISTA.length - 1 || t < LISTA[i + 1].t - 0.05;
        return (
          <div key={i} style={{ height: 130, display: "flex", alignItems: "center", gap: 28, opacity: e * (atual ? 1 : 0.55), transform: `translateX(${(1 - e) * -26}px)` }}>
            <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 112, lineHeight: 1, width: 80, textAlign: "center", color: atual ? "#ffd27a" : "#e0b257", textShadow: SOMBRA }}>{r.n}</div>
            <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 60, color: "#f6ead2", whiteSpace: "nowrap", textShadow: SOMBRA }}>{r.w}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 10.5 · o mapa: Calais acende; o cartão «TEXTO REAL · MI5» no lado do mar ----------
const CAL: [number, number] = [818, 352]; // Calais no b07b (px da foto 1536×1024): a ponta da França no estreito, conferida numa grade do mapa
const NOME: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 48, paintOrder: "stroke" };
const ACENDE_CAL = 698.29;
const calaisFx = svgFx((t, P) => {
  if (t < ACENDE_CAL - 0.05) return null;
  const [x, y] = P(CAL[0], CAL[1]), e = outC((t - ACENDE_CAL) / 0.3), pulso = 0.6 + 0.4 * Math.sin((t - ACENDE_CAL) * 4.2);
  return (
    <g opacity={e}>
      <circle cx={x} cy={y} r={46 + 26 * (1 - e) + 8 * pulso} fill="rgba(255,214,120,.18)" stroke="#ffc24a" strokeWidth={8} opacity={0.6 + 0.4 * pulso}
        style={{ filter: "drop-shadow(0 0 8px rgba(255,200,90,.95)) drop-shadow(0 0 20px rgba(255,190,80,.7))" }} />
      <circle cx={x} cy={y} r={11} fill="#b3261e" stroke="#f6ecd4" strokeWidth={3} />
      <text x={x + 36} y={y + 74} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={9}>CALAIS</text>
    </g>
  );
});
// o MI5 hoje (site «Agent GARBO», FATOS.md § 4): Calais era onde Hitler «had thought was the most likely arrival point all along»
const CitaMI5: React.FC<{ t: number }> = ({ t }) => {
  if (t < 695.24 || t >= 703.2) return null;
  const e = outC((t - 695.24) / 0.3), s = 1 - lin(t, 702.9, 703.2);
  return (
    <div style={{ position: "absolute", left: 50, top: 120, width: 740, opacity: e * s, transform: `translateY(${(1 - e) * 20}px)`, background: "rgba(12,9,7,.86)",
      borderLeft: "8px solid #d9a441", padding: "26px 36px 28px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#e0b257", whiteSpace: "nowrap" }}>1 · TEXTO REAL · MI5</div>
      <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 54, lineHeight: 1.26, color: "#f4e6c8", marginTop: 16 }}>
        “…had thought was the most likely arrival point all along.”</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, lineHeight: 1.3, color: "#e9d3a6", marginTop: 18 }}>= el punto de llegada más probable, desde el principio</div>
    </div>
  );
};

// ---------- 10.6 · a página de jornal (reconstrução, sem imitar o ABC): a frase real, palavra a palavra; o lápis circula «bulos» ----------
const FRASE = PALAVRAS.filter((w) => w.start >= 709.8 && w.start < 715.5); // «No está muy demostrado … el curso de la guerra.»
const BULOS = 711.77;
const MIUDO = "La noticia llegó ayer a las redacciones de la capital y ocupó buena parte de la tarde en los despachos oficiales. Fuentes consultadas por este diario ";
const Coluna: React.FC<{ x: number; w: number; top: number; linhas: number; s: number }> = ({ x, w, top, linhas, s }) => (
  <div style={{ position: "absolute", left: x, top, width: w, filter: "blur(0.9px)" }}>
    {Array.from({ length: linhas }, (_, i) => (
      <div key={i} style={{ fontFamily: SERIF, fontSize: 19, lineHeight: 1.5, color: "rgba(48,40,30,.62)", marginTop: i % 5 === 0 ? 12 : 0, whiteSpace: "nowrap", overflow: "hidden" }}>
        {(MIUDO + MIUDO).slice((i * 41 + s) % 110, (i * 41 + s) % 110 + 44)}</div>
    ))}
  </div>
);
const Circulo: React.FC<{ t: number }> = ({ t }) => {
  const u = clamp((t - BULOS) / 0.7);
  if (u <= 0) return null;
  return (
    <svg width={210} height={104} viewBox="0 0 230 110" preserveAspectRatio="none" style={{ position: "absolute", left: -20, top: -12, overflow: "visible" }}>
      <path d="M 18 52 C 20 10, 205 6, 212 50 C 218 92, 30 100, 14 62 C 8 44, 40 22, 90 16" fill="none" stroke="#3b3a3c" strokeWidth={5} strokeLinecap="round"
        pathLength={1} strokeDasharray={`${u.toFixed(4)} 1`} opacity={0.85} />
    </svg>
  );
};
const Jornal10: React.FC<{ t: number }> = ({ t }) => {
  const push = 1 + 0.06 * sst((t - 703.2) / 14.3), e = outC((t - 703.2) / 0.35), eL = outC((t - 703.5) / 0.3);
  return (
    <AbsoluteFill style={{ background: "#1a140e" }}>
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: "50% 42%" }}>
        <div style={{ position: "absolute", left: 140, top: 56, width: 1640, height: 780, opacity: e, transform: `rotate(-0.6deg) translateY(${(1 - e) * 30}px)`,
          background: "radial-gradient(ellipse at 50% 40%, #e6dcc3 0%, #d8cbaa 70%, #c4b48f 100%)", boxShadow: "0 24px 60px rgba(0,0,0,.7)", overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(90,70,40,.03) 0 2px, rgba(0,0,0,0) 2px 5px), repeating-linear-gradient(90deg, rgba(90,70,40,.025) 0 1px, rgba(0,0,0,0) 1px 4px)" }} />
          <div style={{ position: "absolute", left: 50, right: 50, top: 28, borderTop: "5px double #3a3127", borderBottom: "2px solid #3a3127", padding: "8px 0 6px",
            fontFamily: SERIF, fontSize: 30, letterSpacing: 6, color: "#2f271d", textAlign: "center" }}>MADRID, 6 DE JUNIO DE 1984</div>
          <Coluna x={40} w={330} top={120} linhas={26} s={7} />
          <Coluna x={1270} w={330} top={120} linhas={26} s={53} />
          <div style={{ position: "absolute", left: 400, top: 120, width: 840, height: 620, borderLeft: "1.5px solid #6a5c49", borderRight: "1.5px solid #6a5c49", padding: "0 30px" }}>
            <div style={{ height: 34, margin: "6px 40px 0", background: "rgba(40,32,24,.35)", filter: "blur(3px)" }} />
            <div style={{ height: 22, margin: "14px 110px 0", background: "rgba(40,32,24,.25)", filter: "blur(3px)" }} />
            <div style={{ fontFamily: SERIF, fontSize: 64, lineHeight: 1.3, color: "#17110b", marginTop: 36 }}>
              <span style={{ opacity: FRASE.length && t >= FRASE[0].start - 0.05 ? 1 : 0.22 }}>«</span>
              {FRASE.map((w, i) => {
                const o = 0.22 + 0.78 * outC((t - w.start + 0.04) / 0.16), last = i === FRASE.length - 1;
                const txt = w.text.replace(/[:.]$/, "") + (last ? ".»" : "");
                return w.text.toLowerCase().startsWith("bulos")
                  ? <React.Fragment key={i}><span style={{ position: "relative", display: "inline-block", opacity: o }}>{txt}<Circulo t={t} /></span> </React.Fragment>
                  : <span key={i} style={{ opacity: o }}>{txt}{last ? "" : " "}</span>;
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: 760, textAlign: "center", opacity: eL }}>
        <div style={{ display: "inline-block", background: "rgba(12,9,7,.86)", borderLeft: "8px solid #d9a441", padding: "12px 30px 12px", boxShadow: "0 10px 30px rgba(0,0,0,.6)" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "#e0b257", whiteSpace: "nowrap" }}>2 · TEXTO REAL · ABC, 1984</div>
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#e9d3a6", whiteSpace: "nowrap", marginTop: 4 }}>la frase es real; la página es una reconstrucción</div>
        </div>
      </div>
      <Selo t={t} from={715.97} txt="BULOS = MENTIRAS" x={1480} y={640} w={640} h={140} rot={-6} fundo />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(30,20,10,.45) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- 10.8 · o organograma real e o 27 (o mesmo do plano 1.3 da abertura, com o fundo das pesetas) ----------
const CONTA = 727.87;
const Organograma10: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(27 * outC((t - CONTA) / 0.5)), push = 1 + 0.03 * lin(t, 723.85, 730.6), e = outC((t - 723.8) / 0.2);
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("a09-pesetas")} t={t} a={723.85} b={730.6} s0={1.1} s1={1.15} luz={0.26} blur={11} />
      <div style={{ position: "absolute", left: 66, top: 56, padding: 14, background: "#f3eee2", boxShadow: "0 20px 44px rgba(0,0,0,.65)", opacity: e,
        transform: `scale(${push.toFixed(4)}) rotate(-0.6deg)`, transformOrigin: "50% 50%" }}>
        <Img src={staticFile(PUB("arquivo/04-organograma.jpg"))} maxRetries={10} style={{ width: 1050, display: "block" }} />
      </div>
      <div style={{ position: "absolute", left: 1210, top: 80, width: 680, textAlign: "center", fontFamily: COURIER, color: "#f3e8d2", textShadow: SOMBRA, opacity: e }}>
        <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>DOCUMENTO REAL</div>
        <div style={{ fontSize: 32, marginTop: 6 }}>Archivos Nacionales</div>
        <div style={{ fontSize: 32 }}>británicos</div>
      </div>
      {t >= CONTA ? (
        <div style={{ position: "absolute", left: 1210, top: 290, width: 680, textAlign: "center" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 300, lineHeight: 1, color: n === 27 ? "#ffd27a" : "#f6ead2", textShadow: "0 8px 30px rgba(0,0,0,.9)",
            transform: `scale(${(n === 27 ? 1 + 0.08 * Math.sin(Math.PI * clamp((t - CONTA - 0.5) / 0.3)) : 1).toFixed(3)})` }}>{n}</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 64, letterSpacing: 6, color: "#f6ead2", textShadow: SOMBRA, opacity: outC((t - 728.44) / 0.25) }}>ESPÍAS</div>
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 44, color: "#ffb08a", textShadow: SOMBRA, marginTop: 10, opacity: outC((t - 729.05) / 0.25) }}>QUE NO EXISTÍAN</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- 10.12 · a tela final: o mapa bem desfocado, com luz e poeira; áreas livres para os elementos do YouTube ----------
const FIM_VOZ = 753.8;
const VID = { x0: 1010, y0: 300, x1: 1810, y1: 750 }; // o retângulo do vídeo sugerido
const INS = { cx: 480, cy: 520, r: 170 };             // o círculo de inscrição
const MARGEM = 40;
const livre = (x: number, y: number) =>
  (x > VID.x0 - MARGEM && x < VID.x1 + MARGEM && y > VID.y0 - MARGEM && y < VID.y1 + MARGEM) || Math.hypot(x - INS.cx, y - INS.cy) < INS.r + MARGEM;
const Poeira: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {Array.from({ length: 70 }, (_, i) => {
      const per = 14 + 10 * r01(i, 11), f = (((t / per) + r01(i, 12)) % 1 + 1) % 1;
      const x = r01(i, 13) * W + 40 * Math.sin(t * 0.4 + i), y = H + 40 - f * (H + 80), R = 1.5 + 3 * r01(i, 14);
      if (livre(x, y)) return null; // nada desenhado nas áreas dos elementos da tela final
      const o = (0.25 + 0.45 * r01(i, 15)) * Math.sin(Math.PI * f);
      return <div key={i} style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", opacity: o,
        background: "radial-gradient(circle, rgba(255,232,190,.95), rgba(255,232,190,0) 70%)" }} />;
    })}
  </AbsoluteFill>
);
const TelaFinal: React.FC<{ t: number }> = ({ t }) => {
  const eA = outC((t - 748.3) / 0.3) * (1 - lin(t, FIM_VOZ - 0.3, FIM_VOZ));
  return (
    <>
      <Poeira t={t} />
      {t >= 748.3 && t < FIM_VOZ ? (
        <div style={{ position: "absolute", left: VID.x0, width: VID.x1 - VID.x0, top: VID.y0 - 92, textAlign: "center", opacity: eA }}>
          <span style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 52, letterSpacing: 10, color: "#fff6e6", textShadow: "0 6px 26px rgba(0,0,0,.95), 0 3px 0 #2a1a10" }}>ALCATRAZ</span>
        </div>
      ) : null}
      <AbsoluteFill style={{ background: "#000", opacity: lin(t, 765.0, 766.0) }} />
    </>
  );
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });
const V = (id: string, a: number, b: number, n: string, de = 0, vel = 1, extra: Partial<Plano> = {}) => {
  const fim = Math.min(b + 0.1, a + (DUR_CLIP - de) / vel);
  P.push({ id, a, b, fundo: () => <Clip src={CLIP(n)} a={a} b={fim} de={de} vel={vel} />, ...extra });
};

// 676,7–682,75 · «Entonces, ¿cómo engaña un español sin experiencia a los nazis? Primero se vuelve espía de ellos.»: Pujol se apresenta
// ao alemão (c2-02, do cap. 2); a câmera (1,38→1,46) deixa o alemão sentado fora do quadro e fica no Pujol à direita; a pergunta da abertura volta à esquerda
// (677,47–680,6); em «espía» (681,61) a lista começa: «1 ESPÍA»
F("10.1", 676.7, 682.75, { nome: "c2-02-presenta", cam: [kp(676.7, 1000, 330, 1.38, Q), kp(682.8, 1030, 320, 1.46, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(880, 0, 1400, 700, Q - 0.03, 90, 1001, "255,240,215", 0.85), luz(144, 540, Q - 0.02, 200, "rgba(255,190,110,.55)", 0.3, 0.12, 5),
    luzAnda(1150, 60, 1250, 600, 676.7, 682.8, 300, "rgba(255,236,200,.32)", 0.25, 0.12)] },
  { veu: (t) => <AbsoluteFill style={{ opacity: clamp((t - 676.9) / 0.4) }}><Lado lado="e" o={0.6} /></AbsoluteFill>,
    tela: (t) => <>{t >= 677.3 && t < 680.75 ? <div style={{ position: "absolute", left: 70, top: 330, opacity: 1 - lin(t, 680.45, 680.75) }}>
      <Pregunta t={t} w={760} h={190} from={677.47} from2={678.3} l1="¿CÓMO ENGAÑA" l2="A LOS NAZIS?" /></div> : null}<Lista t={t} /></> });
// 682,75–684,55 · «Luego les inventa una red.»: as fichas da abertura, a câmera corre sobre elas; «2 UNA RED» (683,76)
F("10.2", 682.75, 684.55, { nome: "a08-fichas", cam: [kp(682.75, 700, 600, 1.4, Q), kp(684.6, 1050, 560, 1.46, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(900, 0, 1536, 500, Q - 0.03, 50, 1011, "255,236,200", 0.85), luz(200, 200, Q - 0.02, 260, "rgba(255,190,110,.5)", 0.3, 0.12, 8)] },
  { veu: () => <Lado lado="e" o={0.6} />, tela: (t) => <Lista t={t} /> });
// 684,55–686,5 · «Y les hace pagar la cuenta.»: o alemão enche o envelope de pesetas (a09); «3 LA CUENTA» (685,11)
F("10.3", 684.55, 686.5, { nome: "a09-pesetas", cam: [kp(684.55, 820, 560, 1.12, Q), kp(686.55, 840, 590, 1.2, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(1100, 0, 1536, 700, Q - 0.03, 50, 1021, "255,236,200", 0.85)] },
  { veu: () => <Lado lado="e" o={0.6} />, tela: (t) => <Lista t={t} /> });
// 686,5–692,45 · «Pero la versión famosa dice más: que salvó el Día D. Y ahí entran los dos papeles.»: os dois papéis sob a lâmpada
// (a11, da abertura); «¿SALVÓ EL DÍA D?» (689,01) e «2 PAPELES» (691,4), um de cada vez
F("10.4", 686.5, 692.45, { nome: "a11-papeles", cam: [kp(686.5, 860, 610, 1.16, Q), kp(692.5, 740, 640, 1.26, Q, "l")], luzCena: fogoLento(0.035),
  fx: [luz(214, 190, Q - 0.02, 300, "rgba(255,200,120,.7)", 0.4, 0.15, 3), luzAnda(700, 720, 420, 700, 686.6, 692.4, 170, "rgba(255,226,170,.55)", 0.4, 0.1),
    poeira(900, 0, 1400, 520, Q - 0.03, 60, 1031, "255,236,210", 0.85)] },
  { tela: (t) => <>{PapelJ(t, 689.01, 690.8, "¿SALVÓ EL DÍA D?")}{PapelJ(t, 691.3, 692.45, "2 PAPELES")}</> });
// 692,45–703,2 · «El primero: en la misma página donde lo celebra, el servicio secreto británico deja escapar un detalle. Calais era…»:
// o mapa da abertura, a câmera desce ao Canal da Mancha; o cartão «1 · TEXTO REAL · MI5» em «servicio» (695,24); CALAIS acende em
// «Calais» (698,29)
F("10.5", 692.45, 703.2, { nome: "b07b-mapa", cam: [kp(692.45, 640, 520, 1.2, Q), kp(697.6, 700, 420, 1.42, Q), kp(703.25, 712, 405, 1.5, Q, "l")],
  fx: [poeira(400, 100, 1300, 800, Q - 0.03, 130, 1041, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    luzAnda(500, 600, 820, 360, 692.45, 698.3, 420, "rgba(255,236,190,.42)", 0.35, 0.12), calaisFx] },
  { tela: (t) => <CitaMI5 t={t} /> });
// 703,2–717,55 · «El segundo es de 1984… un periódico de Madrid desconfió: "No está muy demostrado que los bulos de Pujol a los alemanes
// alterasen el curso de la guerra." Bulos: mentiras.»: página de jornal por código; a frase real escurece palavra a palavra com a voz,
// o lápis circula «bulos» (711,77); «BULOS = MENTIRAS» carimba em «Bulos:» (715,97)
P.push({ id: "10.6", a: 703.2, b: 717.55, fade: 0.4, fundo: (t) => <Jornal10 t={t} /> });
// 717,55–723,85 · «Quizá el mejor mentiroso de la guerra no le vendió a Hitler una mentira nueva. Le confirmó la que ya tenía.»: o dedo nos
// lábios (a10, da abertura, de 0,2 s a 0,74×: o gesto chega em ≈ 720,5 e fica); sem texto
V("10.7", 717.55, 723.85, "a10-silencio", 0.2, 0.74);
// 723,85–730,2 · «Lo que nadie discute es esto: Alemania pagó, en pesetas, por veintisiete espías que no existían.»: o organograma real; o 27
// conta em «veintisiete» (727,87); «ESPÍAS» (728,44), «QUE NO EXISTÍAN» (729,05)
P.push({ id: "10.8", a: 723.85, b: 730.2, fundo: (t) => <Organograma10 t={t} /> });
// 730,2–734,75 · «Y el hombre que los inventó terminó inventando también su propia muerte.»: a lápide diante do mar (c9-06, do cap. 9),
// em fusão lenta; folhas das palmeiras, brilho do sol no mar, névoa baixa; empurrão lento até a pedra; sem texto
{
  const n = "c9-06-lapida";
  F("10.9", 730.2, 734.75, { nome: n, cam: [kp(729.8, 850, 470, 1.05, Q), kp(734.8, 790, 480, 1.14, Q, "l")],
    fx: [ch(n, "chc10a", 120, 120, 620, 380, 4, 0.5), ch(n, "chc10b", 1080, 300, 900, 160, 3, 0.35),
      luz(1430, 330, Q - 0.02, 260, "rgba(255,226,170,.6)", 0.35, 0.15, 6), nevoa(1100, 360, Q - 0.02, 900, 90, 10, 0.18, 3, "245,232,210"),
      poeira(500, 100, 1536, 700, Q - 0.03, 60, 1051, "255,240,210", 0.7), lapidaFx] },
    { fade: 0.8 });
}
// 734,75–741,85 · «Ahora dime tú: ¿Garbo engañó a Hitler, o le dijo exactamente lo que quería oír? Escríbelo en los comentarios.»: Pujol
// escreve à noite (c7-02, do cap. 7), escurecido; a pergunta embaixo, sobre a mesa, nunca no rosto: l1 em «¿Garbo» (736,14), l2 em «o» (737,52)
F("10.10", 734.75, 741.85, { nome: "c7-02-mensaje", cam: [kp(734.75, 768, 470, 1.04, Q), kp(741.9, 790, 440, 1.12, Q, "l")], luzCena: fogoLento(0.03),
  fx: [luz(1230, 560, Q - 0.02, 240, "rgba(255,200,120,.6)", 0.35, 0.12, 4), poeira(1050, 300, 1536, 800, Q - 0.03, 50, 1061, "255,236,200", 0.6)] },
  { veu: (t) => <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(4,4,8,.42) 0%, rgba(4,4,8,.5) 45%, rgba(4,4,8,.82) 80%)`, opacity: clamp((t - 734.75) / 0.6) }} />,
    tela: (t) => (t >= 736.0 ? <div style={{ position: "absolute", left: 0, width: W, top: 620, display: "flex", justifyContent: "center", opacity: 1 - lin(t, 741.5, 741.85) }}>
      <Pregunta t={t} w={1600} h={160} from={736.14} from2={737.52} l1="¿LO ENGAÑÓ…" l2="O LE DIJO LO QUE QUERÍA OÍR?" /></div> : null) });
// 741,85–746,6 · «Y si conoces a alguien al que le encantan las historias de espías, mándale este video.»: ele se afasta na chuva de Lisboa
// (b09, da abertura, de 1,2 s a 0,78×); sem texto
V("10.11", 741.85, 746.6, "b09-solo", 1.2, 0.78);
// 746,6–766,0 · «Y si te gustan los engaños, mira el de Alcatraz… Esa historia está aquí.» e a tela final: o mapa bem desfocado com luz que
// anda e poeira (fora das áreas livres); «ALCATRAZ» pequeno sobre o retângulo do vídeo (748,3–753,8); depois só o fundo; escurece em 765–766
P.push({ id: "10.12", a: 746.6, b: FIM_CAP10, fade: 0.5, fundo: (t) => (
  <AbsoluteFill style={{ filter: "blur(16px) brightness(0.62) saturate(0.95)" }}>
    <Foto nome={IMG("b07b-mapa")} plano={Q} inteira t={t} cam={[kp(746.3, 640, 470, 1.15, Q), kp(766.0, 760, 520, 1.3, Q, "l")]} luzCena={fogoLento(0.04)}
      fx={[luzAnda(300, 300, 1200, 700, 746.6, 766.0, 520, "rgba(255,220,160,.5)", 0.4, 0.15)]} />
  </AbsoluteFill>
), tela: (t) => <TelaFinal t={t} /> });
export const PLANOS_CAP10 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap10: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP10 || t >= FIM_CAP10) return null;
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
    </AbsoluteFill>
  );
};
