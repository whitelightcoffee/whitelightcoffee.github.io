# 把字型切成小塊，讓瀏覽器只下載用得到的字
import sys,glob,os,re
from fontTools.ttLib import TTFont
from fontTools import subset
out=sys.argv[1]; textdir=sys.argv[2]
os.makedirs(out,exist_ok=True)
for f in glob.glob(out+'/*.woff2'): os.remove(f)
static=set(map(chr,range(32,127)))|set('，。、？！：；「」『』（）〈〉《》｜／—…～·－')
for f in glob.glob(textdir+'/js/*.js')+glob.glob(textdir+'/index.html'): static|=set(open(f,encoding='utf8').read())
static={ord(c) for c in static if ord(c)>=32}
def big5rank(c):
    try: b=chr(c).encode('big5'); return int.from_bytes(b,"big")
    except UnicodeEncodeError: return 1<<20|c
css=[]
for src,fam,key in ((sys.argv[3],'Journey Hand','hand'),(sys.argv[4],'Journey Text','text')):
    cm=set(TTFont(src).getBestCmap())
    base=sorted(cm&static); base_set=set(base); rest=sorted(cm,key=big5rank)
    rest=[c for c in rest if c>=0x3000 or c<0x250]
    if key=='text': rest=[c for c in rest if big5rank(c)<1<<20 or c<0x3400]
    # 00 是遊戲固定文案用字，其餘字塊檔案固定不變，改文案時只有 00 和 fonts.css 會變
    chunks=[base]+[sorted(rest[i:i+220]) for i in range(0,len(rest),220)]
    for i,ch in [*enumerate(chunks)][1:]+[(0,base)]:
        t=TTFont(src,recalcTimestamp=False); o=subset.Options(); o.flavor='woff2'; o.layout_features=['kern','liga','ccmp']; o.hinting=False; o.notdef_outline=True; o.name_IDs=[0,1,2,3,4,5,6,13,14]; o.drop_tables+=['vhea','vmtx','BASE']
        s=subset.Subsetter(o); s.populate(unicodes=ch); s.subset(t)
        for r in list(t['name'].names):
            if r.nameID in(1,3,4,6,16): t['name'].setName(fam.replace(' ','') if r.nameID==6 else fam,r.nameID,r.platformID,r.platEncID,r.langID)
        t.flavor='woff2'; t.save(f'{out}/{key}-{i:02d}.woff2')
        rs=[];
        for c in ch if i==0 else [c for c in ch if c not in base_set]: # 範圍不重疊，才不會多下載
            if rs and c==rs[-1][1]+1: rs[-1][1]=c
            else: rs.append([c,c])
        ur=','.join(f'U+{a:X}' if a==b else f'U+{a:X}-{b:X}' for a,b in rs)
        if rs: css.append(f"@font-face{{font-family:'{fam}';src:url('../fonts/{key}-{i:02d}.woff2') format('woff2');font-display:swap;unicode-range:{ur}}}")
    print(fam,len(chunks))
open(textdir+'/css/fonts.css','w').write('/* 由 tools/fonts.py 產生，請勿手動修改 */\n'+'\n'.join(css)+'\n')
