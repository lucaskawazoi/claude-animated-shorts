// @ts-nocheck
// o que o Remotion pede da janela ao carregar
globalThis.addEventListener ??= () => {}; globalThis.removeEventListener ??= () => {}; globalThis.location ??= { href: 'http://x/', search: '', protocol: 'http:', pathname: '/' };
export {};
globalThis.ImageData ??= class { constructor(a, b, c) { const n = typeof a === "number"; this.width = n ? a : b; this.height = n ? b : c ?? a.length / 4 / b; this.data = n ? new Uint8ClampedArray(a * b * 4) : a; } };
