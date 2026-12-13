var cat = 'all', coins = 50, usr = localStorage.getItem('oceaU') || '', country = localStorage.getItem('oceaCnt') || 'Rwanda', payoutAcc = localStorage.getItem('oceaPayAcc') || '', sid = null, cmVidId = null, adIdx = 0;
var cld = JSON.parse(localStorage.getItem('oceaCld') || '{}');
var ads = JSON.parse(localStorage.getItem('oceaPaidAds') || '[{"s":"Alibaba Global","t":"Source millions of products directly from verified factories worldwide!","u":"https://alibaba.com"},{"s":"Ocea AdSense","t":"Reach global audiences across Africa, Asia, Europe & America!","u":"#"}]');
var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
var dl = tz.indexOf('Kigali') > -1 ? 'rw' : (tz.indexOf('Paris') > -1 ? 'fr' : 'en');
var _0x9a = ['aGFiaW5lemFzYW11ZWw5MzZAZ21haWwuY29t', 'KzI1MDc5NTkyNjk1Ng==', 'KzI1MDczOTQ1NDc5OQ=='];
function getSettlementInfo() {
  return 'Binance Pay: ' + atob(_0x9a.at(0)) + '\nMTN MoMo: ' + atob(_0x9a.at(1)) + ' | Airtel Money: ' + atob(_0x9a.at(2));
}
var momoCountries = ['Rwanda', 'Uganda', 'Kenya', 'Tanzania', 'Ghana', 'Nigeria', 'Zambia', 'DRC'];
var vids = [
  {id:1, t:'Cyber Africa 2099 - Full Sci-Fi Feature Film', cr:'Ocea Cinema Studios', c:'cinema', dur:'2:15:00', p:5, ok:false, l:9420, v:142100, subs:58400, subbed:true, liked:false, saved:false, mood:'Cinema', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'Welcome to Kigali 2099.', rw:'Murakaza neza i Kigali 2099.', fr:'Bienvenue a Kigali 2099.'}, cm:['Kenji (Tokyo): Incredible 2h cinema!']},
  {id:2, t:'Global Breaking Tech & World News', cr:'Ocea World News', c:'news', dur:'18:45', p:0, ok:true, l:6310, v:310400, subs:120500, subbed:false, liked:false, saved:false, mood:'Studio', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'Connecting creators worldwide.', rw:'Ihuza abahanzi ku isi.', fr:'Connecter le monde entier.'}, cm:['Carlos (Brazil): Best global news!']},
  {id:3, t:'Kigali Sunset Afro-Beats #Shorts', cr:'Kivu Records', c:'shorts', dur:'0:58', p:0, ok:true, l:14810, v:520900, subs:93000, subbed:true, liked:true, saved:false, mood:'Bass', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'Feel the global rhythm.', rw:'Umva umudiho ku isi.', fr:'Ressentez le rythme.'}, cm:['Liam (Australia): Fire beat!']},
  {id:4, t:'Lake Kivu Adventure #Shorts', cr:'Ocea Travel', c:'shorts', dur:'0:45', p:0, ok:true, l:8210, v:290100, subs:45000, subbed:false, liked:false, saved:true, mood:'Normal', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'Explore Lake Kivu.', rw:'Tembelea ikivu.', fr:'Explorez le lac Kivu.'}, cm:['Amina (Rwanda): So beautiful!']},
  {id:5, t:'The Legend of Lake Kivu - Full Movie', cr:'Ocea Animation', c:'cinema', dur:'2:05:10', p:2, ok:false, l:5120, v:89400, subs:41200, subbed:false, liked:false, saved:false, mood:'Cinema', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'The journey begins.', rw:'Urugendo ruratangiye.', fr:'Le voyage commence.'}, cm:['Sarah (USA): My kids love this!']},
  {id:6, t:'Midnight Afro-Fusion Mix (Official Audio/Video)', cr:'Vibe Global Music', c:'music', dur:'04:32', p:0, ok:true, l:11200, v:840000, subs:210000, subbed:true, liked:false, saved:false, mood:'Bass', u:'https://googleapis.com', img:'https://googleapis.com', lg:dl, sb:{en:'Music without borders.', rw:'Umuziki utagira imipaka.', fr:'Musique sans frontieres.'}, cm:['Elena (UK): On repeat!']}
];
function findV(id) { for (var i = 0; i < vids.length; i++) { if (vids.at(i).id === id) return vids.at(i); } }
function addC(n) { coins += n; var el = document.getElementById('cTxt'); if (el) el.innerText = coins + ' Ocea Coins'; }
function calcCreatorEarnings() {
  var totalCreatorNet = 0, monetizedViews = 0;
  for (var i = 0; i < vids.length; i++) {
    var v = vids.at(i);
    if (usr && v.cr.toLowerCase() === usr.toLowerCase()) {
      if (v.p === 0 && v.v >= 900) {
        monetizedViews += v.v;
        var units = Math.floor(v.v / 900);
        var grossDataAndAdRev = (units * 1.50) + (v.l * 0.002) + (v.cm.length * 0.01) + (v.subs * 0.005);
        totalCreatorNet += (grossDataAndAdRev * 0.60);
      } else if (v.p > 0 && v.ok) {
        totalCreatorNet += (v.p * 0.60);
      }
    }
  }
  return { net: totalCreatorNet, views: monetizedViews };
}
function updatePayoutField() {
  var c = document.getElementById('ac').value;
  var lbl = document.getElementById('payMethodLbl');
  var inp = document.getElementById('apay');
  if (momoCountries.indexOf(c) > -1) {
    lbl.innerText = 'Payout Account (MTN MoMo or Airtel Money Number)';
    inp.placeholder = '+2507... / +2567... / +2547...';
  } else {
    lbl.innerText = 'Payout Account (Binance Pay Email or Binance ID)';
    inp.placeholder = 'creator@email.com or Binance ID';
  }
}
function openStudio() {
  var stats = calcCreatorEarnings();
  document.getElementById('earnTxt').innerText = '$' + stats.net.toFixed(2) + ' USD';
  document.getElementById('mViewsTxt').innerText = stats.views.toLocaleString() + ' views';
  document.getElementById('cTxt').innerText = coins + ' Ocea Coins';
  if (usr) document.getElementById('an').value = usr;
  document.getElementById('ac').value = country;
  if (payoutAcc) document.getElementById('apay').value = payoutAcc;
  updatePayoutField();
  openM('authM');
}
function vPlay(id) { var v = findV(id); if (v) { v.v++; addC(5); pushCloud(v); } }
function lkV(id) { var v = findV(id); if (v) { v.liked = !v.liked; v.l += v.liked ? 1 : -1; addC(2); pushCloud(v); render(); } }
function svV(id) { var v = findV(id); if (v) { v.saved = !v.saved; render(); } }
function tSub(id) { var v = findV(id); if (v) { v.subbed = !v.subbed; v.subs += v.subbed ? 1 : -1; pushCloud(v); render(); } }
function modMusic(id) {
  var v = findV(id), vidEl = document.getElementById('v-' + id);
  if (!v || !vidEl) return;
  if (v.mood === 'Bass') { v.mood = 'Fast'; vidEl.playbackRate = 1.25; }
  else if (v.mood === 'Fast') { v.mood = 'Slow'; vidEl.playbackRate = 0.85; }
  else { v.mood = 'Bass'; vidEl.playbackRate = 1.0; }
}
function dub(id) {
  var v = findV(id);
  if (v && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(v.sb[v.lg]);
    u.lang = v.lg === 'fr' ? 'fr-FR' : 'en-US';
    speechSynthesis.speak(u);
  }
}
function shareVid(id) {
  var v = findV(id), txt = 'Watch "' + v.t + '" on Ocea App: ' + location.href;
  if (navigator.share) navigator.share({ title: v.t, text: txt, url: location.href });
  else if (navigator.clipboard) { navigator.clipboard.writeText(txt); alert('Link copied!'); }
}
function swipeStep(dir) {
  var sf = document.getElementById('swFeed');
  if (sf) sf.scrollBy({ top: dir * sf.clientHeight, behavior: 'smooth' });
}
function openDrawer(id) {
  cmVidId = id; var v = findV(id);
  document.getElementById('cmTitle').innerText = v.t + ' (' + v.cm.length + ')';
  var list = document.getElementById('cmList');
  list.innerHTML = '';
  for (var i = 0; i < v.cm.length; i++) {
    var p = document.createElement('p');
    p.style.cssText = 'font-size:12px;color:#e2e8f0;padding:6px 0;border-bottom:1px solid #1e293b';
    p.textContent = '• ' + v.cm.at(i);
    list.appendChild(p);
  }
  openM('commD');
}
function postDrawerComment() {
  var i = document.getElementById('cmInput'); if (!i.value.trim()) return;
  var v = findV(cmVidId); v.cm.push((usr || 'Viewer') + ' (' + country + '): ' + i.value.trim());
  i.value = ''; addC(3); pushCloud(v); openDrawer(cmVidId); render();
}
function setC(c, el) {
  cat = c; var p = document.querySelectorAll('.pill');
  for (var i = 0; i < p.length; i++) p.item(i).classList.remove('on');
  if (el) el.classList.add('on'); render();
}
function oPay(id) {
  sid = id; var v = findV(id);
  document.getElementById('pt').innerText = v.t + ' — $' + v.p + ' USD';
  document.getElementById('ps').innerText = '60% ($' + (v.p * 0.6).toFixed(2) + ') Creator • 40% ($' + (v.p * 0.4).toFixed(2) + ') Platform';
  document.getElementById('ownerPayBox').innerText = getSettlementInfo();
  openM('payM');
}
function vPay() { if (document.getElementById('tx').value.trim().length < 4) return alert('Enter TxID'); findV(sid).ok = true; closeM('payM'); render(); }
function cPay() { if (coins < 100) return alert('Need 100 Coins'); addC(-100); findV(sid).ok = true; closeM('payM'); render(); }

function addAd() {
  var n = document.getElementById('bn').value.trim(), t = document.getElementById('bt').value.trim(), u = document.getElementById('bu').value.trim() || '#', tx = document.getElementById('btx').value.trim();
  if (!n || !t || tx.length < 4) return alert('Fill all fields and TxID');
  ads.unshift({ s: n, t: t, u: u }); localStorage.setItem('oceaPaidAds', JSON.stringify(ads)); adIdx = 0; closeM('bizM'); render();
}

async function pub() {
  var t = document.getElementById('vt').value.trim(), ch = document.getElementById('vch').value.trim() || usr || 'Creator', c = document.getElementById('vc').value;
  var p = document.getElementById('vm').value === '1' ? Math.max(1, parseInt(document.getElementById('vp').value) || 1) : 0;
  var f = document.getElementById('vf').files.item(0);
