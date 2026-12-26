import os as _o
R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));PK=_o.environ.get('PACOTES','/tmp/pacotes');_o.makedirs(PK,exist_ok=True)
from playwright.sync_api import sync_playwright
import subprocess,time
sv=subprocess.Popen(['python3',R+'/ferramentas/servidor_teste.py']);time.sleep(1)
J=open(R+'/app.js').read();k=J.rfind('}');J=J[:k]+';window.T={fig,thumb,infoDlg,go,prf};'+J[k:]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':390,'height':844},service_workers='block').new_page();g.set_default_timeout(8000);g.on('pageerror',lambda e:print('ERR',e))
    g.route('**/app.js*',lambda r:r.fulfill(body=J,content_type='text/javascript'))
    g.goto('http://localhost:8123/#abc');g.wait_for_timeout(800)
    if g.locator('[data-a=conta][data-v=novo]').count():
        g.click('[data-a=conta][data-v=novo]');g.fill('#cn','Teste');g.fill('#ce','teste%d@teste.com'%time.time_ns());g.fill('#cs','teste-12345');g.click('.sx[data-v=m]');g.click('#cb');g.wait_for_selector('.ini',state='detached');g.wait_for_timeout(700)
        if g.locator('#dl [data-a=close].pri').count(): g.click('#dl [data-a=close].pri')
    for a in['obOk']:
        if g.locator(f'[data-a={a}]').count(): g.click(f'[data-a={a}]');g.wait_for_timeout(400)
    g.wait_for_timeout(3000)
    N="['Panturrilha sentado'].map(n=>(T.fig({n})+T.thumb({n})).match(/ex\\/[^\"]+/g).join(' '))"
    print('masc',g.evaluate(N))
    g.evaluate("T.go('conf')") if False else None
    g.evaluate("T.prf({corpo:'f'})");print('fem',g.evaluate(N))
    g.evaluate("T.infoDlg('Panturrilha sentado','Peito','x')");g.wait_for_timeout(1500);g.screenshot(path='/tmp/s21.png')
    g.reload();g.wait_for_timeout(2500);print('reabriu',g.evaluate(N))
    b.close()
finally: sv.kill()
