/* Draws every lesson picture as SVG. These are simplified drawings, not screenshots,
   so they stay sharp and never show an old version of a menu.
   To change a picture, edit the matching {menu, items, ...} object in content.js. */
(function(){
const N='#1E2A5A',O='#F49D2C',L='#D9DDE8',G='#5A6280',FX='#103C3F',CR='#FFF9EC',GO='#FFCF79',RU='#9B3E1C';
const base=window.SBS_BASE||'';
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||13}" fill="${o.f||N}" ${o.b?'font-weight="700"':''} ${o.a?`text-anchor="${o.a}"`:''} ${o.i?'font-style="italic"':''} font-family="${o.ff||'inherit'}">${e(s)}</text>`;
const R=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${o.r??3}" ${o.st?`stroke="${o.st}" stroke-width="${o.sw||1}"`:''} ${o.d?`stroke-dasharray="${o.d}"`:''}/>`;
const wid=(s,z)=>[...String(s)].reduce((a,c)=>a+(/[iljtfrI.,: ’'|]/.test(c)?.33:/[mwMW@]/.test(c)?.86:/[A-Z0-9]/.test(c)?.64:.54),0)*z;

/* ---------- slides (640 x 360) ---------- */
const lines=(x,y,arr,o)=>arr.map((t,i)=>T(x,y+i*(o.lh||o.s*1.2),t,o)).join('');
const A={ff:'Arial, Helvetica, sans-serif'};
const btn=(x,y,w,h,t,f,c)=>R(x,y,w,h,f,{r:6})+T(x+w/2,y+h/2+6,t,{...A,s:17,b:1,f:c,a:'middle'});
const foxpic=(x,y,w,h)=>`<image href="${base}assets/Fox_Illustration.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
const ph=(x,y,w,h,t,z)=>R(x,y,w,h,'none',{st:'#A9B0C6',d:'5 4'})+T(x+w/2,y+h/2+z/3,t,{...A,s:z,f:'#7C849E',a:'middle'});
const S={
 blank:()=>R(0,0,640,360,'#fff',{r:0}),
 empty:()=>S.blank()+ph(60,95,520,95,'Click to add title',38)+ph(120,210,400,55,'Click to add subtitle',20),
 titled:()=>S.blank()+T(320,135,'Why did the fox',{...A,s:42,a:'middle'})+T(320,182,'hide the letter?',{...A,s:42,a:'middle'})+ph(120,215,400,55,'Click to add subtitle',20),
 subbed:()=>S.blank()+T(320,135,'Why did the fox',{...A,s:42,a:'middle'})+T(320,182,'hide the letter?',{...A,s:42,a:'middle'})+T(320,245,'Reading for clues',{...A,s:22,a:'middle',f:G}),
 dark:()=>R(0,0,640,360,FX,{r:0})+T(320,135,'Why did the fox',{...A,s:42,a:'middle',f:'#0b1d1f'})+T(320,182,'hide the letter?',{...A,s:42,a:'middle',f:'#0b1d1f'})+T(320,245,'Reading for clues',{...A,s:22,a:'middle',f:'#0b1d1f'}),
 light:()=>R(0,0,640,360,FX,{r:0})+T(320,135,'Why did the fox',{...A,s:42,a:'middle',b:1,f:CR})+T(320,182,'hide the letter?',{...A,s:42,a:'middle',b:1,f:CR})+T(320,245,'Reading for clues',{...A,s:22,a:'middle',f:CR}),
 dropped:()=>S.light()+foxpic(200,60,240,240),
 fox1:(b)=>R(0,0,640,360,FX,{r:0})+foxpic(285,0,355,360)+lines(27,125,['Why did the','fox hide the','letter?'],{...A,s:36,b:1,f:CR,lh:42})+T(27,250,'Reading for clues',{...A,s:18,f:CR})+(b?btn(27,285,140,40,'Start reading',GO,FX):''),
 fox1c:()=>R(0,0,640,360,FX,{r:0})+foxpic(285,0,355,360)+['Why did the','fox hide the','letter?'].map((t,i)=>T(143,125+i*42,t,{...A,s:36,b:1,f:CR,a:'middle'})).join('')+T(143,250,'Reading for clues',{...A,s:18,f:CR,a:'middle'}),
 goalplain:()=>S.blank()+T(46,72,'Learning goal',{...A,s:32})+T(46,140,'I can use two clues to explain the fox’s choice.',{...A,s:18}),
 steps:()=>S.blank()+T(46,72,'How do you find 3/4 of 20?',{...A,s:32,b:1})+lines(56,145,['Divide 20 by 4.','Multiply that by 3.','Check with a drawing.'],{...A,s:26,lh:48}),
 hint:()=>S.reveal()+T(54,134,'Hint: find 1/4 first',{...A,s:22}),
 fox1b:()=>S.fox1(1),
 newbody:()=>S.blank()+ph(40,28,560,60,'Click to add title',30)+R(40,105,560,220,'none',{st:'#A9B0C6',d:'5 4'})+T(60,140,'• Click to add text',{...A,s:22,f:'#7C849E'}),
 goaltitle:()=>S.blank()+T(46,72,'Learning goal',{...A,s:32})+R(40,105,560,220,'none',{st:'#A9B0C6',d:'5 4'})+T(60,140,'• Click to add text',{...A,s:22,f:'#7C849E'}),
 goalsmall:()=>S.blank()+T(46,72,'Learning goal',{...A,s:32})+T(60,140,'• I can use two clues to explain the fox’s choice.',{...A,s:18}),
 fox2:(b)=>R(0,0,640,360,CR,{r:0})+T(46,72,'Learning goal',{...A,s:32,b:1,f:RU})+lines(46,140,['I can use two clues to','explain the fox’s choice.'],{...A,s:32,b:1,f:FX,lh:42})+(b?btn(46,290,160,40,'Find the clues',FX,CR):''),
 fox2b:()=>S.fox2(1),
 fox3:(b)=>R(0,0,640,360,CR,{r:0})+T(46,72,'What does the fox do?',{...A,s:32,b:1,f:RU})+lines(46,130,['“The fox looked over his','shoulder and tucked the letter','beneath his coat.”'],{...A,s:30,b:1,f:FX,lh:40})+T(46,262,'Why might he look back?',{...A,s:20,f:FX})+(b?btn(46,290,180,40,'Go to the question',FX,CR):''),
 fox3b:()=>S.fox3(1),
 q0:()=>R(0,0,640,360,FX,{r:0})+T(41,85,'Is the fox worried or bored?',{...A,s:34,b:1,f:CR}),
 q1:()=>S.q0()+btn(43,215,240,62,'Worried',GO,FX),
 fox4:()=>S.q0()+T(43,140,'Choose the feeling his actions show.',{...A,s:22,f:CR})+btn(43,215,240,62,'Worried',GO,FX)+btn(317,215,240,62,'Bored',GO,FX),
 fox5:(b=1)=>R(0,0,640,360,CR,{r:0})+T(46,65,'Worried fits the clues',{...A,s:32,b:1,f:RU})+T(46,108,'He may be afraid someone will see the letter.',{...A,s:21,f:FX})+lines(46,165,['On your own, name two clues','and explain your inference.'],{...A,s:32,b:1,f:FX,lh:40})+(b?btn(46,290,190,40,'Read the clues again',FX,CR)+btn(252,290,115,40,'Start over',GO,FX):''),
 faith:()=>R(0,0,640,360,CR,{r:0})+T(46,72,'Where can worry go?',{...A,s:32,b:1,f:RU})+lines(46,135,['“…casting all your anxieties on him,','because he cares for you.”'],{...A,s:27,b:1,f:FX,lh:38})+T(46,212,'1 Peter 5:7, ESV',{...A,s:18,f:FX})+lines(46,272,['What could you say to a friend who is','hiding a worry the way the fox did?'],{...A,s:22,f:FX,lh:30}),
 cycle1:()=>S.blank()+T(320,46,'The water cycle',{...A,s:28,b:1,a:'middle'})+R(0,290,640,70,'#7DB7E8',{r:0})+`<circle cx="120" cy="300" r="24" fill="${N}"/>`+T(120,306,'drop',{...A,s:15,f:'#fff',a:'middle'}),
 cycle2:()=>S.blank()+T(320,46,'The water cycle',{...A,s:28,b:1,a:'middle'})+R(0,290,640,70,'#7DB7E8',{r:0})+`<circle cx="430" cy="120" r="44" fill="${N}"/>`+T(430,127,'vapor',{...A,s:19,f:'#fff',a:'middle'})+`<path d="M145 275Q260 130 372 124" fill="none" stroke="${O}" stroke-width="4" stroke-dasharray="9 7"/>`,
 menu:()=>S.blank()+T(320,52,'Choose a station',{...A,s:30,b:1,a:'middle'})+['Read','Watch','Solve'].map((t,i)=>btn(50+i*188,110,164,150,t,[ '#CDEDE8','#E6D8F5','#FBD9E5'][i],N)).join(''),
 reveal:()=>S.blank()+T(46,72,'What is 3/4 of 20?',{...A,s:32,b:1})+btn(46,170,180,70,'15','#CDEDE8',N),
 tmpl:()=>R(0,0,640,360,CR,{r:0})+T(46,72,'Learning goal',{...A,s:32,b:1,f:RU})+T(46,140,'I can _____ by _____.',{...A,s:36,b:1,f:FX})+btn(46,290,110,40,'Next',FX,CR),
 media:()=>S.blank()+T(46,60,'How does a seed travel?',{...A,s:30,b:1})+R(120,90,400,225,'#232B45')+`<path d="M295 170l70 33-70 33z" fill="#fff"/>`,
 routine:()=>S.blank()+ph(40,28,560,60,'Question of the day',30)+ph(40,110,265,215,'Picture',24)+ph(335,110,265,215,'Your answer',24),
};
S.fox1=((f)=>b=>f(b))(S.fox1);
function slideSVG(n,x=0,y=0,w=640){return `<svg x="${x}" y="${y}" width="${w}" height="${w*9/16}" viewBox="0 0 640 360">${(S[n]||S.blank)()}</svg>`}

const MENUS={p:['File','Home','Insert','Draw','Design','Transitions','Animations','Slide Show','Record','Review','View'],
             g:['File','Edit','View','Insert','Format','Slide','Arrange','Tools','Extensions','Help']};

function picture(tool,o){
 o=o||{};let n=0,over='';
 const W=720,H=430,say=[];
 // numbered marker showing click order
 const mark=(x,y,w,h,label)=>{n++;say.push(label);const cy=Math.max(12,y-1);over+=R(x-2,y-2,w+4,h+4,'none',{st:O,sw:3,r:5})+`<g class="n"><circle cx="${x+w+2}" cy="${cy}" r="10" fill="${O}"/>`+T(x+w+2,cy+5,n,{b:1,a:'middle',s:13})+'</g>'};
 let b=R(1,1,W-2,H-2,'#fff',{st:'#B9C0D4',r:8});
 const wrap=(inner,alt,h=H)=>`<svg class="pic" viewBox="0 0 ${W} ${h}" role="img" aria-label="${e(alt)}">${n===1?inner.replace(/<g class="n">.*?<\/g>/g,''):inner}</svg>`;
 if(o.present){
  b=R(0,0,W,H,'#0E1329',{r:8})+slideSVG(o.slide||'fox1',40,35,640);
  if(o.presenter)b=R(0,0,W,H,'#0E1329',{r:8})+slideSVG(o.slide||'fox2',24,50,400)+T(24,36,'What students see',{f:'#fff',b:1})+T(450,36,'Next slide',{f:'#fff',b:1})+slideSVG(o.next||'fox3',450,50,240)+T(450,215,'Your notes',{f:'#fff',b:1})+lines(450,242,o.lines||['“How many clues','will we need?”'],{s:19,f:'#fff'});
  if(o.click){const c=o.click;n=0;mark(40+c[0],35+c[1],c[2],c[3],c[4]||'button')}
  if(o.bar)b+=R(24,300,400,40,'#2B3357')+o.bar.map((t,i)=>T(40+i*98,325,t,{f:'#fff',s:14})).join('');
  if(o.bar&&o.barhit)mark(34+o.bar.indexOf(o.barhit)*98,305,86,30,o.barhit);
  return wrap(b+over,'Slide show on screen'+(o.presenter?' in Presenter view, with the next slide and notes at the side':'')+(say.length?'. '+say.join(', ')+' is marked.':'.'))
 }
 if(o.start){ // file picker / start screen
  const h2=o.start.tiles.length>4?390:220;b=R(1,1,W-2,h2-2,'#fff',{st:'#B9C0D4',r:8});
  b+=T(24,40,o.start.title,{s:20,b:1});
  o.start.tiles.forEach((t,i)=>{const x=24+(i%4)*172,y=64+Math.floor(i/4)*165;b+=R(x,y,152,104,t.startsWith('Blank')?'#fff':'#EEF0F6',{st:'#B9C0D4'})+(t.startsWith('Blank')?T(x+76,y+64,'+',{s:38,a:'middle',f:G}):'')+T(x,y+126,t,{s:14});if(t===o.start.hit)mark(x,y,152,104,t)});
  return wrap(b+over,o.start.title+' screen. '+say.join(', ')+' is marked.',h2)
 }
 const vids=o.app==='vids';
 // title bar
 const name=o.name||(vids?'Fox video':'Fox practice');
 b+=R(1,1,W-2,32,'#EEF0F6',{r:8})+T(16,22,name,{b:1,s:14});
 if(o.namehit)mark(12,6,wid(name,14)+14,22,'File name');
 const tops=vids?['Share']:tool==='g'?['Ask Gemini','Slideshow','Share']:['Record','Share'];
 let x=W-14;[...tops].reverse().forEach(t=>{const w=wid(t,13)+18;x-=w;b+=R(x,6,w,22,'#fff',{st:'#B9C0D4'})+T(x+w/2,21,t,{a:'middle',s:13});if(o.top===t)mark(x,6,w,22,t);x-=8});
 // menus
 const ms=vids?['File','Edit','View','Insert','Format','Scene','Arrange','Tools','Help']:MENUS[tool];let mx=12,pos={};
 ms.forEach(m=>{const w=wid(m,13)+13;pos[m]=[mx,w];b+=T(mx+6,50,m,{s:13,b:m===o.menu,f:N});mx+=w});
 if(o.menu)mark(pos[o.menu][0],36,pos[o.menu][1],20,o.menu);
 const rib=tool==='p'&&!vids,top=rib?112:84;
 b+=`<path d="M1 60H${W-1}M1 ${top}H${W-1}" stroke="${L}"/>`;
 // body
 const film=o.film||['fox1'],cur=o.cur??film.length-1,nh=o.notes===undefined?26:58;
 const pw=o.panel?196:0;
 if(vids){
  b+=R(150,96,W-170-pw,215,'#EEF0F6',{r:0})+slideSVG(o.slide||'fox1',150+(W-170-pw-370)/2,100,370);
  film.forEach((f,i)=>{b+=slideSVG(f,24+i*118,330,108)+R(24+i*118,330,108,61,'none',{st:i===cur?N:'#B9C0D4',sw:i===cur?3:1})+T(24+i*118,410,'Scene '+(i+1),{s:12})});
 }else{
  b+=R(1,top,112,H-top-2,'#F6F7FB',{r:0});
  film.forEach((f,i)=>{const y=top+12+i*60;b+=T(8,y+14,i+1,{s:12})+slideSVG(f,24,y,82)+R(24,y,82,46,'none',{st:i===cur?N:'#B9C0D4',sw:i===cur?3:1})});
  if(o.filmhit!=null)mark(24,top+12+o.filmhit*60,82,46,'Slide '+(o.filmhit+1));
  if(o.drag){const y1=top+35+o.drag[0]*60,y2=top+8+o.drag[1]*60;over+=`<path d="M65 ${y1}V${y2}" stroke="${O}" stroke-width="4"/><path d="M55 ${y2+(y2<y1?12:-12)}L65 ${y2}L75 ${y2+(y2<y1?12:-12)}" fill="none" stroke="${O}" stroke-width="4"/>`;say.push('Arrow showing a slide dragged to a new place')}
  const aw=W-114-pw,ah=H-top-nh-20,sw=Math.min(aw-28,ah*16/9),sx=114+(aw-sw)/2,sy=top+10+(ah-sw*9/16)/2;
  b+=R(113,top,aw,H-top-2,'#E7E9F1',{r:0})+slideSVG(o.slide||film[cur],sx,sy,sw)+R(sx,sy,sw,sw*9/16,'none',{st:'#B9C0D4',r:0});
  const k=sw/640;(o.sel||[]).forEach(q=>{const[a,c,w,h]=q.map(v=>v*k);const X=sx+a,Y=sy+c;b+=R(X,Y,w,h,'none',{st:'#2F6FDE',sw:2,r:0})+[[0,0],[w,0],[0,h],[w,h]].map(([i,j])=>`<circle cx="${X+i}" cy="${Y+j}" r="4.5" fill="#fff" stroke="#2F6FDE" stroke-width="2"/>`).join('')});
  (o.spot||[]).forEach(q=>mark(sx+q[0]*k,sy+q[1]*k,q[2]*k,q[3]*k,q[4]));
  b+=R(114,H-nh-1,aw-1,nh,'#fff',{r:0,st:L})+T(126,H-nh+17,o.notes||(tool==='p'?'Click to add notes':'Click to add speaker notes'),{s:13,f:o.notes?N:G});
  if(o.noteshit)mark(120,H-nh+2,aw-24,nh-8,'Notes');
  if(tool==='p'){b+=T(W-pw-14,H-8,o.copilot||o.notes!==undefined?'':'Notes',{s:12,a:'end',f:G});if(o.copilot){b+=`<circle cx="${W-pw-28}" cy="${H-24-nh}" r="15" fill="#fff" stroke="${N}" stroke-width="2"/>`+T(W-pw-28,H-19-nh,'✦',{s:16,a:'middle'});mark(W-pw-43,H-39-nh,30,30,'Copilot')}}
  if(o.labels){const lab=(X,Y,t)=>{over+=R(X,Y,wid(t,14)+16,24,N,{r:4})+T(X+8,Y+17,t,{f:'#fff',b:1,s:14});say.push(t)};lab(300,64,'Menus');lab(12,top+150,'Filmstrip');lab(sx+sw/2-36,sy+sw*9/32+26,'Canvas');lab(sx+40,H-nh-24,'Speaker notes')}
 }
 // menu contents
 const list=(X,Y,rows,hit)=>{const w=Math.max(...rows.map(r=>wid(r,13)))+34;let out={};over+=R(X,Y,w,rows.length*24+10,'#fff',{st:'#8D95B0'});rows.forEach((r,i)=>{over+=T(X+12,Y+22+i*24,r,{s:13})});
  if(hit&&rows.includes(hit)){const i=rows.indexOf(hit);mark(X+5,Y+6+i*24,w-10,22,hit);out={x:X+w,y:Y+4+i*24}}return out};
 if(o.menu&&o.items){
  if(rib&&o.menu!=='File'){let X=14,at;o.items.forEach(t=>{const w=Math.max(wid(t,12.5)+16,50);b+=R(X,68,w,36,'#F6F7FB',{st:L})+T(X+w/2,91,t,{s:12.5,a:'middle'});if(t===o.hit){at=X;mark(X,68,w,36,t)}X+=w+8});if(o.sub)list(at,112,o.sub,o.subhit)}
  else{const p=list(pos[o.menu][0],60,o.items,o.hit);if(o.sub)list(p.x+2,Math.min(p.y,H-o.sub.length*24-16),o.sub,o.subhit)}
 }else if(!rib&&!vids){const tb=o.tools||['+','Undo','Text box','Image','Shape','Line','Link','Background','Layout','Theme'];let X=16;tb.forEach(t=>{const w=wid(t,12)+10;b+=T(X+5,77,t,{s:12,f:G});if(t===o.toolhit)mark(X,64,w,17,t);X+=w+6})}
 else if(vids){}
 else{let X=14;(o.tools||['New Slide','Layout','Font','B','I','Font Color','Align']).forEach(t=>{const w=Math.max(wid(t,12.5)+16,34);b+=R(X,68,w,36,'#F6F7FB',{st:L})+T(X+w/2,91,t,{s:12.5,a:'middle'});if(t===o.toolhit)mark(X,68,w,36,t);X+=w+8})}
 // panel
 if(o.panel){const X=W-pw-1;b+=R(X,top,pw,H-top-2,'#fff',{r:0,st:L})+T(X+14,top+26,o.panel.title,{b:1,s:15});let y=top+42;const hits=[].concat(o.panel.hit||[]);
  o.panel.rows.forEach(r=>{if(r[0]==='#'){b+=T(X+14,y+16,r.slice(1),{b:1,s:12.5,f:G});y+=26;return}const big=r.startsWith('>');const t=r.replace(/^>/,'');b+=R(X+12,y,pw-24,big?74:28,big?'#F6F7FB':'#fff',{st:'#B9C0D4'});
   if(big){const words=t.split(' ');let ln='',k=0;words.forEach((w,i)=>{if(wid(ln+w,12.5)>pw-46){b+=T(X+20,y+18+k*16,ln,{s:12.5});ln='';k++}ln+=w+' '});b+=T(X+20,y+18+k*16,ln,{s:12.5})}else b+=T(X+20,y+19,t,{s:13});
   if(hits.includes(t))mark(X+12,y,pw-24,big?74:28,t);y+=big?82:36})}
 if(o.ctx)list(96,Math.min(top+30+(o.ctx.at??cur)*60,H-o.ctx.rows.length*24-20),o.ctx.rows,o.ctx.hit);
 if(o.dlg){const d=o.dlg,w=330,h=d.rows.length*30+92,X=o.menu?375:220,Y=Math.max(66,(H-h)/2+20);over+=R(X,Y,w,h,'#fff',{st:'#8D95B0',sw:2,r:8})+T(X+18,Y+30,d.title,{b:1,s:16});
  d.rows.forEach((r,i)=>{const y=Y+42+i*30;over+=R(X+16,y,w-32,26,'#F6F7FB',{st:L})+T(X+26,y+18,r,{s:13});});
  [].concat(d.hit||[]).forEach(q=>{const i=d.rows.indexOf(q);mark(X+16,Y+42+i*30,w-32,26,q)});
  if(d.btn){const bw=wid(d.btn,14)+26;over+=R(X+w-bw-16,Y+h-38,bw,27,N)+T(X+w-bw/2-16,Y+h-20,d.btn,{f:'#fff',a:'middle',b:1,s:14});mark(X+w-bw-16,Y+h-38,bw,27,d.btn)}}
 const app=vids?'Google Vids':tool==='p'?'PowerPoint':'Google Slides';
 return wrap(b+over,`Simplified drawing of the ${app} window. `+(say.length?(o.labels||o.drag?say.join(', '):'Click in this order: '+say.join(', then '))+'.':''))
}
window.SBSPictures={picture,slideSVG,slide:(n,alt)=>`<svg class="slidepic" viewBox="0 0 640 360" role="img" aria-label="${e(alt||'Example slide')}">${(S[n]||S.blank)()}</svg>`};
})();
