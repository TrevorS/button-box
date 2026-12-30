/* ---------- the rules, with no drawing in them ----------
   Tray        6 by 7 buttons. They fall, and new ones drop in.
   Thread      drag through 2 or more matching neighbours.
   Buttonhole  close the thread into a loop: takes every button of that color.
   Pearl       matches anything. Made by circling a button, or by a thread of 7.
   Materials   cotton: sews with any thread.  silk: only threads of 5 or more.
               glass: at most 3 at a time.    brass: only buttonholes.
   Knots       cannot be threaded until a neighbour is cleared (tight ones: twice).
   Spools      sew 6 when they reach the bottom.
   Moths       unpick 1 a move until their button is cleared.
   Mercy       four moves in a row that sew nothing, and the tray deals a square.  */
const GW=6,GH=7,NORMAL=0,PEARL=1,SPOOL=2,SILK=5,GLASS=3;
const worth=(m,n,loop)=>m==='silk'?(n>=SILK?n:0):m==='glass'?Math.min(GLASS,n):m==='brass'?(loop?n:0):n;
const BOARDS={full:'######/######/######/######/######/######/######',corners:'.####./######/######/######/######/######/.####.',window:'######/######/######/##..##/######/######/######',waist:'######/######/.####./.####./.####./######/######',ring:'######/######/##..##/##..##/######/######/######',cross:'.####./######/######/######/######/.####./.####.',split:'###.##/######/######/######/######/######/##.###',arch:'######/######/######/######/######/##..##/##..##',peak:'..##../.####./######/######/######/######/######',notch:'##..##/######/######/######/######/######/##..##',steps:'####../#####./######/######/######/.#####/..####'};
function rand(S){S.r=(S.r+0x6D2B79F5)|0;let t=Math.imul(S.r^S.r>>>15,1|S.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const rint=(S,n)=>Math.floor(rand(S)*n),seedOf=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
const NB=[];for(let i=0;i<GW*GH;i++){const x=i%GW,o=[];if(x)o.push(i-1);if(x<GW-1)o.push(i+1);if(i>=GW)o.push(i-GW);if(i<GW*(GH-1))o.push(i+GW);NB.push(o)}
/* L: {need:[buttons per color], board, knots, spools, moths, seed} */
function newGame(L){const S={r:L.seed|0,hole:[],b:[],need:[...L.need],got:L.need.map(()=>0),used:0,id:1,mat:L.mat||[],moth:[],mothLeft:L.moths||0,mothIn:3,mothMax:L.swarm||1,tight:L.tight||0,spoolLeft:L.spools||0,knotP:L.knots?.035:0};
  const m=BOARDS[L.board||'full'].replace(/\//g,'');for(let i=0;i<GW*GH;i++){S.hole.push(m[i]!=='#');S.b.push(null)}for(let i=0;i<GW*GH;i++)if(!S.hole[i])S.b[i]=spawn(S,true);
  for(let n=0,g=0;n<(L.knots||0)&&g<99;g++){const i=rint(S,GW*GH);if(S.b[i]&&!S.b[i].n){S.b[i].n=n<(L.tight||0)?2:1;n++}}
  (L.setup||[]).forEach(([i,k])=>{S.b[i].k=k;S.b[i].n=0});
  if(L.moths)addMoth(S);while(!movable(S))shake(S);return S}
const leftOf=(S,k)=>S.need[k]-S.got[k],isDone=S=>S.need.every((n,k)=>S.got[k]>=n);
function neediest(S){let b=0;S.need.forEach((n,k)=>{if(leftOf(S,k)>leftOf(S,b))b=k});return b}
function spawn(S,first){let w=S.need.map((n,k)=>leftOf(S,k)>0?2+Math.min(8,leftOf(S,k)/3):0);if(!w.some(Boolean))w=w.map(()=>1);let r=rand(S)*w.reduce((a,b)=>a+b,0),k=0;while(k<w.length-1&&(r-=w[k])>=0)k++;while(!w[k])k--;
  const o={k,t:NORMAL,n:0,id:S.id++};if(!first&&S.spoolLeft>0&&!S.b.some(c=>c&&c.t===SPOOL)&&rand(S)<.12){o.t=SPOOL;S.spoolLeft--}else if(!first&&rand(S)<S.knotP)o.n=S.tight&&rand(S)<.4?2:1;return o}
function addMoth(S){const o=S.b.filter(c=>c&&c.t===NORMAL&&!c.n&&!S.moth.includes(c.id));if(o.length&&S.mothLeft>0){S.moth.push(o[rint(S,o.length)].id);S.mothLeft--}}
const linkable=c=>c&&c.t!==SPOOL&&!c.n;
const colorOf=(S,p)=>{for(const i of p)if(S.b[i].t===NORMAL)return S.b[i].k;return -1};
const joins=(S,a,b,k)=>NB[a].includes(b)&&linkable(S.b[b])&&(S.b[b].t===PEARL||k<0||S.b[b].k===k);
function movable(S){for(let i=0;i<GW*GH;i++)if(linkable(S.b[i]))for(const j of NB[i])if(j>i&&linkable(S.b[j])&&(S.b[i].t===PEARL||S.b[j].t===PEARL||S.b[i].k===S.b[j].k))return true;return false}
function shake(S){const o=S.b.map((c,i)=>c&&c.t!==SPOOL?i:-1).filter(i=>i>=0);for(let i=o.length-1;i>0;i--){const j=rint(S,i+1);[S.b[o[i]],S.b[o[j]]]=[S.b[o[j]],S.b[o[i]]]}S.b.forEach(c=>{if(c&&rand(S)<.12)c.n=0});if(!movable(S)){const i=o.find(i=>NB[i].some(j=>S.b[j]&&S.b[j].t!==SPOOL)),j=NB[i].find(j=>S.b[j]&&S.b[j].t!==SPOOL);S.b[i].n=S.b[j].n=0;S.b[j].k=S.b[i].k}}
/* everything a loop fences in */
function inside(p){const wall=new Set(p),out=new Set(),q=[];for(let i=0;i<GW*GH;i++){const x=i%GW,y=i/GW|0;if((!x||!y||x===GW-1||y===GH-1)&&!wall.has(i)){out.add(i);q.push(i)}}while(q.length)for(const j of NB[q.pop()])if(!wall.has(j)&&!out.has(j)){out.add(j);q.push(j)}const r=[];for(let i=0;i<GW*GH;i++)if(!wall.has(i)&&!out.has(i))r.push(i);return r}
/* what a chain would take: used for the preview and for the move itself */
function reach(S,path,loop){let k=colorOf(S,path);if(k<0)k=neediest(S);const take=[...new Set(path)],gild=[];if(loop){S.b.forEach((c,i)=>{if(linkable(c)&&c.t===NORMAL&&c.k===k&&!take.includes(i))take.push(i)});for(const i of inside(path))if(S.b[i]&&!take.includes(i)&&S.b[i].t!==PEARL)gild.push(i)}return{k,take,gild,sews:Math.min(leftOf(S,k),worth(S.mat[k],take.length,loop))}}
const LONG=7;
function play(S,path,loop){const{k,take,gild,sews}=reach(S,path,loop),ev={k,take:take.map(i=>({i,id:S.b[i].id,t:S.b[i].t})),gild:[],loose:[],spools:[],shoo:[],eaten:[],shaken:false,sew:[]};S.used++;
  const gain=(c,n)=>{const g=Math.min(n,leftOf(S,c));if(g>0){S.got[c]+=g;ev.sew.push({k:c,n:g})}};gain(k,sews);ev.dud=!sews&&leftOf(S,k)>0;
  for(const i of gild){const c=S.b[i];if(c.t===SPOOL){c.t=NORMAL;S.b[i]=null;gain(neediest(S),6);ev.spools.push({i,id:c.id});continue}c.t=PEARL;c.n=0;ev.gild.push(c.id)}
  const last=path[path.length-1],keep=!loop&&path.length>=LONG;const gone=new Set(take);if(keep)gone.delete(last);
  for(const i of take)for(const j of NB[i]){const c=S.b[j];if(c&&c.n&&!gone.has(j)){if(ev.loose.includes(c.id))continue;c.n--;ev.loose.push(c.id)}}
  const had=S.moth.length;S.moth=S.moth.filter(id=>{const i=S.b.findIndex(c=>c&&c.id===id),ok=i>=0&&!take.includes(i)&&S.b[i].t===NORMAL;if(!ok)ev.shoo.push(id);return ok});
  if(keep){const c=S.b[last];c.t=PEARL;ev.gild.push(c.id)}for(const i of gone)S.b[i]=null;
  if(!isDone(S)){for(let n=0;n<S.moth.length;n++){const o=S.got.map((g,c)=>g>1?c:-1).filter(c=>c>=0);if(o.length){const c=o[rint(S,o.length)];S.got[c]-=1;ev.eaten.push({k:c,n:1})}const i=S.b.findIndex(c=>c&&c.id===S.moth[n]),t=NB[i].filter(j=>S.b[j]&&S.b[j].t===NORMAL&&!S.b[j].n&&!S.moth.includes(S.b[j].id));if(t.length)S.moth[n]=S.b[t[rint(S,t.length)]].id}}
  if(S.moth.length<S.mothMax&&S.mothLeft>0&&(had>S.moth.length?(S.mothIn=3,false):--S.mothIn<=0)){addMoth(S);S.mothIn=4}
  drop(S,ev);let g=0;while(!isDone(S)&&!movable(S)&&g++<20){shake(S);ev.shaken=true}S.dry=ev.sew.length?0:(S.dry||0)+1;if(!isDone(S)&&S.dry>=4){kind(S);S.dry=0;ev.kind=true}ev.done=isDone(S);return ev}
/* mercy: after four moves that sew nothing, the most needed color turns up as a square */
function kind(S){const k=neediest(S);let b=null,m=-1;for(let i=0;i<GW*(GH-1);i++){if(i%GW===GW-1)continue;const q=[i,i+1,i+GW,i+GW+1];if(q.some(j=>!S.b[j]||S.b[j].t===SPOOL))continue;const v=q.filter(j=>S.b[j].t===PEARL||S.b[j].k===k&&!S.b[j].n).length;if(v>m){m=v;b=q}}if(b)b.forEach(j=>{S.b[j].n=0;if(S.b[j].t!==PEARL)S.b[j].k=k})}
function drop(S,ev){for(let again=true;again;){again=false;for(let x=0;x<GW;x++){const col=[];for(let y=GH-1;y>=0;y--)if(!S.hole[y*GW+x])col.push(y*GW+x);let w=0;for(const i of col){const c=S.b[i];if(c){S.b[i]=null;S.b[col[w++]]=c}}for(;w<col.length;w++){const c=spawn(S);c.born=1;S.b[col[w]]=c}
    const f=S.b[col[0]];if(f&&f.t===SPOOL){S.b[col[0]]=null;const n=neediest(S),g=Math.min(6,leftOf(S,n));if(g>0){S.got[n]+=g;ev.sew.push({k:n,n:g})}ev.spools.push({i:col[0],id:f.id});again=true}}}}
/* ---------- a test player: sensible, a little random, no foresight ---------- */
function botMoves(S){const seen=new Set(),out=[];for(let s=0;s<GW*GH;s++){const c=S.b[s];if(!linkable(c)||c.t===PEARL||seen.has(s))continue;const k=c.k,comp=new Set([s]),q=[s];while(q.length)for(const j of NB[q.pop()])if(!comp.has(j)&&linkable(S.b[j])&&(S.b[j].t===PEARL||S.b[j].k===k)){comp.add(j);q.push(j)}comp.forEach(i=>S.b[i].t===NORMAL&&seen.add(i));if(comp.size<2)continue;
    let w=[],loop=null,steps=0;const go=(p,on)=>{if(loop||steps++>400)return;if(p.length>w.length)w=[...p];for(const j of NB[p[p.length-1]]){if(!comp.has(j)||j===p[p.length-2])continue;if(on.has(j)){if(p.length-p.indexOf(j)>=4){loop=[...p,j];return}continue}on.add(j);go([...p,j],on);on.delete(j);if(loop)return}};for(const a of comp){if(steps>400||loop)break;go([a],new Set([a]))}
    if(w.length>1)out.push({p:w,l:false});if(loop)out.push({p:loop,l:true})}return out}
function botMove(S,noise=0,rnd=Math.random){let best=null,bv=-1;for(const m of botMoves(S)){const r=reach(S,m.p,m.l);let v=r.sews*(S.mat[r.k]?1.25:1)+r.gild.length*1.6+(!m.l&&m.p.length>=LONG?1.2:0)+.12*r.take.length;if(S.moth.length)v+=r.take.some(i=>S.moth.includes(S.b[i].id))?2.5:0;for(const i of r.take)for(const j of NB[i])if(S.b[j]&&S.b[j].n)v+=.15;v*=1+noise*rnd();if(v>bv){bv=v;best=m}}return best}
function botGame(L,noise,rnd){const S=newGame(L);while(!isDone(S)&&S.used<110){const m=botMove(S,noise,rnd);if(!m)break;play(S,m.p,m.l)}return S.used}
/* of several trays, keep the one whose gold is near `want` moves and hardest to stumble into */
function tune(L,want,base,seeds,tries){let best=null,bs=1e9;for(let n=0;n<seeds;n++){const seed=seedOf(base+n),l={...L,seed},s={r:seed^0x5bd1},rnd=()=>rand(s),a=[];for(let i=0;i<tries;i++)a.push(botGame(l,i?.6:0,rnd));a.sort((x,y)=>x-y);const g=a[Math.floor(tries*(L.easy?.4:.1))],hit=a.filter(v=>v<=g).length/tries,sil=Math.max(g+2,a[Math.floor(tries*.55)]+(L.easy?3:1)),sc=Math.abs(g-want)*1.2+Math.max(0,hit-(L.easy?.7:.16))*30+Math.max(0,sil-g-7)*.5+(a[a.length-1]>g*3?2:0);if(sc<bs){bs=sc;best={seed,gold:g,silver:sil,hit}}}return best}
