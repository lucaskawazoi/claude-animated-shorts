// Os bichos do TP7: a casca que escolhe entre o desenho de hoje e a peça de verdade (`src/pecas/bichos`). Mesmas medidas, mesmos nomes.
import { arte2 } from "../pecas/arte";
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { V3 } from "../v4/num";
import { Gato as GatoHoje } from "../v4/coisas";
import { Pombo as PomboHoje } from "../v4/coisas-l1";
import { Bicho, Especie, GATO } from "../pecas/bichos/bichos";
import { Ave, AveDef, POMBO } from "../pecas/bichos/aves";

/** o gato laranja da casa com a ficha de verdade dos bichos, sentado (`dorme` = de olho fechado e cabeça caída) */
const GATO7: Especie = { ...GATO, tex: "gato-laranja7", cor: "#ff9a3c", corE: "#d9691e", barriga: "#fff3e2", pata: "#fff3e2", pinta: (o) => { const { mancha, g, em } = o; mancha(0.17, -0.34, 0.3, 0.26, "#fff3e2"); mancha(-0.17, -0.34, 0.3, 0.26, "#fff3e2"); mancha(0, -0.7, 0.4, 0.3, "#fff3e2"); o.pelo(700, "rgba(255,255,255,0.2)", 0.045, 0.004); o.pelo(500, "rgba(120,50,10,0.16)", 0.045, 0.004); g.strokeStyle = "#d9691e"; g.lineCap = "round"; g.lineWidth = 0.028; const tr = (a: number, e: number, a2: number, e2: number) => { const [x, y] = em(a, e), [x2, y2] = em(a2, e2); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); }; for (const [a, l] of [[0, 0.3], [0.2, 0.2], [-0.2, 0.2]]) tr(a, 0.95, a, 0.95 - l); for (const k of [-1, 1]) for (const e of [0, -0.2]) tr(k * 1.15, e, k * 1.5, e + 0.06); } };
/** gato de outra cor (o do muro, o do porta-retrato): a mesma ficha sem as listras */
const outro = new Map<string, Especie>(), gatoDe = (c?: string): Especie => { if (!c || c === "#ff9a3c") return GATO7; let e = outro.get(c); if (!e) { const claro = c === "#f4f1ff"; e = { ...GATO, tex: `gato7-${c}`, cor: c, corE: claro ? "#d9d0ea" : "#5f5080", barriga: claro ? "#ffffff" : "#e6dcf5", pata: claro ? "#ffffff" : "#e6dcf5" }; outro.set(c, e); } return e; };
export const Gato: React.FC<React.ComponentProps<typeof GatoHoje>> = (x) => { if (!arte2()) return <GatoHoje {...x} />; const { p, ry = 0, r, s = 1, t, sus = 0, dorme, c } = x; return <Bicho e={gatoDe(c)} p={p} ry={ry} r={r} s={0.33 * s} t={t} seed={3} f={dorme ? { palp: 1, sorri: 0.5 } : { arreg: 0.6 * sus, iris: 1 - 0.35 * sus, sorri: 0.3 - 0.5 * sus, abre: 0.25 * sus }} cab={dorme ? [0.34 + 0.02 * Math.sin(t * 2.1), 0, 0.16] : [-0.2 * sus, 0, 0]} ore={sus} />; };
/** pombo de rua, sem a crista dos três do TP4: cinza com o pescoço furta-cor; `c` muda a pelagem do bando */
const pombos = new Map<string, AveDef>(), pomboDe = (c = "#a9b4d0"): AveDef => { let e = pombos.get(c); if (!e) { e = { ...POMBO, id: `rua7-${c}`, c, crista: undefined, gordo: 1.05 }; pombos.set(c, e); } return e; };
const _v = new THREE.Vector3();
/** `cab` = [vira, baixa, tomba], como no de hoje; `leve` = bicho pequeno na tela, sem pena solta */
export const Pombo: React.FC<React.ComponentProps<typeof PomboHoje> & { leve?: boolean }> = ({ leve, ...x }) => { const camera = useThree((q) => q.camera); if (!arte2()) return <PomboHoje {...x} />; const { p, ry = 0, rx = 0, rz = 0, s = 1, t, voa = 0, cab = [0, 0, 0], bico = 0, c, seed = 0 } = x; return <group position={p} rotation={[rx + 0.6 * voa, ry, rz, "YXZ"]}><Ave e={pomboDe(c)} s={0.25 * s} t={t} seed={seed} leve={leve && camera.position.distanceTo(_v.set(...p)) > 4.5} f={{ abre: bico }} cab={[cab[1] - 0.5 * voa, cab[0], cab[2]] as V3} asas={[0.72 * voa, 0.72 * voa]} bate={1.6 * voa} /></group>; };
