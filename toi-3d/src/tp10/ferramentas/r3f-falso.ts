// @ts-nocheck
// troca o @react-three/fiber na prova sem tela (prova.sh)
const p = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : k === "isWebGLRenderer" ? true : p), apply: () => p, construct: () => p, set: () => true });
export const useThree = (f) => (f ? f(p) : p), useFrame = () => {}, createPortal = (x) => x, _roots = new Map(), Canvas = () => null, extend = () => {}, useLoader = () => p, applyProps = () => {}, useInstanceHandle = () => p, buildGraph = () => p, invalidate = () => {}, flushSync = (f) => f?.();
