/* ---------- hello: the first time the box is opened, and never again ----------
   A needle sews one word, Pip waves, and the lid lifts straight onto the first picture. No tour, no accounts, nothing to read. */
let hi=null;const HELLO=(()=>{const o=[],put=(k,x,y,l)=>l.forEach(([a,b])=>o.push([k,x+a,y+b])),col=(x,a,b)=>Array.from({length:b-a+1},(_,i)=>[x,a+i]),X=3,Y=7;
 /* each letter in the order a hand would write it */
 put('r',X,Y,[...col(0,0,7),[1,3],[2,3],[3,4],[3,5],[3,6],[3,7]]);put('o',X+5,Y,[[0,5],[1,5],[2,5],[3,5],[3,4],[2,3],[1,3],[0,4],[0,6],[1,7],[2,7],[3,7]]);put('y',X+10,Y,col(0,0,7));put('g',X+12,Y,col(0,0,7));put('t',X+14,Y,[[2,3],[1,3],[0,4],[0,5],[0,6],[1,7],[2,7],[3,6],[3,5],[3,4]]);
 const word=o.length,flower=(x,y,k)=>put(k,x,y,[[1,0],[0,1],[2,1],[1,2]])||put('y',x,y,[[1,1]]);
 flower(6,2,'p');put('g',9,3,[[0,0],[1,-1],[2,0],[3,0],[4,-1],[5,0]]);flower(15,2,'l');
 put('g',2,18,[[2,-1],[3,0],[4,-1],[5,0]]);put('p',2,18,[[1,0],[4,1]]);put('r',9,17,[[0,0],[1,0],[4,0],[5,0],[5,1],[4,1],[3,1],[2,1],[1,1],[0,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[4,3],[3,3],[2,3],[1,3],[2,4],[3,4]]);put('g',16,18,[[0,0],[1,-1],[2,0],[3,-1]]);put('l',16,18,[[1,1],[4,0]]);
 let t=420;return{n:24,all:o.map(([k,x,y],i)=>{t+=i<word?(i&&o[i-1][0]!==k?95:27):13;return{k,x,y,t}}),end:t}})();
function hello(){if(hi)return;const s=$('hello'),cv=$('helloC'),slow=calmQ.matches,T=now()-(slow?1e5:0);s.hidden=false;s.classList.remove('up');void s.offsetWidth;s.classList.add('up');$('tabs').inert=$('dock').inert=true;$('nav').hidden=true;tint();
 hi={pip:pipIn($('helloPip'),{k:.8,x:.45,wave:5600,doze:6e4}).run(),warm:0};const me=hi;hi.pip.look(-1,-.8);let base=null,done=0,N={x:0,y:0};
 const go=()=>{if(hi!==me)return;const t=now()-T;paint(cv,(c,w,h)=>{const r=Math.min(w/2-25,(h-58)/2),x=w/2,y=r+24,n=HELLO.n,S=r*2/1.13/n,at=q=>[x+(q.x-n/2)*S,y+(q.y-n/2)*S];
   if(!base||base.w!==w){const v=document.createElement('canvas');v.width=c.canvas.width;v.height=c.canvas.height;base=v.getContext('2d');base.w=w;base.scale(DPR(),DPR());base.lineCap=base.lineJoin='round';hoop(base,x,y,r,S);hoopRing(base,x,y,r);done=0}
   const A=HELLO.all;while(done<A.length&&t-A[done].t>200){const[a,b]=at(A[done]);stitch(base,a,b,S,C[A[done].k]);done++}c.drawImage(base.canvas,0,0,w,h);let cur=null;for(let i=done;i<A.length&&A[i].t<=t;i++){const[a,b]=at(A[i]);stitch(c,a,b,S,C[A[i].k],'x',ease((t-A[i].t)/200));cur=A[i]}
   if(!slow&&t<HELLO.end+520){const f=cur||(t<HELLO.all[0].t?A[0]:A[A.length-1]),[a,b]=at(f),tx=a+S/2,ty=b+S/2;if(!N.on){N={x:w*.86,y:h*.1,on:1}}N.x+=(tx-N.x)*.42;N.y+=(ty-N.y)*.42;const out=Math.max(0,(t-HELLO.end-60)/460),al=Math.min(1,t/260)*(1-out);if(al>0){c.globalAlpha=al;const an=-.95+Math.sin(t/52)*.2,px=N.x+out*70,py=N.y-out*90;tail(c,cur?tx-S*1.4:px-26,cur?ty+S*.5:py+22,px,py,an,C[f.k],S*.26,64);needle(c,px,py,an,64);c.globalAlpha=1}}});
  if(t<HELLO.end+560){requestAnimationFrame(go)}else{me.pip.look(0,0);me.pip.feel('glad',900);
   /* her first picture is laid out underneath, so the lid lifts onto something already there */
   setTimeout(()=>{if(hi===me&&!P){table(waiting()[0],true);$('nav').hidden=true;me.warm=1}},900)}};go()}
function openBox(){const me=hi,s=$('hello');if(!me)return;hi=null;store.set('hi',1);me.pip.end();const id=waiting()[0];if(!me.warm)table(id,true);else sit(puzzle(id),true,calmQ.matches?0:330);$('play').getAnimations().forEach(a=>a.finish());$('nav').hidden=true;knock(.7,.14);[0,4,7,12,16].forEach((n,i)=>tine(n,.10,.12+i*.09,1.6));s.inert=true;
 const a=calmQ.matches?s.animate({opacity:[1,0]},{duration:260,fill:'forwards'}):s.animate([{transform:'perspective(1100px) rotateX(0)',filter:'brightness(1)',opacity:1},{transform:'perspective(1100px) rotateX(38deg)',filter:'brightness(.93)',opacity:1,offset:.5},{transform:'perspective(1100px) rotateX(88deg)',filter:'brightness(.7)',opacity:1,offset:.97},{transform:'perspective(1100px) rotateX(90deg)',opacity:0}],{duration:820,easing:'cubic-bezier(.45,.05,.35,1)',fill:'forwards'});
 a.finished.then(()=>{s.hidden=true;s.inert=false;a.cancel();tint()},()=>{})}
/* progress turned up from another phone: she has been here before */
function skipHello(){if(!hi)return;hi.pip.end();hi=null;store.set('hi',1);$('hello').hidden=true;if(P)closeTable();else{$('nav').hidden=false;$('tabs').inert=$('dock').inert=false}fill();tint()}
