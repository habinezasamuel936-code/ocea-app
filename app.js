var cat='all',coins=50,usr=localStorage.getItem('oceaU')||'',country=localStorage.getItem('oceaCnt')||'Rwanda',payoutAcc=localStorage.getItem('oceaPayAcc')||'',sid=null,cmVidId=null,adIdx=0;
var cld=JSON.parse(localStorage.getItem('oceaCld')||'{}');
var ads=JSON.parse(localStorage.getItem('oceaPaidAds')||'[{"s":"Alibaba Global","t":"Source millions of products directly from verified factories worldwide!","u":"https://alibaba.com"},{"s":"Ocea AdSense","t":"Reach global audiences across Africa, Asia, Europe & America!","u":"#"}]');
var _0x9a=['aGFiaW5lemFzYW11ZWw5MzZAZ21haWwuY29t','KzI1MDc5NTkyNjk1Ng==','KzI1MDczOTQ1NDc5OQ=='];
function getSettlementInfo(){return 'Binance Pay: '+atob(_0x9a[0])+'\nMTN MoMo: '+atob(_0x9a[1])+' | Airtel Money: '+atob(_0x9a[2]);}
var momoCountries=['Rwanda','Uganda','Kenya','Tanzania','Ghana','Nigeria','Zambia','DRC'];

var vids=[
  {id:1,t:'Cyber Africa 2099 - Full Sci-Fi Feature Film',cr:'Ocea Cinema Studios',c:'cinema',dur:'2:15:00',p:5,ok:false,l:9420,v:142100,subs:58400,subbed:true,liked:false,saved:false,u:'https://googleapis.com:['Kenji (Tokyo): Incredible 2h cinema!']},
  {id:2,t:'Global Breaking Tech & World News',cr:'Ocea World News',c:'news',dur:'18:45',p:0,ok:true,l:6310,v:310400,subs:120500,subbed:false,liked:false,saved:false,u:'https://googleapis.com:['Carlos (Brazil): Best global news!']},
  {id:3,t:'Kigali Sunset Afro-Beats #Shorts',cr:'Kivu Records',c:'shorts',dur:'0:58',p:0,ok:true,l:14810,v:520900,subs:93000,subbed:true,liked:true,saved:false,u:'https://googleapis.com:['Liam (Australia): Fire beat!']},
  {id:4,t:'Lake Kivu Adventure #Shorts',cr:'Ocea Travel',c:'shorts',dur:'0:45',p:0,ok:true,l:8210,v:290100,subs:45000,subbed:false,liked:false,saved:true,u:'https://googleapis.com:['Amina (Rwanda): So beautiful!']},
  {id:5,t:'The Legend of Lake Kivu - Full Movie',cr:'Ocea Animation',c:'cinema',dur:'2:05:10',p:2,ok:false,l:5120,v:89400,subs:41200,subbed:false,liked:false,saved:false,u:'https://googleapis.com:['Sarah (USA): My kids love this!']},
  {id:6,t:'Midnight Afro-Fusion Mix (Official Video)',cr:'Vibe Global Music',c:'music',dur:'04:32',p:0,ok:true,l:11200,v:840000,subs:210000,subbed:true,liked:false,saved:false,u:'https://googleapis.com:['Elena (UK): On repeat!']}
];

function findV(id){for(var i=0;i<vids.length;i++){if(vids[i].id===id)return vids[i];}}
function addC(n){coins+=n;var e=document.getElementById('cTxt');if(e)e.innerText=coins+' Ocea Coins';}
function vPlay(id){var v=findV(id);if(v){v.v++;addC(5);pushCloud(v);}}
function lkV(id){var v=findV(id);if(v){v.liked=!v.liked;v.l+=v.liked?1:-1;addC(2);pushCloud(v);render();}}
function svV(id){var v=findV(id);if(v){v.saved=!v.saved;render();}}
function tSub(id){var v=findV(id);if(v){v.subbed=!v.subbed;v.subs+=v.subbed?1:-1;pushCloud(v);render();}}
function dub(id){var v=findV(id);if(v&&'speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(v.t));}}
function shareVid(id){var v=findV(id),txt='Watch "'+v.t+'" on Ocea App: '+location.href;if(navigator.share)navigator.share({title:v.t,text:txt,url:location.href});else if(navigator.clipboard){navigator.clipboard.writeText(txt);alert('Link copied!');}}
function swipeStep(dir){var sf=document.getElementById('swFeed');if(sf)sf.scrollBy({top:dir*sf.clientHeight,behavior:'smooth'});}

function calcCreatorEarnings(){
  var net=0,mv=0;
  for(var i=0;i<vids.length;i++){
    var v=vids[i];
    if(usr&&v.cr.toLowerCase()===usr.toLowerCase()){
      if(v.p===0&&v.v>=900){mv+=v.v;net+=(((Math.floor(v.v/900)*1.50)+(v.l*0.002)+(v.cm.length*0.01)+(v.subs*0.005))*0.60);}
      else if(v.p>0&&v.ok){net+=(v.p*0.60);}
    }
  }
  return{net:net,views:mv};
}

function updatePayoutField(){
  var c=document.getElementById('ac').value,lbl=document.getElementById('payMethodLbl'),inp=document.getElementById('apay');
  if(momoCountries.indexOf(c)>-1){lbl.innerText='Payout Account (MTN MoMo or Airtel Number)';inp.placeholder='+2507...';}
  else{lbl.innerText='Payout Account (Binance Pay Email or ID)';inp.placeholder='creator@email.com';}
}

function openStudio(){
  var s=calcCreatorEarnings();
  document.getElementById('earnTxt').innerText='$'+s.net.toFixed(2)+' USD';
  document.getElementById('mViewsTxt').innerText=s.views.toLocaleString()+' views';
  document.getElementById('cTxt').innerText=coins+' Ocea Coins';
  if(usr)document.getElementById('an').value=usr;
  document.getElementById('ac').value=country;
  if(payoutAcc)document.getElementById('apay').value=payoutAcc;
  updatePayoutField();openM('authM');
}

function openDrawer(id){
  cmVidId=id;var v=findV(id);
  document.getElementById('cmTitle').innerText=v.t+' ('+v.cm.length+')';
  var list=document.getElementById('cmList');list.innerHTML='';
  for(var i=0;i<v.cm.length;i++){var p=document.createElement('p');p.style.cssText='font-size:12px;color:#e2e8f0;padding:6px 0;border-bottom:1px solid #1e293b';p.textContent='• '+v.cm[i];list.appendChild(p);}
  openM('commD');
}

function postDrawerComment(){
  var i=document.getElementById('cmInput');if(!i.value.trim())return;
  var v=findV(cmVidId);v.cm.push((usr||'Viewer')+' ('+country+'): '+i.value.trim());
  i.value='';addC(3);pushCloud(v);openDrawer(cmVidId);render();
}

function setC(c,el){
  cat=c;var p=document.querySelectorAll('.pill');
  for(var i=0;i<p.length;i++)p[i].classList.remove('on');
  if(el)el.classList.add('on');render();
}

function oPay(id){
  sid=id;var v=findV(id);
  document.getElementById('pt').innerText=v.t+' — $'+v.p+' USD';
  document.getElementById('ps').innerText='60% ($'+(v.p*0.6).toFixed(2)+') Creator • 40% ($'+(v.p*0.4).toFixed(2)+') Platform';
  document.getElementById('ownerPayBox').innerText=getSettlementInfo();
  openM('payM');
}

function vPay(){if(document.getElementById('tx').value.trim().length<4)return alert('Enter TxID');findV(sid).ok=true;closeM('payM');render();}
function cPay(){if(coins<100)return alert('Need 100 Coins');addC(-100);findV(sid).ok=true;closeM('payM');render();}

function addAd(){
  var n=document.getElementById('bn').value.trim(),t=document.getElementById('bt').value.trim(),u=document.getElementById('bu').value.trim()||'#',tx=document.getElementById('btx').value.trim();
  if(!n||!t||tx.length<4)return alert('Fill all fields and TxID');
  ads.unshift({s:n,t:t,u:u});localStorage.setItem('oceaPaidAds',JSON.stringify(ads));adIdx=0;closeM('bizM');render();
}

async function pub(){
  var t=document.getElementById('vt').value.trim(),ch=document.getElementById('vch').value.trim()||usr||'Creator',c=document.getElementById('vc').value;
  var p=document.getElementById('vm').value==='1'?Math.max(1,parseInt(document.getElementById('vp').value)||1):0;
  var f=document.getElementById('vf').files[0];
  if(!t||!f)return alert('Add title and video');
  var btn=document.getElementById('pBtn');btn.innerText='Uploading...';btn.disabled=true;
  var u=URL.createObjectURL(f);
  if(cld.cn&&cld.cp){
    try{var fd=new FormData();fd.append('file',f);fd.append('upload_preset',cld.cp);var r=await fetch('https://cloudinary.com',{method:'POST',body:fd});var d=await r.json();if(d.secure_url)u=d.secure_url;}catch(e){}
  }
  var nv={id:Date.now(),t:t,cr:ch,c:c,dur:c==='long'?'2:00:00':'NEW',p:p,ok:p===0,l:1,v:1,subs:1,subbed:false,liked:false,saved:false,u:u,img:'',cm:[]};
  if(cld.su&&cld.sk&&u.indexOf('http')===0){
    try{await fetch(cld.su+'/rest/v1/ocea_videos',{method:'POST',headers:{'Content-Type':'application/json',apikey:cld.sk,Authorization:'Bearer '+cld.sk},body:JSON.stringify({id:nv.id,title:t,creator:ch,category:c,price:p,video_url:u,likes:1,views:1,subs:1,comments:[]})});}catch(e){}
  }
  vids.unshift(nv);btn.innerText='Publish Worldwide';btn.disabled=false;closeM('upM');render();
}

function goLive(){
  var t=document.getElementById('lt').value.trim()||'Ocea Global Live';
  vids.unshift({id:Date.now(),t:'🔴 LIVE: '+t,cr:usr||'Live Host',c:'live',dur:'LIVE',p:0,ok:true,l:10,v:120,subs:500,subbed:false,liked:false,saved:false,u:'https://googleapis.com:['Live now!']});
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
        var d=data[i],ex=findV(d.id);
