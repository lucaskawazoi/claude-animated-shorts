// A cidade inteira: `<Cidade cam={cam.p} t={t} hora={7} />` dentro de `TelaCidade`; ou no palco do episódio, com `poeHora(hora, t)` antes e as luzes de lá.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";
import { Fixo, Plantacao, matCidade } from "./malhas";
import { familias } from "../pecas/rua/familias";
import { M, Obra, cor3 } from "./obra";
import { AGUA, CANAL, LAGO, RUAS } from "./mapa";
import { chao, mato, pico, pinheiros, pinhoG } from "./terreno";
import { ARV, bairro, copaG, ruas } from "./quarteirao";
import { miudeza } from "./miudeza";
import { UC } from "./materia";
import { LuzDeRua } from "./noite";
import { Transito } from "./transito";
import { LUGARES, atraso, tem } from "./lugares/indice";
import { Vazio } from "./gente";
import type { LugarDef, PV } from "./lugar";
import { arte2 } from "../pecas/arte";
import { Capim } from "../pecas/rua/capim";

/** espelho d'água: um plano com a matéria «água»; `corre` = m/s para o sul */
export const aguaG = (w: number, h: number, corre: number, cor: string) => { const g = new THREE.PlaneGeometry(w, h, Math.ceil(w / 20), Math.ceil(h / 20)); g.rotateX(-Math.PI / 2); const n = g.attributes.position.count, C: number[] = [], K: number[] = [], U: number[] = [], c = cor3(cor); for (let i = 0; i < n; i++) { C.push(...c); K.push(M.agua, 0.5, corre, 0); U.push(0, 0); } g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(K, 4)); g.setAttribute("aU", new THREE.Float32BufferAttribute(U, 2)); return g; };
export const Agua: React.FC = () => { const G = React.useMemo(() => { const q = new THREE.Group(), p = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { const m = new THREE.Mesh(g, matCidade()); m.position.set(x, y, z); m.receiveShadow = true; q.add(familias(m)); }; p(aguaG(78, 580, 1.6, "#2f78a8"), 0, AGUA, -152); p(aguaG(3400, 2400, 0.3, "#2f78a8"), 0, AGUA - 0.02, 1338); p(aguaG(LAGO.rx * 2.3, LAGO.rz * 2.3, 0.12, "#2f8fa0"), LAGO.x, -0.55, LAGO.z); p(aguaG(100, 14, 0.5, "#2f8fa0"), (CANAL[0][0] + CANAL[1][0]) / 2, -1.7, -164); return q; }, [arte2()]); return <primitive object={G} dispose={null} />; };
const VP = ["#2f7d4f", "#3a8a4c", "#256b52", "#4c9a50", "#1f5f4c"], VC = ["#4fae52", "#62bd4e", "#3f9c5a", "#7cc24e", "#58b06a", "#e58fa6"];
/** a esta hora não há ninguém neste lugar */
const dorme = (l: LugarDef, h: number) => !!l.dorme && (l.dorme[0] > l.dorme[1] ? h >= l.dorme[0] || h < l.dorme[1] : h >= l.dorme[0] && h < l.dorme[1]);
/** a fileira da avenida às vezes caía dentro da rua que a cruza */
const foraDaPista = ([x, , z]: number[]) => !RUAS.some((r) => { const v = r.a[0] === r.b[0], c = v ? x - r.a[0] : z - r.a[1], l = v ? z : x, i = v ? 1 : 0; return Math.abs(c) < r.w / 2 + 0.3 && l > Math.min(r.a[i], r.b[i]) && l < Math.max(r.a[i], r.b[i]); });
/** só o que não se mexe e não tem dono: chão, serra, água, ruas, quarteirões, árvores */
export const Base: React.FC<{ cam: V3 }> = ({ cam }) => (<><Fixo nome="chao" f={(o: Obra) => { chao(o); pico(o); }} cam={cam} lado={160} /><Agua /><Fixo nome="ruas" f={ruas} cam={cam} /><Fixo nome="bairro" f={bairro} cam={cam} /><Fixo nome="miudeza" f={miudeza} cam={cam} />
  <Plantacao nome="pinheiros" pes={pinheiros} g={pinhoG} cor={(r) => VP[Math.floor(r * 4.99)]} cam={cam} longe={620} /><Plantacao nome="mato" pes={mato} g={copaG} cor={(r) => VC[Math.floor(r * 5.15)]} cam={cam} longe={260} canteiro={80} /><Plantacao nome="copas" pes={() => ARV.filter(foraDaPista)} g={copaG} cor={(r) => VC[Math.floor(r * 5.4)]} cam={cam} /></>);
export const Cidade: React.FC<Omit<PV, "desde" | "marcas" | "noite"> & Partial<Pick<PV, "desde" | "marcas" | "noite">> & { /** lugares que não entram (a cena traz o seu) */ sem?: string[]; /** lugares de pé, mas sem ninguém. Na escola os móveis ficam; nos outros, só o que não se mexe */ semGente?: string[]; /** relógio de cada lugar, em segundos de atraso (voos montados de trechos) */ desloca?: Record<string, number> }> = ({ sem = [], semGente = [], desloca = {}, desde = () => -99, marcas = ["ep1"], noite = 0, ...p }) => { UC.uGente.value = LUGARES.every((l) => tem(semGente, l)) ? 0 : 1; return (<><Base cam={p.cam} /><Transito t={p.t} noite={noite} semCarro={!sem.includes("transito")} />
  {LUGARES.filter((l) => !tem(sem, l)).map((l) => <React.Fragment key={l.nome + (l.segue ?? "")}>{l.fixo ? <Fixo nome={`l-${l.nome}`} f={l.fixo} cam={p.cam} /> : null}{l.Vivo && Math.hypot(p.cam[0] - l.centro[0], p.cam[1] - l.centro[1], p.cam[2] - l.centro[2]) < l.raio && (l.oco || !(tem(semGente, l) || dorme(l, p.hora))) ? <Vazio.Provider value={!!l.oco && (tem(semGente, l) || dorme(l, p.hora))}><l.Vivo {...p} t={p.t - atraso(desloca, l)} desde={desde} marcas={marcas} noite={noite} /></Vazio.Provider> : null}</React.Fragment>)}<Capim cam={p.cam} sem={sem} />{/* por último: quem enche a lista de lâmpadas são os lugares */}<LuzDeRua cam={p.cam} noite={noite} /></>); };
