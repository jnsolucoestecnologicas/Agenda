# uso: lanca.sh "mensagem" "Nome1" "Nome2"... (depois do incluir_imagem.py): sobe versão, testa e publica no GitHub
set -e
cd "$(dirname "$0")/.."; M="$1"; shift
v=$(grep -o "treinos-[0-9]*" sw.js | head -1 | cut -d- -f2); n=$((v+1))
sed -i "s/?v=$v/?v=$n/g" index.html sw.js; sed -i "s/treinos-$v/treinos-$n/" sw.js; node --check exercicios.js; node --check app.js
python3 - "$@" <<'P'
import re,sys
f='ferramentas/teste_imagens.py';s=open(f).read()
s=re.sub(r"N=\"\[.*?\]\.map","N=\"["+','.join("'%s'"%x for x in sys.argv[1:])+"].map",s)
s=re.sub(r"T\.infoDlg\('[^']*','[^']*','[^']*'\)","T.infoDlg('%s','Peito','x')"%sys.argv[1],s)
open(f,'w').write(s)
P
python3 ferramentas/teste_imagens.py 2>&1 | grep "^masc\|^fem\|ERR\|Error"
git add -A . && git -c user.name="J&N (Claude)" -c user.email=noreply@anthropic.com commit -qm "Treinos IA v$n: $M" && git push -q origin HEAD:main 2>/dev/null; git fetch -q 2>/dev/null; echo "v$n"; git status -sb|head -2
