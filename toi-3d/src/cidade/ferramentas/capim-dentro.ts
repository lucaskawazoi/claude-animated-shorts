// apoio bun src/cidade/ferramentas/capim-dentro.ts: nenhum pé de capim dentro dos cômodos de SEM_CAPIM (a escola); SEM=1 mostra quantos nasceriam sem a lista
import "./dom";
import * as THREE from "three";
THREE.TextureLoader.prototype.loadAsync = async () => new THREE.Texture();
const { poeArte } = await import("../../pecas/arte"); poeArte(2);
const { LADO, SEM_CAPIM, canteiro } = await import("../../pecas/rua/capim");
const lista = [...SEM_CAPIM]; if (process.env.SEM) SEM_CAPIM.length = 0;
const M = new THREE.Matrix4(), dentro = () => { let n = 0; for (const [x0, z0, x1, z1] of lista) for (let i = Math.floor(x0 / LADO); i <= Math.floor(x1 / LADO); i++) for (let j = Math.floor(z0 / LADO); j <= Math.floor(z1 / LADO); j++) for (const { m, R } of canteiro(i, j)) for (let k = 0; k < R.length; k++) { m.getMatrixAt(k, M); const x = M.elements[12], z = M.elements[14]; if (x > x0 + 0.06 && x < x1 - 0.06 && z > z0 + 0.06 && z < z1 - 0.06) n++; } return n; };
let n = -1; while (n < 0) try { n = dentro(); } catch (e: any) { if (typeof e?.then !== "function") throw e; await e; }
console.log(`${n} pés de capim dentro dos cômodos`); process.exit(n ? 1 : 0);
