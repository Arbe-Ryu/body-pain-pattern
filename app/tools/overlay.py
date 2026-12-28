import json,sys
from PIL import Image, ImageDraw
sys.path.insert(0,'.')
import regions_def as rd
g=rd.build()
for key,regs in g.items():
    sex,view=key.split('-')
    im=Image.open(f'../src/img/{sex[0]}-{view}-skin.jpg').convert('RGBA')
    ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
    for i,r in enumerate(regs):
        s=r['shape']; col=[(34,211,238,90),(249,115,22,90),(239,68,68,90),(45,212,191,90)][i%4]
        if s['t']=='e': d.ellipse([s['cx']-s['rx'],s['cy']-s['ry'],s['cx']+s['rx'],s['cy']+s['ry']],fill=col,outline=(255,255,255,200))
        else: d.polygon([tuple(p) for p in s['pts']],fill=col,outline=(255,255,255,200))
    Image.alpha_composite(im,ov).convert('RGB').save(f'/tmp/ov-{key}.jpg')
