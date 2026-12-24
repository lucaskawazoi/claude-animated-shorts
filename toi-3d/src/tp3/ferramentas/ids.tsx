// @ts-nocheck
// lista os planos com o segundo de cada um: apoio bun src/tp3/ferramentas/ids.tsx
import "../../cidade/ferramentas/dom";
const { TODOS3 } = await import("../Ep3"); console.log(TODOS3.map((p) => `${p.id}:${p.t0.toFixed(1)}`).join(" ")); process.exit(0);
