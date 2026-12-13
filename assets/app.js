{
const J=id=>{try{return JSON.parse(document.getElementById(id)?.textContent||'[]')||[]}catch(e){return[]}};
const TP=J('topics').sort((a,b)=>a.order-b.order),NT=J('notes').map(n=>({...n,topics:(n.topics||[]).filter(Boolean)}));
const G=['Governance & risk','Network security','Identity & Zero Trust','AI governance','Resilience'];
for(const t of TP)if(!G.includes(t.group))G.push(t.group);
const PV=!!window.PREVIEW,page=document.body.dataset.page||'home',cur=document.body.dataset.slug||'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=s=>PV?'#'+s:(TP.find(t=>t.slug===s)||{}).url||'/';
const home=PV?'#':'/',notesL=PV?'#notes':'/notes/';
const rel=s=>NT.filter(n=>n.topics.includes(s));
const side=document.getElementById('side'),view=document.getElementById('view');
function drawSide(h){side.innerHTML=G.map(g=>{const ts=TP.filter(t=>t.group===g);return ts.length?`<h4>${esc(g)}</h4><ul>${ts.map(t=>{const n=rel(t.slug).length;return `<li><a href="${tl(t.slug)}" ${h===t.slug?'aria-current="page"':''}><span>${esc(t.title)}</span>${n?`<em>${n}</em>`:''}</a></li>`}).join('')}</ul>`:''}).join('')+
`<h4>Reading notes</h4><ul><li><a href="${notesL}" ${h==='notes'?'aria-current="page"':''}><span>All reading notes</span><em>${NT.length}</em></a></li></ul>
<div class="me"><b>Sriram Somayajula</b><span>Security governance &amp; network security</span><a href="https://www.linkedin.com/in/sriram-somayajula/">LinkedIn ↗</a></div>`}
function noteRow(n){return `<li><a href="${esc(n.url)}"><span class="ty">${esc(n.source)}${n.publication?' · '+esc(n.publication):''} · ${esc(n.date)}</span><b>${esc(n.title)}</b><p>${esc(n.summary)}</p></a></li>`}
const sample=()=>PV&&NT.length?'<p class="sample">Reading notes shown here are samples.</p>':'';
function enhance(root){const kids=[...root.childNodes];root.innerHTML='';let box=null,parts={};const pre=document.createElement('div');
for(const k of kids){if(k.nodeName==='H2'){box=document.createElement('section');box.className='box';const h=document.createElement('h2');h.textContent=k.textContent;const b=document.createElement('div');b.className='b';box.append(h,b);parts[k.textContent.trim().toLowerCase()]=box;(parts._o=parts._o||[]).push(box)}else if(box)box.lastChild.append(k);else pre.append(k)}
if(pre.textContent.trim())root.append(pre);
const st=parts['step by step'],kf=parts['key facts'],pr=parts['in practice'];
st?.querySelector('ol')?.classList.add('steps');
for(const t of (kf||root).querySelectorAll('table')){const w=document.createElement('div');w.className='tw';t.replaceWith(w);w.append(t)}
pr?.classList.add('prac');
for(const b of parts._o||[]){if(b===st||b===kf)continue;root.append(b);if(b===parts.overview&&(st||kf)){const two=document.createElement('div');two.className='two';if(st)two.append(st);if(kf)two.append(kf);root.append(two)}}
if(!parts.overview&&(st||kf)){const two=document.createElement('div');two.className='two';if(st)two.append(st);if(kf)two.append(kf);root.prepend(two)}}
function topicView(t,body){const r=rel(t.slug);
view.innerHTML=`<div class="head"><div><p class="crumb"><a href="${home}">Knowledge map</a> / ${esc(t.group)}</p><h1>${esc(t.title)}</h1><p class="sum">${esc(t.summary)}</p></div></div><div id="tc"></div>
<section class="box"><h2>Related reading notes <small>${r.length}</small></h2>${r.length?`<ul class="rows">${r.map(noteRow).join('')}</ul>${sample()}`:'<div class="empty">No reading notes on this topic yet.</div>'}</section>`;
const tc=document.getElementById('tc');if(typeof body==='string')tc.innerHTML=body;else tc.append(...body);enhance(tc)}
function homeView(){view.innerHTML=`<div class="head"><div><h1>Knowledge map</h1><p class="sum">What I know and keep learning about security governance, network security, identity and AI governance, organised by topic. Each topic has an overview, a step-by-step walkthrough, key facts and practical notes.</p></div></div>
<div class="map">${G.map(g=>{const ts=TP.filter(t=>t.group===g);return ts.length?`<section class="grp"><h2>${esc(g)}</h2><div class="cards">${ts.map(t=>{const n=rel(t.slug).length;return `<a class="card" href="${tl(t.slug)}"><b>${esc(t.title)}</b><span>${esc(t.summary)}</span><small>${n?n+' reading note'+(n>1?'s':''):'Topic guide'}</small></a>`}).join('')}</div></section>`:''}).join('')}
<section class="box"><h2>Latest reading notes <small><a href="${notesL}">See all</a></small></h2>${NT.length?`<ul class="rows">${NT.slice(0,4).map(noteRow).join('')}</ul>${sample()}`:'<div class="empty">The first reading notes are on their way.</div>'}</section></div>`}
function notesView(){view.innerHTML=`<div class="head"><div><p class="crumb"><a href="${home}">Knowledge map</a></p><h1>Reading notes</h1><p class="sum">My summaries and critical analysis of ISACA, ISC2 and other industry articles. Each note links to the original.</p></div></div>
<section class="box"><h2>All notes <small>${NT.length}</small></h2>${NT.length?`<ul class="rows">${NT.map(noteRow).join('')}</ul>${sample()}`:'<div class="empty">The first reading notes are on their way.</div>'}</section>`}
let saved=null;
function search(q){q=q.trim().toLowerCase();if(!q){if(saved!==null){view.replaceChildren(...saved);saved=null}return}
if(saved===null)saved=[...view.childNodes];
const ts=TP.filter(t=>(t.title+' '+t.summary+' '+t.group+' '+(t.text||'')).toLowerCase().includes(q)),ns=NT.filter(n=>(n.title+' '+n.summary+' '+n.source).toLowerCase().includes(q));
const d=document.createElement('div');d.innerHTML=`<div class="head"><div><h1>Search results</h1><p class="sum">${ts.length+ns.length} result${ts.length+ns.length===1?'':'s'} for “${esc(q)}”</p></div></div>
<section class="box"><h2>Topics <small>${ts.length}</small></h2>${ts.length?`<div class="b"><div class="cards">${ts.map(t=>`<a class="card" href="${tl(t.slug)}"><b>${esc(t.title)}</b><span>${esc(t.summary)}</span></a>`).join('')}</div></div>`:'<div class="empty">No topics match.</div>'}</section>
<section class="box"><h2>Reading notes <small>${ns.length}</small></h2>${ns.length?`<ul class="rows">${ns.map(noteRow).join('')}</ul>`:'<div class="empty">No reading notes match.</div>'}</section>`;view.replaceChildren(...d.childNodes)}
const q=document.getElementById('q');q.addEventListener('input',()=>search(q.value));q.form.addEventListener('submit',e=>e.preventDefault());
document.getElementById('mb').onclick=e=>{const o=side.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
function route(){q.value='';saved=null;side.classList.remove('open');
if(PV){const h=decodeURIComponent(location.hash.slice(1)),t=TP.find(x=>x.slug===h);drawSide(t?h:h==='notes'?'notes':'');if(t)topicView(t,t.html);else if(h==='notes')notesView();else homeView();scrollTo(0,0);return}
drawSide(page==='topic'?cur:page==='notes'?'notes':'');
if(page==='home')homeView();else if(page==='notes')notesView();else if(page==='topic'){const t=TP.find(x=>x.slug===cur);if(t)topicView(t,[...document.getElementById('raw').childNodes])}}
if(PV)addEventListener('hashchange',route);route()
}
