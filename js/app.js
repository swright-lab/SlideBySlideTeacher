(function(){
const D=window.SBS,P=window.SBSPictures,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const TOOL={p:'PowerPoint',g:'Google Slides'},OS={w:'Windows',m:'Mac'};
/* ---- saved progress (this browser only) ---- */
let S={tool:'g',os:/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent)?'m':'w',done:{},at:{},text:{},survey:{}};
try{const r=JSON.parse(localStorage.getItem('slideBySlide')||'{}');for(const k of ['done','at','text','survey'])if(r[k]&&typeof r[k]==='object')S[k]=r[k];if(TOOL[r.tool])S.tool=r.tool;if(OS[r.os])S.os=r.os;S.all=!!r.all;if(D.lessons[r.last])S.last=r.last}catch(e){}
const save=()=>{try{localStorage.setItem('slideBySlide',JSON.stringify(S))}catch(e){}};
const say=t=>{$('#say').textContent='';setTimeout(()=>$('#say').textContent=t,50)};
/* ---- wording for the chosen computer ---- */
const fill=s=>String(s).replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)\]\]/g,(_,w,m)=>S.os==='m'?m:w).replace(/\{C\}/g,S.os==='m'?'Command':'Ctrl').replace(/\{A\}/g,S.os==='m'?'Option':'Alt');
const fillObj=o=>JSON.parse(JSON.stringify(o),(k,v)=>typeof v==='string'?fill(v):v);
const pathOf=id=>D.paths.find(p=>p.lessons.includes(id));
const link=(h,t,c='')=>`<a class="${c}" href="#/${h}">${t}</a>`;
function chooser(osToo=true){const seg=(k,o,l)=>`<div class="seg" role="group" aria-label="${l}">${Object.entries(o).map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
 return `<div class="choose">${seg('tool',TOOL,'Which tool are you using?')}${osToo?seg('os',OS,'Which computer are you using?'):''}</div>`}

/* ---- pages ---- */
function home(){
 const last=S.last&&!S.done[S.last]?S.last:null;
 return `<div class="home"><h1>Learn PowerPoint and Google Slides at your own pace</h1>
 <p class="lead">Pick your tool, then pick where you are today. You can change either one at any time.</p>${chooser()}
 ${last?`<div class="resume"><p>You were working on <b>${D.lessons[last].title}</b>.</p>${link('lesson/'+last,'Keep going','btn small')}</div>`:''}
 <ul class="sorter">${D.paths.map(p=>`<li><a class="${p.color}" href="#/path/${p.id}">${P.slide(p.pic,'').replace('role="img" aria-label="Example slide"','aria-hidden="true"')}<h2>${p.name}</h2><p>${p.blurb}</p><span class="go">${p.lessons.some(l=>S.done[l])?'Continue':'Start here'}</span></a></li>`).join('')}</ul>
 <div class="after"><div><h2><label for="q0">Need one quick answer?</label></h2><form class="find" id="find"><input type="search" id="q0" placeholder="Try: crop a picture"><button class="btn small">Search</button></form></div>
 <div><h2>Not sure where to start?</h2><p>Can you add a slide, insert a picture and present without help? If not, choose the first path. If so, choose the second. You can open any lesson in any order.</p></div></div></div>`}

function path(id){const p=D.paths.find(x=>x.id===id);if(!p)return home();const n=p.lessons.filter(l=>S.done[l]).length,all=n===p.lessons.length,mins=p.lessons.reduce((a,l)=>a+D.lessons[l].min,0);
 return `<div class="${p.color}">${link('','All paths','back')}<h1>${p.title}</h1><p class="lead">${p.blurb}</p><p style="margin-top:.8em">About ${mins} minutes in all. Your place is saved in this browser.</p>
 <blockquote class="verse">${p.verse}</blockquote>
 ${!n&&!sv(id).pre?`<div class="resume"><p><b>Take the two-minute survey first.</b> You will answer it again at the end and see what changed.</p>${link('survey/'+id+'/before','Take the survey','btn small')}</div>`:''}
 <ul class="rows">${p.lessons.map((l,i)=>{const L=D.lessons[l];return `<li class="${S.done[l]?'done':''}"><a href="#/lesson/${l}"><span class="dot">${S.done[l]?'<span aria-hidden="true">✓</span><span class="sr">Done</span>':i+1}</span><span><h2>${L.title}</h2><p>${L.goal}</p></span><span class="t">${L.min} min</span></a></li>`}).join('')}</ul>
 ${all?`<p>You finished every lesson in this path.</p><div class="move">${sv(id).post?link('survey/'+id+'/results','See your survey results','btn'):link('survey/'+id+'/after','Take the closing survey','btn')}${link('certificate/'+id,'Get your certificate','btn alt')}</div>`:`<p>${n} of ${p.lessons.length} lessons done. A certificate opens here when you finish them all.</p>`}</div>`}

const pick=(st,k)=>{const o=st[S.tool+k]||st['b'+k];return o?P.picture(S.tool,fillObj(o)):''};
function stepBody(st){const see=st.see||st['see'+S.tool],tip=st.tip||st['tip'+S.tool];const stuck=[st.stuck,st['stuck'+S.tool],S.os==='m'?st.stuckMac:''].filter(Boolean);
 return `${st.b?fill(st.b):''}${st[S.tool]?fill(st[S.tool]):''}${st.widget?`<div class="widget" data-w="${st.widget}"></div>`:''}${st.pic?P.slide(st.pic):''}${pick(st,'p')}${see?`<p class="see">${fill(see)}</p>`:''}${tip?`<div class="tip">${fill(tip)}</div>`:''}${st.src?`<p>Source: <a href="${st.src[1]}" target="_blank" rel="noopener">${st.src[0]}</a>. Checked ${D.checked}.</p>`:''}${stuck.length?`<details><summary>Not working?</summary><div><p>${stuck.map(fill).join('</p><p>')}</p></div></details>`:''}`}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function checkBody(id,L){const p=pathOf(id),i=p.lessons.indexOf(id),nx=p.lessons[i+1];
 return `<p>Try each one in your own deck. If one is not true yet, go back to that step.</p>${L.check.map((c,j)=>`<label class="tick"><input type="checkbox" data-tick="${id}:${j}" ${S.text['t_'+id+j]?'checked':''}><span>${c}</span></label>`).join('')}
 <h3 style="margin-top:1.4em">${fill(L.quiz.q)}</h3><div class="opts">${shuffle([0,1,2]).map(j=>`<button data-quiz="${id}:${j}">${fill(L.quiz.a[j])}</button>`).join('')}</div><p class="fb" role="status"></p>
 <div class="move"><button class="btn" data-finish="${id}">${nx?'Mark done and go to the next lesson':'Mark done and finish the path'}</button></div>`}
function lesson(id,n){const L=D.lessons[id];if(!L)return home();const p=pathOf(id),T=L.steps.length;n=n===undefined?Math.min(S.done[id]?0:S.at[id]||0,T):Math.max(0,Math.min(T,(parseInt(n)||1)-1));
 S.at[id]=n;S.last=id;save();
 const tabs=[...L.steps.map(s=>s.t),'Check your work'];
 return `<div class="${p.color}">${link('path/'+p.id,'Back to “'+p.title+'”','back')}<div class="lhead"><div><h1>${L.title}</h1><p>${L.goal} About ${L.min} minutes.</p></div>${L.same?'':chooser()}</div>
 <div class="lesson"><ol class="film" aria-label="Steps in this lesson">${S.all?'':tabs.map((t,i)=>`<li class="${i<n||S.done[id]?'done':''}"><button data-step="${i+1}" ${i===n?'aria-current="step"':''}><span class="dot">${i+1}</span><span>${t}</span></button></li>`).join('')}</ol>
 <div class="stage">${S.all?L.steps.map((s,i)=>`<section class="step" style="margin:0"><h2>${i+1}. ${s.t}</h2>${stepBody(s)}</section>`).join('')+`<section class="step" style="margin:0"><h2>Check your work</h2>${checkBody(id,L)}</section>`:
  `<p class="count">Step ${n+1} of ${T+1}</p><h2 tabindex="-1">${tabs[n]}</h2>${n<T?stepBody(L.steps[n]):checkBody(id,L)}
  <div class="move">${n?`<button class="btn alt" data-step="${n}">Back</button>`:''}${n<T?`<button class="btn" data-step="${n+2}">${n===T-1?'Check my work':'Next step'}</button>`:''}</div>`}
 <p class="noprint"><button class="linkish" data-all>${S.all?'Show one step at a time':'Show all steps on one page'}</button>${S.all?' &nbsp; <button class="linkish" data-print>Print this lesson</button>':''}</p></div></div></div>`}

function help(q=''){return `<h1>Quick help</h1><p class="lead">Find one answer and get back to your deck.</p><div style="margin:24px 0">${chooser()}</div><label for="q" style="font-weight:700">What are you trying to do?</label><input type="search" id="q" value="${esc(q)}" placeholder="Try: link, notes, video, share" style="max-width:560px;display:block;margin:6px 0 20px"><div id="hits"></div>`}
function hits(){const q=$('#q').value.toLowerCase().split(/\s+/).filter(w=>w.length>1&&!['the','my','to','how','do','an','in','on','of'].includes(w));
 const f=D.help.filter(h=>q.every(w=>h.join(' ').toLowerCase().includes(w.replace(/(ing|s)$/,''))));
 $('#hits').innerHTML=f.map(h=>`<details ${q.length&&f.length<4?'open':''}><summary>${h[0]}</summary><div><p>${fill(h[S.tool==='p'?2:3])}</p></div></details>`).join('')||'<p>No match. Try one word, such as “picture” or “share.”</p>'}

function news(){const N={p:'PowerPoint',g:'Google Slides',v:'Google Vids'};return `<div class="magenta"><h1>What’s new</h1><p class="lead">Recent changes worth a teacher’s time, and who gets them. Last checked ${D.checked}.</p>
 <p style="margin-top:1em">Features arrive on different days for different schools. If a button is missing, your plan may not include it or your school may have it turned off.</p>
 <section class="newsgrid">${D.news.map(x=>`<article class="news"><p class="meta"><span class="tag ${x.tool}">${N[x.tool]}</span>${x.when}</p><h2>${x.what}</h2><p>${x.body}</p><p><b>Who has it:</b> ${x.who}</p><p>${x.go?link(x.go,'See the steps'):link('lesson/'+x.lesson,'Open the lesson')} &nbsp; <a href="${x.src}" target="_blank" rel="noopener">Read the source</a></p></article>`).join('')}</section>
 <section><h2>Been there a while, still missed</h2><table><tr><th>Feature</th><th>What it does</th></tr>${D.older.map(o=>`<tr><td>${link('lesson/'+o[3],o[0])}<br>${o[1]==='b'?'Both tools':N[o[1]]}</td><td>${o[2]}</td></tr>`).join('')}</table></section>
 <section><h2>Which tool for which job?</h2><table><tr><th>Job</th><th>Better fit</th><th>Why</th></tr>${D.compare.map(c=>`<tr><td>${c[0]}</td><td><b>${c[1]}</b></td><td>${c[2]}</td></tr>`).join('')}</table></section></div>`}

const files=[['Slide_by_Slide_PowerPoint_Packet.pdf','PowerPoint packet','Illustrated steps for Windows and Mac, shortcuts, a lesson planner and AI prompts. Print it or keep it open on a second device.'],['Slide_by_Slide_Google_Slides_Packet.pdf','Google Slides packet','The same packet for Google Slides.'],['Lesson_Template.pptx','Five-slide lesson template','Fill in the blanks. The buttons already work. Opens in PowerPoint or Google Slides.'],['Fox_Finished_Lesson.pptx','Finished fox lesson','All five slides and seven linked buttons, to compare with yours.'],['Fox_First_Three_Slides.pptx','First three fox slides','A starting point if you skip the first path.'],['../assets/Fox_Illustration.jpg','Fox picture','For the title slide lesson.']];
function downloads(){return `<h1>Downloads</h1><p class="lead">The lessons work without any of these. Take what helps.</p><div style="margin-top:26px">${files.map(f=>`<div class="dl"><div><h2 style="font-size:1.2rem">${f[1]}</h2><p>${f[2]}</p></div><a class="btn small" href="downloads/${f[0]}" download aria-label="Download ${f[1]}">Download</a></div>`).join('')}</div>
 <section><h2>Looking for a lesson idea?</h2><p>Browse 36 short activities by subject and grade band.</p>${link('ideas','Browse lesson ideas','btn alt')}</section>`}

function ideas(){return `${link('downloads','Downloads','back')}<h1>Lesson ideas</h1><p class="lead">Each one fits on a few slides and gives students something to do.</p><div class="pickers"><div><label for="sub">Subject</label><select id="sub"><option value="">All subjects</option>${D.ideas.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select></div><div><label for="gr">Grade band</label><select id="gr"><option value="">All grades</option><option value="1">Elementary</option><option value="2">Middle school</option><option value="3">High school</option></select></div></div><div id="ideaList" class="newsgrid"></div>`}
function ideaList(){const s=$('#sub').value,g=$('#gr').value,B=['','Elementary','Middle school','High school'];$('#ideaList').innerHTML=D.ideas.map((x,i)=>s!==''&&+s!==i?'':[1,2,3].filter(b=>!g||+g===b).map(b=>{const[t,d]=x[b].split('|');return `<article class="news"><p class="meta">${x[0]}, ${B[b].toLowerCase()}</p><h2>${t}</h2><p>${d}</p></article>`}).join('')).join('')}

function certificate(id){const p=D.paths.find(x=>x.id===id);if(!p)return home();if(!p.lessons.every(l=>S.done[l]))return `<h1>Your certificate is not ready yet</h1><p class="lead">Finish the remaining lessons in this path to open it.</p><p style="margin-top:1.4em">${link('path/'+id,'Back to the path','btn')}</p>`;
 const when=S.text['date_'+id]||(S.text['date_'+id]=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}));save();const m=p.lessons.reduce((a,l)=>a+D.lessons[l].min,0);
 return `<div class="${p.color}"><style>@page{size:11in 8.5in;margin:.4in}</style><div class="noprint">${link('path/'+id,'Back to “'+p.title+'”','back')}<h1>Your certificate</h1><p style="margin-top:1em"><label for="nm"><b>Your name</b></label></p><input type="text" id="nm" value="${esc(S.text.name)}" autocomplete="name" maxlength="45" style="max-width:420px"><div class="move"><button class="btn" data-print>Print or save as PDF</button></div><p>The study time is the planned length of the lessons added together. The site does not time you.</p></div>
 <div class="certwrap"><div class="cert"><img src="assets/Fox_Illustration.jpg" alt=""><div class="cbody">
 <h2>Certificate of completion</h2><p class="cs">This certifies that</p><div class="nm" id="nmOut">${esc(S.text.name)}</div><p class="cs">completed all ${p.lessons.length} lessons in</p><h3>${p.title}</h3>
 <ul>${p.lessons.map(l=>`<li>${D.lessons[l].title}</li>`).join('')}</ul>
 <p class="cv">“Study to shew thyself approved unto God, a workman that needeth not to be ashamed.” <span>2 Timothy 2:15, KJV</span></p>
 <div class="csign"><div><b>${when}</b><span>Date completed</span></div><div><b>About ${m} minutes</b><span>Estimated study time</span></div><div><b>&nbsp;</b><span>School signature</span></div></div>
 <p class="cf">Slide by Slide, ${D.school}. Completion is self-reported.</p></div></div></div></div>`}

/* ---- before and after surveys ---- */
const sv=id=>(S.survey[id]&&typeof S.survey[id]==='object')?S.survey[id]:{};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,right=a=>a.filter(x=>x===0).length;
function survey(id,w){const p=D.paths.find(x=>x.id===id),V=D.survey[id];if(!p||!V)return home();const r=sv(id),post=w==='after',back=link('path/'+id,'Back to “'+p.title+'”','back');
 const stop=(h,t,b)=>`<div class="${p.color}">${back}<h1>${h}</h1><p class="lead" style="margin-bottom:1.4em">${t}</p>${b}</div>`;
 if(w==='results')return r.post?results(p,V,r):stop('No results yet','Finish the lessons and take the closing survey to see what changed.',link('path/'+id,'Back to the lessons','btn'));
 if(post&&!p.lessons.every(l=>S.done[l]))return stop('Finish the lessons first','The closing survey opens when every lesson in this path is done.',link('path/'+id,'Back to the lessons','btn'));
 if(post&&r.post)return results(p,V,r);
 if(!post&&(r.pre||p.lessons.some(l=>S.done[l])))return stop(r.pre?'You already took this survey':'The opening survey is closed',r.pre?'You will see it again after the last lesson.':'It only works before the first lesson. You can still take the closing survey.',link('path/'+id,'Go to the lessons','btn'));
 return `<div class="${p.color}">${back}<h1>${post?'What can you do now?':'Where are you starting?'}</h1><p class="lead">${post?'The same questions as before, plus a few about the lessons. About four minutes.':'Five ratings and three questions. About two minutes. This is not a test, and low ratings are normal here.'}</p>
 <form class="sv" data-survey="${id}:${post?'post':'pre'}" novalidate><h2>How confident are you?</h2><ol class="scale">${D.survey.scale.map(x=>`<li>${x}</li>`).join('')}</ol>
 ${V.skills.map((k,i)=>`<fieldset class="rate"><legend>${k}</legend><div>${D.survey.scale.map((x,n)=>`<label><input type="radio" name="c${i}" value="${n+1}" aria-label="${n+1}, ${x}"><span aria-hidden="true">${n+1}</span></label>`).join('')}</div></fieldset>`).join('')}
 <h2>What would you do?</h2>${V.know.map((q,i)=>`<fieldset class="know"><legend>${q.q}</legend>${[...shuffle([0,1,2]),3].map(j=>`<label class="tick"><input type="radio" name="k${i}" value="${j}"><span>${j===3?'I am not sure':q.a[j]}</span></label>`).join('')}</fieldset>`).join('')}
 ${post?`<h2>About the lessons</h2><p>These are optional.</p><label for="sHelp">Which lesson helped most?</label><select id="sHelp"><option value="">Choose one</option>${p.lessons.map(l=>`<option>${D.lessons[l].title}</option>`).join('')}</select>
 <label for="sUn">What was unclear or needed more?</label><textarea id="sUn" rows="3" maxlength="500"></textarea><label for="sNext">What will you try next week? Name a class, a skill and what you hope students will do.</label><textarea id="sNext" rows="3" maxlength="500"></textarea>
 <label for="sFol">What follow-up would help?</label><select id="sFol"><option value="">Choose one</option>${D.survey.followUp.map(x=>`<option>${x}</option>`).join('')}</select>`:''}
 <p class="fb" role="alert"></p><div class="move"><button class="btn">${post?'See what changed':'Save and start the lessons'}</button>${post?link('certificate/'+id,'Skip to my certificate'):link('path/'+id,'Skip the survey')}</div></form></div>`}
function saveSurvey(f){const[id,w]=f.dataset.survey.split(':'),get=n=>{const x=f.querySelector(`[name=${n}]:checked`);return x?+x.value:null},V=D.survey[id];
 const names=[...V.skills.map((_,i)=>'c'+i),...V.know.map((_,i)=>'k'+i)],miss=names.filter(n=>get(n)===null);
 $$('fieldset',f).forEach(x=>x.classList.remove('miss'));
 if(miss.length){miss.forEach(n=>f.querySelector(`[name=${n}]`).closest('fieldset').classList.add('miss'));$('.fb',f).textContent=miss.length===1?'One question still needs an answer. It is marked in orange.':miss.length+' questions still need an answer. They are marked in orange.';f.querySelector(`[name=${miss[0]}]`).focus();return}
 const r={c:V.skills.map((_,i)=>get('c'+i)),k:V.know.map((_,i)=>get('k'+i))};
 if(w==='post')Object.assign(r,{help:$('#sHelp').value,unclear:$('#sUn').value.trim(),next:$('#sNext').value.trim(),follow:$('#sFol').value});
 S.survey[id]={...sv(id),[w]:r};save();location.hash=w==='post'?'#/survey/'+id+'/results':'#/lesson/'+D.paths.find(p=>p.id===id).lessons[0]+'/1'}
function skillLines(V,r){return V.skills.map((k,i)=>k+': '+(r.pre?r.pre.c[i]+' to ':'')+r.post.c[i])}
function results(p,V,r){const a=r.pre?avg(r.pre.c).toFixed(1):null,b=avg(r.post.c).toFixed(1),L=window.SBS_SURVEY_LINK;
 const dots=(x,c)=>[1,2,3,4].map(n=>`<i class="${n<=x?c:''}"></i>`).join('');
 return `<div class="${p.color}">${link('path/'+p.id,'Back to “'+p.title+'”','back')}<h1>What changed</h1>
 <p class="lead">${a===null?`Your average confidence is ${b} out of 4. You skipped the opening survey, so there is nothing to compare it with.`:+b>+a?`Your average confidence went from ${a} to ${b} out of 4.`:+b===+a?`Your average confidence stayed at ${b} out of 4.`:`Your average confidence went from ${a} to ${b} out of 4. That can happen when a lesson shows you how much there is to a skill.`} ${r.pre?`You answered ${right(r.pre.k)} of 3 questions correctly before and ${right(r.post.k)} of 3 after.`:`You answered ${right(r.post.k)} of 3 questions correctly.`}</p>
 <table class="grow"><tr><th>Skill</th>${r.pre?'<th>Before</th>':''}<th>After</th></tr>${V.skills.map((k,i)=>`<tr><td>${k}</td>${r.pre?`<td><span class="dots" aria-hidden="true">${dots(r.pre.c[i],'b')}</span> ${r.pre.c[i]}</td>`:''}<td><span class="dots" aria-hidden="true">${dots(r.post.c[i],'a')}</span> ${r.post.c[i]}</td></tr>`).join('')}</table>
 <h2>The three questions</h2>${V.know.map((q,i)=>`<div class="ans"><p><b>${q.q}</b></p><p>${r.post.k[i]===0?'You chose the best answer: ':'Best answer: '}<b>${q.a[0]}.</b> ${q.why}</p></div>`).join('')}
 <div class="noprint">${L?`<h2>Share your results</h2><p>This opens a form with your results filled in. Nothing is sent until you click Submit there.</p><label for="nm2"><b>Your name (optional)</b></label><input type="text" id="nm2" maxlength="45" style="max-width:420px;display:block;margin-top:4px">`:''}
 <div class="move">${L?`<button class="btn" data-send="${p.id}">Open the form</button>`:''}${link('certificate/'+p.id,'Get your certificate',L?'btn alt':'btn')}<button class="linkish" data-copyres="${p.id}">Copy my results</button><button class="linkish" data-print>Print</button></div></div></div>`}
function resultFields(id,name){const p=D.paths.find(x=>x.id===id),V=D.survey[id],r=sv(id);return {PATH:p.title,TOOL:TOOL[S.tool],CB:r.pre?avg(r.pre.c).toFixed(1):'',CA:avg(r.post.c).toFixed(1),KB:r.pre?right(r.pre.k):'',KA:right(r.post.k),SKILLS:skillLines(V,r).join('\n'),HELPED:r.post.help,UNCLEAR:r.post.unclear,NEXT:r.post.next,FOLLOW:r.post.follow,NAME:name||''}}
function formURL(id,name){const v=resultFields(id,name);return String(window.SBS_SURVEY_LINK).trim().replace(/ZZ([A-Z]+)ZZ/g,(_,k)=>encodeURIComponent(v[k]??''))}

/* ---- practice widgets ---- */
const W={
 makeover(el){const on=S._mk=S._mk||{};const draw=()=>{const c=on.cut;el.innerHTML=`<div class="mk ${on.big?'big':''} ${on.con?'con':''} ${on.cut?'cut':''}"><b>${c?'Write a diary entry about market day in 1770. Use two details from the map.':'Colonial Market Day'}</b>${c?'':'<span>Today we are going to imagine what it might have been like to go to market in 1770. After examining the map with a partner, write a diary entry that includes two map details. Remember to think about who you are and what you can afford.</span>'}</div><div class="btns">${[['cut','Cut the words'],['big','Enlarge the text'],['con','Fix the contrast']].map(([k,t])=>`<button class="btn small ${on[k]?'':'alt'}" aria-pressed="${!!on[k]}" data-k="${k}">${t}</button>`).join('')}</div><p class="fb" role="status" style="margin:14px 0 0">${on.cut&&on.big&&on.con?'All three fixed. The task is now the slide, and the rest belongs in your notes.':on.cut?'The task is the first thing you read.':on.big?'Bigger helps, but there are still too many words.':on.con?'Now you can read it. Can you find the task?':''}</p>`;$$('[data-k]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;on[k]=!on[k];draw();$(`[data-k=${k}]`,el).focus()})};draw()},
 contrast(el){el.innerHTML=`<div class="colors"><div><label for="fg">Text</label><input type="color" id="fg" value="#7a8fa6"></div><div><label for="bg">Background</label><input type="color" id="bg" value="#ffffff"></div></div><p class="sample">Which detail shows the narrator is afraid?</p><p class="fb" role="status"></p>`;
  const lum=h=>h.slice(1).match(/../g).reduce((r,x,i)=>{x=parseInt(x,16)/255;return r+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0),go=()=>{const f=$('#fg',el).value,b=$('#bg',el).value,a=lum(f),c=lum(b),r=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);Object.assign($('.sample',el).style,{color:f,background:b});$('.fb',el).textContent=(Math.floor(r*10)/10).toFixed(1)+' to 1. '+(r>=4.5?'This passes.':r>=3?'This passes only for very large text. Darken one color or lighten the other.':'Too faint. Darken one color or lighten the other.')};$$('input',el).forEach(i=>i.oninput=go);go()},
 fox(el){let n=1;const H={1:[['Start reading',2,27,285,140,40]],2:[['Find the clues',3,46,290,160,40]],3:[['Go to the question',4,46,290,180,40]],4:[['Worried',5,43,215,240,62],['Bored',3,317,215,240,62]],5:[['Read the clues again',3,46,290,190,40],['Start over',1,252,290,115,40]]},A=['','Title: Why did the fox hide the letter?','Learning goal: I can use two clues to explain the fox’s choice.','What does the fox do? “The fox looked over his shoulder and tucked the letter beneath his coat.” Why might he look back?','Is the fox worried or bored? Choose the feeling his actions show.','Worried fits the clues. He may be afraid someone will see the letter. On your own, name two clues and explain your inference.'];
  const draw=f=>{el.innerHTML=`<div class="play">${P.slide(n<4?'fox'+n+'b':'fox'+n,A[n])}${H[n].map(h=>`<button class="hot" aria-label="${h[0]}" data-to="${h[1]}" style="left:${h[2]/6.4}%;top:${h[3]/3.6}%;width:${h[4]/6.4}%;height:${h[5]/3.6}%"></button>`).join('')}</div><p class="fb" role="status" style="margin:12px 0 0">Slide ${n} of 5</p>`;$$('.hot',el).forEach(b=>b.onclick=()=>{n=+b.dataset.to;draw(1)});if(f)$('.hot',el).focus()};draw()},
 morph(el){el.innerHTML='<div class="morph" role="img" aria-label="A water drop that rises from the sea and grows into a cloud of vapor"><i>water</i></div><div class="btns"><button class="btn small">Go to the next slide</button></div>';const m=$('.morph',el),b=$('button',el);b.onclick=()=>{m.classList.toggle('on');b.textContent=m.classList.contains('on')?'Go back a slide':'Go to the next slide'}},
 prompt(el){const F=[['grade','Grade and subject','Grade 7 English'],['topic','Topic','Supporting a claim'],['goal','What students will do by the end','support a claim with two pieces of evidence'],['src','Source it should use','the attached article']];
  el.innerHTML=F.map(f=>`<label for="pr_${f[0]}">${f[1]}</label><input type="text" id="pr_${f[0]}" placeholder="${f[2]}" value="${esc(S.text['pr_'+f[0]])}">`).join('')+'<label for="prOut">Your prompt</label><textarea id="prOut" rows="9" readonly></textarea><div class="btns"><button class="btn small">Copy the prompt</button></div>';
  const go=()=>{const v=k=>(S.text['pr_'+k]||F.find(f=>f[0]===k)[2]).trim();$('#prOut',el).value=`Create five slides for ${v('grade')} on this topic: ${v('topic')}. By the end, students will ${v('goal')}. Use only ${v('src')} for facts. If something is missing, say so and leave a blank. Do not invent facts, numbers or quotations.\n\nSlide 1: an opening question. Slide 2: the learning goal. Slide 3: one worked example. Slide 4: a question with two believable answers. Slide 5: a task each student does alone.\n\nKeep each slide under 25 words. Put explanations and the answer in the speaker notes. Suggest alt text for any picture.`};
  $$('input',el).forEach(i=>i.oninput=()=>{S.text[i.id]=i.value;save();go()});$('button',el).onclick=e=>copy($('#prOut',el).value,e.target);go()},
 judge(el){const Q=[['Everyone agrees our library needs longer hours.',0,'Invented. Twelve of 20 students asked for it. That is not everyone.'],['Studies prove grades will rise by 40 percent.',0,'Invented. The source has no studies and says nothing about grades.'],['In a survey, 12 of 20 students asked for longer hours.',1,'Supported. It matches the source exactly.'],['Explain why this is true.',0,'A weak task. It tells students to defend the claim, not to judge whether evidence supports it.']];
  el.innerHTML=Q.map((q,i)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0"><p style="margin:0 0 8px"><b>“${q[0]}”</b></p><div class="btns" style="margin:0"><button class="btn alt small" data-j="${i}:1">Keep it</button><button class="btn alt small" data-j="${i}:0">Fix it</button></div><p class="fb" role="status" style="margin:8px 0 0"></p></div>`).join('');
  $$('[data-j]',el).forEach(b=>b.onclick=()=>{const[i,v]=b.dataset.j.split(':').map(Number),box=b.closest('div').parentNode;$$('button',box).forEach(x=>{x.classList.toggle('alt',x!==b);x.setAttribute('aria-pressed',x===b)});$('.fb',box).textContent=(v===Q[i][1]?'Yes. ':'Look again. ')+Q[i][2]})},
 rewrite(el){el.innerHTML=`<label for="rw">Your slide</label><textarea id="rw" rows="4">${esc(S.text.rw)}</textarea><details style="margin-top:14px"><summary>Compare with one good version</summary><div><p><b>“Our library should stay open later.”</b> In a class survey, 12 of 20 students asked for longer hours.</p><p>Which sentence is the claim? Which is the evidence? Is the evidence strong enough? Explain.</p></div></details>`;$('#rw',el).oninput=e=>{S.text.rw=e.target.value;save()}},
 faith(el){const F=[['fc','Creation: What good thing did God design here?','God made people to live in honest, trusting friendship.'],['ff','Fall: How do we see it broken or misused?','Fear makes us hide things, even from people who could help.'],['fr','Redemption: How does Christ speak to that?','We can bring our worries to him because he cares for us (1 Peter 5:7).'],['fs','Restoration: What can students do about it now?','Notice someone who seems worried and offer to listen.']];
  el.innerHTML=F.map(f=>`<label for="${f[0]}">${f[1]}</label><textarea id="${f[0]}" rows="2">${esc(S.text[f[0]])}</textarea>`).join('')+'<div class="btns"><button class="btn small" data-c>Copy my notes</button><button class="btn alt small" data-e>Show the fox example</button></div><div class="ex" role="status"></div>';
  $$('textarea',el).forEach(t=>t.oninput=()=>{S.text[t.id]=t.value;save()});$('[data-c]',el).onclick=e=>copy(F.map(f=>f[1]+'\n'+(S.text[f[0]]||'')).join('\n\n'),e.target);
  $('[data-e]',el).onclick=()=>{$('.ex',el).innerHTML=`<div class="tip">${F.map(f=>`<p><b>${f[1].split(':')[0]}:</b> ${f[2]}</p>`).join('')}</div>`}}
};
async function copy(t,b){const o=b.textContent;let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(x){ok=false}a.remove()}b.textContent=ok?'Copied':'Select the text and copy it';say(b.textContent);setTimeout(()=>b.textContent=o,2000)}

/* ---- routing ---- */
const NAV=[['','Lessons'],['help','Quick help'],['new','What’s new'],['downloads','Downloads']];
function show(focus){let[r,a,b]=location.hash.replace(/^#\/?/,'').split('/').map(x=>{try{return decodeURIComponent(x)}catch(e){return ''}});
 const M=$('#main'),pages={path:()=>path(a),lesson:()=>lesson(a,b),help:()=>help(a),new:news,downloads,ideas,certificate:()=>certificate(a),survey:()=>survey(a,b)};
 M.innerHTML=(pages[r]||home)();
 const cur=['help','new'].includes(r)?r:['downloads','ideas'].includes(r)?'downloads':'';
 $('#nav').innerHTML=NAV.map(n=>`<a href="#/${n[0]}" ${n[0]===cur?'aria-current="page"':''}>${n[1]}</a>`).join('');
 $$('[data-w]',M).forEach(e=>W[e.dataset.w](e));
 $$('.copy',M).forEach(e=>{const x=document.createElement('button');x.className='btn alt small';x.textContent='Copy';x.onclick=()=>copy(e.textContent,x);e.after(x);x.style.marginBottom='1em'});
 if($('#q')){hits();$('#q').oninput=hits}
 if($('#ideaList')){ideaList();$$('.pickers select').forEach(s=>s.onchange=ideaList)}
 if($('#find'))$('#find').onsubmit=e=>{e.preventDefault();location.hash='#/help/'+encodeURIComponent($('#q0').value)};
 if($('#nm'))$('#nm').oninput=e=>{S.text.name=e.target.value;$('#nmOut').textContent=e.target.value;save()};
 const h=$('h1',M);document.title=(r?h.textContent+' | ':'')+'Slide by Slide';
 if(focus){if(r==='lesson'&&b&&!S.all){const t=$('.stage h2');t.focus({preventScroll:true});if(t.getBoundingClientRect().top<0||t.getBoundingClientRect().top>innerHeight*.6)$('.stage').scrollIntoView()}else{scrollTo(0,0);M.focus({preventScroll:true})}}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.set){const[k,v]=d.set.split(':');S[k]=v;save();const y=scrollY;const q=$('#q')&&$('#q').value;show();if(q){$('#q').value=q;hits()}scrollTo(0,y);const n=$(`[data-set="${d.set}"]`);if(n)n.focus({preventScroll:true});say('Showing '+TOOL[S.tool]+' on '+OS[S.os])}
 if(d.step){const id=location.hash.split('/')[2],t='#/lesson/'+id+'/'+d.step;if(location.hash===t)return;const inStage=b.closest('.move');location.hash=t;if(inStage)setTimeout(()=>{if($('.lesson').getBoundingClientRect().top<0)$('.lesson').scrollIntoView()},30)}
 if('all' in d){S.all=!S.all;save();show(1)}
 if('print' in d)print();
 if(d.quiz){const[id,j]=d.quiz.split(':'),q=D.lessons[id].quiz,ok=j==='0',box=b.parentNode;$$('button',box).forEach(x=>x.className='');b.className=ok?'right':'wrong';box.nextElementSibling.textContent=ok?'Correct. '+fill(q.why):(j==='1'?fill(q.m)+' ':'Not that one. ')+'Try again.'}
 if(d.finish){const id=d.finish,p=pathOf(id),nx=p.lessons[p.lessons.indexOf(id)+1];S.done[id]=1;S.at[id]=0;if(nx)S.last=nx;save();location.hash=nx?'#/lesson/'+nx+'/1':p.lessons.every(l=>S.done[l])&&!sv(p.id).post?'#/survey/'+p.id+'/after':'#/path/'+p.id}
 if(d.send){const u=formURL(d.send,$('#nm2').value.trim());if(/^https:\/\/docs\.google\.com\/forms\//.test(u))window.open(u,'_blank','noopener');else{b.textContent='The survey link needs fixing. Copy your results instead.'}}
 if(d.copyres){const v=resultFields(d.copyres);copy(`Slide by Slide: ${v.PATH} (${v.TOOL})\nAverage confidence, 1 to 4: ${v.CB?v.CB+' before, ':''}${v.CA} after\nQuestions right, out of 3: ${v.CB?v.KB+' before, ':''}${v.KA} after\n\n${v.SKILLS}\n\nHelped most: ${v.HELPED||'(blank)'}\nUnclear: ${v.UNCLEAR||'(blank)'}\nNext week: ${v.NEXT||'(blank)'}\nFollow-up: ${v.FOLLOW||'(blank)'}`,b)}
 if('reset' in d&&confirm('Clear your progress, notes and name from this browser?')){try{localStorage.removeItem('slideBySlide')}catch(x){}S.done={};S.at={};S.text={};S.survey={};S.last=null;S.all=false;save();location.hash='#/';show(1)}
});
document.addEventListener('submit',e=>{if(e.target.dataset.survey){e.preventDefault();saveSurvey(e.target)}});
document.addEventListener('change',e=>{const t=e.target.dataset.tick;if(t){const[i,j]=t.split(':');S.text['t_'+i+j]=e.target.checked?1:0;save()}});
$('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
$('#foot').innerHTML=`<span>${D.school}</span><span>Your progress stays in this browser. ${window.SBS_SURVEY_LINK?'Nothing is sent unless you choose to submit your survey.':'Nothing you type is sent anywhere.'}</span><button class="linkish" data-reset style="padding:0">Clear my progress</button>`;
addEventListener('hashchange',()=>show(1));show();
})();
