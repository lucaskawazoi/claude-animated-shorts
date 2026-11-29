// E23 — El Estadio Azteca (ecos-del-tiempo, Shorts). Câmera, o arquiteto, painel e luz deste episódio.
// Ritmo («Sim 66»): 3 aberturas (open a|b|c), corte duro a cada ~1–3 s (7 da régua + extras), algo sempre se mexendo,
// ✖ em cada problema/tentativa que falha (muro de lava, pá na água, seta para baixo, vista tapada pela coluna).
// O personagem é um arquiteto (camisa branca, gravata escura, a planta enrolada, o lenço vermelho do canal). Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { getInputProps } from "remotion";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3 } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { ARQ, ARQ1, BH, CUP, DEMO, LOTX, P3, PILE, PX, ROOFY, RX, SEC, WALLX, World, YF } from "./world";
import { EXPOSURE } from "./exposure";

type Open = "a" | "b" | "c";
export const OPEN_DEFAULT: Open = "a";
let OPEN: Open | null = null;
export const openOf = (): Open => {
  if (OPEN) return OPEN;
  try { const o = (getInputProps() as { open?: string }).open; OPEN = o === "a" || o === "b" || o === "c" ? o : OPEN_DEFAULT; } catch { OPEN = OPEN_DEFAULT; }
  return OPEN;
};
const DYN = [3.6, 2.4, 4.6, 3.0, 2.0, 2.2, 3.2, 3.4, 2.2, 2.6, 0.3];
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
/** a câmera na mão (story.ts) balança até 0,7·DYN; aqui o balanço grande é escalado pela DISTÂNCIA ao assunto: plano fechado
 *  quase parado, plano aberto com o balanço inteiro (cópia do steady() do templo). */
const steady = (c: CamState, t: number): CamState => {
  const dist = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]);
  const d = dynAt(t) * Math.min(1, dist / 18);
  return { ...c, pos: [c.pos[0] - d * 0.7 * Math.sin(t * 0.9 + 9), c.pos[1] - d * 0.2 * Math.sin(t * 1.3 + 4), c.pos[2]], look: [c.look[0] - d * 0.3 * Math.sin(t * 1.1 + 3), c.look[1], c.look[2]] };
};
const shot = (name: string, t0: number, keys: Key[]): Shot => ({ name, t0, keys, fn: (t) => steady(keyed(keys, t), t) });
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

const OPEN_KEYS: Record<Open, Key[]> = {
  // a) (PADRÃO) o estádio de pé sobre a lava, o Xitle atrás com fumaça
  a: [K(0, [30, 64, 92], [0, 4, -14], 58, 1.2), K(1.5, [18, 50, 78], [0, 4, -12], 58, -0.6), K(T.abrirle - 0.05, [12, 42, 72], [0, 4, -10], 58, 0)],
  // b) rente à lava preta, olhando o estádio por cima das pedras
  b: [K(0, [-58, 8, 50], [0, 8, 0], 62, 0.8), K(1.4, [-38, 14, 66], [0, 6, 0], 60, -0.4), K(T.abrirle - 0.05, [-18, 20, 78], [0, 6, 0], 58, 0)],
  // c) do alto, mergulhando sobre o estádio
  c: [K(0, [0, 150, 40], [0, 0, 0], 52, 1), K(1.4, [10, 52, 76], [0, 4, 0], 56, -0.5), K(T.abrirle - 0.05, [14, 40, 80], [0, 4, 0], 56, 0)],
};
const openCam = (t: number) => steady(keyed(OPEN_KEYS[openOf()], t), t);

const RIMP: V3 = [27, 0, 20];
const SHOTS: Shot[] = [
  { name: "abertura a|b|c: o estádio sobre a lava, o Xitle atrás", t0: 0, keys: OPEN_KEYS.a, fn: openCam },
  shot("«y para abrirle espacio»: a lava do lote até a rocha", T.abrirle, [K(T.abrirle, [-46, 4, 22], [-20, 8, -60], 60, 1.5), K(T.volaron - 0.2, [-60, 5, 44], [-92, 6, 24], 60, 0)]),
  shot("«la volaron con dinamita»: a rocha estoura", T.volaron - 0.15, [K(T.volaron - 0.15, add(BH, [-15, 6, 17]), add(BH, [0, 4, 4]), 58, -1), K(T.ciudad - 0.05, add(BH, [-19, 8, 21]), add(BH, [0, 5, 3]), 58, 0)]),
  shot("⏪ Ciudad de México, 1962: o lote visto de lado, o horizonte e o Xitle no quadro, a câmera cruza o terreno", T.ciudad, [K(T.ciudad, [-54, 20, 66], [-6, 3, 8], 58, -1.2), K(T.arq - 0.05, [28, 11, 66], [-6, 3, 6], 58, 0)]),
  shot("«los arquitectos»: os dois, grandes no quadro, desde o primeiro quadro", T.arq, [K(T.arq, [4, 3.4, 33], [-5.9, 2.2, 22], 54, 1.2), K(C1 - 0.02, [1, 3.2, 31], [-5.9, 2.3, 22], 52, 0)]),
  shot("os arquitetos desenrolam a planta azul (corte da régua)", C1, [K(C1, [-6.2, 2.7, 36], [-6.2, 2.3, 22], 50, -1.2), K(T.quieren - 0.05, [-6.4, 2.5, 33], [-6.2, 2.4, 22], 50, 0)]),
  shot("«quieren un estadio»: o contorno do estádio é riscado no chão", T.quieren, [K(T.quieren, [36, 72, 80], [0, 0, 2], 56, 1.5), K(T.cien - 0.05, [26, 64, 76], [0, 0, 2], 56, 0)]),
  shot("«cien mil personas»: a multidão enche o contorno", T.cien, [K(T.cien, [-42, 30, 46], [0, 0, 0], 58, -1.5), K(T.pero1 - 0.05, [-30, 24, 42], [0, 0, 0], 58, 0)]),
  shot("«pero medio terreno»: o arquiteto alarmado, a metade preta atrás", T.pero1, [K(T.pero1, [16, 4.5, 38], [-8, 3, 22], 56, 1.5), K(T.xitle - 0.05, [14, 4, 36], [-8, 3, 22], 56, 0)]),
  shot("«roca del volcán Xitle»: o vulcão rotulado", T.xitle, [K(T.xitle, [40, 10, 20], [-45, 14, -110], 56, -1.5), K(T.muro - 0.05, [34, 9, 14], [-45, 16, -110], 56, 0)]),
  shot("«un muro de lava invade el estadio»: o muro sobe, ✖", T.muro, [K(T.muro, [18, 3.5, 34], [-11, 5, -2], 58, 1.5), K(T.como1 - 0.05, [16, 5, 28], [-11, 7, -2], 58, 0)]),
  shot("«¿cómo mueves una montaña de lava?»: close do muro preto", T.como1, [K(T.como1, [16, 6, 20], [-9, 6, 0], 56, -1.5), K(C2 - 0.02, [14, 6.5, 18], [-9, 6.5, 0], 56, 0)]),
  shot("«con ingenio»: o muro contra o céu azul (corte da régua)", C2, [K(C2, [26, 1.6, -4], [-12, 17, -4], 60, 1.5), K(T.perforan - 0.05, [24, 2, -8], [-12, 18, -4], 60, 0)]),
  shot("«perforan»: as brocas furam o muro", T.perforan, [K(T.perforan, [15, 6, -21], [-6, 5.5, -9], 52, 1.2), K(T.meten - 0.05, [15, 6.5, -6], [-6, 6, 3], 50, 0)]),
  shot("«meten la dinamita»: os bastões vermelhos entram nos furos", T.meten, [K(T.meten, [10, 5.5, 15], [-6, 6, 4], 50, -1), K(T.sale - 0.05, [9, 6, 16], [-6, 6, 8], 50, 0)]),
  shot("«todo sale volando»: a fila de explosões", T.sale, [K(T.sale, [42, 9, 38], [-11, 6, 0], 58, 1.5), K(T.sale + 0.5, [40, 10, 34], [-11, 7, 0], 58, 0)]),
  shot("as rochas voam: vista de cima", T.sale + 0.55, [K(T.sale + 0.55, [-2, 56, 24], [-11, 2, 0], 56, -1.5), K(T.unas - 0.05, [-4, 52, 22], [-11, 2, 0], 56, 0)]),
  shot("«unas ciento ochenta mil toneladas»: os caminhões levam a rocha", T.unas, [K(T.unas, [-2, 9, 28], [-22, 2, 2], 56, 1.5), K(T.asi1 - 0.05, [-8, 10, 24], [-38, 2, 0], 56, 0)]),
  shot("«así se abre el hueco»: o buraco aberto visto da borda", T.asi1, [K(T.asi1, [36, 6, 38], [10, -1, 6], 58, -1.5), K(T.pero2 - 0.05, [32, 5, 34], [8, -3, 4], 58, 0)]),
  shot("«pero ahora el problema»: o arquiteto alarmado na borda, céu de fundo", T.pero2, [K(T.pero2, [30, 2.2, 32], [24, 3.5, 18], 56, 1.5), K(C3 - 0.02, [29, 2.6, 30], [24, 3.6, 18], 56, 0)]),
  shot("«es el agua»: o corte lateral do poço, camadas de terra (corte da régua)", C3, [K(C3, [12, 0.5, 33], [0, -5, 10], 68, -1.2), K(T.a10 - 0.05, [6, -1, 33], [-4, -5, 10], 66, 0)]),
  shot("«a unos diez metros»: o poço em corte, a régua amarela desce até o fundo: 10 m", T.a10, [K(T.a10, [-3, -3.5, 31], [4, -5.2, 12], 56, 1.2), K(T.agua2 - 0.05, [9, -4.5, 30], [4, -5.2, 12], 54, 0)]),
  shot("«el agua del subsuelo empieza a brotar»: jatos azuis no fundo", T.agua2, [K(T.agua2, [4, -5, 29], [0, -9, 2], 56, -1.2), K(T.nose - 0.05, [-2, -4.5, 26], [0, -8.6, 2], 54, 0)]),
  shot("«no se puede cavar más»: a pá bate na água ✖", T.nose, [K(T.nose, [-6, -4.5, 19], [2, -6.5, 3], 52, 1.2), K(T.como2 - 0.05, [-5, -4, 18], [2, -6.2, 3], 50, 0)]),
  shot("«¿cómo haces un estadio gigante?»: o arquiteto pensa na borda", T.como2, [K(T.como2, [32, 3.5, 30], [22, 2.5, 16], 56, -1.5), K(T.gigante - 0.05, [31, 3, 29], [22, 2.8, 16], 56, 0)]),
  shot("«sin cavar hondo»: o poço com água visto do alto", T.gigante, [K(T.gigante, [-38, 30, 52], [0, -4, 0], 58, 1.5), K(T.c2 - 0.05, [-30, 26, 50], [0, -4, 0], 58, 0)]),
  shot("«con ingenio»: o arquiteto comemora, o poço atrás", T.c2, [K(T.c2, [13, 2.6, 8], [22, 3, 17], 56, 1.5), K(T.envez - 0.05, [14, 3, 9], [22, 3.1, 17], 56, 0)]),
  shot("«en vez de bajar, sube»: seta para baixo ✖, depois seta para cima", T.envez, [K(T.envez, [34, 38, 66], [0, 8, 0], 58, -1.5), K(T.marcos - 0.05, [30, 34, 62], [0, 8, 0], 58, 0)]),
  shot("«sesenta y seis marcos»: os pórticos iguais brotam um a um em volta, câmera alta e oblíqua", T.marcos, [K(T.marcos, [-34, 64, 76], [0, 6, 0], 58, 1.2), K(C4 - 0.02, [-24, 56, 78], [0, 6, 0], 58, 0)]),
  shot("um pórtico de perfil contra o céu, os outros recuando atrás; a câmera sobe e recua (corte da régua)", C4, [K(C4, [27, 8, 46], [25.5, 8, 0], 50, -1.5), K(C4 + 0.5, [31, 9, 42], [25.5, 9, 0], 50, 0), K(C4 + 1.0, [54, 28, 66], [18, 8, 2], 58, 0), K(T.hasta - 0.05, [56, 32, 70], [18, 8, 2], 58, 0)]),
  shot("«hasta unos sesenta metros de alto»: a régua de altura sobe", T.hasta, [K(T.hasta, [50, 3, 28], [RX + 9, 7, 6], 56, 1.2), K(T.esq - 0.05, [47, 10, 24], [RX + 9, 9, 6], 56, 0)]),
  shot("«este es el esqueleto»: o esqueleto completo visto de cima, a câmera gira", T.esq, [K(T.esq, [-48, 54, 68], [0, 6, 0], 58, -1.5), K(T.pero3 - 0.05, [-22, 46, 76], [0, 6, 0], 58, 0)]),
  shot("«pero cien mil personas»: arquibancada plana e lotada", T.pero3, [K(T.pero3, add(P3, [6, 6.5, 34]), add(P3, [4, 4, 0]), 58, 1.5), K(T.partido - 0.05, add(P3, [8, 6, 30]), add(P3, [5, 4, 0]), 58, 0)]),
  shot("«ver el partido, sin nada enfrente»: de trás e de cima do torcedor: a bola lá na frente, a coluna tapa, ✖", T.partido, [K(T.partido, add(P3, [28, 13, -4]), add(P3, [6, 3.5, 0.8]), 58, -1.2), K(C5 - 0.02, add(P3, [25, 12, -2.5]), add(P3, [4, 3.2, 0.8]), 58, 0)]),
  shot("«¿cómo lo logras?»: a planta retangular na mesa azul (corte da régua)", C5, [K(C5, add(DEMO, [0, 60, 8]), DEMO, 50, -1.5), K(T.calc - 0.05, add(DEMO, [0, 56, 6]), DEMO, 50, 0)]),
  shot("«calculan la vista de cada fila»: os raios de cada fila", T.calc, [K(T.calc, add(DEMO, [7, 5.5, 29]), add(DEMO, [7, 3.6, 0]), 54, 1.2), K(T.rect - 0.05, add(DEMO, [8, 5.5, 27]), add(DEMO, [7, 3.8, 0]), 54, 0)]),
  shot("«el rectángulo se vuelve un óvalo»: a planta se curva", T.rect, [K(T.rect, add(DEMO, [-18, 34, 36]), DEMO, 56, -1.5), K(T.gradas - 0.05, add(DEMO, [-12, 36, 30]), DEMO, 56, 0)]),
  shot("«las gradas se curvan»: os vistos verdes sobre os assentos", T.gradas, [K(T.gradas, add(DEMO, [0, 54, 3]), DEMO, 50, 1.5), K(T.asiento - 0.05, add(DEMO, [0, 50, 3]), DEMO, 50, 0)]),
  shot("«cada asiento ve toda la cancha»: de dentro da arquibancada olhando a cancha, ✔ sobre os assentos", T.asiento, [K(T.asiento, [-23, 11, 6], [8, -2, -4], 64, -1.2), K(T.asi3 - 0.05, [-20, 12, -8], [8, -3, 6], 64, 0)]),
  shot("«así se curvan las gradas»: a bacia completa e os marcos", T.asi3, [K(T.asi3, [-52, 32, 66], [0, 3, 0], 58, 1.5), K(T.giro - 0.05, [-40, 28, 70], [0, 3, 0], 58, 0)]),
  shot("«y aquí viene el giro»: chicote até a inauguração", T.giro, [K(T.giro, [64, 6, 10], [0, 8, 0], 62, -8), K(T.giro + 0.5, [46, 10, 46], [0, 8, 0], 58, 5), K(T.dia - 0.05, [40, 9, 48], [0, 8, 0], 56, 0)]),
  shot("«el día que lo inauguraron»: povo e bandeiras vistos de cima", T.dia, [K(T.dia, [8, 46, 54], [0, 6, 0], 56, 1.5), K(T.m66 - 0.05, [4, 42, 50], [0, 6, 0], 56, 0)]),
  shot("«mil novecientos sesenta y seis»: as bandeiras no aro da bacia", T.m66, [K(T.m66, [52, 30, 26], [14, 10, 0], 60, -1.5), K(T.sintecho - 0.05, [48, 28, 24], [12, 10, 0], 60, 0)]),
  shot("«el estadio no tenía techo»: a câmera sobe", T.sintecho, [K(T.sintecho, [0, 36, 64], [0, 6, 0], 58, 1.5), K(C6 - 0.02, [0, 70, 56], [0, 6, 0], 56, 0)]),
  shot("céu aberto sobre as gradas (corte da régua)", C6, [K(C6, [0, -7.2, 6], [0, 30, -6], 80, -1.5), K(T.planeado - 0.05, [0, -7, 4], [0, 34, -8], 78, 0)]),
  shot("«estaba planeado así»: o teto pontilhado na planta", T.planeado, [K(T.planeado, [-46, 20, 58], [0, 13, 0], 58, 1.5), K(T.prefab - 0.05, [-40, 18, 56], [0, 13, 0], 58, 0)]),
  shot("«un techo prefabricado»: as placas empilhadas no chão", T.prefab, [K(T.prefab, [98, 7, 4], [60, 3, 0], 58, -1.5), K(T.llego - 0.05, [92, 8, 3], [60, 3.4, 0], 58, 0)]),
  shot("«y llegó después, volando»: corte lateral de UMA arquibancada, o teto sai do pórtico por cima da gente", T.llego, [K(T.llego, add(SEC, [-4, 5, 42]), add(SEC, [-5, 4, 0]), 58, 1.2), K(T.m50 - 0.05, add(SEC, [-4, 7, 38]), add(SEC, [-5, 6, 0]), 58, 0)]),
  shot("«cincuenta metros sobre la gente»: o voadiço de perto, a régua de 50 m", T.m50, [K(T.m50, add(SEC, [-5, 15, 25]), add(SEC, [-5, 16, 0]), 56, -1.5), K(C7 - 0.02, add(SEC, [-3, 16, 22]), add(SEC, [-5, 16, 0]), 56, 0)]),
  shot("«sin un solo apoyo»: o mesmo corte sobre azul-escuro: a coluna fantasma ✖, o vão livre ✔ (corte da régua)", C7, [K(C7, add(SEC, [-4, 11, 30]), add(SEC, [-5, 9, 0]), 58, -1.5), K(T.desde - 0.05, add(SEC, [-4, 10, 27]), add(SEC, [-5, 9.5, 0]), 58, 0)]),
  shot("«desde entonces»: a taça de ouro diante do estádio", T.desde, [K(T.desde, add(CUP, [12, 6, 22]), add(CUP, [0, 5.5, 0]), 52, 1.5), K(T.m70 - 0.05, add(CUP, [8, 6, 19]), add(CUP, [0, 5.5, 0]), 50, 0)]),
  shot("«mil novecientos setenta, ochenta y seis»: close da taça", T.m70, [K(T.m70, add(CUP, [3.6, 6.4, 12]), add(CUP, [0, 6.2, 0]), 46, -1.5), K(T.m2026 - 0.05, add(CUP, [-3.4, 6.2, 12]), add(CUP, [0, 6.2, 0]), 46, 0)]),
  shot("«en dos mil veintiséis»: noite, fogos sobre o estádio", T.m2026, [K(T.m2026, [30, 12, 96], [0, 26, 0], 62, 1.2), K(T.manda - 0.05, [24, 11, 98], [0, 24, 0], 60, 0)]),
  shot("final: o estádio de dia claro com o teto, o cartão por cima", T.manda, [K(T.manda, [-30, 44, 104], [0, 22, 0], 56, -1), K(T.end, [-20, 48, 110], [0, 22, 0], 56, 0)]),
].sort((a, b) => a.t0 - b.t0);

const S = (p: V3, yaw: number, pose: WorkerState["pose"], o: Partial<WorkerState> = {}): WorkerState => ({ p, yaw, pose, scale: 1.25, ...o });
const fix = (p: V3): Partial<WorkerState> => ({ follow: () => p });
const HID = (p: V3 = [0, 0, -3]): WorkerState => S(p, 0, "idle", { scale: 0, ...fix(p) });
const A_RIM: V3 = [RIMP[0], 0, RIMP[2]];
const WORKER: [number, WorkerState][] = [
  [0, HID()],
  [T.arq, S(ARQ1, 0, "present", { prop: "scroll", ...fix(ARQ1) })],
  [C1, S(ARQ1, 0.15, "point", { prop: "scroll", ...fix(ARQ1) })],
  [T.quieren, HID()],
  [T.pero1, S([-6.5, 0, 24], 0.2, "alarm", fix([-6.5, 0, 24]))],
  [T.xitle, HID()],
  [T.asi1, S(A_RIM, 0.3, "present", fix(A_RIM))],
  [T.pero2, S(A_RIM, 0, "alarm", fix(A_RIM))],
  [C3, HID()],
  [T.como2, S(A_RIM, 0.2, "think", fix(A_RIM))],
  [T.c2, S(A_RIM, 0.3, "cheer", fix(A_RIM))],
  [T.envez, HID()],
];

const Stamp2: React.FC<{ t: number }> = ({ t }) => {
  const a = T.sintecho + 0.05, b = T.planeado - 0.1, k = win(t, a, b, 0.12); if (k <= 0) return null;
  const s = 1.7 - 0.7 * pop(t, a, 0.2);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 590, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ transform: `rotate(-7deg) scale(${s})`, padding: "4px 36px 12px", border: "10px solid #d0262b", borderRadius: 22, background: "#fff4e0d0" }}>
        <span style={{ fontFamily: FONT, fontSize: 116, color: "#d0262b", letterSpacing: 6 }}>SIN TECHO</span>
      </div>
    </div>
  );
};

/** cartão final do E23 (o estádio fica visível por baixo: o cartão só ocupa a faixa de cima, as estrelas só na faixa livre) */
const Card: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.manda, T.end, 0.25); if (k <= 0) return null;
  const s = pop(t, T.manda, 0.45), cols = ["#ffd400", "#5cff7a", "#4ab8ff", "#ff6bb5", "#ffffff"];
  return (
    <>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 290, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${s})` }}>
        <span style={{ fontFamily: FONT, fontSize: 56, color: "#fff", ...stroke(10) }}>ESTADIO AZTECA · 1966</span>
        <span style={{ fontFamily: FONT, fontSize: 138, color: "#5cff7a", lineHeight: 1, ...stroke(16, "#05381a") }}>3 MUNDIALES</span>
        <span style={{ fontFamily: FONT, fontSize: 68, color: "#ffd400", lineHeight: 1.1, textAlign: "center", ...stroke(12, "#3a2300") }}>SOBRE LAVA DE VOLCÁN</span>
      </div>
      {Array.from({ length: 14 }, (_, i) => {
        const u = Math.min(1, Math.max(0, (t - T.manda - 0.04 * i) / 1.6)), ang = (i / 14) * Math.PI * 2;
        return <span key={i} style={{ position: "absolute", top: 640 + Math.sin(ang) * 120 * u - 27, left: 540 + Math.cos(ang) * 470 * u - 27, fontFamily: FONT, fontSize: 54, color: cols[i % 5], opacity: k * (1 - u * 0.85), ...stroke(5, "#1c1208") }}>★</span>;
      })}
    </>
  );
};
const Extras: React.FC<{ t: number }> = ({ t }) => <><Stamp2 t={t} /><Card t={t} /></>;

const hud: HudData = {
  pills: [
    { a: T.ciudad, b: T.quieren - 0.1, label: "CIUDAD DE MÉXICO ·", value: () => "1962", tone: "gold" },
    { a: T.cien, b: T.pero1 - 0.1, label: "", value: () => "100 000 PERSONAS", tone: "green" },
    { a: T.xitle, b: T.muro - 0.1, label: "VOLCÁN", value: () => "XITLE", tone: "red" },
    { a: T.unas, b: T.asi1 - 0.1, label: "ROCA", value: () => "≈180 000 t", tone: "gold" },
    { a: T.a10, b: T.agua2 - 0.1, label: "PROFUNDIDAD", value: () => "10 m", tone: "red" },
    { a: T.marcos, b: T.hasta - 0.1, label: "", value: () => "66 MARCOS", tone: "gold" },
    { a: T.hasta, b: T.esq - 0.1, label: "ALTO", value: () => "≈60 m", tone: "green" },
    { a: T.dia, b: T.sintecho - 0.1, label: "", value: () => "29 DE MAYO DE 1966", tone: "gold", y: 250 },
    { a: T.m50, b: T.apoyo - 0.1, label: "VOLADIZO", value: () => "50 m", tone: "green" },
    { a: T.m70, b: T.m2026 - 0.1, label: "MUNDIAL", value: () => "1970", tone: "gold" },
    { a: T.m86, b: T.m2026 - 0.1, label: "MUNDIAL", value: () => "1986", tone: "dark", y: 548 },
    { a: T.m2026, b: T.manda - 0.1, label: "MUNDIAL", value: () => "2026", tone: "green" },
    { a: T.tercer, b: T.manda - 0.1, label: "", value: () => "3 MUNDIALES", tone: "gold", y: 548 },
  ],
  titles: [{ a: T.asi1, text: "HUECO", len: 1.3 }, { a: T.esq, text: "ESQUELETO", len: 1.3 }, { a: T.asi3, text: "GRADAS", len: 1.2 }, { a: T.giro, text: "¡EL GIRO!", len: 1.1 }],
  alerts: [T.pero1, T.pero2, T.pero3],
  rewinds: [T.ciudad],
  crosses: [[T.invade, T.como1 - 0.1], [T.nose, T.como2 - 0.1], [T.envez + 0.3, T.sube - 0.05], [T.nada, C5 - 0.04]],
  stamps: [[T.como1, T.c1, "UN MURO DE LAVA"], [T.como2, T.c2, "NO SE PUEDE CAVAR"], [T.como3, T.c3, "SIN NADA ENFRENTE"]],
  reward: { a: T.manda, len: 0, top: "", big: () => "", sub: "" }, // o cartão final é o Card acima (as faíscas do painel padrão cruzavam o texto)
  Extra: Extras,
};

const LIGHT = (t: number) => (t >= T.manda ? 1 : t >= T.m2026 ? 0.8 : 1);

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: ARQ, HUD: hud, World, SFX, EXPOSURE, LIGHT,
  ENV: { bg: "#cfe8ff", fog: "#e4f2ff", fogNear: 220, fogFar: 700, hemiSky: "#fff6e4", hemiGround: "#d6c49a", hemiI: 1.25, sun: "#fff0d0", sunI: 2.6 },
};
export { T, C2, C4, C6, LOTX, PX, PILE, WALLX, YF };
