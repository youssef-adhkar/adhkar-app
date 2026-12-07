import re,glob,os,json,html
SCH=['ابن باز','ابن عثيمين','ابن تيمية','ابن القيم','ابن قدامة','النووي','الألباني','ابن حجر','القرطبي','الطبري','الشافعي','أحمد بن حنبل','مالك','أبو حنيفة','الشوكاني','ابن كثير','الذهبي','البيهقي','ابن الملقن','السعدي','الفوزان','ابن جبرين','البهوتي','ابن مفلح','ابن رجب']
def text_of(h):
    h=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>',' ',h)
    h=re.sub(r'(?i)<br\s*/?>|</p>|</div>|</h[1-6]>','\n',h)
    h=re.sub(r'(?s)<[^>]+>',' ',h)
    h=html.unescape(h)
    return re.sub(r'[ \t\u00a0]+',' ',h)
def strip_d(s):
    out=[];map_=[]
    for i,ch in enumerate(s):
        c=ord(ch)
        if (0x64B<=c<=0x652) or c in (0x670,0x640) or (0x6D6<=c<=0x6ED): continue
        out.append(ch);map_.append(i)
    return ''.join(out),map_
PAT=re.compile(r'(?:وسئل الشيخ|وسئل|قال الشيخ|قال)\s+('+'|'.join(map(re.escape,SCH))+r')')
def norm(s): return re.sub(r'\s+',' ',s).strip()
tot=0; withattr=0; attrs=0; fails=0; mfs=0
for f in sorted(glob.glob('/tmp/mw/*.html'), key=lambda p:int(os.path.basename(p).split('.')[0])):
    raw=text_of(open(f,encoding='utf-8',errors='ignore').read())
    page=norm(raw)
    n,mp=strip_d(raw)
    ms=list(PAT.finditer(n))
    tot+=1
    got=[]
    for k,m in enumerate(ms):
        s=mp[m.start()]
        e_n = ms[k+1].start() if k+1<len(ms) else min(len(n), m.end()+700)
        seg=norm(raw[s:mp[min(e_n,len(mp)-1)]])
        seg=re.split(r'انتهى', seg)[0].strip()
        if len(seg)<25: continue
        if seg not in page: fails+=1; continue
        got.append({'who':m.group(1),'t':seg[:400]})
    if got: withattr+=1; attrs+=len(got)
    if re.search('متفق عليه', n): mfs+=1
    if got: print(os.path.basename(f), [g['who'] for g in got])
print('---'); print('pages',tot,'with_attr',withattr,'attrs',attrs,'verify_fail',fails,'mf_pages',mfs)
