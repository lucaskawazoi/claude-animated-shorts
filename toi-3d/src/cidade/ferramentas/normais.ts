// bun src/cidade/ferramentas/normais.ts: nenhuma malha da cidade pode ter normal zero ou NaN (vira bloco preto no brilho). Sai 1 se tiver.
import "./dom"; import * as THREE from "three";
const { Obra, fecha } = await import("../obra"), { LUGARES } = await import("../lugares/indice"), m = new THREE.MeshBasicMaterial(); let ruim = 0;
for (const l of LUGARES) if (l.fixo) { const o = new Obra(l.nome); l.fixo(o); fecha(o, m, m).G.traverse((x) => { const g = (x as THREE.Mesh).geometry, N = g?.attributes.normal; if (!N || !g.attributes.aU) return; let z = 0; for (let i = 0; i < N.count; i++) if (!(Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) > 0.5)) z++; if (z) { ruim += z; console.log("⚠️", l.nome, z); } }); }
console.log(ruim ? `${ruim} normais zero` : "normais ok"); process.exit(ruim ? 1 : 0);
