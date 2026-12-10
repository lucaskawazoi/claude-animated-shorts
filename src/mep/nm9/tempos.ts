// «Nesse mundo» 9 · Elogiou, levou — amostra (0 → FIM). Os cortes entre planos são os fins dos mergulhos.
// Tempos das palavras: ./words.json ({w, s, e, quem, fala}); decupagem: videos/nesse-mundo/ep9-elogiou-levou/plano.md (my-hub).
export const T_AB = 10.2;   // porta à noite → fachada de dia (mergulho na foto presa no romaneio)
export const T_BC = 17.4;   // fachada → sala (v2: a câmera segura no Robson até o fim de «marrom.», 16,92, e mergulha 16,95 → 17,40)
export const FIM = 41.2;    // fim da amostra (v2: segura ≥ 1,2 s no sorriso da Lívia depois do carimbo na TV; só trilha depois de FIM_VOZ)
export const FIM_VOZ = 39.75; // a próxima fala («A dona da casa…») começa em 39,80: a voz e a legenda param antes; a imagem segura no sorriso dela
// carimbos (fim da palavra): romaneio, testa do tio, TV
export const CARIMBO_ROMANEIO = 9.42, CARIMBO_TIO = 25.63, CARIMBO_TV = 38.94;

// ---------- episódio inteiro (Lucas, Ilha NM9 10/12 18h55: «sim», um pouco mais longo e o fim emendando no começo) ----------
// Blocos: C (sala, até T_CD) · D (sala, 2ª parte) · E (casa vazia, ao entardecer) · F (Kombi à noite → porta = quadro 0).
export const T_CD = 41.2;   // = FIM: a sala segue sem corte visível (o 1º quadro do D continua o enquadramento do fim do C)
export const T_DE = 68.0;   // mergulho no papel do romaneio (D) → a parede clara onde ficava o quadro (E)
export const T_EF = 74.6;   // mergulho na Kombi desenhada no recibo (E) → dentro da Kombi à noite (F)
export const T_F2 = 84.2;   // dentro do F: mergulho pela janela lateral da Kombi → a porta da casa do Robson
export const FIM_EP = 88.0; // fim do episódio: o último quadro É o quadro 0 do plano A (câmera C0/Z0, mesmas camadas) → loop
// três carimbos na pausa depois de «linda!» (61,44 → 62,80), na batida da trilha, que volta em 47,703 (1ª batida 48,0)
export const CARIMBOS_FAMILIA = [61.5, 62.0, 62.5]; // a sogra, o palhaço, o Wesley
