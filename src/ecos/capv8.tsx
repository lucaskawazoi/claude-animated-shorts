// Capítulo 8 do roteiro v2 (348,82–412,38 s, «la fuga»; PLANO-v2.md linha V7). Uma câmera contínua em sete planos:
// S1 fachada da cadeia federal: os agentes trazem o Conde algemado, um fotógrafo; o vento joga o jornal de 1935 na lente
//    (manchete e parágrafo REAIS do Evening Star 2/9/1935, «escape-proof jail» sublinhado; o nome dele fica fora do recorte);
//    uma foto sépia «1927» é presa no jornal e a câmera mergulha nela
// S2 Crown Point 1927 (sépia): o Conde sai correndo; Dillinger sai pela mesma porta; cartaz «SE BUSCA» + «ENEMIGO PÚBLICO Nº 1»;
//    um lençol cruza a lente
// S3 cela de Manhattan: o lençol sai; o calendário («mañana: JUICIO»); as tiras; a corda; ele sobe para a janela (luz)
// S4 fachada em pleno dia: desce pela corda; a rua; o trapo nos vidros; os curiosos e o guarda olham; PRESO × LIMPIADOR;
//    9 m; cai; some na poeira; a câmera sobe pela corda e entra pela janela aberta
// S5 cela: o bilhete de Victor Hugo no travesseiro; o carcereiro; o calendário dispara até o 28 e a folha cobre a lente
// S6 Pittsburgh: a folha sai; faixa «PITTSBURGH»; os dois carros lado a lado; o Conde desce, ajeita o paletó, «aquí estoy»;
//    o flash do fotógrafo
// S7 a foto do flash pregada no mapa do Serviço Secreto: «20 AÑOS», o fio vermelho até Alcatraz, Watts «10 AÑOS», e o
//    mergulho na foto de Alcatraz, que enche o quadro em 412,38 s.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, T, YELLOW, clamp, mergulho, outC } from "./kit";
import { asp, PX, Wp, pt, face, Pg, H, useNow, lin, vida, nitido, FONT, Retrato, portalL, STAMPL, Fumaca, Cracha, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";

const A = 348.82, B = 412.38;
const T1 = 10704 / 30, T2 = 10973 / 30, T3 = 11148 / 30, T4 = 11744 / 30, T5 = 11969 / 30, T6 = 12214 / 30, BF = 12370 / 30;
const SEP: [number, number] = [1e6, 1e6 + 1];                       // Retrato em sépia constante
const TOM_SEPIA = "sepia(1) contrast(1.1) brightness(0.94)";         // o mesmo filtro do Retrato, para o plano de 1927
const HAND: React.CSSProperties = { fontFamily: "Caveat", fontWeight: 700, color: "#b51f17", whiteSpace: "nowrap", lineHeight: 1 };
const FONTES: Layer = { html: <style>{`@font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };

// ---------- ajudas ----------
const W = (px: number, py: number, d = 10): V2 => Wp(px, py, d);
// pessoa/objeto com os pés (base) no ponto (px, py) da pintura e hp px de pintura de altura (a imagem inteira), na profundidade d
const fig = (src: string, px: number, py: number, hp: number, d = 10, flip = false): Fig => {
  const [x, yF] = Wp(px, py, d); return { src, x, yF, d, hw: (hp * PX * d) / F, flip };
};
const gente = (f: Fig, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, ...extra });
const cabeca = (f: Fig): V2 => face(f.src, f.x, f.hw, f.yF, f.flip);
// caminhar: a camada fica na posição final; antes de t1 ela está deslocada de (ox, oy) em mundo, com passo
const anda = (f: Fig, t0: number, t1: number, ox: number, oy = 0, passo = 6, curva: (p: number) => number = (p) => p) => (t: number) => {
  const p = curva(lin(t, t0, t1)), k = f.d / F;
  return { dx: ((1 - p) * ox) / k, dy: ((1 - p) * oy - (p > 0 && p < 1 ? Math.abs(Math.sin(t * 8.5)) * passo : 0)) / k };
};
// camada presa à tela (cruza a lente): segue a câmera; at(t) dá centro (px a partir do centro da tela), escala, opacidade, giro
type Tela = { x?: number; y?: number; s?: number; o?: number; rot?: number };
const tela = (cam: Key[], D: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Tela, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d: D, sharp: true, ...extra,
  mv: (t) => {
    const [, cx, cy, cz] = camAt(cam, t), p = at(t), dist = D - cz;
    return { dx: ((cx + ((p.x ?? 0) * dist) / F) * F) / D, dy: ((cy + ((p.y ?? 0) * dist) / F) * F) / D, s: ((p.s ?? 1) * dist) / D, o: p.o, rot: p.rot };
  },
});
const Cor: React.FC<{ w: number; h: number; bg: string }> = ({ w, h, bg }) => <div style={{ width: w, height: h, background: bg }} />;

// ---------- peças deste capítulo ----------
// o jornal (Evening Star, 2/9/1935, p. 4): cabeçalho, manchete e o parágrafo da fuga, recortados do original (sem o nome)
const PAG_W = 650, PAG_H = 867;
const linhas = (x: number, y: number, w: number, n: number, gap = 13) => Array.from({ length: n }, (_, i) => (
  <div key={`${x}-${y}-${i}`} style={{ position: "absolute", left: x, top: y + i * gap, width: w * (i % 6 === 5 ? 0.55 : 1), height: 5, background: "rgba(55,48,38,.26)", borderRadius: 2 }} />
));
const Jornal: React.FC = () => {
  const NOW = useNow();
  const sub = outC(lin(NOW, 352.95, 353.4)), nota = lin(NOW, 353.12, 353.95), ano = lin(NOW, 355.87, 356.3);
  const arq = (n: string) => staticFile(`ecos/arquivo/${n}.jpg`);
  return (
    <div style={{ width: PAG_W, height: PAG_H, position: "relative", overflow: "hidden", borderRadius: 4,
      background: "radial-gradient(ellipse at 40% 35%, #f1ead6 0, #e7ddc3 60%, #d9cba8 100%)", boxShadow: "0 18px 46px rgba(0,0,0,.6)" }}>
      <Img src={arq("v8-jornal-cabeca")} maxRetries={10} style={{ position: "absolute", left: 20, top: 16, width: 610, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", left: 18, right: 18, top: 42, height: 4, borderTop: "2px solid #2b261f", borderBottom: "1px solid #2b261f" }} />
      <Img src={arq("v8-jornal-manchete")} maxRetries={10} style={{ position: "absolute", left: 24, top: 58, width: 330, mixBlendMode: "multiply" }} />
      <svg viewBox="0 0 330 14" style={{ position: "absolute", left: 24, top: 276, width: 330, height: 14 }}>
        <path d="M0 7 L15 2 L30 11 L45 3 L60 10 L75 2 L90 11 L105 4 L120 10 L135 3 L150 11 L165 2 L180 10 L195 4 L210 11 L225 3 L240 10 L255 2 L270 11 L285 4 L300 10 L315 3 L330 9"
          fill="none" stroke="rgba(60,50,40,.45)" strokeWidth={1.5} strokeDasharray="4 3" />
      </svg>
      <Img src={arq("v8-jornal-parrafo")} maxRetries={10} style={{ position: "absolute", left: 24, top: 296, width: 330, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", left: 85, top: 341, width: 170 * sub, height: 4, background: "#c0281e", borderRadius: 2, transform: "rotate(-0.6deg)" }} />
      <div style={{ ...HAND, position: "absolute", left: 30, top: 418, fontSize: 36, transform: "rotate(-3deg)", clipPath: `inset(-20% ${(1 - nota) * 100}% -20% 0)` }}>
        ¡De aquí nadie se escapa!
      </div>
      <div style={{ position: "absolute", left: 366, top: 58, width: 2, height: 790, background: "rgba(40,35,28,.55)" }} />
      {linhas(24, 490, 330, 26)}
      {linhas(382, 60, 246, 6)}
      {linhas(382, 300, 246, 42)}
      <div style={{ ...HAND, position: "absolute", left: 450, top: 290, fontSize: 52, clipPath: `inset(-20% ${(1 - ano) * 100}% -20% 0)` }}>1927</div>
    </div>
  );
};
// lençol que cruza a lente (cor já igual à do lençol visto pelo filtro sépia, para o corte não pular)
const Lencol: React.FC<{ w: number; h: number; cor: string }> = ({ w, h, cor }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(96deg, ${cor} 0, ${cor} 230px, rgba(175,160,135,.85) 330px, ${cor} 450px)`,
      clipPath: "polygon(3% 0, 97% 2%, 100% 20%, 98% 45%, 100% 70%, 97% 100%, 2% 98%, 0 75%, 2% 50%, 0 25%)" }} />
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${cor} 0, ${cor} 55%, rgba(0,0,0,0) 56%)`, opacity: 0.55 }} />
  </div>
);
// corda de lençóis com nós, vertical (tiras de pano onduladas e nós com pontas), desenhada de cima para baixo até a fração p
const Corda: React.FC<{ w: number; h: number; de?: number; ate?: number }> = ({ w, h, de, ate }) => {
  const NOW = useNow();
  const p = de === undefined ? 1 : outC(lin(NOW, de, ate ?? de + 0.6));
  const seg = w * 4.2, n = Math.max(2, Math.ceil(h / seg)), sway = Math.sin(NOW * 2.1) * w * 0.08;
  const tira = (y0: number, y1: number, i: number) => {
    const L = w * 0.3, R = w * 0.7, m = (y0 + y1) / 2, o = (i % 2 ? 1 : -1) * w * 0.06;
    return `M ${L + o} ${y0} C ${L - w * 0.1} ${m - seg * 0.2}, ${L + w * 0.12 + o} ${m + seg * 0.2}, ${L + w * 0.02} ${y1} L ${R - w * 0.02} ${y1} C ${R + w * 0.1} ${m + seg * 0.2}, ${R - w * 0.12 + o} ${m - seg * 0.2}, ${R + o} ${y0} Z`;
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", clipPath: `inset(-10% -100% ${(1 - p) * 100}% -100%)`, transform: `skewX(${sway * 0.2}deg)` }}>
      <defs>
        <linearGradient id="pano8" x1="0" x2="1"><stop offset="0" stopColor="#c9bfac" /><stop offset=".45" stopColor="#fbf8ef" /><stop offset="1" stopColor="#cfc5b2" /></linearGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => <path key={`t${i}`} d={tira(i * seg, Math.min(h, (i + 1) * seg), i)} fill="url(#pano8)" stroke="rgba(90,70,50,.45)" strokeWidth={w * 0.03} />)}
      {Array.from({ length: n - 1 }, (_, i) => {
        const y = (i + 1) * seg, s = i % 2 ? 1 : -1;
        return (
          <g key={`n${i}`} stroke="rgba(90,70,50,.5)" strokeWidth={w * 0.03} fill="#f3eee2">
            <path d={`M ${w * 0.5} ${y} l ${s * w * 0.42} ${w * 0.5} l ${s * w * 0.1} ${-w * 0.22} Z`} />
            <path d={`M ${w * 0.5} ${y} l ${-s * w * 0.3} ${-w * 0.55} l ${-s * w * 0.14} ${w * 0.16} Z`} />
            <ellipse cx={w * 0.5} cy={y} rx={w * 0.27} ry={w * 0.2} />
          </g>
        );
      })}
    </svg>
  );
};
// cartaz de procurado (espanhol) com o rosto do Dillinger
const Cartaz: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  const pop = 0.55 + 0.45 * outC((NOW - de) / 0.16);
  const k = w / 160;
  return (
    <div style={{ width: w, height: h, transform: `scale(${pop}) rotate(-2deg)`, background: "linear-gradient(#efe2bf, #dccb9e)", boxShadow: "0 6px 14px rgba(0,0,0,.5)",
      fontFamily: "'Playfair Display', Georgia, serif", color: "#2a1d12", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ fontSize: 30 * k, fontWeight: 900, letterSpacing: 2 * k, marginTop: 6 * k }}>SE BUSCA</div>
      <div style={{ margin: `${4 * k}px auto 0`, width: 104 * k, height: 92 * k, overflow: "hidden", border: `${3 * k}px solid #2a1d12`, background: "#cdbb8c", position: "relative" }}>
        <Img src={staticFile("ecos/v8-dillinger.png")} maxRetries={10}
          style={{ position: "absolute", width: 190 * k, left: -55 * k, top: -62 * k, filter: "grayscale(.6) sepia(.4) contrast(1.1)" }} />
      </div>
      <div style={{ fontSize: 15 * k, fontWeight: 900, marginTop: 6 * k, letterSpacing: 1 * k }}>JOHN DILLINGER</div>
      <div style={{ fontSize: 11 * k, fontWeight: 700, marginTop: 4 * k }}>RECOMPENSA</div>
      <div style={{ fontSize: 22 * k, fontWeight: 900, lineHeight: 1 }}>$10.000</div>
    </div>
  );
};
// carimbo de duas linhas
const Carimbo2: React.FC<{ a: string; b: string; from: number; rot: number; w: number; h: number }> = ({ a, b, from, rot, w, h }) => {
  const NOW = useNow();
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", color: "#c81e1e", border: `${h * 0.06}px solid #c81e1e`, borderRadius: h * 0.1, padding: `${h * 0.04}px ${h * 0.12}px 0`,
        textAlign: "center", lineHeight: 1, transform: `rotate(${rot}deg) scale(${k})`, opacity: 0.92 * clamp((NOW - from) / 0.04), background: "rgba(255,248,235,.35)", whiteSpace: "nowrap" }}>
        <div style={{ fontSize: h * 0.3 }}>{a}</div><div style={{ fontSize: h * 0.42 }}>{b}</div>
      </div>
    </div>
  );
};
// calendário de folhas (setembro de 1935: dia 1 = domingo); do 1 ao 28 entre ini e fim
const DIAS = ["DOMINGO", "LUNES", "MARTES", "MIÉRCOLES", "JUEVES", "VIERNES", "SÁBADO"];
const diaEm = (t: number, ini: number, fim: number) => (t < ini ? 1 : Math.min(28, 1 + Math.floor(lin(t, ini, fim) * 27.999)));
const Folha: React.FC<{ w: number; h: number; dia: number; topo?: boolean; nota?: number }> = ({ w, h, dia, topo = true, nota }) => {
  const NOW = useNow();
  const k = h / 180;
  return (
    <div style={{ width: w, height: h, background: "#f6f1e4", boxShadow: "0 3px 8px rgba(0,0,0,.45)", borderRadius: 3 * k, overflow: "hidden", position: "relative",
      fontFamily: "'Playfair Display', Georgia, serif", textAlign: "center", color: "#231a12" }}>
      {topo ? <div style={{ height: 34 * k, background: "#9b2418", color: "#f6efe0", fontSize: 15 * k, fontWeight: 900, lineHeight: `${34 * k}px`, letterSpacing: 1.5 * k }}>SEPTIEMBRE 1935</div> : null}
      <div style={{ fontSize: 92 * k, fontWeight: 900, lineHeight: 1, marginTop: topo ? 4 * k : 30 * k }}>{dia}</div>
      <div style={{ fontSize: 15 * k, fontWeight: 700, letterSpacing: 1.5 * k }}>{DIAS[(dia - 1) % 7]}</div>
      {nota !== undefined ? (
        <div style={{ ...HAND, position: "absolute", left: 0, right: 0, bottom: 6 * k, fontSize: 22 * k, clipPath: `inset(-20% ${(1 - lin(NOW, nota, nota + 0.5)) * 100}% -20% 0)` }}>
          mañana: ¡JUICIO!
        </div>
      ) : null}
    </div>
  );
};
const Capa: React.FC<{ w: number; h: number; dia: number }> = ({ w, h, dia }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 45%, #fbf7ec 0, #f1eadb 70%, #e4dac4 100%)", position: "relative",
    fontFamily: "'Playfair Display', Georgia, serif", color: "#231a12", textAlign: "center" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 190, height: 92, background: "#9b2418", color: "#f6efe0", fontSize: 58, fontWeight: 900, lineHeight: "92px", letterSpacing: 6 }}>SEPTIEMBRE 1935</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, fontSize: 380, fontWeight: 900, lineHeight: 1 }}>{dia}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, fontSize: 64, fontWeight: 700, letterSpacing: 6 }}>{DIAS[(dia - 1) % 7]}</div>
  </div>
);
const Calendario: React.FC<{ w: number; h: number; ini: number; fim: number; nota: number }> = ({ w, h, ini, fim, nota }) => {
  const NOW = useNow();
  const dia = diaEm(NOW, ini, fim);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.46, top: -h * 0.06, width: w * 0.08, height: w * 0.08, borderRadius: "50%", background: "#3a2a1a" }} />
      <Folha w={w} h={h} dia={dia} nota={dia === 1 ? nota : undefined} />
    </div>
  );
};
// bilhete do travesseiro, à mão
const Bilhete: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 130;
  return (
    <div style={{ width: w, height: h, background: "linear-gradient(170deg, #fbf7ec, #ece2c9)", boxShadow: "0 4px 10px rgba(0,0,0,.4)", transform: "rotate(-5deg)",
      padding: `${10 * k}px ${12 * k}px`, boxSizing: "border-box", fontFamily: "Caveat", fontWeight: 700, color: "#1f2a44", fontSize: 21 * k, lineHeight: 1.08 }}>
      <div>La ley no la hizo Dios,</div>
      <div>y el hombre se puede</div>
      <div>equivocar.</div>
      <div style={{ textAlign: "right", marginTop: 4 * k, fontSize: 19 * k }}>— Victor Hugo</div>
    </div>
  );
};
// seta vertical «9 M» ao lado da corda
const Seta9: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  const p = outC(lin(NOW, de, de + 0.55));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      <g stroke="#ffd84a" strokeWidth={w * 0.09} strokeLinecap="round" fill="none" style={{ filter: "drop-shadow(0 0 2px #000)" }}>
        <path d={`M ${w * 0.2} 2 L ${w * 0.8} 2`} />
        <path d={`M ${w / 2} 2 L ${w / 2} ${2 + (h - 4) * p}`} />
        {p > 0.98 ? <path d={`M ${w * 0.2} ${h - 2} L ${w * 0.8} ${h - 2} M ${w * 0.25} ${h - w * 0.45} L ${w / 2} ${h - 2} L ${w * 0.75} ${h - w * 0.45}`} /> : null}
      </g>
    </svg>
  );
};
// brilhos no vidro limpo
const Brilho: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[[0.3, 0.3, 0], [0.7, 0.55, 0.15], [0.45, 0.78, 0.3]].map(([x, y, a], i) => {
        const q = clamp((NOW - de - a) / 0.18), o = q * (1 - lin(NOW, de + a + 0.5, de + a + 0.9)), s = w * 0.28 * (0.4 + 0.6 * q);
        return (
          <svg key={i} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x * w - s / 2, top: y * h - s / 2, width: s, height: s, opacity: o }}>
            <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" fill="#fffbe8" style={{ filter: "drop-shadow(0 0 3px #fff)" }} />
          </svg>
        );
      })}
    </div>
  );
};
// tira de lençol caindo
const Tira: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.4, background: "linear-gradient(90deg, #d9d0bf, #fffdf6 50%, #d6cdbb)", boxShadow: "0 2px 4px rgba(0,0,0,.35)" }} />
);
// ficha do Watts no mapa
const FichaWatts: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 190;
  return (
    <div style={{ width: w, height: h, background: "#f3eee2", boxShadow: "0 5px 12px rgba(0,0,0,.5)", padding: 8 * k, boxSizing: "border-box", transform: "rotate(3deg)" }}>
      <div style={{ width: "100%", height: 140 * k, overflow: "hidden", position: "relative", background: "#b9b1a0" }}>
        <Img src={staticFile("ecos/v7-watts-mostra.png")} maxRetries={10}
          style={{ position: "absolute", width: 200 * k, left: -36 * k, top: 4 * k, filter: "grayscale(1) contrast(1.1) sepia(.25)" }} />
      </div>
      <div style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 20 * k, color: "#1d1a16", textAlign: "center", marginTop: 6 * k, letterSpacing: 2 * k }}>WATTS</div>
    </div>
  );
};
// palavra escrita à mão, da esquerda para a direita
const Escrito: React.FC<{ txt: string; de: number; w: number; h: number }> = ({ txt, de, w, h }) => {
  const NOW = useNow();
  return <div style={{ ...HAND, width: w, height: h, fontSize: h * 0.85, textAlign: "center", clipPath: `inset(-20% ${(1 - lin(NOW, de, de + 0.5)) * 100}% -20% 0)` }}>{txt}</div>;
};
// fio vermelho entre duas tachinhas (de a até b, em px da camada)
const Fio: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow();
  const p = outC(lin(NOW, de, de + 0.4)), m = 0.06 * h;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      <path d={`M ${m} ${h - m} Q ${w * 0.5} ${h * 0.75} ${w - m} ${m}`} fill="none" stroke="#c4161c" strokeWidth={h * 0.025} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <circle cx={m} cy={h - m} r={h * 0.04} fill="#d11f1f" />
      {p > 0.95 ? <circle cx={w - m} cy={m} r={h * 0.04} fill="#d11f1f" /> : null}
    </svg>
  );
};

// =====================================================================================================================
// S1 · fachada da cadeia federal (348,82 → 356,8) e o jornal que o vento traz
// =====================================================================================================================
const FACH = "cen-detencao-fachada";
const DS_FACH = [40, 31.45, 22.98, 17.14, 6.0], DRUA = 5.95;              // fatias da fachada; a calçada da frente é a p4 (6,0)
const pxw = (px: number, d: number) => (px * PX * d) / F;               // px de pintura → mundo na profundidade d
// os agentes trazem o Conde pela calçada da frente (entram pela esquerda depois de 0,3 s; ≈ 158 px de pintura por segundo)
const CONDE_ALG = fig("conde-algemado", 408, 872, 180, DRUA);
const AGENTES = fig("v8-agentes-andam", 408 - 130, 872, 188, DRUA);
const PLACA = W(640, 222, 22.8);                                       // na frente da fatia p2 (águia), senão ela cobre a placa
const PX0 = -219, PY0 = -220, PD = 3.0;                                  // centro do jornal em mundo e sua profundidade
const pg = (u: number, v: number): V2 => [PX0 + ((u - PAG_W / 2) * PD) / F, PY0 + ((v - PAG_H / 2) * PD) / F];
const MANCH = pg(189, 167), PARAG = pg(189, 358), FOTO = pg(505, 205), FOTO_D = 2.999, FOTO_HP = 153;
// a foto de 1927 = a pintura de Crown Point com o Conde saindo correndo (é o primeiro quadro de S2)
const CP_CONDE = fig("conde-corre", 1000, 800, 222);
const voa = (t: number) => { const e = outC(lin(t, 350.95, 351.42)); return { dx: (1 - e) * 1500, dy: -(1 - e) * 260 - Math.sin(e * Math.PI) * 60, rot: (1 - e) * 26 }; };
const camS1: Key[] = [
  K(A, [0, 0], 0, 0),
  K(349.75, [-200, 120], 1.6, 0, "io"),
  K(350.45, [-200, 80], 1.8, 0, "l"),
  K(350.95, [-250, -260], 1.4, 0, "io"),
  K(351.45, MANCH, 1.3, -1.5, "o"),
  K(352.45, [MANCH[0] + 6, MANCH[1] + 3], 1.45, -1, "l"),
  K(352.95, PARAG, 1.95, 0, "io"),
  K(354.0, [PARAG[0] - 5, PARAG[1] + 2], 2.02, 0.8, "l"),
  K(354.7, [FOTO[0], FOTO[1] + 10], 1.75, 0, "io"),
  K(356.15, [FOTO[0] + 2, FOTO[1] + 12], 1.85, 0, "l"),
  ...mergulho(356.15, T1, [FOTO[0] + 2, FOTO[1] + 12], 1.85, FOTO, FOTO_D, FOTO_HP).slice(1),
];
const s1: Shot = { a: A, b: T1, fade: 0,
  focus: (t) => (t < 350.55 ? DRUA : t < 350.85 ? DRUA + 25.5 * lin(t, 350.55, 350.85) : t < 351.4 ? 31.45 - 28.45 * outC(lin(t, 350.85, 351.4)) : 3.0),
  layers: [FONT, FONTES,
    // na entrada, as fatias nítidas (iguais à foto do portal do capítulo 7); depois de 350,85 s, com profundidade de campo
    ...nitido(BGP("prof/" + FACH, DS_FACH)).map((l) => ({ ...l, to: 350.85 })),
    ...BGP("prof/" + FACH, DS_FACH).map((l) => ({ ...l, from: 350.85 })),
    T("CÁRCEL FEDERAL · MANHATTAN", PLACA[0], PLACA[1], 22.8, 38, 349.72, SIGN, 0, 350.85),
    { ...T("CÁRCEL FEDERAL · MANHATTAN", PLACA[0], PLACA[1], 22.8, 38, 348, SIGN), from: 350.85, sharp: false },
    gente(AGENTES, { mv: anda(AGENTES, A, 351.45, -pxw(415, DRUA), 0, 4) }),
    gente(CONDE_ALG, { d: DRUA - 0.01, mv: anda(CONDE_ALG, A, 351.45, -pxw(415, DRUA), 0, 3) }),
    H(() => <Jornal />, PX0, PY0, PD, (PAG_W * PD) / F, (PAG_H * PD) / F, { from: 350.95, mv: voa }),
    portalL((w, h) => <Retrato bg="v8-cen-crown-point" figs={[CP_CONDE]} w={w} h={h} moldura="foto" sepia={SEP} />, FOTO[0], FOTO[1], FOTO_D, FOTO_HP,
      { from: 354.1, mv: (t) => { const e = outC(lin(t, 354.1, 354.48)); return { dx: (1 - e) * 520, dy: -(1 - e) * 80, rot: (1 - e) * 9 }; } })],
  cam: camS1 };

// =====================================================================================================================
// S2 · Crown Point, 1927, em sépia (356,8 → 365,77): o Conde corre; «Crown Point»; Dillinger sai pela mesma porta;
// cartaz e carimbo; o lençol cruza a lente
// =====================================================================================================================
const PLACA_CP = W(910, 186, 9.98);
const DILL = fig("v8-dillinger", 560, 802, 208);
const DILL_DE: V2 = [W(905, 702)[0] - DILL.x, W(905, 702)[1] - DILL.yF];  // sai pela porta (alto da escada)
const CARTAZ = W(347, 512, 9.97);
const camS2: Key[] = [
  K(T1, [0, 0], 0, 0),
  K(357.7, [200, 200], 2.2, 0, "io"),
  K(358.4, [260, 150], 2.4, 0, "l"),
  K(359.3, [130, -60], 0.5, 0, "io"),
  K(359.95, [140, -40], 0.6, 0, "l"),
  K(360.9, W(900, 600), 2.2, 0, "io"),
  K(361.4, [W(900, 600)[0] - 10, W(900, 600)[1] + 5], 2.35, 0, "l"),
  K(362.1, [-431, 150], 3.6, 0, "io"),
  K(363.2, [-440, 140], 3.8, 1, "l"),
  K(364.4, CARTAZ, 5.4, 0, "io"),
  K(365.3, [CARTAZ[0] + 3, CARTAZ[1] + 2], 5.6, 0, "l"),
  K(T2, [CARTAZ[0] + 4, CARTAZ[1] + 2], 5.65, 0, "l"),
];
const corre = (t: number) => { const p = Math.pow(lin(t, 357.0, 358.7), 1.3); return { ...vida(T1, 0.5)(t), dx: (p * 820 * F) / CP_CONDE.d, dy: (-(p > 0 && p < 1 ? Math.abs(Math.sin(t * 13)) : 0) * 10 * F) / CP_CONDE.d }; };
const s2: Shot = { a: T1, b: T2, fade: 0, tone: TOM_SEPIA,
  focus: (t) => (t < 364 ? 10 : 9.97),
  layers: [FONT, BG("v8-cen-crown-point"),
    T("CÁRCEL DE CROWN POINT", PLACA_CP[0], PLACA_CP[1], 9.98, 32, 358.45, SIGN),
    gente(CP_CONDE, { life: 0, to: 358.8, mv: corre }),
    gente(DILL, { from: 360.85, mv: (t) => { const m = anda(DILL, 361.15, 362.0, DILL_DE[0], DILL_DE[1], 5)(t); return { ...m, o: lin(t, 360.85, 361.1) }; } }),
    H((w, h) => <Cartaz w={w} h={h} de={362.08} />, CARTAZ[0], CARTAZ[1], 9.97, 165, 222, { from: 362.08 }),
    H((w, h) => <Carimbo2 a="ENEMIGO PÚBLICO" b="Nº 1" from={362.68} rot={-12} w={w} h={h} />, CARTAZ[0] + 45, CARTAZ[1] + 78, 9.96, 230, 110, { from: 362.68 }),
    tela(camS2, 6.3, 2300, 1400, <Lencol w={2300} h={1400} cor="#f4f1ea" />, (t) => { const e = lin(t, 365.18, T2); return { x: -2500 * (1 - Math.pow(e, 0.8)), rot: 8 * (1 - e) }; },
      { from: 365.15 })],
  cam: camS2 };

// =====================================================================================================================
// S3 · a cela (365,77 → 371,6): o lençol sai; o calendário; as tiras; a corda até a janela; ele sobe e a luz cobre a lente
// =====================================================================================================================
const CELA = "cen-cela-manhattan";
const RASGA = fig("v8-conde-rasga", 640, 800, 352);
const CAL = W(1060, 235, 9.97);
const CORDA_X = 770, CORDA_C = W(CORDA_X, 625, 9.95);
// conde-corda na cela: a corda da imagem (x 0,82) sobre a corda desenhada; pés no chão no começo, sobe 380 px de pintura
const CORDA_HP = 352 / 0.82, SUBIDA = 380;
const CONDE_CELA: Fig = (() => { const w = ((CORDA_HP * PX) * asp("conde-corda")); const [x, y] = W(CORDA_X, 800 + 0.08 * CORDA_HP); return { src: "conde-corda", x: x - 0.32 * w, yF: y, d: 10, hw: CORDA_HP * PX }; })();
const VIDRO = W(812, 170);
const maosR = pt(RASGA.src, RASGA.x, 0.5, 0.33, RASGA.hw, RASGA.yF);
const camS3: Key[] = [
  K(T2, [-150, 40], 2.0, 0),
  K(366.3, [-150, 110], 2.6, 0, "o"),
  K(366.95, CAL, 4.6, 0, "io"),
  K(367.3, [CAL[0] + 2, CAL[1] + 2], 4.7, 0, "l"),
  K(367.95, maosR, 3.0, 0, "io"),
  K(369.1, [maosR[0] + 10, maosR[1] - 5], 3.2, -1, "l"),
  K(369.75, [CORDA_C[0] - 40, 120], 2.0, 0, "io"),
  K(370.4, [0, 40], 2.4, 0, "l"),
  K(371.05, [VIDRO[0], VIDRO[1] + 120], 4.4, 0, "io"),
  K(T3, VIDRO, 8.2, 0, "i"),
];
const tiras: Layer[] = Array.from({ length: 6 }, (_, i) => {
  const t0 = 367.55 + i * 0.26, r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const x = maosR[0] + (r(1) - 0.5) * 260, d = 9.6;
  return H((w, h) => <Tira w={w} h={h} />, x, maosR[1] + 40, d, 18, 150, { from: t0, to: t0 + 1.6,
    mv: (t) => { const u = t - t0; return { dy: (Math.min(u, 0.9) * 380 * F) / d, rot: (r(2) - 0.5) * 70 + u * (r(3) > 0.5 ? 60 : -60), o: 1 - lin(t, t0 + 1.1, t0 + 1.5) }; } });
});
const s3: Shot = { a: T2, b: T3, fade: 0, atmos: { poeira: 18, seed: 83, raios: { x: 0.5, ang: 24, forca: 0.32 } },
  focus: 10,
  layers: [FONT, FONTES, BG(CELA),
    H((w, h) => <Calendario w={w} h={h} ini={1e6} fim={1e6 + 1} nota={366.45} />, CAL[0], CAL[1], 9.97, 140, 182),
    H((w, h) => <Corda w={w} h={h} de={369.3} ate={369.95} />, CORDA_C[0], CORDA_C[1], 9.95, 34, 350 * PX * 0.995, { from: 369.3 }),
    gente(RASGA, { to: 369.7 }),
    gente(CONDE_CELA, { from: 369.7, mv: (t) => { const p = lin(t, 370.15, 371.45), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; return { dy: -e * SUBIDA * PX, rot: Math.sin(t * 9) * 2 * (p > 0 && p < 1 ? 1 : 0) }; } }),
    ...tiras,
    tela(camS3, 3.2, 2300, 1400, <Lencol w={2300} h={1400} cor="#f0f0dd" />, (t) => { const e = lin(t, T2, 366.32); return { x: 2600 * Math.pow(e, 1.4), rot: -6 * e }; }, { to: 366.35 }),
    tela(camS3, 8.7, 2100, 1250, <Cor w={2100} h={1250} bg="radial-gradient(ellipse, #ffffff 0, #f2f7ff 45%, #e3eefc 100%)" />, (t) => ({ o: Math.pow(lin(t, 371.08, T3 - 0.02), 1.6) }), { from: 371.05 })],
  cam: camS3 };

// =====================================================================================================================
// S4 · a fachada em pleno dia (371,6 → 391,47): desce, a rua, o trapo, os curiosos, PRESO × LIMPIADOR, 9 m, cai, some
// =====================================================================================================================
const R_X = 1020, SILL = 292, FIM_CORDA = 560;                          // corda: da janela aberta até 9 m abaixo
const CORDA_F = W(R_X, (SILL + FIM_CORDA) / 2, 9.95);
// o Conde pendurado: topo da imagem em y de pintura (top); pés pela base da imagem
const CORDA_FHP = 152, LIMPA_FHP = 128, DPEND = 9.9;
const pendura = (src: string, hp: number, ropeFx: number, top: number): Fig => {
  const hw = hp * PX * DPEND / F, w = hw * asp(src), [rx] = W(R_X, 0, DPEND), [, yb] = W(R_X, top + hp, DPEND);
  return { src, x: rx - (ropeFx - 0.5) * w, yF: yb, d: DPEND, hw };
};
const CORDA1 = pendura("conde-corda", CORDA_FHP, 0.82, 285);         // sai da janela
const LIMPA = pendura("conde-limpa", LIMPA_FHP, 0.93, 345);           // no vidro de baixo
const CORDA2 = pendura("conde-corda", CORDA_FHP, 0.82, 330);          // desce
const PX2W = PX * DPEND / F;                                           // px de pintura → mundo na profundidade do Conde
const desce1 = (t: number) => ({ dy: (outC(lin(t, T3, 375.3)) * 50 * PX2W * F) / DPEND });
const TOP_FIM = FIM_CORDA - 0.2 * CORDA_FHP, CHAO = 812;               // segura no fim da corda; depois cai até a calçada
const desce2 = (t: number) => {
  const p = lin(t, 385.3, 388.0), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  let top = 330 + e * (TOP_FIM - 330), rot = Math.sin(t * 7) * 2;
  if (t >= 388.0 && t < 389.49) rot = Math.sin(t * 16) * 6;           // pernas balançando no fim da corda
  if (t >= 389.49) { const q = Math.min(1, (t - 389.49) / 0.46); top = TOP_FIM + q * q * (CHAO - CORDA_FHP - TOP_FIM); rot = 0; }
  if (t >= 389.95) top = CHAO - CORDA_FHP - Math.max(0, Math.sin(((t - 389.95) / 0.2) * Math.PI)) * 6 * (t < 390.15 ? 1 : 0);
  return { dy: ((top - 330) * PX2W * F) / DPEND, rot };
};
const MULT = fig("v8-multidao", 560, 832, 166), CUR = fig("v8-curiosos", 1180, 842, 168), POL = fig("v8-policia", 1372, 848, 176);
const PRESO = W(850, 390, 9.85), LIMP = W(1170, 440, 9.85), SETA = W(1082, (SILL + FIM_CORDA) / 2, 9.88), POEIRA = W(1005, 760, 9.7);
const camS4: Key[] = [
  K(T3, W(1005, 330), 5.0, 0),
  K(372.75, W(960, 330), 1.8, 0, "o"),
  K(373.95, W(900, 690), 2.2, 0, "io"),
  K(374.75, W(995, 345), 6.0, 0, "io"),
  K(375.5, W(990, 365), 6.2, 0, "l"),
  K(376.5, W(982, 392), 6.9, -1, "io"),
  K(377.75, W(986, 396), 7.1, 0, "l"),
  K(378.7, W(1170, 735), 5.0, 0, "io"),
  K(380.35, W(1180, 730), 5.2, 1, "l"),
  K(381.1, [400, 80], 3.5, 0, "io"),                       // o Conde no alto e as cabeças da multidão acima da faixa da legenda
  K(382.3, [395, 85], 3.6, 0, "l"),
  K(383.6, W(1015, 420), 4.2, 0, "io"),
  K(384.02, W(1020, 410), 5.4, 0, "o"),
  K(384.9, W(1020, 412), 5.7, 0, "l"),
  K(385.7, W(1005, 574), 2.6, 0, "io"),
  K(387.9, W(1005, 590), 3.6, 0, "l"),
  K(388.6, W(1003, 614), 5.4, 0, "io"),
  K(389.45, W(1003, 624), 5.6, 0, "l"),
  K(389.95, W(1003, 760), 4.0, 0, "i"),
  K(390.3, W(1003, 760), 3.7, 0, "o"),
  K(390.85, W(1003, 730), 3.4, 0, "l"),
  K(391.25, W(1000, 310), 4.6, 0, "i"),
  K(T4, W(1000, 225), 8.6, 0, "i"),
];
const s4: Shot = { a: T3, b: T4, fade: 0, hits: [384.02, 389.49], atmos: { raios: { x: 0.9, ang: 28, forca: 0.3 } },
  focus: (t) => (t < 378.2 ? DPEND : t < 380.6 ? 10 : DPEND),
  layers: [FONT, BG(FACH),
    H((w, h) => <Corda w={w} h={h} />, CORDA_F[0], CORDA_F[1], 9.95, 26, (FIM_CORDA - SILL) * PX * 0.995),
    gente(MULT, { mv: anda(MULT, 372.3, 374.2, -520, 0, 5) }),
    gente(CUR, { mv: anda(CUR, 372.5, 374.3, 560, 0, 5) }),
    gente(POL, { mv: anda(POL, 373.0, 374.6, 420, 0, 5) }),
    gente(CORDA1, { life: 0, to: 375.26, mv: (t) => ({ ...desce1(t), rot: Math.sin(t * 5) * 2 }) }),
    gente(LIMPA, { life: 0, from: 375.26, to: 385.3, mv: (t) => ({ rot: (t > 376.4 && t < 377.8 ? Math.sin(t * 11) * 3 : Math.sin(t * 3) * 1.5) }) }),
    gente(CORDA2, { life: 0, from: 385.3, to: 390.5, mv: desce2 }),
    H((w, h) => <Brilho w={w} h={h} de={377.2} />, W(985, 410, 9.88)[0], W(985, 410, 9.88)[1], 9.88, 90, 110, { from: 377.2, to: 378.4 }),
    H((w, h) => <Cracha txt="PRESO" from={380.85} risca={381.5} rot={-6} w={w} h={h} />, PRESO[0], PRESO[1], 9.85, 220, 100, { from: 380.85, to: 385.25 }),
    H((w, h) => <Cracha txt="LIMPIADOR DE VENTANAS" from={383.2} risca={1e6} rot={4} w={w} h={h} />, LIMP[0], LIMP[1], 9.85, 330, 80, { from: 383.2, to: 385.25 }),
    H((w, h) => <Seta9 w={w} h={h} de={385.92} />, SETA[0], SETA[1], 9.88, 50, (FIM_CORDA - SILL) * PX * 0.988, { from: 385.92, to: 389.4 }),
    T("9 M", SETA[0] + 75, SETA[1], 9.88, 46, 386.02, YELLOW, 0, 389.4),
    H((w, h) => <Fumaca w={w} h={h} t0={390.2} />, POEIRA[0], POEIRA[1], 9.7, 320, 230, { from: 390.15, to: 391.05 }),
    tela(camS4, 5.7, 2100, 1250, <Cor w={2100} h={1250} bg="radial-gradient(ellipse, #ffffff 0, #f2f7ff 45%, #e3eefc 100%)" />, (t) => ({ o: 1 - lin(t, T3, 371.95) }), { to: 372.0 }),
    tela(camS4, 9.05, 2100, 1250, <Cor w={2100} h={1250} bg="radial-gradient(ellipse, #2a1a0e 0, #1c120a 60%, #120b06 100%)" />, (t) => ({ o: lin(t, 391.12, T4 - 0.02) }), { from: 391.1 })],
  cam: camS4 };

// =====================================================================================================================
// S5 · a cela vazia (391,47 → 398,97): o bilhete no travesseiro; o carcereiro; o calendário dispara até 28; a folha cobre a lente
// =====================================================================================================================
const NOTA = W(388, 476, 9.9);
const GUARDA = fig("v8-guarda", 1010, 800, 352);
const GUARDA_F = cabeca(GUARDA);
const CAL_INI = 397.78, CAL_FIM = 398.62;
const camS5: Key[] = [
  K(T4, NOTA, 6.0, 0),
  K(392.3, [-330, 60], 2.6, 0, "o"),
  K(393.3, [-100, 80], 1.6, 0, "io"),
  K(394.1, NOTA, 7.0, 0, "io"),
  K(396.6, [NOTA[0] + 3, NOTA[1] + 2], 7.2, 0, "l"),
  K(397.3, [GUARDA_F[0], GUARDA_F[1] + 25], 4.2, 0, "io"),
  K(397.75, CAL, 4.8, 0, "io"),
  K(T5, [CAL[0] + 2, CAL[1] + 2], 5.2, 0, "l"),
];
const folhas: Layer[] = Array.from({ length: 6 }, (_, i) => {
  const t0 = CAL_INI + i * 0.14, d = 9.6, r = (k: number) => ((Math.sin(i * 7.31 + k * 3.7) * 9431.17) % 1 + 1) % 1;
  return H((w, h) => <Folha w={w} h={h} dia={1 + Math.round(i * 4.5)} topo={false} />, CAL[0], CAL[1] + 18, d, 140, 150, { from: t0, to: t0 + 0.55,
    mv: (t) => { const u = (t - t0) / 0.55; return { dx: ((r(1) - 0.5) * 900 * u * F) / d, dy: ((-200 * u + 700 * u * u) * F) / d, rot: (r(2) - 0.5) * 160 * u, s: 1 + 1.4 * u, o: 1 - u * u }; } });
});
const s5: Shot = { a: T4, b: T5, fade: 0, atmos: { poeira: 16, seed: 91, raios: { x: 0.5, ang: 24, forca: 0.3 } },
  focus: (t) => (t < 393.0 ? 9.9 : t < 394.0 ? 10 : t < 396.9 ? 9.9 : 10),
  layers: [FONT, FONTES, BG(CELA),
    H((w, h) => <Calendario w={w} h={h} ini={CAL_INI} fim={CAL_FIM} nota={1e6} />, CAL[0], CAL[1], 9.97, 140, 182),
    H((w, h) => <Bilhete w={w} h={h} />, NOTA[0], NOTA[1], 9.9, 205, 132),
    gente(GUARDA, { from: 392.55, mv: anda(GUARDA, 392.55, 393.45, 420, 0, 6, outC) }),
    ...folhas,
    tela(camS5, 6.6, 2100, 1250, <Cor w={2100} h={1250} bg="radial-gradient(ellipse, #2a1a0e 0, #1c120a 60%, #120b06 100%)" />, (t) => ({ o: 1 - lin(t, T4, 391.85) }), { to: 391.9 }),
    tela(camS5, 5.8, 2200, 1300, <Capa w={2200} h={1300} dia={28} />, (t) => { const e = outC(lin(t, 398.5, T5)); return { s: 0.12 + 0.93 * e, rot: -10 * (1 - e) }; }, { from: 398.5 })],
  cam: camS5 };

// =====================================================================================================================
// S6 · Pittsburgh (398,97 → 407,13): a folha voa; «PITTSBURGH»; os dois carros lado a lado; o Conde desce, ajeita o paletó,
// «Bueno, muchachos, aquí estoy»; o flash do fotógrafo
// =====================================================================================================================
const PITT = "cen-pittsburgh-rua";
const FAIXA = W(770, 432, 9.98);
const CARRO_C = fig("v8-auto-a", 600, 905, 250, 8.5), CARRO_A = fig("v8-auto-b", 1085, 858, 214, 9.2);
const CONDE_P = fig("conde-calmo", 720, 928, 282, 8.2);
const AGENTES_P = fig("v8-agentes-dos", 1225, 905, 262, 8.6);
const FOTOG_P = fig("v8-fotografo", 150, 812, 232, 9.3);
const cFace = cabeca(CONDE_P);
// os carros entram pela esquerda lado a lado; o dos agentes encosta, passa à frente e trava (≈ 401,9)
const carro = (f: Fig, de: number, atraso: number) => (t: number) => {
  const p = lin(t, 400.05 + atraso, 401.9), e = 1 - Math.pow(1 - p, 2.2), k = f.d / F;
  const tranco = t > 401.85 && t < 402.1 ? Math.sin(((t - 401.85) / 0.25) * Math.PI) * 6 : 0;
  return { dx: (-(1 - e) * de) / k, dy: (-(p > 0 && p < 1 ? Math.abs(Math.sin(t * 22)) * 3 : 0) - tranco) / k, rot: tranco * 0.15 };
};
const camS6: Key[] = [
  K(T5, [0, -200], 0.8, 0),
  K(399.48, FAIXA, 2.4, 0, "o"),
  K(400.2, [FAIXA[0], FAIXA[1] + 30], 2.6, 0, "l"),
  K(401.0, [-150, 200], 1.6, 0, "io"),
  K(401.9, [-50, 220], 1.8, 0, "o"),
  K(402.9, [cFace[0], cFace[1] + 60], 3.7, 0, "io"),
  K(404.2, [cFace[0] + 5, cFace[1] + 95], 4.6, 0, "io"),
  K(405.3, [100, 290], 2.6, 0, "io"),
  K(406.6, [110, 290], 2.9, 0, "l"),
  K(T6, [112, 290], 3.0, 0, "l"),
];
const s6: Shot = { a: T5, b: T6, fade: 0, hits: [399.48],
  focus: (t) => (t < 400.6 ? 10 : 8.4),
  layers: [FONT, BG(PITT),
    T("PITTSBURGH · 1935", FAIXA[0], FAIXA[1], 9.98, 54, 399.48, SIGN),
    gente(FOTOG_P, { from: 400.4 }),
    gente(CARRO_A, { life: 0, shadow: true, mv: carro(CARRO_A, 2350, 0) }),
    gente(AGENTES_P, { from: 402.0, mv: (t) => ({ ...anda(AGENTES_P, 402.0, 402.9, 180, 0, 5)(t), o: lin(t, 402.0, 402.2) }) }),
    gente(CARRO_C, { life: 0, shadow: true, mv: carro(CARRO_C, 1750, 0.1) }),
    gente(CONDE_P, { from: 402.2, swap: [[403.63, "v8-conde-ajeita.png"], [405.28, "conde-saco.png"]],
      mv: (t) => { const p = outC(lin(t, 402.2, 402.75)); return { dx: (-(1 - p) * 120 * F) / CONDE_P.d, dy: ((1 - p) * 30 * F) / CONDE_P.d, o: lin(t, 402.2, 402.35) }; } }),
    tela(camS6, 1.5, 2200, 1300, <Capa w={2200} h={1300} dia={28} />, (t) => { const e = lin(t, T5, 399.42); return { x: -2700 * e * e, y: -900 * e, rot: -25 * e, s: 1.05 }; }, { to: 399.45 }),
    tela(camS6, 3.7, 2100, 1250, <Cor w={2100} h={1250} bg="radial-gradient(ellipse, #ffffff 0, #fffdf2 50%, #f6f0dc 100%)" />, (t) => ({ o: Math.sqrt(lin(t, 406.97, T6 - 0.02)) }), { from: 406.95 })],
  cam: camS6 };

// =====================================================================================================================
// S7 · o mapa do Serviço Secreto (407,13 → 412,38): a foto do flash, «20 AÑOS»; o fio até Alcatraz; Watts «10 AÑOS»;
// mergulho na foto de Alcatraz (enche o quadro no último quadro do capítulo)
// =====================================================================================================================
const MAPA = "cen-servico-secreto";
const FA = W(830, 250, 9.95), FA_HP = 200, FC = W(1095, 150, 9.95), FC_HP = 130, FW = W(660, 386, 9.95);
// a foto: a mesma rua de Pittsburgh com as mesmas pessoas, em sépia
const FOTO_PITT = [CARRO_A, AGENTES_P, CARRO_C, { ...CONDE_P, src: "conde-saco" }];
const zA = 9.95 * (1 - FA_HP / 1400);
const camS7: Key[] = [
  K(T6, FA, zA, 0),
  K(407.75, [FA[0], FA[1] + 10], 7.0, 0, "o"),
  K(407.95, [FA[0] + 4, FA[1] + 12], 7.3, 0, "o"),
  K(408.7, [(FA[0] + FC[0]) / 2, (FA[1] + FC[1]) / 2], 5.6, 0, "io"),
  K(409.2, FC, 6.6, 0, "io"),
  K(409.9, FW, 6.8, 0, "io"),
  K(411.3, [FW[0] + 4, FW[1] + 3], 7.1, 0, "l"),
  K(411.88, [FW[0] + 5, FW[1] + 4], 7.15, 0, "l"),
  ...mergulho(411.88, BF, [FW[0] + 5, FW[1] + 4], 7.15, FC, 9.95, FC_HP).slice(1),
  K(B, FC, 9.95 * (1 - FC_HP / 1400), 0, "l"),
];
const s7: Shot = { a: T6, b: B, fade: 0, hits: [407.95], atmos: { poeira: 18, seed: 97 },
  focus: 9.95,
  layers: [FONT, FONTES, BG(MAPA),
    H((w, h) => <Fio w={w} h={h} de={408.22} />, (FA[0] + FC[0]) / 2, (FA[1] + FC[1]) / 2, 9.96, Math.abs(FC[0] - FA[0]) + 40, Math.abs(FC[1] - FA[1]) + 40),
    portalL((w, h) => <Retrato bg={PITT} figs={FOTO_PITT} w={w} h={h} moldura="foto" sepia={SEP} />, FA[0], FA[1], 9.95, FA_HP),
    portalL((w, h) => <Retrato bg="cen-alcatraz-ilha" figs={[]} w={w} h={h} moldura="foto" />, FC[0], FC[1], 9.95, FC_HP),
    H((w, h) => <FichaWatts w={w} h={h} />, FW[0], FW[1], 9.95, 150, 192),
    STAMPL("20 AÑOS", FA[0] + 75, FA[1] - 38, 9.94, 190, 407.95, -10),
    H((w, h) => <Escrito txt="ALCATRAZ" de={408.05} w={w} h={h} />, FC[0], FC[1] + 98, 9.95, 190, 44, { from: 408.05 }),
    STAMPL("10 AÑOS", FW[0] + 6, FW[1] + 50, 9.94, 150, 411.06, 8)],
  cam: camS7 };

// O impacto deixa a tela inteira 3 % maior até o fim do plano (motor: + 0,03 enquanto k > 0); para o último quadro ser
// exatamente o cenário de abertura do capítulo 9, o fim do S7 é outro plano sem impacto, com a câmera compensando os 3 %
// (z mais perto do plano das fotos) e devolvendo-os devagar até 409,6 s. Mesmas camadas: o corte em 408,7 s não aparece.
const S7_CORTE = 408.7, D_FOTOS = 9.95;
const camS7b: Key[] = (() => {
  const ts = new Set<number>([S7_CORTE, BF, B]);
  for (let t = S7_CORTE; t < B; t += 0.05) ts.add(Math.round(t * 1000) / 1000);
  for (const k of camS7) if (k[0] > S7_CORTE && k[0] < B) ts.add(k[0]);
  return [...ts].sort((p, q) => p - q).map((t) => {
    const [, x, y, z, r = 0] = camAt(camS7, t), k0 = Math.exp(-(S7_CORTE - 407.95) / 0.17);
    const s = 1 + (0.03 + 0.12 * k0) * (1 - outC(lin(t, S7_CORTE, 409.6)));
    return [t, x, y, D_FOTOS - (D_FOTOS - z) / s, r, "l"] as Key;
  });
})();
const s7a: Shot = { ...s7, b: S7_CORTE };
const s7b: Shot = { ...s7, a: S7_CORTE, hits: undefined, cam: camS7b };

export const SHOTS: Shot[] = [s1, s2, s3, s4, s5, s6, s7a, s7b];
