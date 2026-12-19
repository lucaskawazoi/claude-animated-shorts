// ECR3 «Garbo» · o LONGO REALISTA · capítulo 5 «la cuenta», 292,5–384,9 s no tempo do filme (EdtEcr3lFilme).
// Pedido: H/MONTADOR-longo02.md § Capítulo 5; entrega: H/MONTAGEM-cap5.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// A receita é a do abertura.tsx (Plano/F/V/PlanoView, o motor da foto e os efeitos IMPORTADOS do ../ecl1/cap45); os helpers privados
// de lá (Letreiro, Selo, svgFx, o estilo do mapa) estão COPIADOS aqui, como no cap4.tsx, para não mexer no arquivo dos outros montadores.
// A estrela é o caminho do dinheiro, por código e numerado: 1 pesetas em Madri (no mapa), 2 libras do frutero a Wills (na loja),
// 3 de Wills a Garbo (na rua); o mapa volta com os três passos juntos e o dinheiro alemão barrado na fronteira.
// Peças: 5 fotos novas (public/edt/ecr3l/c5-*.jpg), o clipe c5-k-convoy (inteiro e de novo, mais perto), e da abertura/cap4:
// a09-pesetas, b07b-mapa, a11-papeles (desfocado), a06-pujol-escribe (clipe, outro trecho), c4-01-escriben, a03-oficina-madrid.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { CINZEL, FELL } from "../ecl1/filme";
import { Borrado, COURIER, Clip, Foto, PlanoView, camDe, fumo, kp, luz, nevoa, nome, poeira, proj, r01, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import PAL from "./palavras-filme.json";

export const INICIO_CAP5 = 292.5;
export const FIM_CAP5 = 384.9;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`;
const CLIP = (n: string) => `../ecr3l/clips/${n}`;
const PUB = (n: string) => `edt/ecr3l/${n}`;
const DUR_CLIP = 5.02;
const SOMBRA = "0 3px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9)";
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);
type Word = { text: string; start: number; end: number };
const PALAVRAS = PAL as Word[];

// ---------- helpers copiados do abertura.tsx / cap4.tsx ----------
const LETREIROS: { txt: string; de: number; ate: number }[] = [
  { txt: "NOVIEMBRE DE 1942", de: 358.34, ate: 362.6 },
  { txt: "NORTE DE ÁFRICA", de: 366.42, ate: 367.95 },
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
const Selo: React.FC<{ t: number; from: number; txt: string; x: number; y: number; w: number; h?: number; rot?: number }> = ({ t, from, txt, x, y, w, h = w * 0.34, rot = -8 }) =>
  t < from ? null : (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 }}>
      <div style={{ position: "absolute", inset: `${h * 0.08}px ${w * 0.04}px`, background: "rgba(239,229,207,.85)", transform: `rotate(${rot}deg)`, borderRadius: 6 }} />
      <div style={{ position: "relative", isolation: "isolate" }}><Stamp txt={txt} from={from} rot={rot} w={w} h={h} /></div>
    </div>
  );
// o papel de palavra do ../ecl1/cap7, copiado com nowrap (o original quebra a frase longa em duas linhas e sai do centro)
const Papel: React.FC<{ t: number; from: number; txt: string; x: number }> = ({ t, from, txt, x }) => {
  const e = outC((t - from) / 0.25);
  return t < from ? null : (
    <div style={{ position: "absolute", left: x, top: 70, transform: `translateX(-50%) translateY(${(1 - e) * -24}px) rotate(-2deg)`, opacity: e, background: "#f3eee2",
      padding: "8px 22px 6px", boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#2a2018", whiteSpace: "nowrap" }}>{txt}</div>
  );
};
// uma peça de tela presa a um ponto da foto (anda com a câmera)
const ancora = (px: number, py: number, draw: (t: number) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const p = proj(c, px, py, Q - 0.02);
  return <div style={{ position: "absolute", left: p.x, top: p.y }}>{draw(t)}</div>;
} });
// garoa por código numa região da foto (px da foto)
const garoa = (x0: number, y0: number, x1: number, y1: number, n: number, s: number, o = 0.32): Fx => svgFx((t, P, k) => (
  <g stroke="rgb(222,228,236)" strokeWidth={1.5 * k} strokeLinecap="round" opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const per = 0.42 + 0.3 * r01(i, s), f = (((t / per) + r01(i, s + 1)) % 1 + 1) % 1;
      const x = x0 + r01(i, s + 2) * (x1 - x0) + f * 14, y = y0 + f * (y1 - y0), L = 16 + 16 * r01(i, s + 3);
      const [ax, ay] = P(x, y), [bx, by] = P(x + 3, y + L);
      return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} />;
    })}
  </g>
));

// ---------- o passo numerado do caminho do dinheiro (o mesmo cartão no mapa e nas fotos) ----------
const Passo: React.FC<{ t: number; n: number; l1: string; l2?: string; de: number; de2?: number; ate?: number; x: number; y: number; oro?: boolean; fs?: number }> =
  ({ t, n, l1, l2, de, de2, ate, x, y, oro, fs = 44 }) => {
    if (t < de || (ate !== undefined && t >= ate)) return null;
    const e = outC((t - de) / 0.25), s = ate !== undefined ? 1 - lin(t, ate - 0.25, ate) : 1, e2 = de2 === undefined ? 1 : outC((t - de2) / 0.25);
    return (
      <div style={{ position: "absolute", left: x, top: y, opacity: e * s, transform: `translateY(${(1 - e) * -22}px) rotate(-1deg)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: oro ? "#f6dfa2" : "#f3eee2", padding: "12px 28px 12px 14px",
          boxShadow: oro ? "0 0 0 5px #b3261e, 0 12px 30px rgba(0,0,0,.7)" : "0 12px 30px rgba(0,0,0,.65)" }}>
          <div style={{ width: fs * 1.6, height: fs * 1.6, borderRadius: "50%", background: "#b3261e", color: "#f6ecd4", display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: CINZEL, fontWeight: 900, fontSize: fs * 1.1, flex: "none" }}>{n}</div>
          <div>
            <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: fs, color: "#2a2018", whiteSpace: "nowrap" }}>{l1}</div>
            {l2 ? <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: fs * 0.74, color: "#4a3d30", whiteSpace: "nowrap", marginTop: 2, opacity: e2 }}>{l2}</div> : null}
          </div>
        </div>
      </div>
    );
  };

// ---------- o mapa (b07b): Madri e Londres em px da foto 1536×1024 (Madri conferido no abertura; Londres num recorte do mapa) ----------
const MAD: [number, number] = [560, 778], LON: [number, number] = [782, 328];
const NOME: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 44, paintOrder: "stroke" };
const ponto = (x: number, y: number, e: number, k: string, cor = "#b3261e") => (
  <g key={k} opacity={e}><circle cx={x} cy={y} r={20 * e} fill="rgba(200,40,30,.25)" /><circle cx={x} cy={y} r={10} fill={cor} stroke="#f6ecd4" strokeWidth={3} /></g>
);
const moeda = (x: number, y: number, e: number, txt: string, k: string, ouro: boolean, pulso = 1) => (
  <g key={k} opacity={clamp(e * 2)} transform={`translate(${x} ${y}) scale(${((0.4 + 0.6 * e) * pulso).toFixed(3)})`}>
    {[3, 2, 1].map((i) => <ellipse key={i} cx={0} cy={i * 9} rx={40} ry={14} fill={ouro ? "#a8781e" : "#8d8a82"} stroke="#3a2a10" strokeWidth={2} />)}
    <circle cx={0} cy={-8} r={40} fill={ouro ? "#e3b04b" : "#cfcbc0"} stroke="#3a2a10" strokeWidth={3} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,.6))" }} />
    <circle cx={0} cy={-8} r={31} fill="none" stroke={ouro ? "#8a5f14" : "#76726a"} strokeWidth={2} />
    <text x={0} y={txt.length > 1 ? 2 : 6} textAnchor="middle" style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: txt.length > 1 ? 24 : 40 }} fill={ouro ? "#5a3b08" : "#3e3b35"}>{txt}</text>
  </g>
);
// 5.3: o passo 1 (as pesetas ficam em Madri, «a nombre del frutero»)
const mapa1 = svgFx((t, P) => {
  const [mx, my] = P(MAD[0], MAD[1]);
  const eP = outC((t - 306.39) / 0.25), eM = outC((t - 306.87) / 0.3), eN = outC((t - 307.57) / 0.25);
  return <>
    {ponto(mx, my, eP, "mad")}
    {t >= 307.57 ? <text x={mx - 26} y={my + 16} textAnchor="end" opacity={eN} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>MADRID</text> : null}
    {t >= 306.87 ? moeda(mx + 70, my - 18, eM, "PTS", "m", false) : null}
  </>;
});
// 5.6: os três passos juntos; o dinheiro alemão tenta sair de Madri e é barrado na fronteira; em Londres, Garbo cobra
const BARRA = 0.27; // fração do caminho Madri→Londres onde a seta para (o norte da Espanha)
const mapa3 = svgFx((t, P) => {
  const [mx, my] = P(MAD[0], MAD[1]), [lx, ly] = P(LON[0], LON[1]);
  const u = sst((t - 322.06) / 0.7) * BARRA, ex = mx + (lx - mx) * u, ey = my + (ly - my) * u;
  const x = outC((t - 322.84) / 0.2), apaga = 1 - 0.55 * sst((t - 323.3) / 0.4);
  const eL = outC((t - 325.22) / 0.25), eG = outC((t - 325.89) / 0.25), pul = t >= 326.31 ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - 326.31) / 0.35)) : 1;
  const xx = mx + (lx - mx) * BARRA, xy = my + (ly - my) * BARRA;
  return <>
    {ponto(mx, my, 1, "mad")}
    <text x={mx - 26} y={my + 16} textAnchor="end" style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>MADRID</text>
    {moeda(mx + 70, my - 18, 1, "PTS", "m", false)}
    {t >= 322.06 ? <line x1={mx} y1={my} x2={ex} y2={ey} stroke="#b3261e" strokeWidth={7} strokeLinecap="round" strokeDasharray="20 13" opacity={apaga} /> : null}
    {t >= 322.84 ? <g transform={`translate(${xx} ${xy}) scale(${(1.6 - 0.6 * x).toFixed(3)})`} opacity={x}>
      <line x1={-30} y1={-30} x2={30} y2={30} stroke="#e3241a" strokeWidth={12} strokeLinecap="round" />
      <line x1={30} y1={-30} x2={-30} y2={30} stroke="#e3241a" strokeWidth={12} strokeLinecap="round" />
    </g> : null}
    {t >= 325.22 ? ponto(lx, ly, eL, "lon", t >= 325.89 ? "#e3b04b" : "#b3261e") : null}
    {t >= 325.22 ? <text x={lx - 26} y={ly + 16} textAnchor="end" opacity={eL} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>LONDRES</text> : null}
    {t >= 325.89 ? moeda(lx + 72, ly - 22, eG, "£", "l", true, pul) : null}
    {t >= 325.89 ? <text x={lx + 128} y={ly + 2} opacity={eG} style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 52, letterSpacing: 4, paintOrder: "stroke" }}
      fill="#ffd27a" stroke="#120c06" strokeWidth={9}>GARBO</text> : null}
  </>;
});
// o mergulho em Londres (5.3 → 5.4): a câmera entra no ponto de Londres e a loja nasce dele
const CAM53 = [kp(303.45, 870, 560, 1.06, Q), kp(309.8, 830, 590, 1.14, Q, "l")];
const LON_TELA = (() => { const p = proj(camDe(CAM53, 309.2), LON[0], LON[1], Q); return { x: p.x, y: p.y }; })();
const naLondres = (t: number): React.CSSProperties => {
  if (t < 308.85) return {};
  const u = sst((t - 308.85) / 0.8);
  return { transform: `scale(${(1 + 2.4 * u).toFixed(4)})`, transformOrigin: `${LON_TELA.x.toFixed(0)}px ${LON_TELA.y.toFixed(0)}px`, filter: `blur(${(6 * u).toFixed(2)}px)` };
};
const daLondres = (t: number): React.CSSProperties => {
  if (t >= 309.7) return {};
  const u = sst((t - 309.2) / 0.5);
  return { transform: `scale(${(0.22 + 0.78 * u).toFixed(4)})`, transformOrigin: `${LON_TELA.x.toFixed(0)}px ${LON_TELA.y.toFixed(0)}px` };
};

// ---------- 5.7 · a conta: o papel a Churchill, depois o total de Nigel West e a barra metade Pujol / resto MI5 ----------
const num = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, "0")}` : `${n}`);
const PARTE_PUJOL = 17554 / 31000; // «algo más de la mitad»
const Cuenta: React.FC<{ t: number }> = ({ t }) => {
  const eA = outC((t - 327.3) / 0.3) * (1 - lin(t, 330.5, 330.8));
  const e1 = outC((t - 327.6) / 0.3), e2 = outC((t - 328.53) / 0.3);
  const eW = outC((t - 331.58) / 0.3), eN = outC((t - 333.54) / 0.2), cont = Math.round(30 * sst((t - 333.54) / 1.1)) * 1000;
  const bateN = t >= 334.71 ? 1 + 0.06 * Math.sin(Math.PI * clamp((t - 334.71) / 0.3)) : 1;
  const eB = outC((t - 335.63) / 0.25), uP = sst((t - 335.75) / 0.85) * PARTE_PUJOL, eP = outC((t - 336.8) / 0.2);
  const uR = sst((t - 337.61) / 0.75) * (1 - PARTE_PUJOL), eR = outC((t - 338.42) / 0.2), sai = 1 - lin(t, 339.3, 339.55);
  const BW = 1200, BH = 92;
  return (
    <AbsoluteFill style={{ background: "#0d0906" }}>
      <Borrado src={PUB("a11-papeles")} t={t} a={327.2} b={339.6} s0={1.1} s1={1.18} luz={0.3} blur={11} />
      {eA > 0 ? (
        <div style={{ position: "absolute", left: W / 2, top: 190, transform: `translateX(-50%) translateY(${(1 - eA) * 40}px) rotate(-0.8deg)`, opacity: eA,
          background: "#f3eee2", padding: "34px 70px 40px", boxShadow: "0 24px 60px rgba(0,0,0,.7)", textAlign: "center" }}>
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 40, letterSpacing: 2, color: "#2a2018", whiteSpace: "nowrap" }}>DOCUMENTO REAL · INFORME A CHURCHILL</div>
          <div style={{ height: 3, background: "#3a3127", margin: "18px 0 26px" }} />
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 96, color: "#3e3b35", opacity: e1, whiteSpace: "nowrap", lineHeight: 1.1 }}>225.000 PESETAS</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 96, color: "#8a5f14", opacity: e2, whiteSpace: "nowrap", lineHeight: 1.1, marginTop: 10,
            transform: `translateX(${(1 - e2) * -30}px)` }}>→ 2.373 LIBRAS</div>
        </div>
      ) : null}
      {t >= 331.58 ? (
        <div style={{ position: "absolute", left: 0, width: W, top: 120, textAlign: "center", opacity: sai }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 800, fontSize: 44, letterSpacing: 5, color: "#e0b257", textShadow: SOMBRA, opacity: eW }}>SEGÚN NIGEL WEST</div>
          {t >= 333.54 ? <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 190, lineHeight: 1.1, color: "#f6ead2", textShadow: "0 8px 30px rgba(0,0,0,.9)", opacity: eN,
            transform: `scale(${bateN.toFixed(3)})`, marginTop: 10 }}>+ DE {num(cont)} £</div> : null}
          {t >= 335.63 ? (
            <div style={{ position: "relative", width: BW, height: BH, margin: "50px auto 0", opacity: eB, background: "rgba(20,14,8,.75)", boxShadow: "0 0 0 4px #e9d3a6, 0 16px 40px rgba(0,0,0,.7)" }}>
              <div style={{ position: "absolute", left: 0, top: 0, height: BH, width: BW * uP, background: "linear-gradient(180deg, #f0c565, #c7922c)" }} />
              <div style={{ position: "absolute", left: BW * PARTE_PUJOL, top: 0, height: BH, width: BW * uR, background: "linear-gradient(180deg, #8b98a6, #5b6672)" }} />
              <div style={{ position: "absolute", left: 0, width: BW * PARTE_PUJOL, top: 0, height: BH, lineHeight: `${BH}px`, fontFamily: CINZEL, fontWeight: 900, fontSize: 54,
                letterSpacing: 4, color: "#2a1d0a", opacity: eP }}>PUJOL</div>
              <div style={{ position: "absolute", left: BW * PARTE_PUJOL, width: BW * (1 - PARTE_PUJOL), top: 0, height: BH, lineHeight: `${BH}px`, fontFamily: CINZEL, fontWeight: 900,
                fontSize: 54, letterSpacing: 4, color: "#f3eee2", opacity: eR }}>MI5</div>
            </div>
          ) : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- 5.14 · a resposta alemã, palavra a palavra no tempo da voz, no lado sem rosto ----------
const RESP = PALAVRAS.filter((w) => w.start >= 379.0 && w.start < 383.6);
const Respuesta: React.FC<{ t: number }> = ({ t }) => {
  if (t < 378.0) return null;
  const e = outC((t - 378.0) / 0.3);
  return (
    <div style={{ position: "absolute", left: 1100, top: 150, width: 770, opacity: e, background: "rgba(12,9,7,.84)", borderLeft: "8px solid #d9a441",
      padding: "30px 36px 28px", boxShadow: "0 14px 40px rgba(0,0,0,.65)" }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: 32, letterSpacing: 2, color: "#e9d3a6", whiteSpace: "nowrap", marginBottom: 18 }}>TEXTO REAL · RESPUESTA ALEMANA</div>
      <div style={{ fontFamily: FELL, fontStyle: "italic", fontSize: 54, lineHeight: 1.26, color: "#f4e6c8" }}>
        <span style={{ opacity: RESP.length && t >= RESP[0].start - 0.05 ? 1 : 0 }}>“</span>
        {RESP.map((w, i) => (
          <span key={i} style={{ opacity: outC((t - w.start + 0.04) / 0.14) }}>{w.text}{i === RESP.length - 1 ? "”" : " "}</span>
        ))}
      </div>
    </div>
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

// 292,5–296,3 · «¿Y quién pagaba los gastos de veintisiete espías? Alemania.»: o alemão enche o envelope de pesetas (a09 da abertura, com o rosto
// inteiro e as notas embaixo); fumaça do cinzeiro, poeira na luz da janela, a lâmpada pulsa
{
  const n = "a09-pesetas";
  F("5.1", 292.5, 296.3, { nome: n, cam: [kp(292.5, 760, 390, 1.04, Q), kp(296.4, 850, 345, 1.2, Q, "l")], luzCena: fogoLento(0.025),
    fx: [fumo(1250, 860, Q - 0.02, 300, 32, 0.5, 7, "226,222,216", 4.5), poeira(1100, 0, 1536, 700, Q - 0.03, 60, 501, "255,236,200", 0.85),
      luz(130, 600, Q - 0.02, 230, "rgba(255,200,120,.55)", 0.32, 0.12, 5), luz(1360, 300, Q - 0.04, 360, "rgba(255,236,200,.3)", 0.2, 0.15, 9)] });
}
// 296,3–303,45 · «En Londres vivía un comerciante español de fruta. Quería mandar su dinero a España…»: o frutero conta moedas na loja;
// poeira no feixe da janela, a lâmpada pulsa; «UN FRUTERO ESPAÑOL · LONDRES» junto dele, à esquerda sobre as laranjas (longe da legenda queimada)
{
  const n = "c5-01-frutero";
  F("5.2", 296.3, 303.45, { nome: n, cam: [kp(296.3, 770, 480, 1.04, Q), kp(303.5, 760, 440, 1.16, Q, "l")], luzCena: fogoLento(0.03),
    fx: [poeira(700, 0, 1350, 620, Q - 0.03, 110, 503, "255,240,215", 0.9), luz(130, 150, Q - 0.02, 230, "rgba(255,200,120,.65)", 0.38, 0.14, 2),
      luz(1400, 250, Q - 0.04, 380, "rgba(225,232,245,.35)", 0.22, 0.15, 6), nevoa(1100, 380, Q - 0.03, 700, 300, 14, 0.12, 4, "240,236,226")] },
    { tela: (t) => nome(t, "UN FRUTERO ESPAÑOL", "LONDRES", 296.47, 470, 560, 303.3, 140) });
}
// 303,45–309,45 · «Los alemanes quieren pagarle a su espía. Entonces depositan pesetas en Madrid, a nombre del frutero.»: o mapa;
// MADRID acende em «depositan», a pilha de pesetas em «pesetas», o passo 1 ao lado; no fim a câmera mergulha em Londres (308,85–309,7)
F("5.3", 303.45, 309.45, { nome: "b07b-mapa", cam: CAM53,
  fx: [poeira(300, 200, 1300, 1000, Q - 0.03, 130, 505, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2), mapa1] },
  { estilo: naLondres, tela: (t) => <Passo t={t} n={1} l1="PESETAS EN MADRID" l2="a nombre del frutero" de={306.39} de2={308.12} x={700} y={700} /> });
// 309,45–314,35 · «A cambio, el frutero entrega lo mismo en libras, en Londres, a un tal señor Wills.»: na porta da loja, o frutero
// entrega o envelope a Wills (chapéu-coco); garoa na rua; o passo 2 no vão entre os dois
{
  const n = "c5-02-wills-frutero";
  F("5.4", 309.45, 314.35, { nome: n, cam: [kp(309.45, 760, 430, 1.04, Q), kp(314.4, 745, 470, 1.12, Q, "l")], luzCena: fogoLento(0.02),
    fx: [garoa(1150, 0, 1536, 1024, 70, 511, 0.3), nevoa(1380, 500, Q - 0.03, 500, 500, 10, 0.16, 3, "214,220,228"),
      luz(70, 70, Q - 0.02, 200, "rgba(255,200,120,.55)", 0.32, 0.12, 4), poeira(0, 0, 700, 600, Q - 0.03, 60, 513, "255,236,200", 0.8)] },
    { fade: 0.5, estilo: daLondres, tela: (t) => <Passo t={t} n={2} l1="LIBRAS EN LONDRES" l2="del frutero al señor Wills" de={311.18} de2={312.88} x={600} y={96} /> });
}
// 314,35–320,85 · «El señor Wills le pasa las libras a Garbo. Y el señor Wills era un oficial del servicio secreto británico.»: na rua
// molhada, Wills passa o envelope a Pujol (calvo no alto); passo 3 no vão em «pasa»; a câmera vai a Wills e, em «servicio secreto»,
// «SEÑOR WILLS = OFICIAL DEL MI5» junto da cabeça dele
{
  const n = "c5-03-wills-garbo";
  F("5.5", 314.35, 320.85, { nome: n, cam: [kp(314.35, 800, 470, 1.04, Q), kp(317.3, 790, 470, 1.07, Q), kp(320.9, 720, 400, 1.14, Q, "l")], luzCena: fogoLento(0.015),
    fx: [garoa(0, 0, 1536, 1024, 110, 515, 0.26), nevoa(700, 420, Q - 0.03, 900, 400, 12, 0.14, 6, "210,216,224"),
      ancora(525, 205, (t) => (t >= 318.93 ? (
        <div style={{ opacity: outC((t - 318.93) / 0.25), transform: `translateY(${(1 - outC((t - 318.93) / 0.25)) * -16}px) rotate(-1.5deg)`, background: "#f3eee2",
          padding: "10px 24px 10px", boxShadow: "0 0 0 5px #b3261e, 0 12px 30px rgba(0,0,0,.7)" }}>
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 44, color: "#2a2018", whiteSpace: "nowrap" }}>SEÑOR WILLS</div>
          <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 40, color: "#b3261e", whiteSpace: "nowrap" }}>= OFICIAL DEL MI5</div>
        </div>
      ) : null))] },
    { tela: (t) => <Passo t={t} n={3} l1="DE WILLS A GARBO" de={315.53} ate={317.35} x={720} y={150} /> });
}
// 320,85–327,2 · «O sea: el dinero alemán nunca sale de España. Y aun así, en Londres, Garbo cobra.»: o mapa de novo com os três passos
// à direita; a seta das pesetas sai de Madri em «alemán» e é barrada em «sale»; Londres acende em «Londres» e a moeda de libra com
// GARBO em «Garbo» (o passo 3 fica dourado)
F("5.6", 320.85, 327.2, { nome: "b07b-mapa", cam: [kp(320.85, 850, 545, 1.08, Q), kp(327.25, 845, 560, 1.15, Q, "l")],
  fx: [poeira(300, 200, 1300, 1000, Q - 0.03, 130, 507, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    mapa3] },
  { tela: (t) => <>
    <Passo t={t} n={1} l1="PESETAS EN MADRID" de={320.95} x={1230} y={300} fs={38} />
    <Passo t={t} n={2} l1="LIBRAS: FRUTERO → WILLS" de={321.1} x={1230} y={430} fs={38} />
    <Passo t={t} n={3} l1="DE WILLS A GARBO" de={321.25} x={1230} y={560} fs={38} oro={t >= 325.89} />
  </> });
// 327,2–339,55 · «Los informes que recibía Churchill lo confirman. En total, según el historiador Nigel West, más de treinta mil libras.
// Algo más de la mitad, para Pujol. El resto, para los británicos.»: cartão por código sobre a11-papeles desfocado
P.push({ id: "5.7", a: 327.2, b: 339.55, fundo: (t) => <Cuenta t={t} /> });
// 339,55–343,25 · «Alemania estaba pagando la mentira que se usaría contra ella.»: Pujol escreve, sorrindo (o clipe da abertura, outro
// trecho: de 2,4 s a 0,65×); sem texto
V("5.8", 339.55, 343.25, "a06-pujol-escribe", 2.4, 0.65);
// 343,25–352,0 · «¿Y por qué nunca lo descubrieron? Según los británicos, cada espía alemán… terminaba preso, muerto, o trabajando para
// los británicos.»: o interrogatório; fumaça do cinzeiro, poeira no feixe da janela, a lâmpada pulsa; PRESO, MUERTO, O TRABAJANDO… um por vez
{
  const n = "c5-04-preso";
  const fx = [fumo(628, 668, Q - 0.02, 260, 26, 0.5, 3, "226,222,216", 4.4), poeira(850, 0, 1500, 760, Q - 0.03, 120, 517, "255,240,220", 0.9),
    luz(474, 470, Q - 0.02, 240, "rgba(255,205,130,.6)", 0.36, 0.14, 3), luz(670, 60, Q - 0.03, 160, "rgba(255,215,150,.6)", 0.35, 0.12, 8),
    nevoa(1250, 300, Q - 0.04, 500, 500, 10, 0.14, 7, "235,232,224")];
  F("5.9", 343.25, 352.0, { nome: n, cam: [kp(343.25, 800, 480, 1.04, Q), kp(348.85, 730, 440, 1.18, Q), kp(352.05, 715, 410, 1.3, Q, "l")], luzCena: fogoLento(0.03), fx },
    { tela: (t) => <>
      {t >= 348.9 && t < 349.38 ? <Papel t={t} from={348.9} txt="PRESO" x={W / 2} /> : null}
      {t >= 349.38 && t < 350.13 ? <Papel t={t} from={349.38} txt="MUERTO" x={W / 2} /> : null}
      {t >= 350.13 && t < 351.9 ? <Papel t={t} from={350.13} txt="O TRABAJANDO PARA LOS BRITÁNICOS" x={W / 2} /> : null}
    </> });
  // 352,0–356,1 · «Si los alemanes comparaban a Garbo con otro espía, ese otro también mentía.»: corte seco para perto do preso
  F("5.9b", 352.0, 356.1, { nome: n, cam: [kp(352.0, 760, 375, 1.4, Q), kp(356.15, 690, 350, 1.56, Q, "l")], luzCena: fogoLento(0.03), fx });
}
// 356,1–358,2 · «Y Garbo les daba aciertos.»: Garbo e Harris à máquina (c4-01 do cap4, mais perto de Pujol e da máquina); vapor da xícara
{
  const n = "c4-01-escriben";
  F("5.10", 356.1, 358.2, { nome: n, cam: [kp(356.1, 620, 520, 1.16, Q), kp(358.25, 610, 545, 1.24, Q, "l")], luzCena: fogoLento(0.03),
    fx: [fumo(345, 815, Q - 0.02, 170, 24, 0.45, 2, "240,236,230", 4.5), poeira(0, 250, 760, 820, Q - 0.03, 80, 519, "255,236,200", 0.85),
      luz(110, 380, Q - 0.02, 260, "rgba(255,200,120,.6)", 0.35, 0.12, 4)] });
}
// 358,2–363,2 · «En 1942 avisa que un convoy aliado, pintado con los colores del Mediterráneo, salió de puerto.»: o clipe inteiro
// (navios saindo em fila, gaivotas); «NOVIEMBRE DE 1942» no letreiro
V("5.11", 358.2, 363.2, "c5-k-convoy", 0, 1);
// 363,2–368,45 · «O sea: van a desembarcar en África. Es verdad.»: o mesmo clipe de novo, mais devagar e mais perto do navio da frente;
// «NORTE DE ÁFRICA» no letreiro em «África»
P.push({ id: "5.12", a: 363.2, b: 368.45, fundo: (t) => (
  <Clip src={CLIP("c5-k-convoy")} a={363.2} b={368.55} de={0.4} vel={0.85}
    estilo={{ transform: `scale(${(1.28 + 0.08 * lin(t, 363.2, 368.5)).toFixed(4)})`, transformOrigin: "720px 640px" }} />
) });
// 368,45–377,75 · «Pero los ingleses retrasan esa carta a propósito. Llega a Madrid cuando las tropas ya desembarcaron…»: o correio do
// MI5, o funcionário guarda a carta no escaninho; poeira nos feixes das janelas; «RETENIDA POR EL MI5» em «retrasan» (369,43)
{
  const n = "c5-05-carta";
  F("5.13", 368.45, 377.75, { nome: n, cam: [kp(368.45, 740, 480, 1.04, Q), kp(372.0, 640, 465, 1.18, Q), kp(377.8, 690, 500, 1.32, Q, "l")], luzCena: fogoLento(0.025),
    fx: [poeira(950, 0, 1536, 800, Q - 0.03, 150, 521, "255,240,220", 0.9), luz(474, 312, Q - 0.02, 200, "rgba(255,205,130,.55)", 0.34, 0.12, 5),
      luz(860, 102, Q - 0.03, 160, "rgba(255,215,150,.5)", 0.3, 0.12, 9), nevoa(1250, 350, Q - 0.04, 700, 600, 12, 0.14, 3, "240,236,226")] },
    { tela: (t) => <Selo t={t} from={369.43} txt="RETENIDA POR EL MI5" x={560} y={780} w={1000} h={140} rot={-6} /> });
}
// 377,75–384,9 · «Los alemanes contestan: "Lamentamos que hayan llegado demasiado tarde, pero sus últimos informes fueron magníficos."»:
// o oficial alemão em Madri (a03 da abertura, mais perto, à esquerda); a frase real palavra a palavra no cartão à direita
{
  const n = "a03-oficina-madrid";
  F("5.14", 377.75, 384.9, { nome: n, cam: [kp(377.75, 880, 470, 1.12, Q), kp(384.95, 905, 450, 1.2, Q, "l")], luzCena: fogoLento(0.025),
    fx: [fumo(1168, 770, Q - 0.02, 300, 34, 0.55, 3, "226,222,216", 4.2), poeira(880, 60, 1500, 760, Q - 0.03, 70, 523, "255,236,200", 0.85),
      luz(140, 470, Q - 0.02, 190, "rgba(255,190,110,.6)", 0.35, 0.12, 5)] },
    { tela: (t) => <Respuesta t={t} /> });
}
export const PLANOS_CAP5 = P;

// ---------- o capítulo no tempo do filme (só dentro da janela, fundo opaco) ----------
export const FilmeCap5: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP5 || t >= FIM_CAP5) return null;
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
