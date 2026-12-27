"""Escreve descricao-ep4.txt com os capítulos tirados do plano.json do filme inteiro. Uso: python3 descricao.py"""
import json
CAPS = [('p1', 'The years you wasted are not gone'), ('p8', 'The snowstorm that was alive, 1873'), ('p12', "The night Tesla's laboratory burned"), ('p16', 'The summer of 1936, a man at the door'),
        ('p19', 'The first page: What is left?'), ('p24', 'The second page: the twelve baskets'), ('p30', 'I was the locust'), ('p35', 'The prayer'), ('p37', 'The third page and the key'),
        ('p43', 'Remanence, and the remnant'), ('p47', 'Four men in the fog'), ('p52', 'What the bottle had left'), ('p56', 'A hundred and twenty-eight years'), ('p58', 'Seven nights, starting tonight')]
T = '''Nikola Tesla Said The Years You Wasted Are Not Gone — And Explained How God Gives Them Back

Tonight's story begins in March of 1896, with three pages from Nikola Tesla to a farm widow in Minnesota whom he had never met. Her name was Ellen Dahl, and locusts had taken twenty-two years from her. The envelope also held a small iron key, burned black, that opened nothing. Forty years later, in a fog on Lake Superior, that key brought four men home.

Tonight, open your Bible to the book of Joel and do this:
One number: the years that you think you lost.
One question, for seven nights: What is left?
One line a night.

Read: Joel 1:4 · Joel 2:12 · Joel 2:25 · Joel 2:32 · John 6:12

How many years was it for you? Leave just the number in the comments. You don't have to explain it. Someone here will pray Joel 2:25 over it tonight.

{caps}

#NikolaTesla #Joel225 #BibleStudy
'''
if __name__ == '__main__':
    ini = {}
    for p in json.load(open('plano.json'))['planos']: ini.setdefault(p['id'], p['a'] / 30)
    assert all(c in ini for c, _ in CAPS), 'plano.json está cortado: rode o plano sem ATE'
    ts = [int(ini[c]) for c, _ in CAPS]
    assert ts[0] == 0 and all(b - a >= 10 for a, b in zip(ts, ts[1:])), ts
    open('descricao-ep4.txt', 'w').write(T.format(caps='\n'.join(f'{t // 60}:{t % 60:02d} {n}' for t, (_, n) in zip(ts, CAPS))))
    print(open('descricao-ep4.txt').read())
