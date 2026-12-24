# uso: python3 incluir_imagem.py "Nome do exercício" arquivo.gif nome-curto [f]   (f = versão feminina)
import os as _o
R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));PK=_o.environ.get('PACOTES','/tmp/pacotes');_o.makedirs(PK,exist_ok=True)
import sys,re,os,json,base64,unicodedata
import numpy as np
from PIL import Image,ImageSequence
sys.path.insert(0,'.')
ex,src,slug=sys.argv[1],os.path.abspath(sys.argv[2]),sys.argv[3]
os.chdir(R)
import subprocess
EX=json.loads(subprocess.run(['node','-e',"global.window={};eval(require('fs').readFileSync('exercicios.js','utf8'));console.log(JSON.stringify(window.EXS))"],capture_output=True,text=True).stdout)
assert ex in EX,ex
g=EX[ex]['g'];norm=unicodedata.normalize('NFD',g).encode('ascii','ignore').decode().lower()
fr=[f.convert('RGB') for f in ImageSequence.Iterator(Image.open(src))];du=[f.info.get('duration',100) for f in ImageSequence.Iterator(Image.open(src))]
w,h=fr[0].size;S=max(w,h);a=np.asarray(fr[0])
c=tuple(int(x) for x in np.median(np.r_[a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3),a[:6].reshape(-1,3),a[-6:].reshape(-1,3)],0));bg='#%02x%02x%02x'%c
F3='3f' if len(sys.argv)>4 else '3'
P=[]
for f in fr:
    o=Image.new('RGB',(S,S),c);o.paste(f,((S-w)//2,(S-h)//2));P.append(o)
P[0].save(f'ex/{slug}-1.webp',save_all=True,append_images=P[1:],duration=du,loop=0,quality=86,method=6)
P[len(P)//2].resize((200,200),Image.LANCZOS).save(f'ex/{slug}-m.webp',quality=86,method=6)
for pkf,f in((PK+f'/{norm}{F3}.json',f'{slug}-1'),(PK+'/mini'+F3+'.json',f'{slug}-m')):
    L=json.load(open(pkf)) if os.path.exists(pkf) else []
    L=[x for x in L if x['n']!=f];L.append({'n':f,'d':base64.b64encode(open(f'ex/{f}.webp','rb').read()).decode()});json.dump(L,open(pkf,'w'))
if F3=='3f':
    s=open('exercicios.js').read();q=ex.replace("'","\\'")
    s=re.sub(r"Object\.assign\(window\.EXS\['"+re.escape(q)+r"'\],\{fm:[^\n]*\n",'',s).rstrip('\n')+f"\nObject.assign(window.EXS['{q}'],{{fm:{{i:'{slug}',f:1,l:3,v:0,a:'',bg:'{bg}'}}}});\n"
    open('exercicios.js','w').write(s);print('FEM',ex,slug,len(P));sys.exit()
s=open('exercicios.js').read();q=ex.replace("'","\\'")
line=f"Object.assign(window.EXS['{q}'],{{i:'{slug}',f:1,l:2,v:0,a:'',bg:'{bg}'}});"
pat=re.compile(r"Object\.assign\(window\.EXS\['"+re.escape(q)+r"'\],\{i:'[^']*-seu[^']*'[^}]*\}\);")
s=pat.sub(line,s) if pat.search(s) else s.rstrip('\n')+'\n'+line+'\n'
open('exercicios.js','w').write(s)
print(ex,'->',slug,(w,h),len(P),'quadros',os.path.getsize(f'ex/{slug}-1.webp')//1024,'KB','pacote',norm+'3')
