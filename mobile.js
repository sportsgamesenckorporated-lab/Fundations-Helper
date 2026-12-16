(function(){
const header=document.querySelector('header');
header.querySelector('small').textContent='Level K • Beta 2.0 • iPhone & iPad edition';
const root=document.createElement('section');root.id='mobile20';header.after(root);
function el(tag,text,parent,cls){let a=document.createElement(tag);if(text!==null)a.textContent=text;if(cls)a.className=cls;parent.append(a);return a}
function button(text,parent,fn){let b=el('button',text,parent);b.type='button';b.onclick=fn;return b}
function label(text,parent,input){let l=el('label',text,parent);l.htmlFor=input.id;parent.append(input);return input}
function select(id,options){let a=document.createElement('select');a.id=id;for(let [value,text] of options){let o=el('option',text,a);o.value=value}return a}
el('h2','Classroom quick access',root);
const quick=el('div',null,root,'quick20');
function reveal(name){const details=document.getElementById('settings17');for(const l of details.querySelectorAll('label')){if(l.textContent.trim()===name){const c=l.querySelector('input[type=checkbox]');if(c&&!c.checked){c.checked=true;c.dispatchEvent(new Event('change'));}break}}}
function jump(name,id){reveal(name);document.getElementById(id).scrollIntoView({block:'start'})}
button('Teacher workspace',quick,()=>jump('Home','home09'));
button('Daily lessons',quick,()=>{reveal('Curriculum');go09('Curriculum')});
button('Teaching board',quick,()=>jump('Teaching board','board'));
button('Assessment',quick,()=>{reveal('Assessment / IEP');go09('Assessment & IEP data')});
button('Materials',quick,()=>{reveal('Printable materials');go09('Printable materials')});
button('Display settings',quick,()=>{let d=document.getElementById('settings17');d.open=true;d.scrollIntoView({block:'start'})});
const a=el('a','Preview student app ↗',quick);a.href='./student/index.html';a.target='_blank';a.rel='noopener';
const status=el('p','Checking offline access…',root,'status20');status.setAttribute('role','status');
const d=el('details',null,root);el('summary','Assign practice to an iPad · link / QR',d);
el('p','Create a student-only practice link. Nothing is uploaded: the link contains only the selected activity, practice items and round count. Use the separately hosted student-only package for classroom devices.',d,'notice20');
const type=select('activity20',[['letter','Letter match'],['word','Word match'],['build','Build a word'],['spell','Remember & spell'],['trace','Letter formation']]);label('Activity',d,type);
const items=document.createElement('textarea');items.id='items20';items.rows=3;label('Practice items (letters or words)',d,items);
const letters='a b c d e f g h i j k l m n o p q r s t u v w x y z',words20='cat mat sat map tap pat dog log hop pot sun run pin sit bed red';
function defaults(){items.value=['letter','trace'].includes(type.value)?letters:words20}type.onchange=defaults;defaults();
const rounds=document.createElement('input');rounds.id='rounds20';rounds.type='number';rounds.min='1';rounds.max='30';rounds.value='10';label('Rounds',d,rounds);
const base=document.createElement('input');base.id='base20';base.type='url';base.placeholder='https://your-approved-student-app.example/index.html';label('Student app URL (HTTPS, separate approved host recommended)',d,base);
const box=el('div',null,d);box.id='share20';box.hidden=true;const message=el('p','',d,'status20');message.setAttribute('role','status');
button('Generate assignment link & QR',d,()=>{
 try{if(!base.value.trim())throw Error('Enter the approved student-only app URL first.');const url=new URL(base.value);if(url.username||url.password)throw Error('Do not include login credentials in a link.');if(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))throw Error('Use the approved HTTPS URL. Localhost is for desktop testing only.');
 const list=[...new Set(items.value.toLowerCase().split(/[\s,]+/).filter(Boolean))],count=Number(rounds.value);
 if(list.length<2||list.length>40||list.some(x=>!(/^[a-z]{1,10}$/).test(x)||(['letter','trace'].includes(type.value)&&x.length!==1))||!Number.isInteger(count)||count<1||count>30)throw Error('Enter 2–40 unique valid items and 1–30 rounds. Letter activities use single letters.');
 url.hash='a='+btoa(JSON.stringify({type:type.value,items:list,rounds:count}));const link=url.href;
 if(!/^[\x00-\x7f]+$/.test(link))throw Error('Student URL must be ASCII.');
 box.replaceChildren();box.hidden=false;let field=document.createElement('input');field.id='url20';field.value=link;field.readOnly=true;label('Assignment link',box,field);
 button('Copy link',box,async()=>{try{await navigator.clipboard.writeText(link);message.textContent='Copied to clipboard.'}catch{field.select();message.textContent='Select and copy the link manually.'}});
 const open=el('a','Open assignment',box);open.href=link;open.target='_blank';open.rel='noopener';
 const qr=new QR20(-1,QRLevel20.M);qr.addData(link);qr.make();const n=qr.getModuleCount(),scale=5,c=el('canvas',null,box);c.width=c.height=(n+8)*scale;c.setAttribute('aria-label','Scan this QR code to open the assignment');const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
 message.textContent=url.hostname==='localhost'||url.hostname==='127.0.0.1'?'QR created for local testing only; it will not open on another device.':'Assignment ready. Scan with the iPad camera.';
 }catch(e){box.hidden=true;message.textContent=e.message}
});
const install=el('details',null,root);el('summary','Install on iPhone / iPad',install);el('p','Open the app from your approved HTTPS web address in Safari. Tap Share, then Add to Home Screen, enable Open as Web App if offered, and tap Add. Open the icon while connected, wait for offline ready, then test in airplane mode.',install,'notice20');
if('serviceWorker'in navigator&&isSecureContext){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>status.textContent='Offline cache ready · open once online before testing airplane mode.').catch(()=>status.textContent='Offline setup failed; check the HTTPS host and files.')}else status.textContent='Install and offline caching require an HTTPS host (localhost works for testing).';
})();
