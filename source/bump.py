import json,datetime,os
p='/home/claude/semaine/vnum.json'
d=json.load(open(p)) if os.path.exists(p) else {'major':2,'minor':0}
d['minor']+=1
n=datetime.datetime.utcnow()+datetime.timedelta(hours=1)
M=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']
d['date']=f"{n.day} {M[n.month-1]} {n.year}, {n.hour}h{n.minute:02d}"
json.dump(d,open(p,'w'),ensure_ascii=False);print(d)
