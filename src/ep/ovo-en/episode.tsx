// Episódio «ovo-en» (amostra em inglês do MEP30 ovo, 08/12): o mesmo cenário, câmera e cortes; textos da tela em inglês.
// Todos os planos ficam parados no mundo; o último devolve o primeiro quadro (o Short recomeça na mesma imagem).
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import React from "react";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, lerp, prog, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS, SFX, T } from "./cues";
import { BELT, EGG_W, TABLE, World, hoursAt, isDay } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, nome]
type R = [number, V3, V3, V3, V3, number, number, string];
const [BX, TX] = [BELT[0], TABLE[0]];
const HOOK: [V3, V3] = [[1.6, 3.0, 6.4], [0.1, 2.3, 0.1]]; // a galinha inteira no poleiro, em três quartos (posições na projeção: tmp/col/ovocam.py)
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], [1.2, 2.8, 5.4], [-0.1, 2.25, 0.1], 44, 42, "gancho: a galinha dorme no poleiro, transparente; o osso da perna solta grãos que chegam ao ovo"],
  [T.naoOsso, [1.0, 2.3, 3.2], [0.15, 1.65, 0.35], [0.95, 2.25, 3.0], [0.15, 1.65, 0.35], 40, 39, "a perna: o osso de fora cinza, os grãos dourados no oco acesos"],
  [T.dia, [BX + 0.3, 3.8, 10.0], [BX + 0.3, 3.55, 0], [BX + 0.3, 3.75, 9.6], [BX + 0.3, 3.55, 0], 50, 50, "a esteira: o ovo passa depressa e para na casca; a barra do tempo"],
  [T.noite, [3.2, 3.3, 9.6], [0.6, 2.3, 0], [3.0, 3.25, 9.2], [0.6, 2.3, 0], 48, 47, "o galinheiro à noite: lua, a galinha dormindo, o comedouro"],
  [T.empresta, [0.9, 2.49, 3.8], [-0.1, 2.12, 0.02], [0.82, 2.45, 3.55], [-0.1, 2.12, 0.02], 42, 41, "dois caminhos de grãos até o ovo: um do osso, dois da barriga"],
  [T.manha, [3.9, 2.6, 7.4], [1.6, 1.5, 1.4], [3.75, 2.55, 7.0], [1.6, 1.5, 1.4], 46, 45, "manhã: a galinha bica a ração, os grãos voltam para o osso"],
  [T.muito, [-0.95, 3.05, 9.6], [-0.95, 2.3, 0.4], [-0.9, 3.0, 9.2], [-0.9, 2.3, 0.4], 50, 49, "dez blocos = o cálcio do corpo; um igual ao lado vira a casca"],
  [T.cor, [-1.69, 2.88, 2.6], [-0.67, 2.31, -0.36], [-1.59, 2.83, 2.4], [-0.67, 2.31, -0.36], 34, 33, "o ovo lá dentro: a última camada cresce marrom"],
  [T.quebra, [TX, 2.9, 6.0], [TX, 1.45, 0], [TX, 2.85, 5.6], [TX, 1.45, 0], 42, 42, "a mesa: o vermelho e o branco quebrados, iguais por dentro"],
  [T.terco2, [TX - 0.5, 2.6, 1.75], [TX - 0.75, 1.68, -0.25], [TX - 0.5, 2.55, 1.6], [TX - 0.75, 1.68, -0.25], 34, 33, "close na casca vermelha quebrada: um grão em cada três acende dourado"],
  [T.amanha, [3.0, 3.1, 8.4], [0.6, 2.2, 0], HOOK[0], HOOK[1], 50, 44, "volta ao galinheiro e chega no primeiro quadro"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0])));
  const u = last ? sstep(x) : 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma); o último vai até o fim para emendar
  const Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
/** gancho: parado no 1º quadro e, em «seu ovo», a câmera vai até o ovo (metade do caminho, olhando para ele) */
const hookCam = (t: number): CamState => {
  const u = sstep(prog(t, T.seuOvo - 0.35, T.naoOsso)), P1: V3 = [0, 1, 2].map((j) => EGG_W[j] + (HOOK[0][j] - EGG_W[j]) * 0.5) as V3;
  const L = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: L(HOOK[0], P1), look: L(HOOK[1], EGG_W), fov: lerp(44, 40, u), roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[7], t0: r[0], keys: [], fn: i === 0 ? hookCam : linCam(i) }));
const DYN = [0, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0]; // sem tremor na 1ª e na última janela: o último quadro é o primeiro

const WORKER: [number, WorkerState][] = [[0, { p: [0, 0, 80], yaw: 0, pose: "idle", scale: 1 }]]; // ninguém em cena

/** o nome carimbado no quadro congelado, ao lado do osso */
const Carimbo: React.FC<{ t: number }> = ({ t }) => {
  const a = T.reservaFim + 0.05, k = win(t, a, T.dia, 0.06); if (k <= 0) return null;
  const s = pop(t, a, 0.22), shake = Math.sin((t - a) * 34) * 7 * (1 - Math.min(1, (t - a) / 0.45));
  return (
    <>
    {/* traço do carimbo até o miolo do osso (o fêmur fica perto de (470, 880) neste plano: tmp/col/ovocam.py) */}
    <div style={{ position: "absolute", left: 488, top: 860, width: 120, height: 12, background: "#e0262b", borderRadius: 6, opacity: k, transform: "rotate(-36deg)", transformOrigin: "0 50%", boxShadow: "0 0 0 3px #ffffffcc" }} />
    <div style={{ position: "absolute", left: 500, width: 500, top: 680, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${-6 + shake * 0.3}deg) scale(${s * 1.04})` }}>
      <div style={{ padding: "4px 34px 12px", border: "11px solid #e0262b", borderRadius: 20, background: "#fffffff2", boxShadow: "0 8px 0 #00000055" }}>
        <span style={{ fontFamily: FONT, fontSize: 104, color: "#e0262b", lineHeight: 1, letterSpacing: 3 }}>BACKUP</span>
      </div>
    </div>
    </>
  );
};

/** «Zz» da galinha dormindo, no plano do galinheiro à noite */
const Zz: React.FC<{ t: number }> = ({ t }) => {
  const hook = t < T.naoOsso || t >= T.amanha, k = hook ? (t < T.naoOsso ? win(t, -1, T.seuOvo - 0.3, 0.25) : sstep(prog(t, T.end - 0.95, T.end - 0.3))) : win(t, T.noite + 0.2, T.empresta, 0.2); if (k <= 0) return null; // na volta, só quando a câmera já chegou (antes, boiava longe do bico) // some antes da câmera ir ao ovo (o «Zz» fica no lugar da tela)
  const [X, Y] = hook ? [860, 600] : [610, 640]; // cabeça da galinha no gancho (tmp/col/ovocam.py) e no plano da noite
  return (
    <>
      {[0, 1, 2].map((i) => {
        const r = Math.round(0.6 * T.end) / T.end, x = t * r + i / 3, u = x - Math.floor(x); // voltas inteiras no vídeo (o último quadro casa com o 1º) e sem fase negativa
        return <span key={i} style={{ position: "absolute", left: X + 60 * u + i * 6, top: Y - 220 * u, fontFamily: FONT, fontSize: 70 + 30 * u, color: "#ffffff", opacity: k * (1 - u), ...stroke(8, "#1a1a2a") }}>z</span>;
      })}
    </>
  );
};

const hud: HudData = {
  // números de videos/mep-shorts/e24-ovo/FONTES.md (F6, F13, F18, F23); o texto da tela usa as palavras da fala
  pills: [
    { a: T.dia + 0.25, b: T.vinte - 0.05, label: "EGG CLOCK", value: (t) => { const n = Math.min(25, Math.round(hoursAt(t))); return `${n} ${n === 1 ? "HR" : "HRS"}`; }, y: 170, hi: true, tone: "dark" },
    { a: T.vinte, b: T.noite - 0.1, label: "SHELL:", value: () => "20 OF ~25 HOURS", y: 170, hi: true, tone: "gold" },
    { a: T.terco, b: T.manha - 0.1, label: "CALCIUM:", value: () => "~1/3 FROM BONE", y: 220, hi: true, tone: "gold" },
    { a: T.decimo, b: T.cor - 0.1, label: "10 SHELLS ≈", value: () => "ALL HER CALCIUM", y: 220, hi: true, tone: "red" },
    { a: T.igual, b: T.terco2 - 0.05, label: "INSIDE:", value: () => "THE SAME", y: 220, hi: true, tone: "green" },
    { a: T.terco2 + 0.15, b: T.amanha - 0.1, label: "~1/3", value: () => "WAS BONE", y: 220, hi: true, tone: "gold" },
  ],
  titles: [{ a: -0.4, text: "A BONE FOR THE SHELL", size: 84, len: T.naoOsso - 0.1 + 0.4 }, { a: T.end - 0.75, text: "A BONE FOR THE SHELL", size: 84, len: 3 }], // o gancho escrito (quem vê sem som); o último quadro devolve o primeiro
  alerts: [],
  rewinds: [],
  crosses: [],
  stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
  Extra: ({ t }) => <><Carimbo t={t} /><Zz t={t} /></>,
};

// exposição: noite mais escura no galinheiro; manhã, esteira e mesa claras
const N = Math.ceil(T.end / 0.25) + 2;
const night = (t: number) => !isDay(t) && !(t >= T.dia && t < T.noite) && !(t >= T.quebra && t < T.amanha); // esteira e mesa: luz de dia
const EXPOSURE = Array.from({ length: N }, (_, i) => (night(i * 0.25) ? 0.82 : 1));

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE, CUTS,
  ENV: { bg: "#1d1a22", fog: "#2a2530", fogNear: 60, fogFar: 200, hemiSky: "#f6eee2", hemiGround: "#6b4a2a", hemiI: 1.3, sun: "#fff0d8", sunI: 1.5 },
};
