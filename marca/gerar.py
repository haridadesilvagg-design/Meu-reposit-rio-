"""Gera foto de perfil e capa da página do Facebook a partir das páginas reais do Atlas.
Uso: python3 marca/gerar.py  (rodar na raiz do repositório)"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='site/dist/fonts/'; P='site/dist/assets/pages/'
NAVY=(8,45,67); NAVY2=(13,64,83); CREAM=(251,244,231); GOLD=(253,197,4); AQUA=(99,200,196)
def font(n,s): return ImageFont.truetype(F+n+'.woff2',s)

def shadowed(base,img,xy,angle=0,r=18):
    img=img.convert('RGBA')
    if angle: img=img.rotate(angle,expand=True,resample=Image.BICUBIC)
    sh=Image.new('RGBA',img.size,(0,0,0,0)); sh.putalpha(img.split()[3].point(lambda a:int(a*.45)))
    sh=Image.composite(Image.new('RGBA',img.size,(0,0,0,255)),sh,sh).filter(ImageFilter.GaussianBlur(r))
    base.alpha_composite(sh,(xy[0]+8,xy[1]+14)); base.alpha_composite(img,xy)

def page(n,h):
    im=Image.open(f'{P}main-{n}.webp').convert('RGB'); return im.resize((int(im.width*h/im.height),h),Image.LANCZOS)

# ---------- Foto de perfil 1080x1080 (o Facebook recorta em círculo) ----------
S=1080; pf=Image.new('RGBA',(S,S),NAVY+(255,)); d=ImageDraw.Draw(pf)
d.ellipse((60,60,S-60,S-60),outline=GOLD,width=14)
t=font('fira-condensed-800',300); w=d.textlength('ATLAS',font=t); d.text(((S-w)/2,300),'ATLAS',font=t,fill=CREAM)
s=font('fira-sans-700',62)
for i,line in enumerate(['de Hallazgos','Semiológicos']):
    w=d.textlength(line,font=s); d.text(((S-w)/2,640+i*80),line,font=s,fill=AQUA)
d.line((S/2-120,615,S/2+120,615),fill=GOLD,width=8)
pf.convert('RGB').save('marca/foto-perfil.png')

# ---------- Capa 1640x624 (área segura no celular: x≈265..1375) ----------
W,H=1640,624; cv=Image.new('RGBA',(W,H),NAVY+(255,))
glow=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(glow).ellipse((900,-200,1700,800),fill=NAVY2+(255,))
cv.alpha_composite(glow.filter(ImageFilter.GaussianBlur(90)))
shadowed(cv,page(23,470),(905,95),angle=8)
shadowed(cv,page(41,470),(1145,95),angle=-8)
shadowed(cv,page(1,540),(1010,40))
d=ImageDraw.Draw(cv); x=290
d.text((x,118),'ATLAS DE',font=font('fira-condensed-800',64),fill=GOLD)
d.text((x,190),'Hallazgos',font=font('fira-condensed-800',100),fill=CREAM)
d.text((x,292),'Semiológicos',font=font('fira-condensed-800',100),fill=CREAM)
d.text((x,418),'280 mapas visuales · 15 módulos',font=font('fira-sans-700',40),fill=AQUA)
d.text((x,472),'Para estudiantes de Medicina, Enfermería y salud',font=font('fira-sans-500',25),fill=CREAM)
cv.convert('RGB').save('marca/capa.png')
print('ok')
