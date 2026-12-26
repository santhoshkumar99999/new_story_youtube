from ink import *
FX=read(ROOT/'assets/effects/library.json')
def emit(p,item,t):
    key=item['name'];q={**FX[key],**item};u=(t-q['start'])/q['duration']
    if not 0<=u<=1:return
    x,y=q.get('x',800),q.get('y',480);f=q['color'];r=q['size'];a=q['opacity']*q['intensity'];n=q['count'];rng=random.Random(70)
    p.push(x,y,1,90+q['direction'])
    for i in range(n):
        v=(u*q['speed']/165+i/n)%1
        X=rng.uniform(-1,1)*q.get('spread',100)+12*sin(t+i)
        H=-v*165;alpha=a*sin(pi*v)
        if q['type']=='halo':p.glow(0,H*.1,r*(1+.06*sin(t*4)),f,a*(.7+.3*sin(u*pi)))
        elif q['type']=='ring':p.e(0,0,v*r,v*r*(.5 if key=='portal' else 1),None,f,3,alpha)
        elif q['type']=='cloud':p.glow(X,H,r,f,alpha)
        elif q['type']=='streak':p.l(X,H,X+(18*sin(i+t*30) if key=='lightning' else 0),H+31,f,r,alpha)
        else:
            H=-v*q['speed']
            if key=='gold':p.glow(X,H,r*5,f,alpha*.5)
            p.e(X,H,r*rng.uniform(.28,.9),r*1.2,f,a=alpha)
    p.pop()

