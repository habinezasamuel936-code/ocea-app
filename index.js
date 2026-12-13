<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
  <meta name="theme-color" content="#050811">
  <title>Ocea App</title>
  <link rel="manifest" href="manifest.json">
  <style>
    :root{--p:#00a8e8;--bg:#050811;--c:#0e1525;--t:#fff;--m:#94a3b8;--g:#fbbf24;--a:#00d084;--r:#ef4444}
    *{margin:0;padding:0;box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
    html,body{height:100%;background:var(--bg);color:var(--t);overflow-x:hidden;scroll-behavior:smooth}
    body{padding-bottom:68px}
    header{position:sticky;top:0;z-index:100;background:rgba(5,8,17,.98);padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid #1e293b}
    .brand{display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px;cursor:pointer;white-space:nowrap}
    .moon{width:28px;height:28px;border-radius:50%;box-shadow:-6px 0 0 0 #00a8e8;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fbbf24;font-size:17px;margin-left:6px}
    .sbox{flex:1;max-width:540px;display:flex;background:#121b2e;border:1px solid #26334d;border-radius:24px;padding:7px 14px;align-items:center}
    .sbox input{width:100%;background:none;border:none;color:#fff;outline:none;font-size:13px}
    .btn{background:var(--p);color:#000;border:none;padding:7px 14px;border-radius:20px;font-weight:700;cursor:pointer;font-size:12px;white-space:nowrap}
    .btn-o{background:none;border:1px solid #334155;color:#fff}.btn-g{background:var(--g);color:#000}.btn-a{background:var(--a);color:#000}.btn-r{background:var(--r);color:#fff}
    main{max-width:1380px;margin:0 auto;padding:12px 16px}
    .cats{display:flex;gap:8px;overflow-x:auto;padding-bottom:14px}
    .pill{padding:6px 14px;background:#121b2e;border-radius:10px;font-size:12px;white-space:nowrap;cursor:pointer;color:#cbd5e1}
    .pill.on{background:#fff;color:#000;font-weight:700}
    .adsense-slot{background:linear-gradient(90deg,#0b1324,#13203c);border:1px dashed #283a5e;border-radius:10px;padding:8px 14px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px}
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:18px}
    .card{background:var(--c);border-radius:14px;overflow:hidden;border:1px solid #1e293b;display:flex;flex-direction:column}
    .vw{position:relative;background:#000;aspect-ratio:16/9}
    .vw video{width:100%;height:100%;object-fit:cover;display:block;filter:contrast(1.14) saturate(1.22)}
    .tag{position:absolute;top:8px;left:8px;background:rgba(0,0,0,.85);padding:3px 8px;border-radius:6px;font-size:10px;font-weight:700;z-index:5}
    .dur{position:absolute;bottom:8px;right:8px;background:rgba(0,0,0,.85);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;z-index:5}
    .lock{position:absolute;inset:0;background:rgba(5,8,17,.93);z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px}
    .ad{background:#0b1221;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;font-size:11px;border-top:1px solid #1e293b}
    .cb{padding:12px}
    .sub-row{display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:8px;border-top:1px solid #1e293b}
    .shelf-title{font-size:17px;font-weight:800;margin:22px 0 12px;display:flex;align-items:center;gap:8px}
    .shorts-row{display:flex;gap:14px;overflow-x:auto;padding-bottom:16px}
    .sh-card{min-width:180px;width:180px;border-radius:12px;overflow:hidden;background:var(--c);cursor:pointer;border:1px solid #1e293b;flex-shrink:0}
    .sh-card video{width:100%;height:300px;object-fit:cover;display:block;filter:contrast(1.14) saturate(1.22)}
    .sh-meta{padding:8px}
    .cinema-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px;margin-bottom:20px}
    .cinema-grid .vw{aspect-ratio:4/5}
    .swipe-wrap{position:fixed;inset:56px 0 62px 0;overflow-y:scroll;scroll-snap-type:y mandatory;display:none;background:#000;z-index:90}
    .sw-slide{height:100%;width:100%;scroll-snap-align:start;position:relative;display:flex;align-items:center;justify-content:center;background:#000}
    .sw-frame{position:relative;width:100%;height:100%;background:#000;overflow:hidden}
    .sw-frame video{width:100%;height:100%;object-fit:cover;filter:contrast(1.14) saturate(1.22)}
    .sw-info{position:absolute;left:16px;bottom:44px;right:76px;z-index:20;text-shadow:0 1px 4px #000}
    .sw-actions{position:absolute;right:14px;bottom:84px;display:flex;flex-direction:column;gap:12px;z-index:20;align-items:center}
    .sw-act-item{display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font-size:11px;color:#fff;text-shadow:0 1px 3px #000}
    .sw-circle{width:46px;height:46px;border-radius:50%;background:rgba(14,21,37,.85);border:1px solid #334155;display:flex;align-items:center;justify-content:center;font-size:17px}
    .sw-ad{position:absolute;bottom:0;left:0;right:0;background:rgba(11,18,33,.95);padding:6px 14px;font-size:11px;display:flex;justify-content:space-between;z-index:20}
    nav{position:fixed;bottom:0;left:0;right:0;height:62px;background:rgba(5,8,17,.98);display:flex;justify-content:space-around;align-items:center;border-top:1px solid #1e293b;z-index:100;font-size:11px;color:#cbd5e1}
    nav div{cursor:pointer;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px}
    .drawer{display:none;position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:300;align-items:flex-end;justify-content:center}
    .dr-box{background:#0e1525;width:100%;max-width:520px;border-radius:18px 18px 0 0;padding:18px;border-top:2px solid var(--p);max-height:75vh;display:flex;flex-direction:column}
    .cin{display:flex;gap:6px;margin-top:8px}.cin input{flex:1;padding:9px;border-radius:8px;border:1px solid #334155;background:#162238;color:#fff;font-size:12px}
    .mod{display:none;position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:250;align-items:center;justify-content:center;padding:14px}
    .mb{background:#0e1525;padding:18px;border-radius:14px;width:100%;max-width:440px;border:1px solid #334155;max-height:90vh;overflow-y:auto}
    .fg{margin-bottom:10px}.fg label{display:block;font-size:11px;color:var(--m);margin-bottom:4px}.fg input,.fg select{width:100%;padding:9px;border-radius:8px;border:1px solid #334155;background:#162238;color:#fff;font-size:12px}
    @media(max-width:768px){main{padding:8px}.grid,.cinema-grid{grid-template-columns:1fr}}
  </style>
</head>
<body>
  <header>
    <div class="brand" onclick="setC('all')"><div class="moon">O</div><span>OCEA <b style="color:var(--p)">APP</b></span></div>
    <div class="sbox"><input id="q" placeholder="Search..." onkeyup="render()"><span style="cursor:pointer" onclick="voice()">🎤</span></div>
    <div style="display:flex;gap:6px;align-items:center">
      <button class="btn btn-r" onclick="openM('liveM')">🔴 Live</button>
      <button class="btn btn-o" id="uBtn" onclick="openStudio()">Studio</button>
    </div>
  </header>
  <main>
    <div class="cats">
      <div class="pill on" onclick="setC('all',this)">All</div>
      <div class="pill" onclick="setC('music',this)">Music</div>
      <div class="pill" onclick="setC('news',this)">News</div>
      <div class="pill" onclick="setC('live',this)">Live</div>
      <div class="pill" onclick="setC('subs',this)">Subscriptions</div>
      <div class="pill" onclick="setC('liked',this)">Liked</div>
    </div>
    <div class="adsense-slot" id="oceaAdSenseBar">
      <div><b style="color:#fbbf24">OCEA ADSENSE</b> <span id="adSenseTxt" style="color:#cbd5e1;margin-left:6px">Promote your brand across millions of global viewers & creators!</span></div>
      <button class="btn btn-g" style="padding:4px 10px;font-size:11px" onclick="openM('bizM')">Advertise</button>
    </div>
    <div id="homeContent">
      <div class="grid" id="topGrid"></div>
      <div class="shelf-title" id="shTitle">⚡ Shorts</div>
      <div class="shorts-row" id="shortsShelf"></div>
      <div class="shelf-title" id="cinTitle">🎬 Cinema & Movies</div>
      <div class="cinema-grid" id="cinemaShelf"></div>
      <div class="grid" id="bottomGrid"></div>
    </div>
    <div class="swipe-wrap" id="swFeed"></div>
  </main>
  <nav>
    <div onclick="setC('all')"><span>🏠</span><b>Home</b></div>
    <div onclick="setC('swipe')"><span>⚡</span><b>Shorts</b></div>
    <div onclick="openM('upM')"><span>➕</span><b>Upload</b></div>
    <div onclick="setC('cinema')"><span>🎬</span><b>Cinema & Movies</b></div>
    <div onclick="setC('store')"><span>💵</span><b>Marketplace</b></div>
  </nav>
  <div class="drawer" id="commD" onclick="if(event.target===this)closeM('commD')">
    <div class="dr-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h3 id="cmTitle" style="font-size:15px">Comments</h3>
        <button class="btn btn-o" style="padding:3px 9px" onclick="closeM('commD')">✕</button>
      </div>
      <div id="cmList" style="flex:1;overflow-y:auto;background:#060a12;padding:10px;border-radius:8px;margin-bottom:8px"></div>
      <div class="cin"><input id="cmInput" placeholder="Add a comment..."><button class="btn" onclick="postDrawerComment()">Post</button></div>
    </div>
  </div>
  <div class="mod" id="upM"><div class="mb">
    <h3>Upload / Sell Worldwide</h3>
    <p style="font-size:11px;color:#38bdf8;margin:4px 0 8px">Free uploads automatically unlock AdSense & Data earnings at 900 views (60% Creator / 40% Platform).</p>
    <div class="fg"><label>Title</label><input id="vt" placeholder="Title"></div>
