(()=>{
'use strict';
const curriculum=E('curriculum'), editor=E('editor4'), runner=E('runner4');
const show=(id)=>{E(id)?.scrollIntoView({block:'start'});};
const el=(tag,text,parent,cls)=>{const n=node(tag,text,parent);if(cls)n.className=cls;return n};
const button=(parent,text,fn,cls)=>{const b=el('button',text,parent,cls);b.type='button';b.onclick=fn;return b};
const activate=name=>{for(const label of E('settings17').querySelectorAll('label'))if(label.textContent.trim()===name){const c=label.querySelector('input[type=checkbox]');if(c&&!c.checked){c.checked=true;c.dispatchEvent(new Event('change'))}return}};
const layout=el('div',undefined,null,'lesson21-top');curriculum.insertBefore(layout,editor);
el('p','TEACHER WORKSPACE',layout,'lesson21-kicker');
el('h3','Daily lesson',layout);
const info=el('p','',layout,'lesson21-help');
info.setAttribute('role','status');
const choices=el('div',undefined,layout,'lesson21-choices');
for(const [select,label] of [[group4,'Group'],[unit4,'Unit'],[week4,'Week'],[day4,'Day']]){
 const field=el('label',undefined,choices);el('span',label,field);
 const redundant=select.previousElementSibling;
 if(redundant?.tagName==='LABEL')redundant.remove();
 field.append(select);
}
const setup22=el('div',undefined,layout,'group22-setup');
const setupActions=el('div',undefined,setup22,'lesson21-controls');
const groupMsg=el('p','Switch groups to load their saved teaching setup.',setup22,'lesson21-help');
groupMsg.setAttribute('role','status');
const makeGroup=el('details',undefined,setup22,'group22-new');el('summary','Add a group',makeGroup);
const groupLabel=el('label',undefined,makeGroup);el('span','Group name or initials (no student names)',groupLabel);
const groupName=el('input',undefined,groupLabel);groupName.type='text';groupName.maxLength=52;groupName.autocomplete='off';
const setupHelp=el('p','Save group setup remembers this group’s board, display, and Unit / Week / Day. Use Save daily lesson in Edit plan to save the lesson itself.',setup22,'lesson21-help');
const layoutKeys=['Activity menu','Teaching deck','Teaching board','Activity workspace','Teacher prompts'];
const reserved=new Set(['__proto__','prototype','constructor','whole group']);
const pendingRuns=new Map();
const isObj22=x=>x&&typeof x==='object'&&!Array.isArray(x);
const data22=()=>isObj22(state.groupSetup22)?state.groupSetup22:(state.groupSetup22={profiles:{},last:''});
const profiles=()=>isObj22(data22().profiles)?data22().profiles:(data22().profiles={});
const owned=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:null;
const readLayout=()=>Object.fromEntries([...E('settings17').querySelectorAll('label')].filter(l=>layoutKeys.includes(l.textContent.trim())).map(l=>[l.textContent.trim(),l.querySelector('input').checked]));
const read22=()=>({
 u:unit4.value,w:week4.value,d:day4.value,deck:[...selected],words:[...words],mode,
 tricks:state.tricks,sentences:state.sentences,scale:U09().scale,layout:readLayout()
});
const layout22=(v)=>{
 for(const l of E('settings17').querySelectorAll('label')){
  const k=l.textContent.trim(),c=l.querySelector('input');
  if(layoutKeys.includes(k)&&typeof v?.[k]==='boolean'&&c.checked!==v[k]){c.checked=v[k];c.dispatchEvent(new Event('change'))}
 }
};
function notify22(s){groupMsg.textContent=s}
let activeGroup='',draft='',baseline=read22();
const editorSig=()=>JSON.stringify([deck4.value,word4.value,trick4.value,sent4.value,plan4.value,notes4.value,date4.value,cum4.checked]);
function loadBoard22(p){
 if(Array.isArray(p.words)&&p.words.length&&p.words.every(w=>typeof w==='string'&&/^[a-z]+$/i.test(w))){words=p.words.slice();E('words').value=words.join(' ')}
 if(Array.isArray(p.deck))selected=new Set(p.deck.filter(k=>keys.includes(k)));
 if(Number.isInteger(p.mode)&&modes[p.mode])mode=p.mode;
 if(typeof p.tricks==='string')state.tricks=p.tricks;
 if(typeof p.sentences==='string')state.sentences=p.sentences;
 if(typeof p.scale==='number'&&[.65,.8,1,1.15].includes(p.scale)){U09().scale=p.scale;scale09();const size=E('settings09').querySelector('select');if(size)size.value=p.scale}
 layout22(p.layout);index=0;loadWord();persist();render();
}
function effective22(g){
 const saved=owned(profiles(),g);
 if(saved)return saved;
 const legacy=owned(state.groups,g);
 const whole=owned(profiles(),'')||data22().wholeFallback||baseline;
 return legacy?{...whole,u:unit4.value,w:week4.value,d:day4.value,deck:legacy.deck,words:legacy.words}:whole;
}
function loadGroup22(g,{announce=true}={}){
 if(g&&!owned(state.groups,g))g='';
 const p=effective22(g);
 activeGroup=g;group4.value=g;
 for(const [select,value] of [[unit4,p.u],[week4,p.w],[day4,p.d]])if([...select.options].some(o=>o.value===String(value)))select.value=String(value);
 load4();loadBoard22(p);data22().last=g;const ok=save2();
 const pretty=g||'Whole group';
 if(announce)notify22(!ok?'Loaded '+pretty+', but browser storage is unavailable.':owned(profiles(),g)?'Loaded '+pretty+'’s saved setup.':owned(state.groups,g)?'Loaded '+pretty+'’s saved deck and words. Save group setup to remember its display and lesson selection.':'Loaded '+pretty+'’s setup.');
 return pendingRuns.get(g);
}
function saveSetup22(){
 const g=activeGroup,p=read22();
 profiles()[g]=p;
 if(g)state.groups[g]={...state.groups[g],deck:p.deck.slice(),words:p.words.slice()};
 data22().last=g;
 if(!save2()){notify22('This setup could not be saved. Browser storage is unavailable.');return}
 notify22('Saved setup for '+(g||'Whole group')+'.'+(editorSig()!==draft?' Lesson edits still need Save daily lesson.':''));
}
function switch22(g,discardConfirmed=false){
 if(g===activeGroup){group4.value=activeGroup;return}
 if(!discardConfirmed&&editorSig()!==draft&&!confirm('Switch groups without saving the current lesson edits?')){group4.value=activeGroup;return}
 if(!activeGroup&&!owned(profiles(),'')&&!data22().wholeFallback)data22().wholeFallback=read22();
 if(session4){
  const board=read22();board.index=index;
  pendingRuns.set(activeGroup,{session:session4,clock:clock?{...clock,left:remaining(),end:0}:null,stepKey,board});
  session4=null;clock=null;showStep4();
 }
 const paused=loadGroup22(g);
 if(paused){
  const [u,w,d]=paused.session.key.split('|')[0].split('/');
  unit4.value=u;week4.value=w;day4.value=d;load4();date4.value=paused.session.date;draft=editorSig();updatePlan();
  notify22((g||'Whole group')+' has a paused lesson. Use Resume lesson to continue.');
 }
 show('curriculum');
}
function newGroup22(){
 const name=groupName.value.trim().replace(/\s+/g,' ');
 if(!name||reserved.has(name.toLowerCase())||/[|/]/.test(name)){notify22('Choose a group label without slashes or vertical bars.');groupName.focus();return}
 if(Object.keys(state.groups).some(g=>g.toLowerCase()===name.toLowerCase())){notify22('That group already exists. Choose it in the Group dropdown.');return}
 if(editorSig()!==draft&&!confirm('Create the group without saving the current lesson edits?'))return;
 const p=read22();
 state.groups[name]={deck:p.deck.slice(),words:p.words.slice()};
 profiles()[name]=p;
 groups4();switch22(name,true);groupName.value='';makeGroup.open=false;
 notify22('Created '+name+' with the current teaching setup. Use Edit plan for a group-specific lesson.');
}
const planRow=el('div',undefined,layout,'lesson21-controls');layout.insertBefore(planRow,setup22);
const editorShell=el('details',undefined,null,'lesson21-drawer');editor.before(editorShell);
el('summary','Edit lesson plan, sound deck, and notes',editorShell);editorShell.append(editor);
const planShell=el('details',undefined,null,'lesson21-drawer');E('planner4').before(planShell);
el('summary','Weekly planner and instructional calendar',planShell);planShell.append(E('planner4'),E('calendar4'));
let wasPlannerOpen;
window.addEventListener('beforeprint',()=>{wasPlannerOpen=planShell.open;if(document.body.classList.contains('print4'))planShell.open=true});
window.addEventListener('afterprint',()=>{if(typeof wasPlannerOpen==='boolean')planShell.open=wasPlannerOpen});
const tableArea=E('planner4');tableArea.tabIndex=0;tableArea.setAttribute('aria-label','Weekly planner');
const edit=()=>{editorShell.open=true;editorShell.scrollIntoView({block:'start'});deck4.focus({preventScroll:true})};
const showPlan=button(planRow,'Start saved lesson',()=>{
 const paused=pendingRuns.get(activeGroup);
 if(paused&&paused.session.key===groupKey4()&&paused.session.date===(date4.value||day05())&&!session4){
  pendingRuns.delete(activeGroup);session4=paused.session;clock=paused.clock;stepKey=paused.stepKey;
  loadBoard22(paused.board);showStep4();index=Math.min(paused.board.index??0,Math.max(0,pool().length-1));loadWord();render();updatePlan();return;
 }
 const lesson=getLesson4();
 if(!lesson||!validPlan4(parsePlan4(lesson.plan))){edit();return}
 if(session4){
   if(session4.key===groupKey4()&&session4.date===(date4.value||day05())){show('runner4');return}
   if(!confirm('Start a different lesson? Progress in the current run will not be recorded.'))return;
 }
 launch4();
},'lesson21-primary');
const openToday=button(planRow,'Load today’s lesson',()=>{
 const today=day05(),k=curriculum4().schedule[today];
 if(!k){info.textContent='Nothing is scheduled for today. Pick a unit, week and day, or open the editor to make a plan.';return}
 const [u,w,d]=k.split('/');unit4.value=u;week4.value=w;day4.value=d;load4();date4.value=today;draft=editorSig();updatePlan();
});
button(planRow,'Edit plan',edit);
button(setupActions,'Save group setup',saveSetup22);
button(makeGroup,'Create group from current setup',newGroup22);
let clock=null, stepKey='', lastTimer='';
function updatePlan(){
 const current=getLesson4(),p=current?parsePlan4(current.plan):[],ok=validPlan4(p),isResume=session4&&session4.key===groupKey4()&&session4.date===(date4.value||day05());
 info.textContent=ok?(date4.value?date4.value+' · ':'')+p.length+' activities · '+p.reduce((n,a)=>n+a.minutes,0)+' min'+(group4.value&&!curriculum4().overrides[groupKey4()]?' · using whole-group plan':''):'No saved plan for this selection. Open Edit plan to get started.';
 const paused=pendingRuns.get(activeGroup),canResume=paused?.session.key===groupKey4()&&paused.session.date===(date4.value||day05());
 showPlan.disabled=!ok&&!canResume;showPlan.textContent=isResume?'Return to running lesson':canResume?'Resume lesson':'Start saved lesson';
 openToday.title=curriculum4().schedule[day05()]?'Load the lesson scheduled for today':'See whether a lesson is scheduled today';
}
const legacyLoad=load4;load4=function(){legacyLoad();draft=editorSig();updatePlan()};
for(const s of [unit4,week4,day4])s.onchange=()=>load4();
group4.onchange=()=>switch22(group4.value);
date4.addEventListener('change',updatePlan);
new MutationObserver(()=>{if(msg4.textContent.startsWith('Saved •'))draft=editorSig();updatePlan()}).observe(msg4,{childList:true,subtree:true,characterData:true});
const launchLegacy=launch4;launch4=function(){
 const l=getLesson4();
 if(!l||!validPlan4(parsePlan4(l.plan)))return;
 pendingRuns.delete(activeGroup);clock=null;stepKey='';
 launchLegacy();

 updatePlan();
};
const dock=el('aside',undefined,document.body,'lesson21-dock');dock.id='lesson21-dock';dock.hidden=true;dock.setAttribute('aria-label','Lesson controls');
let timerText, timerToggle;
function remaining(){return clock?.end?Math.max(0,clock.end-Date.now()):(clock?.left??0)}
function tick(){
 if(!clock||!timerText)return;
 const left=remaining();
 if(!left&&clock.end){clock.end=0;clock.left=0}
 const sec=Math.ceil(left/1000),display=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
 if(display!==lastTimer){timerText.textContent=display;lastTimer=display}
 if(timerToggle){timerToggle.textContent=clock.end?'Pause timer':left&&left<clock.full?'Resume timer':'Start timer';timerToggle.disabled=!left}
}
function toggleTimer(){if(clock.end){clock.left=remaining();clock.end=0}else if(clock.left)clock.end=Date.now()+clock.left;tick()}
function resetTimer(){clock.left=clock.full;clock.end=0;tick()}
function showActivity(name){
 activate(modes.includes(name)?'Teaching board':'Activity workspace');
 openActivity4(name);
 if(!modes.includes(name))panel.scrollIntoView({block:'start'});
}
function stepNext(){
 const s=session4;
 if(s.i===s.steps.length-1){
  curriculum4().done[s.key+'|'+s.date]={date:s.date,key:s.key,completed:new Date().toISOString()};save2();
  session4=null;clock=null;dock.hidden=true;document.body.classList.remove('lesson21-active');
  runner.replaceChildren();el('h3','Lesson complete',runner);el('p','Completion was recorded in the weekly planner.',runner);
  planner4();calendar4();updatePlan();show('runner4');
 }else{s.i++;showStep4()}
}
function stop(){
 if(!confirm('End this run without recording the lesson as complete?'))return;
 clock=null;session4=null;dock.hidden=true;document.body.classList.remove('lesson21-active');
 runner.replaceChildren();updatePlan();show('curriculum');
}
showStep4=function(){
 const s=session4;runner.replaceChildren();dock.replaceChildren();
 if(!s){dock.hidden=true;document.body.classList.remove('lesson21-active');return}
 const a=s.steps[s.i],next=s.steps[s.i+1],total=s.steps.length;
 const key=s.key+'|'+s.date+'|'+s.i;
 if(key!==stepKey||!clock){stepKey=key;clock={full:a.minutes*60000,left:a.minutes*60000,end:0}}
 el('p','STEP '+(s.i+1)+' OF '+total,runner,'lesson21-kicker');el('h3',a.activity+' · '+a.minutes+' min',runner);
 if(next)el('p','Next: '+next.activity+' · '+next.minutes+' min',runner,'lesson21-help');
 const path=el('ol',undefined,runner,'lesson21-sequence');
 for(let i=0;i<total;i++){const item=el('li',s.steps[i].activity+' · '+s.steps[i].minutes+' min',path);if(i===s.i)item.setAttribute('aria-current','step')}
 if(s.notes){const details=el('details',undefined,runner);el('summary','Teacher notes',details);el('p',s.notes,details,'lesson21-notes')}
 const actions=el('div',undefined,runner,'lesson21-controls');button(actions,'Open activity',()=>showActivity(a.activity),'lesson21-primary');button(actions,'End lesson run',stop);
 const line=el('div',undefined,dock,'lesson21-dockline');el('strong',(s.i+1)+'/'+total+' · '+a.activity,line);
 timerText=el('span','',line,'lesson21-clock');timerText.setAttribute('aria-label','Time remaining');lastTimer='';
 const controls=el('div',undefined,dock,'lesson21-controls');
 const back=button(controls,'Previous',()=>{if(s.i>0){s.i--;showStep4()}});back.disabled=s.i===0;
 timerToggle=button(controls,'Start timer',toggleTimer);
 button(controls,'Reset timer',resetTimer);
 button(controls,'Lesson steps',()=>{activate('Curriculum');show('runner4')});
 const picker=el('select',undefined,controls,'group22-dock-select');picker.setAttribute('aria-label','Switch lesson group');
 for(const name of ['',...Object.keys(state.groups)]){const o=el('option',name||'Whole group',picker);o.value=name}
 picker.value=activeGroup;picker.onchange=()=>{switch22(picker.value);picker.value=activeGroup};
 button(controls,next?'Next activity':'Complete lesson',stepNext,'lesson21-primary');
 dock.hidden=false;document.body.classList.add('lesson21-active');tick();
 showActivity(a.activity);
};
setInterval(()=>{if(clock?.end)tick()},250);
const todayQuick=[...E('mobile20').querySelectorAll('button')].find(b=>b.textContent==='Daily lessons');
if(todayQuick)todayQuick.onclick=()=>{activate('Curriculum');show('curriculum')};
curriculum.querySelector('h2').textContent='Curriculum & daily lessons';
document.querySelector('header small').textContent='Level K • Beta 2.2 • Saved group setups';
draft=editorSig();
if(data22().last){groups4();loadGroup22(data22().last,{announce:false})}
else updatePlan();
})();
