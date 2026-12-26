from ink import *
from lighting_engine import rays
SETS=read(ROOT/'assets/environment_templates/sets.json')
def lamp(p,x,y,s,t):
    p.push(x,y,s)
    p.p('M-34 0 Q0 5 34 0 Q30 14 5 18 L3 62 L24 72 L24 77 L-24 77 L-24 72 L-3 62 L-5 18 Q-30 14 -34 0Z','8e4526',I,2)
    for h,w in [(3,30),(11,19),(22,9),(53,9),(69,18),(74,23)]:p.l(-w,h,w,h,G,2)
    p.l(1,27,1,49,G,2)
    u=sin(11*t+x*.61)*.09+.07*cos(t*17+y)
    p.glow(0,-13,104+u*81,'ff7417',.54);p.glow(0,-12,44,'ffcb31',.72)
    p.push(0,1,1,7*sin(7*t+y+x*.68),1+u)
    p.p('M0 0 Q-16 -4 1 -35 Q1 -29 7 -15 Q13 -5 0 0','ffb221',None)
    p.e(0,-8,4,9,'fffbd5');p.pop();p.pop()
def flag(p,x,y,t,s):
    p.push(x,y,s);p.l(0,-80,0,4,D,3);p.jewel(0,-80,4)
    u=sin(t*3+x)*9
    pts=[(i, -76+sin(i*.08-t*3)*i*.16) for i in range(0,81,4)]
    p.poly(pts+[(42,-59+u),(72,-41+u),(0,-47)],R,D)
    p.l(1,-71,39,-66+u,G,2);p.pop()
def tower(p,x,y,s,t,c):
    p.push(x,y,s)
    flag(p,0,-519,t,1)
    p.p('M-128 -153 Q-115 -356 -23 -459 L23 -459 Q115 -356 128 -153Z','93402d',I,4)
    for i in range(11):
        h=-185-i*25;w=132-5*i-.45*i*i
        p.box(-w,h,w*2,28,'a94b32',I,2)
        for j in range(6):
            u=sin(i*11+j*21)*w*.79
            p.l(u,h+6+j*2,u+9,h+6+j*2.2,'ffcf7b',1,.31)
        for j in range(-int(w//21)+1,int(w//21)):
            p.push(21*j,h);p.p('M-8 23 L-8 12 Q-7 5 0 1 Q7 5 8 12 L8 23Z',c,G,1);p.e(0,14,2,5,G);p.pop()
        p.box(-w-5,h-4,w*2+10,6,c,I);p.l(-w-4,h-4,w+4,h-4,G,2)
    for j in range(-5,6):p.e(7*j,-461,6,13,G,D)
    p.p('M-29 -474 Q-24 -482 -11 -486 Q-23 -500 0 -519 Q23 -500 11 -486 Q24 -482 29 -474Z',G,D,2)
    p.l(-22,-477,22,-477,Y,3)
    p.box(-184,-162,368,162,c,I,4)
    for j in [-160,-104,104,160]:
        p.box(j-15,-146,30,140,'a44931',I)
        for u in [-10,-6,6,10]:p.l(j+u,-131,j+u,-22,G,1)
        for v in [-145,-136,-118,-39,-22,-12]:p.box(j-20,v,40,6,G,I)
        p.jewel(j,-83,11)
    p.p('M-70 0 L-70 -95 Q-69 -128 0 -162 Q69 -128 70 -95 L70 0Z',I,G,5)
    p.glow(0,-33,154,'ff8e22',.9);p.box(-6,-117,12,117,Y)
    p.glow(0,-56,77,'ffdf6f',.78)
    for j in range(8):
        for side in [-1,1]:p.e(56*side,-12-j*12,2,2,G)
    p.p('M-7 -105 L7 -105 L40 0 L-40 0Z',Y,None,1,.27)
    for h,w in [(-164,195),(-177,207),(-190,179),(-201,166),(-12,202),(-2,216)]:
        p.box(-w,h,w*2,12,c,I,2);p.l(-w,h,w,h,G,2)
        for j in range(-w+7,w,15):p.e(j,h+6,2,2,G)
    p.sun(0,-186,39);p.jewel(0,-186,21)
    for side in (-1,1):
        for j in range(12):
            a=side*(35+12*j);b=-174+25*sin(j*pi/11)
            p.e(a,b,6,6,G,D);p.e(a,b+10,3,5,R)
        lamp(p,side*77,-60,.73,t)
    p.pop()
def landscape(p,t,s,cam):
    colors=preset('colour_palettes')[s['palette']];a,b,g,c=colors
    light={**preset('lighting_presets')[s['lighting']],**s.get('light',{})}
    features=SETS[s['environment']];rng=random.Random(782)
    p.grad(-4000,-500,8000,1160,[a,a,b,g]);p.box(-4000,655,8000,2500,c)
    depth=s['_depth']
    def plane(d):
        k=(1+(s['_z']-1)*d)/s['_z']
        p.push(800*(1-k)+cam[0]*(1-d),450*(1-k)+cam[1]*(1-d),k)
    plane(depth[0])
    if 'stars' in features:
        for i in range(230):p.e(rng.uniform(-600,2200),rng.uniform(-300,700),1.5,1.5,Y,a=.6+.38*sin(t+i))
    p.glow(545,385,450,light['sun'],light['bloom']*.74);p.sun(545,385,86,32)
    p.pop();plane(.18)
    for j in range(19):
        p.push(-670+j*151+t*(4+j%4),90+105*sin(j*13)+j%3*53,1+j%4*.21)
        p.p('M-170 0 Q-130 -10 -61 -9 Q-47 -32 -23 -21 Q-3 -68 31 -28 Q63 -36 76 -9 Q111 -8 175 0Z',a,g,1,.36)
        p.p('M-56 -4 Q-22 -15 -8 -5 Q22 -35 30 -13 Q32 0 20 -6',None,g,1,.6);p.pop()
    p.pop()
    for j in range(3):
        plane(depth[1+j])
        for i in range(-3,9):
            x=i*315+j*94;y=320+93*j+rng.uniform(-145,65)
            if 'stars' in features:continue
            p.poly([(x-405,740),(x-141,y+110),(x-100,y+102),(x,y),(x+190,y+182),(x+226,y+183),(x+465,740)],c,a=.44+j*.24)
            p.poly([(x,y),(x-46,y+92),(x-16,y+69),(x-85,y+228),(x-82,y+136),(x-187,y+275),(x-100,y+102)],g,a=.52-j*.13)
        for i in range(11):p.glow(-500+i*280+t*12,589+j*68+sin(t+i)*29,273,g,.29)
        p.pop()
    plane(depth[4])
    for i in range(-8,9):
        x=800+185*i
        if 'city' in features:tower(p,x,690,.36+.22*cos(i),t,c)
        if 'huts' in features:
            p.box(x-70,590,140,100,c,I);p.box(x-21,615,42,75,I);p.poly([(x-93,590),(x,515),(x+93,590)],G,D,3)
        if 'flags' in features:flag(p,x,680,t,2)
        if 'trees' in features or 'tower' in features:
            h=430 if 'trees' in features else 93
            p.l(x,700,x+8,700-h,c,18)
            for j in range(12):p.e(x+80*cos(j*9),703-h+39*sin(j*9),55,68,c,a=.83)
    p.pop()
    if 'tower' in features:
        for j in [-1,1]:tower(p,800+j*406,702,.59,t,c)
        tower(p,800,699,1,t,c)
    p.grad(-4000,695,8000,270,[c,b,c,I])
    if 'water' in features:
        for i in range(200):
            x=rng.uniform(-600,2200)+24*sin(i+t);y=rng.uniform(700,980);p.l(x,y,x+42,y,g,2,.55)
    else:
        for i in range(7):
            w=608+24*i;y=695+i*14;p.box(800-w,y,w*2,14,c,I);p.l(800-w,y,800+w,y,G,2,.64)
    if 'cavern' in features:
        for i in range(-5,24):p.poly([(i*93,-400),(i*93+140,-400),(i*93,100+167*sin(i))],I)
    for i in range(9):
        p.push(-600+i*355+t*23,660+33*sin(t*.6+i),1,0,.22);p.glow(0,0,398,g,.37);p.pop()
    if 'tower' in features:
        p.poly([(791,695),(809,695),(938,891),(662,891)],Y,a=.13)
        p.glow(800,683,158,'ffbd47',.51)
    rays(p,590,-125,t,light['rays']*(.53+.47*s.get('_reveal',0)))
    if s.get('_reveal',0):rays(p,1004,8,t,2.25*s['_reveal'])
    if 'tower' in features:
        for x in [244,452,1148,1356]:lamp(p,x,671,1.43,t)
    if 'fire' in features:
        for i in range(13):lamp(p,660+i*25,742,1.7,t+i)
def front(p,t,cam,env,d=1.36,z=1):
    k=max(.82,(1+(z-1)*d)/z)
    p.push(800*(1-k)+cam[0]*(1-d),450*(1-k)+cam[1]*(1-d),k)
    if env in ['temple','ritual','forest','ashram']:
        for side in [-1,1]:
            p.push(800+side*790,0,-side,0,1)
            p.p('M-900 -600 L350 -600 L350 -10 Q145 25 90 195 Q11 379 36 904 L-900 930Z',I)
            for i in range(42):
                p.push(i*9,142-.44*i*9+sin(i)*63,1,9*sin(t*2+i)+i*34)
                p.p('M0 0 Q54 -41 94 4 Q54 39 0 0',I,D,1);p.l(0,0,75,3,D,1);p.pop()
            p.pop()
            lamp(p,800+side*662,780,2.25,t)
    p.pop()


