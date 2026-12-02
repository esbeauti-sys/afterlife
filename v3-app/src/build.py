import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(d,f)).read()
css='\n'.join(r(f) for f in ['style.css','onboard.css','home.css','comm.css','store.css','emo.css','settings.css','tut.css','ai.css'])
js='\n'.join(r(f) for f in ['kit.js','people.js','core.js','data.js','onboard.js','home.js','life.js','comm.js','store.js','emo.js','settings.js','tut.js','ai.js','cloud.js','main.js'])
out=r('shell.html').replace('/*CSS*/',css).replace('/*JS*/',js)
open(os.path.join(d,'..','index.html'),'w').write(out); print(len(out))
