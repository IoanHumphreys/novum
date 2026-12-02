/*r1*/
import{d as $e,e as he,j as Le,k as Me,l as Ne,m as xe,n as I,s as Ie,t as He}from"./c-AGYLVN4M.js";import{h as pe,k as ue,l as me,v as ve}from"./c-FMXRWUZE.js";import{a as be,b as ye,c as ge}from"./c-DAXUOX67.js";import{c as Oe}from"./c-G55XAZMS.js";import{c as Fe}from"./c-ECUHOTDO.js";import{b as fe}from"./c-NSA44YYS.js";import{d as Be}from"./c-U5PMW4LW.js";import{b as O,c as Se,d as ke,f as we,o as Ae,p as Ce,s as De,v as Te,w as Ee,x as Pe}from"./c-DSN2KHFT.js";import"./c-LVSNC57K.js";import"./c-XZFPBXS3.js";import{b as F,k as ae,l as ie,o as ce,p as re,q as le,s as de}from"./c-2L2JJBZR.js";import{c as x,e as G,ja as q,r as Q,s as X}from"./c-IJ7JMKLI.js";import"./c-KVQXZRWG.js";import{c as B}from"./c-VH5NJZBE.js";import{Aa as y,Ca as $,G as k,Ga as ee,H as M,Ia as te,Ja as oe,K as N,Ka as se,N as A,R as C,S as K,T as V,Ta as ne,U as z,V as j,Va as D,W as Y,Wa as w,X as J,Y as Z,a as _,b as g,c as h,d as W,e as U,f as s,v as P,x as L}from"./c-QGFDYB7A.js";import"./c-SANQD2RH.js";var Re=e=>e==null?"#8A93A6":e<=2?"#30D158":e<=4?"#A8D84A":e<=6?"#FFD60A":e<=8?"#FF9F0A":"#FF453A",Ge=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],Qe=e=>e==null?-1:e===0?0:e<=3?1:e<=6?2:e<=8?3:4,Xe=[0,1.6,3,4.4,5.8];function qe({level:e}){let i=Xe[e];return s`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-i} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var et=0;function tt({level:e}){let[i]=g(()=>`mp${++et}`),n=e/5;return s`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${i}><rect width="24" height="24" fill="#fff" />${n<1&&s`<circle cx=${12-16*n} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${i})`} />
  </svg>`}function _e({s:e}){let i=k(),[n,r]=g(i),c=e.checkins[n]||{},u=t=>j(o=>{o.checkins[n]={...o.checkins[n]||{},...t,t:Date.now()}}),l=t=>{let o=k(N(M(n),t));o<=i&&(y(),r(o))},a=n===i,m=e.goals.filter(t=>t.type==="habit"),v=c.mood,S=t=>{r(t),window.scrollTo({top:0,behavior:"smooth"})},d=(t,o,p,f="")=>s`<section class="ci-sec ${f}"><div class="ci-t"><b>${t}</b>${o&&s`<small>${o}</small>`}</div>${p}</section>`;return s`<${se} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>l(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${a?"Today":A(n,{weekday:"long"})}</b><span>${A(n,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>l(1)} disabled=${a} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${d(a?"How are you feeling?":"How were you feeling?",v?s`<span class="ci-done">${$.check()} ${a?"Checked in":"Logged"}</span>`:"",s`
        <div class="ci-moods ${v?"picked":""}">
          ${P.map((t,o)=>s`<button key=${t.v} class="ci-m ${v===t.v?"on":""}" style=${`--c:${L[o]}`} onClick=${()=>{y(10),u({mood:t.v})}} aria-pressed=${v===t.v}>
            <${de} level=${t.v} /><span class="ci-m-l">${t.l}</span></button>`)}
        </div>`)}

      ${e.quits.length>0&&d("Cravings","",e.quits.map(t=>{let o=c[t.id],p=Re(o);return s`<div class="ci-crave" key=${t.id} style=${`--c:${p}`}>
          <div class="ci-crave-top"><span>${t.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${t.label} craving`}>
            ${Ge.map((f,b)=>{let E=Qe(o)===b;return s`<button key=${f.l} class="ci-s ${E?"on":""}" style=${`--c:${Re(f.v)}`}
              role="radio" aria-checked=${E} onClick=${()=>{y(8),u({[t.id]:E?void 0:f.v})}}><${qe} level=${b} /><small>${f.l}</small></button>`})}
          </div>
        </div>`}))}

      ${d("Sleep last night","",s`<div class="ci-sleep">
        ${re.map((t,o)=>s`<button key=${t} class="ci-s ${c.sleep===o+1?"on":""}" style=${`--c:${le[o]}`} aria-pressed=${c.sleep===o+1}
          onClick=${()=>{y(8),u({sleep:c.sleep===o+1?void 0:o+1})}}><${tt} level=${o+1} /><small>${t}</small></button>`)}
      </div>`)}

      ${d("Notes","Optional",s`<div class="ci-note"><${ce} key=${n} value=${c.note||""} onSave=${t=>u({note:t})} /></div>`)}

      ${m.length>0&&d(a?"Habits today":"Habits that day","",s`<div class="ci-habits">${m.map(t=>{let o=(t.ticks||[]).includes(n);return s`<div class="ci-habit" key=${t.id}>
          <span class="row-ic tinted" style=${`--c:${t.color}`}><${B} g=${t} /></span>
          <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${ae(t)}</span></span>
          <button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} onClick=${()=>ie(t.id,n)}>${$.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${e.quits.length>0&&s`<button class="card ci-sos tap" onClick=${()=>{y(),Be()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${B} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${$.chevron()}</span>
    </button>`}

    <${ot} s=${e} day=${n} onPick=${S} />
  <//>`}function ot({s:e,day:i,onPick:n}){let r=new Date,c=Array.from({length:7},(l,a)=>k(N(r,a-6))),u=c.filter(l=>e.checkins[l]?.mood).length;return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>st(e,i,n)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${c.map(l=>{let a=e.checkins[l]?.mood;return s`<button key=${l} class=${`ci-wd ${l===i?"sel":""} ${a?"has":""}`} style=${a?`--c:${L[a-1]}`:""}
          onClick=${()=>{y(),n(l)}} aria-label=${`${A(l,{weekday:"long",day:"numeric",month:"long"})}${a?`, ${P[a-1].l}`:", no check-in"}`}>
          <small>${A(l,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(l).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${u===7?"Every day this week. Brilliant.":`${u} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function st(e,i,n){ee(r=>s`<${oe} title="Your check-ins" right=${s`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body"><${at} s=${C()} day=${i} onPick=${c=>{r(),n(c)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var nt=["January","February","March","April","May","June","July","August","September","October","November","December"];function at({s:e,day:i,onPick:n}){let r=k(),[c,u]=g(i.slice(0,7));h(()=>{u(i.slice(0,7))},[i.slice(0,7)]);let[l,a]=c.split("-").map(Number),m=(new Date(l,a-1,1).getDay()+6)%7,v=new Date(l,a,0).getDate(),S=t=>{let o=new Date(l,a-1+t,1),p=`${o.getFullYear()}-${F(o.getMonth()+1)}`;p<=r.slice(0,7)&&(y(),u(p))},d=Object.keys(e.checkins).filter(t=>t.startsWith(c)&&e.checkins[t].mood).length;return s`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>S(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${nt[a-1]} ${l}</b><span>${d} check-in${d===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>S(1)} disabled=${c>=r.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((t,o)=>s`<span class="cal-wd" key=${"w"+o}>${t}</span>`)}
      ${Array.from({length:m},(t,o)=>s`<span key=${"b"+o}></span>`)}
      ${Array.from({length:v},(t,o)=>{let p=`${c}-${F(o+1)}`,f=e.checkins[p],b=f?.mood,E=p>r;return s`<button key=${p} class="cal-d ${b?"has":""} ${p===r?"today":""} ${p===i?"sel":""}" disabled=${E}
          style=${b?`--mc:${L[b-1]}`:""} aria-label=${`${A(p,{weekday:"long",day:"numeric",month:"long"})}${b?`, ${P[b-1].l}`:""}`}
          onClick=${()=>{y(),n(p)}}>${o+1}${f?.note?s`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${P.map((t,o)=>s`<span key=${t.v}><i style="background:${L[o]}"></i>${t.l}</span>`)}</div>
  </div>`}var We=w(()=>import("./c-PCG7NAQC.js"),"openProgress"),Ue=w(()=>import("./c-V7VBF4MT.js"),"openSos"),Ke=w(()=>import("./c-XS7XJZG2.js"),"openPlans"),Ve=w(()=>import("./c-6ZEUC2B7.js"),"openLetters"),ze=w(()=>import("./c-YAMSDCCF.js"),"openRecap");O();var je=()=>s`<div class="boot">RENUVIA</div>`,it=D(()=>import("./c-TENWUGIR.js"),"AuthScreen",je),ct=D(()=>import("./c-TENWUGIR.js"),"DayZero",je),rt=D(()=>import("./c-HJ37O5SX.js"),"Profile",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Profile</h1></div></div>`),lt=D(()=>import("./c-HDQJMOJ3.js"),"Bot",()=>s`<div class="bot-page"></div>`),dt=D(()=>import("./c-LQ5NXYGR.js"),"Fitness",()=>s`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),Wt=w(()=>import("./c-2FCMXVGI.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var T=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Renu",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"profile",label:"Profile",icon:$.profile}];function pt({tab:e,go:i,dot:n,unread:r,bot:c}){let u=a=>s`<button data-tab=${a.id} class="tab ${e===a.id?"on":""}" aria-current=${e===a.id?"page":void 0} onClick=${()=>i(a.id)}
      aria-label=${a.id==="home"&&r?`Home, ${r} new in Activity`:void 0}>
      <span class="tab-ic">${a.icon()}${a.id==="checkin"&&n&&s`<i class="tab-dot"></i>`}${a.id==="home"&&r>0&&s`<i class="tab-count">${r>9?"9+":r}</i>`}</span><span class="tab-l">${a.label}</span></button>`,l=T.findIndex(a=>a.raised);return s`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${T.slice(0,l).map(u)}</div>
    <button data-tab="bot" class="tab tab-raised ${e==="bot"?"on":""}" aria-current=${e==="bot"?"page":void 0} onClick=${()=>i("bot")} aria-label=${c.name}>
      <span class="tab-orb"><${Oe} look=${c.look} size=${46} alive /></span><span class="tab-l">${c.name}</span></button>
    <div class="tab-side">${T.slice(l+1).map(u)}</div>
  </div></nav>`}var H=document.documentElement;function Ye(){let e=window.scrollY;H.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),H.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),H.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",Ye,{passive:!0});var R=new Set;function Je(e,i,n){!i||R.size>=5||R.has(i)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(i)||/-extension:\/\//i.test(n||"")||(R.add(i),q(e,i,n))}window.addEventListener("error",e=>Je(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>Je("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function ut({s:e}){let i=location.hash==="#progress",n=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[r,c]=g(T.some(d=>d.id===n)?n:"home");h(()=>{n==="activity"&&(history.replaceState(null,"","#home"),setTimeout(I,400)),n==="sos"&&(history.replaceState(null,"","#home"),setTimeout(Ue,400)),n==="plan"&&(history.replaceState(null,"","#home"),setTimeout(Ke,400)),n==="letters"&&(history.replaceState(null,"","#home"),setTimeout(Ve,400)),i&&(history.replaceState(null,"","#profile"),setTimeout(We,400)),n==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ze,400))},[]);let u=U({}),l=(d,{quiet:t}={})=>{if(d===r){t||window.scrollTo({top:0,behavior:"smooth"});return}if(u.current[r]=window.scrollY,t||y(),history.replaceState(null,"","#"+d),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){c(d);return}let o=T.map(b=>b.id);document.documentElement.dataset.tabDir=o.indexOf(d)>o.indexOf(r)?"fwd":"back";let p=document.startViewTransition(()=>(c(d),new Promise(b=>setTimeout(b,0)))),f=()=>{};p.ready.catch(f),p.finished.catch(f),p.updateCallbackDone.catch(f)};W(()=>{window.scrollTo(0,u.current[r]||0),Ye()},[r]),h(()=>{let d=()=>{let t=location.hash.slice(1);if(t==="activity"){c("home"),history.replaceState(null,"","#home"),I();return}if(t==="sos"){c("home"),history.replaceState(null,"","#home"),Ue();return}if(t==="plan"){c("home"),history.replaceState(null,"","#home"),Ke();return}if(t==="letters"){c("home"),history.replaceState(null,"","#home"),Ve();return}if(t==="recap"){c("home"),history.replaceState(null,"","#home"),ze();return}if(t==="progress"){c("profile"),history.replaceState(null,"","#profile"),We();return}if(t==="goals"){c("fitness"),history.replaceState(null,"","#fitness");return}T.some(o=>o.id===t)&&c(t)};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),h(()=>{let d=setTimeout(ve,700);return()=>clearTimeout(d)},[]),h(()=>{let d=()=>{let p=Se();if(p){if(ke(),p.toLowerCase()===(x()?.user?.username||"").toLowerCase()){ne("That’s your own code. Show it to a friend to scan");return}De(p)}};if(!e.tourDone)return;let t=setTimeout(d,900),o=()=>{O(),d()};return window.addEventListener("hashchange",o),()=>{clearTimeout(t),window.removeEventListener("hashchange",o)}},[e.tourDone]);let a={home:He,checkin:_e,bot:lt,fitness:dt,profile:rt}[r],m=!e.checkins[k()]?.mood;h(()=>{let d=()=>{ye(be()),we()},t=setTimeout(d,1200),o=setInterval(d,6e4);return()=>{clearTimeout(t),clearInterval(o)}},[]);let v=Ne(),S=(v.unread||0)+(m?1:0);return h(()=>{try{"setAppBadge"in navigator&&(S?navigator.setAppBadge(S):navigator.clearAppBadge()).catch(()=>{})}catch{}},[S]),s`<div class="app">
    <div class="ambient" aria-hidden="true"><i></i><i></i><i></i></div>
    <main class="screen ${r==="bot"?"screen-bot":""}" key=${r}><${a} s=${e} go=${l} /></main>
    <${pt} tab=${r} go=${l} dot=${m} unread=${v.unread||0} bot=${e.bot} />
    <${xe} />
    <${Ie} s=${e} go=${l} />
  </div>`}function mt(){let[e,i]=g(!!window.__novumUpdate);return h(()=>{let n=()=>i(!0);return window.addEventListener("novum-update",n),()=>window.removeEventListener("novum-update",n)},[]),e?s`<div class="update-bar" role="status">
    <img src="icons/icon-192-v5.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Renuvia is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>i(!1)}>${$.plus()}</button>
  </div>`:null}function $t(){let[e,i]=g(x()),[n,r]=g(C()),[c,u]=g(!1);h(()=>G(i),[]),h(()=>K(m=>r(m)),[]),h(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let l=e?.user?.id;h(()=>{if(!l){he(),me(),Pe(),Ce(),Te(),Le(),z({wipe:!1}),u(!0);return}if(V(l),Me(),fe()){let m=J();m&&(Y({...m,setupDone:!1}),pe(m.notify),Z())}u(C().setupDone),Promise.resolve($e(l)).finally(()=>u(!0)),ue(),Ee(),Ae(),Q().then(m=>{let v=C().profile.dob;m&&!m.dob&&v&&X({dob:v}).catch(()=>{})}).catch(()=>{})},[l]);let a;return e?c?n.setupDone?a=s`<${ut} s=${n} />`:a=s`<${ct} user=${e.user} />`:a=s`<div class="boot">RENUVIA</div>`:a=s`<${it} />`,s`${a}<${ge} /><${Fe} /><${te} /><${mt} />`}_(s`<${$t} />`,document.getElementById("app"));window.__novumBooted=!0;
