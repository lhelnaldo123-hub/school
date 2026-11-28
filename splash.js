/* START SCREEN DESIGNS - ready-made looks that follow the school colours.
   The admin picks a design on the School page. The design is already made: the
   colours (main + second colour) flow through every part of it and blend.
   Nothing to edit here for a new school. */
(function(){
"use strict";
var DESIGNS=[
 {k:"wave",n:"Campus Wave",d:"Soft light, curved bands, laurel and books"},
 {k:"crest",n:"Golden Crest",d:"Rich colour, glow and golden laurel"},
 {k:"classic",n:"Classic",d:"Smooth colour with the logo"}
];
var DEF="wave",brandRef=null;

/* ---------- colour helpers ---------- */
function hx(h){var n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
function toH(a){return"#"+a.map(function(x){return Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")}).join("")}
function mix(a,b,t){var A=hx(a),B=hx(b);return toH(A.map(function(x,i){return x+(B[i]-x)*t}))}
function lum(h){var c=hx(h);return(.299*c[0]+.587*c[1]+.114*c[2])/255}
function ok(c,d){return/^#[0-9a-f]{6}$/i.test(c||"")?c:d}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function initials(t){return(t||"S").split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0]}).join("").toUpperCase()}

function vars(b){
 var c=ok(b.colour,"#0b2a8f"),c2=ok(b.colour2,"#f5b800"),light=lum(c)>.58;
 return"--sb:"+c+";--sb2:"+mix(c,"#ffffff",.2)+";--sd:"+mix(c,"#000000",.5)+
  ";--s2:"+c2+";--st1:"+mix(c,"#ffffff",.94)+";--st2:"+mix(c,"#ffffff",.84)+
  ";--slf:"+mix(c,"#ffffff",.32)+";--son:"+(light?"#1b2133":"#ffffff")+
  ";--stx:"+mix(c,"#000000",light?.75:.5)
}

/* ---------- drawings (all coloured by the variables above) ---------- */
function wreath(fill,stem,star){
 var cx=100,cy=106,r=78,i,s="",P=function(f){var a=f*Math.PI/180;return[cx-r*Math.sin(a),cy+r*Math.cos(a)]};
 for(i=0;i<9;i++){
  var f=14+i*17,p=P(f),T=f-180,k=.95+.25*Math.sin(Math.PI*i/8);
  s+='<path transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+(T-34).toFixed(0)+') scale('+k.toFixed(2)+')" d="M0 0C5-7 17-7 24 0C17 7 5 7 0 0Z"/>';
  s+='<path transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+(T+34).toFixed(0)+') scale('+(k*.9).toFixed(2)+')" d="M0 0C5-7 17-7 24 0C17 7 5 7 0 0Z"/>';
 }
 var a=P(8),z=P(152),arc='<path d="M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+'A78 78 0 0 1 '+z[0].toFixed(1)+' '+z[1].toFixed(1)+'" fill="none" stroke="'+stem+'" stroke-width="2.4" stroke-linecap="round"/>';
 var side='<g>'+arc+'<g fill="'+fill+'">'+s+'</g></g>',pts=[];
 for(i=0;i<10;i++){var rr=i%2?4.8:11.5,an=(-90+i*36)*Math.PI/180;pts.push((100+rr*Math.cos(an)).toFixed(1)+","+(16+rr*Math.sin(an)).toFixed(1))}
 return'<svg class="wsv" viewBox="0 0 200 200" aria-hidden="true">'+side+'<g transform="translate(200 0) scale(-1 1)">'+side+'</g>'+
  '<polygon points="'+pts.join(" ")+'" fill="'+star+'"/>'+
  '<path d="M52 186Q100 168 148 186" fill="none" stroke="'+star+'" stroke-width="3.5" stroke-linecap="round"/></svg>'
}
function branch(){
 var L=[[15,32,20,1.3,0],[30,36,-50,1.2,1],[50,40,15,1.4,2],[62,42,-55,1.3,0],[85,38,10,1.3,1],[95,44,-45,1.3,2],[115,46,40,1.2,0],[125,58,-30,1.2,1],[145,66,50,1.2,2],[150,80,-20,1.1,0],[170,90,60,1,1],[60,20,-70,1,2],[100,26,-80,1,0],[40,55,70,1.1,1],[80,60,80,1,2]],
  fills=["var(--slf)","var(--sb2)","var(--sb)"];
 return'<svg viewBox="0 0 220 190" aria-hidden="true"><path d="M-5 30C50 40 110 30 175 95" fill="none" stroke="var(--sd)" stroke-width="3" stroke-linecap="round"/>'+
  L.map(function(l){return'<path transform="translate('+l[0]+' '+l[1]+') rotate('+l[2]+') scale('+l[3]+')" fill="'+fills[l[4]]+'" opacity=".92" d="M0 0C5-7 17-7 24 0C17 7 5 7 0 0Z"/>'}).join("")+'</svg>'
}
function topWave(u){
 return'<svg viewBox="0 0 300 130" aria-hidden="true"><defs><linearGradient id="'+u+'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--sb2)"/><stop offset="1" style="stop-color:var(--sd)"/></linearGradient></defs>'+
  '<path d="M60 0C130 48 220 52 300 108L300 78C230 34 150 34 95 0Z" fill="var(--slf)" opacity=".55"/>'+
  '<path d="M95 0C150 34 230 34 300 78L300 0Z" fill="url(#'+u+'a)"/>'+
  '<path d="M92 0C150 36 232 38 300 84" fill="none" stroke="var(--s2)" stroke-width="3.5" stroke-linecap="round"/>'+
  '<path d="M60 0C130 48 220 52 300 108" fill="none" stroke="var(--s2)" stroke-width="2" opacity=".85" stroke-linecap="round"/></svg>'
}
function botWave(u){
 return'<svg viewBox="0 0 400 130" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sd)"/><stop offset="1" style="stop-color:var(--sb2)"/></linearGradient></defs>'+
  '<path d="M0 60C110 20 230 110 400 40L400 130L0 130Z" fill="var(--slf)" opacity=".5"/>'+
  '<path d="M0 88C110 56 250 120 400 70L400 130L0 130Z" fill="url(#'+u+'b)"/>'+
  '<path d="M0 80C110 48 250 112 400 62" fill="none" stroke="var(--s2)" stroke-width="3" vector-effect="non-scaling-stroke"/>'+
  '<path d="M0 66C110 30 240 104 400 46" fill="none" stroke="var(--s2)" stroke-width="2" opacity=".8" vector-effect="non-scaling-stroke"/></svg>'
}
function building(u){
 return'<svg viewBox="0 0 520 140" aria-hidden="true"><defs><pattern id="'+u+'w" width="26" height="30" patternUnits="userSpaceOnUse"><rect x="5" y="6" width="14" height="16" rx="1" fill="#fff"/></pattern></defs>'+
  '<rect x="10" y="62" width="500" height="78" fill="var(--sb)"/><rect x="10" y="62" width="500" height="78" fill="url(#'+u+'w)"/>'+
  '<rect x="190" y="30" width="140" height="110" fill="var(--sb)"/><rect x="190" y="30" width="140" height="110" fill="url(#'+u+'w)"/>'+
  '<polygon points="180,32 260,4 340,32" fill="var(--sd)"/><rect x="0" y="52" width="520" height="12" fill="var(--sd)"/></svg>'
}
function books(){
 return'<svg viewBox="0 0 230 150" aria-hidden="true">'+
  '<rect x="4" y="112" width="170" height="26" rx="4" fill="#f3e6c4"/><rect x="4" y="112" width="170" height="8" rx="3" fill="var(--sb)"/><rect x="4" y="136" width="170" height="3" fill="var(--s2)"/>'+
  '<rect x="14" y="86" width="150" height="26" rx="4" fill="#f7edd2"/><rect x="14" y="86" width="150" height="8" rx="3" fill="var(--sd)"/><rect x="14" y="110" width="150" height="3" fill="var(--s2)"/>'+
  '<polygon points="22,46 92,26 162,46 92,66" fill="#1b1b1f"/><path d="M48 56V78C66 90 118 90 136 78V56L92 70Z" fill="#26262c"/>'+
  '<path d="M92 46L152 52V84" fill="none" stroke="var(--s2)" stroke-width="3" stroke-linecap="round"/><rect x="147" y="82" width="10" height="16" rx="3" fill="var(--s2)"/>'+
  '<rect x="180" y="92" width="38" height="46" rx="6" fill="#f6f2e8"/><rect x="180" y="92" width="38" height="6" rx="3" fill="#e3dcc8"/>'+
  '<g stroke-width="5" stroke-linecap="round"><path d="M188 94L180 62" stroke="#d94a3a"/><path d="M195 94L196 56" stroke="#f1b90f"/><path d="M202 94L212 60" stroke="#2a74d6"/><path d="M209 94L224 70" stroke="#2e9b4a"/></g></svg>'
}

/* ---------- the three designs ---------- */
function logoHtml(b){return b.logo?'<img alt="" src="'+esc(b.logo)+'">':esc(initials(b.name))}
function html(b,k,u){
 var nm=esc(b.name||""),ap=esc(b.appTitle||""),mo=b.motto?'<p class="mo">'+esc(b.motto)+'</p>':"",
  tg=b.tagline?'<p class="tg">'+esc(b.tagline)+'</p>':"",lg=logoHtml(b);
 if(k==="crest")return'<div class="ct"><div class="wr">'+wreath("var(--s2)","var(--s2)","var(--s2)")+'<div class="lg">'+lg+'</div></div>'+
  '<h1 class="nm">'+nm+'</h1><div class="ap"><b>'+ap+'</b></div>'+mo+'<div class="dots"><i></i><i></i><i></i></div></div><div class="gl"></div>';
 if(k==="classic")return'<div class="ct"><div class="lg">'+lg+'</div><h1 class="nm">'+nm+'</h1><div class="ap"><b>'+ap+'</b></div>'+mo+'<div class="dots"><i></i><i></i><i></i></div></div>';
 return'<div class="dc bl">'+building(u)+'</div><div class="dc tl">'+branch()+'</div><div class="dc tr">'+topWave(u)+'</div><div class="dc bw">'+botWave(u)+'</div><div class="dc bk">'+books()+'</div>'+
  '<div class="ct"><div class="wr">'+wreath("var(--sb)","var(--sd)","var(--s2)")+'<div class="lg">'+lg+'</div></div>'+
  '<h1 class="nm">'+nm+'</h1><div class="ap"><b>'+ap+'</b></div>'+mo+'<div class="ld"></div><p class="lt">Loading...</p>'+tg+'</div>'
}

/* ---------- drawing it on screen ---------- */
function pick(b){var k=b&&b.splash;return DESIGNS.some(function(d){return d.k===k})?k:DEF}
function fill(el,b,u,extra){
 var k=pick(b);
 el.className="spx spx-"+k+(extra?" "+extra:"");
 el.setAttribute("style",vars(b));
 el.innerHTML=html(b,k,u)
}
function render(b){
 var el=document.getElementById("splash");if(!el)return;
 b=b||brandRef||{};
 var sig=[pick(b),b.name,b.appTitle,b.motto,b.tagline,b.colour,b.colour2,(b.logo||"").length,(b.logo||"").slice(-24)].join("|");
 if(el.getAttribute("data-sig")===sig)return;
 el.setAttribute("data-sig",sig);
 var keep=el.classList.contains("out")?" out":"";
 fill(el,b,"sp");
 if(keep)el.classList.add("out")
}

/* admin picker: tap a card to choose; previews follow the colour boxes live */
function cardsHtml(b){
 var cur=pick(b);
 return'<div class="spGrid">'+DESIGNS.map(function(d){
  return'<button type="button" class="spCard'+(d.k===cur?" on":"")+'" data-act="spPick" data-k="'+d.k+'"><span class="spMw"><span class="spx spx-'+d.k+' mini" data-spk="'+d.k+'"></span></span><b>'+esc(d.n)+'</b><small>'+esc(d.d)+'</small></button>'
 }).join("")+'</div>'
}
function picker(b){
 return'<div class="box"><h3>Start screen design</h3><p class="mu sm">Choose a ready-made design. It uses your main and second colour automatically, so when you change a colour the whole design changes with it.</p>'+
  cardsHtml(b)+'<div class="inl" style="margin-top:12px"><button type="button" class="btn sm ghost" data-act="spTry">See it full screen</button></div></div>'
}
function paintMinis(){
 var b=Object.assign({},brandRef||{}),c1=document.getElementById("scol"),c2=document.getElementById("scol2");
 if(c1&&c1.value)b.colour=c1.value;if(c2&&c2.value)b.colour2=c2.value;
 var n=document.getElementById("sn"),a=document.getElementById("sa"),m=document.getElementById("sm"),t=document.getElementById("stg");
 if(n&&n.value.trim())b.name=n.value.trim();if(a&&a.value.trim())b.appTitle=a.value.trim();if(m)b.motto=m.value.trim();if(t)b.tagline=t.value.trim();
 document.querySelectorAll(".spx.mini").forEach(function(el){
  var k=el.getAttribute("data-spk");
  el.className="spx spx-"+k+" mini";el.setAttribute("style",vars(b));el.innerHTML=html(b,k,"m"+k)
 })
}
function select(k){document.querySelectorAll(".spCard").forEach(function(c){c.classList.toggle("on",c.getAttribute("data-k")===k)})}
function tryFull(k){
 var el=document.getElementById("splash");if(!el)return;
 var b=Object.assign({},brandRef||{},{splash:k||pick(brandRef)}),c1=document.getElementById("scol"),c2=document.getElementById("scol2");
 if(c1&&c1.value)b.colour=c1.value;if(c2&&c2.value)b.colour2=c2.value;
 el.removeAttribute("data-sig");el.hidden=false;el.classList.remove("out");fill(el,b,"sp");
 setTimeout(function(){el.classList.add("out");setTimeout(function(){el.hidden=true;el.removeAttribute("data-sig");render()},460)},2600)
}
document.addEventListener("input",function(e){
 var id=e.target&&e.target.id;
 if(id==="scol"||id==="scol2"||id==="sn"||id==="sa"||id==="sm"||id==="stg")paintMinis()
});

/* ---------- styles ---------- */
var css=
".spx{position:fixed;inset:0;z-index:90;overflow:hidden;container-type:inline-size;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:24px 20px;transition:opacity .45s}"+
"#splash.out{opacity:0;pointer-events:none}"+
".spx.mini{position:absolute;inset:auto;left:0;top:0;width:360px;height:640px;transform:scale(.42);transform-origin:0 0;pointer-events:none;z-index:0}"+
".spx.mini *{animation:none!important}"+
".spx svg{display:block}.spx h1,.spx p{margin:0}"+
".spx .ct{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;max-width:min(94%,680px);animation:spUp .7s ease both}"+
".spx .dc{position:absolute;pointer-events:none}"+
".spx .wr{position:relative;width:170px;aspect-ratio:1}"+
".spx .wsv{position:absolute;inset:0;width:100%;height:100%}"+
".spx .lg{display:flex;align-items:center;justify-content:center;overflow:hidden;font-weight:800;letter-spacing:1px}"+
".spx .lg img{width:100%;height:100%;object-fit:contain;display:block}"+
".spx .wr .lg{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);width:52%;aspect-ratio:1;border-radius:50%;background:#fff;color:var(--sb);font-size:30px;box-shadow:0 3px 12px rgba(0,0,0,.18);border:3px solid var(--s2)}"+
".spx .nm{font-size:24px;font-size:clamp(20px,7cqw,38px);font-weight:900;letter-spacing:.5px;text-transform:uppercase;line-height:1.12;margin-top:10px}"+
".spx .ap{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:10px}"+
".spx .ap:before,.spx .ap:after{content:'';flex:1;max-width:56px;height:3px;border-radius:2px;background:var(--s2)}"+
".spx .ap b{padding:7px 24px;border-radius:999px;font-size:17px;font-size:clamp(15px,5.2cqw,28px);font-weight:800;text-transform:uppercase;letter-spacing:.6px}"+
".spx .mo{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:17px;font-size:clamp(15px,5cqw,26px);margin-top:12px}"+
".spx .ld{width:52px;height:52px;margin-top:20px;border-radius:50%;background:conic-gradient(var(--sb2) 0 72%,var(--st2) 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));animation:spR 1s linear infinite}"+
".spx .lt{font-weight:800;font-size:22px;font-size:clamp(18px,6cqw,30px);margin-top:8px}"+
".spx .tg{font-style:italic;font-size:14px;opacity:.78;margin-top:2px}"+
".spx .dots{display:flex;gap:8px;margin-top:26px}.spx .dots i{width:10px;height:10px;border-radius:50%;background:currentColor;opacity:.35;animation:dt 1.1s infinite ease-in-out}.spx .dots i:nth-child(2){animation-delay:.18s}.spx .dots i:nth-child(3){animation-delay:.36s}"+
/* Campus Wave */
".spx-wave{background:linear-gradient(180deg,var(--st1),#fff 42%,var(--st2));color:var(--stx);padding-bottom:22%}"+
".spx-wave .tr{top:0;right:0;width:min(78%,460px);z-index:2}"+
".spx-wave .tl{top:0;left:0;width:min(58%,320px);z-index:2;transform-origin:0 0;animation:spSway 6s ease-in-out infinite alternate}"+
".spx-wave .bw{left:0;right:0;bottom:0;height:min(24%,210px);z-index:2}.spx-wave .bw svg{width:100%;height:100%}"+
".spx-wave .bl{right:0;bottom:15%;width:min(86%,600px);opacity:.34;z-index:1}"+
".spx-wave .bk{left:2%;bottom:5%;width:min(42%,230px);z-index:4;animation:spFloat 4s ease-in-out infinite}"+
".spx-wave .ap b{background:var(--sb);color:var(--son)}"+
".spx-wave .nm,.spx-wave .mo,.spx-wave .lt{color:var(--stx)}"+
".spx-wave .wr{width:min(46cqw,200px)}"+
/* Golden Crest */
".spx-crest{background:radial-gradient(120% 80% at 50% 0,var(--sb2),var(--sb) 48%,var(--sd));color:var(--son)}"+
".spx-crest:before{content:'';position:absolute;inset:0;background:repeating-radial-gradient(circle at 50% 36%,rgba(255,255,255,.06) 0 2px,transparent 2px 52px)}"+
".spx-crest .gl{position:absolute;left:0;right:0;bottom:0;height:7px;background:linear-gradient(90deg,transparent,var(--s2),transparent)}"+
".spx-crest .wr{width:min(52cqw,210px)}"+
".spx-crest .ap b{color:var(--s2);font-size:15px;font-size:clamp(14px,4.4cqw,22px);letter-spacing:3px;padding:0}"+
".spx-crest .ap:before,.spx-crest .ap:after{max-width:44px;opacity:.9}"+
".spx-crest .nm,.spx-crest .mo{color:var(--son)}"+
/* Classic */
".spx-classic{background:linear-gradient(160deg,var(--sb2),var(--sb) 45%,var(--sd));color:var(--son)}"+
".spx-classic .lg{width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.18);color:var(--son);font-size:44px}"+
".spx-classic .nm{margin-top:14px}.spx-classic .ap{margin-top:6px}.spx-classic .ap:before,.spx-classic .ap:after{display:none}"+
".spx-classic .ap b{color:var(--s2);padding:0;font-size:15px;letter-spacing:2px}"+
".spx-classic .mo{font-family:inherit;font-weight:400;font-size:15px;opacity:.9}"+
"@keyframes spUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}"+
"@keyframes spR{to{transform:rotate(360deg)}}"+
"@keyframes spSway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.4deg)}}"+
"@keyframes spFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}"+
"@media(prefers-reduced-motion:reduce){.spx *{animation:none!important}}"+
/* admin picker */
".spGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:10px}"+
".spCard{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--card);color:var(--tx);border:2px solid var(--bd);border-radius:14px;padding:8px 8px 10px;font:inherit;cursor:pointer;text-align:center}"+
".spCard.on{border-color:var(--b);box-shadow:0 0 0 3px rgba(29,68,196,.18)}"+
".spCard small{color:var(--mu);font-size:12px;line-height:1.3}"+
".spMw{position:relative;display:block;width:151px;height:269px;overflow:hidden;border-radius:12px;border:1px solid var(--bd)}";
var st=document.createElement("style");st.id="spcss";st.textContent=css;document.head.appendChild(st);

window.Splash={list:DESIGNS,bind:function(b){brandRef=b},render:render,picker:picker,paintMinis:paintMinis,select:select,tryFull:tryFull,pick:pick};

/* show the start screen straight away, before Firebase has loaded */
try{
 var cfg=(window.SCHOOL_CONFIG&&window.SCHOOL_CONFIG.defaults)||{},sv={};
 try{sv=JSON.parse(localStorage.getItem("brand")||"{}")}catch(_){}
 brandRef=Object.assign({},cfg,sv);render(brandRef)
}catch(_){}
})();
