"""Plays every picture thousands of times to choose its tray, gold and silver.
Serve the project folder on port 8123, delete the TRAY line in js/levels.js, then run this."""
import json
from playwright.sync_api import sync_playwright
JS='''i=>{const p=allPics[i],want=[7,8,9,10,11,11][i]??Math.round(11+(i-5)*8.5/42),L=makeLevel(pic(p,20),LV[p],0),b=tune(L,want,'bb'+p,36,110);return [p,b.seed,b.gold,b.silver,+b.hit.toFixed(2),want]}'''
out={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('http://localhost:8123/tools/rules.html');g.wait_for_timeout(300)
    for i in range(48):
        r=g.evaluate(JS,i); out[r[0]]=r[1:4]; print(i+1,*r,end=' | ')
    print()
    print(g.evaluate('''()=>{const o=[];const t=performance.now();for(let d=0;d<14;d++){const k=new Date(Date.UTC(2026,11,29+d)).toISOString().slice(0,10),g=pic(allPics[(d*7)%48],20),f=dailyPlan(k,g),L=makeLevel(g,f,0),w=[17,7,8,10,12,13,15][new Date(k+'T12:00').getDay()],b=tune(L,w,k,5,40);o.push(DOWS[new Date(k+'T12:00').getDay()]+' '+L.mat.filter(Boolean).join('+')+' '+(L.board||'')+' g'+b.gold+' s'+b.silver)}return o.join(' | ')+' '+((performance.now()-t)/14).toFixed(0)+'ms each'}'''))
s=open('js/levels.js').read()
s+='/* tray seed, gold, silver: found by tools/tune.py, which plays each picture thousands of times */\nconst TRAY='+json.dumps(out,separators=(',',':'))+';\n'
open('js/levels.js','w').write(s)
