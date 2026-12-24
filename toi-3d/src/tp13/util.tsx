// O que as cenas do TP13 têm em comum: tempos tirados da voz, atalhos de lugar e o tamanho do Quase por dia.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx, Saida } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { LuzQuarto } from "../v4/quarto";
import { Dir } from "../v4/luz";
import { V3, mix } from "../v4/num";
import { desenho } from "../v4/malha";
import { Ambiente } from "../pecas/luz";
import { LUME, PELE, PELE_K } from "../pecas/materia";
import { CABELO } from "../pecas/cabelo";
import { Quarto, QuartoP } from "../pecas/quarto/quarto";
import { LuzSala, LuzSalaDia, Sala, SalaP } from "../pecas/casa/sala";
import { Cozinha } from "../pecas/cozinha/sala";
import TEMPOS from "./tempos.json";

const T0 = TEMPOS.t0 as Record<string, number>, FR = TEMPOS.f as unknown as Record<string, [number, number, string][]>;
/** 4 s depois da última palavra: ela dá mais uma volta e o Quase fecha o olho */
export const FIM13 = TEMPOS.fim + 4;
/** plano do filme: o de sempre ou, com `cidade`, o da cidade (hora, lugar, sem, semGente, some, deixas: `src/cidade/USO.md`) */
export type Plano13 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; some?: string[]; deixas?: Record<string, number>; marcas?: string[]; atraso?: number; quieta?: boolean; fr: [number, number][] };
/** câmera parada nunca fica parada: quem não escreveu movimento ganha uma aproximação lenta com um passo de lado (`tela-viva`: 34 dos 118 s estavam abaixo de 35%). Começa um pouco mais aberta e termina um pouco mais perto; `quieta` desliga */
const respira = (id: string, f: (c: Ctx) => SaidaC, quieta?: boolean) => { let anda: number | undefined; const lado = [...id].reduce((a, q) => a * 31 + q.charCodeAt(0), 7) % 2 ? 1 : -1;
  return (c: Ctx): SaidaC => { PELE_K.value = 0; const s = f(c); if (quieta || !(c.d > 0)) return s;
    if (anda === undefined) { const k = (x: number) => f({ ...c, tt: x, t: c.t - c.tt + x }).cam, m = (x: number) => { const a = k(x), b = k(x + 0.04), D = Math.hypot(...a.p.map((v, i) => v - a.l[i])); return ((Math.hypot(...a.p.map((v, i) => v - b.p[i])) + Math.hypot(...a.l.map((v, i) => v - b.l[i]))) / D + Math.abs(a.fov - b.fov) / a.fov) / 0.04; }; anda = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 0.95].map((q) => m(q * c.d)).sort((a, b) => a - b)[3]; } // a do meio: corte de câmera dentro do plano não conta como movimento
    const falta = 1 - Math.min(1, anda / 0.04); if (falta <= 0) return s; const { p, l } = s.cam, v = l.map((q, i) => q - p[i]), h = Math.hypot(v[0], v[2]) || 1, u = Math.min(c.tt, 5) - 0.25 * Math.min(c.d, 5), z = 0.036 * falta * u, x = 0.018 * falta * lado * u;
    return { ...s, cam: { ...s.cam, p: [p[0] + v[0] * z - v[2] * x * (Math.hypot(...v) / h), p[1] + v[1] * z, p[2] + v[2] * z + v[0] * x * (Math.hypot(...v) / h)] as V3 } }; }; };
/** `[id, f, opções]`: o começo do plano vem da voz (`tempos.json`, gerado por linha/tp13/tempos-planos.py). Um id com ponto (`06d.2`) é um corte a mais dentro do plano: diga `em` = segundos depois do começo dele */
export const cena = (L: [string, (c: Ctx) => SaidaC, (Partial<Plano13> & { em?: number })?][]): Plano13[] => L.map(([id, f, o = {}]) => { const { em = 0, ...r } = o, b = id.split(".")[0]; if (T0[b] === undefined) throw new Error("plano sem tempo: " + id); if (r.sem?.includes("passeio")) r.semGente = [...(r.semGente ?? []), "passeio-leste", "passeio-oeste"]; /* gente solta que a cidade ganhou depois: passava colada na câmera */ return { id, t0: T0[b] + em, f: respira(id, f, r.quieta), fr: frases(b), ...r }; });
/** as frases do plano, em segundos desde o começo dele: `frases("02i")[1][0]` = quando a segunda frase começa */
export const frases = (id: string): [number, number][] => (FR[id] ?? []).map(([a, b]) => [a - T0[id], b - T0[id]]);
/** começo da frase `i` do plano, em segundos do plano */
export const fala = (id: string, i = 0) => frases(id)[i][0];

/** segundos entre o começo de dois planos da voz */
export const entre = (a: string, b: string) => T0[b] - T0[a];
/** começo da palavra, em segundos do plano: `dito("03d", "pedra")`; a segunda vez que ela aparece, `dito("03d", "pedra", 1)` */
export const dito = (id: string, palavra: string, n = 0) => { const L = (TEMPOS.p as unknown as Record<string, [number, string][]>)[id].filter(([, w]) => w === palavra.toLowerCase()); if (!L[n]) throw new Error(`«${palavra}» não está em ${id}`); return L[n][0] - T0[id]; };

/** o tamanho dele: `s` do `<Quase>` para cada dia. 1 kg cabe no bolso; no dia mil a cabeça é maior que você */
export const TAM = (dia: number) => { const P: [number, number][] = [[1, 0.17], [60, 0.36], [100, 0.48], [200, 0.72], [300, 1.15], [500, 2.15], [900, 5], [1000, 5.4]]; for (let i = 1; i < P.length; i++) if (dia <= P[i][0]) return mix(P[i - 1][1], P[i][1], (dia - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return 5.4; };
/** você com 8 anos (dia 1) e com 11 (dia 1000): `w.k` */
export const K8 = 0.86, K11 = 1;
/** a praça da roda-gigante, a maior da cidade: o zero é onde ele segura o Quase; olhando para o leste (o sol das 8h na cara), com a roda inteira atrás dele. Bilheteria em ≈ [-9, 0, 3] */
export const PRACA = ancora([-56, 0.11, 56], Math.PI / 2);

type O = Partial<Saida> & { alvo?: V3; r?: number };
/** a exposição do rosto e de onde vem a luz dele. A pele do canal é papel branco (folhas aprovadas da gestora): `x` perto de 1; só baixe onde a lâmpada tinge */
/** `k` = quanto o rosto guarda o branco dele; `cab` = [exposição, quanto guarda a cor] do cabelo. Sem isto a noite deixava a cara lilás e o cabelo azul vivo, e o abajur deixava a cara parda (gestora, 24/12 16h40) */
export const Pele: React.FC<{ x: number; q?: number; de: V3; k?: number; cab?: [number, number] }> = ({ x, q = 1, de, k = 0, cab }) => { PELE.value.set(x, 1, q); LUME.value.set(...de, 1); PELE_K.value = k; if (cab) CABELO.value.set(...cab); return null; };
const Branco: React.FC<{ x: number; k: number }> = ({ x, k }) => { PELE.value.x = x; PELE_K.value = k; return null; };
/** a sala deles (planta em pecas/casa/planta-sala.ts); `ab` = abajur 0..1; `dia` = manhã */
export const naSala = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O & { sala?: Partial<SalaP>; dia?: boolean; ab?: number } = {}): Saida => { const { sala, dia, ab = 1, alvo, r = 2.6, ...s } = o, L = dia ? LuzSalaDia : LuzSala; return { arte: 2, vin: 0.3, ao: 0.25, cam, luz: <><L alvo={alvo ?? cam.l} r={r} {...(dia ? {} : { ab })} />{dia ? null : <Branco x={1.25} k={0.65} />}</>, nos: <><Sala t={c.t} cam={cam.p} dia={dia} ab={dia ? 0 : ab} chuva={0} semPolt semCesta semCao {...sala} />{nos}</>, ...s } as Saida; };
/** a cozinha; planta em pecas/cozinha/planta.ts */
export const naCozinha = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O & { coz?: Partial<React.ComponentProps<typeof Cozinha>>; dia?: number } = {}): Saida => { const { coz, dia = 1, alvo, r = 2.8, ...s } = o; return { arte: 2, vin: 0.25, ao: 0.25, cam, luz: <><Pele x={2} q={0.1} k={0.6} de={[-0.6, 2.6, 4.5]} /><hemisphereLight args={["#fff6f0", "#d8a08c", 0.8]} /><Dir dir={[-0.35, 0.9, 0.7]} alvo={alvo ?? cam.l} c="#ffeed4" i={0.85} r={r} far={16} sombra mole={0.3} /><Ambiente a={dia ? "manha" : "neutro"} i={0.4} /></>, nos: <><Cozinha t={c.t} dia={dia} hora={6} semVapor {...coz} />{nos}</>, ...s }; };
/** a sombra de quem encosta no chão: o piso claro da cozinha engole a sombra da luz, e o pé boiava. `p` = [x, z] */
let contatoM: THREE.MeshBasicMaterial | undefined; const CONTATO = new THREE.PlaneGeometry(1, 1);
export const Contato: React.FC<{ p: [number, number]; r?: number; k?: number }> = ({ p, r = 0.3, k = 1 }) => { contatoM ??= new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, map: desenho("tp13-contato", 1, 1, 256, (g) => { const d = g.createRadialGradient(0, 0, 0.02, 0, 0, 0.5); d.addColorStop(0, "rgba(84,34,24,0.62)"); d.addColorStop(0.45, "rgba(84,34,24,0.34)"); d.addColorStop(1, "rgba(84,34,24,0)"); g.fillStyle = d; g.fillRect(-0.5, -0.5, 1, 1); }) }); return <mesh geometry={CONTATO} material={contatoM} position={[p[0], 0.006, p[1]]} rotation={[-Math.PI / 2, 0, 0]} scale={[2 * r, 2 * r * k, 1]} renderOrder={2} />; };
/** o quarto dos dois; medidas em pecas/quarto/medidas.ts */
export const noQuarto = (c: Ctx, cam: Cam, nos: React.ReactNode, o: O & { q?: Partial<QuartoP>; hora?: "manha" | "noite" } = {}): Saida => { const { q, hora = "noite", alvo, r = 2.6, ...s } = o; return { arte: 2, vin: 0.3, ao: 0.3, cam, luz: <>{hora === "noite" ? <><Pele x={0.75} q={0.4} k={0.8} de={[-2.6, 1.9, 1.6]} cab={[0.28, 0.9]} /><hemisphereLight args={["#8f98ee", "#8a6496", 0.75]} /><Dir dir={[-0.35, 0.9, 0.95]} alvo={alvo ?? cam.l} c="#ffd6ac" i={1.0} r={r} far={16} sombra mole={0.3} /></> : <LuzQuarto hora={hora} alvo={alvo ?? cam.l} r={r} />}<Ambiente a={hora === "manha" ? "neutro" : "noite"} /></>, nos: <><Quarto t={c.t} hora={hora} {...q} />{nos}</>, ...s }; };
