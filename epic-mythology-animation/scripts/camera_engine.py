from ink import *
from animation_engine import ease,warrior
from scene_generator import landscape,front
from effects_engine import emit
from lighting_engine import grade
CAM=preset('camera_presets')
def camera(s,u,w,h):
    c=s['camera'];a=c['angle'];m=c['movement'];dx,dy,dz=CAM['moves'][m]
    start=c.get('from',[800,455 if CAM['angles'][a]>2 else 535,CAM['angles'][a]])
    end=c.get('to',[start[0]+dx,start[1]+dy,start[2]*dz])
    v=min(1,u*c.get('speed',1))
    if c.get('ease','smooth')=='smooth':v=ease(v)
    x,y,z=[i+(j-i)*v for i,j in zip(start,end)]
    z*=c.get('lens',50)/50
    if 'fov' in c:z*=math.tan(.47)/math.tan(math.radians(c['fov']/2))
    if m=='orbit':x+=50*sin(v*pi)
    shake=c.get('shake',6 if m=='impact' else 0)*math.exp(-7*u)
    x+=shake*sin(87*u);y+=shake*cos(108*u)
    if a=='high':y-=64
    if a=='bird':y-=138
    if w<h or w==h:
        z=min(z, (w/h)*900/(455 if s['action'] in ['raise','hold'] else 320) if s['characters'] else w/h*900/850)
        if not s['characters']:y=455
        elif s['action'] in ['raise','hold']:x=796;y=495
        elif s['action']=='awaken':x=780;y=485;z=min(3.2,900*w/h/186)
    return x,y,z*h/900,c.get('rotation',-9 if a=='dutch' else 0)+v*c.get('roll',0)
def frame(doc,s,t,w,h,cast):
    u=t/s['duration'];T=t+s['start'];x,y,z,r=camera(s,u,w,h);cam=(x-800,y-450)
    surf=sk.Surface(w,h);p=Pen(surf.getCanvas());p.c.clear(col('27182b'))
    p.push(w/2,h/2,z,r);p.push(-x,-y)
    c=s['camera'];focus=c.get('focus','actor');blur=c.get('dof',0)*(u if c['movement']=='focus' else 1)
    def layer(v):
        if v:p.c.saveLayer(None,sk.Paint(ImageFilter=sk.ImageFilters.Blur(v,v)))
    layer(blur if focus=='actor' else 0)
    landscape(p,T,{**s,'_reveal':ease(u) if s['action']=='hold' else 0},cam)
    if blur and focus=='actor':p.pop()
    layer(blur if focus!='actor' else 0)
    ids=s['characters'];style=doc.get('style','leather')
    for j,key in enumerate(ids):
        actor=cast[key];cfg=s.get('blocking',{}).get(key,{})
        action=cfg.get('action',s['action']);direction=cfg.get('facing',1 if j==0 else -1)
        size=actor.get('scale',1)*cfg.get('scale',1)
        offset=(j-(len(ids)-1)/2)*min(340,w/z/max(len(ids),1))
        X=cfg.get('x',765+offset)+(u-.5)*cfg.get('travel',240 if action in ('walk','run') else 0)
        Y=cfg.get('y',790)
        p.push(X,Y-330*size,size*direction,0,size)
        if style=='silhouette' or c['angle']=='silhouette':actor={**actor,'skin':I,'palette':dict.fromkeys(actor['palette'],I)}
        warrior(p,T,u,actor,action,cfg.get('expression',s['expression']))
        p.pop()
    if blur and focus!='actor':p.pop()
    front(p,T,cam,s['environment'])
    for item in s['effects']:emit(p,item,t)
    p.pop();p.pop()
    fade=ease((t-s['duration']+.68)/.65) if s['transition']=='fade' else 0
    if s.get('fade_in'):fade=max(fade,1-ease(t/s['fade_in']))
    grade(p,w,h,preset('lighting_presets')[s['lighting']]['vignette'],fade)
    return surf.makeImageSnapshot()


