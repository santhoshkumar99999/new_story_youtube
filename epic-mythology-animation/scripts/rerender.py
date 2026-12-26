"""Recreate the editable examples or rerender local edits, retaining shot caches."""
from create_project import build
from render import render
from check_motion import inspect
from ink import *
import argparse,shutil
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('folder',type=Path);a.add_argument('--preview',action='store_true')
    args=a.parse_args()
    for name,story,output in [('Landscape','awakening_v2','film_v2'),('Lamp','lamp','vertical_test')]:
        folder=args.folder/name
        if not (folder/'story.json').exists():build(read(ROOT/'examples'/(story+'.json')),folder)
        write(folder/'motion.json',inspect(read(folder/'story.json')))
        render(folder,args.preview)
        src=folder/('preview' if args.preview else 'final')/'film.mp4'
        shutil.copyfile(src,args.folder/(output+('_preview' if args.preview else '')+'.mp4'))

