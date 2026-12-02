import sys, glob, os
from PIL import Image

pasta = sys.argv[1]
for f in glob.glob(os.path.join(pasta, 'mapa-*.png')):
    n = os.path.basename(f)[5:7]
    im = Image.open(f).convert('RGB')
    im.thumbnail((360, 540), Image.LANCZOS)
    im.save(os.path.join(pasta, f'thumb-{n}.jpg'), quality=82, optimize=True)
print('miniaturas ok')
