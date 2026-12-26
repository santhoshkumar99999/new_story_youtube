"""Run in a fresh disposable project, using synthetic inputs only."""
import tempfile
from create_project import build
from camera_engine import *
from character_manager import load
from render import render
from layers import layers
from scene_generator import SETS
from effects_engine import FX
from PIL import Image
def smoke():
    with tempfile.TemporaryDirectory() as folder:
        root=Path(folder);d=read(ROOT/'examples/sample_story.json');d['shots']=d['shots'][1:2]
        s=d['shots'][0];s.update(start=0,end=.4,duration=.4,narration='ಬೆಳಗಾಯಿತು.',action='gesture',environment='river')
        d.update(format='vertical',fps=30,language='kn')
        s['underlay']=read(ROOT/'assets/rig_templates/pennant.json')
        build(d,root);cast=load(root)
        Image.new('RGBA',(40,30),'red').save(root/'art'/'ink.png')
        s['overlay']=[dict(file='ink.png',at=[800,380])];write(root/'story.json',d)
        render(root,True);render(root,True)
        assert 'ಬೆಳಗಾಯಿತು.' in (root/'preview/captions.srt').read_text(encoding='utf8')
        f=root/'characters/keeper.json';f.write_bytes(f.read_bytes()+b' ')
        try:load(root)
        except ValueError:pass
        else:raise AssertionError('lock')
        for i,angle in enumerate(CAM['angles']):
            s.update(camera=dict(angle=angle,movement=list(CAM['moves'])[i%len(CAM['moves'])]),environment=list(SETS)[i%len(SETS)],effects=[dict(name=x) for x in list(FX)[i::17]],action=['walk','run','fight','idle'][i%4])
            d['style']=['silhouette','folk','painted','leather'][i%4]
            d['_art']=str(root/'art')
            frame(d,s,.23,216,216,cast)
        print('PASS',len(SETS),'sets',len(FX),'effects',len(CAM['angles']),'angles')
if __name__=='__main__':smoke()


