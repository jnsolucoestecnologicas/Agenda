import os as _o
R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));PK=_o.environ.get('PACOTES','/tmp/pacotes');_o.makedirs(PK,exist_ok=True)
from playwright.sync_api import sync_playwright
import subprocess,time
sv=subprocess.Popen(['python3',R+'/ferramentas/servidor_teste.py']);time.sleep(1)
J=open(R+'/app.js').read();k=J.rfind('}');J=J[:k]+';window.T={get D(){return D},days,act,mkEx,V:()=>V};'+J[k:]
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
    q="n=>[T.days().map(d=>d.ex.filter(e=>e.n==n).map(e=>d.n+'='+e.rest)).flat(),T.act()?.ex.filter(e=>e.n==n).map(e=>e.rest)]"
    outros="n=>JSON.stringify(T.days().map(d=>d.ex.filter(e=>e.n!=n)))"
    g.locator('[data-a=begin],[data-a=live]').first.click();g.wait_for_timeout(800)
    n=g.evaluate("T.act().ex[T.V().i].n");o=g.evaluate(outros,n);print(n,g.evaluate(q,n))
    g.locator('[data-a=mDesc]:visible').first.click();g.wait_for_timeout(400)
    g.click('#dl [data-a=xDs][data-v="120"]');g.click('#dl [data-a=xD][data-d="1"]');g.wait_for_timeout(200)
    g.screenshot(path='/tmp/s20.png');print('depois',g.evaluate(q,n),'outros iguais',o==g.evaluate(outros,n),'novo',g.evaluate("n=>T.mkEx(n).rest",n))
    g.wait_for_timeout(500);g.reload();g.wait_for_timeout(2500);print('reabriu',g.evaluate(q,n))
    b.close()
finally: sv.kill()
