from PIL import Image
import shutil,os
for n in ['question','fenetre','barres','image','f916','f169','f45','f11','hero','texture']:
    p=f'r2/{n}.png'
    if not os.path.exists(p+'.o'):shutil.copy(p,p+'.o')
    i=Image.open(p+'.o').convert('RGB')
    lut=[]
    for lo in (8,9,13):lut+=[max(0,min(255,round((v-40)*(255-lo)/215+lo))) for v in range(256)]
    i.point(lut).save(p)
