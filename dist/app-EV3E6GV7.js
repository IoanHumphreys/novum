import{a as Kt,b as jt,c as ot,d as ne,e as ae,f as ie,g as re,h as st,i as le,j as nt,k as ce,l as at,m as de,p as ue}from"./c-7HR3UHHH.js";import{c as tt,l as It,o as Ht,p as Rt,z as qt}from"./c-OZUMLP5L.js";import"./c-BYYYVQWO.js";import{c as oe}from"./c-C3NRXORV.js";import{c as se}from"./c-NTI4RQ7U.js";import{b as et,c as Wt,d as Yt,f as Vt,k as Jt,l as Zt,o as Qt,r as Xt,s as te,t as ee}from"./c-SBUO3ATK.js";import{a as _t,b as Ut,c as Gt}from"./c-7KFL7F3K.js";import"./c-RT5M243I.js";import{b as X,l as Bt,m as Mt,n as Nt,p as Lt,q as Ot,r as Pt}from"./c-Y5ZXJNSZ.js";import{b as zt}from"./c-UDYEAPRN.js";import{c as I,e as wt,f as At,ia as xt,q as Ct,r as Dt}from"./c-YJQ2UKYE.js";import{Ba as y,Da as m,H as w,Ha as z,I as W,Ja as Ft,Ka as q,L as Y,La as Tt,N as ht,Na as Et,O as T,Oa as x,P as $t,Pa as _,Q as V,Qa as Z,S as D,T as j,U as mt,Ua as U,V as bt,W as A,Wa as G,X as ft,Xa as Q,Y as gt,Z as vt,a as pt,b as v,ba as P,c as g,d as K,e as M,f as n,ka as yt,la as kt,pa as J,v as F,x as O,ya as St}from"./c-X2F2EE7I.js";var Fe=t=>t==null?"Not logged":t===0?"None":t<=3?"Mild":t<=6?"Noticeable":t<=8?"Strong":"Intense",Te=t=>t==null?"#8A93A6":t<=2?"#30D158":t<=4?"#A8D84A":t<=6?"#FFD60A":t<=8?"#FF9F0A":"#FF453A",Ee=0;function Be({level:t}){let[o]=v(()=>`mp${++Ee}`),e=t/5;return n`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${o}><rect width="24" height="24" fill="#fff" />${e<1&&n`<circle cx=${12-16*e} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${o})`} />
  </svg>`}function he({s:t}){let o=w(),[e,i]=v(o),r=t.checkins[e]||{},a=s=>A(l=>{l.checkins[e]={...l.checkins[e]||{},...s,t:Date.now()}}),d=s=>{let l=w(Y(W(e),s));l<=o&&(y(),i(l))},c=e===o,h=t.goals.filter(s=>s.type==="habit"),$=r.mood,u=s=>{i(s),window.scrollTo({top:0,behavior:"smooth"})},p=(s,l,b,S="")=>n`<section class="ci-sec ${S}"><div class="ci-t"><b>${s}</b>${l&&n`<small>${l}</small>`}</div>${b}</section>`;return n`<${Tt} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>d(-1)} aria-label="Previous day">${m.left()}</button>
      <div class="ci-day-t"><b>${c?"Today":T(e,{weekday:"long"})}</b><span>${T(e,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>d(1)} disabled=${c} aria-label="Next day">${m.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${p(c?"How are you feeling?":"How were you feeling?",$?n`<span class="ci-done">${m.check()} ${c?"Checked in":"Logged"}</span>`:"",n`
        <div class="ci-moods ${$?"picked":""}">
          ${F.map((s,l)=>n`<button key=${s.v} class="ci-m ${$===s.v?"on":""}" style=${`--c:${O[l]}`} onClick=${()=>{y(10),a({mood:s.v})}} aria-pressed=${$===s.v}>
            <span class="ci-m-e">${s.e}</span><span class="ci-m-l">${s.l}</span></button>`)}
        </div>`)}

      ${t.quits.length>0&&p("Cravings","0 none · 10 strongest",t.quits.map(s=>{let l=r[s.id],b=Te(l);return n`<div class="ci-crave" key=${s.id} style=${`--c:${b}`}>
          <div class="ci-crave-top"><span>${s.emoji} ${s.label}</span><span class="ci-crave-v ${l==null?"unset":""}">${l==null?"Slide to log":n`<b>${l}</b> ${Fe(l)}`}</span></div>
          <input type="range" min="0" max="10" step="1" value=${l??0} style=${`--c:${b};--p:${(l??0)/10*100}%`}
            class="ci-range ${l==null?"unset":""}" aria-label=${`${s.label} craving`}
            onInput=${S=>{let k=+S.target.value;k!==l&&(y(4),a({[s.id]:k}))}} />
        </div>`}))}

      ${p("Sleep last night","",n`<div class="ci-sleep">
        ${Ot.map((s,l)=>n`<button key=${s} class="ci-s ${r.sleep===l+1?"on":""}" style=${`--c:${Pt[l]}`} aria-pressed=${r.sleep===l+1}
          onClick=${()=>{y(8),a({sleep:r.sleep===l+1?void 0:l+1})}}><${Be} level=${l+1} /><small>${s}</small></button>`)}
      </div>`)}

      ${p("Notes","Optional",n`<div class="ci-note"><${Lt} key=${e} value=${r.note||""} onSave=${s=>a({note:s})} /></div>`)}

      ${h.length>0&&p(c?"Habits today":"Habits that day","",n`<div class="ci-habits">${h.map(s=>{let l=(s.ticks||[]).includes(e);return n`<div class="ci-habit" key=${s.id}>
          <span class="row-ic tinted" style=${`--c:${s.color}`}><${oe} g=${s} /></span>
          <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">${Bt(s)}</span></span>
          <button class="tick ${l?"on":""}" style="--c:${s.color}" aria-pressed=${l} onClick=${()=>Mt(s.id,e)}>${m.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${t.quits.length>0&&n`<div class="ci-sos"><${ce} compact /></div>`}

    <${Me} s=${t} day=${e} onPick=${u} />
  <//>`}function Me({s:t,day:o,onPick:e}){let i=new Date,r=Array.from({length:7},(d,c)=>w(Y(i,c-6))),a=r.filter(d=>t.checkins[d]?.mood).length;return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Ne(t,o,e)}>See month ${m.chevron()}</button></div>
    <div class="card ci-week">
      ${r.map(d=>{let c=t.checkins[d]?.mood;return n`<button key=${d} class=${`ci-wd ${d===o?"sel":""} ${c?"has":""}`} style=${c?`--c:${O[c-1]}`:""}
          onClick=${()=>{y(),e(d)}} aria-label=${`${T(d,{weekday:"long",day:"numeric",month:"long"})}${c?`, ${F[c-1].l}`:", no check-in"}`}>
          <small>${T(d,{weekday:"short"}).slice(0,1)}</small>
          <i>${c?F[c-1].e:""}</i>
          <b>${W(d).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${a===7?"Every day this week. Brilliant.":`${a} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Ne(t,o,e){z(i=>n`<${q} title="Your check-ins" right=${n`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body"><${Oe} s=${D()} day=${o} onPick=${r=>{i(),e(r)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var Le=["January","February","March","April","May","June","July","August","September","October","November","December"];function Oe({s:t,day:o,onPick:e}){let i=w(),[r,a]=v(o.slice(0,7));g(()=>{a(o.slice(0,7))},[o.slice(0,7)]);let[d,c]=r.split("-").map(Number),h=(new Date(d,c-1,1).getDay()+6)%7,$=new Date(d,c,0).getDate(),u=s=>{let l=new Date(d,c-1+s,1),b=`${l.getFullYear()}-${X(l.getMonth()+1)}`;b<=i.slice(0,7)&&(y(),a(b))},p=Object.keys(t.checkins).filter(s=>s.startsWith(r)&&t.checkins[s].mood).length;return n`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>u(-1)} aria-label="Previous month">${m.left()}</button>
      <div class="cal-t"><b>${Le[c-1]} ${d}</b><span>${p} check-in${p===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>u(1)} disabled=${r>=i.slice(0,7)} aria-label="Next month">${m.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((s,l)=>n`<span class="cal-wd" key=${"w"+l}>${s}</span>`)}
      ${Array.from({length:h},(s,l)=>n`<span key=${"b"+l}></span>`)}
      ${Array.from({length:$},(s,l)=>{let b=`${r}-${X(l+1)}`,S=t.checkins[b],k=S?.mood,H=b>i;return n`<button key=${b} class="cal-d ${k?"has":""} ${b===i?"today":""} ${b===o?"sel":""}" disabled=${H}
          style=${k?`--mc:${O[k-1]}`:""} aria-label=${`${T(b,{weekday:"long",day:"numeric",month:"long"})}${k?`, ${F[k-1].l}`:""}`}
          onClick=${()=>{y(),e(b)}}>${l+1}${S?.note?n`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${F.map((s,l)=>n`<span key=${s.v}><i style="background:${O[l]}"></i>${s.l}</span>`)}</div>
  </div>`}var $e=80,Ie=20,me=1500,lt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],ct=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],He=t=>lt.find(o=>o.id===t)||lt[0],Re=t=>ct.find(o=>o.id===t)||ct[0],Ke=["❤️","👍","😂","🙌","🔥","🤔"];function B({look:t,size:o=72,thinking:e=!1}){let i=He(t);return n`<span class="bot-av ${e?"thinking":""}" style=${`--a:${i.a};--b:${i.b};--c:${i.c};--size:${o}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40"><ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" />
      <path d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" /></svg>
  </span>`}var E=864e5;function je(t,o=Date.now()){let e=[],i=J(t.profile);i&&e.push(`Age: ${i}`);for(let u of t.quits){let p=Math.floor(P(u,o)/E),s=Math.floor(kt(u,o)/E),l=yt(u,o);e.push(`Quitting ${u.label}: ${p} days free now (best run ${s} days, ${u.resets?.length||0} restarts)${l>=1?`, about ${$t(l,0)} saved`:""}`)}t.quits.length||e.push("Not quitting anything in Novum (here for fitness and habits).");let r=t.cravings.filter(u=>o-u.t<7*E);if(r.length){let u={};r.forEach(s=>(s.triggers||[]).forEach(l=>{u[l]=(u[l]||0)+1}));let p=Object.entries(u).sort((s,l)=>l[1]-s[1]).slice(0,3).map(([s])=>s);e.push(`Cravings in the last 7 days: ${r.length}, ${r.filter(s=>s.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let d=[...Array(7)].map((u,p)=>w(new Date(o-p*E))).map(u=>t.checkins[u]).filter(u=>u?.mood);if(d.length){let u=d.map(s=>F[s.mood-1]?.l).filter(Boolean),p=d.map(s=>s.sleep).filter(Boolean);e.push(`Check-ins in the last 7 days: ${d.length}; moods (newest first): ${u.join(", ")}${p.length?`; average sleep ${(p.reduce((s,l)=>s+l,0)/p.length).toFixed(1)} out of 5`:""}`),t.checkins[w(new Date(o))]?.mood||e.push("Hasn’t checked in today yet.")}let c=(t.fitness?.workouts||[]).filter(u=>u.end&&o-new Date(u.end).getTime()<28*E);if(c.length){let u=c.reduce((s,l)=>new Date(s.end)>new Date(l.end)?s:l),p=Math.floor((o-new Date(u.end).getTime())/E);e.push(`Workouts in the last 4 weeks: ${c.length}; last one "${u.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else t.fitness?.workouts?.length&&e.push("No workouts logged in the last 4 weeks.");t.fitness?.routines?.length&&e.push(`Saved routines: ${t.fitness.routines.slice(0,5).map(u=>u.name).join(", ")}`);let h=(t.goals||[]).filter(u=>!St(u,t)).slice(0,5);h.length&&e.push(`Goals: ${h.map(u=>u.name).join("; ")}`),t.reasons?.length&&e.push(`Their reasons for quitting: ${t.reasons.slice(0,5).map(u=>typeof u=="string"?u:u.text).filter(Boolean).join("; ")}`);let $=(t.events||[]).filter(u=>!u.outcome&&u.date>=w(new Date(o))).slice(0,2);return $.length&&e.push(`Tough days coming up: ${$.map(u=>`${u.title} on ${T(u.date,{day:"numeric",month:"short"})}`).join("; ")}`),e.join(`
`).slice(0,3e3)}var N=!1;async function ze(t,o){let e=t.trim().slice(0,me);if(!e||N)return;N=!0,o({thinking:!0,error:""});let i=V();A(r=>{r.bot.chat.push({id:i,role:"me",text:e,t:Date.now()}),r.bot.chat=r.bot.chat.slice(-$e)}),await be(i,o)}async function be(t,o){let e=D(),i=e.bot.chat.findIndex(a=>a.id===t),r=e.bot.chat.slice(0,i+1).filter(a=>!a.failed||a.id===t).slice(-Ie).map(a=>({role:a.role,text:a.text}));try{let a=await At("POST","/bot/chat",{messages:r,context:e.bot.useData?je(e):"",botName:e.bot.name});A(d=>{let c=d.bot.chat.find(h=>h.id===t);c&&(delete c.failed,a.reaction&&(c.react=a.reaction)),d.bot.chat.push({id:V(),role:"bot",text:a.reply,t:Date.now(),...a.help&&a.help!=="none"?{help:a.help}:{},...a.suggestions?.length?{sug:a.suggestions}:{}}),d.bot.chat=d.bot.chat.slice(-$e)}),a.reaction&&y(10),o({thinking:!1,error:"",left:a.left})}catch(a){a.data?.tooYoung&&A(d=>{d.bot.blocked=!0}),A(d=>{let c=d.bot.chat.find(h=>h.id===t);c&&(c.failed=!0)}),o({thinking:!1,error:a.message})}finally{N=!1}}var it=t=>`tel:${t.replace(/\s/g,"")}`;function qe({kind:t}){return t==="crisis"?n`<div class="bot-help crisis" role="note">
      <b>${m.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${it("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:t==="support"?n`<div class="bot-help" role="note">
      <b>${m.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${it("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${it("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:n`<div class="bot-help soft" role="note">
    <b>${m.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var rt=t=>t.split(/\*\*(.+?)\*\*/g).map((o,e)=>e%2?n`<b>${o}</b>`:o);function _e({text:t}){let o=[],e=null;for(let i of String(t).split(`
`)){let r=i.trim(),a=r.match(/^[-•*]\s+(.+)/),d=r.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let c=a?"ul":"ol";(!e||e.type!==c)&&(e={type:c,items:[]},o.push(e)),e.items.push(a?a[1]:d[2])}else e=null,r&&o.push({type:"p",text:r})}return o.map(i=>i.type==="p"?n`<p>${rt(i.text)}</p>`:i.type==="ul"?n`<ul class="rt-ul">${i.items.map(r=>n`<li><i class="rt-dot"></i><span>${rt(r)}</span></li>`)}</ul>`:n`<ol class="rt-ol">${i.items.map((r,a)=>n`<li><span class="rt-n">${a+1}</span><span>${rt(r)}</span></li>`)}</ol>`)}function Ue({m:t,onRetry:o,look:e,last:i,onSuggest:r}){let[a,d]=v(!1),c=h=>{y(8),A($=>{let u=$.bot.chat.find(p=>p.id===t.id);u&&(u.react=u.react===h?void 0:h)}),d(!1)};return t.role==="me"?n`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&n`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&n`<button class="bot-retry" onClick=${()=>o(t.id)}>${m.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:n`<div class="bot-msg bot">
    <${B} look=${e} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${_e} text=${t.text} /></div>
      ${t.help&&n`<${qe} kind=${t.help} />`}
      <div class="bot-acts">
        ${t.react&&!a&&n`<button class="bot-mine" onClick=${()=>d(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${a?n`<div class="bot-pick" role="group" aria-label="React">${Ke.map(h=>n`<button class=${t.react===h?"on":""} onClick=${()=>c(h)} aria-label=${`React ${h}`}>${h}</button>`)}</div>`:!t.react&&n`<button class="bot-react-btn" onClick=${()=>d(!0)} aria-label="Add a reaction"><${Ge} /> React</button>`}
      </div>
      ${i&&t.sug?.length>0&&n`<div class="bot-sugs">${t.sug.map(h=>n`<button class="bot-sug" onClick=${()=>r(h)}>${h}</button>`)}</div>`}
    </div>
  </div>`}var Ge=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,We=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function Ye(){z(t=>n`<${Ve} close=${t} />`,{tall:!0})}function Ve({close:t}){let[o,e]=v(D());g(()=>j(e),[]);let i=o.bot,r=a=>{y(6),A(d=>Object.assign(d.bot,a))};return n`<${q} title=${`Customise ${i.name}`} right=${n`<button class="link" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${fe(i.bg)}><${B} look=${i.look} size=${84} /><b>${i.name}</b></div>
      <div class="card bot-name-card"><${Z} label="Name"><input maxlength="20" autocapitalize="words" value=${i.name}
        onChange=${a=>r({name:a.target.value.trim().slice(0,20)||"Nova"})} /></${Z}></div>
      <${x} header="Look">
        <div class="bot-looks">${lt.map(a=>n`<button class="bot-look ${i.look===a.id?"on":""}" onClick=${()=>r({look:a.id})} aria-pressed=${i.look===a.id}>
          <${B} look=${a.id} size=${48} /><small>${a.name}</small></button>`)}</div>
      </${x}>
      <${x} header="Background">
        <div class="bot-looks">${ct.map(a=>n`<button class="bot-bgopt ${i.bg===a.id?"on":""}" onClick=${()=>r({bg:a.id})} aria-pressed=${i.bg===a.id}>
          <span style=${`background:linear-gradient(${a.top}, ${a.bottom})`}></span><small>${a.name}</small></button>`)}</div>
      </${x}>
      <${x} header="Personal" footer=${`${i.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${_} icon=${m.sliders()} tint="#3B9BFF" title="Use my Novum data"><${Et} on=${i.useData} onChange=${a=>r({useData:a})} label="Use my Novum data" /></${_}>
      </${x}>
      <${x}>
        <${_} icon=${m.trash()} danger title="Clear chat" onClick=${()=>Nt({title:"Clear chat?",text:`This deletes your messages with ${i.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{A(a=>{a.bot.chat=[]}),U("Chat cleared")}})} />
      </${x}>
    </div>`}var fe=t=>{let o=Re(t);return`background:radial-gradient(120% 70% at 50% 0%, ${o.top}, ${o.bottom} 75%)`};function Je(){let[t,o]=v(0);return g(()=>{let e=window.visualViewport;if(!e)return;let i=()=>o(Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop)));return e.addEventListener("resize",i),e.addEventListener("scroll",i),()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i)}},[]),g(()=>(document.documentElement.classList.toggle("kb-open",t>80),()=>document.documentElement.classList.remove("kb-open")),[t>80]),t>80?t:0}var Ze=t=>t?"Thinking…":navigator.onLine?"Here for you":"Offline",Qe=[{q:"I’m craving right now",t:"I’m craving",sub:"Get through it",icon:()=>m.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>m.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>m.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>n`<${We} />`,c:"#A26BFF"}];function Xe({s:t,name:o,onAsk:e}){let i=I()?.user?.firstName,r=[...t.quits].sort(($,u)=>P(u)-P($))[0],a=r?Math.floor(P(r)/E):null,d=!!t.checkins[w()]?.mood,c=ht(new Date).getTime(),h=(t.fitness?.workouts||[]).filter($=>$.end&&new Date($.end).getTime()>=c).length;return n`<div class="bot-welcome">
    <h2>Hi${i?` ${i}`:""}</h2>
    <p>I’m ${o}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${r&&n`<div><b>${a}</b><small>${a===1?"day":"days"} ${r.label} free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${h}</b><small>${h===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Qe.map($=>n`<button class="bot-start" style=${`--c:${$.c}`} onClick=${()=>e($.q)}>
      <span class="bs-ic">${$.icon()}</span><b>${$.t}</b><small>${$.sub}</small></button>`)}</div>
  </div>`}function ge({s:t}){let o=t.bot,[e,i]=v({thinking:N,error:"",left:null}),[r,a]=v(""),d=Je(),c=M(null),h=M(null),$=J(t.profile),u=o.blocked||$!=null&&$<18,p=o.chat.length,s=f=>i(C=>({...C,...f})),l=M(!0);K(()=>{p&&c.current?.scrollIntoView({block:"end",behavior:l.current?"auto":"smooth"}),l.current=!1},[p,e.thinking,d]);let b=f=>ze(f,s),S=()=>{let f=r;a(""),h.current&&(h.current.style.height=""),b(f)},k=f=>{N||(s({thinking:!0,error:""}),N=!0,be(f,s))},H=Ze(e.thinking),we=n`<header class="bot-head">
    <button class="bot-gear" onClick=${Ye} aria-label=${`Customise ${o.name}`}>${m.sliders()}</button>
    <span class="bot-aura ${e.thinking?"busy":""}"><${B} look=${o.look} size=${64} thinking=${e.thinking} /></span>
    <div class="bot-who">
      <div class="bot-name">${o.name}</div>
      <div class="bot-status ${e.thinking?"busy":H==="Offline"?"off":""}" role="status">${H}</div>
    </div>
  </header>`,R;if(u)R=n`<div class="bot-intro"><h2>${o.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(o.agreedAt){let f=o.chat[o.chat.length-1]?.id;R=n`<div class="bot-chat">
      ${!p&&n`<${Xe} s=${t} name=${o.name} onAsk=${b} />`}
      ${o.chat.map(C=>n`<${Ue} key=${C.id} m=${C} look=${o.look} onRetry=${k} last=${C.id===f&&!e.thinking} onSuggest=${b} />`)}
      ${e.thinking&&n`<div class="bot-msg bot"><${B} look=${o.look} size=${30} thinking /><div class="bot-col"><div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div></div></div>`}
      ${e.error&&n`<p class="bot-err">${e.error}</p>`}
      ${e.left!=null&&e.left<=10&&n`<p class="bot-note">${e.left} ${e.left===1?"message":"messages"} left today</p>`}
      <div ref=${c} class="bot-end"></div>
    </div>`}else{let f=(C,Ce,De,xe)=>n`<div class="bot-point"><span class="bp-ic" style=${`--c:${Ce}`}>${C}</span><div><b>${De}</b><small>${xe}</small></div></div>`;R=n`<div class="bot-intro">
      <h2>Meet ${o.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${o.name} knows your Novum progress, so answers fit you.</p>
      ${f(m.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${f(m.check(),"#3B9BFF","Honest when unsure",`If ${o.name} isn’t certain, it says so and points you to the right people.`)}
      ${f(m.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{y(10),A(C=>{C.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let Ae=!u&&!!o.agreedAt;return n`<div class="bot-page">
    <div class="bot-bg" style=${fe(o.bg)} aria-hidden="true"></div>
    ${we}
    ${R}
    ${Ae&&n`<form class="bot-compose" style=${d?`bottom:${d}px`:""} onSubmit=${f=>{f.preventDefault(),S()}}>
      <div class="bot-field">
        <textarea ref=${h} rows="1" maxlength=${me} placeholder=${`Message ${o.name}`} value=${r} aria-label=${`Message ${o.name}`}
          onInput=${f=>{a(f.target.value),f.target.style.height="",f.target.style.height=Math.min(120,f.target.scrollHeight)+"px"}}
          onKeyDown=${f=>{f.key==="Enter"&&!f.shiftKey&&!("ontouchstart"in window)&&(f.preventDefault(),S())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!r.trim()||e.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}var ve=Q(()=>import("./c-4LYKO3WH.js"),"openRecap");et();var ye=()=>n`<div class="boot">NOVUM</div>`,to=G(()=>import("./c-WBJLDYXZ.js"),"AuthScreen",ye),eo=G(()=>import("./c-WBJLDYXZ.js"),"DayZero",ye),oo=G(()=>import("./c-MVB5MN67.js"),"Fitness",()=>n`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),so=Q(()=>import("./c-B5ZJXMIJ.js"),"openLogger");try{Object.keys(localStorage).filter(t=>t.startsWith("novum.cardio.live.")).forEach(t=>localStorage.removeItem(t))}catch{}var L=[{id:"home",label:"Home",icon:m.home},{id:"checkin",label:"Check-in",icon:m.checkin},{id:"bot",label:"Nova",raised:!0},{id:"fitness",label:"Fitness",icon:m.dumbbell},{id:"profile",label:"Profile",icon:m.profile}];function no({tab:t,go:o,dot:e,unread:i,bot:r}){let a=c=>n`<button data-tab=${c.id} class="tab ${t===c.id?"on":""}" aria-current=${t===c.id?"page":void 0} onClick=${()=>o(c.id)}
      aria-label=${c.id==="home"&&i?`Home, ${i} new in Activity`:void 0}>
      <span class="tab-ic">${c.icon()}${c.id==="checkin"&&e&&n`<i class="tab-dot"></i>`}${c.id==="home"&&i>0&&n`<i class="tab-count">${i>9?"9+":i}</i>`}</span><span class="tab-l">${c.label}</span></button>`,d=L.findIndex(c=>c.raised);return n`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${L.slice(0,d).map(a)}</div>
    <button data-tab="bot" class="tab tab-raised ${t==="bot"?"on":""}" aria-current=${t==="bot"?"page":void 0} onClick=${()=>o("bot")} aria-label=${r.name}>
      <span class="tab-orb"><${B} look=${r.look} size=${46} /></span><span class="tab-l">${r.name}</span></button>
    <div class="tab-side">${L.slice(d+1).map(a)}</div>
  </div></nav>`}var dt=document.documentElement;function ke(){let t=window.scrollY;dt.style.setProperty("--st",Math.max(0,Math.min(1,(t-10)/30)).toFixed(3)),dt.style.setProperty("--ov",(1+Math.max(0,-t)*.0016).toFixed(4)),dt.classList.toggle("scrolled",t>30)}window.addEventListener("scroll",ke,{passive:!0});var ut=new Set;function Se(t,o,e){!o||ut.size>=5||ut.has(o)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(o)||/-extension:\/\//i.test(e||"")||(ut.add(o),xt(t,o,e))}window.addEventListener("error",t=>Se(`${(t.filename||"").split("/").slice(-2).join("/")}:${t.lineno||0}`,t.message,t.error?.stack));window.addEventListener("unhandledrejection",t=>Se("promise",t.reason?.message||String(t.reason||""),t.reason?.stack));function ao({s:t}){let o=location.hash==="#progress",e=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[i,r]=v(L.some(p=>p.id===e)?e:"home");g(()=>{e==="activity"&&(history.replaceState(null,"","#home"),setTimeout(st,400)),e==="sos"&&(history.replaceState(null,"","#home"),setTimeout(at,400)),e==="plan"&&(history.replaceState(null,"","#home"),setTimeout(nt,400)),e==="letters"&&(history.replaceState(null,"","#home"),setTimeout(tt,400)),o&&(history.replaceState(null,"","#profile"),setTimeout(ot,400)),e==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ve,400))},[]);let a=M({}),d=(p,{quiet:s}={})=>{if(p===i){s||window.scrollTo({top:0,behavior:"smooth"});return}if(a.current[i]=window.scrollY,s||y(),history.replaceState(null,"","#"+p),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){r(p);return}let l=L.map(k=>k.id);document.documentElement.dataset.tabDir=l.indexOf(p)>l.indexOf(i)?"fwd":"back";let b=document.startViewTransition(()=>(r(p),new Promise(k=>setTimeout(k,0)))),S=()=>{};b.ready.catch(S),b.finished.catch(S),b.updateCallbackDone.catch(S)};K(()=>{window.scrollTo(0,a.current[i]||0),ke()},[i]),g(()=>{let p=()=>{let s=location.hash.slice(1);if(s==="activity"){r("home"),history.replaceState(null,"","#home"),st();return}if(s==="sos"){r("home"),history.replaceState(null,"","#home"),at();return}if(s==="plan"){r("home"),history.replaceState(null,"","#home"),nt();return}if(s==="letters"){r("home"),history.replaceState(null,"","#home"),tt();return}if(s==="recap"){r("home"),history.replaceState(null,"","#home"),ve();return}if(s==="progress"){r("profile"),history.replaceState(null,"","#profile"),ot();return}if(s==="goals"){r("fitness"),history.replaceState(null,"","#fitness");return}L.some(l=>l.id===s)&&r(s)};return window.addEventListener("hashchange",p),()=>window.removeEventListener("hashchange",p)},[]),g(()=>{let p=setTimeout(qt,700);return()=>clearTimeout(p)},[]),g(()=>{let p=()=>{let b=Wt();if(b){if(Yt(),b.toLowerCase()===(I()?.user?.username||"").toLowerCase()){U("That’s your own code. Show it to a friend to scan");return}Qt(b)}};if(!t.tourDone)return;let s=setTimeout(p,900),l=()=>{et(),p()};return window.addEventListener("hashchange",l),()=>{clearTimeout(s),window.removeEventListener("hashchange",l)}},[t.tourDone]);let c={home:ue,checkin:he,bot:ge,fitness:oo,profile:de}[i],h=!t.checkins[w()]?.mood;g(()=>{let p=()=>{Ut(_t()),Vt()},s=setTimeout(p,1200),l=setInterval(p,6e4);return()=>{clearTimeout(s),clearInterval(l)}},[]);let $=ie(),u=($.unread||0)+(h?1:0);return g(()=>{try{"setAppBadge"in navigator&&(u?navigator.setAppBadge(u):navigator.clearAppBadge()).catch(()=>{})}catch{}},[u]),n`<div class="app">
    <main class="screen ${i==="bot"?"screen-bot":""}" key=${i}><${c} s=${t} go=${d} /></main>
    ${t.fitness?.active&&n`<button class="fx-bar" onClick=${so}><span class="fx-live-dot"></span><span>${t.fitness.active.name}</span><b>Resume</b></button>`}
    <${no} tab=${i} go=${d} dot=${h} unread=${$.unread||0} bot=${t.bot} />
    <${re} />
    <${le} s=${t} go=${d} />
  </div>`}function io(){let[t,o]=v(!!window.__novumUpdate);return g(()=>{let e=()=>o(!0);return window.addEventListener("novum-update",e),()=>window.removeEventListener("novum-update",e)},[]),t?n`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{y(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>o(!1)}>${m.plus()}</button>
  </div>`:null}function ro(){let[t,o]=v(I()),[e,i]=v(D()),[r,a]=v(!1);g(()=>wt(o),[]),g(()=>j(h=>i(h)),[]),g(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let d=t?.user?.id;g(()=>{if(!d){jt(),Rt(),ee(),Zt(),Xt(),ne(),bt({wipe:!1}),a(!0);return}if(mt(d),ae(),zt()){let h=gt();h&&(ft({...h,setupDone:!1}),It(h.notify),vt())}a(D().setupDone),Promise.resolve(Kt(d)).finally(()=>a(!0)),Ht(),te(),Jt(),Ct().then(h=>{let $=D().profile.dob;h&&!h.dob&&$&&Dt({dob:$}).catch(()=>{})}).catch(()=>{})},[d]);let c;return t?r?e.setupDone?c=n`<${ao} s=${e} />`:c=n`<${eo} user=${t.user} />`:c=n`<div class="boot">NOVUM</div>`:c=n`<${to} />`,n`${c}<${Gt} /><${se} /><${Ft} /><${io} />`}pt(n`<${ro} />`,document.getElementById("app"));window.__novumBooted=!0;
