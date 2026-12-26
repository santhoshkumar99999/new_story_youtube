from ink import *
TRACKS=preset('performance')
SPEC=read(ROOT/'assets/rig_templates/articulation.json')
def smooth(a):
    a=min(1,max(0,a));return a*a*(3-2*a)
def sample(keys,u):
    if isinstance(keys,(int,float)):return keys
    for (a,x),(b,y) in zip(keys,keys[1:]):
        if u<=b:return x+(y-x)*smooth((u-a)/(b-a))
    return keys[-1][1]
def pose(s,u):
    cfg=s.get('performance_keys',{})
    q={**TRACKS.get(s.get('pose'),{}),**cfg}
    a=dict(chin=-5,lid=1,gaze=1,brow=0,weight=0,breath=0,shoulder=0,lift=0,wrist=24,effort=0,swing=0,glint=0,light=0)
    a.update({k:sample(v,u) for k,v in q.items()})
    for k,(lo,hi) in SPEC['limits'].items():a[k]=min(hi,max(lo,a[k]))
    a['lag']=sample(q.get('weight',0),u-.065)-a['weight']
    a['brow']+=1.45*a['effort']
    return a
def solve(a):
    k=a['lift'];sh=a['shoulder']
    X,H=21+6*sh,57-11*sh
    x,y=103+23*sin(k*pi)+6*k,156-175*k
    d=hypot(x-X,y-H)
    if not 3<d<=141:raise ValueError('Unreachable grip')
    theta=math.atan2(y-H,x-X)+math.acos((72**2+d*d-69**2)/(144*d))
    return X,H,X+72*cos(theta),H+72*sin(theta),x,y
def anchors(a):
    X,H,ex,ey,x,y=solve(a)
    ang=math.radians(a['wrist']);x+=a['weight'];y-=a['breath']
    return dict(palm=(x,y),tip=(x+24*cos(ang)+206*sin(ang),y+24*sin(ang)-206*cos(ang)),eye=(a['weight']+15,-a['breath']),feet=SPEC['pivots']['feet'])
def filigree(p,x,y,r,n):
    for i in range(n):
        ang=2*pi*i/n
        p.e(x+r*cos(ang),y+r*sin(ang),.95,.95,'fff4ba',D,.48)
def blade_light(p,t,a):
    g=a['glint'];power=a['light']
    if not power:return
    for i in range(9):
        v=i/8
        if v<=g:p.glow(-3+23*v*v,-34-v*168,41,'ffaf1e',.32*power)
    p.p('M-6 -36 Q-11 -133 23 -204',None,'fff6a0',2.6,power)
    x=-5+27*g*g;y=-32-171*g
    peak=sin(g*pi)**.5+.66*power
    p.glow(x,y,44,'ffd543',.84*peak)
    for j in range(4):
        p.push(x,y,1,45*j+13*t)
        length=(23 if j%2==0 else 11)*peak
        p.poly([(0,-length),(1.6,0),(0,length),(-1.6,0)],'fffada',a=peak);p.pop()
    rng=random.Random(234)
    for j in range(18):
        phase=(t*rng.uniform(.45,.93)+rng.random())%1
        X=rng.uniform(-14,19)+rng.uniform(-24,23)*phase;H=-30-rng.uniform(90,181)*phase
        alpha=power*sin(pi*phase)*smooth((g-.22)*2)
        p.e(X,H,1,2.1,Y,a=alpha);p.glow(X,H,6,'ffbe35',alpha*.6)

