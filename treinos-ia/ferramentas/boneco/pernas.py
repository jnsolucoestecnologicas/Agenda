# troca o short comprido por sunga e desenha a coxa: cada músculo vira um volume, iluminado e pintado com as cores da pele do próprio boneco
import numpy as np,cv2
from assets import suave,g,K
A=lambda s:np.array([[float(z) for z in t.split(',')] for t in s.split()])
V={'f':dict(eixo=428,coxa='338,486 328,512 317,548 309,585 305,618 304,645 305.5,665 309,682 316,700 395,700 404,660 412,625 420,595 427,574 427,520 400,480',
 m=dict(VL='330,512 318,548 310,586 305,622 303,650 307,672 315,690 321,699 334,686 342,672 343,640 340,600 337,560 337,528',
 RF='338,500 352,512 366,532 376,558 381,592 377,626 365,650 351,664 344,672 344,640 341,600 338,560',
 VM='383,582 392,615 398,648 396,680 388,702 368,713 355,706 347,690 345,675 353,665 367,653 378,630 382,604',
 AD='356,508 384,532 408,556 427,578 420,602 412,630 404,656 399,648 393,614 384,580 372,545'),
 sunga='345,440 512,440 520,474 528,500 522,512 500,528 474,552 452,576 440,585 416,585 404,576 382,552 356,528 334,512 328,500 338,474',ate=678),
'c':dict(eixo=1025.5,coxa='930,490 918,520 907,555 901,595 899.5,622 901,645 904,665 907,685 912,702 985,702 994,680 1003,648 1012,615 1020,588 1025,572 1025,520 990,480',
 m=dict(BF='914,528 904,565 899,600 897,632 899,660 904,682 914,702 929,702 937,682 942,645 944,605 941,565 934,540',
 ST='943,560 947,602 945,645 940,680 941,694 950,707 960,720 973,714 986,699 994,678 1000,646 998,606 988,572 966,560',
 AM='990,566 1000,604 1002,645 1010,615 1019,588 1024,570'),
 sunga='945,428 1110,428 1118,462 1128,492 1135,522 1134,534 1118,546 1094,556 1062,566 1036,576 1015,576 990,566 958,556 934,546 918,534 917,522 926,492 936,462',ate=674)}
def cores(G,al):
    # paleta: claridade -> cor da pele, tirada das pernas do desenho
    q=G[1330:1800][al[1330:1800]>.98].astype(np.float32);l=q@np.array([.1,.6,.3],np.float32);sk=q[:,2]>q[:,1]*1.15;q,l=q[sk],l[sk]
    t=np.zeros((256,3),np.float32);b=np.clip(l.astype(int),0,255)
    c=np.array([q[b==i].mean(0) if (b==i).sum()>40 else [np.nan]*3 for i in range(256)]);i=np.where(~np.isnan(c[:,0]))[0]
    for k in range(3):t[:,k]=np.interp(np.arange(256),i,g(c[i,k:k+1].astype(np.float32),3)[:,0])
    return t,np.percentile(l,[4,50,95])
def refaz(v,G,al,org):
    d=V[v];o=np.array(org);sh=al.shape;T,(p5,p50,p95)=cores(G,al);ex=(d['eixo']-o[0])*K;pol=lambda s:suave((A(s)-o)*K,sh)
    Hc=pol(d['coxa']);dt=cv2.distanceTransform(np.uint8(Hc>127),cv2.DIST_L2,5);R=dt[600*K:601*K].max() or 1
    alto=np.sqrt(np.clip(1-(1-np.clip(dt/R,0,1))**2,0,1))*70;sul=np.zeros(sh,np.float32);un=np.zeros(sh,np.float32);rg=np.random.default_rng(5)
    for n,s in d['m'].items():
        m=pol(s);x=cv2.distanceTransform(np.uint8(m>127),cv2.DIST_L2,5);r=x.max();b=np.sqrt(np.clip(1-(1-np.clip(x/r,0,1))**2,0,1));alto+=b*r*.78;un=np.maximum(un,np.float32(m)/255);sul=np.maximum(sul,np.exp(-((x-1.2)/2.6)**2)*(x>0))
    alto=g(alto.astype(np.float32),3.2);gy,gx=np.gradient(alto);nz=1/np.sqrt(gx*gx+gy*gy+1);nx,ny=-gx*nz,-gy*nz
    L=np.array([-.22,-.50,.84]);dif=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1);h=np.array([-.12,-.28,.95]);esp=np.clip(nx*h[0]+ny*h[1]+nz*h[2],0,1)**26
    yy=np.arange(sh[0])[:,None]/K+o[1]
    ru=rg.random(sh).astype(np.float32);k=np.zeros((61,61),np.float32);cv2.line(k,(27,0),(33,60),1,1);f=cv2.filter2D(g(ru,1.0),-1,k/k.sum());f=(f-f.mean())/f.std()
    l=p5+(p50-p5)*1.30*np.clip((dif-.30)/.55,0,1)+(p95-p50)*.95*esp+f*2.2-26*g(sul,1.5)-46*g(1-un,1.6)*(dt>10)*np.clip(1.25-dt/R*.4,0,1)
    # sombra da sunga
    S=pol(d['sunga']);S=np.maximum(S,S[:,::-1]*0);so=g(np.float32(S)/255,9);so=np.roll(so,7,0);l=l-34*np.clip(so*1.5,0,1)
    l=np.clip(l,8,250);i0=np.floor(l).astype(int);fr=(l-i0)[...,None];C=T[i0]*(1-fr)+T[np.minimum(i0+1,255)]*fr
    a=g(np.float32(Hc),1.0)/255
    def esp_h(M):  # espelha no eixo do boneco
        W=sh[1];mp=np.float32([[-1,0,2*ex],[0,1,0]]);return cv2.warpAffine(M,mp,(W,sh[0]),flags=cv2.INTER_LINEAR)
    a2=esp_h(a);C2=esp_h(C.astype(np.float32));mt=(np.arange(sh[1])<ex)[None];a=np.where(mt,a,a2);C=np.where(mt[...,None],C,C2)
    # só no lugar do short; a perna de baixo continua a do desenho
    fim=np.clip((d['ate']-yy)/20,0,1);tec=(G[...,2]<G[...,1]*1.12)|(G.max(2)<70);verm=(G[...,2]>150)&(G[...,1]<90)
    y0=430;cima=(yy>y0);w=np.clip(fim,0,1)*cima
    O=G.copy();N=al.copy();Sf=g(np.float32(S),1.0)/255
    a_low=al*(~((tec|verm)&(yy>560)&(yy<660)))
    corpo=C*w[...,None]+G*(1-w[...,None]);na=np.where(yy>y0,np.where(yy<d['ate'],np.where(yy<662,a,np.minimum(a*w+al*(1-w),1)),al),al)
    short=(yy>y0)&(yy<(600))
    Sg=Sf*al*(yy>y0)
    # braços e mãos ficam: tudo que é longe do short
    xx=np.arange(sh[1])[None]/K+o[0];meio=(np.abs(xx-d['eixo'])<137+np.clip((yy-600)/60,0,1)*6)&(yy>y0)&(yy<d['ate'])&~((yy<470)&(np.abs(xx-d['eixo'])>90))
    cz=G.astype(np.float32).copy();vr=g(np.float32(verm),1.5)[...,None]
    barra=np.exp(-((cv2.distanceTransform(np.uint8(S>127),cv2.DIST_L2,5)-5)/3.0)**2)*(yy>505 if v=='f' else yy>525)
    cz=cz*(1-.45*barra[...,None])
    pe=corpo*(1-Sg[...,None])+cz*Sg[...,None];O=np.where(meio[...,None],pe,G);al2=np.where(meio,np.maximum(na*np.clip((yy-(497 if v=='f' else 511))/9,0,1),Sg),al)
    top=(yy>y0)&(yy<486)&meio;pel=(G[...,2]>G[...,1]*1.15)&(G.max(2)>80)&~verm&(yy<465);O=np.where((top&pel)[...,None],G,O);al2=np.where(top&pel,al,al2)
    cima=yy<(462 if v=='f' else 452);O=np.where(cima[...,None],G,O);al2=np.where(cima,al,al2);return np.clip(O,0,255),np.float32(al2)
