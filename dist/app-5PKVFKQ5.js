import{a as Ie,b as He,c as tt,d as ot,e as st,f as at,g as te,h as nt,i as oe,j as rt,k as ct,l as se,m as lt,p as dt}from"./c-2FS6HBZ5.js";import{c as q,l as Le,o as Oe,p as Pe,z as Ke}from"./c-6CHTNWH4.js";import"./c-JO33LDOH.js";import{b as qe,c as et}from"./c-ZKU4WJYE.js";import{c as it}from"./c-VZGU7LEP.js";import{b as ee,c as Ue,d as We,f as Ge,k as Ye,l as Ve,o as Je,r as Ze,s as Qe,t as Xe}from"./c-PCV2SS7L.js";import{a as je,b as ze,c as _e}from"./c-PER5UMOI.js";import"./c-H7ZWRU3R.js";import{b as X,l as Te,m as Ee,n as Be,p as Fe,q as Ne,r as Me}from"./c-LLNR2WE5.js";import{b as Re}from"./c-W4XGHIZU.js";import{c as L,e as ye,f as ke,ia as Ae,q as Se,r as we}from"./c-YJQ2UKYE.js";import{Ba as v,Da as $,H as k,Ha as K,I as G,Ja as Ce,Ka as j,L as Y,La as De,Na as xe,O as x,Oa as A,P as de,Pa as z,Q as V,Qa as Z,S as w,T as R,U as ue,Ua as _,V as pe,W as S,Wa as U,X as he,Xa as Q,Y as me,Z as $e,a as le,b as y,ba as be,c as f,d as H,e as N,f as i,ka as fe,la as ge,pa as J,v as D,x as M,ya as ve}from"./c-ZWYCWOD3.js";var At=e=>e==null?"Not logged":e===0?"None":e<=3?"Mild":e<=6?"Noticeable":e<=8?"Strong":"Intense",Ct=()=>qe({icon:"moon"})?.s();function pt({s:e}){let o=k(),[t,r]=y(o),l=e.checkins[t]||{},s=a=>S(c=>{c.checkins[t]={...c.checkins[t]||{},...a,t:Date.now()}}),u=a=>{let c=k(Y(G(t),a));c<=o&&(v(),r(c))},d=t===o,h=e.goals.filter(a=>a.type==="habit"),m=l.mood,n=a=>{r(a),window.scrollTo({top:0,behavior:"smooth"})};return i`<${De} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>u(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${d?"Today":x(t,{weekday:"long"})}</b><span>${x(t,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>u(1)} disabled=${d} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-mood ${m?"set":""}" style=${m?`--mc:${M[m-1]}`:""}>
      <div class="ci-h"><span>${d?"How are you feeling?":"How were you feeling?"}</span>
        ${m&&i`<span class="ci-done">${$.check()} ${d?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${D.map((a,c)=>i`<button key=${a.v} class="ci-m ${m===a.v?"on":""}" style=${`--c:${M[c]}`} onClick=${()=>{v(10),s({mood:a.v})}} aria-pressed=${m===a.v}>
          <span class="ci-m-e">${a.e}</span><span class="ci-m-l">${a.l}</span></button>`)}
      </div>
    </div>

    ${e.quits.length>0&&i`<div class="ci-sos"><${ct} compact /></div>`}

    ${e.quits.length>0&&i`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${e.quits.map(a=>i`<div class="slider-row ci-slider" key=${a.id}>
        <div class="slider-top"><span>${a.emoji} ${a.label}</span><span class="slider-v" style=${`--c:${a.color}`}><b>${l[a.id]??"–"}</b> ${At(l[a.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${l[a.id]??0} style="--c:${a.color};--p:${(l[a.id]??0)/10*100}%"
          class=${l[a.id]==null?"unset":""} aria-label=${`${a.label} craving`}
          onInput=${c=>{let p=+c.target.value;p!==l[a.id]&&(v(4),s({[a.id]:p}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${Ne.map((a,c)=>i`<button key=${a} class="ci-s ${l.sleep===c+1?"on":""}" style=${`--c:${Me[c]}`} aria-pressed=${l.sleep===c+1}
          onClick=${()=>{v(8),s({sleep:l.sleep===c+1?void 0:c+1})}}><span class="ci-s-ic"><${Ct} /></span><small>${a}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${Fe} key=${t} value=${l.note||""} onSave=${a=>s({note:a})} />
    </div>

    ${h.length>0&&i`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${d?"Habits today":"Habits that day"}</span></div>
      ${h.map(a=>{let c=(a.ticks||[]).includes(t);return i`<div class="row" key=${a.id}>
          <span class="row-ic tinted" style=${`--c:${a.color}`}><${et} g=${a} /></span>
          <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">${Te(a)}</span></span>
          <button class="tick ${c?"on":""}" style="--c:${a.color}" aria-pressed=${c} onClick=${()=>Ee(a.id,t)}>${$.check()}</button>
        </div>`})}
    </div>`}

    <${Dt} s=${e} day=${t} onPick=${n} />
  <//>`}function Dt({s:e,day:o,onPick:t}){let r=new Date,l=Array.from({length:7},(u,d)=>k(Y(r,d-6))),s=l.filter(u=>e.checkins[u]?.mood).length;return i`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>xt(e,o,t)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${l.map(u=>{let d=e.checkins[u]?.mood;return i`<button key=${u} class=${`ci-wd ${u===o?"sel":""} ${d?"has":""}`} style=${d?`--c:${M[d-1]}`:""}
          onClick=${()=>{v(),t(u)}} aria-label=${`${x(u,{weekday:"long",day:"numeric",month:"long"})}${d?`, ${D[d-1].l}`:", no check-in"}`}>
          <small>${x(u,{weekday:"short"}).slice(0,1)}</small>
          <i>${d?D[d-1].e:""}</i>
          <b>${G(u).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${s===7?"Every day this week. Brilliant.":`${s} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function xt(e,o,t){K(r=>i`<${j} title="Your check-ins" right=${i`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body"><${Et} s=${w()} day=${o} onPick=${l=>{r(),t(l)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var Tt=["January","February","March","April","May","June","July","August","September","October","November","December"];function Et({s:e,day:o,onPick:t}){let r=k(),[l,s]=y(o.slice(0,7));f(()=>{s(o.slice(0,7))},[o.slice(0,7)]);let[u,d]=l.split("-").map(Number),h=(new Date(u,d-1,1).getDay()+6)%7,m=new Date(u,d,0).getDate(),n=c=>{let p=new Date(u,d-1+c,1),g=`${p.getFullYear()}-${X(p.getMonth()+1)}`;g<=r.slice(0,7)&&(v(),s(g))},a=Object.keys(e.checkins).filter(c=>c.startsWith(l)&&e.checkins[c].mood).length;return i`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>n(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${Tt[d-1]} ${u}</b><span>${a} check-in${a===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>n(1)} disabled=${l>=r.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((c,p)=>i`<span class="cal-wd" key=${"w"+p}>${c}</span>`)}
      ${Array.from({length:h},(c,p)=>i`<span key=${"b"+p}></span>`)}
      ${Array.from({length:m},(c,p)=>{let g=`${l}-${X(p+1)}`,C=e.checkins[g],E=C?.mood,F=g>r;return i`<button key=${g} class="cal-d ${E?"has":""} ${g===r?"today":""} ${g===o?"sel":""}" disabled=${F}
          style=${E?`--mc:${M[E-1]}`:""} aria-label=${`${x(g,{weekday:"long",day:"numeric",month:"long"})}${E?`, ${D[E-1].l}`:""}`}
          onClick=${()=>{v(),t(g)}}>${p+1}${C?.note?i`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${D.map((c,p)=>i`<span key=${c.v}><i style="background:${M[p]}"></i>${c.l}</span>`)}</div>
  </div>`}var mt=80,Ft=20,$t=1500,ne=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],ie=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Nt=e=>ne.find(o=>o.id===e)||ne[0],Mt=e=>ie.find(o=>o.id===e)||ie[0],Lt=["❤️","👍","😂","🙌","🔥","🤔"],Ot=["I’m craving right now","Plan a workout for me","How am I doing?","Tips for sleeping better"];function T({look:e,size:o=72,thinking:t=!1}){let r=Nt(e);return i`<span class="bot-av ${t?"thinking":""}" style=${`--a:${r.a};--b:${r.b};--c:${r.c};--size:${o}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40"><ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" />
      <path d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" /></svg>
  </span>`}var O=864e5;function Pt(e,o=Date.now()){let t=[],r=J(e.profile);r&&t.push(`Age: ${r}`);for(let n of e.quits){let a=Math.floor(be(n,o)/O),c=Math.floor(ge(n,o)/O),p=fe(n,o);t.push(`Quitting ${n.label}: ${a} days free now (best run ${c} days, ${n.resets?.length||0} restarts)${p>=1?`, about ${de(p,0)} saved`:""}`)}e.quits.length||t.push("Not quitting anything in Novum (here for fitness and habits).");let l=e.cravings.filter(n=>o-n.t<7*O);if(l.length){let n={};l.forEach(c=>(c.triggers||[]).forEach(p=>{n[p]=(n[p]||0)+1}));let a=Object.entries(n).sort((c,p)=>p[1]-c[1]).slice(0,3).map(([c])=>c);t.push(`Cravings in the last 7 days: ${l.length}, ${l.filter(c=>c.beaten).length} beaten${a.length?`; common triggers: ${a.join(", ")}`:""}`)}let u=[...Array(7)].map((n,a)=>k(new Date(o-a*O))).map(n=>e.checkins[n]).filter(n=>n?.mood);if(u.length){let n=u.map(c=>D[c.mood-1]?.l).filter(Boolean),a=u.map(c=>c.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${u.length}; moods (newest first): ${n.join(", ")}${a.length?`; average sleep ${(a.reduce((c,p)=>c+p,0)/a.length).toFixed(1)} out of 5`:""}`),e.checkins[k(new Date(o))]?.mood||t.push("Hasn’t checked in today yet.")}let d=(e.fitness?.workouts||[]).filter(n=>n.end&&o-new Date(n.end).getTime()<28*O);if(d.length){let n=d.reduce((c,p)=>new Date(c.end)>new Date(p.end)?c:p),a=Math.floor((o-new Date(n.end).getTime())/O);t.push(`Workouts in the last 4 weeks: ${d.length}; last one "${n.name||"Workout"}" ${a===0?"today":a===1?"yesterday":`${a} days ago`}`)}else e.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");e.fitness?.routines?.length&&t.push(`Saved routines: ${e.fitness.routines.slice(0,5).map(n=>n.name).join(", ")}`);let h=(e.goals||[]).filter(n=>!ve(n,e)).slice(0,5);h.length&&t.push(`Goals: ${h.map(n=>n.name).join("; ")}`),e.reasons?.length&&t.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(n=>typeof n=="string"?n:n.text).filter(Boolean).join("; ")}`);let m=(e.events||[]).filter(n=>!n.outcome&&n.date>=k(new Date(o))).slice(0,2);return m.length&&t.push(`Tough days coming up: ${m.map(n=>`${n.title} on ${x(n.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var P=!1;async function ht(e,o){let t=e.trim().slice(0,$t);if(!t||P)return;P=!0,o({thinking:!0,error:""});let r=V();S(l=>{l.bot.chat.push({id:r,role:"me",text:t,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-mt)}),await bt(r,o)}async function bt(e,o){let t=w(),r=t.bot.chat.findIndex(s=>s.id===e),l=t.bot.chat.slice(0,r+1).filter(s=>!s.failed||s.id===e).slice(-Ft).map(s=>({role:s.role,text:s.text}));try{let s=await ke("POST","/bot/chat",{messages:l,context:t.bot.useData?Pt(t):"",botName:t.bot.name});S(u=>{let d=u.bot.chat.find(h=>h.id===e);d&&(delete d.failed,s.reaction&&(d.react=s.reaction)),u.bot.chat.push({id:V(),role:"bot",text:s.reply,t:Date.now(),...s.help&&s.help!=="none"?{help:s.help}:{}}),u.bot.chat=u.bot.chat.slice(-mt)}),s.reaction&&v(10),o({thinking:!1,error:"",left:s.left})}catch(s){s.data?.tooYoung&&S(u=>{u.bot.blocked=!0}),S(u=>{let d=u.bot.chat.find(h=>h.id===e);d&&(d.failed=!0)}),o({thinking:!1,error:s.message})}finally{P=!1}}var ae=e=>`tel:${e.replace(/\s/g,"")}`;function It({kind:e}){return e==="crisis"?i`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${ae("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?i`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${ae("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${ae("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:i`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Bot wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}function Ht({m:e,onRetry:o,look:t}){let[r,l]=y(!1),s=e.role==="me",u=d=>{v(8),S(h=>{let m=h.bot.chat.find(n=>n.id===e.id);m&&(m.react=m.react===d?void 0:d)}),l(!1)};return i`<div class="bot-msg ${s?"me":"bot"}">
    ${!s&&i`<${T} look=${t} size=${28} />`}
    <div class="bot-col">
      <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
        ${e.react&&i`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
      </div>
      ${e.failed&&i`<button class="bot-retry" onClick=${()=>o(e.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      ${!s&&i`<div class="bot-acts">
        ${r?i`<div class="bot-pick" role="group" aria-label="React">${Lt.map(d=>i`<button class=${e.react===d?"on":""} onClick=${()=>u(d)} aria-label=${`React ${d}`}>${d}</button>`)}</div>`:i`<button class="bot-react-btn" onClick=${()=>l(!0)} aria-label="Add a reaction">${e.react?"Change reaction":"React"}</button>`}
      </div>`}
      ${!s&&e.help&&i`<${It} kind=${e.help} />`}
    </div>
  </div>`}function Rt(){K(e=>i`<${Kt} close=${e} />`,{tall:!0})}function Kt({close:e}){let[o,t]=y(w());f(()=>R(t),[]);let r=o.bot,l=s=>{v(6),S(u=>Object.assign(u.bot,s))};return i`<${j} title=${`Customise ${r.name}`} right=${i`<button class="link" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${ft(r.bg)}><${T} look=${r.look} size=${84} /><b>${r.name}</b></div>
      <div class="card bot-name-card"><${Z} label="Name"><input maxlength="20" autocapitalize="words" value=${r.name}
        onChange=${s=>l({name:s.target.value.trim().slice(0,20)||"Bot"})} /></${Z}></div>
      <${A} header="Look">
        <div class="bot-looks">${ne.map(s=>i`<button class="bot-look ${r.look===s.id?"on":""}" onClick=${()=>l({look:s.id})} aria-pressed=${r.look===s.id}>
          <${T} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${A}>
      <${A} header="Background">
        <div class="bot-looks">${ie.map(s=>i`<button class="bot-bgopt ${r.bg===s.id?"on":""}" onClick=${()=>l({bg:s.id})} aria-pressed=${r.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${A}>
      <${A} header="Personal" footer=${`${r.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${z} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${xe} on=${r.useData} onChange=${s=>l({useData:s})} label="Use my Novum data" /></${z}>
      </${A}>
      <${A}>
        <${z} icon=${$.trash()} danger title="Clear chat" onClick=${()=>Be({title:"Clear chat?",text:`This deletes your messages with ${r.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{S(s=>{s.bot.chat=[]}),_("Chat cleared")}})} />
      </${A}>
    </div>`}var ft=e=>{let o=Mt(e);return`background:radial-gradient(120% 70% at 50% 0%, ${o.top}, ${o.bottom} 75%)`};function jt(){let[e,o]=y(0);return f(()=>{let t=window.visualViewport;if(!t)return;let r=()=>o(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",r),t.addEventListener("scroll",r),()=>{t.removeEventListener("resize",r),t.removeEventListener("scroll",r)}},[]),f(()=>(document.documentElement.classList.toggle("kb-open",e>80),()=>document.documentElement.classList.remove("kb-open")),[e>80]),e>80?e:0}function gt({s:e}){let o=e.bot,[t,r]=y({thinking:P,error:"",left:null}),[l,s]=y(""),u=jt(),d=N(null),h=N(null),m=J(e.profile),n=o.blocked||m!=null&&m<18,a=o.chat.length,c=N(!0);H(()=>{d.current?.scrollIntoView({block:"end",behavior:c.current?"auto":"smooth"}),c.current=!1},[a,t.thinking,u]);let p=()=>{let b=l;s(""),h.current&&(h.current.style.height=""),ht(b,B=>r(I=>({...I,...B})))},g=b=>{P||(r(B=>({...B,thinking:!0,error:""})),P=!0,bt(b,B=>r(I=>({...I,...B}))))},C=t.thinking?"Thinking…":navigator.onLine?"Here for you":"Offline",E=i`<header class="bot-head">
    <button class="bot-gear" onClick=${Rt} aria-label=${`Customise ${o.name}`}>${$.sliders()}</button>
    <${T} look=${o.look} size=${64} thinking=${t.thinking} />
    <div class="bot-name">${o.name}</div>
    <div class="bot-status ${t.thinking?"busy":""}" role="status"><i></i>${C}</div>
  </header>`,F;n?F=i`<div class="bot-intro"><h2>${o.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`:o.agreedAt?F=i`<div class="bot-chat">
      <p class="bot-note">${o.name} is an AI coach, not a doctor. In an emergency, call 999.</p>
      ${!a&&i`<div class="bot-msg bot"><${T} look=${o.look} size=${28} /><div class="bot-col"><div class="bot-bubble">Hi${L()?.user?.firstName?` ${L().user.firstName}`:""}! I’m ${o.name}. What’s on your mind today?</div></div></div>
        <div class="bot-starters">${Ot.map(b=>i`<button class="chip" onClick=${()=>ht(b,B=>r(I=>({...I,...B})))}>${b}</button>`)}</div>`}
      ${o.chat.map(b=>i`<${Ht} key=${b.id} m=${b} look=${o.look} onRetry=${g} />`)}
      ${t.thinking&&i`<div class="bot-msg bot"><${T} look=${o.look} size=${28} thinking /><div class="bot-col"><div class="bot-bubble typing" aria-label="Typing"><i></i><i></i><i></i></div></div></div>`}
      ${t.error&&i`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&i`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${d} class="bot-end"></div>
    </div>`:F=i`<div class="bot-intro">
      <h2>Meet ${o.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${o.name} knows your Novum progress, so answers fit you.</p>
      <ul>
        <li><b>A coach, not a doctor.</b> For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.</li>
        <li><b>Honest when unsure.</b> If ${o.name} isn’t certain, it tells you and points you to the right people.</li>
        <li><b>Private.</b> Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.</li>
      </ul>
      <button class="btn btn-primary block big" onClick=${()=>{v(10),S(b=>{b.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`;let wt=!n&&!!o.agreedAt;return i`<div class="bot-page">
    <div class="bot-bg" style=${ft(o.bg)} aria-hidden="true"></div>
    ${E}
    ${F}
    ${wt&&i`<form class="bot-compose" style=${u?`bottom:${u}px`:""} onSubmit=${b=>{b.preventDefault(),p()}}>
      <textarea ref=${h} rows="1" maxlength=${$t} placeholder=${`Message ${o.name}`} value=${l} aria-label=${`Message ${o.name}`}
        onInput=${b=>{s(b.target.value),b.target.style.height="",b.target.style.height=Math.min(120,b.target.scrollHeight)+"px"}}
        onKeyDown=${b=>{b.key==="Enter"&&!b.shiftKey&&!("ontouchstart"in window)&&(b.preventDefault(),p())}}></textarea>
      <button class="bot-send" type="submit" disabled=${!l.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
    </form>`}
  </div>`}var vt=Q(()=>import("./c-UZ2SQB3X.js"),"openRecap");ee();var yt=()=>i`<div class="boot">NOVUM</div>`,zt=U(()=>import("./c-JNZQNHS7.js"),"AuthScreen",yt),_t=U(()=>import("./c-JNZQNHS7.js"),"DayZero",yt),Ut=U(()=>import("./c-H7ZZ2OQ7.js"),"Fitness",()=>i`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),Wt=Q(()=>import("./c-WBRA6EAY.js"),"openLogger");try{Object.keys(localStorage).filter(e=>e.startsWith("novum.cardio.live.")).forEach(e=>localStorage.removeItem(e))}catch{}var W=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Bot",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"progress",label:"Progress",icon:$.progress},{id:"profile",label:"Profile",icon:$.profile}];function Gt({tab:e,go:o,dot:t,unread:r,bot:l}){return i`<nav class="tabbar" aria-label="Main">
    ${W.map(s=>s.raised?i`<button data-tab=${s.id} class="tab tab-raised ${e===s.id?"on":""}" aria-current=${e===s.id?"page":void 0} onClick=${()=>o(s.id)} aria-label=${l.name}>
      <span class="tab-orb"><${T} look=${l.look} size=${46} /></span><span class="tab-l">${l.name}</span></button>`:i`<button data-tab=${s.id} class="tab ${e===s.id?"on":""}" aria-current=${e===s.id?"page":void 0} onClick=${()=>o(s.id)}
      aria-label=${s.id==="home"&&r?`Home, ${r} new in Activity`:void 0}>
      <span class="tab-ic">${s.icon()}${s.id==="checkin"&&t&&i`<i class="tab-dot"></i>`}${s.id==="home"&&r>0&&i`<i class="tab-count">${r>9?"9+":r}</i>`}</span><span class="tab-l">${s.label}</span></button>`)}
  </nav>`}var re=document.documentElement;function kt(){let e=window.scrollY;re.style.setProperty("--st",Math.max(0,Math.min(1,(e-10)/30)).toFixed(3)),re.style.setProperty("--ov",(1+Math.max(0,-e)*.0016).toFixed(4)),re.classList.toggle("scrolled",e>30)}window.addEventListener("scroll",kt,{passive:!0});var ce=new Set;function St(e,o,t){!o||ce.size>=5||ce.has(o)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(o)||/-extension:\/\//i.test(t||"")||(ce.add(o),Ae(e,o,t))}window.addEventListener("error",e=>St(`${(e.filename||"").split("/").slice(-2).join("/")}:${e.lineno||0}`,e.message,e.error?.stack));window.addEventListener("unhandledrejection",e=>St("promise",e.reason?.message||String(e.reason||""),e.reason?.stack));function Yt({s:e}){let o=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash.slice(1),[t,r]=y(W.some(n=>n.id===o)?o:"home");f(()=>{o==="activity"&&(history.replaceState(null,"","#home"),setTimeout(te,400)),o==="sos"&&(history.replaceState(null,"","#home"),setTimeout(se,400)),o==="plan"&&(history.replaceState(null,"","#home"),setTimeout(oe,400)),o==="letters"&&(history.replaceState(null,"","#home"),setTimeout(q,400)),o==="recap"&&(history.replaceState(null,"","#home"),setTimeout(vt,400))},[]);let l=N({}),s=(n,{quiet:a}={})=>{if(n===t){a||window.scrollTo({top:0,behavior:"smooth"});return}if(l.current[t]=window.scrollY,a||v(),history.replaceState(null,"","#"+n),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){r(n);return}let c=W.map(C=>C.id);document.documentElement.dataset.tabDir=c.indexOf(n)>c.indexOf(t)?"fwd":"back";let p=document.startViewTransition(()=>(r(n),new Promise(C=>setTimeout(C,0)))),g=()=>{};p.ready.catch(g),p.finished.catch(g),p.updateCallbackDone.catch(g)};H(()=>{window.scrollTo(0,l.current[t]||0),kt()},[t]),f(()=>{let n=()=>{let a=location.hash.slice(1);if(a==="activity"){r("home"),history.replaceState(null,"","#home"),te();return}if(a==="sos"){r("home"),history.replaceState(null,"","#home"),se();return}if(a==="plan"){r("home"),history.replaceState(null,"","#home"),oe();return}if(a==="letters"){r("home"),history.replaceState(null,"","#home"),q();return}if(a==="recap"){r("home"),history.replaceState(null,"","#home"),vt();return}if(a==="goals"){r("fitness"),history.replaceState(null,"","#fitness");return}W.some(c=>c.id===a)&&r(a)};return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),f(()=>{let n=setTimeout(Ke,700);return()=>clearTimeout(n)},[]),f(()=>{let n=()=>{let p=Ue();if(p){if(We(),p.toLowerCase()===(L()?.user?.username||"").toLowerCase()){_("That’s your own code. Show it to a friend to scan");return}Je(p)}};if(!e.tourDone)return;let a=setTimeout(n,900),c=()=>{ee(),n()};return window.addEventListener("hashchange",c),()=>{clearTimeout(a),window.removeEventListener("hashchange",c)}},[e.tourDone]);let u={home:dt,checkin:pt,bot:gt,fitness:Ut,progress:rt,profile:lt}[t],d=!e.checkins[k()]?.mood;f(()=>{let n=()=>{ze(je()),Ge()},a=setTimeout(n,1200),c=setInterval(n,6e4);return()=>{clearTimeout(a),clearInterval(c)}},[]);let h=st(),m=(h.unread||0)+(d?1:0);return f(()=>{try{"setAppBadge"in navigator&&(m?navigator.setAppBadge(m):navigator.clearAppBadge()).catch(()=>{})}catch{}},[m]),i`<div class="app">
    <main class="screen ${t==="bot"?"screen-bot":""}" key=${t}><${u} s=${e} go=${s} /></main>
    ${e.fitness?.active&&i`<button class="fx-bar" onClick=${Wt}><span class="fx-live-dot"></span><span>${e.fitness.active.name}</span><b>Resume</b></button>`}
    <${Gt} tab=${t} go=${s} dot=${d} unread=${h.unread||0} bot=${e.bot} />
    <${at} />
    <${nt} s=${e} go=${s} />
  </div>`}function Vt(){let[e,o]=y(!!window.__novumUpdate);return f(()=>{let t=()=>o(!0);return window.addEventListener("novum-update",t),()=>window.removeEventListener("novum-update",t)},[]),e?i`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{v(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>o(!1)}>${$.plus()}</button>
  </div>`:null}function Jt(){let[e,o]=y(L()),[t,r]=y(w()),[l,s]=y(!1);f(()=>ye(o),[]),f(()=>R(h=>r(h)),[]),f(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let u=e?.user?.id;f(()=>{if(!u){He(),Pe(),Xe(),Ve(),Ze(),tt(),pe({wipe:!1}),s(!0);return}if(ue(u),ot(),Re()){let h=me();h&&(he({...h,setupDone:!1}),Le(h.notify),$e())}s(w().setupDone),Promise.resolve(Ie(u)).finally(()=>s(!0)),Oe(),Qe(),Ye(),Se().then(h=>{let m=w().profile.dob;h&&!h.dob&&m&&we({dob:m}).catch(()=>{})}).catch(()=>{})},[u]);let d;return e?l?t.setupDone?d=i`<${Yt} s=${t} />`:d=i`<${_t} user=${e.user} />`:d=i`<div class="boot">NOVUM</div>`:d=i`<${zt} />`,i`${d}<${_e} /><${it} /><${Ce} /><${Vt} />`}le(i`<${Jt} />`,document.getElementById("app"));window.__novumBooted=!0;
