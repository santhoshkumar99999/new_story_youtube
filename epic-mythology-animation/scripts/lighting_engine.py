from ink import *
import numpy as np
@lru_cache(4)
def grain(w,h):
    v=np.random.default_rng(432).integers(0,256,(h,w),dtype=np.uint8)
    b=np.empty((h,w,4),np.uint8);b[:,:,:3]=v[:,:,None];b[:,:,3]=7
    return sk.Image.fromarray(b)
def grade(p,w,h,level,fade,texture=1):
    for _ in range(texture):p.c.drawImage(grain(w,h),0,0)
    q=sk.Paint();q.setShader(sk.GradientShader.MakeRadial((w*.5,h*.47),hypot(w,h)*.54,[0,0,col('130e20',level)],[0,.44,1]))
    p.c.drawRect(sk.Rect.MakeWH(w,h),q)
    if fade:p.box(0,0,w,h,'100b17',a=fade)
def rays(p,x,y,t,k):
    for i in range(-9,10):
        a=i*.115+.045*sin(t*.73+i);b=a+.018+.055*(i%3==0)
        p.poly([(x,y),(x+1800*a,y+1800),(x+1800*b,y+1800)],'ffe596',a=k*(.035+.04*cos(i*2)**2))

