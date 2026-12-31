import re,unicodedata
n=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c)).replace('’',"'")
X=["Khabib","Usain Bolt","Nick Bare","Tyson Fury","Francis Ngannou","Cristiano Ronaldo","Michael Jordan","Will Smith","Taylor Swift","Abel","Caïn","Georges St. Pierre","John Danaher","Conor McGregor","Mark Cuban","TikTok","Mr Beast","Ryan Thomas","Judson Brewer","Reggie Rivers","William McRaven","Idris Elba","Cal Newport","Steven Kotler","Stephen Duneier","John Doerr","Rushion McDonald","Mark Prince","Rick Warren","Ivan Joseph","John Maxwell","William King Hollis","Robert Herjavec","Eddy Zhong","Tilman Fertitta","Mike Adams","Julian Treasure","Alexandre Soljenitsyne","Paul Bloom","CT Fletcher","Mark Manson","Wesley Grant","Andrew Huberman","Diogène de Synope","Lao Tzu","Carl Jung","Clay Routledge","Eddie Jaku","Nick Vujicic","Daniel Levitin","Darryll Stinson","Wim Hof","Mooji","Jason Wilson","Eckhart Tolle","Matthew Walker","Scott Geller","Tai Lopez","Steven Pressfield","James Clear","Dorian Yates","Hamza","Jay Shetty","Josh Kaufman","Jim Cathcart","Steve Jobs","Tony Robbins","UFC","Shaolin","Goggins","Jordan","Arnold","Dan Koe","Motivaction","Internet","Y","Disciply"]
PERS=[x for x in X if x not in("Abel","Caïn","TikTok","UFC","Shaolin","Goggins","Jordan","Arnold","Motivaction","Internet","Y","Disciply","Georges St. Pierre","William King Hollis","Taylor Swift","Michael Jordan")]
FAUTES=[("boutton","bouton"),("sytème","système"),("disours","discours"),("boulverser","bouleverser"),("boulversante","bouleversante"),("innarêtable","inarrêtable"),("démistifions","démystifions"),("reussissent","réussissent"),("reussite","réussite"),("liberte","liberté"),("indetronnable","indétrônable"),("priorités|prioritées","priorités"),("ferra","fera"),("ethique","éthique"),("voila","voilà"),("grace","grâce"),("coeur","cœur"),("realiser","réaliser"),("reveiller","réveiller"),("aprivoiser","apprivoiser"),("controle","contrôle"),("hopital","hôpital"),("batir","bâtir"),("ca","ça"),("desert","désert"),("problemes","problèmes"),("réalite","réalité"),("deja","déjà"),("éxécutes","exécutes"),("construit ton","construis ton"),("apprend à","apprends à"),("coté obscur","côté obscur"),("innarêtable","inarrêtable"),("pas a côté","pas à côté"),("lever a 04h30","lever à 4h30"),("329km","329 km"),("rappelle toi","rappelle-toi"),("dépêche toi","dépêche-toi"),("es tu","es-tu"),("gentillesse = faiblesse","gentillesse = faiblesse"),("georges st. pierre","Georges St-Pierre"),("de eric","d’Eric"),("de usain","d’Usain"),("en français le","le")]
DROP=re.compile(r'^(francais|fancais|fr|en francais|motivation|motivaction|motivation - fr|motivation / fr|education|discours emblem?atiques?|discours embleatique|pensee constructive|conseils pour reussir|masterclass|non censure|declic|official audio|prt|ep\. \d+)$')
FIX={"VOILA POURQUOI TU DOIS TE LEVER A 04H30 !":"Voilà pourquoi tu dois te lever à 4h30","#81 Gary Vaynerchuk":None}
def low(w):  # mot tout en capitales vers minuscules
    c=re.sub(r'[^A-Za-zÀ-ÿŒœ]','',w)
    return w.lower() if c and c==c.upper() and w not in('X10',) else w
def clean(t,people):
    names=sorted(set(people)|set(X),key=len,reverse=True); nn={n(x) for x in names}
    if t.startswith('#'): return re.sub(r'\s*(veg bak|wmv|WMV)\b','',t).strip()
    t=unicodedata.normalize('NFC',t); o=t; t=re.sub(r'[☆🥇💔]','',t)
    t=re.sub(r'\[[^\]]*\]','',t); part=''
    if m:=re.search(r'\(?\b(?:Partie|Prt\.?|Part\.?)\s*(\d+(?:/\d+)?)\)?',t,re.I): part=m[1]; t=t.replace(m[0],' ')
    t=re.sub(r"\((?:en )?fran[cç]ais\)|\((?:non censur[ée]|d[ée]clic|motivation|relation)\)",'',t,flags=re.I)
    t=re.sub(r'\((?:David Goggins|Official Audio|vraiment)\)',lambda m:m[0] if 'vrai' in m[0] else '',t).replace('enfoiré David Goggins','enfoiré').replace('version 1','').replace('VERSION 1','').replace('Discours Emblématique','')
    seg=[s.strip(' -|/.') if not s.strip().endswith('...') else s.strip(' -|/') for s in re.split(r'\s[|━/]\s*|\s+-\s+|\s-$',t)]
    def drop(s):
        k=n(s).strip(' !'); 
        return not k or DROP.match(k) or k in nn or all(p.strip() in nn for p in re.split(r'[/&]',k))
    keep=[s for s in seg if not drop(s)] or [seg[0]]
    t=', '.join(keep) if len(keep)<3 else ', '.join(keep)
    for x in names:   # « … ! Steve Harvey »
        t=re.sub(r'([!?.)])\s*(?:'+re.escape(x)+r')(?:\s+(?:fr|fran[cç]ais))?\s*$',r'\1',t,flags=re.I)
    t=re.sub(r'([!?])\s*(FR|Fr|Fran[cç]ais|Motivation|Gary Vee|Friedrich Nietzche|Eckhart Tolle & Sadhguru)\s*$',r'\1',t)
    t=' '.join(t.split()).lower()
    for a_,b_ in FAUTES: t=re.sub(r'(?<![\wà-ÿœ])'+a_+r'(?![\wà-ÿœ])',b_,t)
    for x in names: t=re.sub(r'(?<![\wÀ-ÿ])'+re.escape(x)+r'(?![\wÀ-ÿ])',x,t,flags=re.I)
    t=re.sub(r'\s*!+\s*$','',t); t=re.sub(r'!{2,}','!',t); t=re.sub(r'\s+([,.])',r'\1',t).strip(' ,-')
    t=re.sub(r"(\d) ?%",r"\1 %",t)
    t=re.sub(r"^([\"«(\s]*)([a-zà-ÿœ])",lambda m:m[1]+m[2].upper(),t)
    t=re.sub(r"([.!?]\s+[\"(]?)([a-zà-ÿ])",lambda m:m[1]+m[2].upper() if '...' not in m[1] else m[0],t)
    t=t.replace("'", "’").replace('n°','n° ').replace('n°  ','n° ')
    return t+(f' ({part})' if part and part not in t else '')
