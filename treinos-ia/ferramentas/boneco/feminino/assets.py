# versão feminina do boneco: mesma saída de ferramentas/boneco/assets.py. A roupa fica como na imagem; o músculo acende por cima dela
import numpy as np,cv2
K=2;rg=np.random.default_rng(7);Y0=93
C={'f':(-58,93),'c':(250,93),'fp':(591,93),'cp':(901,93)}
def mv(d,dx,dy=0):return{k:(e+dx,[' '.join('%g,%g'%(float(q.split(',')[0])+dx,float(q.split(',')[1])+dy) for q in p.split()) for p in l]) for k,(e,l) in d.items()}
def me(d,dx,dy=0):return{k:[(a+dx,b+dy,c+dx,e+dy) for a,b,c,e in l] for k,l in d.items()}
# tronco de frente, tronco de costas, pernas de frente e de costas (pernas medidas nas figuras de short)
TF={'Peito':(171,['170,318 155,308 130,302 112,306 98,320 88,340 85,362 90,380 108,390 135,394 158,388 170,374']),
'Ombros':(184,['104,292 88,292 70,298 56,311 45,330 42,355 45,370 57,374 71,362 81,348 85,330 98,309 112,297']),
'Bíceps':(184,['55,379 70,365 78,370 82,385 78,400 66,421 50,437 38,431 34,415 42,396']),
'Tríceps':(184,['40,365 29,382 17,405 10,428 15,434 26,424 33,402 43,381']),
'Antebraço':(184,['5,441 4,458 19,490 39,520 58,544 64,528 72,520 60,497 52,470 44,452 34,443 16,436']),
'Abdômen':(172,['171,442 150,440 132,444 130,460 137,475 139,497 140,515 147,527 171,529']),
'Trapézio':(180,['143,273 128,283 108,292 122,296 141,294'])}
TC={'Costas':(493,['411,405 430,409 455,399 474,385 489,410 491,445 482,475 462,488 440,478 431,462 426,445 415,425','410,366 420,357 438,343 455,331 470,333 479,350 478,370 465,388 445,400 425,403 411,397 409,380']),
'Trapézio':(492.5,['491,272 470,277 448,288 422,300 440,308 460,320 474,342 482,372 491,402']),
'Ombros':(493,['418,302 400,302 384,311 371,328 365,350 367,369 378,362 395,358 415,352 430,338 436,322 430,308']),
'Tríceps':(493.5,['369,377 384,365 398,365 407,378 406,398 398,420 384,440 370,452 352,457 342,451 344,430 350,405 357,388']),
'Antebraço':(493.5,['335,472 348,500 368,525 386,544 397,538 405,524 395,505 390,480 376,465 356,468'])}
PF={'Quadríceps':(833.5,['729,613 721,635 715,665 714,695 717,725 725,745 733,757 742,759 750,747 753,728 748,705 742,680 738,650 735,626','739,623 760,632 782,642 790,655 786,675 775,700 762,722 754,730 749,705 743,680 740,650','777,703 790,712 798,735 799,760 794,780 785,794 773,798 762,789 756,770 755,745 763,725']),
'Panturrilha':(839,['716,832 705,850 701,875 702,900 706,925 712,905 716,880 719,855','765,850 773,862 776,880 773,900 765,918 757,929 752,915 757,890 763,870'])}
PC={'Glúteos':(1144,['1138,566 1122,560 1103,565 1084,578 1066,597 1055,618 1052,638 1060,653 1080,662 1104,665 1125,662 1137,650 1141,622 1141,590','1086,551 1066,556 1052,570 1045,589 1050,602 1062,594 1078,577 1094,562 1100,553']),
'Posterior':(1146,['1046,669 1035,690 1033,720 1039,748 1049,772 1057,790 1066,795 1076,780 1080,745 1081,705 1076,673 1060,665','1084,673 1086,705 1085,745 1081,785 1090,799 1102,795 1111,775 1119,745 1129,712 1135,685 1126,671 1105,669']),
'Panturrilha':(1157,['1060,829 1047,846 1038,872 1036,898 1041,925 1054,940 1068,932 1075,940 1090,934 1101,915 1106,890 1103,865 1093,841 1078,862'])}
EF={'Peito':[(88,362,168,335)],'Ombros':[(100,294,48,370)],'Bíceps':[(74,368,42,434)],'Tríceps':[(38,370,14,432)],'Antebraço':[(28,440,66,536)],'Abdômen':[(150,441,150,529)],'Trapézio':[(142,276,112,292)]}
EC={'Costas':[(415,410,485,480),(411,384,476,346)],'Trapézio':[(478,276,489,400)],'Ombros':[(432,318,370,364)],'Tríceps':[(396,368,350,454)],'Antebraço':[(356,470,400,536)]}
QF={'Quadríceps':[(731,614,733,756),(756,632,755,729),(786,708,768,797)],'Panturrilha':[(714,836,704,922),(767,852,756,928)]}
QC={'Glúteos':[(1138,572,1056,650),(1092,554,1048,598)],'Posterior':[(1058,666,1062,794),(1112,670,1090,798)],'Panturrilha':[(1070,832,1064,938)]}
P={'f':{**TF,**mv(PF,-644)},'c':{**TC,**mv(PC,-650),'Panturrilha':(497.5,['398,835 381,855 372,885 374,915 386,940 398,946 410,938 420,944 431,925 440,895 439,865 427,842 412,870'])},'fp':{**mv(TF,650),**PF},'cp':{**mv(TC,645.5,1),**PC}}
E={'f':{**EF,**me(QF,-644)},'c':{**EC,**me(QC,-650)},'fp':{**me(EF,650),**QF},'cp':{**me(EC,645.5,1),**QC}}
CAB='207,240 204,280 200,310 202,335 210,350 214,375 219,400 221,430 224,450 236,470 243,492 258,495 272,480 284,450 289,420 290,395 288,365 284,340 278,310 275,280 270,240'
g=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def suave(p,sh):
    a=p;n=len(a);o=[]
    for i in range(n):
        p0,p1,p2,p3=a[i-1],a[i],a[(i+1)%n],a[(i+2)%n]
        for t in np.linspace(0,1,12,False):o.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    m=np.zeros(sh,np.uint8);cv2.fillPoly(m,[np.int32(np.round(np.array(o)*16))],255,cv2.LINE_AA,4);return m
A_=lambda p:np.array([[float(z) for z in t.split(',')] for t in p.split()])
info={}
for v in('f','c','fp','cp'):
    x0,y0=C[v];dx={'f':0,'c':0,'fp':650,'cp':645}[v];im=cv2.imread(f's-{v}.png');h,w=im.shape[:2];G=np.clip(cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4),0,255).astype(np.float32);sh=G.shape[:2]
    br=np.uint8(G.min(2)>222);n,l,st,_=cv2.connectedComponentsWithStats(br,connectivity=4);fora=np.zeros(sh,bool)
    for i in range(1,n):
        x,y,a,b,ar=st[i];cx,cy=x+a/2,y+b/2;borda=x==0 or y==0 or x+a==sh[1]
        tenis=cy>1790
        X,Y=cx/K+x0-dx,cy/K+y0;rosto=v[0]=='f' and 155<X<238 and 160<Y<248;vir=v[-1]=='p' and 628<Y<672 and abs(X-(181 if v[0]=='f' else 499))<9;cabelo=((X<149 and Y<232) or (X>262 and Y<500) or (X>236 and 440<Y<500)) if v[0]=='f' else ((X<442 and Y<275) or (X>545 and Y<303))
        if borda or(not tenis and not rosto and(ar>1500 or ar>30 and cabelo or ar>12 and vir)):fora|=l==i
    # contorno preto: a mistura com o branco vira transparência
    d=cv2.distanceTransform(np.uint8(~fora),cv2.DIST_L2,5);al=np.where(fora,0,1).astype(np.float32);per=(d<7)
    a=np.clip(1-(G.min(2)-18)/(236-18),0,1);cor=np.where((G.max(2)-G.min(2)<40),a,1);al=np.where(per&~fora,np.minimum(al,cor),al);al[fora]=0
    un=np.clip((G-(1-al[...,None])*250)/np.maximum(al[...,None],.05),0,255);G=np.where(per[...,None],un,G)
    # sobra clara na borda vira a cor de dentro; no cabelo, some
    den=np.float32(d>6);cor2=g(G*den[...,None],5)/np.maximum(g(den,5),1e-3)[...,None];cl=(d<6.5)&~fora&(G.min(2)>cor2.min(2)+22)
    kk=g(np.float32(cl),.8)[...,None];G=G*(1-kk)+cor2*.62*kk
    G=np.clip(G+.35*(G-g(G,1.6)),0,255)
    # preto do cabelo e da blusa mais claro, para aparecer no fundo escuro, e uma luz fina no contorno
    L=G.max(2,keepdims=True)/255;G=G+np.array([34,29,28])*np.clip(1-L*2.2,0,1)
    dd=cv2.distanceTransform(np.uint8(al>.5),cv2.DIST_L2,5);r=np.exp(-((dd-2.5)/3.2)**2)[...,None]*(al>.05)[...,None];G=np.clip(G+r*np.array([64,56,54]),0,255)
    S=np.zeros(sh,np.float32);F=np.full(sh,.5,np.float32);ru=rg.random(sh).astype(np.float32)
    cab=g(suave((A_(CAB)+[dx,0]-[x0,y0])*K,sh).astype(np.float32)/255,1.5) if v[0]=='f' else 0
    for nome,(ex,pl) in P[v].items():
        Mm=np.zeros(sh,np.float32)
        for p,e in zip(pl,E[v][nome]):
            for esp in(0,1):
                A=A_(p).copy();e2=list(e)
                if esp:A[:,0]=2*ex-A[:,0];e2[0]=2*ex-e[0];e2[2]=2*ex-e[2]
                mm=suave((A-[x0,y0])*K,sh);o=(np.array(e2[:2])-[x0,y0])*K;q=(np.array(e2[2:])-[x0,y0])*K-o;Lq=np.hypot(*q);q=q/Lq;yy,xx=np.mgrid[:sh[0],:sh[1]];ss=np.clip(((xx-o[0])*q[0]+(yy-o[1])*q[1])/Lq,0,1).astype(np.float32)
                bx,by,bw,bh=cv2.boundingRect(mm);B=(slice(max(0,by-40),by+bh+40),slice(max(0,bx-40),bx+bw+40))
                def fio(n,c):
                    kk=np.zeros((c,c),np.float32);z=c//2;cv2.line(kk,(int(round(z-q[0]*z)),int(round(z-q[1]*z))),(int(round(z+q[0]*z)),int(round(z+q[1]*z))),1,1);r=cv2.filter2D(n[B],-1,kk/kk.sum());i=mm[B]>0;return np.clip(.5+(r-r[i].mean())/(r[i].std()*4.4),0,1)
                fi=.5*fio(g(ru,.9),45)+.5*fio(g(ru,2.4),81);z=cv2.dilate(mm[B],np.ones((13,13)))>0;
                if nome=='Glúteos':
                    # volume do músculo: quente no meio, apagando na borda, para a luz sair de dentro e não do tecido
                    q2=cv2.distanceTransform(np.uint8(mm[B]>127),cv2.DIST_L2,5);bo=np.sqrt(np.clip(1-(1-np.clip(q2/(q2.max()*.92),0,1))**2,0,1));bo=g(bo.astype(np.float32),3);fi=np.clip(fi*(.30+.80*bo),0,1);mm=mm.copy();mm[B]=np.uint8(np.clip(bo*1.5,0,1)*mm[B])
                S[B][z]=ss[B][z];F[B][z]=fi[z];Mm=np.maximum(Mm,g(mm.astype(np.float32)/255,2))
        Mm*=al*(1-cab);cv2.imwrite(f'{v}-{nome}.png',np.uint8(np.dstack([np.zeros(sh),g(Mm,26),Mm])*255)[::2,::2])
    cv2.imwrite(v+'-corpo.png',np.uint8(np.dstack([np.clip(G,0,255),al*255])));cv2.imwrite(v+'-campo.png',np.uint8(np.dstack([g(al,10)*255,F*255,g(S,2)*255])));info[v]=sh
print(info)
