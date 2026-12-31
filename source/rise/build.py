from titres import clean,PERS
import re,json,unicodedata,glob
from collections import Counter
src=open(glob.glob('/mnt/user-data/uploads/*attachment.txt')[0],encoding='utf-8').read()
P={"David Goggins":["goggins"],"Jocko Willink":["jocko"],"Jordan Peterson":["jordan peterson"],"Gary Vaynerchuk":["gary v","garyvee","parcours gary"],"Andy Frisella":["frisella"],"Robert Greene":["robert greene"],"Bob Proctor":["bob proctor"],"Robert Kiyosaki":["kiyosaki"],"Grant Cardone":["grant cardone"],"Dan Lok":["dan lok"],"Darren Hardy":["darren hardy"],"Simon Sinek":["sinek"],"Sadhguru":["sadhguru"],"Shi Heng Yi":["shi heng yi"],"Kobe Bryant":["kobe bryant"],"Ed Mylett":["ed mylett"],"Robin Sharma":["robin sharma"],"Joe Dispenza":["dispenza"],"Andrew Tate":["andrew tate"],"Jaspreet Singh":["jaspreet"],"Brian Tracy":["brian tracy"],"Nir Eyal":["nir eyal"],"Edmund Hulse":["edmund hulse"],"Elliott Hulse":["elliott hulse"],"Eric Thomas":["eric thomas"],"Tim Grover":["tim grover"],"Chadd Wright":["chadd wright"],"Alex Hormozi":["hormozi"],"Arnold Schwarzenegger":["arnold"],"Dorian Yates":["dorian yates"],"Mike Tyson":["mike tyson"],"Joe Rogan":["joe rogan"],"Bedros Keuilian":["bedros"],"James Lawrence":["james lawrence"],"TD Jakes":["td jakes"],"Patrick Bet-David":["bet-david"],"John Assaraf":["assaraf"],"Tim Ferriss":["ferriss"],"Lewis Howes":["lewis howes"],"Rich Roll":["rich roll"],"Steve Harvey":["steve harvey"],"Jim Kwik":["jim kwik"],"Daniel Amen":["daniel amen"],"Elon Musk":["elon musk"],"Phil Heath":["phil heath"],"David Icke":["david icke"],"Dan Peña":["dan pena"],"Dostoïevski":["dostoievski"],"Friedrich Nietzsche":["nietzsche","nietzche"],"Ryan Michler":["michler"],"William Hollis":["hollis"],"Georges St-Pierre":["georges st-pierre"]}
for _x in PERS: P.setdefault(_x,None)
n=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))
for k in P: P[k]=P[k] or [n(k)]
cat=None;mod=0;out=[];left=[];decl={}
for l in src.splitlines():
    l=l.strip()
    if not l: continue
    if m:=re.match(r'Module (\d)',l): cat='Immersion';mod=int(m[1]);continue
    if l=='Décryptages': cat=l;mod=0;continue
    if m:=re.match(r'(Discipline|Productivité|Argent|Relations|Mental|Corps et esprit) \((\d+)\)$',l): cat=m[1];decl[cat]=int(m[2]);continue
    m=re.match(r'(?:Leçon )?(\d+) - (?:(.*) - )?https://www\.youtube\.com/watch\?v=([\w-]{11})$',l)
    if not m: left.append(l);continue
    t=m[2] or f'Module {mod}, leçon {m[1]}'
    f=''.join(k for e,k in(('🎧','a'),('📖','m'),('⛔','c')) if e in t)
    t=re.sub(r'\s+',' ',re.sub('[🎧📖⛔]','',t)).strip()
    who=[p for p,a in P.items() if any(x in n(t) for x in a)]
    if cat=='Décryptages': t=re.sub(r' \(('+'|'.join(map(re.escape,P))+r')\)$','',t)
    o=t
    if cat not in('Immersion','Décryptages'): t=clean(t,P)
    out.append([m[3],cat,int(m[1]),t,who,f,mod]+([o] if n(o).replace("'",'’')!=n(t) else []))
c=Counter(v[1] for v in out);print(len(out),c);print('ecarts',{k:(c[k],d) for k,d in decl.items() if c[k]!=d});print('non lues',left)
print('flags',Counter(x for v in out for x in v[5]),'doublons',[k for k,q in Counter(v[0] for v in out).items() if q>1])
print(Counter(p for v in out for p in v[4]).most_common())
data='[\n'+',\n'.join(json.dumps(v,ensure_ascii=False) for v in out)+'\n]'
DU=[int(x) for x in open('durees.txt').read().replace('\n',',').strip(',').split(',')];assert len(DU)==len(out);assert out[DU.index(0)][0]=='NcTH6z3Yj2c'
TPL=open('template2.html',encoding='utf-8').read().replace('/*DUREES*/','['+','.join(map(str,DU))+']')
open('site/index.html','w',encoding='utf-8').write(TPL.replace('/*DATA*/[]',data.replace('</','<\\/')))
