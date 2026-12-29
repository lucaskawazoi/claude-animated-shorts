"""Posição de cada parágrafo em % das palavras + conferência palavra por palavra das citações da KJV."""
import re
from pathlib import Path
E = Path(__file__).parent
P = [' '.join(b.split()) for b in (E / 'roteiro.txt').read_text().split('\n\n') if b.strip()]
T = sum(len(p.split()) for p in P); t = 0
for i, p in enumerate(P, 1): print(f'p{i:<3}{t / T * 100:4.0f}% {len(p.split()):4}  {p[:70]}'); t += len(p.split())
print(T, 'palavras ≈', round(T / 190, 1), 'min')
n = lambda s: re.sub(r'[^a-z ]', '', re.sub(r'\s+', ' ', re.sub(r'\d+:\d+', ' ', s)).lower())
n2 = lambda s: re.sub(r' +', ' ', n(s))
K = n2((E / 'pesquisa/kjv.txt').read_text()); R = n2(' '.join(P))
for c in ['And it was the third hour, and they crucified him', 'And suddenly there came a sound from heaven as of a rushing mighty wind, and it filled all the house where they were sitting. And there appeared unto them cloven tongues like as of fire, and it sat upon each of them',
          'it is but the third hour of the day', 'Now from the sixth hour there was darkness over all the land unto the ninth hour', 'saw heaven opened',
          'And about the ninth hour Jesus cried with a loud voice, saying, Eli, Eli, lama sabachthani? that is to say, My God, my God, why hast thou forsaken me',
          'Now Peter and John went up together into the temple at the hour of prayer, being the ninth hour', 'And he took him by the right hand, and lifted him up: and immediately his feet and ankle bones received strength']:
    print('KJV', n2(c) in K, '| roteiro', n2(c) in R, '|', c[:60])
for s in ['Nikola Tesla Said 3, 6 And 9 Are Hours In The Bible — And Explained What God Does At Each One', 'Nikola Tesla Said Heaven Opens At Three Hours Every Day — And Explained What To Pray At Each One']: print(len(s), s)
