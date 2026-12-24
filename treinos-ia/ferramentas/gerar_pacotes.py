# refaz os pacotes 3 e 3f (imagens em base64 da versão artefato) a partir da pasta ex/
import os,json,base64,subprocess,unicodedata
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PK=os.environ.get('PACOTES','/tmp/pacotes');os.makedirs(PK,exist_ok=True)
EX=json.loads(subprocess.run(['node','-e',"global.window={};eval(require('fs').readFileSync('exercicios.js','utf8'));console.log(JSON.stringify(window.EXS))"],capture_output=True,text=True,cwd=R).stdout)
P={}
def poe(p,n):
    f=f'{R}/ex/{n}.webp'
    if os.path.exists(f):P.setdefault(p,{})[n]=base64.b64encode(open(f,'rb').read()).decode()
for x in EX.values():
    g=unicodedata.normalize('NFD',x['g']).encode('ascii','ignore').decode().lower()
    for y,F in((x,'3' if x.get('l')==2 else ''),(x.get('fm'),'3f')):
        if y and F:
            poe('mini'+F,y['i']+'-m')
            for k in range(1,(y.get('f') or 1)+1):poe(g+F,f"{y['i']}-{k}")
for p,d in P.items():json.dump([{'n':n,'d':b} for n,b in d.items()],open(f'{PK}/{p}.json','w'));print(p,len(d))
