# igual.py <a-prefixo> <b-prefixo> <n>: sai 1 se alguma foto mudou de verdade (média > 1 de 255)
import sys
from PIL import Image,ImageChops,ImageStat
ruim=0
for i in range(int(sys.argv[3])):
    m=max(ImageStat.Stat(ImageChops.difference(*[Image.open(f'{p}-{i}.jpg').convert('RGB') for p in sys.argv[1:3]])).mean); print(i,round(m,2)); ruim|=m>1
sys.exit(ruim)
