// Legenda igual à do canal (filme.py, «# ---- legenda»): até 3 palavras ou até a pontuação; pedaço de menos de 0,3 s junta com o
// seguinte; números por extenso viram algarismos; sem „ “; Anton 92 px (66 se passar de 3 palavras ou tiver 24+ letras), cor FACE,
// contorno 12 px TINTA, palavra-chave em âmbar, faixa em y = 1010, entra com escala 0,85 → 1 em 0,12 s (back.out(2)).
// palavras.json já está no relógio do filme (voz + 0,25 s).
import React from "react";
import { AbsoluteFill } from "remotion";
import W0 from "./palavras.json";
import { AMBAR, FACE, TINTA, backOut, useNow } from "./kit";

type Word = { text: string; start: number; end: number };
const CHAVE = new Set(["kirche", "amt", "taufbuch", "buch", "namen", "name", "kirchensteuer", "austritt", "austrittst", "austreten", "ausgetreten",
  "bismarck", "standesamt", "amtsgericht", "fürst", "jünger", "staat", "taufe", "richter", "stempel", "bleiben", "zwang", "kulturkampf"]);
const NUM: Record<string, string> = { ersten: "Ersten", "dreißig": "30", sechs: "6", "zweitausendzwölf": "2012", zweitausendzweiundzwanzig: "2022",
  "fünfzehnhundertfünfundfünfzig": "1555", achtzehnhundertdreiundsiebzig: "1873" };
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}_]/gu, "");               // = re.sub(r"[^\wäöüß]", "", s.lower())

// o alinhamento às vezes põe duas palavras no mesmo instante: separa (legenda com duração ≤ 0 ficaria na tela)
// episódio: fazLegenda(palavras, palavras-chave em âmbar, números por extenso → algarismos) no index dele
export const fazLegenda = (W0: Word[], CHAVE: Set<string>, NUM: Record<string, string>) => {
const dig = (s: string) => s.replace(/[\p{L}\p{N}_]+/gu, (m) => NUM[m.toLowerCase()] ?? m);
const W: Word[] = W0.map((w) => ({ ...w }));
for (let i = 1; i < W.length; i++) { W[i].start = Math.max(W[i].start, W[i - 1].start + 0.08); W[i].end = Math.max(W[i].end, W[i].start + 0.05); }

const peds: Word[][] = [];
let cur: Word[] = [];
for (const w of W) { cur.push(w); if (cur.length === 3 || ".,:?!“".includes(w.text.slice(-1))) { peds.push(cur); cur = []; } }
if (cur.length) peds.push(cur);
for (let j = peds.length - 2; j >= 0; j--) if (peds[j + 1][0].start - peds[j][0].start < 0.3) peds[j] = peds[j].concat(peds.splice(j + 1, 1)[0]);

type Seg = { t0: number; t1: number; size: number; parts: { txt: string; chave: boolean }[] };
const LEGENDAS: Seg[] = peds.map((p, j) => {
  const parts = p.map((w) => ({ txt: dig(w.text).replace(/[„“]/g, ""), chave: CHAVE.has(norm(w.text)) }));
  const plano = parts.map((q) => q.txt).join(" ");
  return { t0: p[0].start, t1: j + 1 < peds.length ? peds[j + 1][0].start : p[p.length - 1].end + 0.4, parts,
    size: p.length <= 3 && plano.length < 24 ? 92 : 66 };
});

const Legenda: React.FC = () => {
  const t = useNow();
  const s = LEGENDAS.find((g) => t >= g.t0 && t < g.t1);
  if (!s) return null;
  const k = 0.85 + 0.15 * backOut((t - s.t0) / 0.12, 2);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1010, textAlign: "center", fontFamily: "Anton", fontSize: s.size, lineHeight: 1.05,
        color: FACE, WebkitTextStroke: `12px ${TINTA}`, paintOrder: "stroke fill", transform: `scale(${k})` }}>
        {s.parts.map((q, i) => <React.Fragment key={i}>{i ? " " : ""}{q.chave ? <span style={{ color: AMBAR }}>{q.txt}</span> : q.txt}</React.Fragment>)}
      </div>
    </AbsoluteFill>
  );
};
return { LEGENDAS, Legenda };
};
export const { LEGENDAS, Legenda } = fazLegenda(W0 as Word[], CHAVE, NUM);   // a amostra de 40 s
