import re,json,shutil,os
SRC='/home/claude/semaine/app.html';OUT='/home/claude/plume-web'
t=open(SRC).read()
_V=json.load(open('/home/claude/semaine/vnum.json'));t=t.replace('__VN__',f"{_V['major']}.{_V['minor']}").replace('__VD__',_V['date'])
i=t.index('<script>\n');j=t.rindex('</script>')
head_body=t[:i];code=t[i+len('<script>\n'):j];tail=t[j+len('</script>'):]
cfg={'id':'__UID__','name':'','cats':[],'template':[],'posts':[],'mine':[],'goal':'','gainGoal':300}
code=code.replace('const CONFIG=__CONFIG__;','const CONFIG='+json.dumps(cfg)+';CONFIG.id=window.PLUME_UID||"local";')
PUSH_URL=open('/home/claude/semaine/push/url.txt').read().strip() if os.path.exists('/home/claude/semaine/push/url.txt') else ''
head_body=head_body.replace('__TITLE__','Plume')
head_body=head_body.replace('<script type="application/json" id="claude-artifacts-manifest">{"permissions":["notifications","menu-bar","overlay"]}</script>',
 '<script>window.PLUME_PUSH={url:"__PUSH_URL__"};</script>\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#fbf4f6" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#141016" media="(prefers-color-scheme: dark)">\n<link rel="icon" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<script>try{var k=localStorage.getItem("plume-icon");if(k&&k!=="rose"){document.querySelector("link[rel=apple-touch-icon]").href="icons/alt/"+k+"-180.png";document.querySelector("link[rel=icon]").href="icons/alt/"+k+"-192.png"}}catch(e){}</script>\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="default">\n<meta name="apple-mobile-web-app-title" content="Plume">\n<link rel="stylesheet" href="login.css">')
head_body=re.sub(r'<meta name="claude:search"[^>]*>\n','',head_body)
login=open('/home/claude/semaine/web/login.html').read()
html=head_body+login+'<script src="land.js"></script>\n<script type="module" src="boot.js"></script>\n'+tail
html=html.replace('__PUSH_URL__',PUSH_URL)
import hashlib
def _v(f):
    src='/home/claude/semaine/web/'+f
    return hashlib.sha1(open(src,'rb').read()).hexdigest()[:8] if os.path.exists(src) else '0'
html=html.replace('window.PLUME_PUSH={','window.PLUME_APPV="'+hashlib.sha1(code.encode()).hexdigest()[:8]+'";window.PLUME_PUSH={',1)
html=html.replace('href="login.css"','href="login.css?v='+_v('login.css')+'"').replace('src="boot.js"','src="boot.js?v='+_v('boot.js')+'"').replace('src="land.js"','src="land.js?v='+_v('land.js')+'"').replace('src="app.js"','src="app.js?v='+hashlib.sha1(code.encode()).hexdigest()[:8]+'"')
open(OUT+'/index.html','w').write(html)
open(OUT+'/version.json','w').write(json.dumps({'v':hashlib.sha1(code.encode()).hexdigest()[:8]}))
open(OUT+'/app.js','w').write(code)
for f in ['land.js','updates.json','boot.js','sw.js','manifest.webmanifest','login.css','firestore.rules','LISEZMOI.md','copier.html','confidentialite.html','firebase-config.js','.nojekyll']:
    src='/home/claude/semaine/web/'+f
    if os.path.exists(src) and not (f=='firebase-config.js' and os.path.exists(OUT+'/'+f) and 'REMPLACE' not in open(OUT+'/'+f).read()):
        shutil.copy(src,OUT+'/'+f)
shutil.copy('/home/claude/semaine/nuit.jpg',OUT+'/nuit.jpg')
shutil.copytree('/home/claude/semaine/web/icons',OUT+'/icons',dirs_exist_ok=True)
shutil.copy('/home/claude/ext/plume-extension.zip',OUT+'/plume-extension.zip')
print('web ok',len(html),len(code))
