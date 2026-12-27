const $=id=>document.getElementById(id);
let done=[];try{done=JSON.parse(localStorage.getItem('bf2-done')||'[]')}catch(e){}
let opened=[];try{opened=JSON.parse(localStorage.getItem('bf2-open')||'[]')}catch(e){}
const welcome=$('welcome');
let welcomeSeen=false;try{welcomeSeen=localStorage.getItem('bf2-welcome-seen')==='1'}catch(e){}
if(!welcomeSeen)welcome.classList.add('on');
function dismissWelcome(){welcome.classList.remove('on');try{localStorage.setItem('bf2-welcome-seen','1')}catch(e){}}
function openCamera(){dismissWelcome();location.href='camera.html'}
$('welcome-camera').onclick=dismissWelcome;
$('welcome-explore').onclick=dismissWelcome;
$('take-photo').onclick=openCamera;
let curK=null,pend=null,left=false;
function unlock(k){ // 按過 AR 鏡頭，而且離開後又回到遊戲頁面，才解鎖「領取花蜜」
 if(!opened.includes(k)){opened.push(k);try{localStorage.setItem('bf2-open',JSON.stringify(opened))}catch(x){}}
 try{localStorage.removeItem('bf2-pend')}catch(x){}pend=null;left=false;
 if(curK===k&&$('claim')){$('claim').disabled=false;$('claim').textContent='我完成了，領取花蜜';toast('可以領取花蜜了')}
}
document.addEventListener('visibilitychange',()=>{if(!pend)return;if(document.hidden)left=true;else if(left)unlock(pend)});
const save=()=>{try{localStorage.setItem('bf2-done',JSON.stringify(done))}catch(e){}};
const key=(z,i)=>z.id+':'+i,total=ZONES.reduce((n,z)=>n+z.tasks.length,0);
const cnt=z=>z.tasks.filter((t,i)=>done.includes(key(z,i))).length;
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',1800)}
function closeSheet(){$('sheet').classList.remove('on')}
$('sheet').onclick=e=>{if(e.target.id=='sheet')closeSheet()};
function render(){
 const m=$('map');m.querySelectorAll('.zone').forEach(e=>e.remove());
 ZONES.forEach(z=>{const c=cnt(z),all=c==z.tasks.length,b=document.createElement('button');
  b.className='zone'+(all?' done':'');b.style.left=z.x+'%';b.style.top=z.y+'%';
  b.innerHTML='<span class="ring">'+(all?'✓':z.num)+'</span><span class="lab">'+z.name+' '+c+'/'+z.tasks.length+'</span>';
  b.onclick=()=>openZone(z);m.appendChild(b)});
 $('nc').textContent=done.length;$('pb').style.width=done.length/total*100+'%';
 $('v-rec').innerHTML='<div class="rec"><b>花蜜探索者</b><div class="big">'+done.length+' / '+total+'</div><small>已完成任務</small><div class="bar"><i style="width:'+done.length/total*100+'%"></i></div>花蜜：<b class="acc">'+done.length+' 滴</b></div>'
  +ZONES.map(z=>'<div class="rec"><b>'+z.name+'</b> <small>'+cnt(z)+' / '+z.tasks.length+'</small>'+(z.onePlace?'<div>'+z.onePlace+'</div>':'')+z.tasks.map((t,i)=>'<div class="kbi">'+(done.includes(key(z,i))?'✓ ':'□ ')+((z.onePlace?t.title:t.tip)||'任務 '+(i+1))+'</div>').join('')+'</div>').join('')
  +(done.length==total?'<div class="rec" style="text-align:center"><b>全部任務完成，謝謝你一起探索牧場！</b></div>':'')
  +'<button class="sec" onclick="if(confirm(\'確定要重新開始嗎？\')){done=[];opened=[];save();try{localStorage.removeItem(\'bf2-open\');localStorage.removeItem(\'bf2-welcome-seen\');localStorage.removeItem(\'bf2-pend\')}catch(x){}render();show(\'map\')}">重新開始</button>';
}
function show(v){$('v-map').style.display=v=='map'?'':'none';$('v-rec').style.display=v=='rec'?'':'none';$('n1').className=v=='map'?'on':'';$('n2').className=v=='rec'?'on':''}
$('n1').onclick=()=>show('map');$('n2').onclick=()=>show('rec');
// ===== 紀念合照：用手機內建相機拍，縮小後存進相簿 =====
const poseBox=t=>t.pose||t.poseTitle?'<hr><h2>'+(t.poseTitle||'留下一張紀念合照吧')+'</h2>'+(t.pose?'<p>'+t.pose+'</p>':'')+'<label class="pri btn">開啟相機拍照<input type="file" id="pose-file" accept="image/*" capture="user" hidden></label><div id="pose-out"></div>':'';
async function savePhoto(file){
 const u=URL.createObjectURL(file),im=new Image();im.src=u;await im.decode();
 const r=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');
 c.width=im.naturalWidth*r;c.height=im.naturalHeight*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
 const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9)),buf=await blob.arrayBuffer();
 const d=await new Promise((ok,no)=>{const q=indexedDB.open('bf2-album',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos',{autoIncrement:true});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
 await new Promise((ok,no)=>{const x=d.transaction('photos','readwrite');x.objectStore('photos').add({buf});x.oncomplete=ok;x.onerror=x.onabort=()=>no(x.error)});d.close();
 return blob;
}
function bindPose(){
 const f=$('pose-file');if(!f)return;
 f.onchange=async()=>{const file=f.files[0],out=$('pose-out');if(!file)return;out.textContent='儲存中…';
  try{const blob=await savePhoto(file);out.innerHTML='<img class="hintimg" style="margin-top:10px"><p>✓ 已存到相簿</p>';out.querySelector('img').src=URL.createObjectURL(blob)}
  catch(e){out.textContent='照片儲存失敗，請再試一次'}
  f.value='';};
}
// ===== 領花蜜動畫：水滴彈出、金色光點散開，再飛向右上角計數 =====
function nectarFx(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const add=(css,html)=>{const e=document.createElement('div');e.style.cssText='position:fixed;left:50%;top:45%;pointer-events:none;z-index:12;'+css;e.innerHTML=html||'';document.body.appendChild(e);return e};
 for(let i=0;i<14;i++){
  const a=i/14*Math.PI*2,p=add('width:10px;height:10px;margin:-5px;border-radius:50%;background:#f2b521');
  p.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*130+'px,'+Math.sin(a)*130+'px) scale(.2)',opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'}).onfinish=()=>p.remove();
 }
 const d=add('width:90px;height:120px;margin:-60px 0 0 -45px','<svg viewBox="0 0 30 40" width="90" height="120"><path d="M15 2C15 2 3 18 3 27a12 12 0 0 0 24 0C27 18 15 2 15 2Z" fill="#f2b521" stroke="#b9770e" stroke-width="1.5"/><ellipse cx="10" cy="27" rx="2.5" ry="5" fill="#fff" opacity=".7"/></svg>');
 const r=$('nc').getBoundingClientRect(),dx=r.left+r.width/2-innerWidth*.5,dy=Math.max(r.top+r.height/2,20)-innerHeight*.45;
 d.animate([{transform:'scale(0)'},{transform:'scale(1.25)',offset:.25},{transform:'scale(1)',offset:.4},{transform:'scale(1)',offset:.65},{transform:'translate('+dx+'px,'+dy+'px) scale(.15)'}],{duration:1500,easing:'ease-in-out',fill:'forwards'})
  .onfinish=()=>{d.remove();$('nc').style.display='inline-block';$('nc').animate([{transform:'scale(1)'},{transform:'scale(2)'},{transform:'scale(1)'}],{duration:400})};
}
function openZone(z){
 $('sheet').classList.add('on');
 if(z.tasks.length==1)return openTask(z,0);
 $('panel').innerHTML='<h2>'+z.name+'</h2><p class="lead">'+(z.lead||'這裡有 '+z.tasks.length+' 個地方可以找，選一個吧！')+'</p>'
  +z.tasks.map((t,i)=>'<button class="trow" data-i="'+i+'"><img src="'+t.img+'"><div><b>'+(t.title||'任務 '+(i+1))+'</b><br><small>'+(t.sub||t.tip||'')+'</small></div><span>'+(done.includes(key(z,i))?'✓':'›')+'</span></button>').join('')
  +'<button class="sec" id="cl">關閉</button>';
 $('panel').querySelectorAll('.trow').forEach(b=>b.onclick=()=>openTask(z,+b.dataset.i));$('cl').onclick=closeSheet;
}
function openTask(z,i){
 const t=z.tasks[i],k=key(z,i),ok=done.includes(k),p=$('panel');
 p.innerHTML='<h2>'+(z.onePlace?t.title:z.name)+'</h2><p class="lead">來找找這個地方吧！</p><img class="hintimg" src="'+t.img+'">'+(t.tip?'<p>'+t.tip+'</p>':'')
  +(ok?'<p>✓ 這個任務已完成</p>'+poseBox(t):(t.before?'<p><b>'+t.before+'</b></p>':'')+'<a class="pri btn" id="lens" href="'+(t.lens||'#')+'"'+(/^https?:/.test(t.lens||'')?' target="_blank" rel="noopener"':'')+'>開啟 AR 鏡頭</a>'+(t.lens?'':'<small>（尚未設定 Lens 網址，請到 zones.js 填入）</small>')
  +'<hr><b>AR體驗結束後，回來按下面的按鈕</b>'+(t.photo?'<label class="chk"><input type="checkbox" id="pc"> '+t.photo+'（我拍好了）</label>':'')
  +'<button class="pri" id="claim"'+(opened.includes(k)?'':' disabled')+'>'+(opened.includes(k)?'我完成了，領取花蜜':'先開啟 AR 鏡頭，才能領取花蜜')+'</button>')
  +'<button class="sec" id="bk">'+(z.tasks.length>1?'返回':'關閉')+'</button>';
 $('bk').onclick=()=>z.tasks.length>1?openZone(z):closeSheet();
 curK=k;
 bindPose();
 if($('lens'))$('lens').onclick=e=>{
  if(!t.lens){e.preventDefault();return unlock(k)} // 還沒設定 Lens 網址時，直接解鎖方便測試
  if(!opened.includes(k)){pend=k;left=false;try{localStorage.setItem('bf2-pend',k)}catch(x){}$('claim').textContent='玩完 AR 後，回到這個畫面就能領取花蜜'}};
 if($('claim'))$('claim').onclick=()=>{
  if(!opened.includes(k))return toast('請先開啟AR鏡頭');
  if($('pc')&&!$('pc').checked)return toast('先完成合照任務喔～');
  done.push(k);save();render();nectarFx();
  p.innerHTML='<div style="text-align:center;padding:18px 0"><h2>領到 1 滴花蜜</h2><small>已完成 '+done.length+' / '+total+' 個任務</small></div>'+poseBox(t)+'<button class="sec" id="ok">繼續探索</button>';
  bindPose();
  $('ok').onclick=()=>cnt(z)<z.tasks.length&&z.tasks.length>1?openZone(z):closeSheet();
 };
}
if(/edit/.test(location.search))$('map').addEventListener('click',e=>{const r=$('map').getBoundingClientRect();toast('x:'+Math.round((e.clientX-r.left)/r.width*100)+'  y:'+Math.round((e.clientY-r.top)/r.height*100))});
// 地圖可上下左右拖曳（手機直接滑；電腦用滑鼠拖曳），並一開始就捲到有探索圈的中間
(()=>{const w=document.querySelector('.mapwrap'),im=document.querySelector('#map img');let d=null;
 const mid=()=>{w.scrollLeft=(w.scrollWidth-w.clientWidth)*.5;w.scrollTop=(w.scrollHeight-w.clientHeight)*.55};mid();im.addEventListener('load',mid);
 w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('.zone'))return;d={x:e.clientX,y:e.clientY,l:w.scrollLeft,t:w.scrollTop};w.setPointerCapture(e.pointerId);w.style.cursor='grabbing'});
 w.addEventListener('pointermove',e=>{if(d){w.scrollLeft=d.l-(e.clientX-d.x);w.scrollTop=d.t-(e.clientY-d.y)}});
 ['pointerup','pointercancel'].forEach(t=>w.addEventListener(t,()=>{d=null;w.style.cursor=''}));w.style.cursor='grab'})();
// 縮放：＋／－放大縮小，「全圖」一次看完整張地圖
(()=>{const w=document.querySelector('.mapwrap'),mp=$('map'),box=document.createElement('div');box.className='mapbox';w.parentNode.insertBefore(box,w);box.appendChild(w);
 const bar=document.createElement('div');bar.className='zoom';bar.innerHTML='<button id="zo">－</button><button id="zf" class="fit">全圖</button><button id="zi">＋</button>';box.appendChild(bar);
 let cur=1100;const fit=()=>w.clientWidth;
 function zoom(n){n=Math.max(fit(),Math.min(2400,n));const cx=(w.scrollLeft+w.clientWidth/2)/mp.offsetWidth,cy=(w.scrollTop+w.clientHeight/2)/mp.offsetHeight;
  cur=n;mp.style.width=n+'px';w.scrollLeft=cx*mp.offsetWidth-w.clientWidth/2;w.scrollTop=cy*mp.offsetHeight-w.clientHeight/2}
 mp.style.width=cur+'px';
 $('zi').onclick=()=>zoom(cur*1.3);$('zo').onclick=()=>zoom(cur/1.3);$('zf').onclick=()=>zoom(fit())})();
try{const sp=localStorage.getItem('bf2-pend');if(sp)unlock(sp)}catch(x){}
addEventListener('pageshow',()=>{try{const sp=localStorage.getItem('bf2-pend');if(sp)unlock(sp)}catch(x){}}); // 從 AR 相機頁返回（含瀏覽器快取還原）時解鎖
render();
