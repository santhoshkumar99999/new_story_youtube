from pathlib import Path
import shutil,sys,traceback,argparse,hashlib,subprocess as sp
for tool in ['ffmpeg','ffprobe']:
    if not shutil.which(tool):sys.exit('Missing '+tool+' on PATH')
try:
    from storyboard import board,frame,load,read,ROOT,preset,sk
    from audio_manager import mix
    from character_manager import files
    from validate_video import check,probe
    import numpy as np
except ImportError as err:sys.exit(str(err)+' — install requirements.txt')
def encoder(codec,gpu):
    if gpu:
        for name in ['nvenc','qsv','amf']:
            opt=['-c:v',codec+'_'+name,'-b:v','24M']
            if sp.run(['ffmpeg','-v','error','-f','lavfi','-i','color=s=640x360','-frames:v','1',*opt,'-f','null','-'],stderr=sp.DEVNULL).returncode==0:return opt
    return ['-c:v','libx264' if codec=='h264' else 'libx265','-preset','veryfast','-crf','16']
def render(project,preview=False,gpu=False):
    doc=read(project/'story.json');shots=doc['shots'];cast=load(project)
    fps=doc.get('fps',24);codec=doc.get('codec','h264');w,h=preset('render_presets')[doc['format']]
    if preview:w,h=(640,360) if w>h else (360,640) if w<h else (540,540)
    if preview and doc.get('edition')==2:w,h=(384,216) if w>h else (216,384) if w<h else (360,360)
    out=project/('preview' if preview else 'final');out.mkdir(exist_ok=True)
    (project/'cache').mkdir(exist_ok=True)
    (project/'audio').mkdir(exist_ok=True)
    pos=0
    for s in shots:
        if abs(s['start']-pos)>.0001 or abs(s['end']-pos-s['duration'])>.0001 or round(s['end']*fps)<=round(pos*fps):raise ValueError(s['shot_id'])
        pos=s['end']
    board(project,doc,out);mix(project,doc,out)
    enc=encoder(codec,gpu);print('Encoder',enc,flush=True)
    base=hashlib.sha256(str((w,h,fps,enc,cast,doc.get('style'))).encode())
    for ext in ('*.py','*.json'):
        for path in sorted(ROOT.rglob(ext)):base.update(path.read_bytes())
    parts=[]
    for s in shots:
        n=round(s['end']*fps)-round(s['start']*fps)
        key=base.copy();key.update(str(s).encode())
        key.update((project/'identity.lock').read_bytes())
        for asset in files(s.get('underlay',[])+s.get('overlay',[])):key.update((project/'art'/asset).read_bytes())
        part=project/'cache'/(key.hexdigest()[:22]+'.mp4');parts.append(part)
        if part.exists():
            try:
                if int(probe(part)[0]['nb_frames'])==n and sp.run(['ffmpeg','-v','error','-xerror','-i',str(part),'-f','null','-']).returncode==0:
                    print('Cached',s['shot_id']);continue
            except (sp.CalledProcessError,KeyError,IndexError):pass
        tmp=part.with_suffix('.part.mp4')
        cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s',f'{w}x{h}','-r',str(fps),'-i','-','-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',*enc,str(tmp)]
        with sp.Popen(cmd,stdin=sp.PIPE) as proc:
            for i in range(n):
                if i%fps==0:print(s['shot_id'],i,'/',n,flush=True)
                def get(t):return frame(doc,s,t,w,h,cast).toarray(colorType=sk.ColorType.kRGBA_8888_ColorType)
                im=get(i/fps);b=s['camera'].get('motion_blur',0)
                if b:im=((im.astype(np.uint16)+get((i+b*.5)/fps))//2).astype(np.uint8)
                proc.stdin.write(im.tobytes())
            proc.stdin.close()
            if proc.wait():
                if gpu:return render(project,preview,False)
                raise RuntimeError('Encoder failed')
        tmp.replace(part)
    (out/'segments.txt').write_text(''.join('file ../cache/'+p.name+'\n' for p in parts))
    file=out/'film.mp4'
    sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(out/'segments.txt'),'-i',str(out/'mix.wav'),'-c:v','copy','-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',str(file)],check=True)
    check(file,w,h,fps,round(pos*fps),codec)
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('project',type=Path);a.add_argument('--preview',action='store_true');a.add_argument('--gpu',action='store_true')
    args=a.parse_args()
    try:render(**vars(args))
    except Exception:
        (args.project/'error.log').write_text(traceback.format_exc(),encoding='utf8');raise


