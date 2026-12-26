import argparse,shutil
from character_manager import *
def build(doc,out):
    out.mkdir(parents=True,exist_ok=True)
    if (out/'story.json').exists():raise FileExistsError('Choose a new project directory')
    for f in ['audio','art','cache']: (out/f).mkdir(exist_ok=True)
    write(out/'story.json',doc)
    lock(out,sorted({k for s in doc['shots'] for k in s['characters']}))
    return out
if __name__=='__main__':
    a=argparse.ArgumentParser()
    a.add_argument('project',type=Path);a.add_argument('--story',type=Path,default=ROOT/'examples/sample_story.json')
    a.add_argument('--format',choices=preset('render_presets'));a.add_argument('--fps',type=int,choices=[24,30,60])
    args=a.parse_args();d=read(args.story)
    if args.format:d['format']=args.format
    if args.fps:d['fps']=args.fps
    build(d,args.project)

