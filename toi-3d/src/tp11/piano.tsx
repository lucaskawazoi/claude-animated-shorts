// O piano de armário que atravessa a rua em cima de um carrinho baixo, com dois carregadores: um puxa a corda, o outro empurra. Zero no chão, no meio; o teclado olha para +z; anda para +z do grupo quando `ry` aponta o caminho pelo lado (+x do piano é a frente do carrinho).
//   <PianoDeRua p={[…]} ry={PI / 2} t={t} cam={cam} anda={1} susto={0} tampa={0..1} nota={[tecla, força]} />       <Piano … /> sozinho, sem ninguém
// Quem cuidou dele: a dona da escola de música, quarenta anos. O verniz foi embora onde a mão apoia, falta uma tecla (uma rolha pintada faz a vez) e o canto de baixo foi roído pelo mesmo cachorro.
import React from "react";
import { Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { blend } from "../v4/atuar";
import { P0 } from "../v4/l1-util";
import { PI, V3, cl, rnd } from "../v4/num";
import { BOMBEIROS, PINTOR } from "../cidade/moradores";
import { Caixa, Cano, Torno } from "../pecas/torre/engrenagem";
import { Caixa as Bloco } from "../pecas/formas";

const MOGNO = "#a8512f", ESC = "#7c3520", OURO = "#eab33a", CREME = "#fff3dc", PRETO = "#2b2440";
const W = 1.36, H = 1.14, D = 0.5, Y0 = 0.2, MAD = { gasto: 0.7, lasca: 0.12, sob: "#e0a066" };
export const Piano: React.FC<{ t?: number; tampa?: number; /** [tecla 0..27, força 0..1] */ nota?: [number, number] | null; giro?: number }> = ({ tampa = 1, nota, giro = 0 }) => { const yT = Y0 + 0.6, a = -1.25 * tampa; return (<group>
  {/* o carrinho */}<Caixa s={[W + 0.24, 0.05, D + 0.26]} p={[0, 0.165, 0]} m="madeira" c="#c98a4a" rd={0.014} o={{ gasto: 0.9 }} />{[-1, 1].flatMap((x) => [-1, 1].map((z) => <group key={`${x}${z}`} position={[x * 0.62, 0.07, z * 0.29]} rotation={[0, 0, giro]}><Torno pts={[[0.012, -0.022], [0.066, -0.022], [0.07, 0], [0.066, 0.022], [0.012, 0.022]]} r={[PI / 2, 0, 0]} m="borracha" c="#3b3550" /><Torno pts={[[0.001, -0.026], [0.028, -0.026], [0.028, 0.026], [0.001, 0.026]]} r={[PI / 2, 0, 0]} m="aluminio" c="#c9d2dc" /></group>))}
  {/* o corpo */}<Bloco s={[W, H - 0.06, 0.3]} p={[0, Y0 + (H - 0.06) / 2, -0.1]} rd={0.02} m="madeira" c={MOGNO} o={MAD} /><Bloco s={[W + 0.07, 0.045, 0.4]} p={[0, Y0 + H - 0.035, -0.09]} rd={0.018} m="madeira" c={ESC} o={{ ...MAD, gasto: 1 }} />
  {/* os lados do teclado e o fundo */}{[-1, 1].map((x) => <React.Fragment key={x}><Bloco s={[0.07, 0.22, 0.32]} p={[x * (W / 2 - 0.035), yT + 0.01, 0.16]} rd={0.025} m="madeira" c={MOGNO} o={{ ...MAD, gasto: 1.1 }} /><Bloco s={[0.075, 0.5, 0.075]} p={[x * (W / 2 - 0.045), Y0 + 0.25, 0.25]} rd={0.03} m="madeira" c={ESC} o={{ gasto: 1 }} /></React.Fragment>)}
  <Bloco s={[W - 0.13, 0.05, 0.3]} p={[0, yT - 0.055, 0.16]} rd={0.012} m="madeira" c={ESC} o={{ gasto: 0.9 }} />
  {/* 28 brancas; a 17 é a rolha */}{Array.from({ length: 28 }, (_, i) => { const w = (W - 0.15) / 28, x = -(W - 0.15) / 2 + w * (i + 0.5), f = nota && Math.abs(nota[0] - i) < 1.6 ? nota[1] : 0; return <Caixa key={i} s={[w * 0.9, 0.028, 0.2]} p={[x, yT - 0.014 - 0.012 * f, 0.2]} rd={0.004} m="plasticoBrilho" c={i === 17 ? "#d9a866" : ["#fff8ea", "#fff3dc", "#fffaf0"][i % 3]} o={{ gasto: 0.3 }} />; })}
  {Array.from({ length: 28 }, (_, i) => ([2, 6].includes(i % 7) || i === 27 ? null : <Caixa key={`p${i}`} s={[0.02, 0.026, 0.12]} p={[-(W - 0.15) / 2 + ((W - 0.15) / 28) * (i + 1), yT + 0.01, 0.16]} rd={0.004} m="plasticoBrilho" c={PRETO} />))}
  {/* a tampa do teclado */}<group position={[0, yT + 0.06, 0.05]} rotation={[a, 0, 0]}><Bloco s={[W - 0.15, 0.022, 0.24]} p={[0, 0, 0.12]} rd={0.009} m="madeira" c={MOGNO} o={{ ...MAD, gasto: 1 }} /></group>
  {/* painel de cima com moldura, castiçais, estante */}<Bloco s={[W - 0.26, 0.26, 0.02]} p={[0, Y0 + H - 0.24, 0.055]} rd={0.01} m="madeira" c={ESC} o={{ gasto: 0.6 }} /><Bloco s={[W - 0.34, 0.18, 0.02]} p={[0, Y0 + H - 0.24, 0.062]} rd={0.01} m="madeira" c="#c4673c" o={MAD} />
  {[-1, 1].map((x) => <group key={x} position={[x * 0.5, Y0 + H - 0.27, 0.08]}><Cano pts={[[0, 0, 0], [0, -0.03, 0.05], [0, 0, 0.09], [0, 0.03, 0.09]]} d={0.012} m="latao" c={OURO} /><Torno pts={[[0.001, 0.03], [0.03, 0.036], [0.026, 0.05], [0.012, 0.052], [0.012, 0.1], [0.001, 0.104]]} p={[0, 0, 0.09]} m="latao" c={OURO} />{x > 0 ? <Torno pts={[[0.001, 0.09], [0.01, 0.09], [0.01, 0.15], [0.001, 0.153]]} p={[0, 0, 0.09]} r={[0.12, 0, -0.1]} m="cera" c={CREME} /> : null}</group>)}
  {/* painel de baixo e pedais */}<Bloco s={[W - 0.2, 0.44, 0.02]} p={[0, Y0 + 0.27, 0.055]} rd={0.012} m="madeira" c="#b85c36" o={MAD} />{[-0.07, 0.07].map((x) => <Bloco key={x} s={[0.045, 0.016, 0.11]} p={[x, Y0 + 0.05, 0.1]} rd={0.007} m="latao" c={OURO} o={{ gasto: 1 }} />)}
  {/* o xale da dona e a corda que amarra */}<Bloco s={[0.46, 0.012, 0.44]} p={[-0.3, Y0 + H - 0.008, -0.08]} r={[0, 0.12, 0]} rd={0.005} m="veludo" c="#2fa39b" />{[-0.42, 0.42].map((x, i) => <Cano key={i} pts={[[x, Y0 - 0.01, 0.3], [x + 0.01, Y0 + 0.35, 0.32], [x, yT + 0.03, 0.33], [x, Y0 + H + 0.005, 0.12], [x, Y0 + H + 0.005, -0.28], [x + 0.02, Y0 + 0.5, -0.265], [x, Y0 - 0.01, -0.28]]} d={0.02} m="corda" c="#f0d9a8" />)}
</group>); };
const PASSO = (t: number, k: number, p: PoseP): any => ({ ...p, f0: [0.06, 0.1 * Math.max(0, Math.sin(t)) * k, 0.3 * Math.cos(t) * k], f1: [-0.06, 0.1 * Math.max(0, -Math.sin(t)) * k, -0.3 * Math.cos(t) * k] });
const PUXA = PINTOR, EMPURRA = { ...BOMBEIROS[3], id: "carregador", top: "#8a6fd0", topD: "#5b44a0", capC: "#e8574c", capD: "#a8231b" } as typeof PINTOR;
/** `ry` = para onde o piano ANDA (a frente do carrinho). `susto` 0..1: os dois arregalam e param */
export const PianoDeRua: React.FC<{ p: V3; ry?: number; t: number; cam: V3; anda?: number; susto?: number; tampa?: number; nota?: [number, number] | null; so?: boolean }> = ({ p, ry = 0, t, cam, anda = 0, susto = 0, tampa = 1, nota, so }) => { const c = Math.cos(ry), s = Math.sin(ry), em = (q: V3): V3 => [p[0] + q[0] * c + q[2] * s, p[1] + q[1], p[2] - q[0] * s + q[2] * c], f = t * 8, k = anda * (1 - susto), treme = 0.012 * Math.sin(t * 19) * k;
  return (<><group position={[p[0], p[1] + Math.abs(treme), p[2]]} rotation={[0, ry - PI / 2, treme]}><Piano tampa={tampa} nota={nota ?? (k > 0.3 ? [Math.floor(rnd(Math.floor(t * 3)) * 27), cl(Math.sin((t * 3 % 1) * PI))] : null)} giro={-t * 6 * k} /></group>
    {so ? null : <><Vivo d={PUXA} at={(u) => ({ p: PASSO(f + (u - t) * 8, k, blend(P0(F.forca, { sweat: 0.4, tears: 0, shk: 0, pit: 0.3, m0: [0.1, 0.05, -0.35], m1: [0.1, 0.05, -0.35], h0: "punho", h1: "punho" }), P0(F.susto, { sweat: 0.4, tears: 0, shk: 0, m0: [0.7, 0.5, 0.3], m1: [0.7, 0.5, 0.3], h0: "aberta", h1: "aberta" }), susto)), w: { pos: em([0.1, 0, 1.35]), ry } })} t={t} t0={0} cam={cam} q={800} seed={12} />
      <Vivo d={EMPURRA} at={(u) => ({ p: PASSO(f + 1.6 + (u - t) * 8, k, blend(P0(F.forcaUm ?? F.forca, { sweat: 0.6, tears: 0, shk: 0, pit: 0.45, m0: [0.0, 0.15, 0.8], m1: [0.0, 0.15, 0.8], h0: "aberta", h1: "aberta" }), P0(F.susto, { sweat: 0.6, tears: 0, shk: 0, pit: -0.1, m0: [0.0, 0.15, 0.8], m1: [0.0, 0.15, 0.8], h0: "aberta", h1: "aberta" }), susto)), w: { pos: em([-0.05, 0, -1.25]), ry } })} t={t} t0={0} cam={cam} q={800} seed={13} /></>}</>); };
