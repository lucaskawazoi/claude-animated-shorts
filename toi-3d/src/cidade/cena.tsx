// UMA CENA NA CIDADE: a mesma `Plano[]` da v4 (`src/v4/LEIA.md`, seção 1), com a cidade inteira em volta. Quem filma lê `USO.md`; exemplo para copiar: `exemplos/ex-mercado.tsx`.
//   { id, t0, hora: 16, lugar: "mercado", f: (c) => ({ cam, foco, nos: <Vivo … cam={cam.p} /> }) }
// Céu, sol, névoa, cor e borrão de câmera vêm da cidade: não ponha `Sol`, `LuzQuarto` nem céu no plano (`luz` aqui é luz A MAIS, de lâmpada). Com `lugar`, TODA coordenada do plano (câmera, foco, boneco) é a do lugar.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useFonts } from "../Beats";
import { Ctx, Plano, Saida, planoEm } from "../v4/palco";
import { V3, add3, cl, dist3, sm } from "../v4/num";
import { Olho, TelaCidade } from "./ar";
import { Cidade } from "./Cidade";
import { Parada, drone } from "./direcao";
import { DaCidade, LENTES, LenteT, Some } from "./gente";
import { hora as horaDe } from "./horas";
import { LUGARES, QUEM } from "./lugares/indice";
import { Ancora, ENCAIXE, LUG, Nome, ancora, casaDe } from "./mapa";

export type Onde = Nome | keyof typeof ENCAIXE | Ancora;
export type SaidaC = Saida & { /** a pupila: 1 na rua, 1,2 a 1,6 dentro de casa */ exp?: number; /** janelas acesas 0..1 (padrão: o da hora) */ acesa?: number; /** chão molhado 0..1 */ molha?: number; nuvens?: number; /** multiplica a névoa: 0.4 = cidade nítida até longe */ ar?: number; /** sol noutro lugar do céu, em graus: [0 leste, 90 sul, 180 oeste; altura]. −3 = disco nascendo na linha do mar */ sol?: [number, number]; /** onde a sombra é nítida (padrão: em volta de `cam.l`) */ sombra?: { p: V3; r: number }; /** borrão de câmera: 0 tira, 0,6 é o normal */ rastro?: number };
export type PlanoC = Omit<Plano, "f"> & { f: (c: Ctx) => SaidaC; /** hora do dia, 0 a 24 (ou função dos segundos do plano) */ hora?: number | ((tt: number) => number); /** zero das coordenadas do plano */ lugar?: Onde;
  /** lugares que somem inteiros */ sem?: string[]; /** lugares que ficam de pé, mas vazios: a cena traz a gente dela */ semGente?: string[]; /** só um dos principais some de onde a cidade o põe, porque a cena traz o seu: "nora" (feira), "lia" (ônibus), "teo", "avo", "mae", "duda", "gil" */ some?: string[]; /** quem mora ali age: { "noraFeira.conta": 1.2 } = segundos deste plano */ deixas?: Record<string, number>; marcas?: string[]; /** segundos a mais no relógio da rua neste plano: troca quem está passando (`ferramentas/pedestres.tsx` diz o número) */ atraso?: number };
/** `semGente: NINGUEM` = a cidade inteira de pé e vazia: sem gente, bicho, carro nem coisa que se mexe. Sobram os pássaros no céu e quem está pintado atrás de algumas janelas */
export const NINGUEM = LUGARES.map((l) => l.nome);
const NADA: string[] = [];
/** o zero de um lugar. Nome que está nas duas listas (escola) vale o do cenário: a porta da frente */
export const ondeE = (o?: Onde): Ancora => (!o ? ancora([0, 0, 0]) : typeof o !== "string" ? o : o in ENCAIXE ? ENCAIXE[o as keyof typeof ENCAIXE] : o in LUG ? casaDe(o as Nome) : (() => { throw new Error(`lugar «${o}» não existe. Tenho: ${[...Object.keys(ENCAIXE), ...Object.keys(LUG)].join(", ")}`); })());

/** a câmera de um voo: `const V = voa([{ t: 0, em: [x, y, z], olha: [x, y, z] | "noraFeira", fov: 50 }, { t: 2, … }])` fora do plano; dentro, `cam: V(tt)`. Freia e se inclina na curva sozinha; `pousa: 0` na última parada = chega e para */
export const voa = (rota: Parada[]) => drone({ nome: "cena", dur: 0, horas: [[0, 12]], rota, deixas: [] }, QUEM).cam;

/** câmera do plano → câmera do mundo, com o tremor da v4 */
export const olho = (s: Saida, A: Ancora): Olho => { const c = s.cam, p = A.em(c.p), l = A.em(c.l), D = dist3(p, l), [tx, ty, tr] = s.tremor ?? [0, 0, 0], h = D * Math.tan((c.fov * Math.PI) / 360), f = new THREE.Vector3(...l).sub(new THREE.Vector3(...p)).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f), m = r.multiplyScalar(tx * h).add(u.multiplyScalar(ty * h)).toArray() as V3;
  return { p: add3(p, m), l: add3(l, m), fov: c.fov, roll: (c.roll ?? 0) + tr * 0.25, near: c.near ?? (D > 30 ? 0.3 : cl(D * 0.03, 0.015, 0.08)), far: c.far }; };

/** quanto a imagem anda entre dois olhares, em pixels de 1080 */
export const anda = (a: Olho, b: Olho) => { const F = (o: Olho) => new THREE.Vector3(...o.l).sub(new THREE.Vector3(...o.p)), fa = F(a), fb = F(b), px = 1080 / ((a.fov * Math.PI) / 180); return fa.angleTo(fb) * px + (dist3(a.p, b.p) / Math.max(0.1, fa.length())) * px * 0.5 + Math.abs((a.roll ?? 0) - (b.roll ?? 0)) * 500 + (Math.abs(a.fov - b.fov) / a.fov) * 500; };
/** tranco de um a três quadros não borra: só eles sairiam moles, e na tela parece perda de foco (TP5, 976,36 s, 24/12). Limite = 2,2 vezes o andar do meio em sete quadros; câmera que anda de verdade borra como sempre. Dá 0 a 1, vezes `rastro` */
export const firme = (em: (d: number) => Olho) => { const v = (k: number) => anda(em(k / 25), em(k / 25 - 0.02)), v0 = v(0); if (v0 < 6) return 1; const V = [-3, -2, -1, 1, 2, 3].map((k) => { try { return v(k); } catch { return 0; } }).concat(v0).sort((x, y) => x - y); return Math.min(1, (2.2 * V[3] + 3) / v0); };

/** `planos` em ordem de `t0`; `lista` = segundos avulsos, um por quadro (fotos). `hora` e `lugar` valem para o plano que não disser os seus. `base` = segundo do mundo em que o filme começa (muda quem está passando na rua) */
const LP = new Map<string, LenteT[]>(), /** as câmeras do plano em 5 instantes: a multidão que aparece grande vira boneco inteiro o plano todo (`LENTES`) */ lentes = (p: PlanoC, d: number) => { const k = `${p.id}|${p.t0}`; let L = LP.get(k); if (!L) { L = [0, 0.25, 0.5, 0.75, 0.99].flatMap((x) => { const tt = x * d, t = p.t0 + tt; try { const q = p.f({ t, tt, d, f: Math.round(t * 25) } as Ctx).cam; return [...q.p, ...q.l, q.fov].every(Number.isFinite) ? [{ p: q.p, l: q.l, fov: q.fov, t }] : []; } catch { return []; } }); LP.set(k, L); } return L; };
/** a tela do filme chama isto a cada quadro, também no plano de interior: senão a multidão de dentro usa as câmeras do último plano de rua */
export const poeLentes = (p: any, d: number, t: number) => { LENTES.v = lentes(p, d); LENTES.t = t; };
export const FilmeCidade: React.FC<{ planos: PlanoC[]; fim: number; de?: number; leve?: boolean; lista?: number[]; hora?: number; lugar?: Onde; base?: number }> = ({ planos, fim, de = 0, leve, lista, hora = 12, lugar, base: base0 = 40 }) => {
  const fr = useCurrentFrame(), { fps, width: w, height: h } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : de + fr / fps, [q, c] = planoEm(planos as Plano[], t, fim), p = q as PlanoC; c.f = Math.round(t * 25); if (!ok) return <AbsoluteFill />;
  poeLentes(p, c.d, c.t); const base = base0 + (p.atraso ?? 0), s = p.f(c), A = ondeE(p.lugar ?? lugar), dt = 0.5 / 25, cam = olho(s, A), em = (d: number): Olho => { /* o borrão pede o plano antes do começo; plano que não sabe responder (erro ou NaN) fica com a câmera de agora, sem borrar */ try { const k = olho(p.f({ ...c, t: c.t + d, tt: c.tt + d }), A); if ([...k.p, ...k.l, k.fov].every(Number.isFinite)) return k; } catch {} return cam; }, antes = em(-dt), H = p.hora ?? hora, hh = typeof H === "function" ? H(c.tt) : H, D = dist3(cam.p, cam.l), foco = s.foco === undefined ? D : typeof s.foco === "number" ? s.foco : dist3(cam.p, A.em(s.foco));
  /** o que este plano manda; senão, a última vez que a deixa tocou até agora; senão, quanto falta. `99` num plano = «aqui ela ainda não tocou» */
  const desde = (quem: string, faz: string) => { const m = p.deixas?.[`${quem}.${faz}`]; let v = m === undefined ? undefined : p.t0 + m; if (v === undefined) for (const k of planos) { const d = k.deixas?.[`${quem}.${faz}`]; if (d !== undefined && (v === undefined || k.t0 + d <= t)) v = k.t0 + d; } return v === undefined ? -99 : t - v; };
  const nos = (<><DaCidade.Provider value={true}><Some.Provider value={p.some ?? NADA}><Cidade cam={cam.p} t={t + base} hora={hh} noite={horaDe(hh).noite} desde={desde} sem={p.sem?.filter((n) => n !== "transito")} semGente={[...(p.semGente ?? []), ...(p.sem ?? [])]} marcas={p.marcas} /></Some.Provider></DaCidade.Provider>
    <group key={p.id} position={A.p} rotation={[0, A.ry, 0]}>{s.luz}{s.nos}</group></>);
  const tela = (<TelaCidade w={w} h={h} leve={leve} chave={p.id} q={{ arte: s.arte, cam, antes, hora: hh, t: t + base, nos, dom: s.dom, borra: (s.rastro ?? 0.6) * (s.rastro === 0 ? 0 : firme(em)), exp0: s.exp, acesa: s.acesa, molha: s.molha, nuvens: s.nuvens, sol: s.sol, nevoa: s.ar, sombra: s.sombra ? { p: A.em(s.sombra.p), r: s.sombra.r } : { p: cam.l, r: cl(D * 1.4, 9, 260) },
    foco: foco < 16 ? foco : undefined, faixa: s.faixa ?? foco * 0.7, boke: (s.boke ?? 1.6) * sm(16, 9, foco), ao: cl((s.ao ?? foco * 0.12) * 0.62, 0.05, 2.4), sat: 0.24 + (s.sat ?? 0.08) - 0.08, con: 0.2 + (s.contraste ?? 0.03) - 0.03, vin: 0.24 + (s.vin ?? 0.32) - 0.32 }} />);
  return s.filtro ? <AbsoluteFill style={{ filter: s.filtro }}>{tela}</AbsoluteFill> : tela; };
export type { Ctx, V3 };
