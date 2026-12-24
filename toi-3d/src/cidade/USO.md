# Como filmar na cidade

Você escreve cena no formato de sempre (`Plano[]` da v4: `src/v4/LEIA.md`, seções 1 a 5) e a cidade inteira aparece em volta: rua, gente, céu, sol da hora, névoa, cor e borrão de câmera. Metros; **x** leste, **y** cima, **z sul**; rua em 0. Tudo é função do tempo: nada de estado, nada de `Math.random` (use `rnd(n)`).

## Começar (5 minutos)
1. Copie `src/cidade/exemplos/ex-mercado.tsx` para a pasta do seu filme (`src/tp5/cena.tsx`), acerte os imports e troque `CENAEX`/`CIDEX` pelos seus nomes. Não edite o exemplo nem os arquivos da cidade: faltou algo, componha por fora ou peça.
2. Uma linha em `src/cidade/exemplos/indice.tsx`: `{ id: "TP5", dur: TP5_DUR, c: TP5 },`. Pronto: `TP5` já roda em todas as ferramentas.
3. Da pasta `toi-3d`: `src/cidade/ferramentas/voo.sh 0 6 tp5-a TP5` → filme de 6 s e folha de quadros em `~/.local/share/my-hub/topete-ep2/cidade/teste/tp5-a*`.

```tsx
const Q = PONTOS.mercado;   // câmera e marca prontas, de "../pontos"
const p1 = (c: Ctx): SaidaC => ({ cam: Q.media, foco: Q.marcas[0].p, nos: <Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [F.sorriso]], [0.6, [F.susto], 0.1]]), w: { pos: Q.marcas[0].p, ry: -2.9 } })} t={c.tt} t0={0} cam={Q.media.p} seed={1} /> });   // ry 0 = de frente para o sul; -2.9 = para esta câmera
export const TP5: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <FilmeCidade planos={[{ id: "a", t0: 0, f: p1, hora: 16 }]} fim={4} {...p} />;
```
Imports (caminhos de quem está em `exemplos/`; de `src/tp5/` são `../cidade/cena`, `../v4/palco`…): `FilmeCidade, SaidaC, PlanoC, voa` de `../cena`; `Vivo, Ctx` de `../../v4/palco`; `F, M, seq, corre, soma` de `../../v4/cena-util`; **quem tem nome vem de `../../elenco/gente`** (`HEROI`, `LIA`, `TEO`, `DUDA`, `TURMA`; a mãe, a avó, o Gil e a dona Nora são componentes: `<Mae>`, `<AvoE>`, `<GilE>`, `<NoraE>`), com o andar e a espera de cada um (`VOCE`, `IRMA`, `AMIGO`, `FILA`…): leia `src/elenco/LEIA.md`, e nunca use `anda()` puro num deles. Padeiro, prefeito, bombeiros, mágico e `PASSANTES`: `../moradores`.

## Peço…
| Quero | Escrevo no plano |
|---|---|
| **um lugar** | `lugar: "mercado"`: o zero de TODAS as coordenadas do plano (câmera, foco, boneco) passa a ser o do lugar, com o giro dele. Sem `lugar`, coordenada do mundo. Um canto seu: `lugar: ancora([x, y, z], giro)` (de `../mapa`). O zero pode cair dentro de uma barraca: olhe com `ver.sh` antes de pôr alguém nele |
| **a cidade nova** (parede, chão, árvore, carro e poste com matéria de verdade) | `arte: 2` no que o plano devolve; as duas artes convivem no mesmo filme, plano a plano. A primeira foto demora mais (carrega as texturas de `public/tx`). Sem `arte`, tudo continua como estava |
| **uma hora** | `hora: 16.5` (0 a 24) ou `hora: (tt) => 5.9 + tt * 0.1` para o sol andar. 5,9 azul com névoa · 6,9 primeiro raio · 7 a 8 dourado · 12 claro · 16 a 17 dourado do outro lado · 18 laranja, janelas acendendo · 20 em diante noite. O sol nasce no leste (escola) e se põe no oeste (casa) |
| **um voo** | fora do plano: `const V = voa([{ t: 0, em: [-150, 17, -6], olha: [-113, 2, 28], fov: 54 }, { t: 2.5, em: [-119.7, 3, 19.6], olha: "noraFeira", pousa: 0 }])`; dentro: `cam: V(tt)`. Sempre em coordenada do mundo. Freia, inclina na curva; até ≈ 20 m/s na rua e 130° por segundo de giro |
| **quem mora ali agir** | `deixas: { "noraFeira.conta": 1.2 }` = aos 1,2 s deste plano; vale para os planos seguintes; `99` = aqui ela ainda não agiu. Lista abaixo |
| **rua vazia, ou cheia** | `semGente: NINGUEM`, ou `sem: ["transito", "passeio"]`; ver «Rua cheia, rua vazia» |
| **um lugar vazio, de pé** | `semGente: ["escola"]`: some quem mora ali. Na escola ficam os móveis (carteira, mesa, pote), e das 18h42 às 6h18 ela já se esvazia sozinha; nos outros lugares fica só o que não se mexe. `sem: ["escola"]` tira o lugar inteiro (a cena traz o seu) |
| **a casa dele fora do chão** | `sem: ["casa-dele"]` tira só ela (o jardim, a cerca e a rua ficam) e `<TerrenoDaCasa />` põe terra, cano pingando, capacho e a chave de luz em pé no lugar. `<CasaSolta t={c.t} p={…} r={…} />` é a casa inteira, com raízes e torrões por baixo, onde você quiser: zero no chão, no meio da frente, que olha para +z. Os dois de `../lugares/casa-dele`; exemplo em `exemplos/provas.tsx` |
| **a plataforma da Estação sem a da cidade** | `sem: ["estacao-plataforma"]` tira piso, trilho de z −20 a +11, cobertura, pilares, bancos, malas, o trem e quem está ali (cachorro, velhinho, carregador), com as luzes. Ficam a fachada, o arco, o relógio dos dois lados, o largo e quem anda nele. Medidas no zero da `estacao`: piso a 1,1 m de altura, de x ±1,5 a ±9,8; trilho plano em x = 0, a 0,75 m, e o da serra chega nessa mesma altura em z −20 |
| **o sol onde eu preciso** | `sol: [90, 4]` no que o plano devolve: graus do leste para o sul (0 leste, 90 sul e mar, 180 oeste) e altura. Baixo, ele faz um caminho de luz na água. `ar: 0.4` afina a névoa para a cidade inteira ficar nítida de longe |
| **chão molhado** | `molha: 1` no que o plano devolve (0 a 1). Chuva caindo não existe: só o asfalto brilha |
| **dentro de casa** | `exp: 1.2` a `1.5` (a pupila abre). `luz: <pointLight … />` é luz A MAIS, de lâmpada |
| **cidade sem luz** | `acesa: 0` apaga as janelas; 0,6 é uma noite normal |
| **sombra nítida num canto** | `sombra: { p: [x, y, z], r: 8 }`; sem isso ela segue o ponto para onde a câmera olha |

`foco`, `faixa`, `boke`, `tremor`, `ao`, `sat`, `contraste`, `vin`, `dom` e `filtro` são os da v4. `borra`, `ca` e `nevoa` não têm efeito: o borrão vem do movimento da câmera (`rastro: 0` tira) e a névoa, da hora.

**Lugares** (o zero, no mundo): `mercado` −118, 34 · `padaria` −86, 24 · `rua` (casa dele) −172, −66 · `hajrudin` −156, −69,5 · `teo` −139, −69,5 · `esquina` (patos) −118, −57,6 · `bombeiros` −156, 14 · `prefeitura` −58, −36 · `estacao` −72, −122 · `roda` −66, 58 · `ponte` 0, 0 (zero na água, −3; asfalto a 9,96) · `oficina` −38, −2,8 · `teatro` 62, 44 · `duda` 50, −36 · `escola` (porta da frente) 150, −34 · `cantina` 162, −42 · `banheiro` 150, −43 · `sala` 138, −46 · `patio` 150, −68 · `gil` 186, −40 · `campo` 96, 108 · `lago` −207, −172 · `longe` 214, 84.

**Câmera pronta:** `pontos.ts` tem 40 lugares com a câmera aberta, a média, onde o boneco pisa e a melhor hora. Coordenada do mundo: plano **sem** `lugar`. Para olhar um ponto com gente antes de escrever: `foto.sh PONTOS 128.5,129.5,130.5,131.5 olha` (o ponto de número *i* na ordem do arquivo ocupa os segundos 4*i* a 4*i*+3: aberta 12h, média 12h, aberta 23h, média 23h).

**Deixas que mais rendem:** `noraFeira.conta` `laranjas.foge` `pombos-feira.revoa` `casal.nota` `poda-feira.corta` `padeiro.esconde` `gato-feira.rouba` (mercado) · `patos.pula` `motorista-rua.conta` `hajrudin.bola` `maeTeo.buzina` `avo.olha` (rua de casa) · `lia.gruda` `motorista.olha` `carteiro.acena` `boleira.salva` (avenida) · `mae.olha` `mae.apaga` `gaivotas.voam` `peixes.saltam` (ponte) · `coro.canta` `pintor.perde` `operario.levanta` (teatro) · `prefeito.corta` `bombeiros.descem` `pipoqueiro.estoura` `dona-gato.procura` (praças) · `pequeno.entra` `gil.relogio` `duda.balanca` `pote.resiste` `pombos-patio.voa` `van-escola.freia` `sino.toca` (escola; o sino da torre balança 7 s, e `BATE`, de `../lugares/escola-sino`, traz o segundo de cada badalada para o som) · `cisnes.cumprimentam` `dorry.discorda` (lago) · `trem.apita` `maquinista.apita` (serra) · `trem-estacao.chega` (o cachorro corre e lambe o bebê) `damas.joga` `bombeiros.descem` `prefeito.corta` `varal-beco.fura` (oeste). `xadrez-patio.bate` (o murro faz as peças pularem) `teo-trave.bate` (filma andando e acerta a testa) `bola-carro.acerta` `zelador-telhado.pula` `casa-do-gil.balanca` (a torre de cadernos quase cai) `antena-telhado.gira` `pipa-telhado.puxa` `fantasma-varal.pega` `torcida.ola` `carrinho-campo.desliza` `camisa-nove.vento` `goleiro.distrai` `sorvete-gol.cai` `bomba-cais.pula` `banheira-rio.gira` `mergulhador.sobe` `cata-balao.agarra` `cartaz-gato.solta` `aviao-teimoso.passa` · de noite `janela-da-duda.ve` `janela-do-menino.duvida` (leste). Quem age olha para a CÂMERA: ponha a câmera onde está quem ele deveria olhar.

## Rua cheia, rua vazia
O trânsito já vem ligado e muda com a hora: 109 carros às 7h, 56 ao meio-dia, 112 às 18h, 35 às 21h, 7 às 3h. **Os carros trocam às 5h, 10h, 15h, 20h30 e 23h30: nenhum plano atravessa uma dessas horas.**
- **A cidade inteira sem ninguém:** `semGente: NINGUEM` (de `../cena`). Ficam ruas, casas, barracas, árvores, a cachoeira, a roda-gigante girando e os cisnes; somem as pessoas, os carros e os rostos pintados atrás das janelas.
- **Ela já se esvazia sozinha:** depois das 20h30 ninguém brinca na rua de casa; das 23h30 às 5h não há ninguém no mercado, nas praças, no lago nem no teatro; o jogo do campo acaba às 23h e o refletor continua aceso; a escola fica vazia das 18h42 às 6h18. A casa dele acende às 18h e apaga às 23h20; a luz da cozinha fica acesa a noite toda, para a mãe, que chega às 7h15.
- **Só mais vazia:** `sem: ["transito", "passeio"]` tira os carros e quem anda na calçada. Na avenida ainda ficam ônibus e pedestres: some `"avenida"`. Na rua de casa e na esquina dos patos a gente é da cena `casa`: `semGente: ["casa"]`. De noite, sem trânsito, o facho dos carros da avenida volta com `<FaroisDaAvenida t={c.t} cam={cam.p} noite={1} />` (de `../lugares/transito`).
- **Cheia, para ver passar** (desfile, corrida, fogos): gente em pé na calçada, que segue com a cabeça quem passa.
```tsx
<Plateia t={c.t} cam={cam.p} rua="Avenida" de={95} ate={230} passa={(t) => 100 + 6 * t} />           // de "../lugares/transito-plateia"; metros ao longo da rua
<Plateia t={c.t} cam={cam.p} rua="Avenida" de={-232} ate={-95} olha="ceu" branco={0.75} faisca={0.3} />   // ano-novo; `filas={3}` pede sem: ["passeio"]
```
- **De noite:** a feira acende os varais de lâmpada; na avenida, poste, vitrine, roda-gigante e uns 4 em cada 10 apartamentos acendem sozinhos; `acesa: 0.9` acende quase todos.
- **De perto:** quem anda na rua a menos de 10 m da câmera já vira boneco inteiro sozinho (rosto, mão, roupa). Personagem com fala continua sendo seu, por cima.
- **Gente do trânsito que aceita câmera** (`olha:` do `voa`): `professora` `avo-dirigido` `irmao-puxado` `chuta-lata` `fiscal-da-rua` `sonambulo` (3h) `noiva-tarde` `pata-manha`.

**Relógio da torre à meia-noite.** Os ponteiros marcam a `hora` do plano; de noite o mostrador é escuro. Acenda com uma lâmpada (plano sem `lugar`; 14 de perto, 40 de longe):
```tsx
{ id: "b", t0: 4, hora: 23.97, f: () => ({ cam: PONTOS.torre.media, nos: null, luz: <pointLight position={[150, 9.9, -31.4]} color="#ffdf9a" intensity={14} distance={9} /> }) }
```

**Telhado:** `alturas.ts` diz onde pisar sem desenhar nada. `teto(x, z)` = altura da laje (ou do chão) naquele ponto; `telhados(x, z, 40)` = as lajes a até 40 m, da mais perto à mais longe, com `p` (centro), `larg`, `prof`, `ry`.
```tsx
import { teto, telhados } from "../alturas";
const de: V3 = [-166.5, teto(-166.5, -26), -26], para: V3 = [-166.7, teto(-166.7, -20), -20];   // de uma laje para a vizinha, sem número solto
```
Laje de prédio é plana (10,29 · 13,39 · 16,49…, um andar = 3,1). **7,99 e 5,09 são casas de telha**, inclinadas: não servem de chão. Em volta da laje há mureta de 0,7 m; em cima, caixa-d'água, varal ou horta: olhe antes. Vizinhas já provadas com gente em cima: `telhadoCasa1`, `2` e `3`; `telhadoAvenida1` e `2`.

## Renderizar (só por aqui; nunca na VM)
| Para | Comando (da pasta `toi-3d`) |
|---|---|
| ver um canto da cidade | `src/cidade/ferramentas/ver.sh "x,y,z,ax,ay,az,fov,hora; …" nome` (câmera, para onde olha, lente, hora) |
| ver momentos da cena | `src/cidade/ferramentas/foto.sh TP5 0.5,1.2,3 nome` (máquina de apoio) |
| ver o movimento | `src/cidade/ferramentas/voo.sh 0 6 nome TP5` (960×540 e folha de 6 quadros por segundo; `F=12 K=6` para pancada) |
| o filme final, 1920×1080 | `src/cidade/ferramentas/partes.sh TP5 0,7,14,21 <pasta> <saida.mp4>`: pedaços de 6 a 7 s, colados sem perda; refaz só o pedaço que faltar |
| conferir o código | `node_modules/.bin/tsc --noEmit -p tsconfig.json 2>&1 \| grep cidade` (os avisos de `'process'` são antigos) |

⏱ **Quanto custa.** Placa do notebook, fria, 1920×1080: 0,33 s por quadro (um pedaço de 6 a 7 s leva de 70 a 130 s). Todo pedido paga antes uns 20 s de preparo: junte as fotos num pedido só. Ela é uma fila única e recusa com o processador acima de ≈ 92 °C; `partes.sh` espera e tenta de novo. Máquina de apoio, 960×540: 12 fotos em 2 a 5 minutos, conforme a fila; desligada das 20h20 à 0h de Brasília. Placa quente e quer ver movimento? `ESC=0.3 ABAS=8 src/cidade/ferramentas/foto.sh TP5 0-6@6 nome 6 384` (6 quadros por segundo, pequenos: 12 s de cena em 7 minutos).

**Foto rápida, sem filme:** `W=1280 H=720 src/cidade/ferramentas/ver.sh "x,y,z,ax,ay,az,fov,hora; …" nome` tira a foto no estúdio (máquinas de apoio) com a arte nova; `HOJE=1` põe a velha antes. A pasta é fotografada como está: não peça foto no meio de uma edição.
**Mais rápida ainda, só o que é fixo:** `apoio node src/cidade/ferramentas/perto.mjs "saida%.jpg" "x,y,z,ax,ay,az,fov,hora; …" "chao,ruas,agua,l-lago"` tira em ≈ 15 s, sem fila e sem placa, um pedaço da cidade ou uma peça solta com a matéria de verdade (sem gente, carro nem capim). Os nomes das partes estão no topo do arquivo.
**Com gente e o que se mexe:** `apoio node src/cidade/ferramentas/vivo.mjs "saida%.jpg" "x,y,z,ax,ay,az,fov,hora,t; …" "chao,ruas,l-praca,vivo:praca"`: a mesma lista, mais `vivo:<lugar>`; o 9º número é o segundo da cena. `SEGUE=taxi-tarde` põe a câmera em volta de um carro.
**Na janela, no telhado, na sacada, antes de a cidade nascer:** `paredesDe(nome, f)` (de `../malhas`) devolve as paredes de uma construção sem malha nem matéria: serve no topo do arquivo.
**O que pesa:** a cidade nova sai em blocos pequenos, e só o bloco que a câmera ou o sol vê é desenhado. Meça o plano mais cheio com `ALVO=src/tpN/estudio.ts src/pecas/estudio/custo.sh <plano>` (até 180 s de processador). Pesou? `sem:` do que não aparece no plano vale mais que qualquer ajuste.

## Não faça
- `Sol`, `LuzQuarto`, céu ou névoa da v4 dentro do plano: já existe um sol, e viram dois. Hook dentro da função do plano.
- Pôr alguém do elenco onde a cidade já o tem: a cidade tem **Lia** no ônibus da avenida, **Teo** na porta de casa, **dona Nora** no mercado, a **mãe** embaixo da ponte, **Duda, Gil e o herói na carteira** da escola. Sua cena traz a Nora na feira? `some: ["nora"]` no plano tira só a da cidade (vale para `lia` `teo` `avo` `mae` `duda` `gil`). Filmando a escola por dentro, `semGente: ["escola"]` e traga a sua turma.
- Letra na imagem · mão com um dedo só esticado (`h: "aberta"`; nunca `aponta` nem `joia`) · boneco sem `foco` em close · pé longe do chão (use `teto`) · câmera dentro de barraca, árvore ou poste (veja antes com `ver.sh`).
- Mudar `t0` sem mexer no resto: o tempo da rua corre com o do filme. Para outra gente passando na mesma cena, `base={120}` no `FilmeCidade`.
- `rm -rf` em script: a sessão trava pedindo licença. Nome novo a cada prova.
