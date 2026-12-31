import subprocess
subprocess.run('google-chrome --headless --no-sandbox --disable-gpu --hide-scrollbars --window-size=2000,17400 --virtual-time-budget=9000 --screenshot=board.png file:///root/w/b/board.html',shell=True,capture_output=True)
from PIL import Image
im=Image.open('board.png').convert('RGB')
Z=[('f916',1080,1920),('f169',1920,1080),('f45',1080,1350),('f11',1080,1080),('carte1',1020,660),('carte2',1020,660),('devis',1000,1414),('slide',1600,900),('bi',1600,900),('site',1600,1000),('post1',1080,1350),('post2',1080,1350),('post3',1080,1350),('avatars',1200,400)]
import os;os.makedirs('o',exist_ok=True);y=0
S=Image.new('RGB',(2000,1080),'#777');x=0;Y=0
for n,w,h in Z:
    c=im.crop((0,y,w,y+h));c.save(f'o/{n}.png');y+=h+20
    t=c.resize((int(w*340/h),340))
    if x+t.width>2000:x=0;Y+=355
    S.paste(t,(x,Y));x+=t.width+12
S.save('s.png')
