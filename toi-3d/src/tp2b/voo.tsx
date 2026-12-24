// TP2 · o voo de «Faltam vinte e nove dias para a ponte»: a ponte calma, a avenida, a porta da escola, o corredor e o pote, sem corte. Composição própria (TP2V, tela da cidade), emendada como vídeo entre 123,3 s e b4.2.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { V3, sm } from "../v4/num";
import { TelaCidade } from "../cidade/ar";
import { Cidade } from "../cidade/Cidade";
import { Folha, dirige, tabela } from "../cidade/direcao";
import { hora } from "../cidade/horas";
import { QUEM } from "../cidade/lugares/indice";
import { alto } from "../cidade/terreno";
import { ElencoNoPote } from "./cena04";
export const FIMV = 6.6;
const POTE: V3 = [162, 0, -42];
const FOLHA: Folha = { nome: "tp2v", dur: FIMV, molha: 0, horas: [[0, 10], [FIMV, 10]], mao: [[0, 0.25], [2, 0.7], [FIMV, 0.4]], exp: [[4.9, 1], [5.4, 1.35], [6.0, 1.42], [6.6, 1.55]],
  rota: [ // corre, espia, corre: quem se vê bem é o Beto brigando com a porta
    { t: 0, em: [-45, 17, 27], olha: [-4, 6.5, -4], fov: 46, nota: "a ponte inteira, calma" },
    { t: 1.15, em: [-42, 15.4, 20], olha: [0, 7, -4], fov: 46 },
    { t: 1.9, em: [-33, 13.2, 6], olha: [12, 8.4, -3], fov: 54, nota: "passa por cima da viga" },
    { t: 2.15, em: [-21, 11.8, -1.4], olha: [30, 7.8, -3], fov: 58 },
    { t: 2.4, em: [-8, 9.6, -2.8], olha: [40, 7.6, -3], fov: 60 },
    { t: 2.8, em: [34, 8.6, -2.8], olha: [84, 5, -4], fov: 62, nota: "sai da ponte na avenida" },
    { t: 3.15, em: [82, 5.6, -4], olha: [128, 3.6, -13], fov: 62 },
    { t: 3.42, em: [119, 4.6, -8], olha: [147, 4.2, -32], fov: 62, nota: "o largo da escola" },
    { t: 3.7, em: [137, 3.2, -17], olha: [150, 2.6, -36], fov: 58 },
    { t: 4.0, em: [146.2, 1.7, -26.4], olha: [150, 1.7, -36], fov: 50 },
    { t: 4.45, em: [148.7, 1.36, -29.4], olha: [150, 1.3, -36], fov: 46, nota: "espia: o Beto, de ombro na porta pesada" },
    { t: 5.0, em: [149.6, 1.24, -31.5], olha: [149.98, 1.18, -37], fov: 50 },
    { t: 5.4, em: [149.95, 1.24, -35.9], olha: [151.5, 1.15, -41.5], fov: 62, nota: "pela fresta" },
    { t: 5.74, em: [151.1, 1.45, -40.5], olha: [155, 1.0, -42.4], fov: 64, r: -0.1, nota: "corredor" },
    { t: 6.1, em: [157.7, 1.45, -40.2], olha: [161.6, 0.9, -42.1], fov: 56, nota: "cantina" },
    { t: FIMV, em: [161.58, 1.72, -38.5], olha: [162, 0.8, -42.72], fov: 40, pousa: 0.12, nota: "ele, agarrado ao pote: o enquadre de b4.2" },
  ],
  deixas: [{ quem: "pombos-patio", faz: "voa", quando: { t: 3.2 } }, { quem: "bandeira", faz: "bate", quando: { t: 3.4 } }, { quem: "beto", faz: "empurra", quando: { t: 3.9 } }, { quem: "pequeno", faz: "entra", quando: { t: 4.95 } }, { quem: "pe", faz: "mexe", quando: { t: 5.6 } }, { quem: "mesa", faz: "vira", quando: { t: 5.9 } }] };
export const VOO = dirige(FOLHA, QUEM);
export const VooPonte: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const q = useCurrentFrame(), { width: w, height: h, fps } = useVideoConfig(), t = lista ? lista[Math.min(q, lista.length - 1)] : q / fps, c = VOO.cam(t), y = c.p[1] - Math.max(0, alto(c.p[0], c.p[2])), perto = c.foco < 7, l: V3 = [c.p[0] - POTE[0], c.p[1], c.p[2] - POTE[2]];
  return <TelaCidade w={w} h={h} leve={leve} chave="TP2V" q={{ cam: { ...c, near: y > 14 ? 0.3 : 0.06 }, antes: VOO.cam(t - 0.5 / 25), hora: VOO.hora(t), t, sombra: VOO.sombra(t, (x, z) => Math.max(0, alto(x, z))), molha: 0, borra: 0.62, exp0: tabela(FOLHA.exp!)(t), foco: perto ? c.foco : undefined, faixa: Math.max(1.2, c.foco * 0.8), boke: 1.5 * sm(7, 4, c.foco), ao: Math.max(0.5, Math.min(2.4, c.foco * 0.12)),
    nos: <><Cidade cam={c.p} t={t} hora={VOO.hora(t)} noite={hora(VOO.hora(t)).noite} desde={VOO.desde(t)} />{t > FIMV - 1.4 ? <group position={POTE}><ElencoNoPote c={{ t: 125.69 + t - FIMV, tt: t - FIMV, d: 1, f: 0 } as any} cam={{ p: l, l: [0, 0.8, 0], fov: c.fov }} /></group> : null}</> }} />; };
