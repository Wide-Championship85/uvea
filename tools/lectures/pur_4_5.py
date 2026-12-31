import json
B,R,G="#185a94","#b8252a","#1d6f42"
A='path/to/AI-Studio-header-file.txt'  # header file with narration + camCues (the drawing code is generated below)
F=open(A).read().split('\n')
H4='\n'.join(F[1:43])   # lines 2..43
H5='\n'.join(F[46:88])  # lines 47..88
def opts(o): return ", { "+", ".join(f"{k}: {json.dumps(v,ensure_ascii=False)}" for k,v in o.items())+" }" if o else ""
class Sc:
    def __init__(s,i,start,end,title,tw):
        s.x=295+1800*(i%3); s.y=115+800*(i//3); s.start,s.end=start,end; s.groups=[]; s.title=title; s.tw=tw
    def g(s,*calls,w=None):
        wt=w if w is not None else max(1,sum(len(c[3])/20 if c[0]=='T' else 0.3 for c in calls)); s.groups.append((wt,list(calls)))
    def emit(s):
        o=[f"// ===== SCENE: {s.title} (t = {s.start} to {s.end} s) ====="]
        o.append(f'handHighlight({s.x}, {s.y+25}, {s.tw}, {s.start+0.5}, 2.0);')
        o.append(f'handText({s.x}, {s.y}, {json.dumps(s.title,ensure_ascii=False)}, {s.start+0.5}, 2.5, {{ size: 44, title: true }});')
        tot=sum(w for w,_ in s.groups); t0=s.start+3.5; span=(s.end-5)-t0; cur=t0
        for w,calls in s.groups:
            slot=span*w/tot
            for k,c in enumerate(calls):
                st=cur+min(slot*0.8,k*0.25 if c[0]!='T' else k*0.6)
                o.append(fmt(c,round(st,1)))
            cur+=slot
        return '\n'.join(o)+'\n'
def fmt(c,t):
    k=c[0]
    if k=='T':
        _,x,y,h,op=c; d=round(min(4.0,max(1.0,len(h)/16)),1)
        return f'handText({x}, {y}, {json.dumps(h,ensure_ascii=False)}, {t}, {d}{opts(op)});'
    if k in('L','A'):
        _,x1,y1,x2,y2,op=c; fn='handLine' if k=='L' else 'handArrow'
        return f'{fn}({x1}, {y1}, {x2}, {y2}, {t}, 0.8{opts(op)});'
    if k=='B':
        _,x,y,w,h,op=c; return f'handBox({x}, {y}, {w}, {h}, {t}, 1.5{opts(op)});'
    if k=='C':
        _,x,y,rx,ry,op=c; return f'handCircle({x}, {y}, {rx}, {ry}, {t}, 1.2{opts(op)});'
def T(x,y,h,size=23,color=None,**kw):
    op={"size":size}; 
    if color: op["color"]=color
    op.update(kw); return ('T',x,y,h,op)
def L(x1,y1,x2,y2,c=None,w=2.5):
    op={"width":w}; 
    if c: op["color"]=c
    return ('L',x1,y1,x2,y2,op)
def Ar(x1,y1,x2,y2,c=None,w=2.5):
    op={"width":w}; 
    if c: op["color"]=c
    return ('A',x1,y1,x2,y2,op)
def Bx(x,y,w,h,c=None,wd=2.5):
    op={"width":wd}; 
    if c: op["color"]=c
    return ('B',x,y,w,h,op)
def Ci(x,y,rx,ry,c=None,w=2.5):
    op={"width":w}; 
    if c: op["color"]=c
    return ('C',x,y,rx,ry,op)
def U(x,y,w,h,c=B):  # U-tube: two arms + bottom
    return [L(x,y,x,y+h,c),L(x+w,y,x+w,y+h,c),L(x,y+h,x+w,y+h,c)]
S4=[]
# ---- Lecture 4
s=Sc(0,0,44,"8.9.1 Detection of C and H",620); x,y=s.x,s.y
s.g(T(x,y+67,"Organic compounds contain <b>carbon and hydrogen</b>;",24,B),T(x,y+99,"may also contain O, N, S, halogens and P.",24,B))
s.g(T(x,y+150,"Heat the compound with <b>copper(II) oxide</b>:",25,G,weight=700))
s.g(T(x,y+197,"C + 2CuO → 2Cu + <b>CO<sub>2</sub></b>",24),T(x,y+231,"CO<sub>2</sub> + Ca(OH)<sub>2</sub> → CaCO<sub>3</sub>↓ + H<sub>2</sub>O",24),T(x+640,y+231,"lime-water turns <b>turbid</b>",23,R))
s.g(T(x,y+287,"2H + CuO → Cu + <b>H<sub>2</sub>O</b>   (H<sub>2</sub> + CuO → Cu + H<sub>2</sub>O)",23),T(x,y+321,"5H<sub>2</sub>O + CuSO<sub>4</sub> → CuSO<sub>4</sub>·5H<sub>2</sub>O",24),T(x+640,y+321,"anhydrous CuSO<sub>4</sub>: <b>white → blue</b>",23,R))
s.g(Bx(x-10,y+370,1010,100,B),T(x+10,y+384,"<b>C</b> → CO<sub>2</sub> → lime-water turbid",24,B),T(x+10,y+424,"<b>H</b> → H<sub>2</sub>O → anhydrous CuSO<sub>4</sub> turns blue",24,B))
S4.append(s)
s=Sc(1,44,88,"8.9.2 Lassaigne's Test",520); x,y=s.x,s.y
s.g(T(x,y+67,"Detects <b>N, S, halogens and P</b>.",25,B))
s.g(T(x,y+115,"They are <b>covalently bonded</b> → cannot be detected directly.",23),T(x,y+147,"Fuse the compound with <b>sodium metal</b> → <b>ionic</b> salts:",23,G))
s.g(T(x,y+200,"Na + C + N → <b>NaCN</b>      2Na + S → <b>Na<sub>2</sub>S</b>",24),T(x,y+235,"Na + X → <b>NaX</b>   (X = Cl, Br or I)    (each on heating, Δ)",24))
s.g(T(x,y+290,"Boil fused mass with <b>distilled water</b> →",24,B),T(x,y+322,"<b>sodium fusion extract</b>",26,B,weight=700))
s.g(Bx(x-10,y+375,1010,110,R),T(x+10,y+388,"<b>Why fuse with sodium? (Ex. 8.26)</b> covalent N, S, X → ionic NaCN, Na<sub>2</sub>S, NaX",21,R),T(x+10,y+422,"<b>Ex. 8.29:</b> CCl<sub>4</sub> gives no white ppt with AgNO<sub>3</sub> directly because it is covalent.",21))
S4.append(s)
s=Sc(2,88,136,"8.9.2(A) Test for Nitrogen",620); x,y=s.x,s.y
s.g(T(x,y+67,"Boil fusion extract with <b>FeSO<sub>4</sub></b>, then acidify with",23,B),T(x,y+99,"<b>conc. H<sub>2</sub>SO<sub>4</sub></b> → <b>Prussian blue</b> colour = N present.",23,B))
s.g(T(x,y+155,"<b>Step 1:</b>  6CN<sup>−</sup> + Fe<sup>2+</sup> → [Fe(CN)<sub>6</sub>]<sup>4−</sup>",24),T(x,y+189,"sodium hexacyanidoferrate(II) forms first",21,G))
s.g(T(x,y+240,"<b>Step 2:</b> on heating with conc. H<sub>2</sub>SO<sub>4</sub>, some Fe<sup>2+</sup> → Fe<sup>3+</sup>",23))
s.g(T(x,y+280,"3[Fe(CN)<sub>6</sub>]<sup>4−</sup> + 4Fe<sup>3+</sup> → <b>Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub>·xH<sub>2</sub>O</b>",24,G),T(x,y+315,"iron(III) hexacyanidoferrate(II) = <b>Prussian blue</b>",22))
s.g(Bx(x-10,y+370,1010,80,R),T(x+10,y+386,"<b>Ex. 8.37:</b> formula of Prussian blue = <b>Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub></b>",24,R))
S4.append(s)
s=Sc(3,136,184,"8.9.2(B) Test for Sulphur",540); x,y=s.x,s.y
s.g(T(x,y+67,"<b>1. Lead acetate:</b> acidify extract with <b>acetic acid</b>,",23,B),T(x,y+99,"add lead acetate → <b>black PbS</b>:  S<sup>2−</sup> + Pb<sup>2+</sup> → PbS",23))
s.g(T(x,y+145,"Ex. 8.31: use <b>acetic acid, not H<sub>2</sub>SO<sub>4</sub></b> (H<sub>2</sub>SO<sub>4</sub> would give white PbSO<sub>4</sub>).",21,R))
s.g(T(x,y+195,"<b>2. Sodium nitroprusside:</b> <b>violet</b> colour:",23,B),T(x,y+227,"S<sup>2−</sup> + [Fe(CN)<sub>5</sub>NO]<sup>2−</sup> → [Fe(CN)<sub>5</sub>NOS]<sup>4−</sup>",23))
s.g(Bx(x-10,y+280,1010,170,R),T(x+10,y+292,"<b>When N and S are both present</b>",24,R),T(x+10,y+330,"Na + C + N + S → <b>NaSCN</b> (sodium thiocyanate)",23),T(x+10,y+364,"With Fe<sup>3+</sup>: <b>blood red</b> [Fe(SCN)]<sup>2+</sup>;  <b>no Prussian blue</b> (no free CN<sup>−</sup>)",22),T(x+10,y+398,"Excess Na: NaSCN + 2Na → NaCN + Na<sub>2</sub>S  (usual tests then work)",22,G))
S4.append(s)
s=Sc(4,184,230,"Halogens (C) and Phosphorus (D)",760); x,y=s.x,s.y
s.g(T(x,y+967-915+0,"",1),w=0.01) if False else None
s.g(T(x,y+67,"<b>Halogens:</b> acidify extract with <b>HNO<sub>3</sub></b>, add <b>AgNO<sub>3</sub></b>:",23,B),T(x,y+99,"X<sup>−</sup> + Ag<sup>+</sup> → <b>AgX</b>",24))
s.g(T(x,y+148,"<b>Cl:</b> <b>white</b> ppt, soluble in NH<sub>4</sub>OH",23,G),T(x,y+181,"<b>Br:</b> <b>yellowish</b> ppt, sparingly soluble",23,G),T(x,y+214,"<b>I:</b> <b>yellow</b> ppt, insoluble in NH<sub>4</sub>OH",23,G))
s.g(Bx(x-10,y+262,1010,70,R),T(x+10,y+274,"<b>Ex. 8.25:</b> if N or S is present, first boil with conc. HNO<sub>3</sub> (removes CN<sup>−</sup>, S<sup>2−</sup>)",20,R))
s.g(T(x,y+350,"<b>Phosphorus:</b> heat with <b>Na<sub>2</sub>O<sub>2</sub></b> (→ phosphate), boil with HNO<sub>3</sub>,",22,B),T(x,y+382,"add <b>ammonium molybdate</b> → <b>yellow</b> colour / ppt of (NH<sub>4</sub>)<sub>3</sub>PO<sub>4</sub>·12MoO<sub>3</sub>",22))
S4.append(s)
s=Sc(5,230,274,"All Qualitative Tests (Ex. 8.21)",740); x,y=s.x,s.y
rows=[("C and H","CuO; lime-water; anhydrous CuSO<sub>4</sub>","turbid; white → blue"),("Nitrogen","FeSO<sub>4</sub>, then conc. H<sub>2</sub>SO<sub>4</sub>","Prussian blue"),("Sulphur","acetic acid + lead acetate","black PbS"),("Sulphur","sodium nitroprusside","violet"),("N and S together","Fe<sup>3+</sup>","blood red [Fe(SCN)]<sup>2+</sup>"),("Cl / Br / I","HNO<sub>3</sub> + AgNO<sub>3</sub>","white / yellowish / yellow"),("Phosphorus","Na<sub>2</sub>O<sub>2</sub>, HNO<sub>3</sub>, ammonium molybdate","yellow ppt")]
s.g(Bx(x-10,y+55,1020,365,B),L(x-10,y+95,x+1010,y+95,B,2),L(x+250,y+55,x+250,y+420,B,1.5),L(x+690,y+55,x+690,y+420,B,1.5),T(x,y+62,"<b>Element</b>",21,B),T(x+262,y+62,"<b>Reagents</b>",21,B),T(x+702,y+62,"<b>Positive result</b>",21,B),w=1)
for i,(a,b,c) in enumerate(rows):
    yy=y+104+i*44
    s.g(T(x,yy,a,20,B),T(x+262,yy,b,19),T(x+702,yy,c,20,G if i%2==0 else R))
S4.append(s)
body4='\n'.join(s.emit() for s in S4)
# ---- Lecture 5
S5=[]
s=Sc(0,0,40,"8.10 Quantitative Analysis",640); x,y=s.x,s.y
s.g(T(x,y+67,"Finds the <b>mass per cent</b> of each element →",24,B),T(x,y+99,"needed for empirical and molecular formulae.",24,B))
s.g(T(x,y+150,"<b>Carbon and hydrogen</b> are estimated in one experiment:",24,G))
s.g(T(x,y+195,"Burn <b>m g</b> in excess O<sub>2</sub> and CuO:",23),T(x,y+229,"C<sub>x</sub>H<sub>y</sub> + (x + y/4)O<sub>2</sub> → xCO<sub>2</sub> + (y/2)H<sub>2</sub>O",24))
s.g(T(x,y+280,"H<sub>2</sub>O absorbed in <b>anhydrous CaCl<sub>2</sub></b> U-tube  (m<sub>1</sub> g)",22),T(x,y+312,"CO<sub>2</sub> absorbed in conc. <b>KOH</b> U-tube  (m<sub>2</sub> g)",22))
s.g(Bx(x-10,y+362,1010,110,R),T(x+10,y+374,"<b>% C = (12 × m<sub>2</sub> × 100) / (44 × m)</b>",25,R),T(x+10,y+420,"<b>% H = (2 × m<sub>1</sub> × 100) / (18 × m)</b>",25,R))
S5.append(s)
s=Sc(1,40,84,"Fig. 8.14: C and H Apparatus",680); x,y=s.x,s.y
yy=y+230
s.g(T(x,yy-70,"Pure dry O<sub>2</sub>",21,B),Ar(x,yy,x+110,yy,B))
s.g(L(x+110,yy-30,x+520,yy-30,None),L(x+110,yy+30,x+520,yy+30,None),L(x+110,yy-30,x+110,yy+30,None),T(x+160,yy-100,"Combustion tube",21,B))
s.g(Bx(x+175,yy+5,60,24,R,2),T(x+110,yy+40,"Sample in <b>Pt boat</b>",19,R))
s.g(Bx(x+280,yy-24,150,48,R,2),T(x+300,yy+75,"<b>CuO</b> pellets (heated)",19,G),T(x+330,yy-62,"<b>Furnace</b>",19,R))
s.g(Ar(x+520,yy,x+560,yy,B),*U(x+560,yy-60,50,100,B),T(x+490,yy+50,"<b>Anhydrous CaCl<sub>2</sub></b>",19,B),T(x+500,yy+78,"U-tube → H<sub>2</sub>O",19))
s.g(L(x+610,yy-60,x+760,yy-60,B),*U(x+760,yy-60,50,100,G),T(x+730,yy+50,"<b>conc. KOH</b>",19,G),T(x+730,yy+78,"U-tube → CO<sub>2</sub>",19),Ar(x+810,yy-60,x+880,yy-60,G),T(x+885,yy-75,"excess O<sub>2</sub>",19))
s.g(Bx(x-10,y+370,1010,100,R),T(x+10,y+382,"<b>Ex. 8.30:</b> CO<sub>2</sub> is acidic, so it reacts with basic KOH:",22,R),T(x+10,y+420,"2KOH + CO<sub>2</sub> → K<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O",24))
S5.append(s)
s=Sc(2,84,126,"Problem 8.20: % of C and H",580); x,y=s.x,s.y
s.g(T(x,y+67,"Given: <b>m = 0.246 g</b>,   CO<sub>2</sub> (m<sub>2</sub>) = <b>0.198 g</b>,",24,B),T(x,y+99,"H<sub>2</sub>O (m<sub>1</sub>) = <b>0.1014 g</b>",24,B))
s.g(T(x,y+160,"% C = (12 × 0.198 × 100) / (44 × 0.246)",24),T(x,y+200,"<b>= 21.95%</b>",30,G))
s.g(T(x,y+270,"% H = (2 × 0.1014 × 100) / (18 × 0.246)",24),T(x,y+310,"<b>= 4.58%</b>",30,G))
s.g(Bx(x-10,y+370,1010,70,R),T(x+10,y+384,"Check: use 12/44 for C and 2/18 for H",22,R))
S5.append(s)
s=Sc(3,126,172,"8.10.2 Nitrogen: Dumas Method",700); x,y=s.x,s.y
s.g(T(x,y+67,"Heat compound with <b>CuO</b> in an atmosphere of <b>CO<sub>2</sub></b>:",23,B),T(x,y+99,"C<sub>x</sub>H<sub>y</sub>N<sub>z</sub> + (2x + y/2)CuO → xCO<sub>2</sub> + (y/2)H<sub>2</sub>O + (z/2)N<sub>2</sub> + (2x + y/2)Cu",20))
s.g(T(x,y+148,"Nitrogen oxides are reduced to N<sub>2</sub> over <b>heated Cu gauze</b>.",22),T(x,y+180,"Gases collected over <b>aq. KOH</b> (absorbs CO<sub>2</sub>); N<sub>2</sub> collects on top.",22))
s.g(T(x,y+236,"V<sub>1</sub> mL at T<sub>1</sub> K, p<sub>1</sub> = atm. pressure − aqueous tension",22,B),T(x,y+270,"V (STP) = p<sub>1</sub>V<sub>1</sub> × 273 / (760 × T<sub>1</sub>)",24))
s.g(Bx(x-10,y+330,1010,130,R),T(x+10,y+344,"22400 mL N<sub>2</sub> at STP weighs <b>28 g</b>",24,R),T(x+10,y+390,"<b>% N = (28 × V × 100) / (22400 × m)</b>",26,R))
S5.append(s)
s=Sc(4,172,220,"Fig. 8.15: Dumas Apparatus",620); x,y=s.x,s.y
yy=y+170
s.g(T(x,yy-70,"CO<sub>2</sub> in",21,B),Ar(x,yy,x+60,yy,B))
s.g(L(x+60,yy-28,x+620,yy-28),L(x+60,yy+28,x+620,yy+28),L(x+60,yy-28,x+60,yy+28),Bx(x+120,yy-40,440,80,R,2),T(x+260,yy-85,"Combustion tube in <b>furnace</b>",19,R))
s.g(Bx(x+80,yy-18,40,36,B,2),T(x+55,yy+50,"<b>CuO</b> gauze",18,B),Bx(x+170,yy-18,80,36,G,2),T(x+150,yy+50,"<b>Compound + CuO</b>",18,G),Bx(x+300,yy-18,90,36,B,2),T(x+300,yy+78,"<b>Coarse CuO</b>",18,B),Bx(x+450,yy-18,60,36,R,2),T(x+425,yy+50,"<b>Reduced Cu</b> gauze",18,R))
s.g(Ar(x+620,yy,x+700,yy,B),L(x+700,yy-60,x+700,yy+30,B),T(x+640,yy-95,"Gases to nitrometer",19,B))
s.g(L(x+740,y+250,x+740,y+470,B),L(x+830,y+250,x+830,y+470,B),L(x+740,y+470,x+830,y+470,B),L(x+700,yy,x+700,y+440,B,2),L(x+700,y+440,x+740,y+440,B,2))
s.g(L(x+740,y+300,x+830,y+300,G,2),T(x+845,y+270,"<b>N<sub>2</sub></b> collects on top",19,G),T(x+845,y+345,"<b>aq. KOH</b> absorbs CO<sub>2</sub>",19,G),T(x+845,y+420,"Hg (mercury seal)",19,R),Ci(x+785,y+440,35,18,R,2))
S5.append(s)
s=Sc(5,220,266,"Problem 8.21: % of Nitrogen",620); x,y=s.x,s.y
s.g(T(x,y+67,"<b>m = 0.3 g</b>;  N<sub>2</sub> = <b>50 mL</b> at <b>300 K</b>, <b>715 mm</b>; aq. tension = <b>15 mm</b>",22,B))
s.g(T(x,y+120,"p<sub>1</sub> = 715 − 15 = <b>700 mm</b>   (trap: subtract aqueous tension)",23,R))
s.g(T(x,y+175,"V (STP) = (273 × 700 × 50) / (300 × 760)",24),T(x,y+212,"<b>= 41.9 mL</b>",28,G))
s.g(T(x,y+275,"% N = (28 × 41.9 × 100) / (22400 × 0.3)",24),T(x,y+312,"<b>= 17.46%</b>",32,G))
s.g(Bx(x-10,y+380,1010,70,B),T(x+10,y+395,"Remember: 22400 mL of N<sub>2</sub> at STP = 28 g",22,B))
S5.append(s)
body5='\n'.join(s.emit() for s in S5)
import re
def write(path,header,body):
    open(path,'w',encoding='utf-8').write(header+'\n'+body+'\n}\n});\n')
d='/home/claude/uvea/site/lectures/pur/'
write(d+'lecture-4.js',H4,body4); write(d+'lecture-5.js',H5,body5)
print(H4[:60].replace('\n',' | ')); print(H5[:60].replace('\n',' | ')); print(H4.strip().split('\n')[-1][:40])
