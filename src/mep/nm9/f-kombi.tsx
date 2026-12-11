// «Nesse mundo» 9 · Elogiou, levou — bloco F (montador E+F): dentro da Kombi à noite (T_EF = 74,6 → T_F2 = 84,2) e a porta
// do plano A = quadro 0 (T_F2 → FIM_EP = 88,0).
// F1: abre no para-brisa do recibo (o mergulho do E termina com a câmera daqui em [0, 0] z 0, f-entrada.tsx): o plano dos
// dois, a sogra abraçada no palhaço e o rapaz do carreto ao volante, rostos inteiros, o Wesley dormindo atrás; a rua passa
// na janela lateral, luz de poste atravessa os bancos, tremor leve. Pousa na sogra em «Abraçada no palhaço» (76,98), abre
// para o rosto e o balão «Faz trinta anos…», chega no rosto para «linda» (ela inclina de leve). A Kombi para (82,5); em
// «Deixei os três» a câmera vira para a janela lateral e mergulha na folha da esquerda: o portal é a rua da casa do Robson.
// F2: as camadas do plano A no relógio do quadro 0 (clock t − FIM_EP); a câmera sai funda, na casa amarela do outro lado da
// rua (só a fatia do fundo à vista), recua pelo portão, por cima do Robson e pela porta até C0/Z0 (≈ 87,6) e fica parada:
// o último quadro é o quadro anterior ao 0 do A. A cena começa escura (porta fechada) e clareia em «abriu a porta» (dois
// planos iguais, o 2º sem o tom, dissolvendo em 0,5 s).
import React from "react";
import type { Key, Layer, Mv, Shot } from "../motor";
import { camAt } from "../motor";
import { K, DIM, clamp } from "../kit";
import { FONT, H, Wc, figura, lin, useNow, vida, asp } from "../camadas";
import type { Fig, V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_EF, T_F2, FIM_EP } from "./tempos";
import { SHOTS_A, ESPOSA, D_ES, C0, Z0, D_DEGRAU } from "./a-porta";
import { mergulhoSuave, ultimo } from "./b-fachada";
import {
  KOMBI_F, D_BANCO, fatiasK, F_CLEIDE, F_DUDU, F_WESLEY, PAINEL, RUA, RUA_D, PORTAL_W, PORTAL_HP, T_PARA, TOM_F2, CAM_F2, Z_F2,
} from "./f-entrada";

// ---------- tempos (palavras: ./words.json) ----------
const T_ABRACADA = 76.98, T_FAZ = 78.83, T_LINDA = 81.41;
const T_VIRA = 82.75;                        // começa o mergulho na janela («Deixei os três», 82,80; a Kombi parou em 82,5)
const T_PARADA = 87.6;                       // a câmera chega em C0/Z0 e fica

// ---------- gente ----------
// sentados numa Kombi andando: balanço pequeno (metade da vida padrão), um pulinho de estrada; tudo entra depois do corte
const sacode = (t: number, k: number) => lin(t, T_EF + 0.25, T_EF + 0.8) * (1 - lin(t, T_PARA - 0.4, T_PARA));
const sentado = (cut: number, k: number, amp = 0.5): ((t: number) => Mv) => {
  const v = vida(cut, k);
  return (t) => { const m = v(t), a = sacode(t, k); return { rot: (m.rot ?? 0) * amp, s: m.s, dy: -a * 3 * Math.abs(Math.sin(t * 4.7 + k)) }; };
};
// a sogra só tem uma pose na Kombi: em «linda» (81,06) ela inclina de leve para o lado do quadro (2°) e cresce 2,5 %, e fica
const T_LINDA0 = 81.06;
const senta = sentado(T_EF, 1.3, 0.45);
const CLEIDE = figura(F_CLEIDE, T_EF, 1.3, { mv: (t) => {
  const m = senta(t), p = lin(t, T_LINDA0 - 0.05, T_LINDA0 + 0.4), a = p * p * (3 - 2 * p);
  return { ...m, rot: (m.rot ?? 0) + 2 * a, s: (m.s ?? 1) * (1 + 0.025 * a) };
} });
// o rapaz do carreto mexe o volante de leve (o volante é o dele: o da pintura saiu do painel)
const volante = sentado(T_EF, 2.1, 0.3);
const DUDU = figura(F_DUDU, T_EF, 2.1, { mv: (t) => { const m = volante(t); return { ...m, rot: (m.rot ?? 0) + 1.2 * lin(t, T_EF + 0.3, T_EF + 1) * Math.sin(t * 0.9) * (1 - lin(t, T_PARA - 0.6, T_PARA)) }; } });
// o Wesley dorme: a cabeça balança com a estrada
const WESLEY = figura(F_WESLEY, T_EF, 0.4, { mv: sentado(T_EF, 0.4, 0.8) });

// ---------- luz de poste atravessando a cabine ----------
// uma faixa quente que passa da direita (frente) para a esquerda (fundo) a cada 2,5 s, por cima dos bancos e por baixo da
// gente (d 16,3), só com a Kombi andando
const D_LUZ = 16.3, PASSA = 1.15, CADA = 2.5, T_LUZ0 = 75.35;
const LX0 = -300, LX1 = 1330, LY0 = 0, LY1 = 1536;
const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  if (t < T_LUZ0 || t > T_PARA - 0.3) return null;
  const k = Math.floor((t - T_LUZ0) / CADA), p = (t - T_LUZ0 - k * CADA) / PASSA;
  if (p > 1) return null;
  const x = w * (1.2 - 1.6 * p), forca = Math.sin(Math.PI * p);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: x - w * 0.18, top: -h * 0.2, width: w * 0.36, height: h * 1.4, transform: "rotate(24deg)", opacity: forca,
        background: "linear-gradient(90deg, rgba(255,176,92,0), rgba(255,176,92,.3) 40%, rgba(255,196,120,.36) 50%, rgba(255,176,92,.3) 60%, rgba(255,176,92,0))" }} />
    </div>
  );
};
const [la, lb] = Wc(KOMBI_F, LX0, LY0, D_LUZ), [lc, ld] = Wc(KOMBI_F, LX1, LY1, D_LUZ);
const LUZ: Layer = H((w, h) => <Luz w={w} h={h} />, (la + lc) / 2, (lb + ld) / 2, D_LUZ, lc - la, ld - lb, { from: T_LUZ0, to: T_PARA });

// ---------- câmera do F1 ----------
// mira em px da pintura da Kombi numa profundidade d (como o mira do c-sala)
const miraK = (px: number, py: number, d: number, z: number, sx = 540, sy = 960): V2 => {
  const [wx, wy] = Wc(KOMBI_F, px, py, d), k = (d - z) / 10;
  return [wx - (sx - 540) * k, wy - (sy - 960) * k];
};
// rosto da sogra (centro da cabeça medida), em px da pintura
const rosto = (f: Fig, src = f.src): V2 => {
  const [hx, hy] = DIM[src].head!, ph = (f.hw * 10) / f.d / (KOMBI_F.h / KOMBI_F.H), pw = ph * asp(src);
  const [bx, by] = [KOMBI_F.W / 2 + (f.x * 10) / f.d / (KOMBI_F.h / KOMBI_F.H), KOMBI_F.H / 2 + (f.yF * 10) / f.d / (KOMBI_F.h / KOMBI_F.H)];
  return [bx - pw / 2 + hx * pw, by - ph + hy * ph];
};
const RC = rosto(F_CLEIDE);
const kC = (t: number, z: number, sx: number, sy: number, e?: Key[5]): Key => K(t, miraK(RC[0], RC[1], D_BANCO, z, sx, sy), z, 0, e);
// o 1º quadro é o plano dos dois (o para-brisa do recibo, onde o mergulho do E chega quase parado); um enquadramento novo a
// cada ≈ 1,5–2 s: segura nos dois («Na Kombi, a sogra foi na frente»), pousa na sogra e no palhaço («Abraçada…»), abre
// para o rosto e o balão («Faz trinta anos…»), chega no rosto para «linda» (quando ela inclina) e segura até a virada.
// Os planos dela são de perto (z ≥ 7, a câmera já passou do painel, d 6, que desce e sai por baixo do quadro): só assim o
// Dudu sai inteiro pela direita (de mais longe o rosto dele ficava sob a coluna de botões) sem a beirada esquerda dos
// bancos (p2/p3) entrar pela esquerda. O rosto dela entre x 355 e 380 da tela.
export const Z_A = 7.3, Z_B = 7.0, Z_C = 8.0;
const base: Key[] = [
  K(T_EF - 1 / 30, [0, 0], 0),
  K(76.0, [0, 24], 0.3, 0, "io"),
  kC(T_ABRACADA, Z_A, 362, 860, "io"),
  kC(78.45, Z_A + 0.2, 364, 856, "l"),
  kC(78.95, Z_B, 356, 960, "io"),
  kC(80.35, Z_B + 0.15, 357, 956, "l"),
  kC(80.95, Z_C, 376, 920, "io"),
  kC(82.0, Z_C + 0.1, 377, 916, "l"),
  kC(T_VIRA, Z_C + 0.15, 377, 914, "l"),
];
// tremor leve de Kombi (uma chave por quadro), só com ela andando
const tremor = (t: number): [number, number, number] => {
  const a = sacode(t, 0);
  return [a * 5 * (0.6 * Math.sin(t * 23.1) + 0.4 * Math.sin(t * 37.7 + 1)), a * 4 * (0.6 * Math.sin(t * 29.3 + 2) + 0.4 * Math.sin(t * 17.9)), a * 0.12 * Math.sin(t * 13.7 + 0.5)];
};
const f0 = Math.round(T_EF * 30), f1 = Math.round(T_VIRA * 30);
const camF1: Key[] = [base[0], ...Array.from({ length: f1 - f0 + 1 }, (_, i) => {
  const t = (f0 + i) / 30, c = camAt(base, t), [dx, dy, r] = tremor(t);
  return [t, c[1] + dx, c[2] + dy, c[3], r, "l"] as Key;
})];
const DE = camAt(base, T_VIRA);
camF1.push(...mergulhoSuave(T_VIRA, ultimo(T_F2), [DE[1], DE[2]], DE[3], PORTAL_W, RUA_D, PORTAL_HP).slice(1));
const focoF1 = (t: number) => D_BANCO + (RUA_D - D_BANCO) * clamp((t - T_VIRA) / 0.9);

const sF1: Shot = { a: T_EF, b: T_F2, fade: 0, focus: focoF1,
  layers: [FONT, ...fatiasK(), RUA, WESLEY, LUZ, CLEIDE, DUDU, PAINEL,
    // tamanho 32 em z 0 = 56–63 px na tela com a câmera em z 7–8 (os planos dela), o balão inteiro entre x ≈ 340 e 980
    Balao("Faz trinta anos que ninguém me chama de linda.", sobreCabeca(CLEIDE), CLEIDE.d, T_FAZ, T_LINDA + 0.15, { lado: "esq", tamanho: 32 })],
  cam: camF1 };

// ---------- F2: a porta do plano A, no relógio do quadro 0 ----------
// as camadas do A sem tirar nem pôr (mesma ordem: a semente do balanço de cada uma é o índice). Só o balão da esposa muda:
// o desenho dele (BalaoView) lê o relógio do vídeo, não o do plano; aqui o pulo de entrada (−0,2 no relógio do A) vai para
// FIM_EP − 0,2 no relógio do vídeo, e no último quadro ele está inteiro, como no quadro 0.
const T_ES_FIM = 2.82; // a-porta.tsx (fim da fala da esposa)
const balaoEsposa = (L: Layer): Layer => ({
  ...Balao("Robson. Por que a minha mãe tá no teu colo?", sobreCabeca(ESPOSA, { folga: 10 }), D_ES, FIM_EP - 0.2, FIM_EP + T_ES_FIM + 0.04, { lado: "dir", tamanho: 50 }),
  from: L.from, to: L.to,
});
const CAMADAS_A = SHOTS_A[0].layers.map((L) => (L.html && L.from === -0.2 ? balaoEsposa(L) : L));
// câmera: funda na casa amarela (o que o portal da janela da Kombi mostra) → recua numa curva alta (por cima do portão e
// das cabeças, sem passar rente aos rostos) até um ponto de respiro diante da porta (z 3, em 85,95, quando a luz da porta
// entra) → assenta em C0/Z0 (≈ 87,6) e para. Uma chave por quadro na curva (Bézier quadrática, suavizada nas pontas).
const T_RESPIRO = 85.95, Z_RESPIRO = 3.0;
const P0: [number, number, number] = [CAM_F2[0], CAM_F2[1], Z_F2];
const P1: [number, number, number] = [230, -900, 9];
const P2: [number, number, number] = [C0[0] + 8, C0[1] - 40, Z_RESPIRO];
const curva = (t: number) => {
  const u = clamp((t - (T_F2 - 1 / 30)) / (T_RESPIRO - (T_F2 - 1 / 30))), s = u * u * (3 - 2 * u), a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
  return P0.map((_, i) => a * P0[i] + b * P1[i] + c * P2[i]) as [number, number, number];
};
const g0 = Math.round(T_F2 * 30) - 1, g1 = Math.round(T_RESPIRO * 30);
const camF2: Key[] = [
  ...Array.from({ length: g1 - g0 + 1 }, (_, i) => { const t = (g0 + i) / 30, [x, y, z] = curva(t); return [t, x, y, z, 0, "l"] as Key; }),
  K(T_PARADA, C0, Z0, 0, "io"), K(FIM_EP, C0, Z0, 0, "l"),
];
// foco: acompanha a câmera — no fundo (a fatia p0, 40, nítida como no portal) → no degrau em 85,95 (o foco do A no quadro 0)
const focoF2 = (t: number) => {
  if (t >= T_RESPIRO) return D_DEGRAU;
  const p = clamp((t - T_F2) / (T_RESPIRO - T_F2));
  return curva(t)[2] + (40 - Z_F2) + (D_DEGRAU - Z_RESPIRO - (40 - Z_F2)) * p * p * (3 - 2 * p);
};
const clock = (t: number) => t - FIM_EP;
const T_CLAREIA = 86.0; // o plano claro entra em 85,75 → 86,25 (fade 0,5)
const sF2a: Shot = { a: T_F2, b: T_CLAREIA, fade: 0, tone: TOM_F2, focus: focoF2, layers: CAMADAS_A, cam: camF2,
  // a poeira (d 5, 8, 13) entra só com a câmera já perto da porta: no recuo ela passava rente à câmera e virava um borrão
  atmos: { poeira: 12, seed: 9, de: 85.5 }, clock };
const sF2b: Shot = { ...sF2a, a: T_CLAREIA, b: FIM_EP, fade: 0.5, tone: undefined };

export const SHOTS_F: Shot[] = [sF1, sF2a, sF2b];
export const SHOTS = SHOTS_F; // para o confere.ts
// para quem vem antes/depois: a câmera no 1º quadro do F ([0, 0], z 0, o para-brisa do recibo) e no último (C0, Z0)
export const F_FIM = { t: FIM_EP, cam: [C0[0], C0[1], Z0] };
