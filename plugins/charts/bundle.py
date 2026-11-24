import re,subprocess,json,os
s=open('engine.js').read(); glue=open('glue.js').read()
head=s[:s.index('// ---------- helpers')]
helpers=s[s.index('// ---------- helpers'):s.index('// ---------- chart drawers')]+"const DRAW = {}\n"
body=s[s.index('// ---------- chart drawers'):]
parts=re.split(r'^//@ (.+)$',body,flags=re.M)
slices=[(parts[i].strip(),parts[i+1]) for i in range(1,len(parts),2)]
keys=dict(re.findall(r"(\w+): '([0-9a-f]{40})'",head))
AUTO={'line','area','scatter','radar','spark'}
charts=[k for k in keys]
sizes={}
for ch in charts:
    m=re.search(r"\n  %s: \{"%ch,head); start=m.start()+1
    nxt=re.search(r"\n  \w+: \{|\n\}",head[m.end():]); end=m.end()+nxt.start()
    entry=head[start:end].rstrip().rstrip(',')
    entry=entry.replace("%s: {"%ch,"%s: { id: '%s',%s"%(ch,ch," auto: 1," if ch in AUTO else ""),1)
    code="/* eslint-disable */\n// @ts-nocheck\nconst CHART = '%s'\nconst KEYS = { %s: '%s' }\nconst N = (k, l, o) => Object.assign({ k, l, t: 'num' }, o || {})\nconst L = (k, l, o) => Object.assign({ k, l, t: 'text' }, o || {})\nconst SPECS = {\n%s\n}\n"%(ch,ch,keys[ch],entry)
    code+=helpers
    for tag,txt in slices:
        tags=tag.split(',')
        if ch in tags or tag=='ALL': code+=txt
    code+=glue
    open('out/%s.src.js'%ch,'w').write(code)
    subprocess.run(['terser','out/%s.src.js'%ch,'-c','-m','--toplevel','--comments','/ts-nocheck|eslint-disable/','-f','max_line_len=900','-o','out/%s.ts'%ch],check=True)
    sizes[ch]=os.path.getsize('out/%s.ts'%ch)
print(sizes, sum(sizes.values()))
