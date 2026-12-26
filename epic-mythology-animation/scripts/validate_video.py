from ink import *
import subprocess as sp,numpy as np
from fractions import Fraction
def probe(path):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams']
def check(path,w,h,fps,count,codec):
    streams=probe(path);v=next(x for x in streams if x['codec_type']=='video');a=next(x for x in streams if x['codec_type']=='audio')
    for key,expected in dict(width=w,height=h,nb_frames=str(count),codec_name=codec,color_space='bt709',pix_fmt='yuv420p').items():
        if v[key]!=expected:raise ValueError((key,v[key],expected))
    if Fraction(v['avg_frame_rate'])!=fps or a['codec_name']!='aac' or a['sample_rate']!='48000' or max(abs(float(st['duration'])-count/fps) for st in [a,v])>.045:raise ValueError('Timing/audio mismatch')
    raw=sp.check_output(['ffmpeg','-v','error','-xerror','-i',str(path),'-vf','scale=96:54,format=gray','-fps_mode','passthrough','-f','rawvideo','-'])
    frames=np.frombuffer(raw,dtype='uint8').reshape(-1,54,96)
    if len(frames)!=count:raise ValueError('Decode error')
    change=np.abs(np.diff(frames.astype('int16'),axis=0)).mean((1,2))
    edges=[frames[:,i,:] for i in [0,-1]]+[frames[:,:,i] for i in [0,-1]]
    result=dict(file=path.name,width=w,height=h,fps=fps,frames=count,seconds=count/fps,video=codec,audio='AAC 48000',color='bt709',duplicate_candidates=np.where(change<.025)[0].tolist(),cuts=(np.where(change>18)[0]+1).tolist(),dark_edges=[float(np.median(e)) for e in edges])
    write(path.with_suffix('.qc.json'),result);print(result)
    if min(result['dark_edges'])<3 or (len(change)>=fps and np.max(np.convolve((change<.025).astype(int),np.ones(fps),'valid'))>=fps):raise ValueError('Check borders or freeze')
if __name__=='__main__':
    import sys
    check(Path(sys.argv[1]),1920,1080,24,360,'h264')


