// A CIDADE NÃO SOME MAIS NA VOLTA À RUA. Peça guardada (uma malha feita uma vez e reusada em todo plano com `<primitive object>`) leva do React Three Fiber
// uma marca, `__r3f.primitive`, que diz «não é minha, não esvazie». No corte de rua para rua o plano novo monta a mesma peça ANTES de o velho soltar, e o velho apaga a
// marca nova; na saída seguinte (para um interior) a peça passa por cena comum e perde todos os filhos: ruas, 292 → 0; bairro, 401 → 0, até o fim da aba. Só
// acontece desenhando de corrido (placa do notebook, prévia); a foto isolada monta tudo do zero. Aqui a peça lembra a última marca, e apagar não a esquece mais.
// Medido em 24/12 no TP4 (2, 7, 12, 30, 42,6, 43, 50 s): sem isto, o 2º retorno à rua sai só com árvore e boneco.
import * as THREE from "three";
type Marca = { primitive?: boolean };
const M = new WeakMap<object, Marca>();
if (!Object.getOwnPropertyDescriptor(THREE.Object3D.prototype, "__r3f")) Object.defineProperty(THREE.Object3D.prototype, "__r3f", {
  configurable: true, get(this: object) { return M.get(this); },
  // a 1ª atribuição cai aqui e vira propriedade do próprio objeto (as seguintes também, porque `delete` a tira de novo)
  set(this: object, v: Marca | undefined) { if (v?.primitive) M.set(this, v); Object.defineProperty(this, "__r3f", { value: v, writable: true, configurable: true, enumerable: true }); },
});
