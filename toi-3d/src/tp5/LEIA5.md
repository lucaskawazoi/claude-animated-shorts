# TP5 «ninguém NUNCA viu o seu ROSTO… nem VOCÊ» · como se anima uma cena aqui
Pasta: `~/development/my-hub/repos/claude-animated-shorts--tp5/toi-3d`, ramo `cnv/tp5`. Arquivos do filme: `src/tp5/`. **Só leitura:** `src/v4`, `src/elenco`, `src/cidade`, `src/tp2b`.
Leia, nesta ordem: `~/.local/share/my-hub/topete-ep2/linha/tp5/roteiro/final.txt` (a história inteira, uma linha por frase) · `…/tp5/direcao.md` (as seis regras e a sua cena) · `src/v4/LEIA.md` (seções 1 a 5 e 8: o jeito do motor e os erros que já custaram caro) · `src/elenco/LEIA.md` (quem é quem, como cada um anda e espera).

## O relógio
`em(cena, linha, u?, d?)` (`tempo.ts`) = segundo do filme em que a linha n (1 em diante, sem contar título e parênteses) começa; `u` 0..1 dentro dela; `d` soma segundos. `ln(cena, linha).b` = fim. `palavra(cena, linha, "saco")` = a palavra. **Nunca escreva segundo à mão:** hoje os tempos são estimados e mudam quando a voz chegar. Plano que depende de duração usa `c.d`.
```tsx
export const C04: Plano5[] = [{ id: "04a", t0: em(4, 1), f: p04a }, …];   // o 1º plano da cena começa em em(4,1,0,-0.3)
```
A ação do plano se pendura na palavra: `const bate = em(4, 9) - c.t + c.tt` (segundos do plano em que a linha 9 começa).

## As pessoas (`gente5.tsx`)
- **Você de saco:** `<Eu cara={CARAS.coragem} at={…} t={c.t} t0={…} cam={cam.p} q={…} seed={1} />`. O desenho só muda quando ELE desenha. Quem atua são os furos (olham com `gx`,`gy`, piscam, fecham com `o0:0,o1:0`), a dobra da testa (`a0`,`a1` negativos ou `sweat`), o papel que incha (`mo`, `sh`) e o topete (`tu`). `sac={{ sobe, tomba, sopro, sx }}` para mexer no papel à mão. Caras prontas em `saco.tsx`: torto, estudou, sabado, coragem, comum, banguela, dormiu, medo, foto, branca. Cara nova: uma linha lá.
- **Você sem saco, visto por alguém:** `<Vivo d={visto(OSVALDO)} …/>`: o moletom, as mãos e os gestos encolhidos são dele; a cabeça é a da pessoa que falta. **O rosto de verdade não aparece antes da cena 17.** Sem saco e sem «visto», só de costas (`HEROI` com `ry: Math.PI`), só mão ou pé, ou com algo tapando.
- `OSVALDO BIGODE_A BIGODE_B SENHORA MARIDO MARIDO_MOCO MOCA VOZINHA GIL_MENINO PIPOCA (+ <Pipoca/> em cabeca)`. Principais: `src/elenco`. Gente comum: `comum(i)` de `v4/gente-fila`.
- **Pasta de dente no queixo:** todo adulto tem, sempre no mesmo lugar: `cabeca={mancha(d.id, i)}`; nos que não aceitam `cabeca` (mãe, avó, Gil, Nora), `<NaCabeca d={NORA} at={…} t={…} seed={…}>{mancha(NORA.id)}</NaCabeca>` com os mesmos `at`, `t`, `seed`, `vida`. Criança não tem.
- **Espelho e pano:** `espelho.tsx`: `<Pano W H u={0..1} est={0..4} …/>` cobre qualquer coisa e cai; `<Espelho …/>` com reflexo dentro. Todo vidro da cidade está coberto por pano.

## O que faz um plano ser aprovado
1. Direção por frase primeiro (3 linhas por plano, em comentário curto acima dele): quem está em quadro, a cara e o gesto de cada um, quem ouve reagindo, por que a câmera está ali, o que se mexe ao fundo.
2. **Três demãos:** forma e ação → matéria e luz → vida e segredo. Só a terceira é «pronto». Régua do lugar: cinco seres ou coisas com assunto próprio em quadro aberto; quatro marcas de uso; toda ação deixa rastro; nenhum canto do quadro vazio ou repetido. Régua da pessoa: pensa antes de agir (olho, cabeça, corpo); um terceiro gesto em todo plano acima de 1,5 s.
3. Plano médio 1,3 s; nenhum acima de 2,5 s sem algo novo no meio. Câmera anda com motivo; o fundo é que está vivo (nunca menos de 35% da tela mexendo, fora rosto em cheio). A cada corte muda o tamanho da gente no quadro.
4. Conexão: em toda cena, um carinho pequeno entre duas pessoas que a voz não conta.
**Proibido:** letra na imagem (número e ícone podem, com parcimônia); um dedo só esticado (use `aberta`, `punho`, `pinca`, `solta`); braço que some ou entra em parede; saco que não seja de papel; criança correndo de olho fechado na rua ou pulando de altura; vilão; pedido de curtida; imagem ou som pagos.

## Conferir (nunca renderize na VM; `uptime` acima de 80 = espere)
- Fotos no acabamento: `…/tp5/foto.sh TP5 <quadros a 25 por segundo, com vírgula> …/tp5/teste/<seu nome> 0.5` (≈ 1 min para 6).
- Movimento: `…/tp5/mov.sh <de s> <até s> <nome>` → vídeo leve e folhas a 4 quadros por segundo.
- `timeout 250 node node_modules/typescript/bin/tsc --noEmit -p . 2>&1 | grep tp5` (um de cada vez).
- `~/.local/bin/bun scripts/maos.tsx` e `scripts/mao-atravessa.tsx` leem o filme do episódio 1; a sessão do filme roda os do TP5 no fim.
Olhe TODA folha e pelo menos uma foto 1920×1080 por plano antes de entregar, com a ordem «diga o que está vazio, repetido ou genérico, com o canto da tela». Não faça commit: a sessão junta. Não edite arquivo que não é seu; falta algo em `gente5`, `saco` ou `espelho`, componha no seu arquivo e diga no fim.
