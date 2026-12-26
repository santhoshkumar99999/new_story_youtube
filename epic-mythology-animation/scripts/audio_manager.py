import numpy as np,wave,subprocess
from ink import *
SR=48000
def stamp(s):
    ms=round(s*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
def decode(path):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-ac','1','-ar',str(SR),'-f','f32le','-']),dtype='<f4')
def mix(project,doc,out):
    total=round(doc['shots'][-1]['end']*SR);bed=np.zeros(total);voice=np.zeros(total)
    rng=np.random.default_rng(175);subs=[];audio=project/'audio'
    def noise(n,k):return np.interp(np.arange(n),np.arange(0,n,k),rng.standard_normal((n+k-1)//k))
    music=audio/'score.wav'
    if music.exists():
        v=decode(music)[:total];bed[:len(v)]=v*.32
    if doc.get('ambience',True):bed+=.023*noise(total,340)+.005*noise(total,40)
    for s in doc['shots']:
        start,end=[round(s[k]*SR) for k in ('start','end')];n=end-start;t=np.arange(n)/SR
        key=s['sound'];cue=audio/(key+'.wav')
        if cue.exists():
            v=decode(cue)[:n];bed[start:start+len(v)]+=v*.54
        elif key in ['bell','clash']:
            for j,hz in enumerate([243,387,601,971,1429,2105]):
                bed[start:end]+=.118/(1+j*.48)*np.sin(2*pi*t*hz*(2 if key=='clash' else 1))*np.exp(-t*(.82+j*.33))*np.minimum(1,t*70)
        elif key=='energy':
            bed[start:end]+=(noise(n,19)*.049+noise(n,190)*.09)*np.exp(-((t-1.8)/.69)**2)+.08*np.sin(2*pi*(71*t+63*t*t))*np.sin(pi*t/s['duration'])**3
        elif key in ('wind','thunder','ocean','forest','fire','steps','battle','conch'):
            env={'thunder':np.exp(-t*1.43),'steps':np.exp(-(t%.52)*23),'ocean':.5+.45*np.sin(2*t),'battle':np.exp(-(t%.32)*12)}.get(key,1)
            sig={'conch':np.sin(2*pi*182*t)+.5*np.sin(2*pi*364*t)}.get(key,noise(n,{'fire':5,'forest':53,'wind':115,'ocean':17}.get(key,320)))
            bed[start:end]+=sig*env*(.084 if key=='thunder' else .018)
        elif key:raise ValueError('Supply audio/'+key+'.wav')
        for offset,kind in s.get('cues',[]):
            i=start+round(offset*SR);length=min(end-i,int(SR*{'grip':.25,'silk':.59,'ring':.8}[kind]))
            if length<=0:raise ValueError('Cue outside shot')
            tau=np.arange(length)/SR
            if kind=='silk':
                sig=(noise(length,10)-noise(length,31)*.36)*.011*np.sin(pi*tau/tau[-1])**3
            else:
                freq=1220 if kind=='grip' else 887
                sig=sum((.018 if kind=="grip" else .031)*np.sin(2*pi*freq*ratio*tau)*np.exp(-tau*decay) for ratio,decay in [(1,6),(2.67,10),(3.81,21)])
                sig+=noise(length,3)*.023*np.exp(-65*tau)
                sig*=np.minimum(1,tau*1100)*np.minimum(1,(tau[-1]-tau)*60)
            bed[i:i+length]+=sig
        line=' '.join(filter(None,[s['narration'],s['dialogue']]))
        vo=audio/(s['shot_id']+'.wav')
        if vo.exists():
            v=decode(vo)
            if len(v)>n:raise ValueError('Extend '+s['shot_id']+' or shorten speech')
            voice[start:start+len(v)]=v*.87
        elif doc.get('voice') and line:raise ValueError('Missing speech '+str(vo))
        if line:subs.append(f"{len(subs)+1}\n{stamp(s['start'])} --> {stamp(s['start']+len(v)/SR if vo.exists() else s['end'])}\n{line}\n")
        l=min(n//2,1200);ramp=np.linspace(0,1,l);bed[start:start+l]*=ramp;bed[end-l:end]*=ramp[::-1]
    if subs:(out/'captions.srt').write_text('\n'.join(subs),encoding='utf8')
    peaks=np.maximum.reduceat(abs(voice),np.arange(0,total,960))
    gain=np.minimum(1,np.convolve(np.pad(peaks,(7,7)),np.ones(15),'valid')*3)
    bed*=1-.78*np.interp(np.arange(total),np.arange(len(peaks))*960,gain)
    tail=min(total,28800);bed[-tail:]*=np.linspace(1,0,tail)
    mix=voice+bed;mix*=.77/max(.36,abs(mix).max())
    with wave.open(str(out/'mix.wav'),'wb') as f:
        f.setparams((1,2,SR,0,'NONE',''));f.writeframes((mix*32767).astype('<i2').tobytes())

