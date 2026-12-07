import re,json
t=open('/home/claude/semaine/app.html').read()
for f,title in [('jennifer','Plume'),('marion','Plume de Marion')]:
    p=f'/home/claude/semaine/{f}.html';old=open(p).read()
    cfg=json.loads(re.search(r'const CONFIG=(\{.*?\});\n',old).group(1))
    cfg={'id':cfg['id'],'name':'','cats':[],'template':[],'posts':[],'mine':[],'goal':'','gainGoal':cfg.get('gainGoal',300)}
    open(p,'w').write(t.replace('__TITLE__',title).replace('__CONFIG__',json.dumps(cfg,ensure_ascii=False)))
print('ok')
