import skia as sk, math,random,re,json
from pathlib import Path
from functools import lru_cache
from math import sin,cos,pi,hypot
ROOT=Path(__file__).resolve().parents[1]
def read(path):return json.loads(Path(path).read_text(encoding='utf-8-sig'))
def write(path,obj):
    path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(obj,ensure_ascii=False,indent=2),encoding='utf8')
@lru_cache(12)
def preset(k):return read(ROOT/'presets'/f'{k}.json')
def col(c,a=1):return (max(0,min(255,round(255*a)))<<24)|int(c.lstrip('#'),16)
@lru_cache(4096)
def paint(c,w=0,a=1):
    p=sk.Paint(Color=col(c,a),AntiAlias=True)
    if w:p.setStyle(sk.Paint.kStroke_Style);p.setStrokeWidth(w);p.setStrokeCap(sk.Paint.kRound_Cap);p.setStrokeJoin(sk.Paint.kRound_Join)
    return p
@lru_cache(2048)
def path(d):
    p=sk.Path();it=iter(re.findall(r'[MLQCZ]|-?[0-9.]+',d))
    for op in it:
        fn,n={'M':(p.moveTo,2),'L':(p.lineTo,2),'Q':(p.quadTo,4),'C':(p.cubicTo,6),'Z':(p.close,0)}[op]
        fn(*(float(next(it)) for _ in range(n)))
    return p
I='241827';G='e9aa46';Y='fff0a6';R='ad3623';D='733536'
class Pen:
    def __init__(self,c):self.c=c
    def push(self,x=0,y=0,z=1,r=0,sy=None):
        self.c.save();self.c.translate(x,y);self.c.rotate(r);self.c.scale(z,z if sy==None else sy)
    def pop(self):self.c.restore()
    def shape(self,fn,obj,f,b=None,w=1.5,a=1):
        if f:fn(obj,paint(f,0,a))
        if b:fn(obj,paint(b,w,a))
    def e(self,x,y,u,v,f,b=None,w=1.5,a=1):self.shape(self.c.drawOval,sk.Rect.MakeLTRB(x-u,y-v,x+u,y+v),f,b,w,a)
    def box(self,x,y,u,v,f,b=None,w=1.5,a=1):self.shape(self.c.drawRect,sk.Rect.MakeXYWH(x,y,u,v),f,b,w,a)
    def p(self,d,f=None,b=I,w=1.5,a=1):self.shape(self.c.drawPath,path(d),f,b,w,a)
    def l(self,x,y,u,v,f=I,w=1.5,a=1):self.c.drawLine(x,y,u,v,paint(f,w,a))
    def poly(self,pts,f,b=None,w=1,a=1):
        p=sk.Path();p.addPoly(pts,True);self.shape(self.c.drawPath,p,f,b,w,a)
    def glow(self,x,y,r,f,a=1):
        p=sk.Paint();p.setShader(sk.GradientShader.MakeRadial((x,y),r,[col(f,a),col(f,a*.42),col(f,0)],[0,.34,1]))
        self.c.drawCircle(x,y,r,p)
    def grad(self,x,y,u,v,colors):
        p=sk.Paint();p.setShader(sk.GradientShader.MakeLinear([(x,y),(x,y+v)],[col(k) for k in colors]))
        self.c.drawRect(sk.Rect.MakeXYWH(x,y,u,v),p)
    def jewel(self,x,y,r,f=R):
        self.e(x,y,r,r,G,I,r*.13);self.e(x,y,r*.64,r*.64,f,I,r*.09);self.e(x+r*.2,y-r*.25,r*.19,r*.19,Y)
    def sun(self,x,y,r,n=24):
        for j in range(n):
            self.push(x,y,r/100,j*360/n);self.p('M-9 -72 Q-10 -80 0 -102 Q10 -80 9 -72Z',G,D,1);self.e(0,-84,2,4,Y);self.pop()
        self.e(x,y,r*.74,r*.74,G,D,r*.023);self.e(x,y,r*.67,r*.67,Y,D,r*.014)


