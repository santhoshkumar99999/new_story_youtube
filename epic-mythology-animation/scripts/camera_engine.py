from ink import *
from layers import layers
from performance import pose
from scene_generator import lamp
from animation_engine import ease,warrior
from scene_generator import landscape,front
from effects_engine import emit
from lighting_engine import grade
CAM=preset('camera_presets')
def camera(s,u,w,h):
    c=s['camera'];a=c['angle'];m=c['movement'];dx,dy,dz=CAM['moves'][m]
    start=c.get('from',[800,455 if CAM['angles'][a]>2 else 535,CAM['angles'][a]])
    end=c.get('to',[start[0]+dx,start[1]+dy,start[2]*dz])
    portrait=w<h and 'portrait' in c
    if portrait:start,end=c['portrait']
    v=min(1,u*c.get('speed',1)/c.get('stop',1))
    if c.get('ease','smooth')=='smooth':v=ease(v)
    x,y,z=[i+(j-i)*v for i,j in zip(start,end)]
    z*=c.get('lens',50)/50
    if 'fov' in c:z*=math.tan(.47)/math.tan(math.radians(c['fov']/2))
    if m=='orbit':x+=50*sin(v*pi)
    shake=c.get('shake',6 if m=='impact' else 0)*math.exp(-7*u)
    x+=shake*sin(87*u);y+=shake*cos(108*u)
    if a=='high':y-=64
    if a=='bird':y-=138
    if w<=h and not portrait:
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
    depth=c.get('parallax',[.12,.32,.51,.7,.8,1,1.36])
    landscape(p,T,{**s,'_depth':depth,'_z':z*900/h,'_reveal':ease(u*1.5) if s['action']=='hold' else 0},cam)
    art=Path(doc.get('_art','.'))
    layers(p,art,s.get('underlay',[]),u,s['action'],cam)
    if blur and focus=='actor':p.pop()
    layer(blur if focus!='actor' else 0)
    if 'lamp' in s:
        lx,ly,sz=s['lamp'];base=ly+77*sz
        p.box(lx-33,base,66,805-base,'6f3540',I,3)
        for j in range(-2,3):p.l(lx+12*j,base,lx+12*j,793,G,2)
        for ledge,span in [(base,55),(base+8,46),(base+20,40),(781,43),(791,52)]:
            p.box(lx-span,ledge,2*span,9,D,I);p.l(lx-span,ledge,lx+span,ledge,G,2)
        p.sun(lx,base+63,20,13);p.jewel(lx,base+63,10)
        lamp(p,*s['lamp'],T)
    ids=s['characters'];style=doc.get('style','leather')
    for j,key in enumerate(ids):
        actor=cast[key];cfg=s.get('blocking',{}).get(key,{})
        action=cfg.get('action',s['action']);direction=cfg.get('facing',1 if j==0 else -1)
        size=actor.get('scale',1)*cfg.get('scale',1)
        offset=(j-(len(ids)-1)/2)*min(340,w/z/max(len(ids),1))
        cycles=s['duration']*(10 if action=='run' else 6)/(2*pi)
        travel=cfg.get('travel',direction*size*cycles*144 if action in ('walk','run') else 0)
        X=cfg.get('x',765+offset)+(u-.5)*travel
        Y=cfg.get('y',790)
        p.push(X,Y-330*size,size*direction,0,size)
        dark=style=='silhouette' or c['angle']=='silhouette'
        if dark:p.c.saveLayer(None,sk.Paint(ColorFilter=sk.ColorFilters.Blend(col(I),sk.BlendMode.kSrcIn)))
        if 'layers' in actor:layers(p,art,actor['layers'],u,action)
        else:warrior(p,T,u,actor,action,cfg.get('expression',s['expression']),cfg.get('view','side'),stride=travel/(2*cycles*size*direction),A=pose({**s,**cfg},u) if cfg.get('pose',s.get('pose')) else None)
        if dark:p.pop()
        p.pop()
    if blur and focus!='actor':p.pop()
    front(p,T,cam,s['environment'],depth[-1],z*900/h)
    layers(p,art,s.get('overlay',[]),u,s['action'],cam)
    for item in s['effects']:emit(p,item,t)
    p.pop();p.pop()
    fade=ease((t-s['duration']+.68)/.65) if s['transition']=='fade' else 0
    if s.get('fade_frames') and s['transition']=='fade':
        n=s['fade_frames'];fade=ease((n-(s['duration']-t)*doc['fps'])/(n-1))
    if s.get('fade_in'):fade=max(fade,1-ease(t/s['fade_in']))
    style_cfg=preset('animation_presets')[style]
    grade(p,w,h,preset('lighting_presets')[s['lighting']]['vignette']*style_cfg['edge'],fade,style_cfg['grain'])
    return surf.makeImageSnapshot()


