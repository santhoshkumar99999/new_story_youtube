from ink import *
from hashlib import sha256
import shutil
from animation_engine import warrior
from layers import layers
def files(nodes):
    for item in nodes:
        if 'file' in item:yield item['file']
        yield from files(item.get('children',[]))
def identity(project,path):
    h=sha256(path.read_bytes())
    for name in files(read(path).get('layers',[])):
        asset=(project/'art'/name).resolve()
        if not asset.is_relative_to((project/'art').resolve()):raise ValueError(name)
        h.update(asset.read_bytes())
    return h.hexdigest()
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
        locks[key]=identity(project,out)
        sheet(data,target)
    write(project/'identity.lock',locks)
def load(project):
    cast={}
    for k,h in read(project/'identity.lock').items():
        path=project/'characters'/(k+'.json')
        if identity(project,path)!=h:raise ValueError('Identity drift in '+k+' — restore or version this design')
        cast[k]=read(path)
    return cast
def sheet(actor,target):
    surf=sk.Surface(1920,1000);p=Pen(surf.getCanvas());p.c.clear(col('f3d497'))
    for i,v in enumerate(['front','three','side','back','side','side','side','side']):
        p.push(240+i%4*480,125+i//4*500,1,0,1)
        if v=='three':p.c.skew(-.1,0);p.c.scale(.88,1)
        if 'layers' in actor:layers(p,target.parent/'art',actor['layers'],.72,[v,v,v,v,'awaken','gesture','fight','run'][i])
        else:warrior(p,1.1,.72,actor,['idle','idle','idle','idle','awaken','gesture','fight','run'][i],['calm','calm','alert','calm','grief','calm','anger','alert'][i],v)
        p.pop()
    surf.makeImageSnapshot().save(str(target/(actor['id']+'.png')),sk.kPNG)
    if 'layers' not in actor:
        folder=target/actor['id'];folder.mkdir(exist_ok=True)
        for name in ['feet','hair','sashes','costume','head','far-arm','near-arm','weapon','grip','spill']:
            im=sk.Surface(1100,1220);pen=Pen(im.getCanvas());pen.c.clear(0)
            pen.push(520,512,2)
            warrior(pen,11,.82,actor,'raise','alert',only=name)
            im.makeImageSnapshot().save(str(folder/(name+'.png')),sk.kPNG)
        im=sk.Surface(1600,480);pen=Pen(im.getCanvas());pen.c.clear(col('f3d497'))
        from animation_engine import face
        for i,expr in enumerate(['calm','alert','anger','grief']):
            pen.push(210+i*400,301,3.9)
            face(pen,1,actor['skin'],actor['palette']['metal'],actor['palette']['hair'],int(i!=0),[7,-4,3,13][i],expr,'side')
            pen.pop()
        im.makeImageSnapshot().save(str(folder/'expressions.png'),sk.kPNG)
if __name__=='__main__':
    import sys
    project=Path(sys.argv[1]);lock(project,{k for s in read(project/'story.json')['shots'] for k in s['characters']})

