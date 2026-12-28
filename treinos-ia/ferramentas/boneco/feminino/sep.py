# separa as quatro figuras da imagem e refaz o braço esquerdo das costas, encoberto pela figura da frente, espelhando o direito
import numpy as np,cv2
U='original.png';I=cv2.imread(U);H,W=I.shape[:2]
def lim(p):
    a=np.array([[float(z) for z in t.split(',')] for t in p.split()]);return np.interp(np.arange(H),a[:,1],a[:,0])
# linhas de corte entre as figuras (x para cada y)
L1f=lim('350,92 350,385 349,400 350.5,406 353,413 357,423 362,434 364.5,443 368,453 369.5,461 366,469 358,481 351,491 345.5,501 346,515 346,1010 354,1040 356,1070 362.4,1100 363,1130')
L2=lim('651,92 652,440 652,452 654,462 654,468 653,472 655,500 655,1130')
L3f=lim('995,92 995,398 996.5,406 1000,416 1005,428 1009,438 1010.5,447 1015,457 1016,463 1012,470 1004,481 997,491 992,502 992,515 992,1010 1010,1040 1014,1070 1022.5,1100 1023,1130')
x=np.arange(W)[None]
def corta(a,b):
    o=I.astype(np.float32).copy();m=(x>=(a[:,None] if a is not None else -1))&(x<=(b[:,None] if b is not None else W));o[~m]=254;return o
def braco(im,E,D,cx):
    # E: pontos do lado esquerdo; D: os mesmos no direito
    E,D=np.float64(E),np.float64(D);A=np.c_[E,np.ones(len(E))];M=np.linalg.lstsq(A,D,rcond=None)[0].T
    fo=I.astype(np.float32).copy()
    if E[0][0]<900:fo[x>L2[:,None]]=254
    e=cv2.warpAffine(fo,M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_CONSTANT,borderValue=(254,254,254))
    print('erro',np.abs(A@M.T-D).max().round(1));y=np.arange(H)[:,None].astype(np.float32);xs=x.astype(np.float32)
    lx=np.interp(np.arange(H),[385,400,425,460,500,530],[E[1][0]-6,E[1][0]-6,E[1][0]-8,E[2][0]+12,E[2][0]+18,E[3][0]-4])[:,None]
    w=np.clip((y-384)/10,0,1)*np.clip((526-y)/12,0,1)*np.clip((lx-xs)/5+.5,0,1);w=w[...,None];return im*(1-w)+np.clip(e,0,255)*w
f=corta(None,L1f);fp=corta(L2+.5,L3f)
c=braco(corta(np.maximum(L1f,0),L2),[(366,373),(409,397),(373,463),(395,524),(374,543)],[(620,367),(577,394),(611,460),(577,524),(602,541)],0)
cp=braco(corta(L3f,None),[(1011,373),(1055,400),(1021,463),(1046,524),(1028,547)],[(1274,367),(1229,395),(1268,460),(1236,527),(1254,550)],0)
C={'f':-58,'c':250,'fp':591,'cp':901}
for n,o in dict(f=f,c=c,fp=fp,cp=cp).items():
    p=cv2.copyMakeBorder(np.uint8(np.clip(o,0,255)),0,0,60,120,cv2.BORDER_CONSTANT,value=(254,254,254));x0=C[n]+60;cv2.imwrite('s-'+n+'.png',p[93:1149,x0:x0+485])
