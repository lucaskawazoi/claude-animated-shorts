// ECS7 longo · capítulo C (blocos 6–8) · T_C (110,53) → FIM (157,77). Montador C, 19/12. Planos:
//   CMP  acampamento (110,53–115,10): abre vazio (costura B → C); os três de costas sobem do pé do quadro em «Ya a salvo»;
//        «tambor» o anel sai do templo no horizonte (impacto); «Miraron arriba» → mergulho no templo do horizonte
//   TE2  o templo de perto (115,10–117,07): três figurinhas sobem contra o fogo («subir»)
//   DIAS o mesmo céu, dez trocas noite/dia (117,07–120,70): contador 1…10 (o «10» em «sonar»), anel e tambor a cada troca,
//        corte a cada 0,27–0,30 s; «10 DÍAS» branco em «diez» com dez marquinhas que acendem uma por troca → mergulho
//   PAT  pátio dentro da cidade (120,70–132,07): cinco espanhóis atados e um guarda, «5» dourado em «cinco»; a besta cai no
//        chão em «ballesta»; a câmera sobe ao templo em «no los subieron»; «Vivos…» o besteiro arma a besta diante do
//        guerreiro que imita; «disparar» a seta sai → entra na porta do pátio (mergulho)
//   FLE  acampamento, na paliçada (132,07–136,30): setas passam no céu; «flechas» a seta crava na paliçada (impacto); o
//        soldado a arranca e a reconhece → mergulho na fogueira
//   CIM  alto do templo à noite (136,30–144,60): o mordomo levado pelos dois guardas atravessa e sai; «18 DÍAS» dourado
//        (impacto em «dieciocho»); a câmera vai à pedra VAZIA → mergulho no braseiro
//   CUA  quarto do velho Bernal (144,60–150,77): rótulo «BERNAL DÍAZ»; cartão real «SU LIBRO · 1632»; ele bate na página;
//        a câmera desce à página que ele escreve → mergulho na página
//   VAC1 a calçada na chuva, vazia, sem cor (150,77–154,70): o capacete de Olea na beira; «Él fue a matar» Olea em desenho
//        de memória, cinza
//   VAC2 a cor volta (154,45–157,73, dissolução): «Los capitanes…» o portal na água mostra os capitães segurando Cortés →
//        mergulho → LAZ = quadro 0 (laço)
import "../ecs7/medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer } from "../vertical/motor";
import type { Shot } from "../ecs7/motor";
import { camAt } from "../ecs7/motor";
import type { Cartao } from "../ecs7/cartoes";
import { F, mergulhoJanela, outC, clamp, medidas, bordasDe } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, PecaImg, largura, brilho } from "../ecs7/pecas";
import type { Pc, Cam } from "../ecs7/pecas";
import { cal0, CalNaFoto } from "../ecs7/filme";
import { FIM, T_C, U, q, OURO } from "./tempos";

// bordas das fatias novas (fatias.py bordas, 19/12 03h1x) até o bordas.json do diretor de arte trazê-las
bordasDe({ "cen-cuarto-p0": [1, 1, 1, 1], "cen-cuarto-p1": [0.628, 0.37, 0, 0], "cen-cuarto-p2": [0.331, 0.801, 0, 0.616], "cen-cuarto-p3": [0, 0.132, 0.598, 0.102],
  "cen-cuarto-p4": [0, 0, 0.576, 0.362], "cen-patio-p0": [1, 1, 1, 1], "cen-patio-p1": [0, 0.206, 0, 0.32], "cen-patio-p2": [0, 0.515, 0, 0.571], "cen-patio-p3": [0, 0.238, 0, 0.24],
  "cen-patio-p4": [0, 0.197, 1, 0.201] });
medidas({ "arquivo/bernal-1632-titulo": { w: 475, h: 435, head: null }, "arquivo/bernal-1632": { w: 1280, h: 1805, head: null } });

const T_TE2 = q(3453), T_DIAS = q(3512), T_PAT = q(3621), T_FLE = q(3962), T_CIM = q(4089), T_CUA = q(4338), T_VAC = q(4523),
  T_VAC2 = q(4641), T_LAZ = q(4732), T_LAZ1 = q(4731); // quadros exatos: FIM − U em ponto flutuante passava do quadro 4732 (montador A, 19/12)
// as dez trocas do céu (quadros): 0,27–0,30 s cada; a 10ª marquinha antes de «sonar» (119,65)
const antes = (t: number) => q(Math.round(t * 30) - 1); // o quadro anterior ao corte, exato
const TS_D = [3512, 3521, 3529, 3538, 3546, 3555, 3563, 3572, 3580, 3589].map(q);

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
const CMP = cena("cen-campamento", [40, 40, 13.93, 9.65, 6], 1024, 1536);
const TEM = cena("cen-templo", [40, 40, 21.92, 11.39, 6], 1024, 1536);
const PAT = cena("cen-patio", [40, 39.54, 25.99, 9.6, 6], 1024, 1536);
const CIM = cena("cen-cima", [40, 40, 22.72, 10.78, 6], 1024, 1536);
const CUA = cena("cen-cuarto", [40, 36.55, 23.82, 9.09, 6], 1024, 1536);
const CAL = cena("cen-calzada", [40, 40, 13.71, 10.03, 6], 1024, 1536);

// ---------- ajudantes ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const pul = (t: number, ts: number[], w = 0.12) => ts.reduce((s, a) => s + Math.exp(-Math.pow((t - a - w) / w, 2)), 0);
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7); // plano que começa num portal: nítido no corte
const fogo = (c: Cena, p: V2, d: number, s: number, extra: Partial<Layer> = {}) => Hc(c, brilho("255,120,45"), p, d, s, s, extra);
// ponto da pintura de c, na profundidade d, que cai em (sx, sy) da tela com a câmera cam; e o tamanho em px da pintura
// que dá H px na tela
const naTelaP = (c: Cena, cam: Cam, [sx, sy]: V2, d: number): V2 => {
  const s = F / (d - cam[2]), wx = cam[0] + (sx - 540) / s, wy = cam[1] + (sy - 960) / s;
  return [c.W / 2 + (wx * F) / d / pxc(c), c.H / 2 + (wy * F) / d / pxc(c)];
};
const tam = (c: Cena, cam: Cam, d: number, H: number) => (H * (d - cam[2])) / (d * pxc(c));
// camada presa à tela (segue a câmera): véu, chuva, contador. d > z da câmera + 0,25 em todo o tempo em que aparece
const tela = (keys: Key[], d: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const { mv, ...resto } = extra;
  return { html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true, ...resto,
    mv: mvs((t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; }, mv) };
};
// peça com filtro (luz do fogo, memória sem cor); py = pé
const PecaF = (c: Cena, p: Pc, filtro: string, extra: Partial<Layer> = {}) => Hc(c, (w, h) => <Img src={img(p.src)} maxRetries={10}
  style={{ width: w, height: h, filter: filtro, transform: p.flip ? "scaleX(-1)" : undefined }} />, [p.px, p.py - p.ph / 2], p.d, largura(p), p.ph, extra);
const sil = (c: Cena, p: Pc, extra: Partial<Layer> = {}) => PecaF(c, p,
  `brightness(0.15) sepia(1) saturate(3) hue-rotate(-25deg) drop-shadow(0 0 ${Math.max(2, p.ph * 0.03)}px rgba(255,150,60,.95)) drop-shadow(0 0 ${Math.max(3, p.ph * 0.07)}px rgba(255,110,40,.6))`, extra);

// ---------- componentes em HTML ----------
// número em código (o mesmo disco dos capítulos A e B)
const Num: React.FC<{ w: number; h: number; ts: number[]; txt: string[]; cor?: string }> = ({ w, h, ts, txt, cor = OURO }) => {
  const NOW = useNow();
  let i = -1;
  ts.forEach((a, k) => { if (NOW >= a) i = k; });
  if (i < 0) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - ts[i]) / 0.2));
  const fs = txt[i].length > 1 ? 0.6 : 0.74;
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.85), 0 ${h * 0.05}px 0 rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * fs, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt[i]}</span>
    </div>
  );
};
// rótulo em faixa escura com aro dourado
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06}px solid ${OURO}`, borderRadius: h * 0.16, padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 }}>{t}</div>
    </div>
  );
};
// letreiro dourado que entra em t0 e leva um soco em t1 («18 DÍAS»)
const Letreiro: React.FC<{ w: number; h: number; t0: number; t1: number; txt: string }> = ({ w, h, t0, t1, txt }) => {
  const NOW = useNow(), k = 0.55 + 0.45 * outC((NOW - t0) / 0.18) + (NOW >= t1 ? 0.28 * (1 - outC((NOW - t1) / 0.22)) : 0);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.82, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.06}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap",
        textShadow: "0 0 34px rgba(255,190,60,.75)", transform: `scale(${k})`, display: "inline-block" }}>{txt}</span>
    </div>
  );
};
// portal redondo (íris): a cena seguinte num círculo que nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; filtro?: string; children: React.ReactNode }> = ({ w, h, t0, t1, filtro, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)`, filter: filtro }}>{children}</div>;
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode, filtro?: string) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1} filtro={filtro}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// anel do tambor: dois anéis que saem a cada batida
const Anel: React.FC<{ w: number; h: number; ts: number[] }> = ({ w, h, ts }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {ts.flatMap((a, i) => [0, 0.2].map((o, j) => {
        const p = clamp(lin(NOW, a, a + 0.9) - o);
        if (NOW < a || p <= 0 || p >= 1) return null;
        return <div key={`${i}-${j}`} style={{ position: "absolute", left: (w / 2) * (1 - p), top: (h / 2) * (1 - p), width: w * p, height: h * p, borderRadius: "50%",
          border: `${w * 0.025}px solid rgba(255,150,80,${0.95 * (1 - p)})`, boxShadow: `0 0 ${w * 0.04}px rgba(255,120,50,${0.8 * (1 - p)})` }} />;
      }))}
    </div>
  );
};
// fogo vivo: chama que treme (três senos) e brasas que sobem; tudo em função do quadro
const Chama: React.FC<{ w: number; h: number; cor: string; f?: number; amp?: number }> = ({ w, h, cor, f = 0, amp = 1 }) => {
  const NOW = useNow(), n = 0.5 * Math.sin(NOW * 17 + f) + 0.3 * Math.sin(NOW * 29 + 2 * f) + 0.2 * Math.sin(NOW * 7.3 + f);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: clamp(0.72 + 0.28 * n), transform: `scale(${1 + 0.09 * amp * n}, ${1 + 0.14 * amp * n})`, transformOrigin: "50% 70%",
    background: `radial-gradient(circle at 50% 60%, rgba(${cor},.9) 0, rgba(${cor},.4) 36%, rgba(${cor},0) 70%)` }} />;
};
// luz do fogo que treme sobre a pedra (onda lenta + tremor; nunca apaga)
const Luz: React.FC<{ w: number; h: number; cor: string; f?: number; o?: number }> = ({ w, h, cor, f = 0, o = 0.3 }) => {
  const NOW = useNow(), n = 0.45 * Math.sin(NOW * 9.5 + f) + 0.35 * Math.sin(NOW * 21 + 1.7 * f) + 0.2 * Math.sin(NOW * 4.1 + f);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: clamp(o * (1 + 0.55 * n)),
    background: `radial-gradient(circle at 50% 50%, rgba(${cor},.85) 0, rgba(${cor},.35) 40%, rgba(${cor},0) 70%)` }} />;
};
const rr = (i: number, k: number, seed: number) => { const x = Math.sin(i * 12.9898 + k * 78.233 + seed * 37.719) * 43758.5453; return x - Math.floor(x); };
const Faiscas: React.FC<{ w: number; h: number; n: number; seed: number; k?: number; larg?: number }> = ({ w, h, n, seed, k = 1, larg = 0.22 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const per = 0.9 + 0.8 * rr(i, 1, seed), u = ((NOW / per + rr(i, 2, seed)) % 1 + 1) % 1, sz = w * k * (0.03 + 0.03 * rr(i, 3, seed));
        const x = w * (0.5 + larg * (rr(i, 4, seed) - 0.5) + 0.12 * k * Math.sin(u * 9 + i) * u), y = h * (1 - u);
        return <div key={i} style={{ position: "absolute", left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, borderRadius: "50%",
          background: u < 0.5 ? "#fff2b0" : "#ffb347", opacity: (1 - u) * Math.min(1, u * 8), boxShadow: `0 0 ${sz * 1.6}px rgba(255,150,50,.95)` }} />;
      })}
    </div>
  );
};
// braseiro vivo (só no CIM): chama com o dobro da oscilação (conserto do crítico, 19/12: a pedra vazia pedia fogo que se mexe)
const vivo = (c: Cena, p: V2, d: number, s: number, f: number, seed: number, t0: number): Layer[] => [
  Hc(c, (w, h) => <Chama w={w} h={h} cor="255,120,45" f={f} amp={2.2} />, p, d, s, s, { mv: aparece(t0, 0.4) }),
  Hc(c, (w, h) => <Chama w={w} h={h} cor="255,200,90" f={f + 1.7} amp={2.2} />, [p[0], p[1] + s * 0.08], d - 0.05, s * 0.5, s * 0.6, { mv: aparece(t0, 0.4) }),
  Hc(c, (w, h) => <Faiscas w={w} h={h} n={16} seed={seed} />, [p[0], p[1] - s * 0.55], d - 0.1, s * 0.75, s * 1.4, { mv: aparece(t0 + 0.1, 0.4) })];
// céu de dia (por cima do céu noturno da pintura, atrás do templo) e o astro: sol nas trocas pares, lua nas ímpares
const idxD = (t: number) => TS_D.filter((a) => t >= a).length;
const dia = (t: number) => idxD(t) % 2 === 0 && idxD(t) > 0;
const CeuDia: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(#7fb6e6 0%, #b9dcf3 48%, rgba(255,226,190,.55) 80%, rgba(255,226,190,0) 100%)" }} />
);
const Astro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (idxD(NOW) === 0) return null;
  return dia(NOW)
    ? <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle, #fffbe6 0, #ffe9a0 34%, rgba(255,214,120,.55) 48%, rgba(255,214,120,0) 70%)" }} />
    : <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.3, top: h * 0.3, width: w * 0.4, height: h * 0.4, borderRadius: "50%", background: "#eef1f6",
        boxShadow: `0 0 ${w * 0.12}px rgba(220,230,255,.7), inset ${-w * 0.1}px ${-w * 0.02}px 0 ${w * 0.02}px #b9c2d2` }} />
    </div>;
};
// «10 DÍAS» (branco com contorno: não é cativo) entra em «diez» e fica; embaixo, dez marquinhas acendem uma por troca
// noite/dia (cada troca dura ≥ 0,27 s). Conserto do crítico (19/12): o contador 1…10 dizia «2» quando a voz dizia «diez».
const DIEZ = 117.478;
const DezDias: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (NOW < DIEZ) return null;
  const k = 0.55 + 0.45 * outC((NOW - DIEZ) / 0.18);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: 70, top: 150, transform: `scale(${k})`, transformOrigin: "35% 50%" }}>
        <div style={{ fontFamily: "Baloo", fontSize: 190, lineHeight: 1, color: "#fff", WebkitTextStroke: "14px #000", paintOrder: "stroke fill", whiteSpace: "nowrap",
          textShadow: "0 8px 0 rgba(0,0,0,.55)" }}>10 DÍAS</div>
        <div style={{ display: "flex", gap: 12, marginTop: 14, marginLeft: 8 }}>
          {TS_D.map((a, i) => {
            const on = NOW >= a, p = on ? 1 - outC((NOW - a) / 0.2) : 0;
            return <div key={i} style={{ width: 52, height: 52, borderRadius: "50%", boxSizing: "border-box", border: "6px solid #000", transform: `scale(${1 + 0.45 * p})`,
              background: on ? "#fff" : "rgba(24,14,8,.62)", boxShadow: on ? "0 0 16px rgba(255,255,255,.95)" : "none" }} />;
          })}
        </div>
      </div>
    </div>
  );
};
const Veu: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: dia(NOW) ? "rgba(255,246,226,.2)" : "rgba(10,12,44,.22)" }} />;
};
// chuva fina presa à tela
const Chuva: React.FC<{ w: number; h: number; n: number; seed: number; a?: number }> = ({ w, h, n, seed, a = 0.5 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const per = 0.32 + 0.22 * rr(i, 1, seed), u = ((NOW / per + rr(i, 2, seed)) % 1 + 1) % 1, len = h * (0.045 + 0.04 * rr(i, 4, seed));
        return <div key={i} style={{ position: "absolute", left: w * (rr(i, 3, seed) * 1.1 - 0.05) + u * h * 0.1, top: -0.12 * h + u * 1.25 * h, width: 2 + 2 * rr(i, 5, seed), height: len,
          background: `linear-gradient(rgba(225,235,245,0), rgba(225,235,245,${a}))`, transform: "rotate(5deg)" }} />;
      })}
    </div>
  );
};
// paliçada de troncos (o lado esquerdo do acampamento)
const Estacas: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 230 620" style={{ filter: "brightness(.78)" }}>
    <defs><linearGradient id="tronco" x1="0" x2="1"><stop offset="0" stopColor="#3e240f" /><stop offset=".45" stopColor="#80522b" /><stop offset="1" stopColor="#33200e" /></linearGradient></defs>
    {[0, 1, 2, 3].map((i) => { const x = 6 + i * 56, top = 20 + (i % 2) * 26;
      return <g key={i}><path d={`M${x} ${top + 34} L${x + 25} ${top} L${x + 50} ${top + 34} L${x + 50} 620 L${x} 620 Z`} fill="url(#tronco)" stroke="#241306" strokeWidth={4} />
        <path d={`M${x + 16} ${top + 70} L${x + 18} 600 M${x + 33} ${top + 120} L${x + 31} 560`} stroke="rgba(30,15,5,.45)" strokeWidth={3} /></g>; })}
    <rect x={0} y={190} width={230} height={14} fill="#2a1a0c" /><rect x={0} y={430} width={230} height={14} fill="#2a1a0c" />
  </svg>
);
const EST_P: V2 = [235, 1090];
const EstacasFoto: React.FC = () => <div style={{ position: "absolute", left: EST_P[0] - 115, top: EST_P[1] - 310 }}><Estacas w={230} h={620} /></div>;

// =====================================================================================================================
// CMP · 110,53 → 115,10 · «Ya a salvo, desde su campamento, los demás oyeron el tambor del templo. Miraron arriba.»
// Abre vazio (o portal de B mostra o acampamento sem ninguém); em «Ya a salvo» os três de costas sobem do pé do quadro;
// a câmera passa por cima dos ombros até o templo no horizonte; o anel e o tambor no fim de «tambor» (impacto) e em
// «templo»; «Miraron arriba» eles erguem a cabeça e a câmera mergulha no templo do horizonte → o templo de perto.
// =====================================================================================================================
const TAMB = [113.33, 113.98];
const W_TE2 = iris(CMP, [700, 400], 38.5, 70, 114.4, antes(T_TE2), TEM);
const K_CMP: Cam = ver(CMP, [690, 450], 13.9, 1.5);
const sCMP: Shot = { a: T_C, b: T_TE2, fade: 0, hits: [TAMB[0]], flash: [], linhas: false, desf: desf(T_C),
  focus: (t) => 9.65 + 4.3 * lin(t, 112.4, 113.2), atmos: { poeira: 10, seed: 31, de: T_C + 0.1 },
  layers: [FONT, ...fatias(CMP),
    fogo(CMP, [210, 1190], 9.6, 300, { mv: aparece(T_C + 0.05, 0.4) }), fogo(CMP, [880, 1070], 9.6, 240, { mv: aparece(T_C + 0.05, 0.4) }),
    fogo(CMP, [700, 405], 39, 80, { mv: aparece(T_C + 0.05, 0.4) }),
    Hc(CMP, (w, h) => <Anel w={w} h={h} ts={TAMB} />, [700, 405], 39, 420, 420, { from: TAMB[0] - 0.05 }),
    Gente(CMP, { src: "soldados-espalda", px: 540, py: 1330, ph: 340, d: 5.95 }, { life: 0.4, from: 110.84,
      mv: (t) => ({ dy: dP(CMP, 300 * (1 - outC(lin(t, 110.86, 111.5))) - 8 * pul(t, TAMB, 0.08) - 14 * outC(lin(t, 114.19, 114.5))),
        o: clamp((t - 110.84) / 0.12), s: 1 + 0.02 * outC(lin(t, 114.19, 114.5)) }) }),
    W_TE2.layer],
  cam: [KV(T_C, [0, 0, 0]), KV(111.9, ver(CMP, [540, 890], 9.65, 1.1), 0, "io"), KV(112.95, ver(CMP, [610, 780], 13.9, 1.28), 0, "io"),
    KV(113.6, ver(CMP, [660, 600], 13.9, 1.36), 0, "o"), KV(114.4, K_CMP, 0, "io"), ...mergulho(114.4, antes(T_TE2), K_CMP, W_TE2)] };

// =====================================================================================================================
// TE2 · 115,10 → 117,07 · «Y vieron subir a sus compañeros.» O templo de perto: três figurinhas escuras sobem contra o
// fogo; a câmera sobe com elas e recua para o céu inteiro (o plano DIAS continua daqui, sem corte de câmera).
// =====================================================================================================================
const K_D0: Cam = ver(TEM, [540, 600], 21.9, 1.3);
const fogosTEM = (t0: number) => [fogo(TEM, [500, 455], 21.4, 150, { mv: aparece(t0, 0.4) }), fogo(TEM, [645, 455], 21.4, 150, { mv: aparece(t0, 0.4) }),
  Hc(TEM, (w, h) => <Chama w={w} h={h} cor="255,150,60" f={1} />, [572, 445], 21.3, 190, 130, { mv: mvs(aparece(t0, 0.4), () => ({ o: 0.6 })) })];
const sTE2: Shot = { a: T_TE2, b: T_DIAS, fade: 0, focus: 21.9, desf: desf(T_TE2), atmos: { poeira: 12, seed: 41, de: T_TE2 + 0.1 },
  layers: [FONT, ...fatias(TEM), ...fogosTEM(T_TE2 + 0.05),
    ...[[548, 820, 64], [556, 760, 61], [549, 702, 58]].map(([px, py, ph], i) => sil(TEM, { src: "atado", px, py, ph, d: 21.5 }, {
      mv: (t) => ({ dy: -dP(TEM, 150 * lin(t, 115.3 + i * 0.12, 116.95) + 3 * Math.abs(Math.sin(t * 12 + i))), o: clamp((t - 115.22 - i * 0.08) / 0.2) }) }))],
  cam: [KV(T_TE2, [0, 0, 0]), KV(116.25, ver(TEM, [556, 720], 21.9, 1.45), 0, "io"), KV(T_DIAS, K_D0, 0, "io")] };

// =====================================================================================================================
// DIAS · 117,07 → 120,70 · «Durante diez días seguidos, el tambor volvió a sonar.» O mesmo céu passa de noite a dia dez
// vezes (céu de dia + sol nas pares, lua nas ímpares, véu claro/escuro), cortes a cada 0,27–0,30 s com o enquadramento
// pulando um pouco; anel do tambor no alto do templo a cada troca; «10 DÍAS» branco preso à tela em «diez» (117,48) e as
// dez marquinhas embaixo acendem uma por troca (a 10ª em 119,63, antes de «sonar»).
// Depois a câmera desce à cidade ao pé do templo e mergulha nela → o pátio.
// =====================================================================================================================
// pátio (definido antes do portal que leva a ele)
const FILA: Pc = { src: "fila-atados", px: 470, py: 1010, ph: 210, d: 9.5 };
const ATA: Pc = { src: "atado", px: 740, py: 1030, ph: 220, d: 9.45 };
const GUA: Pc = { src: "capitan-1", px: 242, py: 1050, ph: 250, d: 9.4 };
const PatFoto: React.FC = () => <><PecaImg p={{ ...FILA, base: true }} /><PecaImg p={{ ...ATA, base: true }} /><PecaImg p={{ ...GUA, base: true }} /></>;
const W_PAT = iris(TEM, [430, 905], 21.6, 70, 119.9, antes(T_PAT), PAT, <PatFoto />);
const K_D1: Cam = ver(TEM, [520, 640], 21.9, 1.2);
// enquadramento que pula em cada troca (corte seco no mesmo céu)
const camD: Key[] = TS_D.slice(1).flatMap((a, i) => {
  const u = (i + 1) / 9, base: Cam = [K_D0[0] + (K_D1[0] - K_D0[0]) * u, K_D0[1] + (K_D1[1] - K_D0[1]) * u, K_D0[2] + (K_D1[2] - K_D0[2]) * u];
  const j: Cam = [base[0] + (i % 2 ? -40 : 40), base[1] + (i % 3 - 1) * 30, base[2] + (i % 2 ? 0.5 : -0.4)];
  const prev: Cam = i === 0 ? K_D0 : [K_D0[0] + (K_D1[0] - K_D0[0]) * (i / 9) + ((i - 1) % 2 ? -40 : 40), K_D0[1] + (K_D1[1] - K_D0[1]) * (i / 9) + ((i - 1) % 3 - 1) * 30,
    K_D0[2] + (K_D1[2] - K_D0[2]) * (i / 9) + ((i - 1) % 2 ? 0.5 : -0.4)];
  return [KV(a - 0.004, prev, 0, "l"), KV(a, j, 0, "l")];
});
const CAM_DIAS: Key[] = [KV(T_DIAS, K_D0), ...camD, KV(119.9, K_D1, 0, "io"), ...mergulho(119.9, antes(T_PAT), K_D1, W_PAT)];
const sDIAS: Shot = { a: T_DIAS, b: T_PAT, fade: 0, focus: 21.9, atmos: { poeira: 12, seed: 43 },
  layers: [FONT, ...fatias(TEM), ...fogosTEM(T_TE2),
    Hc(TEM, (w, h) => <CeuDia w={w} h={h} />, [512, 260], 39.5, 1500, 760, { mv: (t) => ({ o: dia(t) ? 0.94 : 0 }) }),
    Hc(TEM, (w, h) => <Astro w={w} h={h} />, [770, 290], 39, 230, 230),
    Hc(TEM, (w, h) => <Anel w={w} h={h} ts={TS_D} />, [572, 440], 21.2, 380, 380),
    tela(CAM_DIAS, 9.5, <Veu w={1080} h={1920} />, { mv: aparece(T_DIAS - 0.02, 0.01, 119.95, 0.35) }),
    tela(CAM_DIAS, 9.4, <DezDias w={1080} h={1920} />, { mv: aparece(DIEZ - 0.02, 0.01, 120.05, 0.25) }),
    W_PAT.layer],
  cam: CAM_DIAS };

// =====================================================================================================================
// PAT · 120,70 → 132,07 · «Pero a cinco soldados que disparaban ballesta no los subieron. Todavía no. Vivos les servían
// para otra cosa: que les armaran las ballestas y les enseñaran a disparar.» Pátio murado dentro da cidade: cinco
// espanhóis atados (a fila e mais um), um capitão de guarda; «5» dourado em «cinco»; a besta desliza no chão em
// «ballesta»; «no los subieron» a câmera sobe ao templo no céu; «Todavía no» de volta aos presos. «Vivos» o guarda sai, o
// besteiro (sem capacete) entra com a besta e arma; três enquadramentos (conserto do crítico, 19/12: eram ≈ 4,5 s no mesmo
// quadro): «armaran» a câmera pousa no besteiro armando, de perto; «enseñaran» viaja para a direita enquanto o guerreiro
// entra e imita a mira, de perto; «disparar» recua e a seta sai por cima do muro → mergulho → o acampamento.
// =====================================================================================================================
const BAL: Pc = { src: "ballestero-arma", px: 385, py: 1345, ph: 470, d: 7.4 };
const GBA: Pc = { src: "guerrero-ballesta", px: 690, py: 1350, ph: 470, d: 7.45, flip: true }; // 690: fora do enquadramento do besteiro
const GENT = 129.35; // o guerreiro entra logo antes de «enseñaran» (129,875)
const K_P5: Cam = ver(PAT, [495, 920], 9.5, 1.1);
const P5 = naTelaP(PAT, K_P5, [540, 560], 9.3);
const W_FLE = iris(PAT, [690, 175], 9.4, 120, 131.3, antes(T_FLE), CMP, <EstacasFoto />);
const K_PF: Cam = ver(PAT, [650, 420], 9.4, 1.1);
const TIRO = 131.15;
const sPAT: Shot = { a: T_PAT, b: T_FLE, fade: 0, desf: desf(T_PAT), focus: (t) => 9.5 - 2.1 * lin(t, 125.9, 126.6), atmos: { poeira: 8, seed: 61, de: T_PAT + 0.1 },
  layers: [FONT, ...fatias(PAT),
    Gente(PAT, FILA, { life: 0.5 }), Gente(PAT, ATA, { life: 0.5, to: 126.0 }),
    Gente(PAT, GUA, { life: 0.6, flip: false, to: 126.7, mv: (t) => ({ dx: -dP(PAT, 420 * outC(lin(t, 126.0, 126.65))), dy: t > 126 && t < 126.65 ? -dP(PAT, 8 * Math.abs(Math.sin(t * 13))) : 0 }) }),
    Hc(PAT, (w, h) => <Num w={w} h={h} ts={[121.14]} txt={["5"]} />, P5, 9.3, tam(PAT, K_P5, 9.3, 200), tam(PAT, K_P5, 9.3, 200), { from: 121.14, mv: aparece(121.14, 0.01, 123.6, 0.2) }),
    L(PAT, { src: "obj-ballesta", px: 560, py: 1100, ph: 100, d: 9.0 }, { from: 122.7, to: 126.0,
      mv: (t) => { const p = outC(lin(t, 122.7, 123.02)); return { dx: dP(PAT, 380 * (1 - p)), rot: 25 * (1 - p) - 6 * Math.sin(lin(t, 123.0, 123.3) * Math.PI) }; } }),
    Gente(PAT, BAL, { life: 0.5, from: 125.95, mv: (t) => ({ dx: -dP(PAT, 480 * (1 - outC(lin(t, 125.95, 126.55)))), dy: t < 126.55 ? -dP(PAT, 9 * Math.abs(Math.sin(t * 13))) : 0,
      rot: 3.5 * Math.sin((t - 127.2) * 9) * (t > 127.2 && t < 129.6 ? 1 : 0), o: clamp((t - 125.95) / 0.1) }) }),
    Gente(PAT, GBA, { life: 0.5, from: GENT, mv: (t) => ({ dx: dP(PAT, 420 * (1 - outC(lin(t, GENT, GENT + 0.5))) + 14 * Math.exp(-Math.pow((t - TIRO - 0.06) / 0.08, 2))),
      dy: t < GENT + 0.5 ? -dP(PAT, 9 * Math.abs(Math.sin(t * 13))) : 0, o: clamp((t - GENT) / 0.1),
      rot: (t > 129.95 && t < 130.95 ? 2.5 * Math.sin((t - 129.95) * 9) : 0) + 5 * Math.exp(-Math.pow((t - TIRO - 0.05) / 0.1, 2)) }) }),
    // a seta sai da besta em «disparar» e sobe por cima do muro (rumo ao acampamento): a câmera sobe com ela
    L(PAT, { src: "obj-saeta", px: 826, py: 975, ph: 42, d: 7.3, flip: true, rot: -125 }, { from: TIRO, to: 131.5,
      mv: (t) => { const p = lin(t, TIRO, 131.48); return { dx: -dP(PAT, 95 * p), dy: -dP(PAT, 800 * p), s: 1 - 0.5 * p }; } }),
    W_FLE.layer],
  cam: [KV(T_PAT, [0, 0, 0]), KV(121.35, K_P5, 0, "io"), KV(122.6, ver(PAT, [640, 930], 9.5, 1.45), 0, "io"), KV(123.25, ver(PAT, [580, 990], 9.0, 1.33), 0, "io"),
    KV(124.3, ver(PAT, [500, 905], 9.5, 1.13), 0, "io"), KV(125.25, ver(PAT, [690, 900], 9.5, 1.55), 0, "io"), KV(126.75, ver(PAT, [450, 950], 7.4, 1.15), 0, "io"),
    KV(127.75, ver(PAT, [420, 1010], 7.4, 1.45), 0, "io"), // «otra cosa»: empurra no besteiro
    KV(128.45, ver(PAT, [386, 1078], 7.4, 2.25), 0, "io"), KV(129.45, ver(PAT, [383, 1070], 7.4, 2.35), 0, "l"), // «armaran»: de perto, mãos na besta
    KV(129.9, ver(PAT, [695, 1105], 7.45, 2.05), 0, "io"), KV(130.6, ver(PAT, [700, 1100], 7.45, 2.12), 0, "l"), // «enseñaran»: o guerreiro mira
    KV(131.0, ver(PAT, [730, 1000], 7.45, 1.5), 0, "io"), // «disparar»: recua no guerreiro e a seta sai
    KV(131.3, K_PF, 0, "io"), ...mergulho(131.3, antes(T_FLE), K_PF, W_FLE)] };

// =====================================================================================================================
// FLE · 132,07 → 136,30 · «Y al campamento español empezaron a llegar flechas de sus propias ballestas.» O acampamento
// pela paliçada: os três soldados de costas (os do começo do capítulo) sobem do pé do quadro logo depois do corte e olham
// o céu (conserto do crítico, 19/12: ≈ 0,7 s de paliçada e chão vazios); duas setas passam no céu em «empezaron a llegar»
// e eles se encolhem; em «flechas» correm para a direita e somem sob o flash; a seta crava no tronco (impacto); o soldado
// entra e a arranca, segura à altura do rosto e reconhece a pena; a câmera vai ao rosto e mergulha na fogueira → o alto do
// templo. (A tela não diz que as setas feriram alguém.)
// =====================================================================================================================
const CRAVA = 134.1;
const SF: Pc = { src: "soldado-flecha", px: 540, py: 1370, ph: 560, d: 6.6 };
const passa = (t0: number, y0: number) => L(CMP, { src: "obj-saeta", px: 900, py: y0, ph: 50, d: 13.5, rot: 24 }, { from: t0, to: t0 + 0.4,
  mv: (t) => { const p = lin(t, t0, t0 + 0.38); return { dx: -dP(CMP, 820 * p), dy: dP(CMP, 160 * p * p), o: p < 0.95 ? 1 : 0 }; } });
const W_CIM = iris(CMP, [880, 1050], 9.55, 60, 135.5, antes(T_CIM), CIM);
const K_FS: Cam = ver(CMP, [520, 870], 6.6, 1.85);
const sFLE: Shot = { a: T_FLE, b: T_CIM, fade: 0, desf: desf(T_FLE), hits: [CRAVA], flash: [CRAVA], focus: (t) => 9.6 - 2.8 * lin(t, 132.4, 133.2),
  atmos: { poeira: 10, seed: 71, de: T_FLE + 0.1 },
  layers: [FONT, ...fatias(CMP),
    fogo(CMP, [210, 1190], 9.6, 300, { mv: aparece(T_FLE + 0.05, 0.4) }), fogo(CMP, [880, 1070], 9.6, 240, { mv: aparece(T_FLE + 0.05, 0.4) }),
    fogo(CMP, [700, 405], 39, 80, { mv: aparece(T_FLE + 0.05, 0.4) }),
    passa(132.85, 600), passa(133.3, 680),
    Gente(CMP, { src: "soldados-espalda", px: 520, py: 1170, ph: 280, d: 7.4 }, { life: 0.4, from: T_FLE + 0.03, to: 134.15,
      mv: (t) => ({ dx: dP(CMP, 520 * outC(lin(t, 133.8, 134.15))), dy: dP(CMP, 330 * (1 - outC(lin(t, T_FLE + 0.05, 132.6))) + 10 * pul(t, [132.95, 133.4], 0.08)
        - (t > 133.8 && t < 134.15 ? 8 * Math.abs(Math.sin(t * 14)) : 0)), o: clamp((t - T_FLE - 0.03) / 0.12) * (1 - lin(t, 134.02, 134.15)), // somem sob o flash de 134,1
        s: 1 - 0.03 * pul(t, [132.95, 133.4], 0.08) }) }),
    Hc(CMP, (w, h) => <Estacas w={w} h={h} />, EST_P, 6.9, 230, 620),
    L(CMP, { src: "obj-saeta", px: 350, py: 905, ph: 70, d: 6.85, rot: 25 }, { from: CRAVA - 0.14, to: 134.32,
      mv: (t) => ({ dx: dP(CMP, 700 * (1 - lin(t, CRAVA - 0.14, CRAVA)) + 70 * lin(t, 134.2, 134.32)), dy: -dP(CMP, 40 * (1 - lin(t, CRAVA - 0.14, CRAVA))),
        rot: t > CRAVA ? 5 * Math.sin((t - CRAVA) * 70) * Math.exp(-(t - CRAVA) / 0.12) : 0, o: 1 - lin(t, 134.26, 134.32) }) }),
    Gente(CMP, SF, { life: 0.5, from: 134.15, mv: (t) => ({ dx: -dP(CMP, 50 * (1 - outC(lin(t, 134.15, 134.4)))), o: clamp((t - 134.15) / 0.08) * (1 - lin(t, 135.5, 135.72)),
      rot: 2 * Math.sin((t - 134.5) * 5) * (t > 134.5 ? 1 : 0) }) }),
    W_CIM.layer],
  cam: [KV(T_FLE, [0, 0, 0]), KV(133.05, ver(CMP, [420, 880], 6.9, 1.35), 0, "io"), KV(133.95, ver(CMP, [330, 915], 6.9, 1.9), 0, "io"),
    KV(134.2, ver(CMP, [335, 912], 6.9, 1.94), 0, "l"), KV(134.7, ver(CMP, [480, 900], 6.6, 1.6), 0, "io"), KV(135.5, K_FS, 0, "io"), ...mergulho(135.5, antes(T_CIM), K_FS, W_CIM)] };

// =====================================================================================================================
// CIM · 136,30 → 144,60 · «Al mayordomo lo dejaron para el final: dieciocho días vivo. Y en lo alto del templo, el lugar
// que esperaba a Cortés se quedó vacío.» O alto do templo à noite: o mordomo, seguro pelos dois guardas, atravessa na
// frente (luz do fogo) e sai pela esquerda — nunca perto da pedra; «18 DÍAS» dourado entra em «dieciocho» e leva o soco no
// fim da palavra (impacto); a câmera sobe ao alto e empurra até a pedra VAZIA; mergulho no braseiro → o quarto.
// =====================================================================================================================
const BV: Pc = { src: "bernal-viejo", px: 690, py: 1130, ph: 560, d: 12.5 };
const CuaFoto: React.FC = () => <PecaImg p={{ ...BV, base: true }} />;
const W_CUA = iris(CIM, [855, 470], 22.4, 70, 143.95, antes(T_CUA), CUA, <CuaFoto />);
const K_C: Cam = ver(CIM, [580, 850], 10.78, 1.72); // fim do empurrão na pedra vazia (era 1,52)
const K18: Cam = ver(CIM, [512, 760], 10.78, 1.08);
const D18 = 13, P18 = naTelaP(CIM, K18, [540, 520], D18);
const S18 = 139.03;
const sCIM: Shot = { a: T_CIM, b: T_CUA, fade: 0, hits: [S18], flash: [S18], linhas: false, desf: (t) => desf(T_CIM)(t) * (0.55 + 0.45 * lin(t, 143.95, 144.3)),
  focus: (t) => 10.8 - 4 * lin(t, 136.4, 136.9) + 4 * lin(t, 139.6, 140.2) + 11.4 * lin(t, 144.05, 144.5), atmos: { poeira: 14, seed: 51, de: T_CIM + 0.1 },
  layers: [FONT, ...fatias(CIM), ...vivo(CIM, [170, 420], 22.5, 300, 0, 61, T_CIM), ...vivo(CIM, [855, 420], 22.5, 300, 2.1, 67, T_CIM),
    Hc(CIM, (w, h) => <Faiscas w={w} h={h} n={32} seed={73} k={0.42} larg={0.95} />, [520, 640], 12.5, 760, 900, { mv: aparece(T_CIM + 0.1, 0.4) }),
    Hc(CIM, (w, h) => <Chama w={w} h={h} cor="255,150,70" f={4} />, [512, 900], 10.74, 560, 150, { mv: mvs(aparece(T_CIM, 0.4), () => ({ o: 0.22 })) }),
    Hc(CIM, (w, h) => <Luz w={w} h={h} cor="255,135,50" f={0.7} o={0.32} />, [300, 760], 10.7, 620, 760, { mv: aparece(141.2, 0.6) }),
    Hc(CIM, (w, h) => <Luz w={w} h={h} cor="255,150,60" f={3.1} o={0.36} />, [790, 720], 10.7, 620, 760, { mv: aparece(141.2, 0.6) }),
    PecaF(CIM, { src: "mayordomo-preso", px: 1000, py: 1290, ph: 400, d: 6.7 }, "brightness(.62) saturate(.85) sepia(.15)", { from: 136.3, to: 140.1,
      mv: (t) => ({ dx: -dP(CIM, 860 * lin(t, 136.3, 140.0)), dy: -dP(CIM, 7 * Math.abs(Math.sin(t * 7))) }) }),
    Hc(CIM, (w, h) => <Letreiro w={w} h={h} t0={138.49} t1={S18} txt="18 DÍAS" />, P18, D18, tam(CIM, K18, D18, 200) * 4.2, tam(CIM, K18, D18, 200),
      { from: 138.49, mv: aparece(138.49, 0.01, 140.45, 0.3) }),
    W_CUA.layer],
  cam: [KV(T_CIM, [0, 0, 0]), KV(137.45, ver(CIM, [600, 880], 10.78, 1.1), 0, "io"), KV(138.4, K18, 0, "io"), KV(139.9, ver(CIM, [470, 790], 10.78, 1.12), 0, "io"),
    KV(141.5, ver(CIM, [512, 620], 10.78, 1.2), 0, "io"), KV(142.2, ver(CIM, [530, 830], 10.78, 1.3), 0.3, "io"),
    KV(143.95, K_C, 1.0, "l"), ...mergulho(143.95, antes(T_CUA), K_C, W_CUA)] };

// =====================================================================================================================
// CUA · 144,60 → 150,77 · «Años después, Bernal Díaz escribió: pregúntenle a Olea cuántas veces le salvó la vida a
// Cortés.» O quarto à luz de vela: o velho Bernal escreve à mesa; rótulo «BERNAL DÍAZ» colado nele; o cartão real do
// livro (SU LIBRO · 1632) à esquerda, no alto; ele bate na página em «Olea» e «veces»; a câmera desce à página e mergulha
// nela (a memória) → a calçada na chuva.
// =====================================================================================================================
const VAC_TOM = "saturate(.45) brightness(.86) contrast(1.04)";
const CAS: Pc = { src: "obj-casco-olea", px: 790, py: 1180, ph: 90, d: 5.85 };
const CascoFoto: React.FC = () => <PecaImg p={CAS} />;
const W_VAC = iris(CUA, [610, 852], 9.0, 200, 149.95, antes(T_VAC), CAL, <CascoFoto />, VAC_TOM);
const K_W: Cam = ver(CUA, [610, 820], 9.0, 1.3); // a página (a janela descolava as fatias da frente: confere.ts, 03h2x)
const BATE = [147.95, 148.85];
const K_B: Cam = ver(CUA, [620, 640], 12.5, 1.25, -110);
const sCUA: Shot = { a: T_CUA, b: T_VAC, fade: 0, desf: desf(T_CUA), focus: (t) => 12.5 + 11 * lin(t, 149.0, 149.9),
  layers: [FONT, ...fatias(CUA),
    Hc(CUA, (w, h) => <Chama w={w} h={h} cor="255,190,90" f={0.5} />, [293, 700], 9.0, 150, 190, { mv: aparece(T_CUA + 0.05, 0.4) }),
    Hc(CUA, (w, h) => <Chama w={w} h={h} cor="255,160,70" f={2.3} />, [330, 820], 9.0, 520, 260, { mv: mvs(aparece(T_CUA + 0.05, 0.4), () => ({ o: 0.3 })) }),
    Gente(CUA, BV, { life: 0.5, shadow: false, mv: (t) => ({ rot: -3.5 * pul(t, BATE, 0.07) + 1.2 * Math.sin((t - T_CUA) * 4) * (t < 147.6 ? 1 : 0), dy: dP(CUA, 6 * pul(t, BATE, 0.07)) }) }),
    Hc(CUA, (w, h) => <Faixa w={w} h={h} t="BERNAL DÍAZ" from={145.42} fs={0.5} lado={0.22} />, [690, 800], 12.3, 270, 62, { from: 145.42, mv: aparece(145.42, 0.01, 147.6, 0.2) }),
    W_VAC.layer],
  cam: [KV(T_CUA, [0, 0, 0]), KV(145.6, K_B, 0, "io"), KV(148.9, ver(CUA, [600, 660], 12.5, 1.32, -110), 0, "l"), KV(149.95, K_W, 0, "io"), ...mergulho(149.95, antes(T_VAC), K_W, W_VAC)] };

// =====================================================================================================================
// VAC1 · 150,77 → 154,70 · «Pero Olea había muerto en esa calzada. Él fue a matar.» A calçada na chuva, vazia e sem cor;
// a câmera vai ao capacete de Olea na beira da água; «Él fue a matar» Olea aparece em desenho de memória, cinza, e dá o
// golpe; some antes dos capitães.
// VAC2 · 154,45 → 157,73 · «Los capitanes, a llevárselo vivo.» A cor volta (dissolução); a chuva para; na água abre o
// portal com os capitães segurando Cortés (o quadro 0) → mergulho → LAZ.
// =====================================================================================================================
const OG: Pc = { src: "olea-golpe", px: 600, py: 1250, ph: 300, d: 5.8 };
const K_V: Cam = ver(CAL, [515, 950], 9.9, 1.18);
const W_LAZ = iris(CAL, [512, 980], 9.9, 260, 154.75, T_LAZ1, CAL, <CalNaFoto />);
const CAM_VAC: Key[] = [KV(T_VAC, [0, 0, 0]), KV(152.5, ver(CAL, [760, 1130], 5.85, 1.5), 0, "io"), KV(153.15, ver(CAL, [750, 1135], 5.85, 1.55), 0, "l"),
  KV(153.9, ver(CAL, [600, 1025], 5.8, 1.2), 0, "io"), KV(154.55, ver(CAL, [585, 1010], 5.8, 1.18), 0, "l"), KV(155.45, K_V, 0, "io")];
const CAM_VAC2: Key[] = [...CAM_VAC, ...mergulho(155.45, T_LAZ1, K_V, W_LAZ).slice(1)];
const chuva = (keys: Key[], extra: Partial<Layer> = {}) => [tela(keys, 4.9, <Chuva w={1080} h={1920} n={110} seed={7} />, extra),
  tela(keys, 4.95, <Chuva w={1080} h={1920} n={60} seed={11} a={0.3} />, extra)];
const sVAC1: Shot = { a: T_VAC, b: T_VAC2, fade: 0, tone: VAC_TOM, desf: desf(T_VAC), focus: (t) => 9.6 - 3.8 * lin(t, 151.2, 152.2),
  layers: [FONT, ...fatias(CAL), L(CAL, CAS),
    PecaF(CAL, OG, "grayscale(1) brightness(1.12) contrast(1.1)", { from: 153.2, mv: mvs(aparece(153.2, 0.25, 154.35, 0.3), (t) => ({ o: 0.88,
      dx: dP(CAL, -30 * (1 - outC(lin(t, 153.2, 153.5))) + 26 * Math.exp(-Math.pow((t - 153.82) / 0.1, 2))), rot: -4 * Math.exp(-Math.pow((t - 153.82) / 0.1, 2)) })) }),
    ...chuva(CAM_VAC, { mv: aparece(T_VAC + 0.05, 0.4) })],
  cam: CAM_VAC };
const sVAC2: Shot = { a: T_VAC2, b: T_LAZ, fade: 0.5, desf: (t) => 1 - lin(t, 156.4, 157.2), focus: 9.9,
  layers: [FONT, ...fatias(CAL), L(CAL, CAS, { mv: aparece(T_VAC2, 0.01, 155.6, 0.4) }), ...chuva(CAM_VAC2, { to: 155.7, mv: (t) => ({ o: 1 - lin(t, 154.7, 155.6) }) }), W_LAZ.layer],
  cam: CAM_VAC2 };

// LAZ · último quadro = quadro 0 (relógio das camadas congelado em 0; câmera em z = 0; tudo nítido)
const sLAZ: Shot = { a: T_LAZ, b: FIM + 1, fade: 0, focus: 10, clock: () => 0, desf: () => 0, layers: cal0(), cam: [KV(T_LAZ1, [0, 0, 0])] };

export const SHOTS_C: Shot[] = [sCMP, sTE2, sDIAS, sPAT, sFLE, sCIM, sCUA, sVAC1, sVAC2, sLAZ];
export const SHOTS = SHOTS_C; // para o confere.ts (bordas)

// prova real: a página de rosto do livro de Bernal (impresso em 1632), recorte do título legível; ≥ 1,5 s inteiro na tela
export const CARTOES_C: Cartao[] = [
  { src: "bernal-1632-titulo", a: 145.85, b: 148.15, w: 500, titulo: "SU LIBRO · 1632", rot: -2.5, foco: [0.5, 0.45] },
];
