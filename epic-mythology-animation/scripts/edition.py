from ink import *
from copy import deepcopy
def edition(vertical=False):
    doc=read(ROOT/'examples/sample_story.json')
    doc.update(title='The Awakening of the Divine Warrior • II',edition=2)
    data=[
      ([800,440,.97],[800,454,1.086],None,0,1,'portal',[]),
      ([1027,487,3.42],[1029,469,3.84],'decision',5,.53,'eye',[[.52,'silk']]),
      ([1041,494,1.35],[1048,438,1.72],'salute',2,.82,'blade',[[.61,'grip'],[1.17,'silk'],[3.16,'ring']]),
      ([1000,458,1.36],[824,439,.945],'oath',0,.70,'oath',[])]
    for s,(start,end,key,dof,stop,focus,cues) in zip(doc['shots'],data):
        s.update(pose=key,focal_point=focus,cues=cues,blocking={'keeper':{'x':984,'y':790}},palette='dawn2',light=dict(sun='ffdc83',bloom=.42,rays=.48),effects=[],fade_frames=12)
        s['camera'].update({'from':start,'to':end,'stop':stop,'dof':dof,'ease':'smooth','safe':.055,'parallax':[.025,.23,.4,.68,.84,1,1.48],'focus':'actor'})
    doc['shots'][0]['effects']=[dict(name='mist',x=800,y=697,spread=750,count=19,speed=26,size=127,opacity=.075)]
    doc['shots'][2]['effects']=[dict(name='dust',x=983,y=804,start=1.5,duration=2.5,count=25,size=43,opacity=.054,spread=163)]
    if vertical:
        s=deepcopy(doc['shots'][2]);doc.update(title='The lamp keeper',format='vertical',shots=[s])
        s.update(scene_id='V',shot_id='V1',start=0,end=3,duration=3,action='lower',pose='lower',sound='wind',effects=[],cues=[[.43,'silk'],[2.32,'grip']],objective='The warrior turns his attention to the lamp',focal_point='lamp',lamp=[1194,561,1.2])
        s['camera'].update(movement='tilt',portrait=[[1065,443,1.35],[1066,490,1.39]],stop=.88,dof=3)
    return doc
if __name__=='__main__':
    for v in (False,True):write(ROOT/'examples'/('lamp.json' if v else 'awakening_v2.json'),edition(v))

