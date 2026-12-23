# A cidade do TOPETE, no motor
Uma cidade só, em metros, com endereço fixo (`mapa.ts` ← `enderecos.json` da diretora; o texto é `~/.local/share/my-hub/topete-ep2/cidade/mapa.md`). x leste, y cima, **z sul**; rua 0, água −3, asfalto da ponte 6,96. Tudo é função pura do tempo: nada de estado, nada de `Math.random` (use `rnd(n)`).

## Peças
| Arquivo | O que é |
|---|---|
| `Cidade.tsx` | `<Cidade cam t hora desde marcas sem={["escola"]} />`: chão, serra, água, ruas, quarteirões, árvores e todos os lugares |
| `ar.tsx` | `<TelaCidade q={{ cam, antes, hora, t, nos, foco, … }} />`: céu, sol da hora, névoa do vale, borrão real da câmera, oclusão, brilho, cor |
| `horas.ts` | a cor de cada hora (0 a 24). 5,9 azul com névoa · 7 dourado · 12 claro · 18 laranja · 20 noite |
| `obra.ts` | `Obra`: junta tudo o que NÃO se mexe numa malha por quadra (barato: milhares de peças) |
| `materia.ts` | as matérias `M.*` desenhadas no sombreador: tijolo, telha, madeira, janela que acende, vidro de vitrine, listra de toldo, asfalto, água, folha, metal, pedra |
| `quarteirao.ts` | `predio(o, larg, prof, andares, cor, semente, {loja, estilo})`, `casinha(...)`, `poste(...)` |
| `gente.tsx` | `Alguem` (um boneco em coordenadas do mundo, se simplifica com a distância), `noLugar(âncora, at)`, `Multidao` (dezenas de passantes leves que percebem a câmera) |
| `moradores.ts` | fichas de quem mora aqui; os oito principais são da diretora (`v4/elenco`, `tp2b/gente`) |
| `lugares/<nome>.tsx` | um endereço: `fixo(o)` + `Vivo` + `quem` (contrato em `lugar.ts`) |
| `voos/` | os voos: rota + deixas. O voo 1 está em quatro trechos, `v1a` a `v1d` |

## Um lugar
```tsx
const A = casaDe("mercado");                                  // âncora: A.em([x,y,z]) lugar→mundo, A.de(mundo) mundo→lugar, A.ry
const fixo = (o: Obra) => o.em(A.p, A.ry, () => {             // tudo o que é parado vai aqui; o que tem parede chama o.solido(centro, tamanho)
  o.cx([0, 1, 0], [2, 2, 0.1], "#e8453b", { m: M.madeira });  // caixa: p = CENTRO, s = tamanho · ol = contorno em m (0 tira) · perto: true some a 95 m
  o.cil([1, 0, 0], 0.1, 0.1, 3, "#4a4470", { m: M.metal });   // cilindro: p = BASE · o.barra(a, b, raio, cor) · o.esf(p, s, cor) · o.quad(a,b,c,d,cor,op,uv)
});
const nora: At = noLugar(A, (t) => ({ p: seq(t, [[0, [F.sorriso]], [1, [F.susto], 0.12]]), w: { pos: [0, 0, 1], ry: 0 } }));
const Vivo: React.FC<PV> = ({ t, cam, desde }) => { const u = desde("nora", "conta"); /* segundos desde a deixa; negativo = ainda não */
  return <><Alguem d={NORA} at={…} t={t} cam={cam} seed={3} /><group position={A.p} rotation={[0, A.ry, 0]}>…objetos que se mexem…</group></>; };
export const LUGAR: LugarDef = { nome: "mercado", centro: A.p, raio: 140, fixo, Vivo, quem: { nora: () => A.em([0, 1.1, 1]) } };
```
- Cenário pronto da v4 dentro de um `<group>` recebe a câmera em coordenadas do grupo: `cam={A.de(cam)}`. Os que têm `semCeu` pedem `semCeu`; nunca traga céu, sol nem névoa de lá.
- Peça repetida e parada: `Obra`. Componente React da v4 (`Cx`, `TM`…) custa um desenho por peça: até ≈ 400 por lugar. O que se repete muito e mexe: `Repete` (`malhas.tsx`): `<Repete nome="pombo" n={30} f={(o) => …a peça em volta do zero…} onde={(i) => ({ p, ry, rx, rz, k })} />`.
- Hook dentro de `Vivo` é permitido (é componente). `Vivo` some quando a câmera está a mais de `raio` m do `centro`.
- A pose de quem age sai de `desde`: `const at: At = (tt) => { const u = tt - t + desde("nora","conta"); … }` (o `Alguem` chama `at` em instantes vizinhos de `t` para a mola do cabelo).

## Ferramentas (da pasta `toi-3d`; nunca renderize fora delas)
- `src/cidade/ferramentas/ver.sh "x,y,z,ax,ay,az,fov,hora[,t]; …" nome [colunas] [largura]` → fotos paradas de qualquer ponto (`topete-ep2/cidade/teste/nome.jpg`). Todas as deixas tocam em t = 1: `t` 0,5 = antes, 1,4 = agindo.
- `src/cidade/ferramentas/voo.sh <de> <até> nome` → o trecho do voo em movimento e a folha de 6 quadros por segundo (`nome-folha.jpg`). 6 s ≈ 1 minuto. `F=12 K=6` para pancada.
- `~/.local/bin/bun src/cidade/ferramentas/relatorio.ts VOO1` → 1 s, sem desenhar: deixas, velocidade, giro (acima de 130°/s enjoa), parede e chão no caminho, trecho morto.
- `node_modules/.bin/tsc --noEmit -p tsconfig.json 2>&1 | grep cidade` (uma vez de cada vez).
A placa é uma fila só: junte várias vistas num pedido.
