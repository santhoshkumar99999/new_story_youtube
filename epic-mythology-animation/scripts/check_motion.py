"""Sample the actual controls at frame cadence, including editorial boundaries."""
from camera_engine import camera
from performance import *
def inspect(doc):
    fps=doc['fps'];width,height=preset('render_presets')[doc['format']];rows=[]
    for s in doc['shots']:
        if not s.get('pose'):continue
        cfg=s['blocking']['keeper'];offset=cfg['x'],cfg['y']-330
        count=round(fps*s['duration'])
        for i in range(count):
            u=i/count;a=pose(s,u);pts=anchors(a)
            x,y,z,r=camera(s,u,width,height)
            def screen(P):
                px=(P[0]+offset[0]-x)*z;py=(P[1]+offset[1]-y)*z;rad=math.radians(r)
                return [.5+(px*cos(rad)-py*sin(rad))/width,.5+(px*sin(rad)+py*cos(rad))/height]
            anchors2={k:screen(pts[k]) for k in ['palm','tip','eye']}
            X,H,ex,ey,gx,gy=solve(a)
            error=max(abs(hypot(X-ex,H-ey)-72),abs(hypot(ex-gx,ey-gy)-69))
            if error>.001:raise ValueError('arm stretch')
            bounds=['eye'] if s['pose']=='decision' else ['eye','palm','tip']
            margin=min(min(v,1-v) for k in bounds for v in anchors2[k])
            if margin<s['camera']['safe']:raise ValueError((s['shot_id'],i,margin,anchors2))
            rows.append(dict(frame=round(fps*s['start'])+i,**anchors2,margin=margin,arm_error=error,lid=a['lid'],wrist=a['wrist'],world_tip=pts['tip'],world_palm=pts['palm'],feet=pts['feet']))
    if doc['format']=='landscape':
        by={x['frame']:x for x in rows}
        assert by[120]['lid']==by[150]['lid']==0 and by[180]['lid']==1
        for k in ['world_palm','world_tip','wrist','feet']:assert by[287][k]==by[288][k]
    print(len(rows),'actor frames, minimum normalized margin',round(min(row['margin'] for row in rows),4))
    return rows
if __name__=='__main__':
    import sys
    for folder in sys.argv[1:]:
        project=Path(folder)
        write(project/'motion.json',inspect(read(project/'story.json')))

