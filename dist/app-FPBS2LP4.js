/*r1*/
import{d as $e,e as fe,j as Me,k as Ne,l as xe,m as Be,n as I,s as Ie,t as He}from"./c-IKNSELSJ.js";import{h as ue,k as me,l as he,v as be}from"./c-EGNAE2QR.js";import{a as ye,b as ge,c as Se}from"./c-LQLQAQTB.js";import{c as Oe}from"./c-RCIYC4UT.js";import{b as ve}from"./c-CDL3TNSS.js";import{d as Fe}from"./c-EBPPYSTK.js";import{b as O,c as ke,d as we,f as Ae,o as Ce,p as De,s as Te,v as Ee,w as Pe,x as Le}from"./c-JX42MFLJ.js";import"./c-XEAJFTQY.js";import"./c-ONRTLI3P.js";import{c as pe}from"./c-JRODXIQ3.js";import{b as F,k as ae,l as ie,o as ce,p as re,q as le,s as de}from"./c-OORZJR3Q.js";import{c as x,e as G,ja as q,r as Q,s as X}from"./c-IJ7JMKLI.js";import"./c-6LSRVEOW.js";import{c as B}from"./c-E6Q6NT6R.js";import{Aa as y,Ca as h,G as A,Ga as ee,H as M,Ia as te,Ja as oe,K as N,Ka as se,N as C,R as D,S as K,T as V,Ta as ne,U as z,V as j,Va as T,W as Y,Wa as k,X as J,Y as Z,a as _,b as g,c as $,d as W,e as U,f as s,v as P,x as L}from"./c-JXZVPJEH.js";import"./c-SANQD2RH.js";var Re=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Qe=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],Xe=e=>e==null?-1:e===0?0:e<=3?1:e<=6?2:e<=8?3:4,qe=[0,1.6,3,4.4,5.8];function et({level:e}){let i=qe[e];return s`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-i} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var tt=0;function ot({level:e}){let[i]=g(()=>`mp${++tt}`),a=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${i}><rect width="24" height="24" fill="#fff" />${a<1&&s`<circle cx=${12-16*a} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${i})`} />
  </svg>`}function _e({s:e}){let i=A(),[a,d]=g(i),c=e.checkins[a]||{},r=t=>j(o=>{o.checkins[a]={...o.checkins[a]||{},...t,t:Date.now()}}),l=t=>{let o=A(N(M(a),t));o<=i&&(y(),d(o))},n=a===i,m=e.goals.filter(t=>t.type==="habit"),f=c.mood,w=t=>{d(t),window.scrollTo({top:0,behavior:"smooth"})},v=(t,o,p,u="")=>s`<section class="ci-sec ${u}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${se} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${h.left()}</button>
      <div class="ci-day-t"><b>${n?"Today":C(a,{weekday:"long"})}</b><span>${C(a,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${n} aria-label="Next day">${h.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${v(n?"How are you feeling?":"How were you feeling?",f?s`<span class="ci-done">${h.check()} ${n?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${f?"picked":""}">
          ${P.map((t,o)=>s`<button key=${t.v} class="ci-m ${f===t.v?"on":""}" style=${`--c:${L[o]}`} onClick=${()=>{y(10),r({mood:t.v})}} aria-pressed=${f===t.v}>
            <${de} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&v("Cravings","",e.quits.map(t=>{let o=c[t.id],p=Re(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${t.label} craving`}>
            ${Qe.map((u,b)=>{let S=Xe(o)===b;return s`<button key=${u.l} class="ci-s ${S?"on":""}" style=${`--c:${Re(u.v)}`}
              role="radio" aria-checked=${S} onClick=${()=>{y(8),r({[t.id]:S?void 0:u.v})}}><${et} level=${b} /><small>${u.l}</small></button>`})}
          </div>
        </div>`}))}

      ${v("Sleep last night","",s`<div class="ci-sleep">
        ${re.map((t,o)=>s`<button key=${t} class="ci-s ${c.sleep===o+1?"on":""}" style=${`--c:${le[o]}`} aria-pressed=${c.sleep===o+1}
          onClick=${()=>{y(8),r({sleep:c.sleep===o+1?void 0:o+1})}}><${ot} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${v("Notes","Optional",s`<div class="ci-note"><${ce} key=${a} value=${c.note||""} onSave=${t=>r({note:t})} /></div>`)}

      ${m.length>0&&v(n?"Habits today":"Habits that day","",s`<div class="ci-habits">${m.map(t=>{let o=(t.ticks||[]).includes(a);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${B} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${ae(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>ie(t.id,a)}>${h.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),Fe()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${B} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>`}

    <${st} s=${e} day=${a} onPick=${w} />
  <//>`}function st({s:e,day:i,onPick:a}){let d=new Date,c=Array.from({length:7},(l,n)=>A(N(d,n-6))),r=c.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>nt(e,i,a)}>See month ${h.chevron()}</button></div>
    <div class="card ci-week">
      ${c.map(l=>{let n=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${n?"has":""}`} style=${n?`--c:${L[n-1]}`:""}
          onClick=${()=>{y(),a(l)}} aria-label=${`${C(l,{weekday:"long",day:"numeric",month:"long"})}${n?`, ${P[n-1].l}`:", no check-in"}`}>
          <small>${C(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${r===7?"Every day this week. Brilliant.":`${r} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function nt(e,i,a){ee(d=>s`<${oe} title="Your check-ins" right=${s`<button class="link b" onClick=${d}>Done</button>`} />
    <div class="sheet-body"><${it} s=${D()} day=${i} onPick=${c=>{d(),a(c)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var at=["January","February","March","April","May","June","July","August","September","October","November","December"];function it({s:e,day:i,onPick:a}){let d=A(),[c,r]=g(i.slice(0,7));$(()=>{r(i.slice(0,7))},[i.slice(0,7)]);let[l,n]=c.split("-").map(Number),m=(new Date(l,n-1,1).getDay()+6)%7,f=new Date(l,n,0).getDate(),w=t=>{let o=new Date(l,n-1+t,1),p=`${o.getFullYear()}-${F(o.getMonth()+1)}`;p<=d.slice(0,7)&&(y(),r(p))},v=Object.keys(e.checkins).filter(t=>t.startsWith(c)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>w(-1)} aria-label="Previous month">${h.left()}</button>
      <div class="cal-t"><b>${at[n-1]} ${l}</b><span>${v} check-in${v===1?"":"s"}</span></div>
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
  </div>`}var We=k(()=>import("./c-XCWILQEV.js"),"openProgress"),Ue=k(()=>import("./c-CRIYHEIK.js"),"openSos"),Ke=k(()=>import("./c-UM2SHUQG.js"),"openPlans"),Ve=k(()=>import("./c-OMGYS6KI.js"),"openLetters"),ze=k(()=>import("./c-GCJZYXOD.js"),"openRecap"),je=k(()=>import("./c-IMAY2I6D.js"),"openNudges");O();var Ye=()=>s`<div class="boot">RENUVIA</div>`,ct=T(()=>import("./c-5Z6CE2ZT.js"),"AuthScreen",Ye),rt=T(()=>import("./c-5Z6CE2ZT.js"),"DayZero",Ye),lt=T(()=>import("./c-JSIYBJ4A.js"),"Profile",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Profile</h1></div></div>`),dt=T(()=>import("./c-4KUXFL73.js"),"Bot",()=>s`<div class="bot-page"></div>`),pt=T(()=>import("./c-JBJZBHYX.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),Ut=k(()=>import("./c-DN35654D.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var E=[{id:"home",label:"Home",icon:h.home},{id:"checkin",label:"Check-in",icon:h.checkin},{id:"bot",label:"Renu",raised:!0},{id:"fitness",label:"Fitness",icon:h.dumbbell},{id:"profile",label:"Profile",icon:h.profile}];function ut({tab:e,go:i,dot:a,unread:d,bot:c}){let r=n=>s`<button data-tab=${n.id} class="tab ${e===n.id?"on":""}" aria-current=${e===n.id?"page":void 0} onClick=${()=>i(n.id)}
      aria-label=${n.id==="home"&&d?`Home, ${d} new in Activity`:void 0}>
      <span class="tab-ic">${n.icon()}${n.id==="checkin"&&a&&s`<i class="tab-dot"></i>`}${n.id==="home"&&d>0&&s`<i class="tab-count">${d>9?"9+":d}</i>`}</span><span class="tab-l">${n.label}</span></button>`,l=E.findIndex(n=>n.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${E.slice(0,l).map(r)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>i("bot")} aria-label=${c.name}>
      <span class="tab-orb"><${pe} look=${c.look} size=${46} alive /></span><span class="tab-l">${c.name}</span></button>
    <div class="tab-side">${E.slice(l+1).map(r)}</div>
  </div></nav>`}var H=document.documentElement;function Je(){let e=window.scrollY;H.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),H.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),H.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Je,{passive:!0});var R=new Set;function Ze(e,i,a){!i||R.size>=5||R.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(a||"")||(R.add(i),q(e,i,a))}window.addEventListener("error",e=>Ze(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Ze("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function mt({s:e}){let i=location.hash==="#progress",a=location.hash==="#nudges",d=location.hash==="#reset"?"profile":location.hash==="#goals"||a?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[c,r]=g(E.some(t=>t.id===d)?d:"home");$(()=>{d==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),d==="sos"&&(history.replaceState(null,"","#home"),setTimeout(Ue,400)),d==="plan"&&(history.replaceState(null,"","#home"),setTimeout(Ke,400)),d==="letters"&&(history.replaceState(null,"","#home"),setTimeout(Ve,400)),i&&(history.replaceState(null,"","#profile"),setTimeout(We,400)),d==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ze,400)),a&&(history.replaceState(null,"","#fitness"),setTimeout(je,400))},[]);let l=U({}),n=(t,{quiet:o}={})=>{if(t===c){o||window.scrollTo({top:0,behavior:"smooth"});return}if(l.current[c]=window.scrollY,o||y(),history.replaceState(null,"","#"+t),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){r(t);return}let p=E.map(S=>S.id);document.documentElement.dataset.tabDir=p.indexOf(t)>p.indexOf(c)?"fwd":"back";let u=document.startViewTransition(()=>(r(t),new Promise(S=>setTimeout(S,0)))),b=()=>{};u.ready.catch(b),u.finished.catch(b),u.updateCallbackDone.catch(b)};W(()=>{window.scrollTo(0,l.current[c]||0),Je()},[c]),$(()=>{let t=()=>{let o=location.hash.slice(1);if(o==="activity"){r("home"),history.replaceState(null,"","#home"),I();return}if(o==="sos"){r("home"),history.replaceState(null,"","#home"),Ue();return}if(o==="plan"){r("home"),history.replaceState(null,"","#home"),Ke();return}if(o==="letters"){r("home"),history.replaceState(null,"","#home"),Ve();return}if(o==="recap"){r("home"),history.replaceState(null,"","#home"),ze();return}if(o==="progress"){r("profile"),history.replaceState(null,"","#profile"),We();return}if(o==="goals"){r("fitness"),history.replaceState(null,"","#fitness");return}if(o==="nudges"){r("fitness"),history.replaceState(null,"","#fitness"),je();return}E.some(p=>p.id===o)&&r(o)};return window.addEventListener("hashchange",t),()=>window.removeEventListener("hashchange",t)},[]),$(()=>{let t=setTimeout(be,700);return()=>clearTimeout(t)},[]),$(()=>{let t=()=>{let u=ke();if(u){if(we(),u.toLowerCase()===(x()?.user?.username||"").toLowerCase()){ne("That’s your own code. Show it to a friend to scan");return}Te(u)}};if(!e.tourDone)return;let o=setTimeout(t,900),p=()=>{O(),t()};return window.addEventListener("hashchange",p),()=>{clearTimeout(o),window.removeEventListener("hashchange",p)}},[e.tourDone]);let m={home:He,checkin:_e,bot:dt,fitness:pt,profile:lt}[c],f=!e.checkins[A()]?.mood;$(()=>{let t=()=>{ge(ye()),Ae()},o=setTimeout(t,1200),p=setInterval(t,6e4);return()=>{clearTimeout(o),clearInterval(p)}},[]);let w=xe(),v=(w.unread||0)+(f?1:0);return $(()=>{try{"setAppBadge"in navigator&&(v?navigator.setAppBadge(v):navigator.clearAppBadge()).catch(()=>{})}catch{}},[v]),s`<div class="app">
    <div class="ambient" aria-hidden="true"><i></i><i></i><i></i></div>
    <main class="screen ${c==="bot"?"screen-bot":""}" key=${c}><${m} s=${e} go=${n} /></main>
    <${ut} tab=${c} go=${n} dot=${f} unread=${w.unread||0} bot=${e.bot} />
    <${Be} />
    <${Ie} s=${e} go=${n} />
  </div>`}function ht(){let[e,i]=g(!!window.__novumUpdate);return $(()=>{let a=()=>i(!0);return window.addEventListener("novum-update",a),()=>window.removeEventListener("novum-update",a)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v5.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Renuvia is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${h.plus()}</button>
  </div>`:null}function $t(){let[e,i]=g(x()),[a,d]=g(D()),[c,r]=g(!1);$(()=>G(i),[]),$(()=>K(m=>d(m)),[]),$(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;$(()=>{if(!l){fe(),he(),Le(),De(),Ee(),Me(),z({wipe:!1}),r(!0);return}if(V(l),Ne(),ve()){let m=J();m&&(Y({...m,setupDone:!1}),ue(m.notify),Z())}r(D().setupDone),Promise.resolve($e(l)).finally(()=>r(!0)),me(),Pe(),Ce(),Q().then(m=>{let f=D().profile.dob;m&&!m.dob&&f&&X({dob:f}).catch(()=>{})}).catch(()=>{})},[l]);let n;return e?c?a.setupDone?n=s`<${mt} s=${a} />`:n=s`<${rt} user=${e.user} />`:n=s`<div class="boot">RENUVIA</div>`:n=s`<${ct} />`,s`${n}<${Se} /><${Oe} /><${te} /><${ht} />`}_(s`<${$t} />`,document.getElementById("app"));window.__novumBooted=!0;
