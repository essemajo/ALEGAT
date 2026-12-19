from PIL import Image, ImageDraw, ImageFont
import os
B='/home/user/alegato/marca/instagram/'
pin=['v21/F1-hola-somos-ampara-1','v21/F2-somos-nosotros-1','v21/F3-en-que-te-ayudamos-1']
# orden de PUBLICACIÓN (la primera que subes primero)
seq=[('v21/01-primera-navidad-1','Primera Navidad'),('v21/02-papa-convivencias-1','Papá convivencias'),('v19/01-deja-el-scroll','Deja el scroll'),
('v19/04-propositos-2027','Propósitos 2027'),('v21/06-senales-1','Señales'),('v20/02-mama-6am-1','Mamá 6 a.m.'),
('v20/01-cuando-por-fin-cuentas-1','Por fin cuentas'),('v20/05-consejos-de-la-tia-1','La tía'),('v21/03-detuvieron-a-mi-hijo-1','Detuvieron a mi hijo'),
('v20/03-abuela-testamento-1','Abuela testamento'),('v20/04-se-esta-amiga-1','Sé esta amiga'),('v21/04-lo-que-dices-1','Lo que dices'),
('v17/04-nivel-de-calma','Nivel de calma'),('v18/02-flags-renta','Flags renta'),('v20/06-afuera-del-juzgado-1','Afuera del juzgado'),
('v21/05-ex-11pm-1','Ex 11 p.m.'),('v18/03-bingo-pension','Bingo pensión'),('v17/01-etapas-citatorio','Etapas citatorio')]
for f,_ in seq+[(p,'') for p in pin]: assert os.path.exists(B+f+'.png'),f
TW,TH=360,480; G=4; Wd=TW*3+G*2
def thumb(f):
    im=Image.open(B+f+'.png').convert('RGB'); w=int(1350*0.75); x=(1080-w)//2
    return im.crop((x,0,x+w,1350)).resize((TW,TH))
def F(s,b=False):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else '')]:
        if os.path.exists(p): return ImageFont.truetype(p,s)
    return ImageFont.load_default()
head=430; rows=1+len(seq)//3
img=Image.new('RGB',(Wd,head+rows*(TH+G)+40),'#FFFFFF'); d=ImageDraw.Draw(img)
d.ellipse((40,40,200,200),fill='#F6EEE3',outline='#6B1E2E',width=6)
logo=Image.open(B+pin[0]+'.png').convert('RGB').crop((440,1270,640,1330)).resize((140,42)); img.paste(logo,(50,100))
d.text((240,60),'amparaapp',font=F(40,True),fill='#111')
for i,(n,t) in enumerate([('21','publicaciones'),('—','seguidores'),('—','seguidos')]):
    d.text((240+i*250,130),n,font=F(34,True),fill='#111'); d.text((240+i*250,175),t,font=F(24),fill='#444')
bio=['Ampara | Abogada en línea','Penal · Civil · Familiar · Sonora, BC y BCS','1ª consulta $199 por video, llamada o WhatsApp','Escríbenos “199” o agenda aquí ↓','amparaapp.mx (cuando tengas el dominio)']
for i,l in enumerate(bio): d.text((40,230+i*36),l,font=F(26,i==0),fill='#111' if i<4 else '#2B5BB5')
y=head
grid=pin+[f for f,_ in reversed(seq)]
for i,f in enumerate(grid):
    r,c=divmod(i,3); img.paste(thumb(f),(c*(TW+G),y+r*(TH+G)))
img.save(B+'plan-feed/feed-propuesto.jpg',quality=85)
# leyenda numerada
lg=Image.new('RGB',(Wd,img.height),'white'); lg.paste(img,(0,0)); d=ImageDraw.Draw(lg)
for i,f in enumerate(grid[3:]):
    r,c=divmod(i+3,3); n=len(seq)-i
    x,yy=c*(TW+G)+14,y+r*(TH+G)+TH-70
    d.ellipse((x,yy,x+56,yy+56),fill='#111'); d.text((x+28,yy+28),str(n),font=F(28,True),fill='white',anchor='mm')
lg.save(B+'plan-feed/feed-propuesto-numerado.jpg',quality=85)
print(img.size)
