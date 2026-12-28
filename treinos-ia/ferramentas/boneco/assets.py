import numpy as np,cv2
K=2;U='original.webp';rg=np.random.default_rng(7)
IM=cv2.imread(U);C={'f':(185,0,670,1056),'c':(778,0,1264,1056)}
# contorno dos tênis (a sombra do chão impede o recorte automático)
TE={'f':(220,0,['246,60 226,72 213,90 210,128 190,138 170,150 170,170 185,180 172,215 155,262 118,292 95,325 88,355 76,378 77,408 105,420 170,425 270,424 318,416 331,404 332,391 380,388 418,378 425,350 418,318 409,290 403,250 398,185 388,130 376,118 378,60','1010,60 1013,118 1000,125 990,170 976,215 974,285 960,318 955,355 963,380 1010,389 1060,392 1064,412 1110,424 1220,426 1300,420 1316,405 1316,375 1304,345 1296,315 1270,285 1245,268 1225,225 1212,190 1220,175 1212,150 1180,135 1172,100 1160,78 1140,66 1140,60']),
'c':(820,510,['232,570 222,602 202,618 192,650 180,652 175,680 183,690 165,738 135,775 106,808 100,842 88,860 92,888 130,898 186,900 192,920 230,930 330,931 400,925 411,900 408,865 398,830 400,780 393,720 392,670 380,645 370,640 374,570','1012,570 1013,645 998,665 990,700 994,780 996,830 984,865 978,900 986,924 1040,931 1150,931 1196,922 1206,903 1255,898 1284,885 1286,855 1272,835 1270,805 1245,770 1222,730 1205,688 1212,672 1205,650 1190,630 1175,602 1160,598 1152,570'])}
P={'f':{'Peito':(431,['430,232 424,222 404,216 380,214 362,219 348,232 334,252 325,270 323,278 330,291 343,303 360,311 380,312 402,307 420,300 429,290']),
'Ombros':(428,['338,211 318,209 296,214 277,228 264,248 260,270 265,291 275,302 289,292 305,286 322,279 330,262 341,240 358,223 350,214']),
'Bíceps':(427,['300,289 313,287 322,289 326,300 326,318 319,338 305,360 288,377 272,381 264,374 262,360 268,335 281,310 290,295']),
'Tríceps':(427,['260,292 250,300 241,315 239,332 237,348 246,338 258,322 268,306 266,297']),
'Antebraço':(425.5,['236,352 222,366 216,384 207,405 201,430 200,460 199,488 212,497 232,490 238,476 252,458 270,438 279,415 281,395 287,384 270,386 260,376 256,360 248,349']),
'Abdômen':(431,['429,306 410,305 390,315 381,324 386,338 382,352 387,368 386,384 392,400 390,418 400,444 408,454 429,457']),
'Trapézio':(430,['391,172 372,183 350,196 337,210 360,212 385,212 402,212 397,196']),
'Quadríceps':(428,['345,490 330,520 318,555 309,595 304,632 303,650 307,670 315,690 321,699 334,686 342,674 347,690 355,706 367,713 380,708 391,692 396,668 404,640 414,600 416,575 400,545 378,515 362,494']),
'Panturrilha':(425,['305,762 290,780 283,800 283,825 288,850 293,830 298,800 306,775','366,770 372,790 374,810 370,830 358,848 345,865 350,840 356,815 358,790'])},
'c':{'Costas':(1030,['918,305 940,309 968,301 985,286 999,277 1010,297 1024,316 1028,335 1024,350 1012,367 995,385 980,396 965,388 950,372 935,358 922,345 915,330 916,315','920,266 940,254 958,241 976,231 989,245 998,271 981,288 962,303 940,305 922,299 917,282']),
'Trapézio':(1030,['1028,150 1001,145 992,163 970,180 945,192 926,208 945,212 966,216 980,225 990,240 1000,268 1012,293 1028,322']),
'Ombros':(1025.5,['926,211 905,208 885,212 868,225 858,245 855,268 858,280 872,272 890,266 908,265 930,260 950,248 960,236 966,222 948,214']),
'Tríceps':(1026,['886,268 905,268 914,278 918,302 916,322 906,341 890,354 873,355 868,338 866,318 856,320 844,332 837,330 841,308 852,290 868,277']),
'Antebraço':(1022,['836,358 820,370 808,392 800,415 796,440 795,470 794,492 822,492 830,476 845,455 862,435 872,412 874,392 866,384 850,404 838,408 830,402 833,380']),
'Glúteos':(1028,['1026,472 1000,464 970,468 948,484 938,510 940,535 955,553 980,561 1005,558 1022,545 1026,510']),
'Posterior':(1024,['937,566 1000,570 1018,592 1010,625 1004,652 993,680 985,700 972,716 958,722 948,705 940,692 930,702 915,703 903,680 900,650 903,620 910,590']),
'Panturrilha':(1025,['918,735 902,758 888,782 880,805 884,830 900,845 918,848 932,838 938,842 952,838 965,825 973,806 970,785 964,765 950,745 940,775 930,750'])}}
E={'f':{'Peito':[(326,280,429,250)],'Ombros':[(338,212,276,300)],'Bíceps':[(316,288,266,380)],'Tríceps':[(262,293,238,346)],'Antebraço':[(262,362,214,494)],'Abdômen':[(405,306,405,456)],'Trapézio':[(396,175,340,210)],'Quadríceps':[(368,492,346,708)],'Panturrilha':[(303,765,286,848),(368,772,350,862)]},
'c':{'Costas':[(918,310,1015,385),(918,288,995,255)],'Trapézio':[(1015,150,1024,320)],'Ombros':[(962,226,858,276)],'Tríceps':[(895,268,872,352)],'Antebraço':[(858,390,808,490)],'Glúteos':[(1018,470,942,552)],'Posterior':[(968,566,940,718)],'Panturrilha':[(925,738,918,846)]}}
g=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def suave(p,sh):
    a=p;n=len(a);o=[]
    for i in range(n):
        p0,p1,p2,p3=a[i-1],a[i],a[(i+1)%n],a[(i+2)%n]
        for t in np.linspace(0,1,12,False):o.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    m=np.zeros(sh,np.uint8);cv2.fillPoly(m,[np.int32(np.round(np.array(o)*16))],255,cv2.LINE_AA,4);return m
if __name__=='__main__':
    info={}
    import pernas
    P['fp']={**P['f'],'Quadríceps':(428,[pernas.V['f']['m'][k] for k in('VL','RF','VM')])};E['fp']={**E['f'],'Quadríceps':[(330,512,322,695),(346,505,350,668),(384,585,366,712)]}
    P['cp']={**P['c'],'Posterior':(1025.5,[pernas.V['c']['m'][k] for k in('BF','ST')]),'Glúteos':(1025.5,['1020,476 1000,465 972,466 949,481 936,506 930,527 941,541 962,550 990,558 1010,563 1020,558 1022,520'])};E['cp']={**E['c'],'Posterior':[(936,535,914,700),(970,560,952,716)],'Glúteos':[(1016,470,940,548)]}
    for v in('f','c','fp','cp'):
        x0,y0,x1,y1=C[v[0]];im=IM[y0:y1,x0:x1];h,w=im.shape[:2]
        # recorte: fundo claro e neutro
        L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32);bgc=cv2.medianBlur(im,3);ok=np.zeros((h+2,w+2),np.uint8)
        f=im.astype(np.float32);ref=np.median(f[:900,:8].reshape(-1,3),0);perto=np.uint8((np.abs(g(f,.8)-ref).max(2)<11))
        n,l,st,_=cv2.connectedComponentsWithStats(perto,connectivity=4);bd=set(l[0])|set(l[:,0])|set(l[:,-1])
        big={i for i in range(1,n) if st[i,4]>40};fora=np.isin(l,[i for i in bd|big if i]);m=np.uint8(~fora)*255;m[945:]=0
        n,l,st,_=cv2.connectedComponentsWithStats(m);m=np.uint8(l==1+np.argmax(st[1:,4]))*255
        inv=255-m;n,l,st,_=cv2.connectedComponentsWithStats(inv)
        for i in range(1,n):
            if st[i,1]+st[i,3]<200 or st[i,4]<12:
                if st[i,0]>0 and st[i,1]>0 and st[i,0]+st[i,2]<w:m[l==i]=255
        ox,oy,tp=TE[v[0]];te=np.zeros_like(m)
        for p in tp:cv2.fillPoly(te,[np.int32([[ox+float(q.split(',')[0])/3.4-x0,920+(float(q.split(',')[1])-oy)/3.4-y0] for q in p.split()])],255)
        m[938:]=cv2.dilate(te,np.ones((5,5)))[938:]
        xa,xb=((408,448) if v[0]=='f' else (1004,1046));zz=np.zeros_like(m);zz[560:660,xa-x0:xb-x0]=1;fl=im.astype(int);m[(zz>0)&(fl.min(2)>118)&(fl.max(2)-fl.min(2)<30)]=0
        M=cv2.resize(m,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC);M=np.uint8(g(M.astype(np.float32),2.2)>150)*255
        Mc=cv2.morphologyEx(M,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(21,21)));Mc[1100:1330]=M[1100:1330];Mc[1860:]=M[1860:];M=Mc;M=cv2.erode(M,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)));al=g(M.astype(np.float32),1.1)/255
        G=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4).astype(np.float32);G=np.clip(G+.55*(G-g(G,1.6)),0,255)
        # borda clara vira a cor de dentro do corpo
        den=cv2.erode(M,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))).astype(np.float32)/255;q=den[...,None]
        d=g(G*q,4)/np.maximum(g(den,4),1e-3)[...,None];k=np.clip(1-g(den,1.5),0,1)[...,None];cl=(G.min(2)>d.min(2)+18)[...,None]
        G=np.where(cl,G*(1-k*.85)+d*k*.85,G);sh=al.shape
        if len(v)>1:G,al=pernas.refaz(v[0],G,al,(x0,y0))
        S=np.zeros(sh,np.float32);F=np.full(sh,.5,np.float32);ru=rg.random(sh).astype(np.float32)
        for nome,(ex,pl) in P[v].items():
            Mm=np.zeros(sh,np.float32)
            for p,e in zip(pl,E[v][nome]):
                a=np.array([[float(z) for z in t.split(',')] for t in p.split()])
                for esp in(0,1):
                    A=a.copy();e2=list(e)
                    if esp:A[:,0]=2*ex-A[:,0];e2[0]=2*ex-e[0];e2[2]=2*ex-e[2]
                    mm=suave((A-[x0,y0])*K,sh);o=(np.array(e2[:2])-[x0,y0])*K;dd=(np.array(e2[2:])-[x0,y0])*K-o;L=np.hypot(*dd);dd=dd/L;yy,xx=np.mgrid[:sh[0],:sh[1]];ss=np.clip(((xx-o[0])*dd[0]+(yy-o[1])*dd[1])/L,0,1).astype(np.float32)
                    bx,by,bw,bh=cv2.boundingRect(mm);B=(slice(max(0,by-40),by+bh+40),slice(max(0,bx-40),bx+bw+40))
                    def fio(n,c):
                        kk=np.zeros((c,c),np.float32);z=c//2;cv2.line(kk,(int(round(z-dd[0]*z)),int(round(z-dd[1]*z))),(int(round(z+dd[0]*z)),int(round(z+dd[1]*z))),1,1);r=cv2.filter2D(n[B],-1,kk/kk.sum());i=mm[B]>0;return np.clip(.5+(r-r[i].mean())/(r[i].std()*4.4),0,1)
                    fi=.5*fio(g(ru,.9),45)+.5*fio(g(ru,2.4),81);z=cv2.dilate(mm[B],np.ones((13,13)))>0;S[B][z]=ss[B][z];F[B][z]=fi[z];Mm=np.maximum(Mm,g(mm.astype(np.float32)/255,2))
            Mm*=al;cv2.imwrite(f'{v}-{nome}.png',np.uint8(np.dstack([np.zeros(sh),g(Mm,26),Mm])*255)[::2,::2])
        cv2.imwrite(v+'-corpo.png',np.uint8(np.dstack([np.clip(G,0,255),al*255])));cv2.imwrite(v+'-campo.png',np.uint8(np.dstack([g(al,10)*255,F*255,g(S,2)*255])));info[v]=al.shape
    print(info)
