/* APP LOOK
   Three looks:  Dark  |  Light  |  Classic
   Dark and Light have exactly the same layout and features (greeting, Enter scores, counts,
   notices, quick access). Only the colours change. They are built from the school's main colour
   and second colour, so when the admin changes a colour the whole app follows.
   Icon size: Small | Medium | Large (bigger icons are easier to see and tap).

   Who chooses:
   - The admin chooses for the whole school on the School page.
   - Every phone (teachers too) can choose its own on the Appearance page, or with the
     Light / Dark button on the Home page. "School's choice" follows the school.
   Nothing to edit here for a new school. */
(function(){
"use strict";
var brandRef=null;

/* ---------- small helpers ---------- */
function hx(h){var n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
function toH(a){return"#"+a.map(function(x){return Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")}).join("")}
function mix(a,b,t){var A=hx(a),B=hx(b);return toH(A.map(function(x,i){return x+(B[i]-x)*t}))}
function lum(h){var c=hx(h);return(.299*c[0]+.587*c[1]+.114*c[2])/255}
function ok(c,d){return/^#[0-9a-f]{6}$/i.test(c||"")?c:d}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pget(k){try{return localStorage.getItem(k)||""}catch(_){return""}}
function pset(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(_){}}

/* ---------- which look and which icon size ---------- */
var LOOKS=["dark","light","auto","classic"],SIZES=["s","m","l"];
function norm(v){if(v==="portal")return"dark";return LOOKS.indexOf(v)>-1?v:""}
function mode(b){return norm(pget("p_look"))||norm(b&&b.look)||"dark"}
function size(b){var p=pget("p_isz"),s=b&&b.isz;return SIZES.indexOf(p)>-1?p:(SIZES.indexOf(s)>-1?s:"m")}
function sysDark(){try{return window.matchMedia("(prefers-color-scheme: dark)").matches}catch(_){return false}}
function resolved(m){return m==="auto"?(sysDark()?"dark":"light"):m}
function on(){return document.documentElement.classList.contains("lk-portal")}
function isDark(){return document.documentElement.classList.contains("lk-dark")}

/* ---------- colours ---------- */
/* Pure screen colours (like #0000ff blue or #ffff00 yellow) look cartoonish. These two helpers
   keep the school's colour but soften it into a calm navy / gold for the Dark and Light looks. */
function toHsl(h){var c=hx(h).map(function(x){return x/255}),mx=Math.max(c[0],c[1],c[2]),mn=Math.min(c[0],c[1],c[2]),l=(mx+mn)/2,d=mx-mn,hh=0,ss=0;
 if(d){ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===c[0]?((c[1]-c[2])/d+(c[1]<c[2]?6:0)):mx===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;hh*=60}
 return[hh,ss,l]}
function fromHsl(h,s,l){h=((h%360)+360)%360;var a=s*Math.min(l,1-l);function f(n){var k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))}
 return toH([f(0)*255,f(8)*255,f(4)*255])}
function tameMain(c){var t=toHsl(c),h=t[0],s=t[1],l=t[2];
 if(s<.12)return c; /* greys and blacks stay as they are */
 if(h>=232&&h<=252)h=228; /* pure blue becomes navy blue */
 return fromHsl(h,Math.min(s,.72),Math.max(.18,Math.min(l,.36)))}
function tameGold(c){var t=toHsl(c),h=t[0],s=t[1],l=t[2];
 if(s<.12)return c;
 if(h>=50&&h<=70)h=45; /* pure yellow becomes gold */
 return fromHsl(h,Math.min(s,.85),Math.max(.42,Math.min(l,.56)))}

var KEYS=["pbg","phd","pcard","pin","pbd","pmu","ptx","pt","pg","pgr","gon","pbtn","pbon","perr","pok"];
function palette(b,dk){
 var c=tameMain(ok(b.colour,"#0b2a8f")),g=tameGold(ok(b.colour2,"#f5b800")),v={};
 if(dk){
  var gl=lum(g)<.5?mix(g,"#ffffff",.55):g,bg=mix(c,"#05080f",.84),card=mix(c,"#0e1527",.82);
  v.pbg=bg;v.phd=mix(c,"#000000",.5);v.pcard=card;v.pin=mix(card,bg,.55);
  v.pbd=mix(card,"#ffffff",.2);v.pmu=mix(card,"#ffffff",.72);v.ptx="#f3f6fd";
  v.pt=gl;v.pg=gl;v.gon=lum(gl)>.5?"#1a1405":"#ffffff";v.pbtn=gl;v.pbon=v.gon;
  v.perr="#ff8a80";v.pok="#4ade80"
 }else{
  var tc=c;if(lum(tc)>.4)tc=mix(tc,"#000000",.45);if(lum(tc)>.4)tc=mix(tc,"#000000",.4);
  v.pbg=mix(c,"#ffffff",.94);v.phd=lum(c)>.55?mix(c,"#000000",.4):c;v.pcard="#ffffff";v.pin=mix(c,"#ffffff",.97);
  v.pbd=mix(c,"#ffffff",.78);v.pmu="#505a70";v.ptx="#141a2c";
  v.pt=tc;v.pg=g;v.gon=lum(g)>.5?"#1a1405":"#ffffff";v.pbtn=tc;v.pbon="#ffffff";
  v.perr="#c62828";v.pok="#1b8f3a"
 }
 v.pgr=hx(v.pt).join(",");
 return v
}

function apply(b){
 b=b||brandRef||{};
 var root=document.documentElement,m=mode(b),r=resolved(m),portal=m!=="classic";
 root.setAttribute("data-isz",size(b));
 root.classList.toggle("lk-portal",portal);
 root.classList.toggle("lk-dark",portal&&r==="dark");
 root.classList.toggle("lk-light",portal&&r==="light");
 if(!portal){KEYS.forEach(function(k){root.style.removeProperty("--"+k)});syncTog();return}
 var v=palette(b,r==="dark");
 KEYS.forEach(function(k){root.style.setProperty("--"+k,v[k])});
 var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=v.phd;
 syncTog()
}

/* ---------- icons used only here ---------- */
function svg(p,s){return'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
var MOON='<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
var CHEV='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

/* Light / Dark button on the Home page: its words say what you will switch TO */
function togInner(){var d=isDark();return svg(d?SUN:MOON,20)+'<span>'+(d?"Light":"Dark")+'</span>'}
function togBtn(){return'<button type="button" class="lkTg" data-lkt="1" aria-label="Switch the look between light and dark">'+togInner()+'</button>'}
function syncTog(){document.querySelectorAll("[data-lkt]").forEach(function(e){e.innerHTML=togInner()})}

/* ---------- the Home page (same for Dark and Light) ---------- */
/* d: {name, role, hello, mid, nClass, nSub, nNote, subClass, subSub, goClass, goSub, items:[{id,t,svg}], iScore, iClass, iSub, iNote} */
function home(d){
 var ini=esc((d.name||"?").trim().charAt(0).toUpperCase());
 return'<div class="lkH">'+
 '<div class="lkHi"><div class="lkHt"><div class="lkGr">'+esc(d.hello)+'</div><h2 class="lkNm">'+esc(d.name)+'</h2></div>'+togBtn()+'<div class="lkAv">'+ini+'</div></div>'+
 '<div class="lkSt"><span class="rl">'+esc(d.role)+'</span><span class="md">'+esc(d.mid)+'</span></div>'+
 '<button type="button" class="lkGold" data-nav="scores"><span class="gi">'+d.iScore+'</span><span class="gt"><b>Enter scores</b><small>Tap to record class scores</small></span><span class="ch">'+CHEV+'</span></button>'+
 '<div class="lkGrid2">'+
  '<button type="button" class="lkSc" data-nav="'+esc(d.goClass)+'"><span class="tp"><span class="ico">'+d.iClass+'</span><span class="chv">'+CHEV+'</span></span><span class="nm">'+esc(d.nClass)+'</span><b>Classes</b><small>'+esc(d.subClass)+'</small></button>'+
  '<button type="button" class="lkSc" data-nav="'+esc(d.goSub)+'"><span class="tp"><span class="ico">'+d.iSub+'</span><span class="chv">'+CHEV+'</span></span><span class="nm">'+esc(d.nSub)+'</span><b>Subjects</b><small>'+esc(d.subSub)+'</small></button>'+
 '</div>'+
 '<div class="lkAd"><span class="gi">'+d.iNote+'</span><span class="grow"><b>Notices</b><small>'+(d.nNote?d.nNote+" from the school":"School messages for staff")+'</small></span><button type="button" class="lkPill" data-nav="notices">Open</button></div>'+
 '<div class="lkQh">Quick access</div>'+
 '<div class="lkQ">'+d.items.map(function(n){return'<button type="button" class="lkT" data-nav="'+esc(n.id)+'"><span class="qi">'+n.svg+'</span><span class="ql">'+esc(n.t)+'</span></button>'}).join("")+'</div>'+
 '</div>'
}

/* ---------- choosers ---------- */
function opt(attrs,isOn,name,desc,cls){
 return'<button type="button" class="lkOpt'+(isOn?" on":"")+'" '+attrs+'><span class="lkSw '+cls+'"><i></i><i></i><i></i></span><b>'+name+'</b><small>'+desc+'</small></button>'
}
function szBtns(cur,schoolLevel){
 var L=[["s","Small"],["m","Medium"],["l","Large"]];
 if(!schoolLevel)L.unshift(["","School's choice"]);
 return'<div class="lkSz">'+L.map(function(x){
  var a=schoolLevel?'data-act="lkSize" data-k="'+x[0]+'"':'data-lkp="isz" data-v="'+x[0]+'"';
  return'<button type="button" class="lkS'+(x[0]===cur?" on":"")+'" '+a+'>'+x[1]+'</button>'}).join("")+'</div>'
}

/* admin chooser (School page) */
function picker(b){
 var cur=norm(b&&b.look)||"dark",sz=SIZES.indexOf(b&&b.isz)>-1?b.isz:"m";
 function o(k,n,d,cls){return opt('data-act="lkPick" data-k="'+k+'"',k===cur,n,d,cls)}
 return'<div class="box"><h3>App look</h3><p class="mu sm">Dark and Light have the same layout and the same features. Only the colours change. Every phone, teachers too, can choose its own on the Appearance page.</p>'+
  '<div class="lkOpts">'+o("dark","Dark","Navy screens, easy at night","sw1")+o("light","Light","White screens, easy in daylight","sw2")+o("classic","Classic","The plain simple look","sw4")+'</div>'+
  '<h3 style="margin-top:18px">Icon size</h3><p class="mu sm">Bigger icons are easier to see and tap. Every phone can change this too.</p>'+
  szBtns(sz,true)+'</div>'
}
function select(k){
 k=norm(k)||"dark";
 document.querySelectorAll('.lkOpt[data-act="lkPick"]').forEach(function(c){c.classList.toggle("on",c.getAttribute("data-k")===k)})
}
function selectSize(k){
 document.querySelectorAll('.lkS[data-act="lkSize"]').forEach(function(c){c.classList.toggle("on",c.getAttribute("data-k")===k)})
}

/* phone chooser (Appearance page, for every user including teachers) */
function phoneBox(){
 var l=norm(pget("p_look")),s=SIZES.indexOf(pget("p_isz"))>-1?pget("p_isz"):"";
 function o(v,n,d,cls){return opt('data-lkp="look" data-v="'+v+'"',v===l,n,d,cls)}
 var P1=['<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>','<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>','<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>','<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'];
 var pv=P1.map(function(p){return'<span class="qi">'+svg(p,24)+'</span>'}).join("");
 return'<div class="box"><h3>Screen style on my phone</h3><p class="mu sm">Dark and Light have the same features. Pick the one that is easiest for you to read. Only this phone changes.</p>'+
  '<div class="lkOpts">'+o("","School's choice","Follow the school","sw0")+o("dark","Dark","Navy screens","sw1")+o("light","Light","White screens","sw2")+o("auto","Follow phone","Light by day, dark at night","sw3")+o("classic","Classic","Plain simple look","sw4")+'</div></div>'+
  '<div class="box"><h3>Icon size on my phone</h3><p class="mu sm">Choose Large if the icons are hard to see. Look at the bottom bar and the Home page to see the change.</p>'+
  szBtns(s,false)+'<div class="lkPv" aria-hidden="true">'+pv+'</div></div>'
}
function markPhone(){
 var l=norm(pget("p_look")),s=SIZES.indexOf(pget("p_isz"))>-1?pget("p_isz"):"";
 document.querySelectorAll('.lkOpt[data-lkp="look"]').forEach(function(c){c.classList.toggle("on",c.getAttribute("data-v")===l)});
 document.querySelectorAll('.lkS[data-lkp="isz"]').forEach(function(c){c.classList.toggle("on",c.getAttribute("data-v")===s)})
}

/* ready-made colours for the School page (the phone's own colour picker has no navy or gold) */
var MAINS=[["#0b2a8f","Navy blue"],["#0a1f44","Deep navy"],["#1d44c4","Royal blue"],["#0f766e","Teal"],["#14532d","Forest green"],["#7a1230","Maroon"],["#5b21b6","Purple"],["#1f2937","Charcoal"]];
var GOLDS=[["#d4a017","Gold"],["#f5b800","Bright gold"],["#e8710a","Orange"],["#c9a227","Old gold"],["#9ca3af","Silver"],["#38bdf8","Sky blue"],["#c62828","Red"],["#22a559","Green"]];
function swatches(id,kind){
 return'<div class="lkSwt" role="group" aria-label="Ready-made colours">'+(kind==="gold"?GOLDS:MAINS).map(function(x){return'<button type="button" class="lkSwB" data-lksw="'+id+'" data-c="'+x[0]+'" style="background:'+x[0]+'" aria-label="'+x[1]+'" title="'+x[1]+'"></button>'}).join("")+'</div>'
}

/* one click listener for the phone buttons and the Home Light/Dark button */
document.addEventListener("click",function(e){
 var w=e.target.closest&&e.target.closest("[data-lksw]");
 if(w){var inp=document.getElementById(w.getAttribute("data-lksw"));if(inp){inp.value=w.getAttribute("data-c");inp.dispatchEvent(new Event("input",{bubbles:true}));inp.dispatchEvent(new Event("change",{bubbles:true}))}return}
 var t=e.target.closest&&e.target.closest("[data-lkt]");
 if(t){pset("p_look",isDark()?"light":"dark");apply();markPhone();return}
 var p=e.target.closest&&e.target.closest("[data-lkp]");
 if(p){var k=p.getAttribute("data-lkp");pset(k==="look"?"p_look":"p_isz",p.getAttribute("data-v"));apply();markPhone()}
});
try{var mq=window.matchMedia("(prefers-color-scheme: dark)"),fn=function(){if(mode(brandRef||{})==="auto")apply()};mq.addEventListener?mq.addEventListener("change",fn):mq.addListener(fn)}catch(_){}

/* ---------- styles ---------- */
var P="html.lk-portal ";
var css=`
/* icon sizes (every look). Medium is the normal size. */
html{--qi:64px;--qg:28px;--qmin:94px;--ql:13px;--bi:22px;--ri:19px}
html[data-isz=s]{--qi:50px;--qg:22px;--qmin:74px;--ql:12px;--bi:19px;--ri:16px}
html[data-isz=l]{--qi:84px;--qg:38px;--qmin:136px;--ql:15.5px;--bi:30px;--ri:26px}
html[data-isz] #bar button .ic{width:var(--bi);height:var(--bi)}
html[data-isz] #side button .ic{width:calc(var(--bi) - 2px);height:calc(var(--bi) - 2px)}
html[data-isz] #view .row .icb .ic{width:var(--ri);height:var(--ri)}
html[data-isz=l] #bar button{font-size:12.5px}
html[data-isz=l] #view .row .icb{padding:11px}

/* colours: same names the rest of the app already uses */
${P}{--bg:var(--pbg);--card:var(--pcard);--tx:var(--ptx);--mu:var(--pmu);--bd:var(--pbd);--lk:var(--pt);--er:var(--perr);--ok:var(--pok)}
html.lk-dark{color-scheme:dark}html.lk-light{color-scheme:light}
${P}body{background:var(--pbg)!important;color:var(--ptx)}

/* top bar: flat colour, no gradient */
${P}#top{background:var(--phd);border-bottom:1px solid var(--pbd);box-shadow:none;gap:10px;padding-bottom:10px}
${P}#top .tt b{font-size:16px;font-weight:700;letter-spacing:.3px;color:#fff}
${P}#top .tt span{color:rgba(255,255,255,.8);font-size:13px;font-weight:500;letter-spacing:0;text-transform:none}
${P}#top .bLogo.tiny{width:44px;height:44px;border:0;border-radius:12px;background:#fff;padding:3px;overflow:hidden;box-sizing:border-box}
${P}#top .bLogo.tiny img{width:100%;height:100%;object-fit:contain;border-radius:9px;display:block}
${P}#top .bLogo.tiny.ini{color:#fff;background:rgba(255,255,255,.14)}
${P}#top .icb{width:44px;height:44px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.12);border-radius:12px;color:#fff;align-items:center;justify-content:center;position:relative;margin:0;padding:0}
${P}#top #bk{margin-left:0}
#bell{display:none}${P}#bell{display:inline-flex}
#bellN{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;border-radius:10px;background:#e5342a;color:#fff;font:700 11px/19px system-ui,sans-serif;font-style:normal;text-align:center;padding:0 5px}

/* cards, fields, buttons */
${P}.box{background:var(--pcard);border:1px solid var(--pbd);border-radius:14px;box-shadow:none}
html.lk-light.lk-portal .box,html.lk-light.lk-portal .card{box-shadow:0 1px 2px rgba(20,26,44,.07)}
${P}.card{background:var(--pcard);border:1px solid var(--pbd);box-shadow:none}
${P}.in,${P}.fld{background-color:var(--pin);border-color:var(--pbd);color:var(--ptx)}
${P}.in:focus,${P}.fld:focus-within{border-color:var(--pt);box-shadow:0 0 0 3px rgba(var(--pgr),.22)}
${P}.in::placeholder,${P}.fld input::placeholder{color:var(--pmu);opacity:.85}
${P}select.in{background-repeat:no-repeat;background-position:right 14px center;background-size:14px 14px;padding-right:42px}
html.lk-dark.lk-portal select.in{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23d5dcee' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")}
html.lk-light.lk-portal select.in{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23505a70' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")}
${P}.btn{background:var(--pbtn);color:var(--pbon);box-shadow:none}
${P}.btn.ghost{background:none;color:var(--pt);border:1.5px solid var(--pt)}
${P}.btn.red{background:var(--perr);color:#fff}
${P}.sub.dark{color:var(--pt)}
${P}.badge{background:rgba(var(--pgr),.14);color:var(--pt)}
${P}.row{border-top-color:var(--pbd)}${P}.mlist button{border-top-color:var(--pbd)}
${P}.dot{border-color:var(--pbd)}
${P}.chip{border-color:var(--pbd);background:none}
${P}.lb,${P}.mu{color:var(--pmu)}
${P}.link{color:var(--pt)}
${P}.dlg{background:var(--pcard);border:1px solid var(--pbd)}
${P}.ov{background:rgba(0,0,0,.55)}
${P}#toast{background:var(--ptx);color:var(--pcard);font-weight:600}
${P}.nbx{background:rgba(var(--pgr),.1);border-color:var(--pt);color:var(--ptx)}${P}.nbx button{color:var(--ptx)}
${P}.nb{background:var(--pg);color:var(--gon)}
${P}.seg button{background:var(--pcard);border-color:var(--pbd);color:var(--ptx)}
${P}.seg button.on{background:var(--pbtn);border-color:var(--pbtn);color:var(--pbon);box-shadow:none}

/* bottom bar and side menu */
${P}#bar{background:var(--pcard);border-top:1px solid var(--pbd);border-radius:0;box-shadow:none;padding:6px 6px calc(6px + env(safe-area-inset-bottom));gap:2px}
${P}#bar button{color:var(--pmu);border-radius:12px;padding:7px 2px;font-size:12px;font-weight:600}
${P}#bar button.on{background:rgba(var(--pgr),.14);color:var(--pt);font-weight:700}
${P}#side{background:var(--pcard);border-right-color:var(--pbd)}${P}#side button{color:var(--ptx)}
${P}#side button.on{background:rgba(var(--pgr),.14);color:var(--pt)}

/* Home page: plain flat cards, clear text */
.lkH{padding-top:2px}
.lkHi{display:flex;align-items:center;gap:10px;margin:2px 0 14px}
.lkHt{flex:1;min-width:0}
.lkGr{color:var(--pmu);font-size:15px;font-weight:600}
.lkNm{font-size:28px;font-weight:700;line-height:1.15;color:var(--ptx);margin:2px 0 0;overflow-wrap:anywhere}
.lkAv{width:46px;height:46px;border-radius:50%;background:rgba(var(--pgr),.14);color:var(--pt);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;flex:none}
.lkTg{display:flex;align-items:center;gap:6px;flex:none;border:1px solid var(--pbd);background:var(--pcard);color:var(--ptx);border-radius:12px;padding:0 12px;min-height:44px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.lkSt{display:flex;align-items:center;gap:12px;padding:11px 14px;border:1px solid var(--pbd);background:var(--pcard);border-radius:14px;margin-bottom:14px;font-size:15px;color:var(--pmu)}
.lkSt .rl{background:rgba(var(--pgr),.14);color:var(--pt);padding:5px 12px;border-radius:8px;font-weight:700;white-space:nowrap}
.lkSt .md{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ptx)}
.lkGold{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;padding:16px;border-radius:16px;background:var(--pg);color:var(--gon);font:inherit;cursor:pointer;margin-bottom:12px}
.lkGold .gi,.lkAd .gi{width:calc(var(--qi)*.85);height:calc(var(--qi)*.85);border-radius:14px;background:rgba(0,0,0,.14);display:flex;align-items:center;justify-content:center;flex:none}
.lkGold .gi .ic,.lkAd .gi .ic{width:calc(var(--qg)*.95);height:calc(var(--qg)*.95)}
.lkGold .gt{display:flex;flex-direction:column;min-width:0}
.lkGold b{font-size:19px}.lkGold small{font-size:14px;opacity:.9}.lkGold .ch{margin-left:auto}
.lkGrid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
.lkSc{display:flex;flex-direction:column;align-items:flex-start;gap:2px;background:var(--pcard);border:1px solid var(--pbd);border-radius:16px;padding:14px;color:var(--ptx);font:inherit;cursor:pointer;text-align:left}
.lkSc .tp{display:flex;align-items:center;justify-content:space-between;width:100%;margin-bottom:6px}
.lkSc .ico{width:calc(var(--qi)*.68);height:calc(var(--qi)*.68);border-radius:12px;background:rgba(var(--pgr),.14);color:var(--pt);display:flex;align-items:center;justify-content:center}
.lkSc .ico .ic{width:calc(var(--qg)*.8);height:calc(var(--qg)*.8)}
.lkSc .chv{color:var(--pmu);display:flex}
.lkSc .nm{font-size:34px;font-weight:700;line-height:1.1;color:var(--ptx)}
.lkSc>b{font-size:17px}.lkSc small{color:var(--pmu);font-size:14px}
.lkAd{display:flex;align-items:center;gap:14px;padding:14px;border:1px solid var(--pbd);background:var(--pcard);border-radius:16px}
.lkAd .gi{background:var(--pg);color:var(--gon)}
.lkAd b{display:block;font-size:18px}.lkAd small{color:var(--pmu);font-size:14px}
.lkPill{border:0;border-radius:12px;padding:11px 18px;min-height:44px;background:var(--pbtn);color:var(--pbon);font:inherit;font-size:15px;font-weight:700;cursor:pointer;flex:none}
.lkQh{margin:22px 0 10px;font-size:17px;font-weight:700;color:var(--ptx)}
.lkQ{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--qmin),1fr));gap:10px;margin-bottom:20px}
.lkT{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:8px;padding:12px 4px;background:var(--pcard);border:1px solid var(--pbd);border-radius:16px;color:var(--ptx);font:inherit;cursor:pointer;min-width:0;text-align:center}
.qi{width:var(--qi);height:var(--qi);border-radius:16px;background:rgba(var(--pgr),.14);color:var(--pt);display:flex;align-items:center;justify-content:center;flex:none}
.qi .ic,.qi svg{width:var(--qg);height:var(--qg)}
.ql{font-size:var(--ql);font-weight:600;line-height:1.2;overflow-wrap:anywhere}
.lkT:active,.lkSc:active,.lkTg:active,.lkOpt:active{filter:brightness(.94)}
@media(min-width:700px){.lkQ{grid-template-columns:repeat(auto-fill,minmax(calc(var(--qmin) + 10px),1fr))}}

.lkSwt{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 4px}
.lkSwB{width:42px;height:42px;border-radius:50%;border:2px solid var(--bd);cursor:pointer;padding:0}
.lkSwB:active{transform:scale(.94)}
/* choosers (School page and Appearance page) */
.lkOpts{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px;margin-top:10px}
.lkOpt{display:flex;flex-direction:column;align-items:center;gap:6px;background:var(--card);color:var(--tx);border:2px solid var(--bd);border-radius:14px;padding:10px 8px 12px;font:inherit;cursor:pointer;text-align:center}
.lkOpt.on{border-color:var(--b);box-shadow:0 0 0 3px rgba(29,68,196,.18)}${P}.lkOpt.on{border-color:var(--pt);box-shadow:0 0 0 3px rgba(var(--pgr),.22)}
.lkOpt small{color:var(--mu);font-size:12.5px;line-height:1.3}
.lkOpt.on b:after{content:" \\2713"}
.lkSw{display:flex;flex-direction:column;gap:5px;width:100%;height:70px;border-radius:10px;padding:8px;border:1px solid #9aa5c4}
.lkSw i{display:block;border-radius:5px;flex:1}.lkSw i:first-child{flex:.7}
.lkSw.sw0{background:#d9deea}.lkSw.sw0 i{background:#eef1f8}.lkSw.sw0 i:first-child{background:#aab3c8}
.lkSw.sw1{background:#0a1228}.lkSw.sw1 i{background:#1b2a55}.lkSw.sw1 i:first-child{background:#f5b800}
.lkSw.sw2{background:#eef2fb}.lkSw.sw2 i{background:#fff;border:1px solid #c9d1e6}.lkSw.sw2 i:first-child{background:#f5b800;border:0}
.lkSw.sw3{background:linear-gradient(90deg,#0a1228 50%,#eef2fb 50%)}.lkSw.sw3 i{background:rgba(128,140,175,.55)}.lkSw.sw3 i:first-child{background:#f5b800}
.lkSw.sw4{background:#f2f5fc}.lkSw.sw4 i{background:#fff;border:1px solid #c9d1e6}.lkSw.sw4 i:first-child{background:#0b2a8f;border:0}
.lkSz{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;margin-top:10px}
.lkS{padding:12px 8px;min-height:46px;border-radius:12px;border:2px solid var(--bd);background:var(--card);color:var(--tx);font:inherit;font-size:15px;font-weight:700;cursor:pointer}
.lkS.on{border-color:var(--b);background:rgba(29,68,196,.1)}${P}.lkS.on{border-color:var(--pt);background:rgba(var(--pgr),.14);color:var(--pt)}
.lkPv{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.lkPv .qi{background:rgba(29,68,196,.1);color:var(--b)}${P}.lkPv .qi{background:rgba(var(--pgr),.14);color:var(--pt)}
`;
var st=document.createElement("style");st.id="lkcss";st.textContent=css;document.head.appendChild(st);

window.Look={bind:function(b){brandRef=b},apply:apply,on:on,mode:mode,home:home,picker:picker,select:select,selectSize:selectSize,phoneBox:phoneBox,swatches:swatches,markPhone:markPhone};

/* apply straight away, before Firebase loads, so there is no flash */
try{
 var cfg=(window.SCHOOL_CONFIG&&window.SCHOOL_CONFIG.defaults)||{},sv={};
 try{sv=JSON.parse(localStorage.getItem("brand")||"{}")}catch(_){}
 brandRef=Object.assign({},cfg,sv);apply(brandRef)
}catch(_){}
})();
