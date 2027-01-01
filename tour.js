'use strict';
const q=s=>document.querySelector(s);
const main=q('main'), v=q('video'), range=q('input'), dialog=q('dialog');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const chapters=[
 [0,'Temel','İnşaat'],[2.4,'Taşıyıcı sistem','İnşaat'],[8.8,'Cam cephe','İnşaat'],
 [17.6,'Alto 32','Kule'],[22.7,'Çatı katı','32. kat'],[26.25,'Salon','32. kat'],
 [34.2,'Mutfak','32. kat'],[38.8,'Yemek alanı','32. kat'],[44.2,'Yatak odası','32. kat'],
 [52.8,'Banyo','32. kat'],[66.4,'Los Angeles','Manzara']
];
const clock=s=>[Math.floor(s/60),Math.floor(s%60)].map(n=>String(n).padStart(2,'0')).join(':');
const num=i=>String(i+1).padStart(2,'0');
const clamp=n=>Math.min(1,Math.max(0,n));
const length=70, distance=Number(range.max);
let segment=-1,desired=0,last=0,zoom=false,hold=false,drag=null,timer=null,idle=null,wait=null,queued=null;
const controls=chapters.map(([sec,name],i)=>{
 const mark=document.createElement('button'), row=document.createElement('button');
 mark.innerHTML='<span>'+name+'</span>';
 mark.setAttribute('aria-label',name);
 row.innerHTML='<span>'+num(i)+'</span>'+name+'<time>'+clock(sec)+'</time>';
 for(const button of [mark,row])button.onclick=()=>{if(dialog.open)dialog.close();seek(sec)};
 q('nav').append(mark);q('#list').append(row);
 return [mark,row];
});
function pause(){v.pause();queued=null}
function seek(sec,run=false){
 pause();desired=clamp(sec/length);scrollTo(0,Math.round(distance*desired));
 if(!v.duration){queued={sec,run};return}
 v.currentTime=Math.min(desired*v.duration,v.duration-.018);
 if(run)start()
}
function start(){
 if(v.ended||v.currentTime>v.duration-.04){desired=0;v.currentTime=0;scrollTo(0,0)}
 v.play().catch(e=>{if(e.name!=='AbortError')statusText('Oynatmak için tekrar dokun')})
}
function toggle(){v.paused?start():pause()}
function statusText(s){q('#status').textContent=s;q('#status').hidden=!s}
function buffering(){clearTimeout(wait);wait=setTimeout(()=>statusText('Video yükleniyor…'),900)}
function ready(){clearTimeout(wait);statusText('')}
v.onwaiting=buffering;v.oncanplay=v.onplaying=ready;
v.onloadedmetadata=()=>{if(queued){const pending=queued;seek(pending.sec,pending.run)}};
v.onerror=()=>{clearTimeout(wait);statusText('Video açılamadı. Sayfayı yenileyin.')};
v.onprogress=()=>{let b=v.buffered;if(b.length&&v.duration)q('#loaded').style.transform='scaleX('+b.end(b.length-1)/v.duration+')'};
v.onplay=()=>{q('#symbol').textContent='Ⅱ';q('#label').textContent='Duraklat';wake()};
v.onpause=()=>{q('#symbol').textContent='▶';q('#label').textContent='Oynat';wake()};
v.onended=()=>{desired=1;scrollTo(0,distance);q('#label').textContent='Baştan'};
q('#play').onclick=toggle;
q('#suite').onclick=()=>seek(24,true);
q('.brand').onclick=e=>{e.preventDefault();seek(0)};
q('#menu').onclick=()=>{pause();dialog.showModal()};
q('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(":hover"))dialog.close()};
q('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():main.requestFullscreen?main.requestFullscreen():v.webkitEnterFullscreen?.();
function wake(){
 clearTimeout(idle);main.classList.remove('clean');
 if(document.fullscreenElement&&!v.paused)idle=setTimeout(()=>main.classList.add('clean'),2000)
}
document.onfullscreenchange=wake;
let x=.5,y=.5;
function anchor(){main.style.setProperty('--x',x*100+'%');main.style.setProperty('--y',y*100+'%')}
function inspect(){
 pause();zoom=!zoom;x=y=.5;anchor();
 main.classList.toggle('inspect',zoom);q('#exit').hidden=!zoom;
 document.documentElement.style.overflow=zoom?'hidden':'';
 (zoom?q('#exit'):q('#zoom')).focus({preventScroll:true})
}
q('#zoom').onclick=q('#exit').onclick=inspect;
v.onpointerdown=e=>{if(zoom){v.setPointerCapture(e.pointerId);drag=[x,y,e.clientX,e.clientY]}};
v.onlostpointercapture=()=>drag=null;
onpointermove=e=>{
 if(document.fullscreenElement)wake();
 if(zoom&&drag){x=clamp(drag[0]+(drag[2]-e.clientX)/innerWidth);y=clamp(drag[1]+(drag[3]-e.clientY)/v.clientHeight);anchor()}
};
onpointerdown=e=>{
 if(zoom||dialog.open||e.target.closest('button,input,a')||!e.isPrimary)return;
 wake();pause();timer=setTimeout(()=>{hold=true;start()},280)
};
onpointerup=onpointercancel=()=>{clearTimeout(timer);if(hold)pause();hold=false};
onblur=()=>{clearTimeout(timer);hold=false;pause()};
onwheel=()=>{if(!dialog.open)pause()};
onkeydown=e=>{
 if(dialog.open)return;
 if(zoom){if(e.key==='Escape')inspect();return}
 if(e.target===range)return;
 if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();toggle()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(chapters[Math.min(chapters.length-1,Math.max(0,segment+(e.key==='ArrowRight'?1:-1)))][0])}
 if(['ArrowDown','ArrowUp','Home','End','PageUp','PageDown'].includes(e.key))pause()
};
range.oninput=()=>seek(length*Number(range.value)/distance);
function draw(n){
 const sec=n*length,i=chapters.findLastIndex(([s])=>s<=sec+.003);
 if(segment!==i){
   segment=i;
   const item=chapters[i];
   q('h1').textContent=item[1];q('#num').textContent=num(i);q('#kind').textContent=item[2];
   controls.forEach((pair,j)=>pair.forEach(b=>{b.classList.toggle('active',i===j);b.setAttribute('aria-current',String(i===j))}));
   if(!reduced)q('article').animate([{opacity:.52,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
 }
 q('#progress').style.transform='scaleX('+n+')';
 range.value=Math.round(n*distance);range.setAttribute('aria-valuetext',clock(sec));
 q('.row time').textContent=clock(sec)+'  /  01:10';if(n<.999&&v.paused)q('#label').textContent='Oynat';
}
let previous=-1;
function update(now){
 requestAnimationFrame(update);
 const dt=Math.min(70,now-last);last=now;
 if(!v.duration||switching||zoom||dialog.open)return;
 let n=clamp(scrollY/distance);
 if(!v.paused){n=clamp(v.currentTime/v.duration);scrollTo(0,Math.round(n*distance));desired=n}
 else{
  desired+=(n-desired)*(reduced?1:1-Math.exp(-dt/108));
  if(Math.abs(n-desired)<.00018)desired=n;
  const target=Math.min(v.duration-.018,desired*v.duration);
  if(!v.seeking&&Math.abs(v.currentTime-target)>.0085)v.currentTime=target;
  n=desired
 }
 if(Math.abs(previous-n)>.000001){draw(n);previous=n}
}
draw(0);
const basic=matchMedia('(max-width: 700px)').matches?'mobile.mp4':'tour.mp4';
const quality=q('#quality');
let hls=null,switching=false;
function selectStream(high){
 if(switching)return;
 const resume=!v.paused,at=v.currentTime||0;
 switching=true;
 pause();
 if(hls){hls.destroy();hls=null}
 v.onloadedmetadata=()=>{
    v.currentTime=Math.min(at,v.duration-.02);
    quality.textContent=high?'4K':basic==='mobile.mp4'?'720p':'HD';
    quality.setAttribute('aria-pressed',String(high));
    switching=false;
    if(resume)start();
 };
 if(high){
   if(window.Hls&&Hls.isSupported()){
     hls=new Hls({maxBufferLength:9,maxMaxBufferLength:12,backBufferLength:10,startPosition:at});
     hls.on(Hls.Events.ERROR,(_,err)=>{if(err.fatal){switching=false;selectStream(false)}});
     hls.loadSource('uhd/stream.m3u8');
     hls.attachMedia(v)
   }else v.src='uhd/stream.m3u8';
 }else v.src=basic
}
if(window.ALTO_VIDEO){
 quality.textContent='4K';quality.disabled=true;
 v.src=window.ALTO_VIDEO
}else{
 quality.textContent=basic==='mobile.mp4'?'720p':'HD';
 quality.onclick=()=>selectStream(quality.getAttribute('aria-pressed')!=='true');
 quality.hidden=location.protocol==='file:'||!(v.canPlayType('application/vnd.apple.mpegurl')||(window.Hls&&Hls.isSupported()));
 v.src=basic
}
requestAnimationFrame(update);

const anchors={daire:24,salon:29.3,mutfak:35.8,yatak:48.2,banyo:55.65,manzara:69.6};
function openAnchor(){const key=location.hash.slice(1);if(Object.hasOwn(anchors,key))seek(anchors[key])}
window.addEventListener('hashchange',openAnchor);
openAnchor();
