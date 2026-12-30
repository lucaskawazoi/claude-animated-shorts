"""Escreve titulo.txt e descricao-ep6.txt com os capítulos tirados do plano.json do filme inteiro. Uso: python3 descricao.py"""
import json
TIT = 'Nikola Tesla Said Your Dog Sees What You Cannot — And Described What It Is'
CAPS = [('p1', 'Your dog, and the empty doorway'), ('p4', 'Seven things they know before we do'), ('p7', 'Scranton, February 1934'), ('p12', '1. Who is theirs'), ('p15', '2. What is coming'), ('p19', '3. Who is hurting'),
        ('p24', "4. When it's safe"), ('p28', 'An hour in front of a shut door'), ('p31', 'The warmest place has no color at all'), ('p35', '5. The room is not empty'), ('p40', 'Five words for tonight'), ('p42', 'Why she said one way'),
        ('p44', 'The door at the end of the car'), ('p53', '6. When the road is closed'), ('p58', 'The white pigeon'), ('p61', '7. Who to come to'), ('p64', 'Morristown'), ('p66', 'January 1943'), ('p68', 'All seven, and the one for you')]
T = '''Your dog stares at an empty doorway. The ears go up. You turn around, and there is nobody there. Here are seven things the animals know before we do, and the Bible verse that goes with each one.

Tonight's story begins in February of 1934, on a night train stuck in the snow in the mountains of Pennsylvania. Eleanor Pike, a schoolteacher who had lost her sight, was traveling with her guide dog, Bess. In the dark, Bess got to her feet and stared at the door at the end of the car for more than an hour. An old man in a derby hat told Eleanor what her dog was looking at. And before morning, that dog lay down across her shoes and would not let her take one more step.

Tonight: one hand on your dog, one breath, five words.
Lord, open my eyes, too.

If tonight is a hard night for you, tell somebody. In the US and Canada, call or text 988, any hour. Anywhere else: findahelpline.com

Read: Genesis 8:9 · Jeremiah 8:7 · 1 Kings 17:4 · Daniel 6:22 · 2 Kings 6:16-17 · Numbers 22:31 · Job 12:10

What is the name of the one at your feet, or the one that you still miss? Leave it in the comments, and read somebody else's while you're there.

{caps}

Photo of Nikola Tesla, 1933: The Nikola Tesla Museum, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Nikola_Tesla_1933.png
Herald Square: Library of Congress, https://www.loc.gov/item/2016803132/

#NikolaTesla #Dogs #BibleStudy
'''
if __name__ == '__main__':
    ini = {}
    for p in json.load(open('plano.json'))['planos']: ini.setdefault(p['id'], p['a'] / 30)
    assert all(c in ini for c, _ in CAPS), 'plano.json está cortado: rode o plano sem ATE'
    ts = [int(ini[c]) for c, _ in CAPS]
    assert ts[0] == 0 and all(b - a >= 10 for a, b in zip(ts, ts[1:])), ts
    assert len(TIT) <= 100
    open('titulo.txt', 'w').write(TIT)
    open('descricao-ep6.txt', 'w').write(T.format(caps='\n'.join(f'{t // 60}:{t % 60:02d} {n}' for t, (_, n) in zip(ts, CAPS))))
    print(open('descricao-ep6.txt').read())
