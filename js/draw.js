/* ---------- colour, thread, cloth ---------- */
const $=id=>document.getElementById(id), rnd=n=>Math.random()*n, ri=n=>Math.floor(rnd(n)), TAU=Math.PI*2;
const C={r:'#b3264f',o:'#ec6a58',y:'#f2b135',g:'#5a9a50',m:'#2f6148',s:'#93cddb',t:'#1f7480',w:'#fff5e2',b:'#80502f',k:'#3a2233',p:'#f3a9a6',l:'#a68cc6',h:'#c9dd9a',n:'#d9a066',d:'#2f3d6b',e:'#b7b4c4',f:'#ffd3a8',K:'#2f1a29',P:'#f08f97'};
const NAMES={r:'berry',o:'coral',y:'marigold',g:'leaf',m:'moss',s:'sky',t:'teal',w:'cream',b:'brown',k:'plum',p:'blush',l:'lilac',h:'lime',n:'tan',d:'navy',e:'silver',f:'peach'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const shadeMemo={};
function shade(h,a){const k=h+a;return shadeMemo[k]||(shadeMemo[k]=hex(rgb(h).map(v=>a<0?v*(1+a):v+(255-v)*a)))}
const alpha=(h,a)=>`rgba(${rgb(h)},${a})`;
let CLOTH='#fdf8ef',WEAVE='#e9dccb',INK='#3d1230',PATCH='#fff6ee',DEEP='#e99f92';
function readTheme(){const s=document.createElement('span');s.style.setProperty('transition','none','important');document.body.append(s);const g=v=>{s.style.color=`var(${v})`;const m=getComputedStyle(s).color.match(/[\d.]+/g);return hex(m.slice(0,3).map(Number))};
  CLOTH=g('--cloth');WEAVE=g('--weave');INK=g('--ink');PATCH=g('--patch');DEEP=g('--deep');s.remove()}
const DPR=()=>Math.min(3,window.devicePixelRatio||1);
function line(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
/* one twisted thread from a to b, lit from the top left */
function thread(c,x1,y1,x2,y2,w,col,sh=1){
  c.lineCap='round';
  if(sh)line(c,x1+w*.12,y1+w*.28,x2+w*.12,y2+w*.28,w,'rgba(50,20,40,.22)');
  line(c,x1,y1,x2,y2,w,shade(col,-.22));line(c,x1-w*.06,y1-w*.08,x2-w*.06,y2-w*.08,w*.78,col);
  const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  if(w>3.2){c.lineCap='butt';const st=w*.62;for(let d=st*.4;d<L;d+=st){const px=x1+ux*d,py=y1+uy*d;line(c,px-uy*w*.34-ux*w*.2,py+ux*w*.34-uy*w*.2,px+uy*w*.34+ux*w*.2,py-ux*w*.34+uy*w*.2,Math.max(.6,w*.1),alpha(shade(col,-.35),.5))}c.lineCap='round'}
  line(c,x1-w*.16,y1-w*.2,x2-w*.16,y2-w*.2,w*.2,alpha(shade(col,.6),.75));
}
const sprites=new Map();
function sprite(col,s,kind){const d=DPR(),k=col+s+kind+d;let v=sprites.get(k);if(v)return v;if(sprites.size>400)sprites.clear();
  v=document.createElement('canvas');const p=Math.ceil(s*1.5);v.width=v.height=Math.ceil(p*d);const c=v.getContext('2d');c.scale(d,d);c.translate((p-s)/2,(p-s)/2);
  const a=s*.13,b=s*.87,w=s*.31;
  if(kind!=='\\')thread(c,a,b,b,a,w,col);
  if(kind!=='/')thread(c,a,a,b,b,w,col);
  v.p=p;sprites.set(k,v);return v}
function stitch(c,x,y,s,col,kind='x',sc=1){const v=sprite(col,s,kind),p=v.p*sc;c.drawImage(v,x+s/2-p/2,y+s/2-p/2,p,p)}
function weave(s){const d=DPR(),k='W'+s+CLOTH+d;let v=sprites.get(k);if(v)return v;v=document.createElement('canvas');v.width=v.height=Math.round(s*d);const c=v.getContext('2d');c.scale(v.width/s,v.width/s);
  c.fillStyle=CLOTH;c.fillRect(0,0,s,s);c.strokeStyle=WEAVE;c.lineWidth=Math.max(.5,s*.035);
  for(let i=1;i<4;i++){c.globalAlpha=.75;c.beginPath();c.moveTo(s*.16,s*i/4);c.lineTo(s*.84,s*i/4);c.moveTo(s*i/4,s*.16);c.lineTo(s*i/4,s*.84);c.stroke()}
  c.globalAlpha=1;c.fillStyle=shade(WEAVE,-.25);for(const[x,y]of[[0,0],[s,0],[0,s],[s,s]]){c.beginPath();c.arc(x,y,s*.085,0,TAU);c.fill()}
  sprites.set(k,v);return v}
/* cloth with a pinked edge */
function cloth(c,x,y,w,h,s,pad=10){const z=6;c.save();c.beginPath();const X=x-pad,Y=y-pad,W=w+pad*2,H=h+pad*2,nx=Math.round(W/z/2)*2,ny=Math.round(H/z/2)*2;
  for(let i=0;i<nx;i++)c.lineTo(X+W*i/nx,Y+(i%2?0:3));for(let i=0;i<ny;i++)c.lineTo(X+W-(i%2?0:3),Y+H*i/ny);
  for(let i=0;i<nx;i++)c.lineTo(X+W-W*i/nx,Y+H-(i%2?0:3));for(let i=0;i<ny;i++)c.lineTo(X+(i%2?0:3),Y+H-H*i/ny);c.closePath();
  c.save();soft(c,'rgba(60,20,45,.26)',9,3);c.fillStyle=CLOTH;c.fill();c.restore();
  if(s){c.clip();const p=c.createPattern(weave(s),'repeat');p.setTransform(new DOMMatrix().translate(x,y).scale(s/weave(s).width));c.fillStyle=p;c.fillRect(X,Y,W,H)}c.restore()}
const soft=(c,col,blur,dy)=>{c.shadowColor=col;c.shadowBlur=blur*DPR();c.shadowOffsetY=dy*DPR()};
function hoop(c,x,y,r,s){const k=Math.max(.45,Math.min(1.15,r/150));c.save();soft(c,'rgba(60,25,50,.3)',13*k,6*k);c.beginPath();c.arc(x,y,r+3+7*k,0,TAU);c.fillStyle='#b67c45';c.fill();c.restore();c.save();
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=CLOTH;c.fill();c.clip();const p=c.createPattern(weave(s),'repeat');p.setTransform(new DOMMatrix().translate(x-r/1.13,y-r/1.13).scale(s/weave(s).width));c.fillStyle=p;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
/* two beech rings, one inside the other, closed with a little brass screw */
function hoopRing(c,x,y,r){const k=Math.max(.45,Math.min(1.15,r/150)),R=r+3,g=c.createLinearGradient(x-R*.7,y-R*.7,x+R*.7,y+R*.7);[[0,'#f3cb96'],[.45,'#dca86c'],[1,'#bd8248']].forEach(a=>g.addColorStop(...a));const ring=(q,w,f)=>{c.lineWidth=w;c.strokeStyle=f;c.beginPath();c.arc(x,y,q,0,TAU);c.stroke()};
  const v=c.createRadialGradient(x,y,r*.86,x,y,r);v.addColorStop(0,'rgba(70,35,30,0)');v.addColorStop(1,'rgba(70,35,30,.2)');c.fillStyle=v;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  ring(R,14.5*k,g);ring(R-1.6*k,1.3*k,'rgba(110,60,25,.5)');ring(R-.4*k,.8*k,'rgba(255,236,205,.55)');ring(R-7*k,.9*k,'rgba(110,60,25,.45)');ring(R+7*k,.9*k,'rgba(110,60,25,.35)');
  c.lineWidth=.7*k;for(const[q,a,b]of[[3.4,.3,1.5],[4.8,2,3.2],[2.4,3.5,5],[-3.6,.9,2.3],[-4.8,4.1,5.7],[-3,2.8,3.7]]){c.strokeStyle='rgba(120,70,30,.28)';c.beginPath();c.arc(x,y,R+q*k,a,b);c.stroke()}
  c.lineCap='round';c.lineWidth=1.8*k;c.strokeStyle='rgba(255,248,232,.7)';c.beginPath();c.arc(x,y,R+4.4*k,3.5,4.35);c.stroke();
  const Y=y-R-6*k,rr=(X,Yy,w,h,q,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(X,Yy,w,h,q);c.fill()},b=c.createLinearGradient(0,Y-6*k,0,Y+7*k);[[0,'#fbe7a6'],[.4,'#e0b04a'],[1,'#a87322']].forEach(a=>b.addColorStop(...a));c.save();c.shadowColor='rgba(60,25,50,.3)';c.shadowBlur=3*DPR();c.shadowOffsetY=1.5*DPR();rr(x-10*k,Y-5*k,7*k,14*k,2*k,b);rr(x+3*k,Y-5*k,7*k,14*k,2*k,b);c.restore();rr(x-13*k,Y-3*k,28*k,5.6*k,2.4*k,b);rr(x+13*k,Y-6*k,6.5*k,11.6*k,2.2*k,b);c.strokeStyle='rgba(110,70,15,.45)';c.lineWidth=.8*k;for(let i=0;i<3;i++){c.beginPath();c.moveTo(x+(14.8+i*1.6)*k,Y-5*k);c.lineTo(x+(14.8+i*1.6)*k,Y+4.8*k);c.stroke()}}
/* the pattern printed on the cloth: a wash of color with a fine cross where each stitch will go */
function printed(c,x,y,s,col){c.fillStyle=alpha(col,s>7?.34:.5);c.fillRect(x+.25,y+.25,s-.5,s-.5);if(s<=7)return;c.strokeStyle=alpha(shade(col,-.12),.42);c.lineWidth=s*.11;c.lineCap='round';c.beginPath();c.moveTo(x+s*.27,y+s*.73);c.lineTo(x+s*.73,y+s*.27);c.moveTo(x+s*.27,y+s*.27);c.lineTo(x+s*.73,y+s*.73);c.stroke()}
function needle(c,x,y,ang,L=54){c.save();c.translate(x,y);c.rotate(ang);c.lineCap='round';line(c,3,5,L,5,4,'rgba(50,20,40,.2)');
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-3.4,L-3,-3);c.arc(L-3,0,3,-1.57,1.57);c.quadraticCurveTo(L*.5,3.4,0,0);c.fillStyle='#8f97a6';c.fill();
  line(c,5,-.8,L-10,-1.5,1.3,'#fff');line(c,L-9,0,L-4,0,1.7,'#4c5262');c.restore()}
/* slack thread from a stitch to the needle's eye */
function tail(c,x1,y1,x,y,ang,col,w=3,L=54){const ex=x+Math.cos(ang)*(L-6),ey=y+Math.sin(ang)*(L-6),d=Math.hypot(ex-x1,ey-y1);c.lineCap='round';
  const q=(o,ww,cc)=>{c.strokeStyle=cc;c.lineWidth=ww;c.beginPath();c.moveTo(x1,y1+o);c.quadraticCurveTo((x1+ex)/2,(y1+ey)/2+Math.max(10,60-d*.25)+o,ex,ey+o);c.stroke()};
  q(2,w,'rgba(50,20,40,.18)');q(0,w,shade(col,-.15));q(-w*.2,w*.35,shade(col,.4))}
function knit(c,x,y,w,h,col){/* one V */
  for(const d of[-1,1]){const cx=x+w/2;c.beginPath();c.moveTo(cx,y+h*1.12);c.bezierCurveTo(cx+d*w*.1,y+h*.55,cx+d*w*.2,y+h*.1,cx+d*w*.36,y-h*.1);c.bezierCurveTo(cx+d*w*.56,y+h*.05,cx+d*w*.52,y+h*.55,cx,y+h*1.12);
    c.fillStyle=d<0?col:shade(col,-.1);c.fill();c.strokeStyle=shade(col,-.32);c.lineWidth=Math.max(.7,w*.035);c.stroke();
    line(c,cx+d*w*.12,y+h*.72,cx+d*w*.34,y+h*.14,w*.06,alpha(shade(col,.55),.65))}}
/* a wooden spool, turned and lit like everything else in the box */
function spool(c,x,y,w,col){const Q=[14,24,36,50,64,100].find(k=>k>=w-1)||w,v=memo('spool'+col+Q,Q*1.4,Q*1.45,c=>{const d=DPR(),T=Q*.18,wood=[lin(214),lin(150),lin(88)],th=rgb(col).map(lin);c.save();soft(c,'rgba(28,4,22,.5)',Q*.09,Q*.05);c.fillStyle='rgba(28,4,22,.5)';c.beginPath();c.roundRect(Q*.24,T+Q*.72,Q*.92,Q*.22,Q*.08);c.fill();c.restore();
  const g=turned(Math.ceil(Q*1.4*d),Math.ceil(Q*1.45*d),v=>Q*d*(v<.03||v>.97?.45:v<.2||v>.8?.48:.40),T*d,Q*.96*d,(u,v)=>{const end=v<.2||v>.8,q=end?0:Math.sin((v*17+u*.35)*Math.PI*2),nx=u*.96,ny=(end?(v<.05||(v>.8&&v<.84)?-.6:v>.95||(v<.2&&v>.16)?.55:0):q*.55),l=Math.hypot(nx,ny,Math.sqrt(Math.max(.05,1-nx*nx))),X=nx/l,Y=ny/l,Z=Math.sqrt(Math.max(0,1-X*X-Y*Y)),wr=Math.max(0,(X*LX+Y*LY+Z*LZ+.35)/1.35),s=Math.pow(Math.max(0,X*HZ[0]+Y*HZ[1]+Z*HZ[2]),end?40:14)*(end?.4:.12),shadow=!end&&v<.29?.55+.45*sstep(.2,.29,v):1,k=(.2+1.0*wr)*shadow,b=end?wood:th,gr=end?1+.08*Math.sin(u*9+v*60):1;return b.map(q=>q*k*gr+s)});c.drawImage(g,0,0,Q*1.4,Q*1.45)}),z=w/Q;c.drawImage(v,x-Q*.7*z,y-(Q*.18+Q*.49)*z,Q*1.4*z,Q*1.45*z)}
function button4(c,x,y,r,col){c.fillStyle='rgba(60,15,45,.22)';c.beginPath();c.arc(x+1,y+r*.2,r,0,TAU);c.fill();c.fillStyle=shade(col,-.2);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle=col;c.beginPath();c.arc(x-r*.05,y-r*.08,r*.9,0,TAU);c.fill();c.fillStyle=shade(col,-.12);c.beginPath();c.arc(x,y,r*.66,0,TAU);c.fill();
  c.fillStyle=shade(col,-.55);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.arc(x+a*r*.24,y+b*r*.24,r*.12,0,TAU);c.fill()}}
/* ---------- sound ---------- */
let ac,noise,muted=false;const store={get(k,d){try{return JSON.parse(localStorage.getItem('bbox.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bbox.'+k,JSON.stringify(v))}catch{}}};
muted=store.get('muted',false);
let bus=null;
function audio(){if(muted)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const sr=ac.sampleRate;noise=ac.createBuffer(1,sr*.4,sr);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd(2)-1;
  /* everything plays into one soft room: a little direct sound, a longer warm tail */
  bus=ac.createGain();const out=ac.createDynamicsCompressor(),wet=ac.createGain(),lp=ac.createBiquadFilter(),room=ac.createConvolver(),ir=ac.createBuffer(2,sr*1.9,sr);out.threshold.value=-14;out.ratio.value=3;for(let k=0;k<2;k++){const q=ir.getChannelData(k);let y=0;for(let i=0;i<q.length;i++){const t=i/sr,f=.55-.42*Math.min(1,t/1.1);y+=((rnd(2)-1)-y)*f;q[i]=y*Math.exp(-t*3.4)*(t<.012?t/.012:1)}}room.buffer=ir;lp.type='lowpass';lp.frequency.value=5200;wet.gain.value=.55;bus.connect(lp);lp.connect(out);lp.connect(room);room.connect(wet);wet.connect(out);out.connect(ac.destination)}if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}}
function hiss(f,q,dur,g,type='bandpass',at=0){const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain();s.buffer=noise;b.type=type;b.frequency.setValueAtTime(f,t);b.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b).connect(v).connect(bus);s.start(t,rnd(.2),dur)}
function tone(f,dur,g,type='sine',at=0,to){const t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v).connect(bus);o.start(t);o.stop(t+dur+.02)}
const live=()=>!muted&&ac&&ac.state==='running'&&bus;let lastPop=0;
/* one tine of the music box. n: semitones above middle C */
function tine(n,g=.13,at=0,long=1){if(!live())return;const f=523.25*Math.pow(2,n/12);tone(f,1.25*long,g,'sine',at);tone(f*2.003,.55*long,g*.26,'sine',at);tone(f*4.02,.20,g*.16,'sine',at);tone(f*5.43,.09,g*.12,'sine',at);tone(f/2,.5,g*.14,'sine',at);hiss(3600,1.4,.014,g*.35,'bandpass',at)}
/* a button dropped into a wooden tray */
function knock(p=1,g=.10){if(!live())return;tone(205*p,.075,g,'sine',0,128*p);tone(610*p,.03,g*.32,'triangle');hiss(1900*p,1.6,.022,g*.5)}
function pop(p=1){if(!live())return;const n=performance.now();if(n-lastPop<30)return;lastPop=n;tone(880*p,.05,.035,'sine',0,1240*p);hiss(5200,1.2,.03,.035)}
function swish(){if(live()){hiss(1500,1.1,.18,.07);hiss(2600,1.4,.12,.04,'bandpass',.05)}}
function click(p=1){if(!live())return;tone(980*p,.03,.03,'sine');hiss(2400,2,.016,.035)}
const CHORD=[0,4,7,12,16,19,24];let KEY=0;
function chime(k=3){for(let i=0;i<k;i++)tine(CHORD[i]+KEY,.10,i*.085,1.2)}
function dull(){if(live()){tone(150,.13,.10,'sine',0,108);hiss(500,1,.05,.05)}}
/* ---------- a tune in every drawer ----------
   Each button on the thread plays the next note, so a long thread plays more of the song, and a whole picture plays it through.
   All old enough to belong to everyone. Semitones from the key note; beats are for the finish. */
const TUNES={
 garden:{key:0,n:[0,0,7,7,9,9,7,5,5,4,4,2,2,0,7,7,5,5,4,4,2,7,7,5,5,4,4,2,0,0,7,7,9,9,7,5,5,4,4,2,2,0],b:[1,1,1,1,1,1,2,1,1,1,1,1,1,3]},/* Twinkle, Twinkle, Little Star, 1761 */
 kitchen:{key:5,n:[0,2,4,0,0,2,4,0,4,5,7,4,5,7,7,9,7,5,4,0,7,9,7,5,4,0,0,-5,0,0,-5,0],b:[1,1,1,1,1,1,1,1,1,1,2,1,1,2]},/* Frere Jacques */
 sea:{key:-2,n:[7,16,14,12,14,12,9,7,4,7,16,14,12,12,11,12,14,7,16,14,12,14,12,9,7,4,7,9,14,12,11,9,11,12],b:[1,1.5,.5,1,1,1,1,1,3]},/* My Bonnie, 1881 */
 woods:{key:2,n:[0,0,0,2,4,2,0,4,2,2,0,0,0,0,2,4,2,0,4,2,2,0,2,2,2,2,-3,-3,2,0,-1,-3,-5,0,0,0,2,4,2,0,4,2,2,0],b:[1,1,1,1,2,2,1,1,1,1,3]},/* Au clair de la lune */
 wardrobe:{key:-3,n:[0,3,5,7,8,7,5,2,-2,0,2,3,0,0,-1,0,2,-1,-5,0,3,5,7,8,7,5,2,-2,0,2,3,2,0,-1,-3,-1,0,0],b:[1,2,1,1.5,.5,1,2,1,1.5,.5,1,2]},/* Greensleeves, 1580 */
 night:{key:-3,n:[4,4,7,4,4,7,4,7,12,11,9,9,7,2,4,5,2,2,4,5,2,5,11,9,7,11,12],b:[.5,.5,2,.5,.5,2,.5,.5,1,1.5,.5,1,2]},/* Brahms, Lullaby, 1868 */
 far:{key:0,n:[4,4,5,7,7,5,4,2,0,0,2,4,4,2,2,4,4,5,7,7,5,4,2,0,0,2,4,2,0,0],b:[1,1,1,1,1,1,1,1,1,1,1,1,1.5,.5,2]},/* Beethoven, Ode to Joy, 1824 */
 sewing:{key:-3,n:[7,6,7,6,7,2,5,3,0,-9,-5,0,2,-5,-1,2,3,-5,7,6,7,6,7,2,5,3,0,-9,-5,0,2,-5,3,2,0],b:[.5,.5,.5,.5,.5,.5,.5,.5,2]},/* Beethoven, Fur Elise, 1810 */
 mine:{key:2,n:[16,14,12,11,9,7,9,11,12,11,12,4,2,7,4,5,4,0,2,11,12,16,19,21,17,16,14,17,16,14,12,11,9,7,5,4,2,5,4,2],b:[2,2,2,2,2,2,2,3]}};/* Pachelbel, Canon in D */
/* the opening of the drawer's tune, with a slow left hand, for a picture well made */
function finale(c,gold){const T=TUNES[c]||TUNES.garden;let t=.05;const q=gold?.27:.29;T.b.forEach((b,i)=>{tine(T.n[i]+T.key,.13,t,1.5);if(gold&&b>=1)tine(T.n[i]+T.key+12,.035,t+.02,1);if(i%4===0)tine((i%8?-5:-12)+T.key,.07,t,2.2);t+=b*q});[0,4,7,12].forEach((n,i)=>tine(n+T.key-(i<1?12:0),.08,t+i*.07,2.2));return t}
/* ---------- pictures, drawn as shapes on a 20 by 20 square ---------- */
const el=(cx,cy,rx,ry=rx)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
const bx=(a,b,c,d)=>(x,y)=>x>=a&&x<c&&y>=b&&y<d;
const pg=(...p)=>(x,y)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const PICS={
 cottage:['s',['y',el(16,4,2.4)],['w',el(4,4,2.6,1.1)],['w',el(5.5,3.2,1.6,1.1)],['h',el(3,17,9,7.5)],['g',el(16,18.5,10,8)],['b',bx(12,5,13.5,9)],['w',bx(6,10,14,17)],['r',pg([4.4,10.6],[10,4.6],[15.6,10.6])],['b',bx(9,13,11,17)],['y',bx(7,12,8,14)],['y',bx(12,12,13,14)],['m',bx(0,17,20,20)],['n',pg([9,17],[11,17],[13,20],[7,20])],['p',bx(3,17,4,18)],['o',bx(16,17,17,18)],['p',bx(18,18,19,19)]],
 robin:['h',['w',el(16,4,2.8,1.2)],['b',bx(0,16,20,18)],['m',pg([15,16],[19,12],[20,16])],['g',el(17.5,14,1.8,1.3)],['b',pg([7,9],[1,12.6],[2,14.4],[8,14])],['b',el(9.5,10.5,4.7,5.1)],['b',el(12,6.6,3.3,3.1)],['o',el(11.4,11.6,3.4,3.9)],['o',el(13.2,7.8,2,2)],['w',el(10.6,14.2,1.9,1.3)],['n',el(7.2,11.2,2.3,2.7)],['y',pg([15,6],[17.6,7.1],[15,8.2])],['k',bx(12,5,13,6)],['y',bx(9,15,10,16)],['y',bx(11,15,12,16)]],
 teacup:['p',['w',el(9,17,7.8,1.6)],['l',bx(0,16.2,20,20)],['w',el(9,17,8,1.7)],['t',el(15,11,3,3.2)],['p',el(15,11,1.5,1.7)],['t',pg([3,8],[15,8],[13.6,14],[12,16.4],[6,16.4],[4.4,14])],['s',bx(3,8,15,9)],['b',bx(4,8,14,9)],['w',(x,y)=>x>4&&x<14&&y>=11&&y<14],['w',bx(6,2,7,4)],['w',bx(7,4,8,6)],['w',bx(10,1,11,3)],['w',bx(11,3,12,5)],['w',bx(10,5,11,7)],['w',bx(6,5.9,7,7)]],
 tulips:['s',['w',el(3.5,4,2.6,1)],['m',bx(5,8,6,15)],['m',bx(10,6,11,15)],['m',bx(14,9,15,15)],['g',pg([6,14],[3,9],[4.4,9],[7,13.4])],['g',pg([10,14],[7.4,9.6],[8.6,9.4],[11,13])],['g',pg([14,14.6],[17.4,10],[17.8,11.4],[14.6,15])],['r',el(5.5,6.4,2.1,2.5)],['y',el(10.5,4.4,2.2,2.7)],['o',el(14.6,7,2.1,2.5)],['s',pg([4.5,2.8],[5.5,5.6],[6.5,2.8])],['s',pg([9.4,.6],[10.5,3.6],[11.6,.6])],['s',pg([13.6,3.4],[14.6,6.2],[15.6,3.4])],['p',bx(0,17.4,20,20)],['t',pg([5,14.2],[15.4,14.2],[14.2,19],[6.2,19])],['s',bx(4.6,13.6,15.8,15)],['w',bx(7,16,13,18)]]
};
/* a picture is shapes, or rows of letters; its face, if it has one, is kept apart so it can be sewn last and so it can blink */
function pic(name,n){const p=PICS[name],g=[];if(typeof p==='string')for(const r of p.trim().split(/\s+/))g.push(...r);else{const[bg,...ops]=p;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=(x+.5)*20/n,Y=(y+.5)*20/n;let v=bg;for(const[c,f]of ops)if(f(X,Y))v=c;g.push(v)}}
  const f=FACE[name];if(f)for(const[k,l]of[['K',f.eyes],['K',f.smile],['P',f.blush]])for(const[x,y]of l||[])g[y*n+x]=k;return g}
/* the same picture before its face, and which stitches are its eyes */
function bare(name,n){const f=FACE[name];if(!f)return null;const g=pic(name,n),b=pic2(name,n);return{g:b,eyes:(f.eyes||[]).map(([x,y])=>y*n+x),all:g.map((k,i)=>k==='K'||k==='P'?i:-1).filter(i=>i>=0)}}
function pic2(name,n){const f=FACE[name];delete FACE[name];const g=pic(name,n);FACE[name]=f;for(const[i,k]of f.under||[])g[i]=k;return g}
const FACE={};
const PNAMES=Object.keys(PICS);
/* sampler alphabet, seven rows of five */
const FONT=Object.fromEntries('A0E11111F111111 B1E11111E11111E C0E11101010110E D1E11111111111E E1F10101E10101F F1F10101E101010 G0E11101711110E H1111111F111111 I0E04040404040E J0702020202120C K11121418141211 L1010101010101F M111B1515111111 N11191513111111 O0E11111111110E P1E11111E101010 Q0E11111115120D R1E11111E141211 S0F10100E01011E T1F040404040404 U1111111111110E V11111111110A04 W111111151 5'.split(' ').filter(s=>s.length===15).map(s=>[s[0],s.slice(1)]));
FONT.W='1111111515150A';FONT.X='11110A040A1111';FONT.Y='11110A04040404';FONT.Z='1F01020408101F';
const glyph=ch=>{const o=[],f=FONT[ch];for(let r=0;r<7;r++){const v=parseInt(f.substr(r*2,2),16);for(let x=0;x<5;x++)if(v>>(4-x)&1)o.push([x,r])}return o};
function sew(c,text,x,y,s,col){[...text].forEach((ch,i)=>{if(ch!==' ')for(const[a,b]of glyph(ch))stitch(c,x+(i*6+a)*s,y+b*s,s,col)})}
