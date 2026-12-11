import {DAYS, dayKey, newDemo, stats, AWARDS, streaks} from './core.js';
'use strict';
const $=id=>document.getElementById(id);
function renderAwards(logs,current,s,isDemo,finished){
 const t=streaks(logs,finished?current+1:current);
 $('streak').textContent=t.run+'-day streak · Best '+t.best;
 $('awardNote').textContent=isDemo?'Sample badges are marked DEMO. Tap “I showed up” to unlock Comeback, or build a streak.':'Keep your earned badges even when a streak ends. Rewards are badges only, not cash.';
 const cards=AWARDS.map(a=>{
  const earned=a.days?t.best>=a.days:s.returned>0;
  const card=document.createElement('article');card.className='award'+(earned?' earned':'');
  const medal=document.createElement('span');medal.className='medal';medal.textContent=a.stamp;
  const heading=document.createElement('h3');heading.textContent=a.title;
  const state=document.createElement('div');state.className='state';state.textContent=earned?'Earned':a.days?Math.min(a.days,t.best)+' of '+a.days+' days':'Not earned yet';
  const hint=document.createElement('p');hint.className='note';hint.textContent=a.hint;
  card.append(medal,heading,state,hint);
  if(earned){const b=document.createElement('button');b.type='button';b.className='alt';b.textContent='Share badge';b.setAttribute('aria-label','Share '+a.title+' badge');b.onclick=()=>openBadge(a,isDemo);card.append(b);}
  return card;
 });
 $('awards').replaceChildren(...cards);
}
function makeBadge(a,isDemo){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1080;
 const c=canvas.getContext('2d');c.fillStyle='#21164c';c.fillRect(0,0,1080,1080);
 c.strokeStyle='#5f44aa';c.lineWidth=22;c.strokeRect(58,58,964,964);
 c.fillStyle='#deff81';c.beginPath();c.arc(540,445,147,0,Math.PI*2);c.fill();
 function txt(t,y,font,color){c.textAlign='center';c.textBaseline='middle';c.font=font;c.fillStyle=color;c.fillText(t,540,y,850);}
 txt('SHOWUPWORLD',178,'800 54px system-ui, sans-serif','#deff81');
 txt(a.stamp,446,a.stamp.length>2?'850 82px system-ui, sans-serif':'850 126px system-ui, sans-serif','#21164c');
 txt(a.title,709,'850 92px system-ui, sans-serif','#fff');
 txt(a.line,801,'550 45px system-ui, sans-serif','#efebff');
 if(isDemo)txt('DEMO BADGE',927,'800 34px system-ui, sans-serif','#deff81');
 else txt('I SHOWED UP',927,'800 34px system-ui, sans-serif','#deff81');
 return canvas.toDataURL('image/png');
}
let shareFile=null;
function openBadge(a,isDemo){
 const data=makeBadge(a,isDemo), name='ShowUpWorld-'+a.id+(isDemo?'-demo':'')+'.png';
 const raw=atob(data.split(',')[1]);const bytes=Uint8Array.from(raw,ch=>ch.charCodeAt(0));
 shareFile=typeof File==='function'?new File([bytes],name,{type:'image/png'}):null;
 $('shareTitle').textContent=a.title+' badge';
 $('shareImage').src=data;$('shareImage').alt=(isDemo?'Demo ':'')+a.title+' badge by ShowUpWorld';
 $('downloadBadge').href=data;$('downloadBadge').download=name;
 $('shareNote').textContent='Only the badge is shared. Your name, goal and history stay private.';
 $('shareCaption').value=isDemo?'Trying the ShowUpWorld prototype: '+a.title+' (demo badge).':'I earned the '+a.title+' badge on ShowUpWorld. #ShowUpWorld';
 $('shareFeedback').textContent='';
 const sharable=typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&shareFile&&navigator.canShare({files:[shareFile]});
 $('nativeShare').hidden=!sharable;
 $('shareDialog').showModal();
}
$('closeShare').onclick=()=>$('shareDialog').close();
$('nativeShare').onclick=async()=>{try{await navigator.share({files:[shareFile],text:$('shareCaption').value});}catch(e){if(e.name!=='AbortError')$('shareFeedback').textContent='Download the PNG to post it from your social app.';}};
$('copyCaption').onclick=async()=>{try{await navigator.clipboard.writeText($('shareCaption').value);$('shareFeedback').textContent='Caption copied.';}catch{$('shareCaption').focus();$('shareCaption').select();$('shareFeedback').textContent='Caption selected. Use Copy on your device.';}};
let demo=newDemo(), personal=null, mode='demo';
try{const saved=JSON.parse(localStorage.getItem('showupworld.v1')||'null');if(saved&&typeof saved.name==='string'&&saved.name.trim()&&Number.isInteger(saved.start)&&saved.logs&&typeof saved.logs==='object')personal=saved;}catch{}
if (personal) mode = 'personal';
function save(){try{localStorage.setItem('showupworld.v1',JSON.stringify(personal));return true;}catch{return false;}}
let unsaved=false;
function render(){
 const isDemo=mode==='demo', active=isDemo?demo:personal;
 const elapsed=isDemo?demo.current:active?Math.max(0,dayKey()-active.start):0;
 const current=Math.min(DAYS-1,elapsed), finished=!isDemo&&elapsed>=DAYS;
 const logs=active?.logs||{}, s=stats(logs,current,!isDemo,finished);
 $('mode').textContent=isDemo?'Sample mode': 'My 30-day goal';
 $('switch').textContent=isDemo?(personal?'Return to my goal':'Try my own goal'):'Back to sample';
 $('goal').textContent=active?.name||'Start with one small action';
 $('day').textContent=active?(finished?'30-day trial ended':'Day '+(current+1)+' of '+DAYS):'Keep it small enough to do on a hard day.';
 $('goalForm').hidden=!!active; $('resetDetails').hidden=!isDemo;
 $('done').hidden=!active||finished; $('missed').hidden=!active||finished;
 $('done').disabled=logs[current]==='done'; $('missed').disabled=logs[current]==='missed';
 $('next').hidden=!isDemo; $('next').disabled=!logs[current]||current>=DAYS-1;
 let headline='One small step today is enough.';
 let detail=isDemo?'Try “I showed up” to close the sample break.':'Choose an action you can repeat.';
 if(active){
  detail='Log today’s check-in or mark it as missed.';
  if(s.open){headline='Your comeback starts here.';detail='Pick one thing you can do in five minutes. It’s enough to get moving again.';}
  else if(logs[current]==='done'){headline='You showed up today.';detail=s.returned?'Small steps add up, especially after a break.':'Keep the next step just as simple.';}
  else if(s.episode!==null){headline='You can still come back.';detail='The two-day window has closed. Showing up still gets you moving again.';}
  if(finished){headline='Your 30 days are complete.';detail='Use the history to see where it was easy or hard to come back.';}
 }
 if(unsaved&&!isDemo)detail+=' Browser storage is unavailable; this goal won’t survive a reload.';
 const title=document.createElement('h3');title.textContent=headline;const body=document.createElement('p');body.textContent=detail;$('status').replaceChildren(title,body);
 $('rate').textContent=s.rate===null?'—':s.rate+'%';
 $('ratio').textContent=s.returned+s.late?s.returned+' of '+(s.returned+s.late)+' resolved breaks followed by a comeback within two days.':'No resolved breaks yet.';
 $('pending').textContent=s.open?'One break is still open.':'';
 renderAwards(logs,current,s,isDemo,finished);
 $('historyNote').textContent=isDemo?'Fictional job-search check-ins. Advance the demo one day at a time.':active?'Showing your most recent check-ins.':'Your check-ins will appear here.';
 const items=[];
 if(active)for(let i=Math.max(0,current-6);i<=current;i++){const item=document.createElement('li'),label=document.createElement('strong');label.textContent='Day '+(i+1);const logged=logs[i]||(!isDemo&&(i<current||finished)?'missed':null);item.dataset.state=logged||'open';if(i===current&&!finished)item.setAttribute('aria-current','date');item.append(label,logged==='done'?'Showed up':logged==='missed'?'Missed':'Not logged');items.push(item);}
 $('days').replaceChildren(...items);
}
function log(value){const active=mode==='demo'?demo:personal;if(!active)return;const i=mode==='demo'?demo.current:Math.max(0,dayKey()-active.start);if(i>=DAYS)return;active.logs[i]=value;if(mode!=='demo')unsaved=!save();render();if(mode==='demo'&&!$('next').disabled)$('next').focus();else if(value==='done')$('missed').focus();else $('done').focus();}
$('switch').onclick=()=>{mode=mode==='demo'?'personal':'demo';render();if(mode==='personal'&&!personal)$('goalText').focus();};
$('done').onclick=()=>log('done');$('missed').onclick=()=>log('missed');
$('next').onclick=()=>{if(demo.logs[demo.current]&&demo.current<DAYS-1){demo.current++;render();$('done').focus();}};
$('reset').onclick=()=>{demo=newDemo();render();$('done').focus();};
$('goalForm').onsubmit=e=>{e.preventDefault();const name=$('goalText').value.trim();if(!name)return;personal={name,start:dayKey(),logs:{}};unsaved=!save();render();$('done').focus();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});render();
