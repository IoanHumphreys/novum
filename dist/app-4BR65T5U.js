/*r1*/
import{d as fe,e as ve,j as Ne,k as Be,l as xe,m as Fe,n as I,s as He,t as Re}from"./c-TQVEPKJZ.js";import{h as me,k as he,l as $e,v as ye}from"./c-3UWUHHKP.js";import{a as ge,b as Se,c as ke}from"./c-7P4VDK5C.js";import{c as Ie}from"./c-APVFCEDS.js";import{b as be}from"./c-AGXPBGJC.js";import{d as Oe}from"./c-2JMLXMML.js";import{b as O,c as we,d as Ae,f as Ce,o as De,p as Te,s as Ee,v as Pe,w as Le,x as Me}from"./c-7X5U3L5F.js";import"./c-G54A5S4X.js";import"./c-DZESTQMU.js";import{c as ue}from"./c-FANAICLH.js";import{b as F,k as ie,l as ce,o as re,p as le,q as de,s as pe}from"./c-KWZD4ONF.js";import{c as B,e as G,ka as ee,o as Q,s as X,t as q}from"./c-EIEP73QQ.js";import"./c-K5UP67BU.js";import{c as x}from"./c-KDZGUY6L.js";import{Aa as y,Ca as h,G as A,Ga as te,H as M,Ia as oe,Ja as se,K as N,Ka as ne,N as C,R as D,S as K,T as V,Ta as ae,U as z,V as j,Va as T,W as Y,Wa as k,X as J,Y as Z,a as _,b as g,c as $,d as W,e as U,f as s,v as P,x as L}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var _e=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Xe=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],qe=e=>e==null?-1:e===0?0:e<=3?1:e<=6?2:e<=8?3:4,et=[0,1.6,3,4.4,5.8];function tt({level:e}){let i=et[e];return s`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-i} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var ot=0;function st({level:e}){let[i]=g(()=>`mp${++ot}`),a=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${i}><rect width="24" height="24" fill="#fff" />${a<1&&s`<circle cx=${12-16*a} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${i})`} />
  </svg>`}function We({s:e}){let i=A(),[a,d]=g(i),c=e.checkins[a]||{},r=t=>j(o=>{o.checkins[a]={...o.checkins[a]||{},...t,t:Date.now()}}),l=t=>{let o=A(N(M(a),t));o<=i&&(y(),d(o))},n=a===i,m=e.goals.filter(t=>t.type==="habit"),f=c.mood,w=t=>{d(t),window.scrollTo({top:0,behavior:"smooth"})},v=(t,o,p,u="")=>s`<section class="ci-sec ${u}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${ne} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${h.left()}</button>
      <div class="ci-day-t"><b>${n?"Today":C(a,{weekday:"long"})}</b><span>${C(a,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${n} aria-label="Next day">${h.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${v(n?"How are you feeling?":"How were you feeling?",f?s`<span class="ci-done">${h.check()} ${n?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${f?"picked":""}">
          ${P.map((t,o)=>s`<button key=${t.v} class="ci-m ${f===t.v?"on":""}" style=${`--c:${L[o]}`} onClick=${()=>{y(10),r({mood:t.v})}} aria-pressed=${f===t.v}>
            <${pe} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&v("Cravings","",e.quits.map(t=>{let o=c[t.id],p=_e(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${t.label} craving`}>
            ${Xe.map((u,b)=>{let S=qe(o)===b;return s`<button key=${u.l} class="ci-s ${S?"on":""}" style=${`--c:${_e(u.v)}`}
              role="radio" aria-checked=${S} onClick=${()=>{y(8),r({[t.id]:S?void 0:u.v})}}><${tt} level=${b} /><small>${u.l}</small></button>`})}
          </div>
        </div>`}))}

      ${v("Sleep last night","",s`<div class="ci-sleep">
        ${le.map((t,o)=>s`<button key=${t} class="ci-s ${c.sleep===o+1?"on":""}" style=${`--c:${de[o]}`} aria-pressed=${c.sleep===o+1}
          onClick=${()=>{y(8),r({sleep:c.sleep===o+1?void 0:o+1})}}><${st} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${v("Notes","Optional",s`<div class="ci-note"><${re} key=${a} value=${c.note||""} onSave=${t=>r({note:t})} /></div>`)}

      ${m.length>0&&v(n?"Habits today":"Habits that day","",s`<div class="ci-habits">${m.map(t=>{let o=(t.ticks||[]).includes(a);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${x} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${ie(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>ce(t.id,a)}>${h.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),Oe()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${x} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>`}

    <${nt} s=${e} day=${a} onPick=${w} />
  <//>`}function nt({s:e,day:i,onPick:a}){let d=new Date,c=Array.from({length:7},(l,n)=>A(N(d,n-6))),r=c.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>at(e,i,a)}>See month ${h.chevron()}</button></div>
    <div class="card ci-week">
      ${c.map(l=>{let n=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${n?"has":""}`} style=${n?`--c:${L[n-1]}`:""}
          onClick=${()=>{y(),a(l)}} aria-label=${`${C(l,{weekday:"long",day:"numeric",month:"long"})}${n?`, ${P[n-1].l}`:", no check-in"}`}>
          <small>${C(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${r===7?"Every day this week. Brilliant.":`${r} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function at(e,i,a){te(d=>s`<${se} title="Your check-ins" right=${s`<button class="link b" onClick=${d}>Done</button>`} />
    <div class="sheet-body"><${ct} s=${D()} day=${i} onPick=${c=>{d(),a(c)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var it=["January","February","March","April","May","June","July","August","September","October","November","December"];function ct({s:e,day:i,onPick:a}){let d=A(),[c,r]=g(i.slice(0,7));$(()=>{r(i.slice(0,7))},[i.slice(0,7)]);let[l,n]=c.split("-").map(Number),m=(new Date(l,n-1,1).getDay()+6)%7,f=new Date(l,n,0).getDate(),w=t=>{let o=new Date(l,n-1+t,1),p=`${o.getFullYear()}-${F(o.getMonth()+1)}`;p<=d.slice(0,7)&&(y(),r(p))},v=Object.keys(e.checkins).filter(t=>t.startsWith(c)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>w(-1)} aria-label="Previous month">${h.left()}</button>
      <div class="cal-t"><b>${it[n-1]} ${l}</b><span>${v} check-in${v===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>w(1)} disabled=${c>=d.slice(0,7)} aria-label="Next month">${h.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,o)=>s`<span class="cal-wd" key=${"w"+o}>${t}</span>`)}
      ${Array.from({length:m},(t,o)=>s`<span key=${"b"+o}></span>`)}
      ${Array.from({length:f},(t,o)=>{let p=`${c}-${F(o+1)}`,u=e.checkins[p],b=u?.mood,S=p>d;return s`<button key=${p} class="cal-d ${b?"has":""} ${p===d?"today":""} ${p===i?"sel":""}" disabled=${S}
          style=${b?`--mc:${L[b-1]}`:""} aria-label=${`${C(p,{weekday:"long",day:"numeric",month:"long"})}${b?`, ${P[b-1].l}`:""}`}
          onClick=${()=>{y(),a(p)}}>${o+1}${u?.note?s`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${P.map((t,o)=>s`<span key=${t.v}><i style="background:${L[o]}"></i>${t.l}</span>`)}</div>
  </div>`}var Ue=k(()=>import("./c-JIQRZN72.js"),"openProgress"),Ke=k(()=>import("./c-6YYA5FGP.js"),"openSos"),Ve=k(()=>import("./c-XKTJBEUW.js"),"openPlans"),ze=k(()=>import("./c-LWV4OOZY.js"),"openLetters"),je=k(()=>import("./c-L6VS5MRM.js"),"openRecap"),Ye=k(()=>import("./c-BLPNM43T.js"),"openNudges"),rt=k(()=>import("./c-7F3SUTAP.js"),"openBreachWarning");O();var Je=()=>s`<div class="boot">RENUVIA</div>`,lt=T(()=>import("./c-OAUUTJDP.js"),"AuthScreen",Je),dt=T(()=>import("./c-OAUUTJDP.js"),"DayZero",Je),pt=T(()=>import("./c-7F3SUTAP.js"),"Profile",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Profile</h1></div></div>`),ut=T(()=>import("./c-BEE6D2RY.js"),"Bot",()=>s`<div class="bot-page"></div>`),mt=T(()=>import("./c-76L6M2UM.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),Vt=k(()=>import("./c-P4AR6HV7.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var E=[{id:"home",label:"Home",icon:h.home},{id:"checkin",label:"Check-in",icon:h.checkin},{id:"bot",label:"Renu",raised:!0},{id:"fitness",label:"Fitness",icon:h.dumbbell},{id:"profile",label:"Profile",icon:h.profile}];function ht({tab:e,go:i,dot:a,unread:d,bot:c}){let r=n=>s`<button data-tab=${n.id} class="tab ${e===n.id?"on":""}" aria-current=${e===n.id?"page":void 0} onClick=${()=>i(n.id)}
      aria-label=${n.id==="home"&&d?`Home, ${d} new in Activity`:void 0}>
      <span class="tab-ic">${n.icon()}${n.id==="checkin"&&a&&s`<i class="tab-dot"></i>`}${n.id==="home"&&d>0&&s`<i class="tab-count">${d>9?"9+":d}</i>`}</span><span class="tab-l">${n.label}</span></button>`,l=E.findIndex(n=>n.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${E.slice(0,l).map(r)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>i("bot")} aria-label=${c.name}>
      <span class="tab-orb"><${ue} look=${c.look} size=${46} alive /></span><span class="tab-l">${c.name}</span></button>
    <div class="tab-side">${E.slice(l+1).map(r)}</div>
  </div></nav>`}var H=document.documentElement;function Ze(){let e=window.scrollY;H.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),H.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),H.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Ze,{passive:!0});var R=new Set;function Ge(e,i,a){!i||R.size>=5||R.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(a||"")||(R.add(i),ee(e,i,a))}window.addEventListener("error",e=>Ge(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Ge("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function $t({s:e}){let i=location.hash==="#progress",a=location.hash==="#nudges",d=location.hash==="#reset"?"profile":location.hash==="#goals"||a?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[c,r]=g(E.some(t=>t.id===d)?d:"home");$(()=>{d==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),d==="sos"&&(history.replaceState(null,"","#home"),setTimeout(Ke,400)),d==="plan"&&(history.replaceState(null,"","#home"),setTimeout(Ve,400)),d==="letters"&&(history.replaceState(null,"","#home"),setTimeout(ze,400)),i&&(history.replaceState(null,"","#profile"),setTimeout(Ue,400)),d==="recap"&&(history.replaceState(null,"","#home"),setTimeout(je,400)),a&&(history.replaceState(null,"","#fitness"),setTimeout(Ye,400)),Q()&&setTimeout(rt,900)},[]);let l=U({}),n=(t,{quiet:o}={})=>{if(t===c){o||window.scrollTo({top:0,behavior:"smooth"});return}if(l.current[c]=window.scrollY,o||y(),history.replaceState(null,"","#"+t),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){r(t);return}let p=E.map(S=>S.id);document.documentElement.dataset.tabDir=p.indexOf(t)>p.indexOf(c)?"fwd":"back";let u=document.startViewTransition(()=>(r(t),new Promise(S=>setTimeout(S,0)))),b=()=>{};u.ready.catch(b),u.finished.catch(b),u.updateCallbackDone.catch(b)};W(()=>{window.scrollTo(0,l.current[c]||0),Ze()},[c]),$(()=>{let t=()=>{let o=location.hash.slice(1);if(o==="activity"){r("home"),history.replaceState(null,"","#home"),I();return}if(o==="sos"){r("home"),history.replaceState(null,"","#home"),Ke();return}if(o==="plan"){r("home"),history.replaceState(null,"","#home"),Ve();return}if(o==="letters"){r("home"),history.replaceState(null,"","#home"),ze();return}if(o==="recap"){r("home"),history.replaceState(null,"","#home"),je();return}if(o==="progress"){r("profile"),history.replaceState(null,"","#profile"),Ue();return}if(o==="goals"){r("fitness"),history.replaceState(null,"","#fitness");return}if(o==="nudges"){r("fitness"),history.replaceState(null,"","#fitness"),Ye();return}E.some(p=>p.id===o)&&r(o)};return window.addEventListener("hashchange",t),()=>window.removeEventListener("hashchange",t)},[]),$(()=>{let t=setTimeout(ye,700);return()=>clearTimeout(t)},[]),$(()=>{let t=()=>{let u=we();if(u){if(Ae(),u.toLowerCase()===(B()?.user?.username||"").toLowerCase()){ae("That’s your own code. Show it to a friend to scan");return}Ee(u)}};if(!e.tourDone)return;let o=setTimeout(t,900),p=()=>{O(),t()};return window.addEventListener("hashchange",p),()=>{clearTimeout(o),window.removeEventListener("hashchange",p)}},[e.tourDone]);let m={home:Re,checkin:We,bot:ut,fitness:mt,profile:pt}[c],f=!e.checkins[A()]?.mood;$(()=>{let t=()=>{Se(ge()),Ce()},o=setTimeout(t,1200),p=setInterval(t,6e4);return()=>{clearTimeout(o),clearInterval(p)}},[]);let w=xe(),v=(w.unread||0)+(f?1:0);return $(()=>{try{"setAppBadge"in navigator&&(v?navigator.setAppBadge(v):navigator.clearAppBadge()).catch(()=>{})}catch{}},[v]),s`<div class="app">
    <div class="ambient" aria-hidden="true"><i></i><i></i><i></i></div>
    <main class="screen ${c==="bot"?"screen-bot":""}" key=${c}><${m} s=${e} go=${n} /></main>
    <${ht} tab=${c} go=${n} dot=${f} unread=${w.unread||0} bot=${e.bot} />
    <${Fe} />
    <${He} s=${e} go=${n} />
  </div>`}function ft(){let[e,i]=g(!!window.__novumUpdate);return $(()=>{let a=()=>i(!0);return window.addEventListener("novum-update",a),()=>window.removeEventListener("novum-update",a)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v5.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Renuvia is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${h.plus()}</button>
  </div>`:null}function vt(){let[e,i]=g(B()),[a,d]=g(D()),[c,r]=g(!1);$(()=>G(i),[]),$(()=>K(m=>d(m)),[]),$(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;$(()=>{if(!l){ve(),$e(),Me(),Te(),Pe(),Ne(),z({wipe:!1}),r(!0);return}if(V(l),Be(),be()){let m=J();m&&(Y({...m,setupDone:!1}),me(m.notify),Z())}r(D().setupDone),Promise.resolve(fe(l)).finally(()=>r(!0)),he(),Le(),De(),X().then(m=>{let f=D().profile.dob;m&&!m.dob&&f&&q({dob:f}).catch(()=>{})}).catch(()=>{})},[l]);let n;return e?c?a.setupDone?n=s`<${$t} s=${a} />`:n=s`<${dt} user=${e.user} />`:n=s`<div class="boot">RENUVIA</div>`:n=s`<${lt} />`,s`${n}<${ke} /><${Ie} /><${oe} /><${ft} />`}_(s`<${vt} />`,document.getElementById("app"));window.__novumBooted=!0;
