// Versão B da amostra adulta do «The Economics Of» («Mesa e documentos», 11/12/2026), falas a-1 a r1-4 do roteiro v2.
// Pedido: my-hub videos/economics-of-lavanderia/pedidos/amostra-adulta-comum.md + amostra-adulta-b.md.
// Nenhum boneco: gente só como mãos; os números tipografados nos próprios papéis, entrando inteiros, de uma vez.
//   F  fachada ao anoitecer (4 fatias), corte seco na placa FOR SALE, mergulho pela vitrine
//   C  o balcão visto de cima: anúncio ($287,000 → fonte → $77,000 a year), a mão do Dan com a caneta ao lado do bloco
//      (≈ 4 years · 20+ years), a mão do Gene empurra as chaves, «opinion», a distribuição das 855 vendas, as linhas 1–4,
//      o contrato fechado, o balcão inteiro, mergulho na linha 1
//   M  a conta na mesa (3.ª passada, crítica de fora de 11/12): o cartão da razão 1 com o maço de notas ao lado (a mão do
//      Gene separa e junta o maço), o cheque de 10% que a mão do Dan empurra, o envelope do banco que recebe a fatia de
//      44 mil, a conta 77,000 − 44,000 = 33,000, a mão do Dan com o relógio sobre o dinheiro; mergulho pela lente dos
//      óculos do Gene
//   G  as mãos do Gene dobrando os óculos, a loja vazia ao fundo (2 fatias)
// Regra do número (crítica do Lucas, EO12): da entrada até 0,8 s depois de completo, câmera parada de verdade, nada se
// mexendo a menos de 60 px, ninguém se mexendo; as mãos agem ENTRE as janelas. Janelas em NUMEROS (o numeros-b.json sai delas).
import React from "react";
import type { Key } from "./motor";
import { mergulho } from "./kit";
import { Anuncio, Bloco, BordaBalcao, Cartao, CARTAO_H, CARTAO_W, Cheque, CHEQUE_H, CHEQUE_W, Contrato, DIST_H, DIST_W, Distribuicao,
  Envelope, ENV_H, ENV_W, F, H, I, Ks, Luz, Placa, PortalLente, Rotulo, Talao, TALAO_H, TALAO_W, COR_FALA,
  clamp, inC, lin, mvMundo, outC } from "./pecas-adulto-b";
import type { LB, Shot, Wd } from "./pecas-adulto-b";

// ---------- tempo da voz (voz/amostra-v2/palavras.json de 11/12, 07h08: texto~início~fim~quem) ----------
const PAL = "This~0.090~0.244~M|laundromat~0.314~0.824~M|is~0.871~0.941~M|for~0.987~1.092~M|sale.~1.138~1.509~M|The~1.730~1.794~M|price:~1.852~2.200~M|two~2.270~2.455~M|hundred~2.525~2.769~M|eighty-seven~2.850~3.326~M|thousand~3.361~3.616~M|dollars.~3.651~4.069~M|That's~4.390~4.580~M|the~4.615~4.684~M|median~4.766~5.091~M|paid~5.149~5.335~M|for~5.369~5.474~M|one~5.544~5.694~M|in~5.729~5.787~M|America~5.822~6.217~M|in~6.275~6.345~M|2025.~6.403~7.320~M|And~7.552~7.680~M|the~7.715~7.784~M|median~7.831~8.098~M|store~8.156~8.411~M|paid~8.446~8.620~M|its~8.655~8.760~M|owner~8.806~9.050~M|seventy-seven~9.131~9.723~M|thousand~9.770~10.048~M|dollars~10.083~10.338~M|a~10.373~10.413~M|year.~10.455~10.735~M|So~10.850~10.979~D|it~11.049~11.118~D|pays~11.165~11.397~D|for~11.444~11.548~D|itself~11.594~11.920~D|in~11.966~12.012~D|about~12.047~12.245~D|four~12.303~12.512~D|years.~12.570~12.950~D|The~13.210~13.271~D|stock~13.317~13.573~D|market~13.631~13.898~D|makes~13.944~14.130~D|you~14.165~14.235~D|wait~14.293~14.478~D|more~14.537~14.699~D|than~14.734~14.850~D|twenty.~14.885~15.250~D|What's~15.510~15.703~D|wrong~15.737~15.946~D|with~15.981~16.109~D|it?~16.155~16.245~D|Nothing's~16.360~16.836~G|wrong~16.871~17.103~G|with~17.149~17.300~G|it.~17.347~17.565~G|I'm~17.710~17.854~G|retiring.~17.912~18.595~G|Maybe.~18.710~19.189~M|But~19.370~19.445~M|a~19.480~19.520~M|price~19.550~19.805~M|is~19.840~19.910~M|an~19.945~20.003~M|opinion.~20.038~20.460~M|All~20.720~20.877~M|over~20.924~21.051~M|the~21.086~21.156~M|country,~21.191~21.539~M|buyers~21.585~21.969~M|won't~22.003~22.189~M|pay~22.224~22.352~M|much~22.410~22.572~M|more~22.630~22.781~M|than~22.805~22.921~M|four~22.990~23.211~M|years~23.292~23.606~M|of~23.698~23.791~M|what~23.838~23.977~M|stores~24.024~24.267~M|like~24.302~24.442~M|this~24.476~24.604~M|earn.~24.662~24.964~M|They~25.130~25.236~M|see~25.306~25.422~M|four~25.480~25.643~M|things~25.689~25.921~M|the~25.956~26.026~M|listing~26.061~26.293~M|doesn't~26.328~26.572~M|show.~26.606~27.001~M|The~27.270~27.336~M|last~27.394~27.626~M|one~27.695~27.812~M|is~27.847~27.916~M|a~27.963~28.003~M|single~28.079~28.404~M|line~28.439~28.671~M|in~28.694~28.741~M|the~28.775~28.845~M|lease.~28.880~29.170~M|It~29.460~29.542~M|decides~29.577~29.913~M|whether~29.936~30.169~M|this~30.215~30.343~M|is~30.389~30.459~M|the~30.517~30.587~M|best~30.645~30.842~M|deal~30.890~31.063~M|of~31.097~31.144~M|Dan's~31.179~31.423~M|life,~31.469~31.771~M|or~31.980~32.066~M|a~32.112~32.152~M|debt~32.193~32.356~M|that~32.391~32.518~M|follows~32.565~32.809~M|him~32.843~32.925~M|home.~32.971~33.225~M|One.~34.150~34.649~M|The~34.840~34.909~M|seventy-seven~34.955~35.571~M|thousand~35.617~36.000~M|isn't~36.058~36.279~M|profit.~36.314~36.690~M|Brokers~36.950~37.247~M|call~37.293~37.456~M|it~37.514~37.595~M|owner's~37.665~37.978~M|earnings:~38.013~38.430~M|the~38.690~38.757~M|profit~38.815~39.233~M|and~39.300~39.407~M|the~39.442~39.511~M|owner's~39.569~39.837~M|own~39.895~39.999~M|paycheck,~40.057~40.510~M|counted~40.812~41.125~M|as~41.160~41.230~M|one~41.299~41.439~M|number.~41.474~41.799~M|It's~42.010~42.159~M|counted~42.217~42.519~M|before~42.566~42.810~M|the~42.844~42.914~M|loan.~42.961~43.332~M|And~43.540~43.646~M|before~43.693~43.925~M|the~43.960~44.030~M|machines~44.064~44.366~M|wear~44.401~44.540~M|out.~44.587~44.780~M|I~44.900~44.941~D|put~45.060~45.220~D|ten~45.266~45.429~D|percent~45.487~45.800~D|down.~45.847~46.218~D|The~46.400~46.470~D|bank~46.528~46.749~D|lends~46.818~47.039~D|the~47.074~47.143~D|rest.~47.201~47.520~D|At~47.640~47.744~M|today's~47.779~48.081~M|rates,~48.150~48.418~M|the~48.490~48.545~M|payments~48.592~48.917~M|take~48.963~49.126~M|about~49.161~49.335~M|forty-four~49.393~49.811~M|thousand~49.846~50.124~M|dollars~50.159~50.438~M|a~50.472~50.512~M|year.~50.554~50.856~M|Seventy-seven,~51.134~51.924~M|minus~52.017~52.295~M|forty-four.~52.342~52.887~M|Thirty-three~53.100~53.467~M|thousand.~53.501~53.954~M|And~54.170~54.242~M|that~54.277~54.393~M|thirty-three~54.430~54.915~M|has~54.962~55.089~M|to~55.136~55.194~M|pay~55.240~55.368~M|for~55.414~55.507~M|two~55.542~55.681~M|things~55.751~55.983~M|at~56.018~56.088~M|once:~56.146~56.529~M|Dan's~56.744~57.081~M|money,~57.116~57.475~M|and~57.560~57.661~M|Dan's~57.719~57.975~M|time.~58.021~58.380~M|Six~58.490~58.812~G|days~58.910~59.183~G|a~59.230~59.270~G|week.~59.323~59.610~G|Nineteen~59.910~60.514~G|years.~60.583~61.185~G";
export const WS: Wd[] = PAL.split("|").map((s) => { const [text, a, b, quem] = s.split("~"); return { text, start: +a, end: +b, quem }; });
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%'’-]/g, "").replace(/’/g, "'");
const iw = (txt: string, n = 1) => { let k = 0; for (let i = 0; i < WS.length; i++) if (nrm(WS[i].text) === nrm(txt) && ++k === n) return i; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => WS[iw(txt, n)].start;
const ew = (txt: string, n = 1) => WS[iw(txt, n)].end;
// início da palavra vizinha (−1 = a de antes) de uma palavra que não se repete: «the profit», «the owner's»
const viz = (txt: string, n: number, k: number) => WS[iw(txt, n) + k].start;
const ioC = (p: number) => { const q = clamp(p); return q * q * (3 - 2 * q); };
export const FIM = WS[WS.length - 1].end + 0.8;
// frases da legenda: [primeira, última, chave de, chave até] (índices de WS; 2 a 5 palavras, uma chave no máximo)
export const FRASES: number[][] = [
  [0, 4, 3, 4], [5, 6, -1, -1], [7, 11, 7, 10], [12, 15, 14, 14], [16, 19, -1, -1], [20, 21, 21, 21], [22, 25, 24, 24], [26, 28, -1, -1], [29, 33, 29, 30],
  [34, 38, -1, -1], [39, 42, 41, 42], [43, 45, -1, -1], [46, 48, -1, -1], [49, 51, 51, 51], [52, 55, 53, 53],
  [56, 59, 56, 57], [60, 61, 61, 61],
  [62, 65, -1, -1], [66, 68, 68, 68], [69, 72, -1, -1], [73, 77, -1, -1], [78, 81, 79, 80], [82, 86, 86, 86], [87, 90, 89, 90], [91, 94, 93, 94],
  [95, 97, -1, -1], [98, 101, 100, 101], [102, 104, 104, 104], [105, 107, -1, -1], [108, 112, 111, 112], [113, 115, -1, -1], [116, 118, 118, 118], [119, 122, -1, -1],
  [123, 126, 125, 126], [127, 128, 127, 128], [129, 131, -1, -1], [132, 133, 132, 133], [134, 136, 135, 135], [137, 140, 140, 140], [141, 144, 143, 144],
  [145, 149, 147, 149], [150, 151, -1, -1], [152, 155, 153, 155],
  [156, 160, 158, 159], [161, 165, 162, 162],
  [166, 168, -1, -1], [169, 172, 170, 170], [173, 177, 173, 174], [178, 180, 178, 180], [181, 182, 181, 182], [183, 185, 185, 185], [186, 188, -1, -1],
  [189, 193, 190, 191], [194, 195, 195, 195], [196, 198, 198, 198],
  [199, 202, 199, 200], [203, 204, 203, 204],
];
// frases que repetiriam palavra por palavra o que entra na tela: «the profit and / the owner's own paycheck» (o cartão),
// «Dan's money, / and Dan's time.» (os rótulos da mesa)
export const OCULTAS = [127, 134, 137, 194, 196];   // «isn't profit.» (o cartão diz «≠ profit») · as duas da equação · as duas do Dan: a tela já diz

// ---------- as janelas dos números (t0 = entra inteiro; fim = completo; t1 = fim + 0,8) ----------
const T = {
  p287: fw("two"), l77: fw("seventy-seven"), b4: fw("four"), b20: fw("more"),
  linhas: [0, 1, 2, 3].map((i) => fw("four", 3) + 0.12 * i),
  mult: fw("more", 2),   // «much more than four»: os múltiplos ficam 1,7 s inteiros antes do corte
  r77: fw("seventy-seven", 2),
  naoLucro: [fw("isn't"), viz("profit", 2, -1) - 0.24] as [number, number],
  rotEarn: fw("owner's"),
  eq: [["=", viz("profit", 2, -1)], [" profit", fw("profit", 2)], [" +", fw("and", 2)], [" the owner’s", viz("owner's", 2, -1)],
    [" paycheck", fw("paycheck")]] as [string, number][],
  resLoan: fw("before"), resMaq: fw("before", 2),
  dez: fw("ten"),
  l44: fw("forty-four"), selo: ew("dollars", 3),
  l77b: fw("seventy-seven", 3), menos: fw("minus"), l44b: fw("forty-four", 2), r33: fw("thirty-three"),
  dan: [fw("dan's", 2), fw("dan's", 3)] as [number, number],
};
const POS = 0.8;
export const NUMEROS: { id: string; t0: number; fim: number; t1: number }[] = [
  ["287k", T.p287, T.p287], ["77k-ano", T.l77, T.l77], ["4-anos", T.b4, T.b4], ["20-anos", T.b20, T.b20],
  ["distribuicao-multiplos", T.mult, T.mult], ["linhas-1-4", T.linhas[0], T.linhas[3] + 0.12],
  ["77k-cartao", T.r77, T.r77], ["77k=lucro+salario", T.eq[0][1], T.eq[4][1]],
  ["10pct", T.dez, T.dez], ["44k", T.l44, T.l44], ["77k-44k=33k", T.l77b, T.r33], ["dan-dinheiro+tempo", T.dan[0], T.dan[1]],
].map(([id, t0, fim]) => ({ id: id as string, t0: t0 as number, fim: fim as number, t1: (fim as number) + POS }));
const nt1 = (id: string) => NUMEROS.find((n) => n.id === id)!.t1;
export const HITS = [fw("for"), fw("opinion."), fw("isn't")];
export const ETIQUETAS = [
  { nome: "DAN", papel: "buyer", cor: COR_FALA.D, de: fw("so") + 0.05, ate: fw("four") - 0.1 },
  { nome: "GENE", papel: "seller, 19 years", cor: COR_FALA.G, de: fw("nothing's") + 0.05, ate: ew("retiring.") - 0.25 },
];

// mão (recorte de foto) quase no plano da mesa (d 9,95: a posição de mundo vale em qualquer câmera) + sombra borrada
const mao = (src: string, x: number, y: number, h: number, f: (t: number) => { dx?: number; dy?: number; o?: number }, filtro: string,
  extra: Partial<LB> = {}, rot = 0): LB[] => [
  I(src, x + 16, y + 22, 9.975, h, { ...extra, filtro: "brightness(0) blur(14px)",
    mv: mvMundo(9.975, (t) => { const m = f(t); return { ...m, rot, o: 0.32 * (m.o ?? 1) }; }) }),
  I(src, x, y, 9.95, h, { ...extra, filtro, mv: mvMundo(9.95, (t) => ({ ...f(t), rot })) }),
];
const FILTRO_MAO = "brightness(.84) saturate(.92)";

// =====================================================================================================================
// F · a fachada ao anoitecer (0 → ≈ 2 s)
// =====================================================================================================================
const PXW = 1400 / 1024;
const fatia = (src: string, d: number, extra: Partial<LB> = {}): LB => ({ src, x: 0, y: 0, h: 1400, d, ...extra });
const PLACA = { x: (408.5 - 768) * PXW, y: (455 - 512) * PXW, w: 113 * PXW, h: 106 * PXW };
const sF: Shot = { a: 0, b: 2.2, hits: [HITS[0]], dof: 0.5,
  focus: (t) => 10 + 7 * lin(t, 1.45, 1.75),
  layers: [
    fatia("b-fachada-p0.jpg", 40, { cover: 1.5 }), fatia("b-fachada-p1.png", 17), fatia("b-fachada-p2.png", 10),
    H(<Placa w={(PLACA.w * 10) / 9.99} h={(PLACA.h * 10) / 9.99} />, PLACA.x, PLACA.y, 9.99, PLACA.w, PLACA.h, { sharp: false }),
    fatia("b-fachada-p3.png", 8),
  ],
  cam: [Ks(0, [-40, 10], 1.0), Ks(0.966, [-190, -30], 1.1, "io"), Ks(0.99, [PLACA.x, PLACA.y + 6], 2.4, "l"), Ks(1.3, [PLACA.x + 9, PLACA.y + 8], 2.48, "l"),
    Ks(1.62, [-280, -52], 3.3, "i"), [1.86, 20, -35, 11.2, 0, "l"], [2.2, 80, -28, 14.6, 0, "o"]] };

// =====================================================================================================================
// C · o balcão visto de cima (2 → 34,3 s)
// =====================================================================================================================
// anúncio e contrato afastados do bloco: no close das linhas 1–4 os vizinhos mostram só a margem em branco
const LIST = { x: -460, y: 90 }, PAD = { x: 210, y: 100 }, LEASE = { x: 850, y: 380 };
const CHAVES = { x: 110, y: -470, h: 220 }, GENE = { x: 120, y: -940, h: 760 };
// a distribuição: corte seco de ida (21,6, no «buyers») e de volta (24,3, no «stores»), sem dupla exposição
const CORTE0 = 21.6, CORTE = 24.3;
const balcaoO = (t: number) => (t >= CORTE0 && t < CORTE ? 0 : 1);
const paredeO = (t: number) => 1 - balcaoO(t);
const tChaves = [16.4, 16.95], tGeneSai = [17.95, 18.45];
const empurraChaves = (t: number) => -520 * (1 - outC(lin(t, tChaves[0], tChaves[1])));
const maoC = (src: string, x: number, y: number, h: number, de: number, ate: number, mv: (t: number) => { dy: number }, filtro: string): LB[] => [
  I(src, x + 30, y + 34, 9.97, h, { from: de, to: ate, filtro: "brightness(0) blur(18px)", mv: mvMundo(9.97, (t) => ({ ...mv(t), o: 0.32 * balcaoO(t) })) }),
  I(src, x, y, 9.3, h, { from: de, to: ate, filtro, sharp: false, mv: mvMundo(9.3, (t) => ({ ...mv(t), o: balcaoO(t) })) }),
];
// a mão do Dan com a caneta, à direita do bloco, enquanto ele fala (a-2): entra durante a panorâmica, fica parada na janela
// dos 4 anos, desce a caneta para a linha da bolsa ENTRE as janelas, fica parada na dos 20 anos e sai
const DAN_C = { x: 650, y: 50, h: 560 };
const danC = (t: number) => 800 * (1 - outC(lin(t, 11.45, 12.0))) + 116 * ioC(lin(t, 13.3, 13.8)) + 800 * inC(lin(t, 15.8, 16.3));
// a distribuição das 855 vendas, posicionada pela tela da câmera pousada (CAM_PAR), 1760 px de largura
const CAM_PAR: [number, number, number] = [-460, 235, 0.62];
const D_PAR = 10.3, S_PAR = F / (D_PAR - (10 - 10 / CAM_PAR[2]));
const naTela = (sx: number, sy: number): [number, number] => [CAM_PAR[0] + (sx - 960) / S_PAR, CAM_PAR[1] + (sy - 540) / S_PAR];
const K_DIST = 1760 / (DIST_W * (D_PAR / 10) * S_PAR);
const DIST_C = naTela(960, 460);
const parede: LB[] = [H(<Distribuicao a={T.mult} k={K_DIST} />, DIST_C[0], DIST_C[1], D_PAR, (DIST_W * K_DIST * D_PAR) / 10, (DIST_H * K_DIST * D_PAR) / 10,
  { mv: (t) => ({ o: paredeO(t) }) })];
const tAba = fw("line");
const sC: Shot = { a: 2.0, b: 34.35, fade: 0.36, dof: 1,
  focus: (t) => 6 + 4 * lin(t, 1.86, 2.2),
  layers: [
    { src: "b-balcao.jpg", x: 0, y: 0, h: 1400, d: 10, sharp: false, mv: (t) => ({ o: balcaoO(t) }) },
    H(<BordaBalcao w={2200} />, 0, -700, 9.995, 2200, 60, { mv: (t) => ({ o: balcaoO(t) }) }),
    ...parede,
    // a linha da fonte some quando a câmera sai do anúncio (11,15 s) e volta fora do quadro (17,0 s)
    H(<Anuncio T={{ preco: T.p287, lucro: T.l77, marca: [HITS[1], 1e9], fonte: [11.15, 17.0] }} />, LIST.x, LIST.y, 9.99, 560, 725,
      { sharp: false, mv: (t) => ({ o: balcaoO(t) }) }),
    H(<Bloco T={{ b4: T.b4, b20: T.b20, linhas: T.linhas }} />, PAD.x, PAD.y, 9.985, 560, 800,
      { sharp: false, mv: (t) => ({ o: balcaoO(t) }) }),
    H(<Contrato aba={tAba} />, LEASE.x, LEASE.y, 9.988, 430, 560, { sharp: false, mv: (t) => ({ rot: 5, o: balcaoO(t) }) }),
    I("b-clipe.png", LEASE.x + 24, LEASE.y - 268, 9.975, 94, { sharp: false, mv: (t) => ({ rot: 5, o: balcaoO(t) }) }),
    I("b-chaves.png", CHAVES.x, CHAVES.y, 9.97, CHAVES.h, { sharp: false, filtro: "brightness(.9)",
      mv: mvMundo(9.97, (t) => ({ dy: empurraChaves(t), o: balcaoO(t) })) }),
    H(<Luz w={2108} h={1406} />, 0, 0, 9.96, 2100, 1400, { mezcla: "multiply", mv: (t) => ({ o: balcaoO(t) }) }),
    ...mao("b-mao-dan2.png", DAN_C.x, DAN_C.y, DAN_C.h, (t) => ({ dy: danC(t) }), FILTRO_MAO, { from: 11.4, to: 16.35 }),
    ...maoC("b-mao-gene.png", GENE.x, GENE.y, GENE.h, 16.3, 18.5,
      (t) => ({ dy: empurraChaves(t) - 820 * inC(lin(t, tGeneSai[0], tGeneSai[1])) }), "brightness(.8) saturate(.9)"),
  ],
  hits: [HITS[1]],
  // câmera parada de verdade em cada janela (mesma chave antes e depois)
  cam: [
    Ks(1.82, [-545, -10], 1.7), Ks(2.2, [-545, -22], 1.9, "o"), Ks(4.1, [-545, -22], 1.9, "l"),
    Ks(5.25, [-545, 110], 1.92, "io"), Ks(7.35, [-545, 110], 1.92, "l"),
    // «$77,000 a year» inteiro aos 9,13 s e na tela até 11,15 s (≥ 2 s)
    Ks(8.75, [-535, 110], 1.97, "io"), Ks(11.15, [-535, 110], 1.97, "l"),
    // o bloco à esquerda, a mão do Dan à direita
    Ks(12.2, [340, -103], 2.0, "io"), Ks(15.75, [340, -103], 2.0, "l"),
    // as chaves e a mão do Gene no alto do quadro; o bloco fica abaixo da legenda
    Ks(16.6, [110, -610], 1.6, "io"), Ks(18.45, [115, -606], 1.63, "l"),
    // «opinion»: preço e lucro inteiros acima da legenda
    Ks(19.5, [-550, 110], 1.9, "io"), Ks(20.65, [-550, 110], 1.92, "l"),
    // a distribuição: câmera pousada de 21,6 a 24,3 (os múltiplos entram em 22,63); corte seco para o bloco e tilt até as linhas
    Ks(CORTE0 - 1 / 60, [-550, 110], 1.92, "l"), Ks(CORTE0, [CAM_PAR[0], CAM_PAR[1]], CAM_PAR[2], "l"), Ks(CORTE - 1 / 60, [CAM_PAR[0], CAM_PAR[1]], CAM_PAR[2], "l"),
    Ks(CORTE, [215, -55], 2.2, "l"), Ks(24.6, [215, -55], 2.2, "l"),
    Ks(25.38, [215, 280.5], 2.2, "io"), Ks(nt1("linhas-1-4"), [215, 280.5], 2.2, "l"),
    Ks(27.55, [610, 360], 1.9, "io"), Ks(29.3, [620, 362], 1.95, "l"),
    // o balcão inteiro, um pouco mais alto (as linhas do bloco ficam acima da legenda)
    Ks(30.6, [0, 110], 0.98, "io"), Ks(33.2, [10, 110], 1.02, "l"),
    // empurra devagar para o bloco e corta seco no «One.» (34,15) para o cartão 1 na mesa: sem folha clara em tela cheia
    Ks(34.15, [60, 112], 1.12, "i"), Ks(34.35, [60, 112], 1.12, "l"),
  ] };

// =====================================================================================================================
// M · a conta na mesa (34,15 → 59,75 s): o mesmo balcão, maior; três paradas e as mãos agindo entre as janelas
// =====================================================================================================================
//   S1 cartão da razão 1 + maço (34,0–44,25) · S2 o cheque do Dan (45,15–46,2) · S3 maço + envelope + conta (47,6–58,5)
const CARD = { x: -560, y: -800 }, CASH = { x: -560, y: -360, h: 200 }, CHK = { x: -1250, y: -260 }, ENV = { x: 150, y: -100 },
  TAL = { x: 850, y: 0 };
const S1: [number, number, number] = [-560, -573, 1.05], S2: [number, number, number] = [-1150, -80, 1.15],
  S3: [number, number, number] = [205, 60, 0.9];
const OC = { x: 1600, y: 200, h: 300 }, kO = OC.h / 436;
const LENTE = { x: OC.x - 128.3 * kO, y: OC.y - 143.2 * kO, w: 192.9 * kO, h: 128.6 * kO, d: 9.98 };   // entre a sombra e os óculos
const tMerg = [nt1("dan-dinheiro+tempo") + 0.02, 59.75];
const FOTO_FIM = 1800;   // altura (px) da foto na lente no último quadro do mergulho = a do plano G no primeiro
// o maço: A fica; B é separado (37,35–37,8) e juntado de volta (41,6–42,0) pela mão do Gene; a fatia do banco (44 mil)
// desliza para dentro do envelope (48,35–49,0), por baixo dele
const xB = (t: number) => 360 * ioC(lin(t, 37.35, 37.8)) - 360 * ioC(lin(t, 41.6, 42.0));
const pFatia = (t: number) => ioC(lin(t, 48.35, 49.0));
const maco = (d: number, dx: (t: number) => number, dy: (t: number) => number = () => 0): LB[] => [
  I("b-maco.png", CASH.x + 8, CASH.y + 12, d + 0.003, CASH.h, { filtro: "brightness(0) blur(8px)", mv: mvMundo(d + 0.003, (t) => ({ dx: dx(t), dy: dy(t), o: 0.45 })) }),
  I("b-maco.png", CASH.x, CASH.y, d, CASH.h, { mv: mvMundo(d, (t) => ({ dx: dx(t), dy: dy(t) })) }),
];
// mão do Gene (girada 90°: vem da direita, os dedos na borda direita do monte B)
const GENE_M = { x: CASH.x + 641, y: CASH.y, h: 900 };
const geneEp = (a: number, b: number, c: number, e: number) => (t: number) =>
  ({ dx: xB(t) + 900 * (1 - outC(lin(t, a, b))) + 900 * inC(lin(t, c, e)) });
const sM: Shot = { a: 34.15, b: tMerg[1], fade: 0, dof: 0, focus: 10,
  hits: [HITS[2]],
  layers: [
    // sem filtro e sem corte: é ela que forra a tela no fim do mergulho
    { src: "b-balcao.jpg", x: 0, y: 0, h: 3000, d: 10, sharp: true, semCorte: true } as LB,
    H(<Cartao T={{ r77: T.r77, naoLucro: T.naoLucro, rotEarn: T.rotEarn, eq: T.eq, resLoan: T.resLoan, resMaq: T.resMaq }} />,
      CARD.x, CARD.y, 9.99, CARTAO_W, CARTAO_H),
    H(<Talao l77={T.l77b} menos={T.menos} l44={T.l44b} r33={T.r33} />, TAL.x, TAL.y, 9.99, TALAO_W, TALAO_H,
      { from: 50.45, mv: mvMundo(9.99, (t) => ({ dx: 900 * (1 - outC(lin(t, 50.5, 50.95))) })) }),
    H(<Cheque a={T.dez} />, CHK.x, CHK.y, 9.99, CHEQUE_W, CHEQUE_H,
      { from: 44.3, mv: mvMundo(9.99, (t) => ({ dy: 520 * (1 - outC(lin(t, 44.35, 45.0))) })) }),
    ...maco(9.989, () => 0),
    ...maco(9.9888, xB),
    ...maco(9.9884, (t) => (ENV.x - CASH.x) * pFatia(t), (t) => (ENV.y - CASH.y) * pFatia(t)),
    H(<Envelope a={T.l44} selo={T.selo} />, ENV.x, ENV.y, 9.987, ENV_W, ENV_H,
      { from: 46.7, mv: mvMundo(9.987, (t) => ({ dy: -1000 * (1 - outC(lin(t, 46.75, 47.35))) })) }),
    H(<Rotulo txt="Dan’s money" w={380} a={T.dan[0]} />, -40, 180, 9.985, 380, 84),
    H(<Rotulo txt="Dan’s time" w={330} a={T.dan[1]} />, -100, 320, 9.985, 330, 84),
    H(<PortalLente w={(LENTE.w * 10) / LENTE.d} h={(LENTE.h * 10) / LENTE.d} foto="b-final2.jpg" mascara="b-lente-mascara.png"
      aparece={[tMerg[0], tMerg[0] + 0.15]} />, LENTE.x, LENTE.y, LENTE.d, LENTE.w, LENTE.h),
    I("b-oculos.png", OC.x + 8, OC.y + 10, 9.985, OC.h, { filtro: "brightness(0) blur(6px)", mv: () => ({ o: 0.28 }) }),
    I("b-oculos.png", OC.x, OC.y, 9.975, OC.h, { filtro: "brightness(.92)" }),
    // mãos: Gene separa (37,0–38,25) e junta (41,35–42,4) o maço; Dan empurra o cheque (44,35–45,0), fica parado na janela
    // dos 10 % e sai (46,1–46,6); Dan pousa a mão do relógio sobre o dinheiro (54,2–55,0) e fica parado até o mergulho
    ...mao("b-mao-gene.png", GENE_M.x, GENE_M.y, GENE_M.h, geneEp(37.0, 37.35, 37.8, 38.25), "brightness(.8) saturate(.9)",
      { from: 36.95, to: 38.3 }, 90),
    ...mao("b-mao-gene.png", GENE_M.x, GENE_M.y, GENE_M.h, geneEp(41.35, 41.6, 42.0, 42.4), "brightness(.8) saturate(.9)",
      { from: 41.3, to: 42.45 }, 90),
    ...mao("b-mao-dan2.png", CHK.x + 240, CHK.y + 150 - 30 + 320, 640,
      (t) => ({ dy: 520 * (1 - outC(lin(t, 44.35, 45.0))) + 700 * inC(lin(t, 46.1, 46.6)) }), FILTRO_MAO, { from: 44.3, to: 46.7 }),
    ...mao("b-mao-relogio.png", CASH.x, CASH.y + 30 + 520, 1040, (t) => ({ dy: 900 * (1 - outC(lin(t, 54.2, 55.0))) }), FILTRO_MAO,
      { from: 54.15 }),
  ],
  cam: [
    Ks(34.0, [S1[0], S1[1]], S1[2]), Ks(44.25, [S1[0], S1[1]], S1[2], "l"),
    Ks(45.15, [S2[0], S2[1]], S2[2], "io"), Ks(46.2, [S2[0], S2[1]], S2[2], "l"),
    Ks(47.6, [S3[0], S3[1]], S3[2], "io"), Ks(tMerg[0], [S3[0], S3[1]], S3[2], "l"),
    ...mergulho(tMerg[0], tMerg[1], [S3[0], S3[1]], 10 - 10 / S3[2], [LENTE.x, LENTE.y], LENTE.d, (((LENTE.h * 10) / LENTE.d) * 1400) / FOTO_FIM, 10).slice(1),
  ] };

// =====================================================================================================================
// G · as mãos do Gene e a loja vazia (59,75 → fim)
// =====================================================================================================================
const zG0 = 10 - 10 / (FOTO_FIM / 1400);   // câmera em que as fatias de G medem FOTO_FIM px
const sG: Shot = { a: tMerg[1], b: 99, fade: 0, dof: 0.6, focus: 10,
  layers: [fatia("b-final-p0.jpg", 14, { cover: 1.5, h: (FOTO_FIM * (14 - zG0)) / 14 }), fatia("b-final-p1.png", 10, { h: (FOTO_FIM * (10 - zG0)) / 10 })],
  cam: [Ks(tMerg[1] - 1 / 30, [0, 0], FOTO_FIM / 1400),
    Ks(tMerg[1] + 2.4, [-70, 30], (FOTO_FIM / 1400) * 1.06, "o")] };

export const SHOTS: Shot[] = [sF, sC, sM, sG];
// para conferência: câmera de cada plano num instante
export const camDe = (t: number): { plano: string; cam: Key[] } => {
  const i = SHOTS.reduce((k, S, j) => (t >= S.a ? j : k), 0);
  return { plano: ["F", "C", "M", "G"][i], cam: SHOTS[i].cam };
};
