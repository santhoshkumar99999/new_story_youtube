from camera_engine import *
from character_manager import load
from PIL import Image
def board(project,doc,out):
    doc['_art']=str(project/'art')
    cast=load(project);w,h=preset('render_presets')[doc['format']];h=round(480*h/w)
    sheet=Image.new('RGB',(960,h*((len(doc['shots'])+1)//2)))
    for i,s in enumerate(doc['shots']):
        im=frame(doc,s,.68*s['duration'],480,h,cast)
        im.save(str(project/'art'/(s['shot_id']+'.png')),sk.kPNG)
        sheet.paste(Image.fromarray(im.toarray(colorType=sk.ColorType.kRGBA_8888_ColorType)),(480*(i%2),h*(i//2)))
    sheet.save(out/'storyboard.jpg',quality=94)
if __name__=='__main__':
    import sys
    project=Path(sys.argv[1]);board(project,read(project/'story.json'),project)

