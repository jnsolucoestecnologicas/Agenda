# Refaz boneco/*.webp a partir de original.webp (frente e costas do personagem do dono).
# Uso, numa pasta de trabalho com original.webp, assets.py e pernas.py: python3 assets.py && python3 gerar.py . <pasta boneco> [boneco.json do artefato]
import sys,os,json,base64
from PIL import Image
S,O=sys.argv[1]+'/',sys.argv[2]+'/';Z=(728,1585);c=(303,660)
OR={'f':['Peito','Ombros','Bíceps','Tríceps','Antebraço','Abdômen','Trapézio','Quadríceps','Panturrilha'],'c':['Costas','Trapézio','Ombros','Tríceps','Antebraço','Glúteos','Posterior','Panturrilha']}
for v in('f','c','fp','cp'):
    Image.open(S+v+'-corpo.png').resize(Z,Image.LANCZOS).save(O+v+'-corpo.webp',quality=88,alpha_quality=95,method=6,exact=True)
    W=Image.new('L',(Z[0]*3,Z[1]))
    for i,x in enumerate(Image.open(S+v+'-campo.png').convert('RGB').resize(Z,Image.LANCZOS).split()):W.paste(x,(i*Z[0],0))
    W.save(O+v+'-campo.webp',quality=80,method=6);n=OR[v[0]];W=Image.new('L',(c[0]*len(n),c[1]))
    for i,k in enumerate(n):W.paste(Image.open(S+f'{v}-{k}.png').convert('RGB').split()[0].resize(c,Image.LANCZOS),(i*c[0],0))
    W.save(O+v+'-musculos.webp',quality=86,method=6)
if len(sys.argv)>3:json.dump([{'n':f[:-5],'d':base64.b64encode(open(O+f,'rb').read()).decode()} for f in sorted(os.listdir(O))],open(sys.argv[3],'w'))
