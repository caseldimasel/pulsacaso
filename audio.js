/* PULSACASO — Sonido original sintetizado (Web Audio), música de fondo, melodías, voz y canciones propias */
(function(){
let ctx=null, master=null, sfxG=null, musG=null, melG=null;
const A = { vol:.8, sfx:true, music:true, vib:true, tts:true, rate:1.05 };
function ac(){
 if(!ctx){
  try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
  const C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
  ctx=new C(); master=ctx.createGain(); master.connect(ctx.destination);
  sfxG=ctx.createGain(); sfxG.connect(master); musG=ctx.createGain(); musG.gain.value=.22; musG.connect(master); melG=ctx.createGain(); melG.gain.value=.9; melG.connect(master);
 }
 if(ctx.state==='suspended') ctx.resume().catch(()=>{});
 master.gain.value=A.vol; return ctx;
}
const NOTE={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
function hz(n){ if(typeof n==='number') return n; const m=/^([A-G][#b]?)(-?\d)$/.exec(n); if(!m) return 440; return 440*Math.pow(2,(NOTE[m[1]]+(+m[2]+1)*12-69)/12); }
function tone(f,t0,dur,{type='square',vol=.2,slide=0,dest=sfxG,att=.005,rel=.08}={}){
 const c=ctx,o=c.createOscillator(),g=c.createGain();
 o.type=type; o.frequency.setValueAtTime(hz(f),t0); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,hz(f)*slide),t0+dur);
 g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+att); g.gain.setValueAtTime(vol,t0+Math.max(att,dur-rel)); g.gain.linearRampToValueAtTime(0,t0+dur);
 o.connect(g); g.connect(dest); o.start(t0); o.stop(t0+dur+.02); return o;
}
function noise(t0,dur,{vol=.3,f=800,q=1,type='lowpass',dest=sfxG,slide=0}={}){
 const c=ctx,len=Math.ceil(c.sampleRate*dur),b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
 const s=c.createBufferSource(); s.buffer=b; const fl=c.createBiquadFilter(); fl.type=type; fl.frequency.setValueAtTime(f,t0); if(slide) fl.frequency.exponentialRampToValueAtTime(f*slide,t0+dur); fl.Q.value=q;
 const g=c.createGain(); g.gain.value=vol; s.connect(fl); fl.connect(g); g.connect(dest); s.start(t0);
}
const SFX={
 intro(t){ // fanfarria + caída «plof»
  [['C5',0],['E5',.09],['G5',.18],['C6',.27]].forEach(([n,d])=>tone(n,t+d,.16,{type:'square',vol:.13}));
  tone('C6',t+.36,.5,{type:'triangle',vol:.18,slide:.18}); noise(t+.82,.35,{vol:.7,f:500,slide:.2}); tone(90,t+.82,.3,{type:'sine',vol:.5,slide:.5});
  [['G4',1.1],['C5',1.2],['E5',1.3],['G5',1.4]].forEach(([n,d])=>tone(n,t+d,.3,{type:'triangle',vol:.12}));
 },
 plof(t){ // silbato que cae + golpe blando
  tone(1400,t,.55,{type:'sine',vol:.25,slide:.15}); noise(t+.5,.3,{vol:.9,f:420,slide:.25}); tone(110,t+.5,.25,{type:'sine',vol:.6,slide:.4});
  tone('E4',t+.85,.12,{type:'square',vol:.1}); tone('C4',t+.98,.25,{type:'square',vol:.1});
 },
 buzz(t){ tone(880,t,.08,{type:'square',vol:.18}); tone(1320,t+.07,.16,{type:'square',vol:.16}); },
 ok(t){ [['C5',0],['E5',.08],['G5',.16],['C6',.24]].forEach(([n,d])=>tone(n,t+d,.22,{type:'triangle',vol:.2})); tone('E6',t+.32,.35,{type:'sine',vol:.12}); },
 fail(t){ [['G3',0,.25],['F#3',.25,.25],['F3',.5,.25],['E3',.75,.7]].forEach(([n,d,l])=>tone(n,t+d,l,{type:'sawtooth',vol:.12,slide:d>.7?.85:1})); },
 steal(t){ noise(t,.35,{vol:.35,f:400,type:'bandpass',q:3,slide:8}); tone('A5',t+.25,.12,{type:'square',vol:.12}); tone('D6',t+.36,.2,{type:'square',vol:.12}); },
 tick(t){ tone(1000,t,.04,{type:'square',vol:.08}); },
 tock(t){ tone(700,t,.05,{type:'square',vol:.1}); },
 timeup(t){ tone(220,t,.6,{type:'sawtooth',vol:.2}); tone(233,t,.6,{type:'sawtooth',vol:.15}); },
 joker(t){ for(let i=0;i<6;i++) tone(1200+i*220,t+i*.045,.12,{type:'sine',vol:.12}); },
 duel(t){ tone('C3',t,.18,{type:'sawtooth',vol:.15}); tone('C3',t+.2,.18,{type:'sawtooth',vol:.15}); tone('G3',t+.4,.5,{type:'sawtooth',vol:.18}); noise(t,.12,{vol:.5,f:200}); noise(t+.2,.12,{vol:.5,f:200}); noise(t+.4,.3,{vol:.6,f:200}); },
 go(t){ tone('C6',t,.25,{type:'square',vol:.18}); noise(t,.15,{vol:.4,f:3000,type:'highpass'}); },
 win(t){ const s=[['C5',0,.15],['C5',.16,.15],['C5',.32,.15],['C5',.5,.4],['Ab4',.9,.4],['Bb4',1.3,.4],['C5',1.7,.2],['Bb4',1.92,.15],['C5',2.1,.9]];
  s.forEach(([n,d,l])=>{tone(n,t+d,l,{type:'square',vol:.13}); tone(hz(n)/2,t+d,l,{type:'triangle',vol:.15});}); },
 roll(t){ for(let i=0;i<22;i++) noise(t+i*.05,.05,{vol:.25+i*.01,f:1200,type:'bandpass',q:.7}); },
 spin(t){ for(let i=0;i<14;i++) tone(600+(i%2)*200,t+i*.07+i*i*.004,.04,{type:'square',vol:.07}); },
 pop(t){ tone(500,t,.08,{type:'sine',vol:.2,slide:2}); },
 whoosh(t){ noise(t,.3,{vol:.3,f:300,type:'bandpass',q:2,slide:6}); },
 fake(t){ tone(300,t,.12,{type:'square',vol:.12}); },
 drum(t){ tone(60,t,.2,{type:'sine',vol:.5,slide:.5}); }
};
function play(name){ if(!A.sfx) return; const c=ac(); if(!c) return; try{ SFX[name]&&SFX[name](c.currentTime+.01); }catch(e){} }
function vib(p){ if(A.vib&&navigator.vibrate) try{navigator.vibrate(p)}catch(e){} }

/* ── música de fondo original (bucle generativo) ── */
let musTimer=null, musStep=0, musMode=null, musNext=0;
const PROG={
 lobby:{bpm:112,ch:[['C3','E4','G4','B4'],['A2','C4','E4','G4'],['F2','A3','C4','E4'],['G2','B3','D4','F4']],lead:'triangle'},
 final:{bpm:124,ch:[['A2','C4','E4'],['F2','A3','C4'],['D2','F3','A3'],['E2','G#3','B3']],lead:'sawtooth'},
 xmas:{bpm:118,ch:[['G2','B3','D4'],['E2','G3','B3'],['C3','E4','G4'],['D3','F#4','A4']],lead:'triangle'},
 win:{bpm:132,ch:[['C3','E4','G4'],['F2','A3','C4'],['G2','B3','D4'],['C3','E4','G4']],lead:'square'}
};
function musicTick(){
 if(!musMode||!A.music) return; const c=ac(); if(!c) return; const P=PROG[musMode]; const beat=60/P.bpm;
 while(musNext<c.currentTime+.4){
  const bar=Math.floor(musStep/8)%P.ch.length, st=musStep%8, ch=P.ch[bar], t=musNext;
  if(st===0||st===4) tone(hz(ch[0]),t,beat*1.6,{type:'triangle',vol:.35,dest:musG});
  if(st%2===1) tone(hz(ch[1+((st>>1)%(ch.length-1))]),t,beat*.45,{type:P.lead,vol:.12,dest:musG});
  if(st%2===0) noise(t,.04,{vol:.12,f:6000,type:'highpass',dest:musG});
  if(st===2||st===6) noise(t,.09,{vol:.25,f:1800,type:'bandpass',dest:musG});
  if(st===0) tone(55,t,.15,{type:'sine',vol:.5,slide:.5,dest:musG});
  musStep++; musNext+=beat/2;
 }
}
function music(mode){
 if(mode===musMode) return; musMode=mode; clearInterval(musTimer); musTimer=null;
 if(!mode||!A.music) return; const c=ac(); if(!c) return; musNext=c.currentTime+.1; musStep=0; musTimer=setInterval(musicTick,120);
}
function musicDuck(on){ if(musG&&ctx) musG.gain.setTargetAtTime(on?0:.22,ctx.currentTime,.1); }

/* ── melodías de dominio público ── */
let melStop=null;
function playMelody(m,secs=3,onEnd){
 stopAll(); const c=ac(); if(!c){onEnd&&onEnd();return 0;}
 musicDuck(true);
 const beat=60/m[2], notes=m[3].split(/\s+/).map(s=>{const [n,d]=s.split(':');return [n,parseFloat(d)];});
 let t=c.currentTime+.05, t0=t, oscs=[];
 for(const [n,d] of notes){ if(t-t0>=secs) break; const dur=Math.min(d*beat,secs-(t-t0));
  oscs.push(tone(n,t,dur*.92,{type:'triangle',vol:.32,dest:melG,rel:.05})); oscs.push(tone(hz(n)*2,t,dur*.9,{type:'sine',vol:.06,dest:melG})); t+=d*beat; }
 const total=Math.min(secs,t-t0);
 const to=setTimeout(()=>{musicDuck(false);melStop=null;onEnd&&onEnd();},total*1000+100);
 melStop=()=>{clearTimeout(to);oscs.forEach(o=>{try{o.stop()}catch(e){}});musicDuck(false);melStop=null;};
 return total;
}
/* ── audios propios (IndexedDB) ── */
const DBN='pulsacaso-audio'; let dbp=null;
function idb(){ if(dbp) return dbp; dbp=new Promise((res,rej)=>{ try{ const r=indexedDB.open(DBN,1); r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error);}catch(e){rej(e)} }); return dbp; }
async function songsAll(){ try{ const d=await idb(); return await new Promise((res,rej)=>{const q=d.transaction('songs').objectStore('songs').getAll(); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>rej(q.error);}); }catch(e){ return []; } }
async function songPut(s){ const d=await idb(); return new Promise((res,rej)=>{const tx=d.transaction('songs','readwrite'); tx.objectStore('songs').put(s); tx.oncomplete=res; tx.onerror=()=>rej(tx.error);}); }
async function songDel(id){ const d=await idb(); return new Promise((res)=>{const tx=d.transaction('songs','readwrite'); tx.objectStore('songs').delete(id); tx.oncomplete=res; tx.onerror=res;}); }
let curAudio=null;
/* fragmento: se decodifica una vez, se salta el silencio inicial y se guarda un trozo de 16 s */
const XC=new Map();
async function excerpt(song){
 const key=song.id+'|'+(song.start||0); if(XC.has(key)) return XC.get(key);
 const c=ac(); if(!c) throw new Error('noctx');
 const ab=await song.blob.arrayBuffer();
 const buf=await new Promise((res,rej)=>{ try{ const p=c.decodeAudioData(ab,res,rej); if(p&&p.then) p.then(res,rej); }catch(e){ rej(e); } });
 const sr=buf.sampleRate; let st=Math.floor((song.start||0)*sr);
 if(!song.start){ const d=buf.getChannelData(0), lim=Math.min(d.length,sr*20); let i=0; while(i<lim&&Math.abs(d[i])<0.015) i++; if(i<lim) st=Math.max(0,i-Math.floor(sr*.03)); }
 st=Math.min(st,Math.max(0,buf.length-sr));
 const len=Math.max(1,Math.min(buf.length-st,sr*16)); const out=c.createBuffer(buf.numberOfChannels,len,sr);
 for(let ch=0;ch<buf.numberOfChannels;ch++) out.getChannelData(ch).set(buf.getChannelData(ch).subarray(st,st+len));
 if(XC.size>10) XC.delete(XC.keys().next().value); XC.set(key,out); return out;
}
function preload(song){ return excerpt(song).catch(()=>null); }
function playClip(song,secs=5,onEnd,onStart){
 stopAll(); musicDuck(true); let done=false, src=null, to=null, el=null, url=null;
 const fin=()=>{ if(done) return; done=true; clearTimeout(to); try{ src&&src.stop(); }catch(e){} try{ el&&el.pause(); }catch(e){} if(url) URL.revokeObjectURL(url); curAudio=null; musicDuck(false); if(melStop===fin) melStop=null; onEnd&&onEnd(); };
 melStop=fin;
 excerpt(song).then(buf=>{ if(done) return; const c=ac(); src=c.createBufferSource(); src.buffer=buf; const g=c.createGain(); const t=c.currentTime+.02;
  g.gain.setValueAtTime(1,t); g.gain.setValueAtTime(1,t+Math.max(.1,secs-.2)); g.gain.linearRampToValueAtTime(0,t+secs); src.connect(g); g.connect(master); src.start(t); onStart&&onStart(); to=setTimeout(fin,secs*1000+60); })
 .catch(()=>{ if(done) return; /* plan B: reproductor normal del navegador */
  url=URL.createObjectURL(song.blob); el=new Audio(url); curAudio=el;
  el.addEventListener('loadedmetadata',()=>{ try{ el.currentTime=song.start||0; }catch(e){} },{once:true});
  el.play().then(()=>{ onStart&&onStart(); to=setTimeout(fin,secs*1000); }).catch(()=>fin()); });
 return secs;
}

/* avances oficiales por URL (Deezer): un único reproductor que se desbloquea con el primer toque */
let PA=null;
const SILENT='data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAGAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
function pa(){ if(!PA){ PA=new Audio(); PA.preload='auto'; } return PA; }
function unlockMedia(){ try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
 const a=pa(); if(a.__u||a.__try) return; a.__try=1;
 try{ a.src=SILENT; a.volume=0; const p=a.play(); if(p&&p.then) p.then(()=>{ a.__u=1; a.__try=0; a.volume=1; },()=>{ a.__try=0; a.volume=1; }); else { a.__u=1; a.__try=0; } }catch(e){ a.__try=0; } }
const mediaUnlocked=()=>!!(PA&&PA.__u);
function playUrl(url,secs=5,onEnd,onStart){
 stopAll(); musicDuck(true); const a=pa(); let done=false, started=false, to=null, lt=null;
 const fin=()=>{ if(done) return; done=true; clearTimeout(to); clearTimeout(lt); try{ a.pause(); }catch(e){} a.onplaying=null; a.onerror=null; musicDuck(false); if(melStop===fin) melStop=null; onEnd&&onEnd(started); };
 melStop=fin;
 a.onerror=()=>fin();
 a.onplaying=()=>{ if(started||done) return; started=true; clearTimeout(lt); onStart&&onStart(); to=setTimeout(fin,secs*1000); };
 try{ a.src=url; a.volume=Math.min(1,A.vol+.2); const p=a.play(); if(p&&p.catch) p.catch(()=>fin()); }catch(e){ fin(); }
 lt=setTimeout(()=>{ if(!started) fin(); },12000);
 return secs;
}
function stopAll(){ if(melStop) melStop(); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }

/* ── lectura en voz alta ── */
let voice=null;
function pickVoice(){ try{ const v=speechSynthesis.getVoices(); voice=v.find(x=>/^es[-_]ES/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null; }catch(e){} }
if(window.speechSynthesis){ pickVoice(); try{ speechSynthesis.onvoiceschanged=pickVoice; }catch(e){} }
function say(text,onEnd){
 if(!A.tts||!window.speechSynthesis||!window.SpeechSynthesisUtterance){ onEnd&&onEnd(false); return false; }
 try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text.replace(/[«»]/g,'')); u.lang='es-ES'; if(voice) u.voice=voice; u.rate=A.rate; u.pitch=1.05;
  let fired=false; const f=()=>{ if(!fired){fired=true;onEnd&&onEnd(true);} };
  u.onend=f; u.onerror=f; speechSynthesis.speak(u); setTimeout(f, 1500+text.length*95); return true; }catch(e){ onEnd&&onEnd(false); return false; }
}
const canSpeak=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
window.PAUDIO={A,ac,play,vib,music,musicDuck,playMelody,playClip,preload,playUrl,unlockMedia,mediaUnlocked,stopAll,say,canSpeak,songsAll,songPut,songDel};
})();
