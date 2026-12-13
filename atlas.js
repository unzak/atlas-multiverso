(function(){
const byId={};C.forEach(c=>byId[c.id]=c);
const cv=v=>`var(${v})`;
const BAND={top:770};
function place(){ const groups={}; C.forEach(c=>{const k=c.u+(c.ring!=null?'_'+c.ring:'');(groups[k]=groups[k]||[]).push(c)}); delete groups.uabs; let y=820; BAND.rows=[]; Object.keys(ST).forEach(sk=>{ const arr=C.filter(c=>c.u==='uabs'&&c.st===sk); if(!arr.length)return; BAND.rows.push({sk,y}); y+=48; arr.forEach((c,i)=>{const col=i%9,row=Math.floor(i/9);c.x=70+col*120;c.y=y+row*92}); y+=Math.ceil(arr.length/9)*92+6; }); BAND.end=y+4; Object.entries(groups).forEach(([k,arr])=>{ const [uk,ring]=k.split('_'); const u=U[uk]; let rad, start=-Math.PI/2; if(uk==='uunk'){arr[0].x=u.cx;arr[0].y=u.cy;return} if(uk==='u616'){rad=ring==='0'?92:178; start=ring==='0'?-Math.PI/2:-Math.PI/2+Math.PI/arr.length} else if(uk==='utva'){arr.forEach(c=>{c.x=u.cx;c.y=u.cy+6});return} else if(uk==='usteve'){rad=34;start=Math.PI} else rad=u.r-50; arr.forEach((c,i)=>{const a=start+i*2*Math.PI/arr.length;c.x=u.cx+rad*Math.cos(a);c.y=u.cy+rad*Math.sin(a)}); });
}
place();
const NS='http://www.w3.org/2000/svg';
const svg=document.getElementById('map');
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
const gU=mk('g',{}),gE=mk('g',{}),gN=mk('g',{});
const uEls={};
document.getElementById('map-count').textContent=T.count.replace('{n}',C.length);
const FULLH=BAND.end+16, MAINH=740;
svg.setAttribute('viewBox',`0 0 1100 ${FULLH}`);
{ const g=mk('g',{},gU); mk('rect',{x:20,y:BAND.top,width:1060,height:BAND.end-BAND.top,rx:14,fill:cv('--band'),stroke:cv('--rule')},g); const t=mk('text',{x:40,y:BAND.top+28,fill:cv('--ink'),'font-family':'JetBrains Mono, monospace','font-size':13,'font-weight':600,'letter-spacing':'1.5'},g); t.textContent=T.band; BAND.rows.forEach(r=>{ const s=ST[r.sk]; mk('circle',{cx:44,cy:r.y-4,r:5,fill:cv(s.c)},g); const tt=mk('text',{x:56,y:r.y,fill:cv(s.c),'font-family':'JetBrains Mono, monospace','font-size':11.5,'font-weight':600,'letter-spacing':'1.2'},g); tt.textContent=s.name.toUpperCase(); }); uEls.uabs=g;
}
Object.entries(U).forEach(([k,u])=>{ if(!u.r)return; const g=mk('g',{},gU); mk('circle',{cx:u.cx,cy:u.cy,r:u.r,fill:cv(u.color),'fill-opacity':.07,stroke:cv(u.color),'stroke-opacity':.5,'stroke-dasharray':'3 5','stroke-width':1.5},g); const t=mk('text',{x:u.cx,y:u.cy-u.r+20,'text-anchor':'middle',fill:cv(u.color),'font-family':'JetBrains Mono, monospace','font-size':12,'font-weight':600,'letter-spacing':'1.5'},g); t.textContent=u.name.toUpperCase(); uEls[k]=g;
});
const dl=mk('text',{x:640,y:330,'text-anchor':'middle',fill:cv('--muted'),'font-family':'JetBrains Mono, monospace','font-size':11,'letter-spacing':'1.2'},gU);dl.textContent=T.unk;
const edgeEls=E.map(([a,b,t,l])=>{ const A=byId[a],B=byId[b]; const mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y,len=Math.hypot(dx,dy)||1; const off=Math.min(40,len*.12); const qx=mx-dy/len*off,qy=my+dx/len*off; const p=mk('path',{d:`M${A.x},${A.y} Q${qx},${qy} ${B.x},${B.y}`,class:'edge',stroke:cv(ET[t].c),'stroke-dasharray':ET[t].dash,'stroke-opacity':.75},gE); return {a,b,t,l,el:p};
});
const nodeEls={};
C.forEach(c=>{ const u=U[c.u]; const g=mk('g',{class:'node',tabindex:0,role:'button','aria-label':c.n},gN); const big=c.id==='doom', abs=c.u==='uabs'; const stroke=abs?cv(ST[c.st].c):cv(u.color); const dash=abs?(c.st==='rum'||c.st==='neg'?'4 3':''):(c.ok?'':'4 3'); mk('circle',{class:'n',cx:c.x,cy:c.y,r:big?32:22,fill:cv('--paper'),stroke,'stroke-dasharray':dash},g); if(abs&&c.st==='out')mk('line',{x1:c.x-15,y1:c.y+15,x2:c.x+15,y2:c.y-15,stroke,'stroke-width':1.5,'stroke-opacity':.6},g); const ini=mk('text',{x:c.x,y:c.y+(big?6:4.5),'text-anchor':'middle','font-size':big?17:(c.i.length>2?11:13),'font-weight':600,fill:cv(abs&&c.st==='out'?'--muted':'--ink')},g);ini.textContent=c.i; const lb=mk('text',{x:c.x,y:c.y+(big?50:38),'text-anchor':'middle','font-size':11.5,fill:cv(abs?'--muted':'--ink')},g);lb.textContent=c.s||c.n; g.addEventListener('click',()=>select(c.id)); g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(c.id)}}); nodeEls[c.id]=g;
});
const active=new Set(Object.keys(U));
const fBox=document.getElementById('filters');
Object.entries(U).forEach(([k,u])=>{ const b=document.createElement('button');b.className='chip';b.type='button';b.id='f-'+k;b.setAttribute('aria-pressed','true'); b.innerHTML=`<i style="background:${cv(u.color)}"></i>${u.name}`; b.onclick=()=>{active.has(k)?active.delete(k):active.add(k);b.setAttribute('aria-pressed',active.has(k));refresh()}; fBox.appendChild(b);
});
const lg=document.getElementById('legend');
Object.values(ET).forEach(t=>{ const s=document.createElement('span'); s.innerHTML=`<svg viewBox="0 0 26 8"><line x1="0" y1="4" x2="26" y2="4" stroke="${cv(t.c)}" stroke-width="2.5" stroke-dasharray="${t.dash}"/></svg>${t.name}`; lg.appendChild(s);
});
let sel=null;
function refresh(){ const rel=new Set([sel]); edgeEls.forEach(e=>{if(e.a===sel)rel.add(e.b);if(e.b===sel)rel.add(e.a)}); C.forEach(c=>{ const vis=active.has(c.u); nodeEls[c.id].style.display=vis?'':'none'; nodeEls[c.id].classList.toggle('dim',!!sel&&!rel.has(c.id)); }); Object.entries(uEls).forEach(([k,g])=>g.style.display=active.has(k)?'':'none'); svg.setAttribute('viewBox',`0 0 1100 ${active.has('uabs')?FULLH:MAINH}`); edgeEls.forEach(e=>{ const vis=active.has(byId[e.a].u)&&active.has(byId[e.b].u); e.el.style.display=vis?'':'none'; const hot=e.a===sel||e.b===sel; e.el.classList.toggle('hot',!!sel&&hot);e.el.classList.toggle('dim',!!sel&&!hot); });
}
function select(id){ sel=id;const c=byId[id],u=U[c.u]; const rels=edgeEls.filter(e=>e.a===id||e.b===id); const p=document.getElementById('panel'); const abs=c.u==='uabs'; const uLine=abs?`<i style="background:${cv(ST[c.st].c)}"></i>${T.origin}${c.o}`:`<i style="background:${cv(u.color)}"></i>${u.name}`; const tag=abs?`<span class="tag rum" style="color:${cv(ST[c.st].c)};border-color:${cv(ST[c.st].c)}">${ST[c.st].name}</span>`:`<span class="tag ${c.ok?'ok':'rum'}">${c.ok?T.ok:T.nok}</span>`; p.innerHTML=` <button class="panel-close" type="button" id="panel-close">${T.close}</button> <span class="u">${uLine}</span> <h3>${c.n}</h3> <span class="actor">${c.a}</span> ${tag} <dl><div><dt>${T.last}</dt><dd>${c.last}</dd></div>${c.era?`<div><dt>${T.era}</dt><dd>${c.era}</dd></div>`:''}<div><dt>${T.why}</dt><dd>${c.why}</dd></div></dl> <div class="rels"><span class="eyebrow">${T.rels} (${rels.length})</span>${rels.map(e=>{const o=byId[e.a===id?e.b:e.a];return `<button class="rel-btn" type="button" data-id="${o.id}"><i style="background:${cv(ET[e.t].c)}"></i><span><b>${o.n}</b> · ${e.l}</span></button>`}).join('')||`<span class="actor">${T.none}</span>`}</div>`; p.querySelectorAll('.rel-btn').forEach(b=>b.onclick=()=>select(b.dataset.id)); document.getElementById('panel-close').onclick=closePanel; p.classList.add('open');p.setAttribute('aria-hidden','false');p.scrollTop=0; document.getElementById('scrim').hidden=false; refresh();
}
function closePanel(){ const p=document.getElementById('panel'); p.classList.remove('open');p.setAttribute('aria-hidden','true'); document.getElementById('scrim').hidden=true; const last=sel;sel=null;refresh(); if(last&&nodeEls[last])nodeEls[last].focus();
}
document.getElementById('scrim').addEventListener('click',closePanel);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()});
refresh();
})();