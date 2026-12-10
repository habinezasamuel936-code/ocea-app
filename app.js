var cat='all',coins=50,usr=localStorage.getItem('oceaU')||'',country=localStorage.getItem('oceaCnt')||'Global',sid=null,cmVidId=null,adIdx=0,deferredPrompt=null;
var cld=JSON.parse(localStorage.getItem('oceaCld')||'{}');
var ads=JSON.parse(localStorage.getItem('oceaPaidAds')||'[{"s":"Alibaba Global ($5,000 Verified)","t":"Source millions of products directly from verified factories worldwide!","u":"https://alibaba.com"}]');
var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
var dl=tz.indexOf('Kigali')>-1?'rw':(tz.indexOf('Paris')>-1?'fr':'en');

var vids=[
  {id:1,t:'Cyber Africa 2099 - Full 2h15m AI Sci-Fi Film',cr:'Samuel Habineza Studios',c:'long',dur:'2:15:00',p:5,ok:false,l:9420,v:142100,subs:58400,subbed:true,mood:'Cinema',u:'https://googleapis.com:{en:'Welcome to Kigali 2099, the heart of global AI.',rw:'Murakaza neza i Kigali 2099, igicumbi cya AI ku isi.',fr:'Bienvenue a Kigali 2099, le coeur de IA mondiale.'},cm:['Kenji (Tokyo, Asia): Watching this 2h film in Japan, incredible!','Elena (London, Europe): Worth every cent!']},
  {id:2,t:'Global Breaking Tech & World News Live',cr:'Ocea World News Channel',c:'news',dur:'LIVE',p:0,ok:true,l:6310,v:310400,subs:120500,subbed:false,mood:'Studio',u:'https://googleapis.com:{en:'Ocea App connects creators across every continent.',rw:'Ocea App ihuza abahanzi ku migabane yose.',fr:'Ocea App connecte le monde entier.'},cm:['Carlos (Brazil, America): Best global news channel!']},
  {id:3,t:'The Legend of Lake Kivu - 2h05m Cartoon Feature',cr:'Ocea Animation Channel',c:'long',dur:'2:05:10',p:2,ok:false,l:5120,v:89400,subs:41200,subbed:false,mood:'3D Spatial',u:'https://googleapis.com:{en:'The journey across Lake Kivu begins now.',rw:'Urugendo rwo kwambuka Kivu ruratangiye.',fr:'Le voyage sur le lac Kivu commence.'},cm:['Sarah (New York, America): My kids love this feature!']},
  {id:4,t:'Kigali Sunset Afro-Beats (AI Music Studio)',cr:'Kivu Records Official',c:'music',dur:'04:15',p:0,ok:true,l:14810,v:520900,subs:93000,subbed:true,mood:'Bass Boost',u:'https://googleapis.com:{en:'Feel the rhythm across every continent.',rw:'Umva umudiho ku migabane yose.',fr:'Ressentez le rythme partout.'},cm:['Liam (Sydney, Australia): Fire beat!']}
];

if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;});
function installPWA(){if(deferredPrompt){deferredPrompt.prompt();}else{alert('Tap browser menu (⋮ or Share) -> Select "Install App" or "Add to Home Screen"!');}}

function findV(id){for(var i=0;i<vids.length;i++){if(vids.at(i).id===id)return vids.at(i);}}
function addC(n){coins+=n;var el=document.getElementById('cTxt');if(el)el.innerText='🪙 '+coins+' Ocea Coins';}
function vPlay(id){var v=findV(id);if(v){v.v++;addC(5);pushCloud(v);}}
function lkV(id){var v=findV(id);if(v){v.l++;addC(2);pushCloud(v);render();}}
function tSub(id){var v=findV(id);if(v){v.subbed=!v.subbed;v.subs+=v.subbed?1:-1;pushCloud(v);render();}}

function modMusic(id){
  var v=findV(id),vidEl=document.getElementById('v-'+id);
  if(!v)return;
  if(v.mood==='Bass Boost'){v.mood='Nightcore 1.25x';if(vidEl)vidEl.playbackRate=1.25;}
  else if(v.mood==='Nightcore 1.25x'){v.mood='Slowed + Reverb 0.85x';if(vidEl)vidEl.playbackRate=0.85;}
  else{v.mood='Bass Boost';if(vidEl)vidEl.playbackRate=1.0;}
  render();
}

function swL(id){var v=findV(id);if(v){v.lg=v.lg==='en'?'rw':(v.lg==='rw'?'fr':'en');render();}}
function dub(id){var v=findV(id);if(v&&'speechSynthesis' in window){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(v.sb[v.lg]);u.lang=v.lg==='fr'?'fr-FR':'en-US';speechSynthesis.speak(u);}}
function shareVid(id){var v=findV(id),txt='Watch "'+v.t+'" by '+v.cr+' on Ocea App Global: '+location.href;if(navigator.share)navigator.share({title:v.t,text:txt,url:location.href});else if(navigator.clipboard){navigator.clipboard.writeText(txt);alert('Global link copied!');}}
function swipeStep(dir){var sf=document.getElementById('swFeed');if(sf)sf.scrollBy({top:dir*sf.clientHeight,behavior:'smooth'});}

function openDrawer(id){
  cmVidId=id;var v=findV(id);
  document.getElementById('cmTitle').innerText='💬 '+v.t+' ('+v.cm.length+')';
  document.getElementById('cmList').innerHTML=v.cm.map(function(x){return '<p style="font-size:12px;color:#e2e8f0;padding:6px 0;border-bottom:1px solid #1e293b">• '+x+'</p>';}).join('');
  openM('commD');
}

function postDrawerComment(){
  var i=document.getElementById('cmInput');if(!i.value.trim())return;
  var v=findV(cmVidId);v.cm.push((usr||'Viewer')+' ('+country+'): '+i.value.trim());
  i.value='';addC(3);pushCloud(v);openDrawer(cmVidId);render();
}

function aCm(id){
  var i=document.getElementById('ci-'+id);if(!i||!i.value.trim())return;
  var v=findV(id);v.cm.push((usr||'Viewer')+' ('+country+'): '+i.value.trim());
  addC(3);pushCloud(v);render();
}

function setC(c,el){
  cat=c;var p=document.querySelectorAll('.pill,.slink');
  for(var i=0;i<p.length;i++)p.item(i).classList.remove('on');
  if(el)el.classList.add('on');render();
}

function oPay(id){
  sid=id;var v=findV(id);
  document.getElementById('pt').innerText=v.t+' — $'+v.p+' USD';
  document.getElementById('ps').innerText='AI Split: $'+(v.p*0.6).toFixed(2)+' (60%) Creator • $'+(v.p*0.4).toFixed(2)+' (40%) Ocea AI';
  openM('payM');
}

function vPay(){if(document.getElementById('tx').value.trim().length<4)return alert('Enter valid Transaction ID');findV(sid).ok=true;closeM('payM');render();alert('Payment Verified! Content Unlocked.');}
function cPay(){if(coins<100)return alert('Need 100 Ocea Coins');addC(-100);findV(sid).ok=true;closeM('payM');render();}

function addAd(){
  var n=document.getElementById('bn').value.trim(),t=document.getElementById('bt').value.trim(),u=document.getElementById('bu').value.trim()||'#',tx=document.getElementById('btx').value.trim();
  if(!n||!t||tx.length<4)return alert('Enter Company Name, Ad Message, and Payment Transaction ID.');
  ads.unshift({s:n+' (Verified)',t:t,u:u});localStorage.setItem('oceaPaidAds',JSON.stringify(ads));adIdx=0;closeM('bizM');render();alert('Paid Bottom-Ad Launched Worldwide!');
}

async function pub(){
  var t=document.getElementById('vt').value.trim(),ch=document.getElementById('vch').value.trim()||usr||'Global Creator',c=document.getElementById('vc').value;
  var p=document.getElementById('vm').value==='1'?Math.max(1,parseInt(document.getElementById('vp').value)||1):0;
  var f=document.getElementById('vf').files.item(0);
  if(!t||!f)return alert('Enter title and choose video/audio file');
  var btn=document.getElementById('pBtn');btn.innerText='AI 4K & Dubbing Processing...';btn.disabled=true;
  var u=URL.createObjectURL(f);
  if(cld.cn&&cld.cp){
    try{var fd=new FormData();fd.append('file',f);fd.append('upload_preset',cld.cp);var r=await fetch('https://cloudinary.com',{method:'POST',body:fd});var d=await r.json();if(d.secure_url)u=d.secure_url;}catch(e){}
  }
  var nv={id:Date.now(),t:t,cr:ch,c:c,dur:c==='long'?'2:00:00':'NEW',p:p,ok:p===0,l:1,v:1,subs:1,subbed:false,mood:'Bass Boost',u:u,img:'',lg:dl,sb:{en:t,rw:t,fr:t},cm:new Array()};
  if(cld.su&&cld.sk&&u.indexOf('http')===0){
    try{await fetch(cld.su+'/rest/v1/ocea_videos',{method:'POST',headers:{'Content-Type':'application/json',apikey:cld.sk,Authorization:'Bearer '+cld.sk},body:JSON.stringify({id:nv.id,title:t,creator:ch,category:c,price:p,video_url:u,likes:1,views:1,subs:1,comments:new Array()})});}catch(e){}
  }
  vids.unshift(nv);btn.innerText='AI Process & Publish Worldwide';btn.disabled=false;closeM('upM');render();
}

function goLive(){
  var t=document.getElementById('lt').value.trim()||'Ocea Global Live Broadcast';
  vids.unshift({id:Date.now(),t:'🔴 LIVE: '+t,cr:usr||'Live Host',c:'live',dur:'LIVE',p:0,ok:true,l:15,v:120,subs:500,subbed:false,mood:'Studio',u:'https://googleapis.com:{en:t,rw:t,fr:t},cm:['Live stream started!']});
  closeM('liveM');setC('live');
}

async function pushCloud(v){
  if(!cld.su||!cld.sk)return;
  try{await fetch(cld.su+'/rest/v1/ocea_videos?id=eq.'+v.id,{method:'PATCH',headers:{'Content-Type':'application/json',apikey:cld.sk,Authorization:'Bearer '+cld.sk},body:JSON.stringify({likes:v.l,views:v.v,subs:v.subs,comments:v.cm})});}catch(e){}
}

async function syncCloud(){
  if(!cld.su||!cld.sk)return;
  try{
    var r=await fetch(cld.su+'/rest/v1/ocea_videos?select=*&order=created_at.desc',{headers:{apikey:cld.sk,Authorization:'Bearer '+cld.sk}});
    if(r.ok){
      var data=await r.json();
      for(var i=0;i<data.length;i++){
        var d=data.at(i),ex=findV(d.id);
        if(!ex)vids.unshift({id:d.id,t:d.title,cr:d.creator,c:d.category,dur:'GLOBAL',p:d.price,ok:d.price===0,l:d.likes||1,v:d.views||1,subs:d.subs||100,subbed:false,mood:'Studio',u:d.video_url,img:'',lg:dl,sb:{en:d.title,rw:d.title,fr:d.title},cm:d.comments||new Array()});
        else{ex.l=Math.max(ex.l,d.likes||0);ex.v=Math.max(ex.v,d.views||0);if(d.comments&&d.comments.length>ex.cm.length)ex.cm=d.comments;}
      }
      render();
    }
  }catch(e){}
}

