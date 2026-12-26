"""Hierarchical cut-outs for actors and stage layers. Angles are local degrees."""
from ink import *
from animation_engine import ease
@lru_cache(96)
def image_asset(pathname):
    image=sk.Image.MakeFromEncoded(sk.Data.MakeWithCopy(Path(pathname).read_bytes()))
    if not image:raise ValueError('Cannot decode '+str(pathname))
    return image
def tween(keys,u):
    if not keys:return (0,0,0,1,1)
    left=keys[0]
    if u<=left[0]:return left[1:]
    for right in keys[1:]:
        if u<=right[0]:
            v=ease((u-left[0])/(right[0]-left[0]))
            return [a+(b-a)*v for a,b in zip(left[1:],right[1:])]
        left=right
    return left[1:]
def layers(p,root,nodes,u,action,cam=(0,0)):
    for node in nodes:
        keys=node.get('keys',{})
        x,y,r,z,a=tween(keys.get(action,keys.get('*',[])),u)
        X,Y=node.get('at',[0,0]);dx,dy=node.get('pivot',[0,0]);d=1-node.get('depth',1)
        p.push(X+x+d*cam[0],Y+y+d*cam[1],node.get('scale',1)*z,r+node.get('rotation',0))
        if 'file' in node:
            file=(root/node['file']).resolve()
            if not file.is_relative_to(root.resolve()):raise ValueError('Layer outside art directory')
            im=image_asset(file)
            p.c.drawImage(im,-dx,-dy,sk.SamplingOptions(sk.FilterMode.kLinear),sk.Paint(Alphaf=max(0,min(1,a))))
        if 'path' in node:
            p.push(-dx,-dy);p.p(node['path'],node.get('fill',G),node.get('stroke',I),node.get('width',1),a);p.pop()
        layers(p,root,node.get('children',[]),u,action,cam)
        p.pop()


