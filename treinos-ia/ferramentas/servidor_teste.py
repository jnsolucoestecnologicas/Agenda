# banco e contas de mentira, só para testar: http://localhost:8123/#abc
import http.server,json,os,re,time,urllib.parse as U
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));USERS={};ROWS={}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def j(s,c,o=None):
        b=json.dumps(o).encode() if o is not None else b'';s.send_response(c);s.send_header('Content-Type','application/json');s.send_header('Content-Length',str(len(b)));s.end_headers();s.wfile.write(b)
    def uid(s): return s.headers.get('Authorization','').replace('Bearer t-','')
    def ses(s,e): u=USERS[e];return{'access_token':'t-'+u['id'],'refresh_token':'r','expires_in':3600,'user':{'id':u['id'],'email':e,'user_metadata':{'nome':u['nome']}}}
    def do_GET(s):
        p=U.urlparse(s.path);q=U.parse_qs(p.query)
        if p.path=='/config.js':
            b=b"window.CARGA={url:location.origin,chave:'k',codigo:true,email:false}";s.send_response(200);s.send_header('Content-Type','text/javascript');s.end_headers();s.wfile.write(b);return
        if p.path=='/rest/v1/registros':
            r=sorted([x for (u,_,_),x in ROWS.items() if u==s.uid()],key=lambda x:x['atualizado'])
            if 'atualizado' in q: r=[x for x in r if x['atualizado']>=q['atualizado'][0][4:].replace('Z','000')]
            o=int(q['offset'][0]);return s.j(200,r[o:o+500])
        return super().do_GET()
    def do_PUT(s):
        b=json.loads(s.rfile.read(int(s.headers.get('Content-Length',0))) or b'{}');u=next((u for u in USERS.values() if u['id']==s.uid()),None)
        if s.path=='/auth/v1/user' and u and u['pw']==b['password']: return s.j(422,{'error_code':'same_password'})
        if s.path=='/auth/v1/user' and u: u['pw']=b['password'];return s.j(200,{})
        return s.j(401,{})
    def do_POST(s):
        b=json.loads(s.rfile.read(int(s.headers.get('Content-Length',0))) or b'{}');p=s.path.split('?')[0]
        if p=='/functions/v1/criar-conta':
            if b['email'] in USERS: return s.j(422,{'error_code':'email_exists'})
            USERS[b['email']]={'id':f'u{len(USERS)+1}','pw':b['password'],'nome':b['nome']};return s.j(200,{'ok':True})
        if p=='/functions/v1/recuperar':
            if b['acao']=='gerar':
                u=next((u for u in USERS.values() if u['id']==s.uid()),None)
                if not u: return s.j(401,{'error_code':'sem_sessao'})
                u['cod']='ABCD2345EFG%d'%(2+len(u.get('cods',[]))%8);u.setdefault('cods',[]).append(1);return s.j(200,{'codigo':u['cod']})
            u=USERS.get(b['email']);c=re.sub('[^A-Z0-9]','',b['codigo'].upper())
            if not u or not u.get('cod') or u['cod']!=c: return s.j(400,{'error_code':'codigo_invalido'})
            u['pw']=b['password'];u['cod']=None;return s.j(200,{'ok':True})
        if p=='/auth/v1/recover':
            if b['email'] in USERS: USERS[b['email']]['tok']='123456'
            return s.j(200,{})
        if p=='/auth/v1/verify':
            u=USERS.get(b['email'])
            if not u or not u.get('tok') or u['tok']!=b['token']: return s.j(403,{'error_code':'otp_expired'})
            u['tok']=None;return s.j(200,s.ses(b['email']))
        if p=='/auth/v1/token':
            u=USERS.get(b.get('email'))
            return s.j(200,s.ses(b['email'])) if u and u['pw']==b['password'] else s.j(400,{'error_code':'invalid_credentials'})
        if p=='/rest/v1/registros':
            for x in b: x['atualizado']=time.strftime('%Y-%m-%dT%H:%M:%S',time.gmtime())+f'.{time.time_ns()%10**9//1000:06d}+00:00';ROWS[(s.uid(),x['tipo'],x['id'])]=x
            return s.j(201)
        if p=='/rest/v1/rpc/excluir_conta':
            for k in [k for k in ROWS if k[0]==s.uid()]: del ROWS[k]
            return s.j(204)
        return s.j(204)
http.server.ThreadingHTTPServer(('127.0.0.1',8123),H).serve_forever()
