/* APP LOOK - "Portal Dark": deep navy screens, gold accents, rounded cards, quick-access icons.
   It is built from the school's main colour (background and cards) and second colour (gold accents),
   so when the admin changes a colour the whole app changes with it.
   The admin chooses the look on the School page. Each phone can also choose on the Appearance page.
   Nothing to edit here for a new school. */
(function(){
"use strict";
var brandRef=null;

function hx(h){var n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
function toH(a){return"#"+a.map(function(x){return Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")}).join("")}
function mix(a,b,t){var A=hx(a),B=hx(b);return toH(A.map(function(x,i){return x+(B[i]-x)*t}))}
function lum(h){var c=hx(h);return(.299*c[0]+.587*c[1]+.114*c[2])/255}
function ok(c,d){return/^#[0-9a-f]{6}$/i.test(c||"")?c:d}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

function phone(){try{return localStorage.getItem("p_look")||""}catch(_){return""}}
function mode(b){var m=phone()||(b&&b.look)||"portal";return m==="classic"?"classic":"portal"}
function on(){return document.documentElement.classList.contains("lk-portal")}

function apply(b){
 b=b||brandRef||{};
 var root=document.documentElement,m=mode(b);
 root.classList.toggle("lk-portal",m==="portal");
 if(m!=="portal"){
  ["--pbg","--phd","--pcard","--pin","--pbd","--pmu","--pg","--pg2","--pgr","--gon"].forEach(function(k){root.style.removeProperty(k)});
  return
 }
 var c=ok(b.colour,"#0b2a8f"),g=ok(b.colour2,"#f5b800");
 if(lum(g)<.5)g=mix(g,"#ffffff",.55);
 var bg=mix(c,"#05080f",.82),card=mix(c,"#0d1424",.8),gr=hx(g);
 var s=root.style;
 s.setProperty("--pbg",bg);
 s.setProperty("--phd",mix(c,"#000000",.45));
 s.setProperty("--pcard",card);
 s.setProperty("--pin",mix(card,bg,.5));
 s.setProperty("--pbd",mix(card,"#ffffff",.14));
 s.setProperty("--pmu",mix(card,"#ffffff",.58));
 s.setProperty("--pg",g);
 s.setProperty("--pg2",mix(g,"#000000",.22));
 s.setProperty("--pgr",gr.join(","));
 s.setProperty("--gon",lum(g)>.5?"#1a1405":"#ffffff");
 var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=mix(c,"#000000",.45)
}

/* ---------- the new Home page ---------- */
var PAL=["#5b8cff","#ff5fa2","#3ddc84","#9fb0d0","#ffb020","#2dd4bf","#a78bfa","#ff8a4c"];
var CHEV='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
function ring(n,col){
 return'<div class="lkRg"><svg viewBox="0 0 100 100" width="84" height="84"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="7"/><circle cx="50" cy="50" r="42" fill="none" stroke="'+col+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0" transform="rotate(-90 50 50)"/></svg><b style="color:'+col+'">'+esc(n)+'</b></div>'
}
/* d: {name, role, hello, mid, nClass, nSub, nNote, goClass, goSub, items:[{id,t,svg}], iScore, iClass, iSub, iNote} */
function home(d){
 var ini=esc((d.name||"?").trim().charAt(0).toUpperCase());
 return'<div class="lkH">'+
 '<div class="lkHi"><div><div class="lkGr">'+esc(d.hello)+'</div><h2 class="lkNm">'+esc(d.name)+'</h2></div><div class="lkAv">'+ini+'</div></div>'+
 '<div class="lkSt"><span class="rl">'+esc(d.role)+'</span><i class="sep"></i><span class="md">'+esc(d.mid)+'</span><span class="ac">Active</span></div>'+
 '<button type="button" class="lkGold" data-nav="scores"><span class="gi">'+d.iScore+'</span><span><b>Enter scores</b><small>Tap to record class scores</small></span><span class="ch">'+CHEV+'</span></button>'+
 '<div class="lkGrid2">'+
  '<button type="button" class="lkSc" data-nav="'+d.goClass+'"><span class="ico" style="--c:#ff5f6d">'+d.iClass+'</span><span class="chv">'+CHEV+'</span>'+ring(d.nClass,"var(--pg)")+'<b>Classes</b><small>'+esc(d.subClass)+'</small></button>'+
  '<button type="button" class="lkSc" data-nav="'+d.goSub+'"><span class="ico" style="--c:#3ddc84">'+d.iSub+'</span><span class="chv">'+CHEV+'</span>'+ring(d.nSub,"#3ddc84")+'<b>Subjects</b><small>'+esc(d.subSub)+'</small></button>'+
 '</div>'+
 '<div class="lkAd"><span class="gi">'+d.iNote+'</span><span class="grow"><b>Notices</b><small>'+(d.nNote?d.nNote+" from the school":"School messages for staff")+'</small></span><button type="button" class="lkPill" data-nav="notices">Open</button></div>'+
 '<div class="lkQh">QUICK ACCESS</div>'+
 '<div class="lkQ">'+d.items.map(function(n,i){return'<button type="button" data-nav="'+esc(n.id)+'"><span class="qi" style="--c:'+PAL[i%PAL.length]+'">'+n.svg+'</span><span>'+esc(n.t)+'</span></button>'}).join("")+'</div>'+
 '</div>'
}

/* ---------- admin chooser (School page) ---------- */
function picker(b){
 var cur=b&&b.look==="classic"?"classic":"portal";
 function opt(k,n,d,cls){return'<button type="button" class="lkOpt'+(k===cur?" on":"")+'" data-act="lkPick" data-k="'+k+'"><span class="lkSw '+cls+'"><i></i><i></i><i></i></span><b>'+n+'</b><small>'+d+'</small></button>'}
 return'<div class="box"><h3>App look</h3><p class="mu sm">Choose how every page looks. Portal Dark uses your main colour for the background and your second colour for the gold highlights. Each phone can still choose its own on the Appearance page.</p>'+
  '<div class="lkOpts">'+opt("portal","Portal Dark","Dark screens, gold highlights, quick-access home","sw1")+opt("classic","Classic","The plain light look (follows the phone\'s dark mode)","sw2")+'</div></div>'
}
function select(k){document.querySelectorAll(".lkOpt").forEach(function(c){c.classList.toggle("on",c.getAttribute("data-k")===k)})}

/* ---------- styles ---------- */
var P="html.lk-portal ";
var css=
P+"{--bg:var(--pbg);--card:var(--pcard);--tx:#e9eefb;--mu:var(--pmu);--bd:var(--pbd);--lk:var(--pg);--er:#ff8a80;--ok:#3ddc84;color-scheme:dark}"+
P+"body{background:var(--pbg)!important;color:var(--tx)}"+
/* header */
P+"#top{background:linear-gradient(180deg,var(--phd),var(--pbg));padding-bottom:14px;gap:12px;border-bottom:0;box-shadow:none}"+
P+"#top .tt b{letter-spacing:1.8px;font-size:16px;font-weight:800;color:#fff}"+
P+"#top .tt span{color:var(--pmu);letter-spacing:.4px;text-transform:none;font-size:13px;font-weight:500}"+
P+"#top .bLogo.tiny{width:46px;height:46px;border:1.5px solid var(--pg);border-radius:13px;background:rgba(var(--pgr),.1);padding:4px}"+
P+"#top .bLogo.tiny.ini{border-radius:13px;color:var(--pg);background:rgba(var(--pgr),.12)}"+
P+"#top .icb{width:44px;height:44px;border:1px solid var(--pbd);background:var(--pcard);border-radius:14px;color:#fff;align-items:center;justify-content:center;position:relative;margin:0;padding:0}"+
P+"#top #bk{margin-left:0}"+
"#bell{display:none}"+P+"#bell{display:inline-flex}"+
"#bellN{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;border-radius:10px;background:#ff453a;color:#fff;font:700 11px/19px system-ui,sans-serif;font-style:normal;text-align:center;padding:0 5px}"+
/* cards, text, fields, buttons */
P+".box{background:var(--pcard);border:1px solid var(--pbd);border-radius:18px;box-shadow:0 8px 22px rgba(0,0,0,.22)}"+
P+".card{background:var(--pcard);border:1px solid var(--pbd);box-shadow:0 14px 34px rgba(0,0,0,.4)}"+
P+".in,"+P+".fld{background:var(--pin);border-color:var(--pbd);color:var(--tx)}"+
P+".in:focus,"+P+".fld:focus-within{border-color:var(--pg);box-shadow:0 0 0 3px rgba(var(--pgr),.22)}"+
P+".in::placeholder,"+P+".fld input::placeholder{color:var(--pmu);opacity:.8}"+
P+".btn{background:linear-gradient(135deg,var(--pg2),var(--pg));color:var(--gon);box-shadow:0 6px 16px rgba(0,0,0,.28)}"+
P+".btn.ghost{background:none;color:var(--pg);border:1px solid var(--pg);box-shadow:none}"+
P+".btn.red{background:var(--er);color:#1a0505}"+
P+".sub.dark{color:var(--pg)}"+
P+".badge{background:rgba(var(--pgr),.16);color:var(--pg)}"+
P+".row{border-top-color:var(--pbd)}.mlist button{border-top-color:var(--pbd)}"+
P+".dot{border-color:var(--pbd)}"+
P+".chip{border-color:var(--pbd);background:rgba(255,255,255,.03)}"+
P+".lb,"+P+".mu{color:var(--pmu)}"+
P+".link{color:var(--pg)}"+
P+".dlg{background:var(--pcard);border:1px solid var(--pbd)}"+
P+".ov{background:rgba(2,5,14,.72)}"+
P+"#toast{background:var(--pg);color:var(--gon);font-weight:700}"+
P+".nbx{background:rgba(var(--pgr),.12);border-color:var(--pg);color:var(--tx)}"+P+".nbx button{color:var(--tx)}"+
P+".nb{background:var(--pg);color:var(--gon)}"+
P+"select.in{background-image:linear-gradient(45deg,transparent 50%,var(--pmu) 50%),linear-gradient(135deg,var(--pmu) 50%,transparent 50%)}"+
/* bottom bar and side menu */
P+"#bar{background:var(--pcard);border-top:1px solid var(--pbd);border-radius:22px 22px 0 0;box-shadow:0 -10px 28px rgba(0,0,0,.4);padding:8px 8px calc(8px + env(safe-area-inset-bottom));gap:4px}"+
P+"#bar button{color:var(--pmu);border-radius:14px;padding:8px 2px;font-weight:600}"+
P+"#bar button.on{background:rgba(var(--pgr),.14);color:var(--pg);font-weight:800}"+
P+"#side{background:var(--pcard);border-right-color:var(--pbd)}"+P+"#side button{color:var(--tx)}"+
P+"#side button.on{background:rgba(var(--pgr),.14);color:var(--pg)}"+
/* home page */
".lkH{padding-top:2px}"+
".lkHi{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:2px 0 16px}"+
".lkGr{color:var(--pg);font-size:15px;font-weight:600}"+
".lkNm{font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif;font-size:36px;font-weight:700;line-height:1.05;color:#fff;margin:4px 0 0;overflow-wrap:anywhere}"+
".lkAv{width:62px;height:62px;border-radius:50%;border:2px solid var(--pg);background:rgba(var(--pgr),.14);color:var(--pg);display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:30px;flex:none;box-shadow:0 0 0 6px rgba(var(--pgr),.07)}"+
".lkSt{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--pbd);background:var(--pcard);border-radius:16px;margin-bottom:16px;font-size:14px;color:var(--pmu)}"+
".lkSt .rl{background:rgba(var(--pgr),.2);color:var(--pg);padding:6px 12px;border-radius:9px;font-weight:800;letter-spacing:.4px;white-space:nowrap}"+
".lkSt .sep{width:1px;height:22px;background:var(--pbd);flex:none}"+
".lkSt .md{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".lkSt .ac{margin-left:auto;color:#3ddc84;font-weight:700;display:flex;align-items:center;gap:7px}"+
".lkSt .ac:before{content:'';width:9px;height:9px;border-radius:50%;background:#3ddc84}"+
".lkGold{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;padding:18px;border-radius:20px;background:linear-gradient(135deg,var(--pg2),var(--pg));color:var(--gon);font:inherit;cursor:pointer;box-shadow:0 12px 28px rgba(var(--pgr),.22);margin-bottom:14px}"+
".lkGold .gi{width:54px;height:54px;border-radius:15px;background:rgba(0,0,0,.16);display:flex;align-items:center;justify-content:center;flex:none}"+
".lkGold b{display:block;font-size:19px}.lkGold small{font-size:14px;opacity:.85}.lkGold .ch{margin-left:auto;opacity:.8}"+
".lkGrid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}"+
".lkSc{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--pcard);border:1px solid var(--pbd);border-radius:22px;padding:58px 12px 16px;color:var(--tx);font:inherit;cursor:pointer;text-align:center}"+
".lkSc .ico{position:absolute;top:14px;left:14px;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--c);overflow:hidden}"+
".lkSc .ico{background:var(--pin);border:1px solid var(--c)}"+
".lkSc .chv{position:absolute;top:20px;right:14px;color:var(--pmu);display:flex}"+
".lkRg{position:relative;width:84px;height:84px;margin:-26px 0 8px}.lkRg b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px}"+
".lkSc>b{font-size:17px}.lkSc small{color:var(--pmu);font-size:14px}"+
".lkAd{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid rgba(var(--pgr),.4);background:var(--pcard);border-radius:20px}"+
".lkAd .gi{width:52px;height:52px;border-radius:14px;background:linear-gradient(135deg,var(--pg2),var(--pg));color:var(--gon);display:flex;align-items:center;justify-content:center;flex:none}"+
".lkAd b{display:block;font-size:18px}.lkAd small{color:var(--pmu);font-size:14px}"+
".lkPill{border:0;border-radius:999px;padding:10px 18px;background:linear-gradient(135deg,var(--pg2),var(--pg));color:var(--gon);font:inherit;font-weight:800;cursor:pointer;flex:none}"+
".lkQh{display:flex;align-items:center;gap:10px;margin:24px 0 14px;font-size:13px;letter-spacing:2.2px;color:var(--pmu);font-weight:800}"+
".lkQh:before{content:'';width:4px;height:18px;border-radius:2px;background:var(--pg)}"+
".lkQ{display:grid;grid-template-columns:repeat(4,1fr);gap:16px 6px;margin-bottom:20px}"+
".lkQ button{border:0;background:none;color:var(--tx);font:inherit;font-size:12.5px;line-height:1.2;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;min-width:0;text-align:center}"+
".lkQ .qi{position:relative;width:62px;height:62px;border-radius:18px;border:1px solid var(--c);color:var(--c);display:flex;align-items:center;justify-content:center;background:var(--pcard)}"+
".lkQ .qi svg{position:relative}"+
"@media(min-width:700px){.lkQ{grid-template-columns:repeat(6,1fr)}}"+
/* admin chooser */
".lkOpts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}"+
".lkOpt{display:flex;flex-direction:column;align-items:center;gap:6px;background:var(--card);color:var(--tx);border:2px solid var(--bd);border-radius:14px;padding:10px 8px 12px;font:inherit;cursor:pointer;text-align:center}"+
".lkOpt.on{border-color:var(--b);box-shadow:0 0 0 3px rgba(29,68,196,.18)}"+P+".lkOpt.on{border-color:var(--pg);box-shadow:0 0 0 3px rgba(var(--pgr),.22)}"+
".lkOpt small{color:var(--mu);font-size:12px;line-height:1.3}"+
".lkSw{display:flex;flex-direction:column;gap:5px;width:100%;height:78px;border-radius:10px;padding:8px;border:1px solid var(--bd)}"+
".lkSw i{display:block;border-radius:5px;flex:1}.lkSw i:first-child{flex:.7}"+
".lkSw.sw1{background:#0a1228}.lkSw.sw1 i{background:#16254d}.lkSw.sw1 i:first-child{background:#f5b800}"+
".lkSw.sw2{background:#f2f5fc}.lkSw.sw2 i{background:#fff;border:1px solid #c9d1e6}.lkSw.sw2 i:first-child{background:#0b2a8f;border:0}";
var st=document.createElement("style");st.id="lkcss";st.textContent=css;document.head.appendChild(st);

window.Look={bind:function(b){brandRef=b},apply:apply,on:on,mode:mode,home:home,picker:picker,select:select};

/* apply straight away, before Firebase loads, so there is no light flash */
try{
 var cfg=(window.SCHOOL_CONFIG&&window.SCHOOL_CONFIG.defaults)||{},sv={};
 try{sv=JSON.parse(localStorage.getItem("brand")||"{}")}catch(_){}
 brandRef=Object.assign({},cfg,sv);apply(brandRef)
}catch(_){}
})();
