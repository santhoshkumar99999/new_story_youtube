from ink import *
rig=read(ROOT/'assets/rig_templates/profile.json')
def ease(u):
    u=min(1,max(0,u));return u*u*(3-2*u)
def bone(p,x,y,X,H,r,f,m):
    length=hypot(H-y,X-x)
    p.push(x,y,1,math.degrees(math.atan2(H-y,X-x)))
    p.l(0,0,length,0,I,2*r+4);p.l(0,0,length,0,f,2*r)
    p.l(0,-r*.63,length,-r*.63,Y,1,.53)
    for d in [length*.28,length*.34,length*.74,length*.85]:p.box(d,-r-2,4,r*2+4,m,I,1)
    p.jewel(0,0,r*.63);p.pop()
def face(p,t,f,m,hair,e,tilt,expr,view):
    p.push(-7,31,1,tilt);p.push(7,-31)
    p.e(-14,-6,36,45,hair,I,2)
    p.e(-32,-51,21,22,hair,I)
    for i in range(4):p.e(-32,-51,6+4*i,7+4*i,None,D,.9)
    p.p('M-29 -23 Q-4 -51 24 -24 L26 -9 L39 7 Q40 10 28 10 L29 17 Q26 19 29 24 Q28 38 10 34 L-9 27 L-24 6Z',f,I,2.1)
    p.p('M-18 1 Q-8 22 23 32 L7 33 L-16 24Z','913e30',None)
    p.p('M24 -13 L25 -7 L37 7 L29 6',Y,None,1,.68)
    p.p('M-22 -10 Q-15 -1 -18 18 Q-4 15 -9 1 Q-13 -18 6 -24 L-24 -23Z',hair,hair)
    p.e(-19,7,8,12,f,I);p.p('M-21 11 Q-28 -4 -15 4 L-19 8',None,D,1.2)
    p.p('M-3 -8 Q7 -18 22 -10 Q13 -12 -3 -6',hair,I,1)
    if expr=='anger':p.l(2,-13,23,-6,I,3)
    if expr=='grief':p.l(2,-8,20,-15,I,2)
    if e>.045:
        p.push(0,0,1,0,e);p.p('M-1 -4 Q15 -9 23 0 Q11 11 -1 -4Z','fff0bd',I,1.7)
        x=15+1.7*sin(t*1.7);p.e(x,-.7,4.1,4.6,I);p.e(x+1,-2,1.1,1.1,Y);p.pop()
    else:p.p('M-2 -3 Q11 5 22 0',None,I,2.2)
    p.p('M10 21 Q19 16 29 18 Q22 23 15 21',R,I,.85)
    p.p('M28 13 C16 10 7 22 1 12 Q-1 10 3 9 C-4 8 -2 19 7 18 Q22 14 29 16Z',hair,I,.85)
    p.e(22,-17,2,5,R)
    if view in ('front','three','back'):
        p.e(0,0,35,38,hair if view=='back' else f,I,2)
        if view!='back':
            for j in [-1,1]:
                p.push(j*13,-1,j,0,1);p.p('M-9 -1 Q-4 -6 10 -3 Q1 6 -9 -1Z',Y,I);p.e(0,-1,3,3,I);p.l(-7,-8,8,-11,I,2);p.pop()
            p.e(0,-14,2,6,R);p.p('M1 0 L-2 10 L3 10 M-8 18 Q0 23 9 18',None,I)
        else:
            for i in range(5):p.e(0,i*9,11,7,hair,D)
    p.p('M-47 -15 L-50 -49 L-30 -37 L-26 -63 L-5 -42 L8 -68 L17 -40 L32 -50 L27 -23 Q-14 -28 -47 -15Z',m,I,2)
    p.p('M-46 -23 Q-11 -38 27 -29',None,D,4)
    for i in range(10):p.e(-42+i*7,-23-6*sin(i*.22),1.6,1.6,Y)
    p.sun(-13,-41,19,13);p.jewel(-13,-41,10,'147477');p.jewel(9,-49,6);p.jewel(-39,-36,5)
    p.push(-19,13,1,-tilt+5*sin(4*t));p.jewel(0,0,6);p.e(0,11,9,11,m,I);p.jewel(0,11,7,'166464');p.e(0,23,3,4,Y,I,1);p.pop()
    p.pop();p.pop()
def warrior(p,t,u,actor,action,expr,view='side'):
    m,cloth,sash,hair=[actor['palette'][k] for k in ['metal','cloth','sash','hair']]
    f=actor['skin'];lift=ease((u-.08)/.69);walk=action in ('walk','run');step=t*(10 if action=='run' else 6)
    k={'raise':lift,'hold':1,'fight':sin(pi*u)**2}.get(action,0)
    bob=2*sin(t*3)+k*3+(abs(sin(step))*7 if walk else 0)
    tilt=22*(1-lift)-6*lift if action=='awaken' else -5+1.5*sin(t*2)
    eyes=ease((u-.55)/.23) if action=='awaken' else ease(abs((t+1.14)%4-2)*9)
    if action=='hold':eyes=1
    p.e(1,331,104,10,I,a=.53)
    for side in [-1,1]:
        x=side*(46+42*sin(step) if walk else 48);y=319-(max(0,side*cos(step))*26 if walk else 0)
        knee=side*38+16+(19*sin(step)*side if walk else 0)
        bone(p,knee,244,x,y-6,12,f,m);p.push(x,y)
        p.p('M-11 -13 L10 -12 Q11 -5 32 1 Q39 9 29 11 L-11 11Z',f,I,2)
        for i in range(3):p.l(21+i*4,6,23+i*4,10,D,1)
        p.box(-14,-12,28,6,m,I);p.pop()
        p.poly([(side*31,159),(knee+side*32,232),(knee+side*20,262),(knee-side*22,252),(-side*14,181)],cloth,I,2)
        p.l(knee-19,245,knee+20,251,m,4)
    p.push(0,-bob)
    for i in range(4):
        p.push(-29,2+i*8,1,sin(t*3+i)*5)
        p.p('M0 -10 C-40 18 -43 60 -100 43 Q-68 79 -14 43 L7 0',hair,D,1);p.pop()
    def ribbon(x,y,n):
        top=[(x-i,y+.23*i+(4+i*.1)*sin(i*.041-4*t+n)) for i in range(0,221,5)]
        low=[(X,H+23+6*cos(X*.03+t*3)) for X,H in top]
        p.poly(top+low[::-1],sash,I,2)
        for j in range(1,len(top)):p.l(top[j-1][0],top[j-1][1]+4,top[j][0],top[j][1]+4,m,1.7)
    ribbon(-20,53,1);ribbon(-23,157,3)
    p.p('M-15 18 L12 23 L13 45 Q56 48 44 87 L28 148 L-32 157 L-53 75 Q-54 50 -19 45Z',f,I,2)
    p.p('M-50 60 Q0 95 44 62 L27 151 L-32 155Z',cloth,I,2)
    p.p('M-33 49 Q0 113 33 50',None,m,2)
    for j in range(12):p.e(-30+j*5.5,57+28*sin(j*pi/11),3,3,Y,I,1)
    p.p('M-48 56 L-26 47 L34 137 L20 150Z',sash,I,2)
    p.l(-38,57,24,142,m,2);p.sun(0,91,18,14);p.jewel(0,91,10)
    p.p('M-30 151 Q-22 212 -45 252 L10 269 Q30 241 30 155Z',sash,I,2)
    for i in range(5):p.l(-19+i*9,169,-38+i*12,247+i*3,m,1.5)
    p.box(-36,144,72,18,m,I,2)
    for i in range(-3,4):p.jewel(i*10,153,4,cloth)
    p.jewel(0,153,12)
    face(p,t,f,m,hair,eyes,tilt,expr,view)
    dx=18*sin(step) if walk else 3*sin(t*3)
    bone(p,-39,60,-78+dx,115,14,f,m);bone(p,-78+dx,115,-45,159,12,f,m)
    p.e(-43,158,13,13,f,I)
    for i in range(4):p.l(-51,151+i*4,-39,154+i*4,D,1.3)
    x=103+31*sin(k*pi)+dx*.25;y=156-175*k+3*sin(3*t)
    if action=='gesture':y-=97*lift
    if action=='fight':x+=22*k;y+=57*k
    X,H=rig['shoulder'];r=rig['upperArm'];b=rig['forearm']
    d=hypot(x-X,y-H);theta=math.atan2(y-H,x-X)+math.acos(min(1,(r*r+d*d-b*b)/(2*r*d)))
    ex=X+r*cos(theta);ey=H+r*sin(theta)
    bone(p,X,H,ex,ey,14,f,m);bone(p,ex,ey,x,y,12,f,m)
    p.sun(X,H,19,14);p.jewel(X,H,11,cloth);p.jewel(ex,ey,6)
    power=(ease((u-.34)/.43) if action=='raise' else k)*(.92+.08*sin(10*t))
    if actor.get('weapon') and view!='back':
        p.push(x,y,1,24-32*k+sin(t*2)*2+(67*k if action=='fight' else 0))
        p.l(0,30,0,-24,I,11);p.jewel(0,31,8)
        p.p('M-9 -24 Q-20 -145 24 -206 Q13 -174 12 -134 L10 -24Z','ffefbd',I,2)
        p.p('M-8 -24 Q-16 -126 19 -191 Q-2 -129 1 -24Z','bc753c',None)
        p.p('M-28 -34 Q0 -21 28 -34 L22 -20 L-22 -20Z',m,I,2);p.jewel(0,-26,9)
        if power:
            for i in range(7):p.glow(2+i*i*.4,-42-i*25,65,'ffb526',.58*power)
            p.p('M-6 -36 Q-11 -133 23 -204',None,'fffad5',5,power)
            for i in range(25):
                a=(i*.37+t*.52)%1;p.e(26*sin(i+t*4)+17*a,-35-a*182,1.6,2.7,Y,a=power)
        p.pop()
    for i in range(4):p.box(x-9,y-11+i*5,18,5.6,f,I,1)
    p.l(x-9,y-7,x+3,y-12,I,8);p.l(x-9,y-7,x+3,y-12,f,6)
    if power:p.glow(70,-16,166,'ffb433',power*.55)
    p.pop()


