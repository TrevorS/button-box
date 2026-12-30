"""Builds dist/: the installable web app. Needs playwright and Chrome to draw the icon and launch screens."""
import os,re,shutil,hashlib,json,http.server,threading,functools
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=R+'/dist'
shutil.rmtree(D,ignore_errors=True);[os.makedirs(D+'/'+p) for p in('js','css','img')]
for d in('js','css'):
    for f in os.listdir(f'{R}/{d}'):shutil.copy(f'{R}/{d}/{f}',f'{D}/{d}/{f}')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=functools.partial(Quiet,directory=R)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8199),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
SIZES=[(440,956,3),(420,912,3),(402,874,3),(430,932,3),(393,852,3),(428,926,3),(390,844,3),(414,896,3),(414,896,2),(375,812,3),(375,667,2)]
# One idea, a few filled shapes, crisp edges, no baked-in shadows or shine: iOS adds the light itself.
ICON="""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="100%%" height="100%%" style="position:fixed;inset:0;display:block"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#c763a6"/><stop offset="1" stop-color="#6d2158"/></linearGradient><linearGradient id="o" x2="0" y2="1"><stop stop-color="#ffdc7d"/><stop offset="1" stop-color="#f0a32c"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#g)"/><g transform="translate(512 512) scale(%s)"><circle r="440" fill="#fff" opacity=".16"/><circle r="372" fill="url(#o)"/><circle r="282" fill="#fff" opacity=".26"/><g fill="#8a4a12"><circle cx="-122" cy="-122" r="62"/><circle cx="122" cy="-122" r="62"/><circle cx="-122" cy="122" r="62"/><circle cx="122" cy="122" r="62"/></g><g stroke="#fff6e6" stroke-width="86" stroke-linecap="round"><path d="M122-122L-122 122" opacity=".86"/><path d="M-122-122L122 122"/></g></g></svg>"""
# The launch screen is the first screen with nothing in it yet: same bars, same cards, no logo, no words.
BLANK="""body,#tabs{--bg:light-dark(#f2f2f7,#101014)!important}*{color:transparent!important;animation:none!important;transition:none!important}canvas,svg,#now{visibility:hidden}#wk,#up{display:block!important}#soon{display:none!important}.foot,#bar>i{visibility:hidden}.feature{background:var(--card)!important;box-shadow:none!important}#navA{visibility:hidden}.get{visibility:hidden}"""
INSET={956:(62,34),874:(62,34),912:(62,34),932:(59,34),852:(59,34),926:(47,34),844:(47,34),896:(48,34),812:(50,34),667:(20,0)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('google-chrome'))
    g=b.new_page(viewport={'width':1024,'height':1024})
    for n,s,k in(('icon-180',180,1),('icon-192',192,1),('icon-512',512,1),('icon-1024',1024,1),('icon-maskable',512,.8),('favicon',64,1.08)):
        g.set_viewport_size({'width':s,'height':s});g.set_content('<body style="margin:0">'+ICON%k);g.screenshot(path=f'{D}/img/{n}.png')
    links=[]
    for w,h_,d in SIZES:
        for mode in('light','dark'):
            c=b.new_context(viewport={'width':w,'height':h_},device_scale_factor=d,has_touch=True,is_mobile=True,color_scheme=mode,service_workers='block');c.add_init_script("localStorage.setItem('bbox.hi','1')");q=c.new_page();q.goto('http://127.0.0.1:8199/index.html');t,o=INSET[h_]
            q.evaluate(f"document.documentElement.style.setProperty('--t','{t}px');document.documentElement.style.setProperty('--b','{o}px')");q.add_style_tag(content=BLANK);q.wait_for_timeout(250)
            f=f'img/launch-{w}x{h_}@{d}-{mode}.png';q.screenshot(path=f'{D}/{f}');c.close();links.append(f'<link rel="apple-touch-startup-image" href="{f}" media="screen and (device-width:{w}px) and (device-height:{h_}px) and (-webkit-device-pixel-ratio:{d}) and (orientation:portrait) and (prefers-color-scheme:{mode})">')
    # What a link to the app looks like in Messages: a thread through four buttons, and Pip. The hello stays a surprise.
    c=b.new_context(viewport={'width':1200,'height':630},color_scheme='light',service_workers='block');c.add_init_script("localStorage.setItem('bbox.hi','1')");q=c.new_page();q.goto('http://127.0.0.1:8199/index.html');q.wait_for_timeout(400)
    q.evaluate('''()=>{P=null;const v=document.createElement('canvas');v.style.cssText='position:fixed;inset:0;z-index:99;width:1200px;height:630px';document.body.append(v);paint(v,(c,w,h)=>{const g=c.createRadialGradient(420,200,40,600,315,760);g.addColorStop(0,'#7b3560');g.addColorStop(.55,'#5c2446');g.addColorStop(1,'#3d1430');c.fillStyle=g;c.fillRect(0,0,w,h);const f=felt(),p=c.createPattern(f,'repeat');p.setTransform(new DOMMatrix().scale(1/f.d));c.fillStyle=p;c.fillRect(0,0,w,h);const X=[175,400,625,850],y=300,r=92;[['o',0],['y',2],['t',1],['l',3]].forEach(([k,s],i)=>btn(c,X[i],y,r,C[k],s));thread(c,175,y,850,y,24,'#fff5e2');tail(c,850,y,955,y-78,-.55,'#fff5e2',15,150);needle(c,955,y-78,-.55,150);pip(c,1040,590,250,{mood:'glad',hat:2});c.fillStyle='#fff5e2';c.font='800 74px ui-rounded,-apple-system,Inter,system-ui,sans-serif';c.textAlign='left';c.fillText('Button Box',88,545)})}''');q.wait_for_timeout(100);q.screenshot(path=D+'/img/card.png');c.close()
    b.close()
json.dump({"id":"./","name":"Button Box","short_name":"Button Box","description":"A cozy puzzle of buttons, thread and cross stitch.","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","background_color":"#f2f2f7","theme_color":"#f2f2f7","categories":["games"],"icons":[{"src":"img/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"img/icon-512.png","sizes":"512x512","type":"image/png"},{"src":"img/icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(D+'/manifest.webmanifest','w'),indent=1)
U=os.environ.get('SITE_URL','').rstrip('/');U=U and U+'/'
head=f'<meta name="description" content="A cozy puzzle of buttons, thread and cross stitch.">\n<meta property="og:title" content="Button Box">\n<meta property="og:description" content="A cozy puzzle of buttons, thread and cross stitch.">\n<meta property="og:type" content="website">\n<meta property="og:image" content="{U}img/card.png">\n<meta name="twitter:card" content="summary_large_image">\n'+'<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="img/favicon.png">\n<link rel="apple-touch-icon" href="img/icon-180.png">\n'+'\n'.join(links)
src=re.sub(r'<meta name="claude:search"[^>]*>\n','',open(R+'/index.html').read());open(D+'/index.html','w').write(src.replace('<!--pwa-->',head))
core=['./','index.html','manifest.webmanifest','img/icon-180.png','img/icon-192.png','img/favicon.png']+sorted(f'{d}/{f}' for d in('css','js') for f in os.listdir(f'{D}/{d}'))
v=hashlib.sha1(b''.join(open(f'{D}/{f}','rb').read() for f in core[1:])).hexdigest()[:10]
open(D+'/sw.js','w').write("""/* Everything is kept on the phone, so the box opens instantly and offline. A new build replaces it whole on the next launch. */
const V='button-box-%s',CORE=%s;
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('button-box-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
"""%(v,json.dumps(core)))
srv.shutdown();print('built',v,sum(os.path.getsize(os.path.join(a,f)) for a,_,fs in os.walk(D) for f in fs)//1024,'KB')
