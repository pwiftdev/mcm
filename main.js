const NS='http://www.w3.org/2000/svg';
const svg=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
let seed=7;const rnd=(a=1)=>{seed=(seed*16807)%2147483647;return (seed/2147483647-.5)*2*a};

/* ---- marker lettering, drawn stroke by stroke to match the sticker ---- */
const F={ // [width, strokes]; y 0 = top, 10 = baseline
a:[5,'4,5 2,4.5 0,7 1,10 3,9.5 4,7|4,4.5 4,9 5,10'],b:[5,'0,0 .5,10|.5,6 3,4.5 5,7 4,10 .5,9.5'],
c:[4.5,'4.5,5 2,4.5 0,7 1,10 4.5,9'],d:[5,'4,6 2,4.5 0,7 1,10 4,9|4,0 4.5,10'],e:[4.5,'0,7.2 4.5,6.8 3,4.5 1,4.8 0,7.5 1.5,10 4.5,9'],
f:[4,'4,1 2,.5 1.5,3 1.5,10|0,4.5 3.5,4.3'],g:[5,'4,5 1,5 0,7 1,8.5 4,7.5|4,4.5 4,12 2,13 0,12'],h:[5,'0,0 .3,10|.3,6 3,4.5 4.5,6 5,10'],
i:[1,'.5,4.5 .7,10|.4,1.8 .5,2.2'],j:[3,'2.5,4.5 2.5,11 1,13 0,12|2.4,1.8 2.5,2.2'],k:[4.5,'0,0 .2,10|4,4.5 .3,7.5 4.5,10'],
l:[1.5,'0,0 .4,9 1.5,10'],m:[7,'0,4.5 .2,10|.2,6 2,4.5 3.5,6 3.6,10|3.6,6 5.5,4.5 7,6 7,10'],n:[5,'0,4.5 .2,10|.2,6 3,4.5 4.5,6 5,10'],
o:[4.8,'2.4,4.5 .3,6 .2,8.5 2,10 4.4,9 4.8,6.5 3.5,4.7 2,4.6'],p:[5,'0,4.5 .3,13|.2,5.5 3,4.5 5,6.5 3.5,9.5 .3,9'],q:[5,'4,5 1,5 0,7.5 1.5,10 4,8.5|4,4.5 4.2,13'],
r:[3.8,'0,4.5 .4,10|.3,6.5 1.8,4.7 3.8,5'],s:[4.2,'4,5 2,4.5 .3,5.8 1.2,7 3.4,7.8 4.2,9 2.6,10 0,9.5'],t:[4,'1.5,1.5 1.7,8.8 2.8,10 4,9.3|0,4.5 3.8,4.2'],
u:[5,'0,4.5 .2,8.5 1.8,10 4,8.5|4.2,4.5 4.4,9 5,10'],v:[4.6,'0,4.5 2.2,10 4.6,4.5'],w:[7,'0,4.5 1.6,10 3.5,6 5.2,10 7,4.5'],
x:[4.5,'0,4.5 4.5,10|4.5,4.5 0,10'],y:[4.8,'0,4.5 2.4,9|4.8,4.5 2,11.5 .3,13'],z:[4.5,'0,4.8 4.5,4.5 0,10 4.5,9.7'],
'/':[4,'0,11 4,0'],'$':[5,'5,2 2.5,1 0,2.5 1,4.8 4,5.6 5,8 3,9.8 0,9|2.6,-.5 2.6,11.3'],' ':[3,'']};
function letter(host){
  const t=host.dataset.text,h=+host.dataset.h||64,col=host.classList.contains('g')?'#2df014':'#19c8eb';
  let x=0,d='';
  for(const ch of t.toLowerCase()){const[w,s]=F[ch]||F[' '];const bob=rnd(.35);
    if(s)for(const st of s.split('|')){const p=st.split(' ').map(q=>q.split(',').map(Number));
      d+='M'+p.map(([a,b])=>`${(x+a+rnd(.18)).toFixed(2)} ${(b+bob+rnd(.18)).toFixed(2)}`).join('L');}
    x+=w+2.3;}
  const s=svg('svg',{viewBox:`-2 -2 ${x+2} 17`,width:(x+2)*h/15,role:'img','aria-label':t});
  for(const[c,sw]of[[col,3.4],['#000',1.6]])svg('path',{d,fill:'none',stroke:c,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  host.appendChild(s);
}
document.querySelectorAll('.lettering').forEach(letter);

/* ---- marquee ---- */
document.querySelector('.marquee div').innerHTML=['CALL IT OUT','MAGIC CALLOUT MONEY','SCANNING IS DEAD','JOIN US','$MCM'].map(t=>t+' <img src="assets/icons/star.svg" alt=""> ').join('').repeat(6);

/* ---- web of casters (made-up people) ---- */
const net=document.getElementById('net'),pop=document.getElementById('pop'),count=document.getElementById('n');
const names='merlin frogmage sleepy grandpa toadie noodle wand_guy pickle mage404 bean hexa goblin potato owl sir_calls mosh zapp crumb dusty pip nimbus fizz ramen biscuit'.split(' ');
const C={x:500,y:320},nodes=[],links=svg('g',{},net),dots=svg('g',{},net);
function path(a,b){const mx=(a.x+b.x)/2+rnd(34),my=(a.y+b.y)/2+rnd(34);return `M${a.x} ${a.y}Q${mx} ${my} ${b.x} ${b.y}`}
function blob(x,y,r){let p=[];for(let i=0;i<11;i++){const t=i/11*6.283;p.push(`${x+Math.cos(t)*(r+rnd(3))},${y+Math.sin(t)*(r+rnd(3))}`)}return p.join(' ')}
function addNode(name,x,y,parent,you){
  const n={name,x,y,parent};nodes.push(n);
  const d=path(parent||C,n);svg('path',{d,class:'edge'},links);
  const s=svg('path',{d,class:'spark'},links);s.style.animationDelay=(-Math.abs(rnd(2.6)))+'s';
  const g=svg('g',{class:'node',tabindex:0,role:'button','aria-label':'@'+name},dots);
  svg('polygon',{points:blob(x,y,24),fill:you?'#eefa0a':'#fff',stroke:'#000','stroke-width':4.5,'stroke-linejoin':'round'},g);
  // tiny doodle wizard
  svg('path',{d:`M${x-19} ${y-13}L${x+1} ${y-48}L${x+19} ${y-14}Z`,fill:['#54d492','#19c8eb','#fa9a06'][nodes.length%3],stroke:'#000','stroke-width':4,'stroke-linejoin':'round'},g);
  svg('path',{d:`M${x-8} ${y-3}h1M${x+8} ${y-3}h1M${x-8} ${y+9}q8 8 16 0`,stroke:'#000','stroke-width':4.5,'stroke-linecap':'round',fill:'none'},g);
  const tx=svg('text',{x,y:y+45,'text-anchor':'middle','font-size':18},g);tx.textContent='@'+name;
  const show=()=>{pop.hidden=false;pop.innerHTML=`<b>@${name}</b><br>called it after ${parent?'@'+parent.name:'the wizard himself'}<br>callout money: $???<br><small>made-up wizard</small>`};
  g.addEventListener('click',show);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}});
  count.textContent=nodes.length;return n;
}
const inner=[];for(let i=0;i<7;i++){const t=i/7*6.283-1.4;inner.push(addNode(names[i],C.x+Math.cos(t)*185+rnd(20),C.y+Math.sin(t)*150+rnd(14),null))}
for(let i=0;i<14;i++){const t=i/14*6.283-1.55;const x=C.x+Math.cos(t)*405+rnd(24),y=C.y+Math.sin(t)*250+rnd(14);
  const p=inner.reduce((a,b)=>Math.hypot(a.x-x,a.y-y)<Math.hypot(b.x-x,b.y-y)?a:b);addNode(names[7+i],x,y,p)}
const hub=svg('g',{},net);
svg('polygon',{points:blob(C.x,C.y,72),fill:'#fff',stroke:'#fa9a06','stroke-width':11},hub);
svg('image',{href:'assets/icons/wizard.svg',x:C.x-60,y:C.y-62,width:120,height:120},hub);
let casts=0;
document.getElementById('add').addEventListener('click',e=>{
  if(casts>=10){e.target.textContent='the web is full';return}
  const i=casts++,p=nodes[7+(i*5)%14],t=Math.atan2(p.y-C.y,p.x-C.x)+(i%2?.3:-.12);
  addNode('you_'+casts,Math.max(40,Math.min(960,C.x+Math.cos(t)*310)),Math.max(60,Math.min(580,C.y+Math.sin(t)*205)),p,true);
});

// CA popup: shows on every visit, closes on the X, a click outside, Esc or the follow button
const capop=document.getElementById('capop');
capop.showModal();
capop.querySelector('.close').addEventListener('click',()=>capop.close());
capop.querySelector('.btn').addEventListener('click',()=>capop.close());
capop.addEventListener('click',e=>{if(e.target===capop)capop.close()});
