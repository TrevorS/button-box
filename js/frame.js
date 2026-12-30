/* On a phone the page is the screen. At a desk it sits in an iPhone 18 Pro Max: 78.0 by 163.4 mm around 440 by 956 pt, drawn to scale.
   box() and at() give positions on the app's own screen either way; nothing else may use the window's size. */
const framed=matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(display-mode:standalone)').matches;
let Z=1,OX=0,OY=0;if(framed)document.documentElement.classList.add('framed');
function fit(){if(!framed)return;Z=Math.min(1,(innerHeight-40)/986,(innerWidth-32)/481);document.documentElement.style.setProperty('--z',Z);const r=document.getElementById('app').getBoundingClientRect();OX=r.left;OY=r.top}
const SW=()=>framed?440:innerWidth,SH=()=>framed?956:innerHeight,screenEl=()=>framed?document.getElementById('app'):document.body;
const box=e=>{const r=e.getBoundingClientRect(),x=v=>(v-OX)/Z,y=v=>(v-OY)/Z;return{left:x(r.left),right:x(r.right),top:y(r.top),bottom:y(r.bottom),width:r.width/Z,height:r.height/Z}},at=e=>({x:(e.clientX-OX)/Z,y:(e.clientY-OY)/Z});
