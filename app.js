/* EL CONSULTORIO — juego de pulsadores por parejas: Azul contra Rojo, un solo móvil */
{
'use strict';
const D=window.PDATA, AU=window.PAUDIO;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const uid=()=>Math.random().toString(36).slice(2,9);
const clone=o=>JSON.parse(JSON.stringify(o));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]+/g,' ').replace(/\s+/g,' ').trim();
const TN=['AZUL','ROJO'], TC=['A','B'];

/* ───────── iconos ───────── */
const P_={dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="16" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="16" r="1.4" fill="currentColor"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
 note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 hash:'<path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18"/>',
 abc:'<path d="M4 18 8.5 6 13 18M5.7 14h5.6M15 6h3.5a2.5 2.5 0 0 1 0 5H15zM15 11h4a3 3 0 0 1 0 6h-4z"/>',
 mask:'<path d="M4 5c5 2 11 2 16 0v6a8 8 0 0 1-16 0z"/><path d="M8.5 10h1.5M14 10h1.5M9 14.5c1.8 1.5 4.2 1.5 6 0"/>',
 tree:'<path d="M12 2 6 10h3l-4 6h14l-4-6h3z"/><path d="M12 16v5"/>',
 fire:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-1.5 2-2 3.5-2 5-1-1-2-2-2.5-4C7 9 5 12 5 15a7 7 0 0 0 7 7z"/>',
 play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',pause:'<path d="M7 4h4v16H7zM14 4h4v16h-4z" fill="currentColor"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',skip:'<path d="M5 4l10 8-10 8zM19 5v14"/>',
 ban:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 1.2 14H1a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 2.6 7a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 7 2.6 1.7 1.7 0 0 0 10 1.1V1a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21.4 7 1.7 1.7 0 0 0 23 10h.1a2 2 0 1 1 0 4H23a1.7 1.7 0 0 0-1.6 1z" transform="scale(.83) translate(2.4 2.4)"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
 home:'<path d="M3 11 12 3l9 8M5 9.5V21h14V9.5"/>',back:'<path d="M15 5l-7 7 7 7"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 check:'<path d="M4 12.5 9.5 18 20 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6v4H9z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',share:'<path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"/>',
 shuffle:'<path d="M3 6h4l10 12h4M3 18h4l3-3.6M14 9.6 17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V4H3v13h5"/>',
 book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>'};
const ic=(n,cls='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${P_[n]||''}</svg>`;

/* ───────── retos ───────── */
const CATS={
 rand:{n:'Super Random',i:'dice',d:'Curiosidades locas, preguntas trampa y datos absurdos',k:'buzz'},
 cult:{n:'Cultureta',i:'bulb',d:'Cultura general (sin geografía)',k:'buzz'},
 song:{n:'5 Segundos',i:'note',d:'Suenan 5 segundos: título o letra +2, solo tararearla +1',k:'buzz'},
 num:{n:'¿Cuánto?',i:'hash',d:'Pulsa primero y di el número: vale si te acercas',k:'buzz'},
 geo:{n:'Geografía',i:'globe',d:'Capitales raras, ríos y ¿dónde está…?',k:'buzz'},
 letras:{n:'Letra a Letra',i:'abc',d:'Empieza por…, letras desordenadas y expresiones',k:'buzz'},
 mimica:{n:'Mímica',i:'mask',d:'Cada duelista hace mímica y su equipo adivina',k:'mime'},
 xmas:{n:'Navidad',i:'tree',d:'Turrones, villancicos y tradiciones',k:'buzz'},
 final:{n:'Ronda Final',i:'fire',d:'Todo el equipo puede pulsar · puntos dobles',k:'buzz'}
};
const CTXS={amigos:'Amigos',navidad:'Navidad',familia:'Familia'};
const LENS={rapida:[8,'Rápida','unos 25 min'],normal:[12,'Normal','unos 40 min'],larga:[16,'Larga','unos 55 min']};
const DEF_PLAYERS=[];
const DEF_SET={pts:{hit:2,fail:2,plof:1,reb:1,hum:1,close:2,exact:3,mime:1},qpd:3,len:'normal',nDuels:12,final:true,showAns:true,autoRead:false,tts:true,sfx:true,music:true,vol:.8,
 secs:5,mimeSecs:90,keys:['Digit1','Digit2'],ctx:'amigos',cats:{rand:1,cult:1,geo:1,song:1,num:1,letras:1,mimica:1,xmas:1},autoNext:true,resSecs:8,rebote:true};

/* ───────── estado y guardado ───────── */
const KEY='pulsacaso.v1';
let GEST=false, S=null, UNDO=[], RES=null, SHEET=null, CAL=null, CLIPS=[], IDB_OK=true, TTS=null, DB=null, DBDOC=null, dbTimer=null, resTimer=null;
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
function fresh(){ return {v:3,settings:clone(DEF_SET),players:DEF_PLAYERS.map((n,i)=>({id:'p'+i,name:n,team:null,on:true})),game:null,screen:'intro',hist:[],banned:{},used:{},introSeen:false,savedAt:0}; }
function fix(s){ const f=fresh(); s=Object.assign(f,s||{}); s.settings=Object.assign(clone(DEF_SET),s.settings||{}); s.settings.pts=Object.assign(clone(DEF_SET.pts),s.settings.pts||{}); s.settings.cats=Object.assign(clone(DEF_SET.cats),s.settings.cats||{}); if((s.v||1)<3){ s.v=3; s.settings.mimeSecs=90; s.settings.resSecs=8; s.settings.autoNext=true; } return s; }
function save(){
 S.savedAt=Date.now(); lsSet(KEY,S); lsSet(KEY+'.undo',UNDO.slice(-25));
 if(DBDOC){ clearTimeout(dbTimer); dbTimer=setTimeout(()=>{ try{ const c=clone(S); c.hist=(c.hist||[]).slice(0,25); DBDOC.set({json:JSON.stringify(c),savedAt:S.savedAt}).catch(()=>{}); }catch(e){} },1500); }
}
function snap(){ if(S.game){ UNDO.push(JSON.stringify(S.game)); if(UNDO.length>40) UNDO.shift(); } }
function undo(){ if(!UNDO.length){ toast('No hay nada que deshacer'); return; } S.game=JSON.parse(UNDO.pop()); closeRes(true); AU.stopAll(); save(); R(); toast('Deshecho'); }

/* ───────── utilidades de partida ───────── */
const G=()=>S.game;
const PL=id=>S.players.find(p=>p.id===id)||(G()&&G().roster&&G().roster.find(p=>p.id===id));
const pname=id=>{ const p=PL(id); return p?p.name:'—'; };
const team=i=>S.players.filter(p=>p.team===i&&p.on);
const curD=()=>G().duels[G().di];
function ps(id){ const g=G(); if(!id) return {}; return g.ps[id]=g.ps[id]||{pts:0,hit:0,fail:0,plof:0,reb:0,buzz:0,duels:0,song:0,mime:0}; }
function addPts(side,v,pid){ const g=G(); g.score[side]+=v; const d=curD(); if(d) d.sc[side]+=v; if(pid) ps(pid).pts+=v; g.bump=side; }
function ctxOk(tag){ const c=G()?G().ctx:S.settings.ctx; if(!tag) return true; if(tag==='xmas') return c==='navidad'; if(tag==='adult') return c!=='familia'; if(tag==='bday') return false; return true; }

/* pools */
const POOLS={};
function pool(name){
 if(POOLS[name]) return POOLS[name]; let r=[];
 const qa=(arr,p)=>arr.map((a,i)=>({id:p+i,cat:a[0],d:a[1],t:a[2],q:a[3],ans:a[4],x:a[5],note:a[6]}));
 if(name==='rand') r=qa(D.rand,'r');
 if(name==='coco') r=qa(D.coco,'c');
 if(name==='geo') r=qa(D.geo,'g').concat(pool('coco').filter(x=>x.cat==='Geografía'),pool('rand').filter(x=>x.cat==='Mundo'));
 if(name==='xmas') r=qa(D.xmas,'x');
 if(name==='alfa') r=D.alfa.map((a,i)=>({id:'a'+i,t:a[0],l:a[1],cat:a[2],def:a[3],ans:a[4],alt:a[5],bonus:a[6],d:a[7],ctx:a[8]}));
 if(name==='num') r=D.num.map((a,i)=>({id:'n'+i,m:a[0],q:a[1],v:a[2],u:a[3],ctx:a[4]}));
 if(name==='hits') r=D.hits.map((a,i)=>({id:'h'+i,title:a[0],artist:a[1],tag:a[2]}));
 if(name==='mime'){ ['m','a','o','s','f'].forEach(t=>(D.chiton[t]||[]).forEach((a,i)=>r.push({id:'m'+t+i,t,w:Array.isArray(a)?a[0]:a,ctx:Array.isArray(a)?a[2]:null}))); }
 if(name==='taboo') r=(D.chiton.p||[]).map((a,i)=>({id:'tp'+i,w:a[0],fb:a[1],ctx:a[2]}));
 return POOLS[name]=r;
}
function draw(name,filt){
 const g=G(); let c=pool(name).filter(x=>!S.banned[x.id]&&!g.used[x.id]&&ctxOk(x.ctx)&&(!filt||filt(x)));
 if(!c.length) return null;
 if(g.ctx==='familia'){ const easy=c.filter(x=>!x.d||x.d<=2); if(easy.length) c=easy; }
 const fresh=c.filter(x=>!S.used[x.id]); const it=pick(fresh.length?fresh:c);
 g.used[it.id]=1; S.used[it.id]=1; return it;
}
const scramble=w=>{ const l=w.toUpperCase().split(''); let s=l; for(let k=0;k<8&&s.join('')===l.join('');k++) s=shuffle(l); return s.join(' '); };
function fromQA(it,cat){
 const q={id:it.id,cat,sub:'open',text:it.q,ans:it.ans,note:it.note||'',tag:it.cat};
 if(it.t==='mc'){ q.sub='mc'; q.opts=shuffle(it.x); q.ci=q.opts.indexOf(it.ans); }
 else if(it.t==='tf'){ q.sub='mc'; q.opts=['Verdadero','Falso']; q.ci=q.opts.indexOf(it.ans); q.tag+=' · Verdadero o falso'; }
 else if(typeof it.x==='string'&&it.x) q.note=(q.note?q.note+' · ':'')+'También vale: '+it.x;
 return q;
}
function makeQ(cat){
 const g=G(); let q=null, it=null;
 if(cat==='final'){ const c=pick(['rand','rand','cult','geo','letras','num','song'].filter(k=>k!=='song'||(S.settings.cats.song&&songsOk()))); q=makeQ(c); if(q){ q.cat='final'; q.fromCat=c; } return q; }
 const noGeo=x=>x.cat!=='Geografía'&&x.cat!=='Mundo';
 if(cat==='rand'){ it=draw('rand',noGeo)||draw('coco',noGeo); }
 if(cat==='geo'){ it=draw('geo')||draw('rand'); }
 if(cat==='cult'){ it=(g.ctx==='navidad'&&Math.random()<.3&&draw('xmas'))||draw('coco',noGeo)||draw('rand',noGeo); }
 if(cat==='xmas'){ it=draw('xmas')||draw('coco'); }
 if(it) return fromQA(it,cat);
 if(cat==='letras'){
  it=draw('alfa'); if(!it) return makeQ('rand');
  q={id:it.id,cat,sub:'open',ans:it.ans,note:it.alt?'También vale: '+it.alt:'',tag:it.cat};
  if(it.t==='emp'){ q.big=it.l; q.tag=`${it.cat} · Empieza por ${it.l}`; q.text=it.def; }
  else if(it.t==='con'){ q.big=it.l; q.tag=`${it.cat} · Contiene la ${it.l}`; q.text=it.def; }
  else if(it.t==='pis'){ q.tag='Pistas: léelas de una en una'; q.clues=it.def; q.text='¿Qué es?'; }
  else if(it.t==='ana'){ q.tag='Letras desordenadas · '+it.cat; q.big=scramble(it.ans); q.text='Ordena las letras'; q.scr=1; }
  else if(it.t==='exp'){ q.tag='Completa la expresión'; q.text=it.def; }
  else { q.tag=it.cat; q.big='—'+it.l; q.text=it.def; }
  return q;
 }
 if(cat==='song'){
  const clips=CLIPS.filter(c=>!g.used['u'+c.id]&&!S.banned['u'+c.id]);
  const hits=DZ===true?pool('hits').filter(x=>!g.used[x.id]&&!S.banned[x.id]&&!DZBAD[x.id]&&(x.tag!=='xmas'||g.ctx==='navidad')):[];
  if(hits.length&&(!clips.length||Math.random()<hits.length/(hits.length+clips.length*3))){
   const wantEs=Math.random()<.65; let c=hits.filter(x=>x.tag==='xmas'?Math.random()<.5:(wantEs?x.tag==='es':x.tag!=='es')); if(!c.length) c=hits;
   const fr=c.filter(x=>!S.used[x.id]); const h=pick(fr.length?fr:c); g.used[h.id]=1; S.used[h.id]=1; dzFind(h).catch(()=>{});
   return {id:h.id,cat,sub:'dz',hid:h.id,text:'¿Qué canción es?',ans:h.title,note:h.artist,tag:'Suena '+S.settings.secs+' segundos'}; }
  if(clips.length){ const fr=clips.filter(c=>!S.used['u'+c.id]); const c=pick(fr.length?fr:clips); g.used['u'+c.id]=1; S.used['u'+c.id]=1;
   AU.preload(c); return {id:'u'+c.id,cat,sub:'clip',clip:c.id,text:'¿Qué canción es?',ans:c.title,note:c.artist||'',tag:'Suena '+S.settings.secs+' segundos'}; }
  return makeQ('rand');
 }
 if(cat==='num'){ it=draw('num'); if(!it) return makeQ('rand'); const v=+it.v, f=n=>Number(n).toLocaleString('es-ES'), yr=!it.u&&v>=1000&&v<=2100;
  let note; if(it.m==='e') note='Tiene que ser exacto'; else if(yr) note=`Vale entre ${v-5} y ${v+5}`; else { const m=Math.max(1,Math.round(v*.1)); note=`Vale entre ${f(Math.max(0,v-m))} y ${f(v+m)}`; }
  return {id:it.id,cat,sub:'num',text:it.q,ans:(yr?String(v):f(v))+(it.u?' '+it.u:''),note,tag:it.m==='e'?'Número exacto':'Vale si te acercas'}; }
 if(cat==='mimica'){ return {id:'mime'+uid(),cat,kind:'mime',st:'hand',turn:g.firstSide,order:[g.firstSide,1-g.firstSide],k:0,hits:[0,0],word:null,t:null,log:[[],[]]}; }
 return makeQ('rand');
}

/* ───────── calendario de retos ───────── */
function catList(ctx){ return Object.keys(S.settings.cats).filter(k=>S.settings.cats[k]&&CATS[k]&&(k!=='xmas'||ctx==='navidad')&&(k!=='song'||songsOk())); }
function planCats(n,ctx){
 let ks=catList(ctx); if(!ks.length) ks=['rand'];
 const out=[]; let bag=[];
 while(out.length<n){ if(!bag.length) bag=shuffle(ks); let i=bag.findIndex(k=>k!==out[out.length-1]&&!(k==='mimica'&&out.slice(-3).includes('mimica'))); if(i<0) i=0; out.push(bag.splice(i,1)[0]); }
 return out;
}
function suggest(side){
 const g=G(), ms=team(side); if(!ms.length) return null;
 const cnt=id=>(g.ps[id]?g.ps[id].duels:0);
 const prev=g.duels.length?g.duels[g.duels.length-1]:null;
 const min=Math.min(...ms.map(p=>cnt(p.id)));
 let c=ms.filter(p=>cnt(p.id)===min); if(c.length>1&&prev){ const c2=c.filter(p=>p.id!==prev.a&&p.id!==prev.b); if(c2.length) c=c2; }
 return pick(c.length?c:ms).id;
}
function newGame(){
 const st=S.settings, n=st.nDuels;
 const roster=S.players.filter(p=>p.on&&p.team!=null).map(p=>({id:p.id,name:p.name,team:p.team}));
 S.game={id:uid(),created:Date.now(),ctx:st.ctx,score:[0,0],plan:planCats(n,st.ctx),nDuels:n,duels:[],di:0,qi:0,ph:'pre',q:null,ps:{},used:{},roster,firstSide:rnd(2),final:st.final,finalDone:false,log:[],bump:null};
 UNDO=[]; prepDuel(); S.screen='game'; save(); R();
}
function prepDuel(){
 const g=G(); const isFinal=g.di>=g.nDuels; const cat=isFinal?'final':g.plan[g.di];
 g.next={cat,a:isFinal?null:suggest(0),b:isFinal?null:suggest(1)}; g.ph='pre'; g.q=null; g.firstSide=1-(g.firstSide||0);
}
function startDuel(){
 const g=G(), nx=g.next; snap();
 const d={cat:nx.cat,a:nx.a,b:nx.b,sc:[0,0],qs:[]}; g.duels[g.di]=d; g.qi=0;
 if(nx.a) ps(nx.a).duels++; if(nx.b) ps(nx.b).duels++;
 g.ph='q'; nextQ(true);
}
const qPer=()=>{ const g=G(), d=curD(); if(d.cat==='final') return 5; if(d.cat==='mimica') return 1; return S.settings.qpd; };
function nextQ(first){
 const g=G(); if(!first) g.qi++;
 if(g.qi>=qPer()){ endDuel(); return; }
 g.q=makeQ(curD().cat); if(!g.q){ endDuel(); return; }
 g.q.st=g.q.st||'open'; g.q.n=g.qi+1; save(); R(); onShowQ();
}
const isSong=q=>q&&(q.sub==='clip'||q.sub==='dz');
const songsOk=()=>CLIPS.length>0||DZ===true;
function onShowQ(){ if(RES) return; const q=G()&&G().q; if(!q||S.screen!=='game'||G().ph!=='q') return;
 if(isSong(q)&&q.st==='open'&&!q.played){ if(q.sub==='dz'&&DZC[q.hid]&&!DZC[q.hid].then){ q.played=1; playClip(); } else setTimeout(()=>{ if(!RES&&G()&&G().q===q){ q.played=1; playClip(); } },350); }
 else if(S.settings.autoRead&&q.kind!=='mime'&&!isSong(q)) readQ();
}
function endDuel(){
 const g=G(), d=curD(); g.q=null;
 const w=d.sc[0]===d.sc[1]?-1:(d.sc[0]>d.sc[1]?0:1); d.w=w;
 const who=w<0?null:(w===0?d.a:d.b);
 if(d.cat==='final') g.finalDone=true;
 g.di++; if(g.di<g.nDuels||(g.final&&!g.finalDone&&g.di===g.nDuels)) prepDuel(); else { finish(); AU.play('win'); }
 save();
 showRes({cls:w<0?'N':TC[w],pts:`${d.sc[0]} – ${d.sc[1]}`,t:w<0?'¡Duelo empatado!':`Duelo para ${TN[w]}`,f:who?`${pname(who)} se lleva el duelo`:(d.cat==='final'?'¡Ronda final terminada!':'Nadie se lo lleva'),a:`Marcador: AZUL ${g.score[0]} – ${g.score[1]} ROJO`,k:.8,snd:w<0?'pop':'ok'});
}
function finish(){
 const g=G(); g.ph='end'; g.ended=Date.now(); g.awards=awards(g);
 const w=g.score[0]===g.score[1]?-1:(g.score[0]>g.score[1]?0:1); g.winner=w;
 const rec={id:g.id,date:g.created,ctx:g.ctx,score:g.score.slice(),winner:w,teams:[0,1].map(t=>g.roster.filter(p=>p.team===t).map(p=>p.name)),
  table:g.roster.map(p=>({n:p.name,t:p.team,...(g.ps[p.id]||{})})),awards:g.awards.map(a=>({n:a.n,who:a.who,v:a.v})),duels:g.duels.length};
 S.hist=[rec,...S.hist.filter(h=>h.id!==g.id)].slice(0,40);
}

/* ───────── jugada ───────── */
function sidePid(side){ const d=curD(); return d.cat==='final'?null:(side===0?d.a:d.b); }
function sideLabel(side){ const id=sidePid(side); return id?pname(id):'Equipo '+TN[side]; }
const mult=()=>curD()&&curD().cat==='final'?2:1;
function pressed(side){
 const g=G(), q=g&&g.q; if(!q||g.ph!=='q'||q.kind||q.st!=='open') return;
 snap(); AU.stopAll(); stopTimer(); q.who=side; q.st='ans'; ps(sidePid(side)).buzz++; AU.play('buzz'); AU.vib(60); save(); R();
}
function verdict(v){
 const g=G(), q=g.q, s=q.who, pid=sidePid(s), st=S.settings, P=st.pts, m=mult(); snap();
 const songish=q.cat==='song'||q.fromCat==='song';
 if(v==='hit'||v==='hum'){ const val=(v==='hum'?P.hum:P.hit)*m; addPts(s,val,pid); const p=ps(pid); p.hit++; if(songish) p.song++; q.res=[s,val];
  logQ(q,s,v); showRes({cls:TC[s],pts:'+'+val,t:v==='hum'?`¡Tarareo ${TN[s]}!`:`¡Punto ${TN[s]}!`,f:`${sideLabel(s)} · ${v==='hum'?'Ni título ni letra, pero el tarareo cuela.':pick(D.pcReact.hit)}`,a:'Respuesta: '+q.ans,snd:'ok',conf:1}); nextQ(); return; }
 const val=(v==='plof'?P.plof:P.fail)*m; if(val) addPts(s,-val,pid); ps(pid)[v==='plof'?'plof':'fail']++;
 const other=1-s; const canReb=st.rebote&&!q.reb;
 logQ(q,s,v);
 if(canReb){ q.reb=1; q.who=other; q.st='reb'; save(); R();
  showRes({cls:TC[s],fail:1,pts:val?'−'+val:'0',t:v==='plof'?'¡PULSACASO!':'¡Fallo!',f:`${sideLabel(s)} · ${pick(v==='plof'?D.pcReact.plof:D.pcReact.fail)}`,a:`Rebote para ${TN[other]}`,snd:v==='plof'?'plof':'fail',k:.75}); return; }
 showRes({cls:TC[s],fail:1,pts:val?'−'+val:'0',t:v==='plof'?'¡PULSACASO!':'¡Fallo!',f:`${sideLabel(s)} · ${pick(D.pcReact.fail)}`,a:'Respuesta: '+q.ans,snd:'fail'}); nextQ();
}
function rebote(v){
 const g=G(), q=g.q, s=q.who, pid=sidePid(s), m=mult(); snap();
 if(v==='hit'){ const val=S.settings.pts.reb*m; addPts(s,val,pid); const p=ps(pid); p.reb++; p.hit++; if(q.cat==='song'||q.fromCat==='song') p.song++; logQ(q,s,'reb');
  showRes({cls:TC[s],pts:'+'+val,t:`¡Rebote ${TN[s]}!`,f:`${sideLabel(s)} · ${pick(D.pcReact.reb)}`,a:'Respuesta: '+q.ans,snd:'steal',conf:1}); nextQ(); return; }
 showRes({cls:'N',pts:'0',t:'Nadie suma',f:'El rebote tampoco entra.',a:'Respuesta: '+q.ans,snd:'pop'}); nextQ();
}
function nobody(){ const g=G(), q=g.q; snap(); logQ(q,-1,'none'); showRes({cls:'N',pts:'0',t:'Nadie lo sabe',f:pick(D.pcReact.none),a:'Respuesta: '+q.ans,snd:'pop'}); nextQ(); }
function passQ(ban){
 const g=G(), q=g.q; if(!q) return; snap(); AU.stopAll(); stopTimer();
 if(ban){ S.banned[q.id]=1; }
 const nq=makeQ(curD().cat); if(nq){ nq.st=nq.st||'open'; nq.n=q.n; g.q=nq; }
 save(); R(); toast(ban?'Fuera. No volverá a salir.':'Pregunta pasada'); onShowQ();
}
function logQ(q,s,r){ const g=G(); g.log.push({c:q.fromCat||q.cat,t:(q.text||'').slice(0,90),a:q.ans,s,r}); if(g.log.length>300) g.log.shift(); }
function numWin(side,exact){
 const g=G(), q=g.q; snap();
 if(side<0){ logQ(q,-1,'tie'); showRes({cls:'N',pts:'0',t:'Empate',f:'Igual de cerca. O de lejos.',a:'Era: '+q.ans,snd:'pop'}); nextQ(); return; }
 const val=exact?S.settings.pts.exact:S.settings.pts.close; const pid=sidePid(side); addPts(side,val,pid); ps(pid).hit++; logQ(q,side,'hit');
 showRes({cls:TC[side],pts:'+'+val,t:exact?'¡EXACTO!':`¡Más cerca ${TN[side]}!`,f:sideLabel(side),a:'Era: '+q.ans,snd:'ok',conf:exact}); nextQ();
}
/* mímica */
function mimeWord(){ const g=G(), q=g.q; let it=draw('mime');
 const MT={m:'Mímica · acción',a:'Mímica · animal',o:'Mímica · profesión',s:'Mímica · situación',f:'Mímica · película'};
 q.word=it?{w:it.w,fb:it.fb||null,m:it.fb?'Descríbelo sin decir':(MT[it.t]||'Mímica'),id:it.id}:{w:'Pingüino',m:'Mímica · animal'}; }
function mimeGo(){ const q=G().q; snap(); q.st='go'; mimeWord(); startTimer(S.settings.mimeSecs); AU.play('go'); save(); R(); }
function mimeAct(a){
 const g=G(), q=g.q, side=q.turn; if(q.st!=='go') return;
 if(a==='hit'){ const pid=sidePid(side); addPts(side,S.settings.pts.mime,pid); ps(pid).mime++; ps(pid).hit++; q.hits[side]++; q.log[side].push([q.word.w,1]); AU.play('ok'); AU.vib(30); mimeWord(); }
 if(a==='skip'){ q.log[side].push([q.word.w,0]); AU.play('whoosh'); mimeWord(); }
 save(); R();
}
function mimeEnd(){
 const g=G(), q=g.q; stopTimer(); AU.play('timeup'); q.k++;
 if(q.k<2){ q.turn=q.order[q.k]; q.st='hand'; q.word=null; save(); R(); return; }
 logQ({cat:'mimica',text:'Mímica',ans:`${q.hits[0]}–${q.hits[1]}`},q.hits[0]===q.hits[1]?-1:(q.hits[0]>q.hits[1]?0:1),'mime');
 nextQ();
}

/* ───────── temporizador ───────── */
function startTimer(sec){ const q=G().q; q.t={end:Date.now()+sec*1000,dur:sec,paused:false,rem:null}; }
function stopTimer(){ const q=G()&&G().q; if(q&&q.t) q.t=null; }
const tLeft=t=>!t?0:(t.paused?t.rem:Math.max(0,t.end-Date.now()));
function pauseT(on){ const q=G()&&G().q; const t=q&&q.t; if(!t) return; if(on&&!t.paused){ t.rem=tLeft(t); t.paused=true; } else if(!on&&t.paused){ t.end=Date.now()+t.rem; t.paused=false; } save(); R(); }
let lastSec=-1;
function tick(){
 const g=G(); if(!g||S.screen!=='game'||g.ph!=='q'||!g.q||!g.q.t) return; const t=g.q.t, q=g.q, left=tLeft(t);
 const el=$('#tb i'), sx=$('#ts'); if(el) el.style.width=(100*left/(t.dur*1000))+'%'; if(sx) sx.textContent=Math.ceil(left/1000);
 const bar=$('#tb'); if(bar) bar.classList.toggle('low',left<5000);
 const sec=Math.ceil(left/1000); if(!t.paused&&sec!==lastSec&&sec<=5&&sec>0&&q.kind==='mime'){ AU.play('tick'); } lastSec=sec;
 if(!t.paused&&left<=0){ if(q.kind==='mime'&&q.st==='go') mimeEnd(); else { q.t=null; AU.play('timeup'); save(); R(); } }
}
setInterval(tick,150);

/* ───────── audio ───────── */
function playClip(extra){
 const q=G().q;
 if(q.sub==='dz'){ const h=pool('hits').find(x=>x.id===q.hid), secs=S.settings.secs+(extra||0); q.loading=1; q.playing=0; q.err=0; R();
  const run=(r,retry)=>{ if(!G()||G().q!==q) return; q.link=r.link;
    AU.playUrl(r.url,secs,ok=>{ if(!G()||G().q!==q) return; if(!ok&&!retry){ delete DZC[h.id]; go(true); return; } q.playing=0; q.loading=0; if(ok) q.heard=1; else q.err=1; R(); },
     ()=>{ if(!G()||G().q!==q) return; G().dzFails=0; q.loading=0; q.playing=secs; R(); }); };
  const go=retry=>{ const c=DZC[h.id]; if(c&&!c.then&&!retry){ run(c,retry); return; } dzFind(h).then(r=>run(r,retry))
   .catch(e=>{ if(!G()||G().q!==q) return; q.loading=0; if(e&&e.message==='nf'){ DZBAD[h.id]=1; dzSkip(q); } else { q.err=1; R(); toast('No llego a Deezer. ¿Hay internet?'); } }); };
  go(false); return; } const c=CLIPS.find(x=>x.id===q.clip); if(!c){ toast('No encuentro el audio de esta canción'); return; }
 const secs=S.settings.secs+(extra||0); q.playing=0; q.loading=1; R();
 AU.playClip(c,secs,()=>{ if(G()&&G().q===q){ q.playing=0; q.loading=0; q.heard=1; R(); } },()=>{ if(G()&&G().q===q){ q.loading=0; q.playing=secs; R(); } });
}
async function initTTS(){ try{ if(window.claude&&claude.use){ const t=await claude.use('tts'); if(t) TTS=t; } }catch(e){} }
function speak(txt){ if(!S.settings.tts) return; if(TTS){ TTS.speak(txt,{language:'es'}).catch(()=>AU.say(txt)); } else AU.say(txt); }
function dzSkip(q){ const g=G(); g.dzFails=(g.dzFails||0)+1; if(g.dzFails>5){ q.err=1; R(); return; }
 const nq=makeQ(curD().cat); if(nq){ nq.st='open'; nq.n=q.n; g.q=nq; save(); R(); toast('Esa no está en Deezer: va otra'); onShowQ(); } }
/* Deezer: búsqueda por JSONP (su API no admite otras llamadas desde webs) y avance oficial de 30 s */
let DZ=null, jn=0; const DZC={}, DZBAD={};
function jsonp(path,ms=8000){ return new Promise((res,rej)=>{ const cb='__dz'+(++jn)+'_'+Date.now(); const sc=document.createElement('script'); let done=false;
 const end=(e,d)=>{ if(done) return; done=true; clearTimeout(t); try{ delete window[cb]; }catch(x){ window[cb]=undefined; } sc.remove(); e?rej(e):res(d); };
 window[cb]=d=>end(null,d); sc.onerror=()=>end(new Error('net')); const t=setTimeout(()=>end(new Error('timeout')),ms);
 sc.src='https://api.deezer.com/'+path+(path.includes('?')?'&':'?')+'output=jsonp&callback='+cb; document.head.appendChild(sc); }); }
async function dzCheck(){ try{ const d=await jsonp('search?q=macarena&limit=1',7000); DZ=!!(d&&Array.isArray(d.data)); }catch(e){ DZ=false; } if(['setup','songs','menu','how'].includes(S.screen)) R(); }
async function dzFind(h){ if(DZC[h.id]) return DZC[h.id];
 const first=h.artist.split(/\s+y\s+|,|&/)[0].trim(), na=norm(first), nt=norm(h.title.replace(/\(.*?\)/g,''));
 const okA=x=>{ const xa=norm(x.artist&&x.artist.name); return xa&&(xa.includes(na)||na.includes(xa)); };
 for(const qq of [`artist:"${first}" track:"${h.title.replace(/"/g,'')}"`,`${first} ${h.title}`]){
  const d=await jsonp('search?q='+encodeURIComponent(qq)+'&limit=15'); const L=((d&&d.data)||[]).filter(x=>x.preview&&okA(x)); if(!L.length) continue;
  const best=L.find(x=>norm(x.title)===nt)||L.find(x=>norm(x.title).startsWith(nt))||L.find(x=>norm(x.title).includes(nt))||(qq.startsWith('artist')?L[0]:null);
  if(best) return DZC[h.id]={url:best.preview,link:best.link}; }
 throw new Error('nf'); }
function readQ(){ const q=G().q; if(!q) return; let t=q.text||''; if(q.big&&!q.scr) t=q.tag+'. '+t; if(q.clues) t='¿Qué es? '+q.clues.join('. '); if(q.opts) t+='. '+q.opts.join(', ')+'.'; speak(t); }

/* ───────── resultados ───────── */
let RESQ=[];
const resDur=o=>Math.round((S.settings.resSecs||8)*1000*(o.k||1));
function showRes(o){ if(RES){ RESQ.push(o); return; } RES=o; if(o.snd) AU.play(o.snd); AU.vib(o.fail?[80,40,80]:40); clearTimeout(resTimer);
 const dur=resDur(o); if(S.settings.autoNext) resTimer=setTimeout(closeRes,dur); drawRes(); if(o.conf) confetti(o.cls); }
function closeRes(all){ clearTimeout(resTimer); if(all) RESQ=[]; if(!RES) return; RES=null; const el=$('#res'); if(el) el.remove(); if(RESQ.length){ showRes(RESQ.shift()); R(); return; } R(); const g=G(); if(g&&g.ph==='end'&&!g.party&&S.screen==='game'){ g.party=1; save(); confetti(g.winner<0?'N':TC[g.winner]); setTimeout(()=>confetti('N'),900); } onShowQ(); }
function drawRes(){ const old=$('#res'); if(old) old.remove(); if(!RES) return; const o=RES; const d=document.createElement('div');
 d.id='res'; d.className=`res ${o.cls}${o.fail?' fail':''}`; d.setAttribute('role','alert');
 d.innerHTML=`<div class="pts">${esc(o.pts)}</div><div class="t">${esc(o.t)}</div><div class="f">${esc(o.f||'')}</div>${o.a?`<div class="a">${esc(o.a)}</div>`:''}
 ${S.settings.autoNext?`<div class="bar"><i style="animation-duration:${resDur(o)}ms"></i></div>`:''}
 <div class="rb"><button class="btn ghost sm" data-a="undo">${ic('undo')}Deshacer</button><button class="btn sm" data-a="closeRes" style="background:#fff;color:#111">Seguir</button></div>`;
 document.body.appendChild(d); }
function confetti(cls){ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c=document.createElement('div'); c.className='conf';
 const cols=cls==='A'?['#fff','#9DB8FF','#FFD23F']:cls==='B'?['#fff','#FFB3BB','#FFD23F']:['#2F6BFF','#FF3B4E','#FFD23F','#fff'];
 c.innerHTML=Array.from({length:40},()=>`<i style="left:${rnd(100)}%;background:${pick(cols)};--dx:${rnd(160)-80}px;animation-delay:${rnd(500)}ms"></i>`).join(''); document.body.appendChild(c); setTimeout(()=>c.remove(),3400); }
let toastT=null;
function toast(t){ let el=$('.toast'); if(!el){ el=document.createElement('div'); el.className='toast'; document.body.appendChild(el); } el.textContent=t; clearTimeout(toastT); toastT=setTimeout(()=>el.remove(),2200); }

/* ───────── premios ───────── */
function awards(g){
 const rows=g.roster.map(p=>({id:p.id,name:p.name,t:p.team,...(g.ps[p.id]||{pts:0,hit:0,fail:0,plof:0,reb:0,buzz:0,song:0,mime:0})}));
 const out=[]; const top=(k,min=1,lbl,n,e)=>{ const c=rows.filter(r=>(r[k]||0)>=min).sort((a,b)=>b[k]-a[k]); if(!c.length) return; const best=c.filter(r=>r[k]===c[0][k]);
  const nm=best.map(r=>r.name); out.push({n,e,who:nm.length>1?nm.slice(0,-1).join(', ')+' y '+nm[nm.length-1]:nm[0],t:best.length===1?best[0].t:null,v:lbl(c[0][k])}); };
 rows.forEach(r=>r.pc=(r.fail||0)+(r.plof||0));
 const pl=(v,a,b)=>`${v} ${v===1?a:b}`;
 top('pts',1,v=>pl(v,'punto','puntos')+' para su equipo','Leyenda del Pulsador','trophy');
 top('hit',1,v=>pl(v,'acierto','aciertos'),'Cerebrito Oficial','bulb');
 top('pc',1,v=>pl(v,'pulsación','pulsaciones')+' por si acaso','Corona del Pulsacaso','fire');
 top('buzz',1,v=>v===1?'llegó primero 1 vez':`llegó primero ${v} veces`,'Dedo Rayo','up');
 top('song',1,v=>pl(v,'canción acertada','canciones acertadas'),'Oído de Oro','note');
 top('mime',2,v=>pl(v,'palabra adivinada','palabras adivinadas'),'Mimo de Oro','mask');
 top('reb',1,v=>pl(v,'rebote cazado','rebotes cazados'),'Cazarrebotes','shuffle');
 return out;
}

/* ───────── pantallas ───────── */
const SCR={};
const logoSVG=()=>`<svg viewBox="0 0 200 200"><ellipse cx="100" cy="150" rx="86" ry="30" fill="#0b0812"/><path d="M14 120v30c0 17 39 30 86 30s86-13 86-30v-30z" fill="#3a2e4d"/><ellipse cx="100" cy="120" rx="86" ry="30" fill="#4a3c60"/>
 <g class="cap"><path d="M30 92v24c0 12 31 22 70 22s70-10 70-22V92z" fill="#C91F33"/><ellipse cx="100" cy="92" rx="70" ry="24" fill="#FF3B4E"/><path d="M100 68a70 24 0 0 0-70 24h70z" fill="#2F6BFF"/><path d="M30 92a70 24 0 0 0 70 24V92z" fill="#1B47C4"/><path d="M100 92v24a70 24 0 0 0 70-24z" fill="#C91F33" opacity=".0"/>
 <text x="100" y="104" text-anchor="middle" font-family="Lilita One" font-size="40" fill="#FFD23F" stroke="#2B1A00" stroke-width="3" paint-order="stroke">?</text></g></svg>`;
const wordmark=()=>`<div class="wm"><span class="a">EL</span><span class="b"><i class="r">CONSUL</i><i class="z">TORIO</i></span></div>`;
function topBar(t,back='menu',right=''){ return `<div class="top"><button class="ib" data-a="go" data-v="${back}" aria-label="Volver">${ic('back')}</button><h2>${esc(t)}</h2>${right||'<span style="width:46px"></span>'}</div>`; }
const av=p=>`<span class="av ${p.team===0?'A':p.team===1?'B':'N'}">${esc((p.name||'?').trim()[0]||'?')}</span>`;
const fmtT=s=>s%60?`${Math.floor(s/60)} min ${s%60} s`:`${s/60} min`;
const tg=(a,v,on,label)=>`<button class="tg ${on?'on':''}" data-a="${a}" data-v="${v}"><span>${label}</span><span class="sw"></span></button>`;
const seg=(a,cur,opts)=>`<div class="seg">${opts.map(([v,l])=>`<button class="${String(cur)===String(v)?'on':''}" data-a="${a}" data-v="${v}">${l}</button>`).join('')}</div>`;

SCR.intro=()=>`<div class="scr" style="justify-content:center;align-items:center;gap:18px;padding:24px" data-a="introGo">
 <div class="logo"><div class="bt">${logoSVG()}</div>${wordmark()}<div class="slogan">Azul contra Rojo. Pulsa si lo sabes.</div></div>
 <button class="btn y xl" style="width:min(340px,90%)" data-a="introGo">¡Empezar!</button>
 <p class="mut small c">Azul contra Rojo · un móvil y dos pulsadores</p></div>`;

SCR.menu=()=>{ const g=G(); const live=g&&g.ph!=='end';
 return `<div class="scr"><div class="main" style="display:flex;flex-direction:column;justify-content:center">
 <div class="logo" style="margin:4px 0 10px"><div class="bt" style="width:min(34vw,150px)">${logoSVG()}</div>${wordmark()}<div class="slogan">Azul contra Rojo. Pulsa si lo sabes.</div></div>
 <div class="menu" style="padding:6px 0">
 ${live?`<button class="btn y xl" data-a="resume">${ic('play')}Continuar · AZUL ${g.score[0]} – ${g.score[1]} ROJO</button>`:''}
 <button class="btn ${live?'':'y xl'}" data-a="go" data-v="players">${ic('users')}${live?'Nueva partida':'Nueva partida'}</button>
 <div class="row"><button class="btn sm" data-a="go" data-v="songs">${ic('note')}Canciones</button><button class="btn sm" data-a="go" data-v="how">${ic('book')}Cómo se juega</button></div>
 <div class="row"><button class="btn sm" data-a="go" data-v="hist">${ic('trophy')}Historial</button><button class="btn sm" data-a="go" data-v="settings">${ic('gear')}Ajustes</button></div>
 </div></div></div>`; };

SCR.how=()=>`<div class="scr">${topBar('Cómo se juega')}<div class="main">
 <div class="card"><h3>La idea</h3><p>Dos equipos: <b style="color:#7FA2FF">AZUL</b> y <b style="color:#FF7D8A">ROJO</b>. En cada duelo sale <b>un jugador de cada equipo</b> y se enfrentan a varias preguntas. Lo que ganen va para su equipo.</p></div>
 <div class="card"><h3>Quién lleva el móvil</h3><p>Lo lleva <b>alguien que no juegue ese duelo</b>. Ve la pregunta <b>y la respuesta</b>, la lee en voz alta y marca qué pasa. El móvil va rotando.</p></div>
 <div class="card"><h3>Puntos</h3><p>✔ Acierto: <b>+${S.settings.pts.hit}</b> · ✘ Fallo: <b>−${S.settings.pts.fail}</b> · Rebote: <b>+${S.settings.pts.reb}</b></p>
 <p><b>¡PULSACASO!</b> Si pulsas por si acaso y no lo sabes, grita «¡Pulsacaso!» antes de responder: solo pierdes <b>−${S.settings.pts.plof}</b>. Pulsar sin saber se paga.</p>
 <p>Tras un fallo, el rival tiene un rebote sin riesgo.</p></div>
 <div class="card"><h3>Retos</h3>${Object.entries(CATS).map(([k,c])=>`<div class="aw"><span class="e">${ic(c.i)}</span><div><b>${c.n}</b><span class="mut small">${c.d}</span></div></div>`).join('')}</div>
 <div class="card"><h3>5 Segundos</h3><p>Suena el principio de una canción. El primero que pulsa para la música y tiene que decir el <b>título</b> o <b>cantar la letra</b> (+${S.settings.pts.hit}). Si no sabe ninguna de las dos, al menos que la <b>tararee</b> bien (+${S.settings.pts.hum}). Las canciones salen de Deezer (hace falta internet) y, si quieres, también de tus propios MP3.</p></div>
 <div class="card"><h3>Pulsadores</h3><p>La app escucha dos teclas (por defecto <span class="key">1</span> y <span class="key">2</span>). Si tus pulsadores envían una tecla al móvil, asígnalos en Ajustes. Si no, el lector toca el botón del equipo que pulsó primero.</p></div>
 </div></div>`;

SCR.players=()=>{ const P=S.players; const col=i=>`<div class="col ${TC[i]}"><h3>${TN[i]} · ${team(i).length}</h3>${P.filter(p=>p.team===i).map(p=>`<button class="chip ${p.on?'':'off'}" data-a="pl" data-v="${p.id}">${av(p)}<span class="nm">${esc(p.name)}</span></button>`).join('')||'<p class="mut small c">Pulsa Sortear o toca un nombre</p>'}</div>`;
 const bench=P.filter(p=>p.team==null);
 return `<div class="scr">${topBar('Equipos')}<div class="main">
 <div class="row" style="margin-bottom:10px"><button class="btn sm y" data-a="drawTeams">${ic('shuffle')}Sortear equipos</button><button class="btn sm" data-a="addPl">${ic('plus')}Añadir</button></div>
 <div class="cols">${col(0)}${col(1)}</div>
 <div class="lbl">Sin equipo · toca para colocar (o pulsa Sortear)</div><div class="bench">${bench.map(p=>`<button class="chip ${p.on===false?'off':''}" data-a="pl" data-v="${p.id}">${av(p)}<span class="nm">${esc(p.name)}</span></button>`).join('')||'<span class="mut small">Todos tienen equipo</span>'}</div>
 <p class="mut small">Toca un nombre para cambiarlo de equipo, renombrarlo o quitarlo.</p>
 </div><div class="bottom"><button class="btn y xl" data-a="go" data-v="setup" ${team(0).length&&team(1).length?'':'disabled'}>Siguiente</button></div></div>`; };

SCR.setup=()=>{ const st=S.settings;
 return `<div class="scr">${topBar('La partida','players')}<div class="main">
 <div class="lbl">Ambiente</div>${seg('ctx',st.ctx,Object.entries(CTXS))}
 <div class="lbl">Duración</div>${seg('len',st.len,Object.entries(LENS).map(([k,v])=>[k,`${v[1]}<br><small class="mut">${v[0]} duelos</small>`]))}
 <div class="lbl">Preguntas por duelo</div>${seg('qpd',st.qpd,[[1,'1 · exprés'],[3,'3'],[5,'5']])}
 ${tg('tgSet','final',st.final,'Ronda final: todos al pulsador, puntos dobles')}
 <div class="lbl">Retos que entran</div>
 ${Object.entries(CATS).filter(([k])=>k!=='final'&&(k!=='xmas'||st.ctx==='navidad')).map(([k,c])=>`<button class="catbig" style="margin-bottom:8px;${st.cats[k]?'':'opacity:.45'}" data-a="cat" data-v="${k}"><span class="ic">${ic(c.i)}</span><div style="flex:1"><h3 style="font-size:20px">${c.n}</h3><p>${c.d}</p></div><span class="tg ${st.cats[k]?'on':''}" style="width:auto"><span class="sw"></span></span></button>`).join('')}
 ${st.cats.song?(DZ===true?`<p class="mut small">«5 Segundos» usa Deezer: ${D.hits.length} temazos listos, sin cargar nada.${CLIPS.length?` Y tus ${CLIPS.length} canciones.`:''}</p>`:DZ===null&&!CLIPS.length?`<p class="mut small">Comprobando si Deezer está disponible…</p>`:CLIPS.length?`<p class="mut small">«5 Segundos» usará tus ${CLIPS.length} canciones cargadas.</p>`:`<div class="card" style="margin:0 0 8px;box-shadow:inset 0 0 0 2px var(--y)"><p style="margin:0;font-weight:800">Ahora mismo no llego a Deezer, así que «5 Segundos» no saldrá. Hace falta internet y abrir El Consultorio desde su web (dentro de Claude está bloqueado).</p></div>`):''}
 <div class="lbl">Puntos</div>
 <div class="card" style="margin:0">${[['hit','Acierto','+'],['fail','Fallo','−'],['plof','¡Pulsacaso!','−'],['reb','Rebote','+'],['hum','Canción solo tarareada','+']].map(([k,l,s])=>`<div class="row" style="margin:4px 0"><span style="flex:2;font-weight:800">${l}</span><button class="ib" data-a="pt" data-v="${k}|-1">−</button><b class="d" style="flex:0 0 54px;text-align:center;font-size:26px">${s}${st.pts[k]}</b><button class="ib" data-a="pt" data-v="${k}|1">+</button></div>`).join('')}</div>
 </div><div class="bottom"><button class="btn y xl" data-a="start">${ic('play')}¡A jugar!</button></div></div>`; };

/* juego */
function sb(){ const g=G(), d=g.ph==='q'?curD():null; const pa=d?sideLabel(0):'', pb=d?sideLabel(1):'';
 const mid=g.ph==='q'?`<span>${g.di>=g.nDuels?'FINAL':'Duelo '+(g.di+1)+'/'+g.nDuels}</span><b>${g.q&&g.q.n?g.q.n+'/'+qPer():''}</b>`:`<span>Duelo</span><b>${Math.min(g.di+1,g.nDuels)}/${g.nDuels}</b>`;
 const b=g.bump; g.bump=null;
 return `<div class="sb"><div class="tm A ${b===0?'bump':''}"><span class="s">${g.score[0]}</span><span class="p">${esc(pa||'AZUL')}</span></div><div class="mid">${mid}<button class="ib" style="margin-top:4px;width:40px;height:40px" data-a="gmenu" aria-label="Menú">${ic('menu')}</button></div><div class="tm B ${b===1?'bump':''}"><span class="s">${g.score[1]}</span><span class="p">${esc(pb||'ROJO')}</span></div></div>`; }
SCR.game=()=>{ const g=G(); if(!g) return SCR.menu(); if(g.ph==='end') return endScr(); if(g.ph==='pre') return preScr(); const q=g.q; if(!q) return preScr();
 if(q.kind==='num') return numScr(); if(q.kind==='mime') return mimeScr(); return qScr(); };
const duelTxt=(g,id)=>{ const n=(g.ps[id]&&g.ps[id].duels)||0; return n+(n===1?' duelo':' duelos'); };
const ptsNum=(g,id)=>{ const v=(g.ps[id]&&g.ps[id].pts)||0; return (v>0?'+':'')+v; };
const ptsCls=(g,id)=>{ const v=(g.ps[id]&&g.ps[id].pts)||0; return v>0?'up':v<0?'dn':''; };
const ptsTxt=(g,id)=>{ const v=(g.ps[id]&&g.ps[id].pts)||0; return (v>0?'+':'')+v+' pts'; };
function preScr(){ const g=G(), nx=g.next, c=CATS[nx.cat], fin=nx.cat==='final';
 const pcol=i=>{ const sel=i?nx.b:nx.a; return `<div class="col ${TC[i]}"><h3>${TN[i]}</h3>${team(i).map(p=>`<button class="chip ${p.id===sel?'sel':''}" data-a="pickP" data-v="${i}|${p.id}"><span class="pnm">${esc(p.name)}<small>${duelTxt(g,p.id)}</small></span><span class="pp ${ptsCls(g,p.id)}">${ptsNum(g,p.id)}<small>pts</small></span></button>`).join('')}</div>`; };
 return `<div class="scr">${sb()}<div class="main">
 <div class="c" style="font-family:'Lilita One';font-size:30px;margin:4px 0">${fin?'¡RONDA FINAL!':`DUELO ${g.di+1} DE ${g.nDuels}`}</div>
 <button class="catbig" data-a="${fin?'':'cycleCat'}"><span class="ic" style="color:var(--y)">${ic(c.i)}</span><div style="flex:1"><h3>${c.n}</h3><p>${c.d}</p></div>${fin?'':`<span class="mut small" style="font-weight:800">Cambiar</span>`}</button>
 ${fin?`<div class="card c"><p style="font-size:19px;font-weight:800;margin:0">Todo el equipo puede pulsar.<br>Cada punto vale <b style="color:var(--y)">doble</b>.</p></div>`:
 `<div class="vs"><div class="p A"><small>AZUL</small><div class="n">${esc(pname(nx.a))}</div></div><div class="x">VS</div><div class="p B"><small>ROJO</small><div class="n">${esc(pname(nx.b))}</div></div></div>
 <p class="mut small c" style="margin:2px 0 8px">Propuestos los que menos han jugado. Toca otro nombre para cambiarlo. A la derecha, los puntos que ha aportado cada uno a su equipo.</p>
 <div class="cols">${pcol(0)}${pcol(1)}</div>`}
 <p class="mut small c">Que coja el móvil alguien que no juegue este duelo.</p>
 </div><div class="bottom"><button class="btn y xl" data-a="startDuel">${ic('play')}¡Al duelo!</button></div></div>`; }
function ansBox(q){ const show=S.settings.showAns||q.peek;
 return show?`<div class="ans"><small>RESPUESTA</small>${esc(q.ans)}${q.note?`<span class="note">${esc(q.note)}</span>`:''}${q.sub==='dz'?`<span class="note" style="font-size:12px">Fragmento: ${/^https:\/\//.test(q.link||'')?`<a href="${esc(q.link)}" target="_blank" rel="noopener" style="color:inherit">Deezer</a>`:'Deezer'}</span>`:''}</div>`:`<button class="ans hid" data-a="peek">${ic('eye')} Ver respuesta</button>`; }
function qBody(q){ let h='';
 const tag=q.tag?`<div class="c"><span class="cat">${ic(CATS[q.fromCat||q.cat].i)}${esc(q.tag)}</span></div>`:'';
 if(isSong(q)) h+=`<div class="eq ${q.playing?'':'off'}"><i></i><i></i><i></i><i></i><i></i></div>
  ${q.playing?`<div class="tbar"><i style="width:100%;animation:drain ${q.playing}s linear forwards"></i></div>`:''}
  <div class="qt">${q.loading?'Buscando la canción…':q.playing?'¡Sonando!':q.err?'No ha sonado. Toca Escuchar para reintentar':'¿Qué canción es?'}</div>
  <p class="c mut small" style="margin:0;font-weight:800">Título o letra: +${S.settings.pts.hit} · Solo tararearla: +${S.settings.pts.hum} · Fallo: −${S.settings.pts.fail}</p>
  <div class="row"><button class="btn sm ${q.heard||q.playing?'':'y'}" data-a="replay">${ic('play')}${q.heard?'Otra vez':'Escuchar'} ${S.settings.secs} s</button><button class="btn sm" data-a="more">${ic('plus')}Más larga (${S.settings.secs+5} s)</button></div>`;
 else { if(q.big) h+=`<div class="big">${esc(q.big)}</div>`; if(q.clues) h+=`<ol style="font-weight:800;font-size:19px;margin:0;padding-left:24px">${q.clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ol>`;
  h+=`<div class="qt">${esc(q.text)}</div>`; if(q.opts) h+=`<div class="opts">${q.opts.map((o,i)=>`<div class="opt ${(S.settings.showAns||q.peek)&&i===q.ci?'good':''}">${esc(o)}</div>`).join('')}</div>`; }
 return tag+h+ansBox(q); }
function qScr(){ const g=G(), q=g.q;
 let ctr='';
 if(q.st==='open') ctr=`<div class="press"><button class="pb A" data-a="press" data-v="0"><b>AZUL</b><span>${esc(sideLabel(0))}</span><small>pulsó primero</small></button><button class="pb B" data-a="press" data-v="1"><b>ROJO</b><span>${esc(sideLabel(1))}</span><small>pulsó primero</small></button></div>
  <div class="tools"><button class="btn ghost" data-a="nobody">Nadie lo sabe</button><button class="btn ghost" data-a="pass">${ic('skip')}Pasar</button><button class="btn ghost" data-a="ban">${ic('ban')}No mola</button>${q.kind||isSong(q)?'':`<button class="btn ghost" data-a="read" aria-label="Leer en voz alta">${ic('spk')}</button>`}</div>`;
 if(q.st==='ans') ctr=`<div style="padding:4px 12px"><div class="who ${TC[q.who]}"><div class="l">RESPONDE ${TN[q.who]}</div><div class="n">${esc(sideLabel(q.who))}</div></div></div>
  <div class="verd"><button class="btn ok" data-a="verdict" data-v="hit">${ic('check')}${isSong(q)?'TÍTULO O LETRA':'ACIERTA'}<small>+${S.settings.pts.hit*mult()}</small></button><button class="btn bad" data-a="verdict" data-v="fail">${ic('x')}FALLA<small>−${S.settings.pts.fail*mult()}</small></button>
  ${isSong(q)?`<button class="btn full" style="background:#8A5CFF;color:#fff" data-a="verdict" data-v="hum">${ic('note')}Solo la tararea (+${S.settings.pts.hum*mult()})</button>`:''}
  <button class="btn y full" data-a="verdict" data-v="plof">¡PULSACASO! · no lo sabía (−${S.settings.pts.plof*mult()})</button></div>
  <div class="tools"><button class="btn ghost" data-a="undo">${ic('undo')}Deshacer</button></div>`;
 if(q.st==='reb') ctr=`<div style="padding:4px 12px"><div class="who ${TC[q.who]}"><div class="l">REBOTE PARA ${TN[q.who]} · sin riesgo</div><div class="n">${esc(sideLabel(q.who))}</div></div></div>
  <div class="verd"><button class="btn ok" data-a="reb" data-v="hit">${ic('check')}${isSong(q)?'LA SACA':'ACIERTA'}<small>+${S.settings.pts.reb*mult()}</small></button><button class="btn" data-a="reb" data-v="fail">${ic('x')}FALLA<small>0 puntos</small></button></div>
  <div class="tools"><button class="btn ghost" data-a="undo">${ic('undo')}Deshacer</button></div>`;
 return `<div class="scr">${sb()}<div class="qwrap">${qBody(q)}</div>${ctr}</div>`; }
function numScr(){ const g=G(), q=g.q, f=q.first;
 return `<div class="scr">${sb()}<div class="qwrap"><div class="c"><span class="cat">${ic('hash')}¿Cuánto? · gana el más cercano</span></div><div class="qt">${esc(q.text)}</div>${ansBox(q)}
 <p class="c" style="font-weight:800;margin:0">Dice primero <b style="color:${f?'#FF7D8A':'#7FA2FF'}">${esc(sideLabel(f))}</b>, luego <b style="color:${f?'#7FA2FF':'#FF7D8A'}">${esc(sideLabel(1-f))}</b>.<br><span class="mut small">El segundo no puede repetir número.</span></p></div>
 <div class="press"><button class="pb A" data-a="num" data-v="0"><b>AZUL</b><span>más cerca</span><small>+${S.settings.pts.close}</small></button><button class="pb B" data-a="num" data-v="1"><b>ROJO</b><span>más cerca</span><small>+${S.settings.pts.close}</small></button></div>
 <div class="tools"><button class="btn ghost" data-a="num" data-v="0|x">¡Exacto AZUL! +${S.settings.pts.exact}</button><button class="btn ghost" data-a="num" data-v="1|x">¡Exacto ROJO! +${S.settings.pts.exact}</button></div>
 <div class="tools" style="padding-top:0"><button class="btn ghost" data-a="num" data-v="-1">Empate</button><button class="btn ghost" data-a="pass">${ic('skip')}Pasar</button><button class="btn ghost" data-a="undo">${ic('undo')}</button></div></div>`; }
function mimeScr(){ const g=G(), q=g.q, s=q.turn, nm=sideLabel(s);
 if(q.st==='hand') return `<div class="scr">${sb()}<div class="main" style="display:flex;flex-direction:column;justify-content:center;gap:14px">
  <div class="c"><span class="cat">${ic('mask')}Mímica · turno ${q.k+1} de 2</span></div>
  <div class="who ${TC[s]}"><div class="l">PÁSALE EL MÓVIL A</div><div class="n">${esc(nm)}</div></div>
  <div class="card"><p style="margin:0;font-weight:700">Tienes <b>${fmtT(S.settings.mimeSecs)}</b> para que tu equipo (${TN[s]}) adivine con mímica, sin hablar ni hacer sonidos, todas las palabras que pueda. Cada acierto +${S.settings.pts.mime}. Si una no sale, pasa.</p></div>
  ${q.k?`<p class="c mut">AZUL lleva ${q.hits[0]} · ROJO lleva ${q.hits[1]}</p>`:''}
  </div><div class="bottom"><button class="btn xl ${TC[s]}" data-a="mimeGo">${ic('play')}¡Listo, empezar!</button></div></div>`;
 const w=q.word||{w:'…',m:''}; const t=q.t;
 return `<div class="scr">${sb()}<div class="main" style="display:flex;flex-direction:column;gap:12px;justify-content:center">
  <div class="secs" id="ts">${Math.ceil(tLeft(t)/1000)}</div><div class="tbar" id="tb"><i style="width:${100*tLeft(t)/(t?t.dur*1000:1)}%"></i></div>
  <div class="word"><div class="m">${esc(w.m)}</div><div class="w">${esc(w.w)}</div>${w.fb?`<div class="fb">Prohibido: ${w.fb.map(esc).join(' · ')}</div>`:''}</div>
  <p class="c" style="font-weight:900;margin:0">${TN[s]} lleva <span style="font-family:'Lilita One';font-size:26px">${q.hits[s]}</span></p></div>
  <div class="verd"><button class="btn ok" data-a="mime" data-v="hit">${ic('check')}¡ADIVINADA!<small>+${S.settings.pts.mime}</small></button><button class="btn" data-a="mime" data-v="skip">${ic('skip')}PASAR</button></div>
  <div class="tools"><button class="btn ghost" data-a="tpause">${ic(t&&t.paused?'play':'pause')}${t&&t.paused?'Seguir':'Pausa'}</button><button class="btn ghost" data-a="mimeStop">Terminar turno</button></div></div>`; }
function endScr(){ const g=G(), w=g.winner;
 const tbl=t=>{ const rows=g.roster.filter(p=>p.team===t).map(p=>({p,s:g.ps[p.id]||{}})).sort((a,b)=>(b.s.pts||0)-(a.s.pts||0)||(b.s.hit||0)-(a.s.hit||0));
  return `<div class="card"><h3 style="color:${t?'#FF7D8A':'#7FA2FF'}">${TN[t]} · ${g.score[t]} puntos</h3><table><thead><tr><th>Jugador</th><th>Pts</th><th>Aciertos</th><th>Fallos</th><th>Pulsacasos</th></tr></thead><tbody>
  ${rows.map(({p,s},i)=>`<tr><td>${i===0&&(s.pts||0)>0?'★ ':''}${esc(p.name)}</td><td><b>${s.pts||0}</b></td><td>${(s.hit||0)}</td><td>${s.fail||0}</td><td>${s.plof||0}</td></tr>`).join('')}</tbody></table></div>`; };
 return `<div class="scr"><div class="main">
 <div class="win ${w<0?'N':TC[w]}"><div style="font-weight:900">${w<0?'¡EMPATE!':'GANA EL EQUIPO'}</div><h1>${w<0?'Nadie… o todos':TN[w]}</h1><div class="sc">${g.score[0]} – ${g.score[1]}</div><div class="small" style="font-weight:800;opacity:.9">${g.duels.length} duelos · ${g.log.length} preguntas</div></div>
 <div class="card"><h3>Premios de la noche</h3>${g.awards.map(a=>`<div class="aw"><span class="e" style="color:var(--y)">${ic(a.e)}</span><div><b>${esc(a.n)}</b>${esc(a.who)} <span class="mut small">· ${esc(a.v)}</span></div></div>`).join('')||'<p class="mut">Sin premios esta vez.</p>'}</div>
 ${tbl(0)}${tbl(1)}
 <div class="card"><h3>Duelos</h3><table><tbody>${g.duels.map((d,i)=>`<tr><td>${d.cat==='final'?'Final':i+1+'. '+CATS[d.cat].n}<br><span class="mut small">${d.a?esc(pname(d.a))+' vs '+esc(pname(d.b)):'Todos contra todos'}</span></td><td><b style="color:${d.w===0?'#7FA2FF':d.w===1?'#FF7D8A':'inherit'}">${d.sc[0]} – ${d.sc[1]}</b></td></tr>`).join('')}</tbody></table></div>
 </div><div class="bottom"><button class="btn y" data-a="card">${ic('share')}Tarjeta</button><button class="btn" data-a="rematch">${ic('shuffle')}Revancha</button><button class="btn ghost" data-a="toMenu">${ic('home')}Menú</button></div></div>`; }

SCR.songs=()=>`<div class="scr">${topBar('Canciones')}<div class="main">
 <div class="card" style="box-shadow:inset 0 0 0 2px ${DZ===true?'var(--ok)':'var(--bad)'}"><h3>Canciones de Deezer</h3>
 <p class="small" style="margin:0 0 10px">${DZ===true?`<b style="color:var(--ok)">Funcionando.</b> ${D.hits.length} temazos listos, no hace falta descargar nada. Suenan ${S.settings.secs} segundos del avance oficial de 30 s de Deezer (a veces es el estribillo). Necesita internet.`:DZ===null?'Comprobando conexión con Deezer…':'<b style="color:var(--bad)">No disponible aquí.</b> Hace falta internet y abrir El Consultorio desde su web: dentro de Claude las conexiones a Deezer están bloqueadas.'}</p>
 ${DZ===true?`<button class="btn sm" data-a="dzTest">${ic('play')}Probar una al azar</button>`:`<button class="btn sm ghost" data-a="dzRetry">Volver a comprobar</button>`}</div>
 <div class="card"><h3>Tus propios MP3 (opcional)</h3><p class="small" style="margin:0 0 10px">Si quieres, carga también los MP3 que tengas (puedes elegir muchos a la vez). En el duelo suena el principio de cada una durante ${S.settings.secs} segundos, saltando el silencio inicial. Si el archivo se llama «Artista - Título.mp3», lo reconozco solo. Se guardan en este móvil.</p>
 <label class="btn y" style="cursor:pointer">${ic('plus')}Cargar canciones<input id="up" type="file" accept="audio/*" multiple style="display:none"></label>
 ${IDB_OK?'':'<p class="small" style="color:var(--bad);font-weight:800">Este navegador no deja guardar audio: las canciones solo durarán mientras la app esté abierta.</p>'}</div>
 <div class="lbl">Duración del fragmento</div>${seg('secs',S.settings.secs,[[3,'3 s'],[5,'5 s'],[8,'8 s'],[10,'10 s']])}
 <div class="lbl">Tus canciones · ${CLIPS.length}</div>
 ${CLIPS.map(c=>`<div class="song"><button class="ib" data-a="prev" data-v="${c.id}" aria-label="Escuchar">${ic('play')}</button><div class="t">${esc(c.title)}<small>${esc(c.artist||'Artista sin poner')} · empieza en ${c.start||0} s</small></div><button class="ib" data-a="editSong" data-v="${c.id}" aria-label="Editar">${ic('gear')}</button></div>`).join('')||'<p class="mut small">No has cargado ninguna. No hace falta si Deezer funciona.</p>'}
 <div class="lbl">Canciones que pueden salir · ${D.hits.length}</div><p class="mut small">${D.hits.filter(h=>h[2]!=='xmas').slice(0,400).map(h=>esc(h[0])+' <span style="opacity:.6">('+esc(h[1])+')</span>').join(' · ')}</p>
 </div></div>`;

SCR.settings=()=>{ const st=S.settings; return `<div class="scr">${topBar('Ajustes')}<div class="main">
 <div class="card"><h3>Pulsadores</h3><p class="small" style="margin:0 0 8px">Solo funcionan pulsadores que envíen una tecla al móvil (como un teclado Bluetooth). Pruébalos aquí antes de jugar.</p>
 <div class="row"><button class="btn A sm" data-a="cal" data-v="0">AZUL: <span class="key" style="background:rgba(0,0,0,.25)">${esc(keyName(st.keys[0]))}</span></button><button class="btn B sm" data-a="cal" data-v="1">ROJO: <span class="key" style="background:rgba(0,0,0,.25)">${esc(keyName(st.keys[1]))}</span></button></div>
 ${CAL!=null?`<p style="font-weight:900;color:var(--y)" class="c">Pulsa ahora el pulsador ${TN[CAL]}…</p>`:''}<p id="keytest" class="mut small c">Pulsa un pulsador para probarlo.</p></div>
 <div class="card"><h3>Partida</h3>
 ${tg('tgSet','showAns',st.showAns,'Mostrar la respuesta al lector')}
 ${tg('tgSet','rebote',st.rebote,'Rebote para el rival tras un fallo')}
 <div class="lbl">Tiempo de mímica por turno</div>${seg('mimeSecs',st.mimeSecs,[[60,'1 min'],[90,'1 min 30'],[120,'2 min']])}
 <div class="lbl">Pantalla de resultado</div>${seg('resSecs',st.autoNext?st.resSecs:0,[[5,'5 s'],[8,'8 s'],[12,'12 s'],[0,'Hasta tocar Seguir']])}</div>
 <div class="card"><h3>Sonido y voz</h3>
 ${tg('tgSet','sfx',st.sfx,'Efectos de sonido')}${tg('tgSet','music',st.music,'Música en el menú y al final')}${tg('tgSet','tts',st.tts,'Leer preguntas en voz alta (botón)')}${tg('tgSet','autoRead',st.autoRead,'Leerlas automáticamente')}
 <div class="lbl">Volumen</div><input type="range" min="0" max="1" step=".05" value="${st.vol}" id="vol" style="width:100%"></div>
 <div class="card"><h3>Preguntas</h3><p class="small mut" style="margin:0 0 8px">${Object.keys(S.banned).length} preguntas marcadas como «No mola» · ${Object.keys(S.used).length} ya vistas en otras partidas.</p>
 <div class="row"><button class="btn sm ghost" data-a="resetBan">Recuperar las «No mola»</button><button class="btn sm ghost" data-a="resetUsed">Olvidar las vistas</button></div></div>
 </div></div>`; };
const keyName=k=>!k?'—':k.replace(/^Digit/,'').replace(/^Key/,'').replace(/^Arrow/,'Flecha ').replace('Space','Espacio').replace('Enter','Intro');

SCR.hist=()=>`<div class="scr">${topBar('Historial')}<div class="main">
 ${S.hist.map((h,i)=>`<div class="card"><div class="row"><div style="flex:3"><b class="d" style="font-size:22px;color:${h.winner===0?'#7FA2FF':h.winner===1?'#FF7D8A':'inherit'}">${h.winner<0?'Empate':'Ganó '+TN[h.winner]} · ${h.score[0]}–${h.score[1]}</b><br><span class="mut small">${new Date(h.date).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})} · ${CTXS[h.ctx]||''} · ${h.duels} duelos</span></div>
 <button class="ib" data-a="histDel" data-v="${i}" aria-label="Borrar">${ic('trash')}</button></div>
 <p class="small" style="margin:8px 0 0"><b style="color:#7FA2FF">AZUL</b>: ${h.teams[0].map(esc).join(', ')}<br><b style="color:#FF7D8A">ROJO</b>: ${h.teams[1].map(esc).join(', ')}</p>
 ${h.awards.length?`<p class="small mut" style="margin:6px 0 0">${h.awards.map(a=>`${esc(a.n)}: ${esc(a.who)}`).join(' · ')}</p>`:''}</div>`).join('')||'<p class="mut c">Todavía no hay partidas terminadas.</p>'}
 </div></div>`;

/* ───────── hojas ───────── */
function sheetHTML(){ if(!SHEET) return ''; let h='';
 if(SHEET.t==='pl'){ const p=S.players.find(x=>x.id===SHEET.id); if(!p) return '';
  h=`<h3>${esc(p.name)}</h3><div class="lbl">Equipo</div><div class="row"><button class="btn A" data-a="setTeam" data-v="0">AZUL</button><button class="btn B" data-a="setTeam" data-v="1">ROJO</button><button class="btn" data-a="setTeam" data-v="-1">Sin equipo</button></div><button class="btn ghost" style="width:100%;margin-top:8px" data-a="offPl">${p.on===false?'Vuelve a jugar hoy':'No juega hoy'}</button>
  <div class="lbl">Nombre</div><form data-f="rename"><input type="text" id="nm" value="${esc(p.name)}" maxlength="18" autocomplete="off"><div class="row" style="margin-top:10px"><button class="btn y" type="submit">Guardar</button><button class="btn ghost" type="button" data-a="delPl">${ic('trash')}Borrar</button></div></form>`; }
 if(SHEET.t==='add') h=`<h3>Añadir jugador</h3><form data-f="add"><input type="text" id="nm" placeholder="Nombre" maxlength="18" autocomplete="off"><button class="btn y" type="submit" data-v="-1" style="width:100%;margin-top:10px">${ic('plus')}Añadir (sin equipo)</button><div class="row" style="margin-top:8px"><button class="btn A" type="submit" data-v="0">Directo al AZUL</button><button class="btn B" type="submit" data-v="1">Directo al ROJO</button></div><p class="mut small" style="margin-top:10px">Añade a todos y luego pulsa «Sortear equipos» para repartirlos al azar.</p></form>`;
 if(SHEET.t==='gmenu'){ const g=G(); h=`<h3>Pausa</h3><div class="menu" style="padding:0">
  <button class="btn" data-a="undo">${ic('undo')}Deshacer la última decisión</button>
  ${g.ph==='q'?`<button class="btn" data-a="skipDuel">${ic('skip')}Terminar este duelo ya</button>`:''}
  ${tg('tgSet','showAns',S.settings.showAns,'Mostrar la respuesta')}${tg('tgSet','autoRead',S.settings.autoRead,'Leer en voz alta automáticamente')}
  <button class="btn" data-a="rank">${ic('trophy')}Clasificación de jugadores</button>
  <button class="btn" data-a="adjust">Corregir marcador</button>
  <button class="btn ghost" data-a="endNow">${ic('trophy')}Terminar la partida y ver premios</button>
  <button class="btn ghost" data-a="toMenu">${ic('home')}Salir al menú (se guarda)</button>
  <button class="btn y" data-a="closeSheet">Seguir jugando</button></div>`; }
 if(SHEET.t==='rank'){ const g=G(); const col=t=>{ const rows=g.roster.filter(p=>p.team===t).map(p=>({p,s:g.ps[p.id]||{}})).sort((a,b)=>(b.s.pts||0)-(a.s.pts||0)||(b.s.hit||0)-(a.s.hit||0));
  return `<h3 style="color:${t?'#FF7D8A':'#7FA2FF'};margin-top:10px">${TN[t]} · ${g.score[t]} puntos</h3><table><thead><tr><th>Jugador</th><th>Pts</th><th>Aciertos</th><th>Fallos</th><th>Duelos</th></tr></thead><tbody>${rows.map(({p,s})=>`<tr><td>${esc(p.name)}</td><td><b>${s.pts||0}</b></td><td>${s.hit||0}</td><td>${(s.fail||0)+(s.plof||0)}</td><td>${s.duels||0}</td></tr>`).join('')}</tbody></table>`; };
  h=`<h3>Clasificación</h3><p class="mut small" style="margin:0">Puntos que ha aportado cada jugador a su equipo. La ronda final, que es de todo el equipo, no cuenta aquí.</p>${col(0)}${col(1)}<button class="btn y" style="width:100%;margin-top:14px" data-a="closeSheet">Seguir jugando</button>`; }
 if(SHEET.t==='adjust'){ const g=G(); h=`<h3>Corregir marcador</h3><p class="mut small">Para arreglar un despiste. No cuenta para nadie en concreto.</p>${[0,1].map(i=>`<div class="row" style="margin:8px 0"><b class="d" style="flex:2;font-size:24px;color:${i?'#FF7D8A':'#7FA2FF'}">${TN[i]}</b><button class="ib" data-a="adj" data-v="${i}|-1">−</button><b class="d" style="flex:0 0 60px;text-align:center;font-size:30px">${g.score[i]}</b><button class="ib" data-a="adj" data-v="${i}|1">+</button></div>`).join('')}<button class="btn y" style="width:100%" data-a="closeSheet">Listo</button>`; }
 if(SHEET.t==='song'){ const c=CLIPS.find(x=>x.id===SHEET.id); if(!c) return '';
  h=`<h3>Editar canción</h3><form data-f="song"><div class="lbl">Título</div><input type="text" id="st" value="${esc(c.title)}"><div class="lbl">Artista</div><input type="text" id="sa" value="${esc(c.artist||'')}">
  <div class="lbl">Empieza en el segundo</div><input type="number" id="ss" min="0" max="600" value="${c.start||0}" inputmode="numeric">
  <div class="row" style="margin-top:12px"><button class="btn y" type="submit">Guardar</button><button class="btn ghost" type="button" data-a="prev" data-v="${c.id}">${ic('play')}Probar</button><button class="btn ghost" type="button" data-a="delSong">${ic('trash')}</button></div></form>`; }
 if(SHEET.t==='card') h=`<h3>Tarjeta de la partida</h3><img src="${SHEET.url}" alt="Tarjeta con el resultado" style="width:100%;border-radius:18px;margin:6px 0"><p class="mut small">También puedes mantener pulsada la imagen para guardarla.</p><div class="row"><button class="btn y" data-a="dl">${ic('share')}Guardar imagen</button><button class="btn" data-a="copyRes">${ic('copy')}Copiar texto</button></div>`;
 return `<div class="ov" data-a="ovClose"><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`; }
function openSheet(o){ SHEET=o; R(); }
function closeSheet(){ SHEET=null; R(); }

/* ───────── render ───────── */
let lastKey='';
function R(){
 const app=$('#app'); const f=SCR[S.screen]||SCR.menu; const ae=document.activeElement&&document.activeElement.id;
 const g=G(); const key=S.screen+'|'+(g&&S.screen==='game'?g.ph+'|'+g.di+'|'+(g.q?g.q.id+'|'+(g.q.st||''):''):''); const same=key===lastKey; lastKey=key;
 app.innerHTML=f()+sheetHTML(); if(same){ const sc=app.querySelector('.scr'); if(sc) sc.style.animation='none'; } document.body.classList.toggle('xmas',(G()&&S.screen==='game'?G().ctx:S.settings.ctx)==='navidad');
 snow(); if(RES&&!$('#res')) drawRes(); updMusic(); if(ae==='nm'&&$('#nm')) $('#nm').focus();
}
let snowOn=false; function snow(){ const on=document.body.classList.contains('xmas')&&!matchMedia('(prefers-reduced-motion: reduce)').matches; if(on===snowOn) return; snowOn=on; let el=$('.snow');
 if(!on){ if(el) el.remove(); return; } el=document.createElement('div'); el.className='snow'; el.innerHTML=Array.from({length:26},()=>`<i style="left:${rnd(100)}%;animation-duration:${6+rnd(8)}s;animation-delay:-${rnd(12)}s;opacity:${.3+Math.random()*.6}"></i>`).join(''); document.body.prepend(el); }
function updMusic(){ const g=S.screen==='game'&&G(); const m=S.settings.music?(g&&g.ph==='end'?'win':(S.settings.ctx==='navidad'?'xmas':(g&&g.duels[g.di]&&g.duels[g.di].cat==='final'?'final':'lobby'))):null; if(!GEST) return; AU.music(AU.A.music&&m?m:null); }

/* ───────── tarjeta ───────── */
function makeCard(){ const g=G(); const c=document.createElement('canvas'); c.width=1080; c.height=1350; const x=c.getContext('2d'); const w=g.winner;
 const gr=x.createLinearGradient(0,0,1080,1350); gr.addColorStop(0,w===1?'#C91F33':'#1B47C4'); gr.addColorStop(1,w===1?'#7A0E1C':(w===0?'#0E2A7A':'#7A0E1C')); x.fillStyle=gr; x.fillRect(0,0,1080,1350);
 x.textAlign='center'; x.fillStyle='#FFD23F'; x.font='110px "Lilita One"'; x.fillText('PULSACASO',540,170);
 x.fillStyle='#fff'; x.font='bold 46px Nunito'; x.fillText(w<0?'¡EMPATE!':'GANA EL EQUIPO',540,300);
 x.font='200px "Lilita One"'; x.fillText(w<0?'TABLAS':TN[w],540,500); x.font='150px "Lilita One"'; x.fillText(`${g.score[0]} – ${g.score[1]}`,540,680);
 x.font='bold 40px Nunito'; x.fillStyle='rgba(255,255,255,.9)'; const tl=t=>g.roster.filter(p=>p.team===t).map(p=>p.name).join(', ');
 const wrap=(s,y)=>{ const words=s.split(' '); let line='',yy=y; words.forEach(wd=>{ if(x.measureText(line+wd).width>940){ x.fillText(line,540,yy); line=''; yy+=50; } line+=wd+' '; }); x.fillText(line,540,yy); return yy; };
 let y=wrap('AZUL: '+tl(0),790); y=wrap('ROJO: '+tl(1),y+70);
 x.fillStyle='#FFD23F'; x.font='bold 44px Nunito'; (g.awards||[]).slice(0,3).forEach((a,i)=>{ x.fillText(`${a.n}: ${a.who}`,540,y+110+i*64); });
 x.fillStyle='rgba(255,255,255,.7)'; x.font='bold 34px Nunito'; x.fillText(new Date(g.created).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})+' · El Consultorio',540,1300);
 return c; }
let CARD=null;
function cardText(){ const g=G(), w=g.winner; return `PULSACASO · ${w<0?'Empate':'Gana '+TN[w]} ${g.score[0]}–${g.score[1]}\n${(g.awards||[]).map(a=>`${a.n}: ${a.who}`).join('\n')}`; }

/* ───────── acciones ───────── */
const A={};
A.introGo=()=>{ AU.ac(); AU.A.sfx=S.settings.sfx; AU.play('intro'); S.introSeen=true; S.screen='menu'; save(); R(); wake(); };
A.go=v=>{ AU.stopAll(); CAL=null; S.screen=v; save(); R(); };
A.resume=()=>{ AU.ac(); S.screen='game'; save(); R(); wake(); onShowQ(); };
A.toMenu=()=>{ SHEET=null; closeRes(true); AU.stopAll(); S.screen='menu'; save(); R(); };
A.pl=v=>openSheet({t:'pl',id:v});
A.setTeam=v=>{ const p=S.players.find(x=>x.id===SHEET.id); const t=+v; p.team=t<0?null:t; p.on=true; save(); closeSheet(); };
A.offPl=()=>{ const p=S.players.find(x=>x.id===SHEET.id); p.on=p.on===false; if(!p.on) p.team=null; save(); closeSheet(); };
A.delPl=()=>{ S.players=S.players.filter(x=>x.id!==SHEET.id); save(); closeSheet(); };
A.addPl=()=>openSheet({t:'add'});
A.drawTeams=()=>{ const pl=S.players.filter(p=>p.on!==false); if(pl.length<2){ toast('Añade al menos 2 jugadores'); return; } const ps=shuffle(pl); ps.forEach((p,i)=>{ p.team=i%2; p.on=true; }); AU.play('roll'); save(); R(); toast('¡Equipos sorteados!'); };
A.ctx=v=>{ S.settings.ctx=v; save(); R(); };
A.len=v=>{ S.settings.len=v; S.settings.nDuels=LENS[v][0]; save(); R(); };
A.qpd=v=>{ S.settings.qpd=+v; save(); R(); };
A.secs=v=>{ S.settings.secs=+v; save(); R(); };
A.resSecs=v=>{ const n=+v; S.settings.autoNext=n>0; if(n) S.settings.resSecs=n; save(); R(); };
A.mimeSecs=v=>{ S.settings.mimeSecs=+v; save(); R(); };
A.cat=v=>{ S.settings.cats[v]=S.settings.cats[v]?0:1; save(); R(); };
A.tgSet=v=>{ S.settings[v]=!S.settings[v]; applyAudio(); save(); R(); };
A.pt=v=>{ const [k,d]=v.split('|'); S.settings.pts[k]=Math.max(0,Math.min(9,S.settings.pts[k]+(+d))); save(); R(); };
A.start=()=>{ AU.ac(); if(!catList(S.settings.ctx).length){ toast('Activa al menos un reto'); return; } if(!team(0).length||!team(1).length){ toast('Hace falta gente en los dos equipos'); return; } newGame(); AU.play('duel'); wake(); };
A.pickP=v=>{ const [i,id]=v.split('|'); const g=G(); if(+i===0) g.next.a=id; else g.next.b=id; AU.play('pop'); save(); R(); };
A.cycleCat=()=>{ const g=G(); const ks=catList(g.ctx); const i=ks.indexOf(g.next.cat); g.next.cat=ks[(i+1)%ks.length]; g.plan[g.di]=g.next.cat; AU.play('pop'); save(); R(); };
A.startDuel=()=>{ AU.ac(); AU.play('duel'); startDuel(); };
A.press=v=>pressed(+v);
A.verdict=v=>verdict(v);
A.reb=v=>rebote(v);
A.nobody=()=>nobody();
A.pass=()=>passQ(false);
A.ban=()=>passQ(true);
A.read=()=>{ AU.ac(); readQ(); };
A.peek=()=>{ G().q.peek=1; R(); };
A.replay=()=>{ AU.ac(); playClip(); };
A.more=()=>{ AU.ac(); playClip(5); };
A.num=v=>{ const [s,x]=String(v).split('|'); numWin(+s,x==='x'); };
A.mimeGo=()=>mimeGo();
A.mime=v=>mimeAct(v);
A.mimeStop=()=>{ snap(); mimeEnd(); };
A.tpause=()=>{ const t=G().q.t; pauseT(!(t&&t.paused)); };
A.undo=()=>{ SHEET=null; undo(); };
A.closeRes=()=>closeRes();
A.gmenu=()=>{ const q=G().q; if(q&&q.t&&!q.t.paused) pauseT(true); AU.stopAll(); openSheet({t:'gmenu'}); };
A.closeSheet=()=>closeSheet();
A.ovClose=(v,e)=>{ if(e.target.classList.contains('ov')) closeSheet(); };
A.skipDuel=()=>{ SHEET=null; snap(); stopTimer(); endDuel(); };
A.endNow=()=>{ SHEET=null; snap(); AU.stopAll(); const g=G(); if(g.ph==='q'){ const d=curD(); d.w=d.sc[0]===d.sc[1]?-1:(d.sc[0]>d.sc[1]?0:1); } g.q=null; finish(); save(); R(); AU.play('win'); };
A.adjust=()=>openSheet({t:'adjust'});
A.rank=()=>openSheet({t:'rank'});
A.adj=v=>{ const [i,d]=v.split('|'); snap(); G().score[+i]+=+d; save(); R(); };
A.rematch=()=>{ AU.ac(); S.game=null; newGame(); AU.play('duel'); };
A.card=async()=>{ try{ await document.fonts.ready; }catch(e){} CARD=makeCard(); openSheet({t:'card',url:CARD.toDataURL('image/png')}); };
A.dl=async()=>{ if(!CARD) return; const blob=await new Promise(r=>CARD.toBlob(r,'image/png')); const name='el-consultorio-'+new Date().toISOString().slice(0,10)+'.png';
 try{ if(window.claude&&claude.use){ const d=await claude.use('downloads'); if(d){ await d.save({filename:name,data:blob}); toast('Imagen guardada'); return; } } }catch(e){}
 try{ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; a.click(); toast('Descargando…'); }catch(e){ toast('Mantén pulsada la imagen para guardarla'); } };
A.copyRes=async()=>{ try{ await navigator.clipboard.writeText(cardText()); toast('Copiado'); }catch(e){ toast('No se pudo copiar'); } };
A.cal=v=>{ CAL=+v; R(); };
A.resetBan=()=>{ S.banned={}; save(); R(); toast('Recuperadas'); };
A.resetUsed=()=>{ S.used={}; save(); R(); toast('Hecho: todo vuelve a ser nuevo'); };
A.histDel=v=>{ S.hist.splice(+v,1); save(); R(); };
A.dzRetry=()=>{ DZ=null; R(); dzCheck(); };
A.dzTest=()=>{ const h=pick(pool('hits').filter(x=>x.tag!=='xmas')); toast('Buscando «'+h.title+'»…'); dzFind(h).then(r=>AU.playUrl(r.url,S.settings.secs,ok=>{ if(!ok) toast('No ha sonado'); },()=>toast('Sonando: '+h.title+' · '+h.artist))).catch(()=>toast('No la encuentro en Deezer')); };
A.prev=v=>{ AU.ac(); const c=CLIPS.find(x=>x.id===v); if(c) AU.playClip(c,S.settings.secs,()=>{},()=>toast('Sonando '+S.settings.secs+' s')); };
A.editSong=v=>openSheet({t:'song',id:v});
A.delSong=async()=>{ const id=SHEET.id; CLIPS=CLIPS.filter(c=>c.id!==id); try{ await AU.songDel(id); }catch(e){} closeSheet(); };

/* formularios */
function onSubmit(e){ const f=e.target.closest('form'); if(!f) return; e.preventDefault(); const k=f.dataset.f;
 if(k==='rename'){ const n=($('#nm').value||'').trim(); if(n){ S.players.find(x=>x.id===SHEET.id).name=n; save(); } closeSheet(); }
 if(k==='add'){ const n=($('#nm').value||'').trim(); if(!n){ toast('Escribe un nombre'); return; } const sv=e.submitter&&e.submitter.dataset.v; const t=sv==null||sv===''?-1:+sv; S.players.push({id:'p'+uid(),name:n,team:t<0?null:t,on:true}); save(); SHEET={t:'add'}; R(); const i=$('#nm'); if(i) i.focus(); toast(t<0?`${n} añadido · falta sortear`:`${n} va al ${TN[t]}`); }
 if(k==='song'){ const c=CLIPS.find(x=>x.id===SHEET.id); c.title=$('#st').value.trim()||c.title; c.artist=$('#sa').value.trim(); c.start=Math.max(0,+$('#ss').value||0); AU.songPut(c).catch(()=>{}); closeSheet(); }
}
function matchHit(fname){ const base=fname.replace(/\.[a-z0-9]+$/i,'').replace(/^\d+[\s._-]+/,'').replace(/_/g,' '); const n=norm(base);
 const h=D.hits.map(x=>({t:x[0],a:x[1],nt:norm(x[0])})).filter(x=>x.nt.length>2&&n.includes(x.nt)).sort((a,b)=>b.nt.length-a.nt.length)[0];
 if(h) return {title:h.t,artist:h.a};
 const parts=base.split(/\s+[-–]\s+/); if(parts.length>=2) return {artist:parts[0].trim(),title:parts.slice(1).join(' - ').trim()};
 return {title:base.trim(),artist:''}; }
async function onUpload(files){ let n=0; for(const f of files){ if(!/^audio\//.test(f.type)&&!/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name)) continue; const m=matchHit(f.name);
  const c={id:uid(),title:m.title,artist:m.artist,start:0,blob:f,type:f.type}; CLIPS.push(c); n++; try{ await AU.songPut(c); }catch(e){ IDB_OK=false; } }
 toast(n?`${n} canciones cargadas`:'No he encontrado audio en esos archivos'); R(); }

/* eventos */
document.addEventListener('click',e=>{ if(!AU.mediaUnlocked()) AU.unlockMedia(); const fc=e.target.closest('button[type=submit],input,textarea,select,label'); if(fc&&fc.closest('form')){ if(!GEST){ GEST=true; updMusic(); } return; }
 const el=e.target.closest('[data-a]'); if(!el||el.tagName==='FORM') return; GEST=true; const a=el.dataset.a; if(!A[a]) return;
 if(a!=='ovClose'&&el.classList.contains('ov')) return; e.preventDefault(); AU.ac(); A[a](el.dataset.v,e); });
document.addEventListener('submit',onSubmit);
document.addEventListener('change',e=>{ if(e.target.id==='up'&&e.target.files) onUpload([...e.target.files]); });
document.addEventListener('input',e=>{ if(e.target.id==='vol'){ S.settings.vol=+e.target.value; applyAudio(); save(); } });
document.addEventListener('keydown',e=>{
 if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)) return;
 if(CAL!=null){ e.preventDefault(); const o=1-CAL; if(S.settings.keys[o]===e.code) S.settings.keys[o]=S.settings.keys[CAL]; S.settings.keys[CAL]=e.code; CAL=null; AU.play('buzz'); save(); R(); return; }
 const i=S.settings.keys.indexOf(e.code); if(i<0) return;
 if(S.screen==='settings'){ const k=$('#keytest'); if(k){ k.textContent=`¡Funciona! Ha pulsado ${TN[i]}`; k.style.color=i?'#FF7D8A':'#7FA2FF'; } AU.play('buzz'); return; }
 const g=G(); if(S.screen==='game'&&g&&g.ph==='q'&&g.q&&!g.q.kind&&g.q.st==='open'&&!RES&&!SHEET){ e.preventDefault(); pressed(i); }
});
let wl=null; async function wake(){ try{ if(navigator.wakeLock&&!wl){ wl=await navigator.wakeLock.request('screen'); wl.addEventListener('release',()=>wl=null); } }catch(e){} }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') wake(); else { const q=G()&&G().q; if(q&&q.t&&!q.t.paused) pauseT(true); } });
function applyAudio(){ AU.A.sfx=S.settings.sfx; AU.A.vol=S.settings.vol; AU.A.music=S.settings.music; AU.A.tts=S.settings.tts; }

/* ───────── arranque ───────── */
async function initDB(){
 try{ if(!(window.claude&&claude.use)) return; const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]); if(!db||!us) return; const id=await us.id(); if(!id) return;
  DB=db; DBDOC=db.doc('data/users/'+id+'/main'); const sn=await DBDOC.get(); if(sn&&sn.exists){ const d=sn.data(); if(d&&d.savedAt>(S.savedAt||0)&&d.json){ const was=S.screen; S=fix(JSON.parse(d.json)); if(was!=='intro'&&S.screen==='intro') S.screen='menu'; R(); toast('Datos recuperados'); } }
 }catch(e){ DBDOC=null; }
}
function start(hot){
 S=fix((hot&&hot.S)||lsGet(KEY)); UNDO=lsGet(KEY+'.undo')||[];
 if(S.screen==='intro'&&S.introSeen) S.screen='menu';
 if(S.screen==='game'&&!S.game) S.screen='menu';
 const q=S.game&&S.game.q; if(q&&q.t&&!q.t.paused){ q.t.rem=Math.max(1000,q.t.end-(S.savedAt||Date.now())); q.t.paused=true; }
 if(q){ q.playing=0; }
 applyAudio(); R();
 AU.songsAll().then(a=>{ a=a||[]; CLIPS=a.concat(CLIPS.filter(c=>!a.some(x=>x.id===c.id))); if(S.screen==='songs'||S.screen==='setup') R(); }).catch(()=>{ IDB_OK=false; });
 try{ indexedDB.open('pulsacaso-probe').onerror=()=>{ IDB_OK=false; }; }catch(e){ IDB_OK=false; }
 initTTS(); initDB(); dzCheck();
 try{ window.claude&&claude.hot&&claude.hot.snapshot(()=>({S})); }catch(e){}
 if('serviceWorker' in navigator&&!/claude|anthropic/.test(location.hostname)&&location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
 window.__P={get S(){return S},A,pressed,R};
}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.ready) hot.ready(d=>start(d||{})); else start(window.claude&&window.claude.hot&&window.claude.hot.data||{});
}
