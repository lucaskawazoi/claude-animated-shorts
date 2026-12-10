// Capítulo 9 do roteiro v2 (412,38 → 456,65), «el nombre», primeira parte. Alcatraz: o Conde é o preso 300; na mesma ilha,
// o 85 é Al Capone (cada um na sua cela, sem encontro). 1.200 pedidos de médico, os guardas riem, «No fingía»; morre em 1947
// num hospital de prisão do Missouri; segredo de dois anos até o irmão contar num julgamento. A pista paga: «¿Te acuerdas?
// Ni un periódico» traz de volta o MESMO jornal em branco do capítulo 4 (LE JOURNAL · 1925, colunas vazias), que vai para o
// arquivo, onde nenhum jornal americano fala da torre; o livro de 1961 do outro agente; e «tal vez no la vendió ni
// una»: os carimbos «VENDIDA» caem da torre. Termina na lente de uma lupa que é o arquivo (cen-arquivo-cidade, capítulo 10).
// Trocas de cenário sem corte: janela acesa (ilha → corredor), barra da cela que cruza a lente, papel que cobre a lente,
// cortina do hospital, o jornal que cobre a lente, a ilustração do livro (arquivo → café) e a lente da lupa (café → cap. 10).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, P, T, YELLOW, LABEL, clamp, mergulho, outC, portal } from "./kit";
import { asp, PX, Wp, plate, pt, Pg, H, useNow, lin, figura, nitido, FONT, DS_CAFE, Stamp, STAMPL, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";
import { JornalEmBranco as Jornal } from "./capv4"; // o MESMO jornal em branco da pista plantada no capítulo 4

const A = 412.38, T1 = 413.85, T2 = 415.95, T3 = 419.45, T4 = 424.25, T5 = 426.4, T6 = 427.75, T7 = 433.45, T8 = 437.6, T9 = 450.62, B = 456.65;
const PERIODICO = 437.24, NI_UNA = 455.73, OCHENTA = 416.82; // impactos (começo exato da palavra em palavras-v2.json)

// ---------- camada presa à tela: passa rente à lente (barra, papel, cortina, jornal) ----------
type Tela = { X: number; Y: number; o?: number; rot?: number; s?: number };
const lente = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, pos: (t: number) => Tela, from: number, to: number): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], p = pos(t);
    const wx = c[1] + ((p.X - FRAME.W2) * dist) / F, wy = c[2] + ((p.Y - FRAME.H2) * dist) / F;
    return { dx: (wx * F) / d, dy: (wy * F) / d, s: (dist / d) * (p.s ?? 1), o: p.o ?? 1, rot: p.rot ?? 0 };
  },
});
// a partir de quando uma camada na profundidade d passa de `mag` vezes a ampliação (a câmera a atravessa: some antes)
const some = (cam: Key[], d: number, t0: number, t1: number, mag = 6) => { for (let t = t0; t < t1; t += 1 / 120) if (d / Math.max(0.01, d - camAt(cam, t)[3]) > mag) return t; return t1; };
// varredura horizontal que cobre a tela inteira em tc (dir 1: da direita para a esquerda)
const varre = (tc: number, dir: 1 | -1, dur = 0.24) => (t: number): Tela => ({ X: 960 - dir * ((t - tc) / dur) * 2900, Y: 540 });
// papel que voa contra a lente, cobre tudo em tc e sai
const tapa = (tc: number, de: [number, number], dir: 1 | -1, sai = 0.32) => (t: number): Tela => {
  if (t < tc) { const p = outC(lin(t, tc - 0.34, tc)); return { X: de[0] + (960 - de[0]) * p, Y: de[1] + (540 - de[1]) * p, s: 0.1 + p * p, rot: -26 * (1 - p) * dir }; }
  const e = Math.pow(lin(t, tc, tc + sai), 2);
  return { X: 960 - dir * 2700 * e, Y: 540 - 320 * e, s: 1.1 + 0.3 * e, rot: -14 * e * dir };
};

// ---------- peças em HTML ----------
const Barra: React.FC = () => (
  <div style={{ width: 2600, height: 1500, filter: "blur(9px)", borderRadius: 40,
    background: "linear-gradient(90deg, rgba(8,7,6,0) 0%, #0c0a09 3%, #2b2622 20%, #5d544a 36%, #2d2824 54%, #120f0d 76%, #060505 97%, rgba(6,5,5,0) 100%)" }} />
);
const Cortina: React.FC<{ w?: number; h?: number }> = ({ w = 2700, h = 1500 }) => (
  <div style={{ width: w, height: h, filter: `blur(${w * 0.0008}px)`, borderRadius: w * 0.01,
    background: `repeating-linear-gradient(90deg, #f3efe6 0px, #e2dccf ${w * 0.022}px, #fbf9f3 ${w * 0.04}px, #d6cfc0 ${w * 0.064}px, #f3efe6 ${w * 0.083}px)`,
    boxShadow: `inset ${w * 0.015}px 0 ${w * 0.03}px rgba(60,50,40,.3), inset -${w * 0.015}px 0 ${w * 0.03}px rgba(60,50,40,.3)` }} />
);
// biombo de hospital: três painéis de pano branco num quadro de tubo de metal, com pés de rodinha
const Biombo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const pw = w / 3, tubo = Math.max(3, w * 0.012), pano = h * 0.86;
  return (
    <div style={{ width: w, height: h, position: "relative", filter: "drop-shadow(0 8px 10px rgba(0,0,0,.35))" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: i * pw, top: 0, width: pw, height: pano, boxSizing: "border-box", border: `${tubo}px solid #c9ccd0`, borderRadius: tubo,
          background: `repeating-linear-gradient(90deg, #f6f3ec 0px, #e4dfd3 ${pw * 0.09}px, #fbfaf6 ${pw * 0.17}px, #dcd6c8 ${pw * 0.26}px, #f6f3ec ${pw * 0.33}px)`,
          boxShadow: `inset 0 0 ${pw * 0.08}px rgba(70,60,50,.25)` }} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: i * pw - tubo / 2, top: pano - tubo, width: tubo, height: h - pano - h * 0.03, background: "#b9bcc0" }} />
          <div style={{ position: "absolute", left: i * pw - h * 0.025, top: h * 0.955, width: h * 0.05, height: h * 0.045, borderRadius: "50%", background: "#2a2a2a" }} />
        </React.Fragment>
      ))}
    </div>
  );
};
// o pedido do Conde (papel manuscrito); sello = carimbo vermelho já batido
const GARR = "M4 20 C12 6 18 32 26 16 S38 4 44 20 S56 34 62 14 S76 6 82 22 S94 32 102 12 S116 8 122 22 S134 30 142 16 S154 8 162 20 S174 30 182 14";
const Pedido: React.FC<{ w: number; h: number; sello?: string }> = ({ w, h, sello }) => (
  <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(165deg, #faf5e6, #ece2c8)", boxShadow: `0 ${h * 0.02}px ${h * 0.05}px rgba(0,0,0,.4)`,
    fontFamily: "'Courier New', Courier, monospace", color: "#1f2733", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: w * 0.1, top: h * 0.22, fontSize: h * 0.085, fontWeight: 700, letterSpacing: h * 0.006 }}>SOLICITUD</div>
    <div style={{ position: "absolute", left: w * 0.1, top: h * 0.33, fontSize: h * 0.05 }}>VER AL MÉDICO · Nº 300</div>
    {[0.42, 0.5, 0.58, 0.66].map((y, i) => (
      <svg key={i} viewBox="0 0 186 36" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.08, top: h * y, width: w * (0.8 - (i % 2) * 0.12), height: h * 0.06 }}>
        <path d={GARR} fill="none" stroke="#2c3a55" strokeWidth={3} strokeLinecap="round" />
      </svg>
    ))}
    {sello ? <div style={{ position: "absolute", left: w * 0.12, top: h * 0.62, fontFamily: "Baloo", fontSize: h * 0.11, color: "#c81e1e", border: `${h * 0.012}px solid #c81e1e`,
      borderRadius: h * 0.02, padding: `0 ${h * 0.03}px`, transform: "rotate(-12deg)", mixBlendMode: "multiply", lineHeight: 1.1 }}>{sello}</div> : null}
  </div>
);
// jornal americano do arquivo (sem letras legíveis: cabeçalho em traço, só o ano); xis vermelho a partir de `marca`
const Americano: React.FC<{ w: number; h: number; ano: number; marca: number }> = ({ w, h, ano, marca }) => {
  const NOW = useNow(), p = outC((NOW - marca) / 0.14);
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(170deg, #efe8d6, #ddd2b6)", boxShadow: `0 ${h * 0.02}px ${h * 0.04}px rgba(0,0,0,.4)`, overflow: "hidden" }}>
      <svg viewBox="0 0 200 24" preserveAspectRatio="none" style={{ position: "absolute", left: w * 0.08, top: h * 0.04, width: w * 0.84, height: h * 0.09 }}>
        <path d="M4 12 C14 2 20 22 30 12 S46 2 56 12 S72 22 82 12 S98 2 108 12 S124 22 134 12 S150 2 160 12 S176 22 196 12" fill="none" stroke="#1a1612" strokeWidth={9} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.15, height: h * 0.006, background: "#1a1612" }} />
      <div style={{ position: "absolute", right: w * 0.07, top: h * 0.165, fontFamily: "Georgia, serif", fontSize: h * 0.075, fontWeight: 700, color: "#1a1612" }}>{ano}</div>
      <div style={{ position: "absolute", left: w * 0.07, top: h * 0.27, width: w * 0.86, height: h * 0.06, background: "rgba(26,22,18,.75)" }} />
      {[0, 1, 2].map((c) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
        <div key={c * 10 + r} style={{ position: "absolute", left: w * (0.07 + c * 0.3), top: h * (0.38 + r * 0.065), width: w * (0.25 - (r % 3) * 0.03), height: h * 0.018, background: "rgba(40,34,28,.35)" }} />
      )))}
      {NOW >= marca ? <svg viewBox="0 0 100 100" style={{ position: "absolute", left: w * 0.12, top: h * 0.22, width: w * 0.76, height: w * 0.76, transform: `scale(${0.6 + 0.4 * p})`, opacity: p }}>
        <path d="M14 14 L86 86 M86 14 L14 86" stroke="#d01f1f" strokeWidth={11} strokeLinecap="round" />
      </svg> : null}
    </div>
  );
};
// o quadro de cortiça no cavalete do arquivo: só os seis jornais americanos 1925–1935 (o de Paris NÃO entra: não verificamos
// jornais franceses, FATOS) e a
// ficha «TORRE EIFFEL · 0 LÍNEAS» (em `ficha`, o zero bate em `zero`). Desenhado em 960 × 1080 (quadro em cima, pernas embaixo).
const MARCAS = [439.2, 439.55, 439.9, 440.25, 440.6, 440.95];
const Tablero: React.FC<{ w: number; h: number; ficha: number; zero: number }> = ({ w, h, ficha, zero }) => {
  const NOW = useNow(), k = h / 1080, fp = outC((NOW - ficha) / 0.15);
  const pin = (x: number, y: number) => <div style={{ position: "absolute", left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: "radial-gradient(circle at 35% 35%, #ff8a7a, #b01818 70%)", boxShadow: "0 3px 4px rgba(0,0,0,.5)" }} />;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {/* pernas do cavalete */}
        <div style={{ position: "absolute", left: 150, top: 600, width: 34, height: 480, background: "linear-gradient(90deg, #5a3a1c, #8a6136, #4a2f16)", transform: "rotate(9deg)", transformOrigin: "50% 0" }} />
        <div style={{ position: "absolute", left: 776, top: 600, width: 34, height: 480, background: "linear-gradient(90deg, #5a3a1c, #8a6136, #4a2f16)", transform: "rotate(-9deg)", transformOrigin: "50% 0" }} />
        <div style={{ position: "absolute", left: 463, top: 640, width: 30, height: 420, background: "linear-gradient(90deg, #3c2611, #6a4a28)" }} />
        {/* quadro */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 680, background: "#6b4522", borderRadius: 10, boxShadow: "0 14px 26px rgba(0,0,0,.5)" }} />
        <div style={{ position: "absolute", left: 22, top: 22, width: 916, height: 636, borderRadius: 4,
          background: "radial-gradient(circle at 30% 30%, #c79a62, #a87a45 60%, #8f6536)", boxShadow: "inset 0 0 30px rgba(60,35,10,.6)" }} />
        {[0, 1, 2].map((c) => [0, 1].map((r) => {
          const i = r * 3 + c, x = 48 + c * 212, y = 62 + r * 300;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, transform: `rotate(${[-3, 2, -1.5, 2.5, -2, 1][i]}deg)` }}>
              <Americano w={196} h={262} ano={[1925, 1927, 1929, 1931, 1933, 1935][i]} marca={MARCAS[i]} />
              {pin(98, 10)}
            </div>
          );
        }))}
        {NOW >= ficha ? (
          <div style={{ position: "absolute", left: 688, top: 175, width: 236, height: 290, transform: `rotate(-3deg) scale(${0.6 + 0.4 * fp})`, opacity: fp,
            background: "#fbf7ec", border: "6px solid #d01f1f", borderRadius: 8, boxShadow: "0 8px 14px rgba(0,0,0,.45)", textAlign: "center", fontFamily: "Baloo" }}>
            <div style={{ fontSize: 48, lineHeight: 1.05, color: "#26324a", marginTop: 22 }}>TORRE<br />EIFFEL</div>
            {NOW >= zero ? <div style={{ fontSize: 64, lineHeight: 1.1, marginTop: 10, color: "#d01f1f", transform: `scale(${1 + 1.2 * (1 - outC((NOW - zero) / 0.12))})` }}>0 LÍNEAS</div> : null}
            {pin(118, 8)}
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 230, top: -26, padding: "4px 22px", background: "#f6f0de", boxShadow: "0 5px 9px rgba(0,0,0,.4)", transform: "rotate(-1deg)",
          fontFamily: "Baloo", fontSize: 36, color: "#2b2118", whiteSpace: "nowrap" }}>PERIÓDICOS DE EE. UU. · 1925–1935</div>
      </div>
    </div>
  );
};
// calendário de parede do hospital: 1947 → 1948 (em a1) → 1949 (em a2), a folha vira para cima
const Calendario: React.FC<{ w: number; h: number; a1: number; a2: number }> = ({ w, h, a1, a2 }) => {
  const NOW = useNow();
  const folha = (ano: number, virada: number | null) => {
    const q = virada === null ? 0 : clamp((NOW - virada) / 0.16);
    if (q >= 1) return null;
    return (
      <div style={{ position: "absolute", left: 0, top: h * 0.14, width: w, height: h * 0.86, background: "#fbf8f0", transform: `scaleY(${Math.cos(q * Math.PI / 2)})`, transformOrigin: "50% 0",
        boxShadow: "0 2px 4px rgba(0,0,0,.25)", display: "flex", flexDirection: "column", alignItems: "center", filter: `brightness(${1 - 0.3 * q})` }}>
        <div style={{ fontFamily: "Baloo", fontSize: h * 0.12, color: "#555", marginTop: h * 0.05 }}>MARZO</div>
        <div style={{ fontFamily: "Baloo", fontSize: h * 0.3, lineHeight: 1, color: "#1e2533" }}>{ano}</div>
        <div style={{ width: w * 0.7, marginTop: h * 0.04, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: h * 0.012 }}>
          {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ height: h * 0.03, background: i === 10 && ano === 1947 ? "#c81e1e" : "rgba(30,37,51,.25)" }} />)}
        </div>
      </div>
    );
  };
  return (
    <div style={{ width: w, height: h, position: "relative", filter: "drop-shadow(0 4px 6px rgba(0,0,0,.35))" }}>
      {folha(1949, null)}{folha(1948, a2)}{folha(1947, a1)}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.16, background: "#8f2a1e", borderRadius: `${h * 0.02}px ${h * 0.02}px 0 0` }} />
    </div>
  );
};
// livro de capa dura de 1961 num suporte sobre a mesa (sem título real): fechado, a capa com a torre em relevo dourado e «1961»;
// abre em `abre` (a capa gira na lombada). A ilustração da página direita é a camada-portal à parte (só aparece aberta).
const Libro: React.FC<{ w: number; h: number; brilho: number; abre: number }> = ({ w, h, brilho, abre }) => {
  const NOW = useNow(), p = clamp((NOW - abre) / 0.5), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const pw = w / 2, c = Math.cos(e * Math.PI), sh = clamp((NOW - brilho) / 0.7);
  const linhas = (x0: number, n: number, top: number) => Array.from({ length: n }, (_, i) => (
    <div key={i} style={{ position: "absolute", left: x0 + pw * 0.1, top: h * (top + i * 0.055), width: pw * (0.8 - (i % 4 === 3 ? 0.3 : 0)), height: h * 0.012, background: "rgba(50,40,30,.35)" }} />
  ));
  const capa = (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #7d1f1a, #5a1410 60%, #3f0d0a)", borderRadius: `0 ${h * 0.02}px ${h * 0.02}px 0`, overflow: "hidden",
      boxShadow: "inset 0 0 0 3px rgba(212,168,80,.6)" }}>
      <svg viewBox="0 0 60 100" style={{ position: "absolute", left: pw * 0.28, top: h * 0.12, width: pw * 0.44, height: h * 0.55 }}>
        <path d="M30 2 L32 20 L36 44 L42 66 L54 98 L42 98 Q30 80 18 98 L6 98 L18 66 L24 44 L28 20 Z M24 44 L36 44 M20 64 L40 64" fill="none" stroke="#e2bd6a" strokeWidth={2.6} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.74, textAlign: "center", fontFamily: "Georgia, serif", fontSize: h * 0.13, fontWeight: 700, color: "#e9c878", letterSpacing: h * 0.01 }}>1961</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, width: pw * 0.35, left: -pw * 0.4 + sh * pw * 1.6, opacity: sh > 0 && sh < 1 ? 0.75 : 0,
        background: "linear-gradient(100deg, rgba(255,240,190,0), rgba(255,240,190,.85), rgba(255,240,190,0))" }} />
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: -w * 0.04, right: -w * 0.04, top: h * 0.95, height: h * 0.09, background: "linear-gradient(#7a5530, #4e3418)", borderRadius: h * 0.02, boxShadow: "0 6px 10px rgba(0,0,0,.5)" }} />
      {/* página direita (sempre ali, embaixo da capa) */}
      <div style={{ position: "absolute", left: pw, top: 0, width: pw, height: h, background: "linear-gradient(90deg, #e9e0c8, #f8f2e2 12%, #f4ecd8)", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }}>
        {linhas(0, 6, 0.6)}
      </div>
      {e < 0.5 ? <div style={{ position: "absolute", left: pw, top: 0, width: pw, height: h, transform: `scaleX(${c})`, transformOrigin: "0 50%", filter: `brightness(${0.7 + 0.3 * c})` }}>{capa}</div> : (
        <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: h, transform: `scaleX(${-c})`, transformOrigin: "100% 50%",
          background: "linear-gradient(90deg, #f4ecd8, #f8f2e2 88%, #e2d8be)", boxShadow: "0 4px 10px rgba(0,0,0,.4)" }}>{linhas(0, 12, 0.12)}</div>
      )}
    </div>
  );
};
// a lupa (anel de latão + cabo de madeira) com a cena seguinte dentro da lente. A caixa da camada é o círculo da lente
// (diâmetro 1,6 · a altura da imagem); a imagem 1,5 × 1 fica no centro, com as bordas escurecidas fora do quadro final.
const Lupa: React.FC<{ w: number; h: number; bg: string; brilhoAte: number }> = ({ w, h, bg, brilhoAte }) => {
  const NOW = useNow(), ih = h / 1.6, iw = ih * 1.5, R = w / 2, ring = w * 0.075, sheen = 1 - lin(NOW, brilhoAte - 0.25, brilhoAte);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: R + R * 0.62, top: R + R * 0.62, width: w * 0.2, height: w * 0.95, borderRadius: w * 0.08, transform: "rotate(-45deg)", transformOrigin: "50% 0",
        background: "linear-gradient(90deg, #4a2c12, #9a6a38 45%, #5c3818)", boxShadow: "0 10px 20px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: -ring, top: -ring, width: w + 2 * ring, height: h + 2 * ring, borderRadius: "50%",
        background: "conic-gradient(from 30deg, #7a5214, #f0cf72, #a5761f, #f6dc8a, #7a5214, #d9b057, #7a5214)", boxShadow: "0 12px 26px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: "50%", overflow: "hidden", background: "#17100a" }}>
        <div style={{ position: "absolute", left: (w - iw) / 2, top: (h - ih) / 2, width: iw, height: ih }}>
          <Img src={staticFile(`ecos/${bg}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: iw, height: ih }} maxRetries={10} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, #17100a 0%, rgba(23,16,10,0) 4%, rgba(23,16,10,0) 96%, #17100a 100%)` }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, #17100a 0%, rgba(23,16,10,0) 11%, rgba(23,16,10,0) 89%, #17100a 100%)` }} />
        </div>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: sheen,
          background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,.55), rgba(255,255,255,0) 32%), radial-gradient(circle, rgba(0,0,0,0) 62%, rgba(10,6,2,.6) 100%)" }} />
      </div>
    </div>
  );
};
// contador grande que sobe até `ate` entre t0 e t1 (milhar com ponto)
const Contador: React.FC<{ t0: number; t1: number; ate: number; size: number }> = ({ t0, t1, ate, size }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t1)), n = Math.round(ate * p);
  const txt = n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, "0")}` : String(n);
  return <div style={{ fontFamily: "Baloo", fontSize: size, lineHeight: 1.1, whiteSpace: "nowrap", ...YELLOW, transform: `scale(${0.7 + 0.3 * outC((NOW - t0) / 0.15)})` }}>{txt}</div>;
};
// tom sépia de gravura por cima da ilustração do livro, que some antes do corte (a pintura chega em cores)
const Sepia: React.FC<{ w: number; h: number; ate: [number, number] }> = ({ w, h, ate }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: "#7a4a1c", mixBlendMode: "color", opacity: 0.85 * (1 - lin(NOW, ate[0], ate[1])) }} />;
};
// névoa da baía: bolhas difusas que derivam
const Nevoa: React.FC<{ w: number; h: number; seed: number; forca: number }> = ({ w, h, seed, forca }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: forca }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const r = w * (0.16 + 0.05 * ((i * 7 + seed) % 3)), cx = ((i * 0.19 + seed * 0.13 + NOW * 0.018 * (1 + (i % 2))) % 1.2 - 0.1) * w, cy = h * (0.35 + 0.3 * (((i * 5 + seed) % 4) / 3));
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r * 0.45, width: r * 2, height: r * 0.9, borderRadius: "50%", filter: `blur(${w * 0.025}px)`,
          background: "radial-gradient(ellipse, rgba(214,222,232,.85), rgba(200,210,222,0) 70%)" }} />;
      })}
    </div>
  );
};
// gaivota que bate as asas
const Gaivota: React.FC<{ w: number; h: number; k: number }> = ({ w, h, k }) => {
  const NOW = useNow(), a = Math.sin(NOW * 9 + k) * 9;
  return <svg viewBox="0 0 60 30" style={{ width: w, height: h }}><path d={`M2 ${15 - a} Q16 ${2 + a * 0.4} 30 16 Q44 ${2 + a * 0.4} 58 ${15 - a}`} fill="none" stroke="#f4f6f8" strokeWidth={3.4} strokeLinecap="round" /></svg>;
};
// balão de fala
const Balao: React.FC<{ w: number; h: number; txt: string; from: number }> = ({ w, h, txt, from }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.16);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: p, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: "10% 100%" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fffdf6", border: `${h * 0.04}px solid #1a1612`, borderRadius: h * 0.35, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.3, color: "#1a1612", textAlign: "center", lineHeight: 1.05, padding: `0 ${h * 0.2}px` }}>{txt}</div>
      <svg viewBox="0 0 40 40" style={{ position: "absolute", left: -h * 0.18, bottom: -h * 0.3, width: h * 0.5, height: h * 0.5 }}><path d="M30 2 L2 38 L38 14 Z" fill="#fffdf6" stroke="#1a1612" strokeWidth={4} strokeLinejoin="round" /></svg>
    </div>
  );
};
// a pilha de pedidos que cresce do chão (recorte revelado de baixo para cima)
const PilhaCresce: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = 0.04 + 0.96 * outC(lin(NOW, t0, t1));
  return <div style={{ width: w, height: h, clipPath: `inset(${(1 - p) * 100}% -20% 0 -20%)` }}><Img src={staticFile("ecos/v9-pilha.png")} style={{ width: w, height: h }} maxRetries={10} /></div>;
};
// ficha da cela, pendurada nas grades
const Ficha: React.FC<{ w: number; h: number; num: string; nome: string; from: number }> = ({ w, h, num, nome, from }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.2);
  return (
    <div style={{ width: w, height: h, background: "#f2ecdc", border: `${h * 0.04}px solid #3a3027`, borderRadius: h * 0.05, boxShadow: "0 6px 12px rgba(0,0,0,.55)",
      fontFamily: "'Courier New', monospace", color: "#1d1a16", textAlign: "center", transform: `rotate(${-4 + 3 * Math.sin(NOW * 2)}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ fontSize: h * 0.36, fontWeight: 700, lineHeight: 1.15, marginTop: h * 0.06 }}>{num}</div>
      <div style={{ fontSize: h * 0.22, fontWeight: 700, opacity: p, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{nome}</div>
    </div>
  );
};

// =====================================================================================================================
// 1 · a ilha na névoa (412,38 → 413,85): parte do quadro de chegada (câmera em [0, 0], z = 0, sem ninguém) e mergulha
// numa janela acesa do pavilhão de celas, que é o corredor com o Conde.
// =====================================================================================================================
const D_ILHA = 40, D_JAN = 39.8, VENT: V2 = Wp(893, 361, D_JAN), JAN_HP = 13.5;
const CONDE_C: Fig = { src: "conde-preso", x: Wp(690, 860, 8.5)[0], yF: Wp(690, 860, 8.5)[1], d: 8.5, hw: 0.85 * 520 };
// a mesma pessoa desenhada dentro da janela (em px da pintura do corredor, levados à janela)
const naJanela = (f: Fig): Layer => {
  const [u, v] = plate(f.x, f.yF, f.d), ph = (f.hw * F) / f.d / PX, k = JAN_HP / 1024;
  return { src: f.src + ".png", x: (VENT[0] * F) / D_JAN + (u - 768) * k, y: (VENT[1] * F) / D_JAN + (v - 512) * k, h: ph * k, d: D_JAN - 0.005, base: true, sharp: true, shadow: true };
};
// mergulho com partida bem lenta (expoente k): no 1º quadro a câmera ainda está no enquadramento do portal do capítulo 8
const mergulhoK = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, n: number, k: number): Key[] => {
  const zEnd = d * (1 - hp / 1400), d0 = d - z0, d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), k), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
const camI: Key[] = mergulhoK(A, T1, [0, 0], 0, VENT, D_JAN, JAN_HP, 18, 2.4);
const entra = (t: number) => lin(t, A, A + 0.5); // o portal do cap. 8 é só a pintura: névoa, brilho, gaivotas e janela entram devagar
const zI = (t: number) => camAt(camI, t)[3];
const s1: Shot = { a: A, b: T1, fade: 0, focus: D_JAN,
  layers: [FONT, BG("cen-alcatraz-ilha", D_ILHA),
    H((w, h) => <Nevoa w={w} h={h} seed={1} forca={0.75} />, 0, 230, 39.9, 9000, 2400, { mv: (t) => ({ o: entra(t) }) }),
    H((w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,214,140,.9), rgba(255,190,110,0) 65%)", filter: `blur(${w * 0.06}px)` }} />,
      VENT[0], VENT[1], D_JAN + 0.01, JAN_HP * 6 * D_JAN / F, JAN_HP * 4 * D_JAN / F, { mv: (t) => ({ o: entra(t) }) }),
    { ...portal("cen-alcatraz-corredor", VENT[0], VENT[1], D_JAN, JAN_HP), mv: (t) => ({ o: entra(t) }) }, { ...naJanela(CONDE_C), mv: (t) => ({ o: entra(t) }) },
    H((w, h) => <Gaivota w={w} h={h} k={0} />, -900, -1700, 30, 150, 75, { mv: (t) => ({ dx: (t - A) * 260, dy: -(t - A) * 40, o: entra(t) }) }),
    H((w, h) => <Gaivota w={w} h={h} k={2} />, 1300, -1500, 34, 110, 55, { mv: (t) => ({ dx: -(t - A) * 180, o: entra(t) }) }),
    H((w, h) => <Nevoa w={w} h={h} seed={4} forca={1} />, 0, 300, 24, 4200, 1400, { mv: (t) => ({ o: entra(t) * 0.55 * clamp((24 - zI(t) - 1.2) / 6) }) }),
    H((w, h) => <Nevoa w={w} h={h} seed={7} forca={1} />, 200, 100, 12, 2400, 900, { mv: (t) => ({ o: entra(t) * 0.5 * clamp((12 - zI(t) - 1) / 4) }) })],
  cam: camI };

// =====================================================================================================================
// 2 · corredor de Alcatraz (413,85 → 415,95): o Conde de uniforme, «Nº 300» no «trescientos»; «en la misma isla» a câmera
// corre para a direita e passa rente às grades (a barra cruza a lente).
// =====================================================================================================================
const P_C = pt("conde-preso", CONDE_C.x, 0.67, 0.33, CONDE_C.hw, CONDE_C.yF), F_C = pt("conde-preso", CONDE_C.x, 0.498, 0.141, CONDE_C.hw, CONDE_C.yF);
const cam2: Key[] = [K(T1, [0, 0], 0, 0), K(414.15, [P_C[0] - 20, P_C[1] - 70], 2.5, 0, "o"), K(414.95, [P_C[0] - 10, P_C[1] - 80], 2.75, 1, "l"),
  K(415.6, [P_C[0] + 520, P_C[1] - 60], 2.2, 0, "io"), K(T2 + 0.1, [P_C[0] + 760, P_C[1] - 50], 2.3, 0, "l")];
const s2: Shot = { a: T1, b: T2, fade: 0, focus: 8.5, atmos: { poeira: 14, seed: 21 },
  layers: [FONT, BG("cen-alcatraz-corredor"), figura(CONDE_C, T1, 0.6),
    T("Nº 300", F_C[0] + 175, F_C[1] - 30, 8.4, 60, 414.02, YELLOW, 0, T2),
    lente(cam2, 4.0, 2600, 1500, <Barra />, varre(T2, 1), T2 - 0.25, T2 + 0.25)],
  cam: cam2 };

// =====================================================================================================================
// 3 · a cela do 85 (415,95 → 419,45): Al Capone de uniforme, sozinho na cela. Soco no «ochenta»; «AL CAPONE» na ficha
// das grades. No fim, um pedido do Conde voa contra a lente.
// =====================================================================================================================
const CAP: Fig = { src: "v9-capone-85b", x: Wp(700, 800, 8.5)[0], yF: Wp(700, 800, 8.5)[1], d: 8.5, hw: 0.85 * 700 };
const F_CAP = pt(CAP.src, CAP.x, 0.49, 0.172, CAP.hw, CAP.yF), FICHA: V2 = Wp(1045, 400, 9.9);
const cam3: Key[] = [K(T2 - 0.1, [-420, 40], 1.0, 0), K(416.6, [F_CAP[0] - 60, F_CAP[1] + 120], 1.7, 0, "o"),
  K(416.95, [F_CAP[0], F_CAP[1] + 60], 3.5, 0, "o"), K(417.95, [F_CAP[0] + 10, F_CAP[1] + 55], 3.7, -1, "l"),
  K(418.55, [(F_CAP[0] + FICHA[0]) / 2, (F_CAP[1] + FICHA[1]) / 2 + 40], 2.6, 0, "io"), K(T3 + 0.1, [(F_CAP[0] + FICHA[0]) / 2 + 30, (F_CAP[1] + FICHA[1]) / 2 + 45], 2.8, 0, "l")];
const s3: Shot = { a: T2, b: T3, fade: 0, hits: [OCHENTA], focus: 8.5, atmos: { poeira: 12, seed: 23 },
  layers: [FONT, BG("cen-alcatraz-cela"), Pg(CAP.src, CAP.x, CAP.yF, CAP.d, CAP.hw),
    T("Nº 85", F_CAP[0] - 190, F_CAP[1] - 40, 8.4, 64, OCHENTA, YELLOW, 0, T3),
    H((w, h) => <Ficha w={w} h={h} num="Nº 85" nome="AL CAPONE" from={418.12} />, FICHA[0], FICHA[1], 9.9, 230, 138),
    lente(cam3, 4.6, 2600, 1500, <Barra />, varre(T2, 1), T2 - 0.25, T2 + 0.25),
    lente(cam3, 4.8, 2200, 1500, <Pedido w={2200} h={1500} />, tapa(T3, [-200, 900], 1), T3 - 0.34, T3 + 0.32)],
  cam: cam3 };

// =====================================================================================================================
// 4 · a cela do Conde (419,45 → 424,25), a mesma pintura espelhada: ele reclama, os pedidos voam da mão para a pilha que
// cresce, «1.200 SOLICITUDES PARA VER AL MÉDICO». A câmera corre para a esquerda e passa pelas grades.
// =====================================================================================================================
const celaC = (): Layer => ({ ...BG("cen-alcatraz-cela"), flip: true });
const CR: Fig = { src: "v9-conde-reclama", x: Wp(820, 800, 8.5)[0], yF: Wp(820, 800, 8.5)[1], d: 8.5, hw: 0.85 * 700 };
const PIL = { x: Wp(470, 835, 8.2)[0], yF: Wp(470, 835, 8.2)[1], d: 8.2, hw: 0.82 * 860 };
const PIL_W = PIL.hw * asp("v9-pilha");
const pilha = (t0: number, t1: number) => H((w, h) => <PilhaCresce w={w} h={h} t0={t0} t1={t1} />, PIL.x, PIL.yF - PIL.hw / 2, PIL.d, PIL_W, PIL.hw);
const F_CR = pt(CR.src, CR.x, 0.535, 0.139, CR.hw, CR.yF), MAO = pt(CR.src, CR.x, 0.12, 0.27, CR.hw, CR.yF);
const CONT: V2 = [PIL.x + 830, -360];
// pedidos que voam da mão do Conde até o alto da pilha
const voo = (i: number): Layer => {
  const t0 = 419.95 + i * 0.21, d = 8.3, ax = (MAO[0] * F) / 8.5, ay = (MAO[1] * F) / 8.5;
  const topo = (t: number) => PIL.yF - PIL.hw * (0.04 + 0.96 * outC(lin(t, 419.8, 422.4)));
  return H((w, h) => <Pedido w={w} h={h} />, MAO[0] * d / 8.5, MAO[1] * d / 8.5, d, 34, 46, {
    from: t0, to: t0 + 0.42, sharp: false,
    mv: (t) => { const p = lin(t, t0, t0 + 0.42), bx = (PIL.x * F) / PIL.d, by = (topo(t0 + 0.42) * F) / PIL.d;
      return { dx: (bx - ax) * p, dy: (by - ay) * p - 170 * Math.sin(Math.PI * p), rot: 360 * p * (i % 2 ? 1 : -1) }; } });
};
const cam4: Key[] = [K(T3 - 0.1, [F_CR[0] + 30, F_CR[1] + 80], 2.3, 0), K(420.6, [F_CR[0] + 20, F_CR[1] + 70], 2.7, 1, "l"),
  K(421.7, [(PIL.x + CONT[0]) / 2 - 40, -150], 0.7, 0, "io"), K(422.75, [(PIL.x + CONT[0]) / 2 - 10, -170], 0.9, 0, "l"),
  K(423.55, [CONT[0] - 40, CONT[1] + 190], 2.0, 0, "o"), K(423.85, [CONT[0] - 60, CONT[1] + 195], 2.05, 0, "l"), K(T4 + 0.1, [CONT[0] - 900, CONT[1] + 220], 1.7, 0, "i")];
const s4: Shot = { a: T3, b: T4, fade: 0, focus: 8.4, atmos: { poeira: 12, seed: 25 },
  layers: [FONT, celaC(), pilha(419.8, 422.4), Pg(CR.src, CR.x, CR.yF, CR.d, CR.hw), ...Array.from({ length: 12 }, (_, i) => voo(i)),
    H(() => <Contador t0={421.25} t1={422.24} ate={1200} size={130} />, CONT[0], CONT[1], 8.0, 420, 150, { from: 421.25 }),
    T("SOLICITUDES", CONT[0], CONT[1] + 125, 8.0, 64, 422.26, LABEL, 0.35),
    T("PARA VER AL MÉDICO", CONT[0], CONT[1] + 200, 8.0, 50, 422.95, LABEL, 0.55),
    lente(cam4, 4.8, 2200, 1500, <Pedido w={2200} h={1500} />, tapa(T3, [-200, 900], 1), T3 - 0.34, T3 + 0.32),
    lente(cam4, 4.0, 2600, 1500, <Barra />, varre(T4, -1), T4 - 0.25, T4 + 0.25)],
  cam: cam4 };

// =====================================================================================================================
// 5 · os guardas no corredor (424,25 → 426,25): riem; o carimbo «RECHAZADA» no pedido; o pedido voa contra a lente.
// =====================================================================================================================
const GUA = { src: "v9-guardas", x: Wp(820, 870, 8.5)[0], yF: Wp(820, 870, 8.5)[1], d: 8.5, hw: 0.85 * 560 };
const PAPEL = pt(GUA.src, GUA.x, 0.51, 0.465, GUA.hw, GUA.yF), F_GUA = pt(GUA.src, GUA.x, 0.5, 0.3, GUA.hw, GUA.yF);
const cam5: Key[] = [K(T4 - 0.1, [F_GUA[0] + 520, F_GUA[1] + 80], 1.5, 0), K(424.95, [F_GUA[0] - 10, F_GUA[1] + 70], 2.3, 0, "o"),
  K(425.4, [F_GUA[0] - 20, F_GUA[1] + 70], 2.45, -1, "l"), K(425.85, [PAPEL[0], PAPEL[1]], 5.0, 0, "o"), K(T5 + 0.1, [PAPEL[0] + 5, PAPEL[1] - 3], 5.15, 0, "l")];
const s5: Shot = { a: T4, b: T5, fade: 0, focus: 8.5, atmos: { poeira: 14, seed: 27 },
  layers: [FONT, BG("cen-alcatraz-corredor"), Pg(GUA.src, GUA.x, GUA.yF, GUA.d, GUA.hw, { life: 1.4 }),
    STAMPL("RECHAZADA", PAPEL[0] + 2, PAPEL[1] + 14, 8.45, 78, 425.92, -12),
    lente(cam5, 4.0, 2600, 1500, <Barra />, varre(T4, -1), T4 - 0.25, T4 + 0.25),
    lente(cam5, 5.9, 2200, 1500, <Pedido w={2200} h={1500} sello="RECHAZADA" />, tapa(T5, [960, 600], -1, 0.2), T5 - 0.34, T5 + 0.2)],
  cam: cam5 };

// =====================================================================================================================
// 6 · «No fingía» (426,25 → 427,6): a cela do Conde, luz fria; ele tosse de verdade. A cortina do hospital fecha a lente.
// =====================================================================================================================
const CD: Fig = { ...CR, src: "v9-conde-doente" };
const F_CD = pt(CD.src, CD.x, 0.418, 0.142, CD.hw, CD.yF);
const cam6: Key[] = [K(T5 - 0.1, [F_CD[0] - 60, F_CD[1] + 160], 1.6, 0), K(427.1, [F_CD[0] - 10, F_CD[1] + 80], 3.1, 0, "io"), K(T6 + 0.1, [F_CD[0] + 40, F_CD[1] + 70], 3.3, 0, "l")];
const s6: Shot = { a: T5, b: T6, fade: 0, focus: 8.5, tone: "saturate(.5) brightness(.8) contrast(1.06) hue-rotate(-8deg)",
  layers: [FONT, celaC(), pilha(0, 0.01), Pg(CD.src, CD.x, CD.yF, CD.d, CD.hw, { life: 0.6, mv: (t) => ({ dy: Math.abs(Math.sin(t * 9)) * 4 }) }),
    lente(cam6, 5.9, 2200, 1500, <Pedido w={2200} h={1500} sello="RECHAZADA" />, tapa(T5, [960, 600], -1, 0.2), T5 - 0.34, T5 + 0.2),
    lente(cam6, 4.4, 2700, 1500, <Cortina />, varre(T6, 1, 0.32), T6 - 0.32, T6 + 0.32)],
  cam: cam6 };

// =====================================================================================================================
// 7 · o hospital da prisão no Missouri (427,6 → 433,45): o Conde na cama, o calendário «1947», a placa; «Y su muerte»: a
// cortina fecha em volta da cama, «SECRETO»; o calendário vira 1948, 1949; a cortina passa pela lente.
// =====================================================================================================================
const LEI = { src: "v9-conde-leito", x: Wp(740, 800, 8.8)[0], yF: Wp(740, 800, 8.8)[1], d: 8.8, hw: 0.88 * 430 };
const F_LEI = pt(LEI.src, LEI.x, 0.637, 0.15, LEI.hw, LEI.yF), MEIO_LEI = pt(LEI.src, LEI.x, 0.5, 0.55, LEI.hw, LEI.yF);
const CAL: V2 = Wp(880, 345, 9.9), CAL_W = 80 * PX * 0.99, CAL_H = 108 * PX * 0.99;
const PLACA: V2 = Wp(700, 155, 9.4), CORT: V2 = Wp(745, 630, 8.6);
const cam7: Key[] = [K(T6 - 0.1, [F_LEI[0] - 30, F_LEI[1] + 40], 3.5, 0), K(428.55, [(F_LEI[0] + CAL[0]) / 2, (MEIO_LEI[1] + CAL[1]) / 2], 1.1, 0, "io"),
  K(429.25, [(F_LEI[0] + CAL[0]) / 2 + 30, (MEIO_LEI[1] + CAL[1]) / 2 - 20], 1.2, 0, "l"), K(430.3, [PLACA[0] + 120, PLACA[1] + 260], 1.6, 0, "io"),
  K(431.05, [PLACA[0] + 150, PLACA[1] + 270], 1.7, 1, "l"), K(431.95, [CORT[0], CORT[1] - 60], 1.6, 0, "io"), K(432.5, [CORT[0] + 10, CORT[1] - 70], 1.75, 0, "l"),
  K(432.85, [CAL[0], CAL[1] + 20], 4.2, 0, "o"), K(T7 + 0.1, [CAL[0] + 15, CAL[1] + 22], 4.4, 0, "l")];
const s7: Shot = { a: T6, b: T7, fade: 0, focus: (t) => (t < 432.6 ? 8.8 : 9.9), atmos: { poeira: 18, seed: 29, raios: { x: 0.55, ang: 16, cor: "rgba(226,234,255,.45)", forca: 0.3 } },
  layers: [FONT, BG("cen-enfermaria"), Pg(LEI.src, LEI.x, LEI.yF, LEI.d, LEI.hw, { life: 0.3 }),
    H((w, h) => <Calendario w={w} h={h} a1={432.78} a2={433.01} />, CAL[0], CAL[1], 9.9, CAL_W, CAL_H),
    T("HOSPITAL DE PRISIÓN · MISSOURI", PLACA[0], PLACA[1], 9.4, 40, 429.3, SIGN, 0.9),
    H((w, h) => <Biombo w={w} h={h} />, CORT[0], CORT[1] + 25, 8.6, 470 * PX * 0.86, 380 * PX * 0.86, { from: 431.15, mv: (t) => ({ dx: 700 * (1 - outC(lin(t, 431.15, 431.9))) }) }),
    STAMPL("SECRETO", CORT[0] - 10, CORT[1] - 40, 8.55, 330, 432.34, -8),
    lente(cam7, 4.4, 2700, 1500, <Cortina />, varre(T6, 1, 0.32), T6 - 0.32, T6 + 0.32),
    lente(cam7, 5.0, 2700, 1500, <Cortina />, varre(T7, 1, 0.32), T7 - 0.32, T7 + 0.32)],
  cam: cam7 };

// =====================================================================================================================
// 8 · o julgamento (433,45 → 437,6): o irmão jura e conta; «¿Te acuerdas?»: o jornal em branco da pista volta voando,
// soco no «periódico», e cobre a lente.
// =====================================================================================================================
const BRO = { src: "v9-irmao", x: Wp(1000, 830, 8.6)[0], yF: Wp(1000, 830, 8.6)[1], d: 8.6, hw: 0.86 * 540 };
const F_BRO = pt(BRO.src, BRO.x, 0.57, 0.163, BRO.hw, BRO.yF);
const voaJornal = (t: number): Tela => {
  if (t < PERIODICO) { const p = outC(lin(t, 435.96, PERIODICO - 0.05));
    return { X: -500 + 1460 * p, Y: 260 + 270 * p + Math.sin(t * 7) * 40 * (1 - p), s: 0.22 + 0.35 * p, rot: (-50 + 20 * Math.sin(t * 6)) * (1 - p) }; }
  const q = Math.pow(lin(t, PERIODICO + 0.08, T8), 2);
  return { X: 960, Y: 530 + 10 * q, s: 0.57 + 1.33 * q, rot: 0 };
};
const cam8: Key[] = [K(T7 - 0.1, [F_BRO[0] - 260, F_BRO[1] + 200], 1.1, 0), K(434.25, [F_BRO[0] + 40, F_BRO[1] + 90], 3.0, 0, "o"),
  K(435.3, [F_BRO[0] + 70, F_BRO[1] + 80], 3.15, 1, "l"), K(436.4, [F_BRO[0] - 120, F_BRO[1] + 150], 1.4, 0, "io"), K(T8 + 0.1, [F_BRO[0] - 130, F_BRO[1] + 150], 1.6, 0, "l")];
const s8: Shot = { a: T7, b: T8, fade: 0, hits: [PERIODICO], focus: 8.6, atmos: { poeira: 22, seed: 31, raios: { x: 0.8, ang: 30, forca: 0.4 } },
  layers: [FONT, BG("cen-tribunal"), Pg(BRO.src, BRO.x, BRO.yF, BRO.d, BRO.hw),
    H((w, h) => <Balao w={w} h={h} txt="«Mi hermano murió en 1947.»" from={434.73} />, F_BRO[0] + 300, F_BRO[1] - 120, 8.5, 380, 110, { from: 434.73, to: 436.3 }),
    lente(cam8, 5.0, 2700, 1500, <Cortina />, varre(T7, 1, 0.32), T7 - 0.32, T7 + 0.32),
    lente(cam8, 4.6, 1088, 1600, <Jornal w={1088} h={1600} />, voaJornal, 435.96, T8)],
  cam: cam8 };

// =====================================================================================================================
// 9 · o arquivo (437,6 → 450,62): o jornal de Paris sai da lente e voa para fora de cena; o arquivista passa a lupa pelos
// jornais americanos de 1925 a 1935 (xis vermelho em cada um), «TORRE EIFFEL · 0 LÍNEAS»; a câmera corre até o agente de
// 1961 e o livro dele na mesa; o livro abre e a câmera mergulha na ilustração (o café de Paris).
// =====================================================================================================================
const TAB_D = 8.0, TAB_H = 0.8 * 660, TAB_W = (TAB_H * 960) / 1080, TAB_PE = Wp(610, 905, TAB_D);
const TAB: V2 = [TAB_PE[0], TAB_PE[1] - TAB_H / 2];
const tabPt = (ax: number, ay: number): V2 => [TAB[0] + ((ax - 480) / 960) * TAB_W, TAB[1] + ((ay - 540) / 1080) * TAB_H]; // ponto do quadro (px do desenho) → mundo
const ABRE9 = tabPt(560, 330); // centro dos jornais americanos no quadro
const CARTA = tabPt(806, 320), PAP = (i: number) => tabPt(146 + (i % 3) * 212, 193 + Math.floor(i / 3) * 300);
const ARQ = { src: "v9-arquivista", x: Wp(345, 905, 8.0)[0], yF: Wp(345, 905, 8.0)[1], d: 8.0, hw: 0.8 * 560 };
const AGE = { src: "v9-agente", x: Wp(1075, 870, 8.6)[0], yF: Wp(1075, 870, 8.6)[1], d: 8.6, hw: 0.86 * 560 };
const F_AGE = pt(AGE.src, AGE.x, 0.33, 0.11, AGE.hw, AGE.yF);
const LIV_D = 9.4, LIV: V2 = Wp(1318, 452, LIV_D), LIV_W = 190 * PX * (LIV_D / F), LIV_H = 126 * PX * (LIV_D / F);
const ILL_D = LIV_D - 0.01, ILL: V2 = [LIV[0] + LIV_W / 4 * (ILL_D / LIV_D), LIV[1] - LIV_H * 0.17], ILL_HP = 46 * PX; // ilustração na página direita
const LIV_ABRE = 448.3;
const sai = (t: number): Tela => { // o jornal de Paris sai da lente e voa para fora de cena (não entra no painel americano)
  const e = Math.pow(lin(t, T8, 438.3), 2);
  return { X: 960 - 1900 * e, Y: 540 - 700 * e, s: 1.9 - 1.3 * e, rot: -40 * e };
};
const DE9: V2 = [(AGE.x + ILL[0]) / 2 - 40, (F_AGE[1] + ILL[1]) / 2 + 30];
const cam9: Key[] = [K(T8 - 0.1, [ABRE9[0] - 60, ABRE9[1] + 40], 1.7, 0), K(438.4, [ABRE9[0] - 30, ABRE9[1] + 20], 2.5, 0, "o"),
  K(439.25, [PAP(0)[0] + 40, PAP(0)[1] + 60], 3.0, 0, "io"), K(440.3, [PAP(2)[0], PAP(1)[1] + 120], 3.1, 0, "io"), K(441.05, [PAP(4)[0], PAP(4)[1]], 3.0, 0, "io"),
  K(441.85, [CARTA[0] - 30, CARTA[1] - 20], 3.5, 0, "io"), K(442.95, [CARTA[0] - 20, CARTA[1] - 15], 3.75, 0, "o"),
  K(444.4, [AGE.x - 60, F_AGE[1] + 140], 1.0, 0, "io"), K(445.0, [AGE.x - 20, F_AGE[1] + 130], 1.1, 0, "l"),
  K(446.3, [LIV[0] + 15, LIV[1] - 10], 4.6, 0, "io"), K(447.5, [LIV[0] + 25, LIV[1] - 12], 4.8, 1, "l"),
  K(448.55, DE9, 2.2, 0, "io"), K(449.85, [DE9[0] + 40, DE9[1] - 10], 2.45, 0, "l"),
  ...mergulho(449.85, T9, [DE9[0] + 40, DE9[1] - 10], 2.45, ILL, ILL_D, ILL_HP, 9).slice(1)];
const s9: Shot = { a: T8, b: T9, fade: 0, focus: (t) => (t < 443.3 ? TAB_D : t < 445.5 ? 8.6 : LIV_D), atmos: { poeira: 26, seed: 33, raios: { x: 0.62, ang: 22, forca: 0.45 } },
  layers: [FONT, BG("cen-arquivo-cidade"),
    H((w, h) => <Tablero w={w} h={h} ficha={441.6} zero={442.98} />, TAB[0], TAB[1], TAB_D, TAB_W, TAB_H),
    Pg(ARQ.src, ARQ.x, ARQ.yF, ARQ.d, ARQ.hw, { mv: (t) => ({ dx: 30 * Math.sin(Math.min(t, 443) * 0.9) }) }),
    Pg(AGE.src, AGE.x, AGE.yF, AGE.d, AGE.hw),
    H((w, h) => <Libro w={w} h={h} brilho={446.97} abre={LIV_ABRE} />, LIV[0], LIV[1], LIV_D, LIV_W, LIV_H),
    { ...portal("cen-cafe-paris", ILL[0], ILL[1], ILL_D, ILL_HP), from: LIV_ABRE + 0.25 },
    H((w, h) => <Sepia w={w} h={h} ate={[450.0, 450.45]} />,
      ILL[0], ILL[1], ILL_D - 0.002, ILL_HP * 1.5 * ILL_D / F, ILL_HP * ILL_D / F, { from: LIV_ABRE + 0.25 }),
    lente(cam9, 5.5, 1088, 1600, <Jornal w={1088} h={1600} />, sai, T8, 438.3)],
  cam: cam9 };

// =====================================================================================================================
// 10 · o café de Paris (450,62 → 456,65): o Conde entra, «VENDIDA» bate na torre em «vender», o «2» em «dos»; «tal vez»:
// ele faz «shh» e a câmera voa até a torre; soco no «ni una»: os carimbos caem. A lupa do arquivo entra e a câmera
// mergulha na lente, que é o arquivo (abertura do capítulo 10).
// =====================================================================================================================
const TOR: V2 = Wp(1140, 230, 33.23), V_ST: V2 = Wp(1140, 250, 33), DOIS: V2 = Wp(1232, 330, 32.9);
const CONDE_F = { x: Wp(560, 850, 10.6)[0], yF: Wp(560, 850, 10.6)[1], d: 10.6, hw: 509 };
const cai = (k: number) => (t: number) => { const u = Math.max(0, t - NI_UNA); return { dy: 2600 * u * u + 60 * u, rot: u * 160 * k, o: 1 - lin(t, NI_UNA + 0.25, NI_UNA + 0.55) }; };
const ANDA = (t: number) => { const e = outC(lin(t, 450.85, 451.4)); return { dx: -820 * (1 - e), dy: -(1 - lin(t, 451.35, 451.5)) * Math.abs(Math.sin(t * 15)) * 12 }; };
const VOO: V2 = [TOR[0] - 40, TOR[1] + 60], Z_VOO = 19.2;
const LUPA_D = 26, LUPA_HP = 82;
const LUPA: V2 = [VOO[0] + 190 * (LUPA_D - Z_VOO - 0.2) / F, VOO[1] - 30 * (LUPA_D - Z_VOO - 0.2) / F];
const DE10: V2 = [VOO[0] + 8, VOO[1] - 4];
const cam10: Key[] = [K(T9, [0, 0], 0, 0), K(451.65, [-140, 70], 1.0, 0, "o"), K(452.35, [-40, -40], 1.25, 0, "io"),
  K(453.5, [90, -110], 1.5, 0.5, "io"), K(454.6, [40, -60], 1.75, 0, "l"),
  K(NI_UNA, VOO, Z_VOO, 0, "io"), K(456.05, DE10, Z_VOO + 0.2, 0, "l"),
  ...mergulho(456.05, B, DE10, Z_VOO + 0.2, LUPA, LUPA_D, LUPA_HP, 8).slice(1)];
const s10: Shot = { a: T9, b: B, fade: 0, hits: [NI_UNA], focus: (t) => (t < 454.7 ? 10.6 : t < NI_UNA ? 10.6 + 22.6 * lin(t, 454.7, NI_UNA) : t < 456.05 ? 33.2 : LUPA_D),
  layers: [FONT, ...nitido(BGP("prof/cen-cafe-paris", DS_CAFE)).map((l, i) => (i >= 2 ? { ...l, to: some(cam10, l.d, T9, B) } : l)),
    { ...P("conde-sorriso", CONDE_F.x, CONDE_F.d, CONDE_F.hw, { swap: [[454.55, "conde-segredo.png"]], mv: ANDA, to: some(cam10, CONDE_F.d, T9, B) }), y: (CONDE_F.yF * F) / CONDE_F.d },
    STAMPL("VENDIDA", V_ST[0], V_ST[1], 33, 900, 452.22, -8, { mv: cai(-1) }),
    H((w, h) => <Stamp txt="2" from={453.4} rot={-14} w={w} h={h} redondo />, DOIS[0], DOIS[1], 32.9, 300, 300, { from: 453.4, mv: cai(1) }),
    H((w, h) => <Lupa w={w} h={h} bg="cen-arquivo-cidade" brilhoAte={456.4} />, LUPA[0], LUPA[1], LUPA_D, 1.6 * LUPA_HP * LUPA_D / F, 1.6 * LUPA_HP * LUPA_D / F,
      { from: 455.88, mv: (t) => { const e = outC(lin(t, 455.88, 456.05)); return { dx: 520 * (1 - e), dy: 380 * (1 - e) }; } })],
  cam: cam10 };

export const SHOTS: Shot[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];
