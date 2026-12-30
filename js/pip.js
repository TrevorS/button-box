/* ---------- Pip, the felt mouse who lives in the button box ----------
   Pip says the hints, watches the needle, and wears the thimble you win. Feelings: calm, glad, oops, sleepy. */
const PIPC={fur:'#cdb5ad',dark:'#9a7c78',ear:'#f2b3b0',belly:'#f4e6da',ink:'#2f1a29',seam:'#fff5ec'};
/* one stuffed piece of needle felt: rounded by the window's light, with its own fuzz. Made once and kept. */
function tuft(key,rx,ry,col,seed=1){const K=2.4,m=7,w=(rx+m)*2,h=(ry+m)*2;return memo('pip'+key+DPR(),w*K,h*K,c=>{c.scale(K,K);c.translate(rx+m,ry+m);const S={r:seed*97},R=()=>rand(S),base=rgb(col),mix=(k,w)=>`rgb(${base.map(v=>Math.max(0,Math.min(255,k<0?v*(1+k):v+(255-v)*k+w)))})`,g=c.createRadialGradient(-rx*.38,-ry*.46,1,-rx*.06,-ry*.06,Math.max(rx,ry)*1.18);g.addColorStop(0,mix(.42,2));g.addColorStop(.42,mix(.07,0));g.addColorStop(.8,mix(-.16,0));g.addColorStop(1,mix(-.34,0));c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();
  c.lineCap='round';const n=Math.round(rx*ry*1.5+90);for(let i=0;i<n;i++){const a=R()*TAU,q=Math.sqrt(R())*1.0,x=Math.cos(a)*rx*q,y=Math.sin(a)*ry*q,l=1.1+R()*1.7,b=a+(R()-.5)*1.5,lit=-(Math.cos(a)*.6+Math.sin(a)*.8)*q;c.strokeStyle=R()<.5+lit*.4?`rgba(255,250,244,${.07+R()*.15})`:`rgba(60,28,34,${.04+R()*.10})`;c.lineWidth=.28+R()*.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(b)*l*.6,y+Math.sin(b)*l*.6,x+Math.cos(b+.7)*l,y+Math.sin(b+.7)*l);c.stroke()}
  for(let i=0;i<(rx+ry)*3.4;i++){const a=R()*TAU,x=Math.cos(a)*rx,y=Math.sin(a)*ry,l=.5+R()*1.15,b=a+(R()-.5)*1.4;c.strokeStyle=alpha(mixHex(col,Math.sin(a)>.1?-.22:.12),.35+R()*.4);c.lineWidth=.3+R()*.35;c.beginPath();c.moveTo(x*.97,y*.97);c.lineTo(x+Math.cos(b)*l,y+Math.sin(b)*l);c.stroke()}})}
const mixHex=(h,k)=>shade(h,k);
function put(c,key,rx,ry,col,seed){const v=tuft(key,rx,ry,col,seed),w=(rx+7)*2,h=(ry+7)*2;c.drawImage(v,-w/2,-h/2,w,h)}
/* c, feet at (x,y), h tall. o: {t, mood, look:[-1..1,-1..1], hat:0|1|2, hop, wave} */
function pip(c,x,y,h,o={}){const t=o.t||0,s=h/100,m=o.mood||'calm',slow=calmQ.matches,br=slow?0:Math.sin(t/(m==='sleepy'?1100:620)),hop=o.hop||0,look=o.look||[0,0],P=PIPC,
 /* squash before the jump, stretch in the air */sq=1+br*.012+hop*.05-(o.crouch||0)*.10;
 c.save();c.translate(x,y);c.scale(s,s);c.lineCap=c.lineJoin='round';c.imageSmoothingQuality='high';
 {const g=c.createRadialGradient(3,-1,1,3,-1,33-hop*8);g.addColorStop(0,`rgba(40,10,32,${.42-hop*.2})`);g.addColorStop(1,'rgba(40,10,32,0)');c.save();c.scale(1,.24);c.fillStyle=g;c.beginPath();c.arc(3,-1,34,0,TAU);c.fill();c.restore()}c.translate(0,-hop*26);
 /* tail: a length of pink wool */
 const wag=slow?0:Math.sin(t/(m==='glad'?130:700))*(m==='glad'?7:4),T=(w,col,dx=0,dy=0)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(20+dx,-8+dy);c.bezierCurveTo(44+dx,-2+dy,50+dx,-24+wag+dy,38+dx,-32+wag+dy);c.stroke()};T(5.6,shade(P.ear,-.34));T(4.4,P.ear,-.3,-.5);T(1.4,shade(P.ear,.5),-.9,-1.3);
 c.save();c.scale(1/Math.sqrt(sq),sq);
 c.save();c.translate(0,-24);put(c,'body',27,25,P.fur,2);c.restore();c.save();c.translate(0,-20);put(c,'belly',16,17,P.belly,3);c.restore();c.strokeStyle=alpha(P.dark,.75);c.lineWidth=1.25;c.setLineDash([3.6,3.2]);c.beginPath();c.ellipse(0,-20,13.2,14.2,0,0,TAU);c.stroke();c.setLineDash([]);
 for(const d of[-1,1]){c.save();c.translate(d*12,-3);put(c,'foot',9,4.8,P.ear,4);c.restore()}
 const up=m==='glad'?1:o.wave&&!slow?.7+.3*Math.sin(t/110):0;for(const d of[-1,1]){const u=m==='glad'||d>0?up:0;c.save();c.translate(d*20,-32);c.rotate(d*(.5-u*2.1));c.translate(0,7);put(c,'arm',5.8,10,P.fur,5);c.restore()}
 /* the head's own shadow on the body, then the head */
 c.fillStyle='rgba(60,25,35,.20)';c.beginPath();c.ellipse(1,-35,20,7,0,0,TAU);c.fill();
 c.translate(look[0]*2.4,-52+(m==='sleepy'?3+br:0)+(m==='oops'?2:0)+look[1]*.8);c.rotate((m==='oops'?-.13:m==='sleepy'?.1:0)+look[0]*.07);
 const drop=m==='oops'?.75:m==='sleepy'?.35:0,tw=!slow&&t%5200<160?.12*Math.sin(t%5200/160*Math.PI):0;for(const d of[-1,1]){c.save();c.translate(d*20,-14);c.rotate(d*drop+(d>0?tw:0));c.translate(0,-10);put(c,'ear',15.5,15.5,P.fur,6);c.save();c.translate(.6,1.6);put(c,'inner',10,10,P.ear,7);c.restore();c.restore()}
 put(c,'head',29,23.5,P.fur,8);
 c.strokeStyle=alpha(P.seam,.8);c.lineWidth=1.15;c.setLineDash([3,2.8]);c.beginPath();c.moveTo(0,-22);c.lineTo(0,-10);c.stroke();c.setLineDash([]);
 const ex=look[0]*3.4,ey=look[1]*2.6;for(const d of[-1,1]){const X=d*18+ex*.5,g=c.createRadialGradient(X,7,.5,X,7,7);g.addColorStop(0,'rgba(240,128,140,.78)');g.addColorStop(1,'rgba(240,128,140,0)');c.fillStyle=g;c.beginPath();c.arc(X,7,7,0,TAU);c.fill()}
 /* a pale muzzle, glass-bead eyes and a satin nose */
 c.save();c.translate(ex*.9,8.5+ey*.7);put(c,'muz',10.5,7.2,P.belly,9);c.restore();
 const wink=!slow&&m==='calm'&&(t%4300<130||t%9100<120);for(const d of[-1,1]){const X=d*11+ex,Y=ey-2;c.strokeStyle=c.fillStyle=P.ink;c.lineWidth=2.5;c.beginPath();if(m==='glad'){c.arc(X,Y+2.6,4.5,3.5,5.93);c.stroke()}else if(m==='sleepy'||wink){c.arc(X,Y-1.5,4.3,.35,2.8);c.stroke()}else{const r=m==='oops'?4:4.7;c.fillStyle='rgba(40,12,24,.35)';c.beginPath();c.arc(X+.3,Y+.9,r+.7,0,TAU);c.fill();const g=c.createRadialGradient(X-1.2,Y-1.6,.3,X,Y,r);g.addColorStop(0,'#6b4a5c');g.addColorStop(.45,'#2a1424');g.addColorStop(1,'#12060f');c.fillStyle=g;c.beginPath();c.arc(X,Y,r,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.96)';c.beginPath();c.arc(X-1.5,Y-1.8,1.45,0,TAU);c.fill();c.fillStyle='rgba(255,220,240,.5)';c.beginPath();c.arc(X+1.5,Y+1.9,.95,0,TAU);c.fill()}}
 {const X=ex*1.15,Y=5+ey,g=c.createRadialGradient(X-1,Y-1.2,.3,X,Y,3.8);g.addColorStop(0,'#ffb9bf');g.addColorStop(.5,'#e0707f');g.addColorStop(1,'#b84d62');c.fillStyle=g;c.beginPath();c.ellipse(X,Y,3.6,2.7,0,0,TAU);c.fill();c.strokeStyle='#5a2c38';c.lineWidth=1.45;c.beginPath();if(m==='oops')c.arc(X,14.5+ey,2.6,3.5,5.9);else{c.moveTo(X-4.6,9.2+ey);c.quadraticCurveTo(X-2.2,12.4+ey,X,9.6+ey);c.quadraticCurveTo(X+2.2,12.4+ey,X+4.6,9.2+ey)}c.stroke();if(m==='glad'){c.fillStyle='#8e3448';c.beginPath();c.arc(X,11.3+ey,1.9,0,Math.PI);c.fill()}}
 c.strokeStyle='rgba(70,40,46,.42)';c.lineWidth=.75;for(const d of[-1,1])for(const k of[0,1,2]){c.beginPath();c.moveTo(d*13+ex,8+k*1.8+ey);c.quadraticCurveTo(d*24,6+k*3,d*34,4+k*5);c.stroke()}
 if(o.hat){c.save();c.translate(0,-21-(o.lift||0));c.rotate(-.1+(o.tip||0));c.scale(1/s,1/s);thimble(c,0,-h*.075,h*.36,o.hat===2);c.restore()}
 c.restore();
 if(m==='sleepy'&&!slow)for(let i=0;i<2;i++){const k=(t/2600+i*.5)%1;c.globalAlpha=Math.sin(k*Math.PI)*.8;c.fillStyle=INK;c.font=`700 ${10+k*7}px ui-rounded,-apple-system,sans-serif`;c.fillText('z',26+k*12,-72-k*22)}
 c.restore()}
/* how high a dropped thimble still is: a fall, then one small bounce */
const land=k=>k<.62?1-(k/.62)**2:k<1?.09*Math.sin((k-.62)/.38*Math.PI):0;
/* Pip in a small canvas of its own: feelings pass, and long quiet makes Pip doze */
function pipIn(cv,opt={}){let mood='calm',until=0,hop=0,last=now(),stop=false,timer=0,look=[0,0],to=[0,0],hat=opt.hat||0,fell=0;const p={
  feel(m,ms=900){mood=m;until=now()+ms;last=now();if(m==='glad')hop=now();p.draw();return p},look(x,y){to=[Math.max(-1,Math.min(1,x)),Math.max(-1,Math.min(1,y))];last=now()},hat(v){hat=v;p.draw()},drop(v){hat=v;fell=now()},stir(){last=now()},
  draw(){const t=now();if(until&&t>until){until=0;mood='calm'}look=look.map((v,i)=>v+(to[i]-v)*.35);const doze=(opt.night||t-last>(opt.doze||24e3))&&!until,hk=hop?Math.min(1,(t-hop)/420):1,H=hk<1?Math.sin(hk*Math.PI):0;if(hk>=1&&hop){hop=until-t>420?t:0}paint(cv,(c,w,h)=>pip(c,w*(opt.x||.46),h-3-h*(opt.pad??.055),h*(opt.k||.8),{t,mood:doze?'sleepy':mood,look:doze?[0,0]:look,hop:calmQ.matches?0:H,hat,lift:fell&&!calmQ.matches?land((t-fell)/620)*95:0,tip:fell&&t-fell<620&&!calmQ.matches?Math.sin((t-fell)/70)*.12:0,wave:opt.wave&&t-born<Math.max(2600,opt.wave)}))},
  run(){clearInterval(timer);timer=setInterval(()=>{if(stop||!cv.isConnected){clearInterval(timer);return}if(document.hidden||!cv.offsetWidth)return;p.draw()},calmQ.matches?600:50);p.draw();return p},end(){stop=true;clearInterval(timer)}},born=now();return p}
/* a tiny, happy squeak */
function squeak(up=1){if(!live())return;tone(1500*up,.07,.035,'sine',0,2100*up);tone(1900*up,.09,.03,'sine',.09,2500*up)}
