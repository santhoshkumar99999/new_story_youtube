from ink import *
from hashlib import sha256
import shutil
from animation_engine import warrior
def digest(path):return sha256(path.read_bytes()).hexdigest()
def lock(project,ids):
    target=project/'characters';target.mkdir(exist_ok=True)
    locks={}
    for key in ids:
        if not re.fullmatch('[A-Za-z0-9_-]+',key):raise ValueError(key)
        out=target/(key+'.json')
        if not out.exists():shutil.copyfile(ROOT/'assets/character_templates'/out.name,out)
        data=read(out)
        if data['id']!=key:raise ValueError(key)
        locks[key]=digest(out)
        sheet(data,target)
    write(project/'identity.lock',locks)
def load(project):
    cast={}
    for k,h in read(project/'identity.lock').items():
        path=project/'characters'/(k+'.json')
        if digest(path)!=h:raise ValueError('Identity drift in '+k+' — restore or version this design')
        cast[k]=read(path)
    return cast
def sheet(actor,target):
    surf=sk.Surface(1920,1000);p=Pen(surf.getCanvas());p.c.clear(col('f3d497'))
    for i,v in enumerate(['front','three','side','back','side','side','side','side']):
        p.push(240+i%4*480,125+i//4*500,1,0,1)
        if v=='three':p.c.skew(-.1,0);p.c.scale(.88,1)
        warrior(p,1.1,.72,actor,['idle','idle','idle','idle','awaken','gesture','fight','run'][i],['calm','calm','alert','calm','grief','calm','anger','alert'][i],v)
        p.pop()
    surf.makeImageSnapshot().save(str(target/(actor['id']+'.png')),sk.kPNG)
if __name__=='__main__':
    import sys
    project=Path(sys.argv[1]);lock(project,{k for s in read(project/'story.json')['shots'] for k in s['characters']})

