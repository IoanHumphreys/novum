import{a as Rt,b as Kt,c as se,d as ae,e as ne,f as ie,g as ot,h as re,i as st,j as ce,k as de,l as at,m as ue,p as pe}from"./c-2FS6HBZ5.js";import{c as tt,l as Pt,o as It,p as Ht,z as zt}from"./c-6CHTNWH4.js";import"./c-JO33LDOH.js";import{b as ee,c as oe}from"./c-ZKU4WJYE.js";import{c as le}from"./c-VZGU7LEP.js";import{b as et,c as Gt,d as Wt,f as qt,k as Vt,l as Jt,o as Zt,r as Qt,s as Xt,t as te}from"./c-PCV2SS7L.js";import{a as Yt,b as _t,c as Ut}from"./c-PER5UMOI.js";import"./c-H7ZWRU3R.js";import{b as X,l as Bt,m as Et,n as Mt,p as Nt,q as Lt,r as Ot}from"./c-LLNR2WE5.js";import{b as jt}from"./c-W4XGHIZU.js";import{c as I,e as St,f as wt,ia as Dt,q as At,r as Ct}from"./c-YJQ2UKYE.js";import{Ba as v,Da as $,H as k,Ha as j,I as W,Ja as xt,Ka as z,L as q,La as Ft,N as pt,Na as Tt,O as T,Oa as D,P as ht,Pa as Y,Q as V,Qa as Z,S as C,T as K,U as mt,Ua as _,V as $t,W as S,Wa as U,X as bt,Xa as Q,Y as ft,Z as gt,a as ut,b as y,ba as L,c as f,d as R,e as M,f as n,ka as vt,la as yt,pa as J,v as F,x as N,ya as kt}from"./c-ZWYCWOD3.js";var Be=t=>t==null?"Not logged":t===0?"None":t<=3?"Mild":t<=6?"Noticeable":t<=8?"Strong":"Intense",Ee=()=>ee({icon:"moon"})?.s();function me({s:t}){let o=k(),[e,i]=y(o),l=t.checkins[e]||{},s=a=>S(d=>{d.checkins[e]={...d.checkins[e]||{},...a,t:Date.now()}}),c=a=>{let d=k(q(W(e),a));d<=o&&(v(),i(d))},u=e===o,p=t.goals.filter(a=>a.type==="habit"),m=l.mood,r=a=>{i(a),window.scrollTo({top:0,behavior:"smooth"})};return n`<${Ft} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>c(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${u?"Today":T(e,{weekday:"long"})}</b><span>${T(e,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>c(1)} disabled=${u} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-mood ${m?"set":""}" style=${m?`--mc:${N[m-1]}`:""}>
      <div class="ci-h"><span>${u?"How are you feeling?":"How were you feeling?"}</span>
        ${m&&n`<span class="ci-done">${$.check()} ${u?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${F.map((a,d)=>n`<button key=${a.v} class="ci-m ${m===a.v?"on":""}" style=${`--c:${N[d]}`} onClick=${()=>{v(10),s({mood:a.v})}} aria-pressed=${m===a.v}>
          <span class="ci-m-e">${a.e}</span><span class="ci-m-l">${a.l}</span></button>`)}
      </div>
    </div>

    ${t.quits.length>0&&n`<div class="ci-sos"><${de} compact /></div>`}

    ${t.quits.length>0&&n`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${t.quits.map(a=>n`<div class="slider-row ci-slider" key=${a.id}>
        <div class="slider-top"><span>${a.emoji} ${a.label}</span><span class="slider-v" style=${`--c:${a.color}`}><b>${l[a.id]??"–"}</b> ${Be(l[a.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${l[a.id]??0} style="--c:${a.color};--p:${(l[a.id]??0)/10*100}%"
          class=${l[a.id]==null?"unset":""} aria-label=${`${a.label} craving`}
          onInput=${d=>{let h=+d.target.value;h!==l[a.id]&&(v(4),s({[a.id]:h}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${Lt.map((a,d)=>n`<button key=${a} class="ci-s ${l.sleep===d+1?"on":""}" style=${`--c:${Ot[d]}`} aria-pressed=${l.sleep===d+1}
          onClick=${()=>{v(8),s({sleep:l.sleep===d+1?void 0:d+1})}}><span class="ci-s-ic"><${Ee} /></span><small>${a}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${Nt} key=${e} value=${l.note||""} onSave=${a=>s({note:a})} />
    </div>

    ${p.length>0&&n`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${u?"Habits today":"Habits that day"}</span></div>
      ${p.map(a=>{let d=(a.ticks||[]).includes(e);return n`<div class="row" key=${a.id}>
          <span class="row-ic tinted" style=${`--c:${a.color}`}><${oe} g=${a} /></span>
          <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">${Bt(a)}</span></span>
          <button class="tick ${d?"on":""}" style="--c:${a.color}" aria-pressed=${d} onClick=${()=>Et(a.id,e)}>${$.check()}</button>
        </div>`})}
    </div>`}

    <${Me} s=${t} day=${e} onPick=${r} />
  <//>`}function Me({s:t,day:o,onPick:e}){let i=new Date,l=Array.from({length:7},(c,u)=>k(q(i,u-6))),s=l.filter(c=>t.checkins[c]?.mood).length;return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Ne(t,o,e)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${l.map(c=>{let u=t.checkins[c]?.mood;return n`<button key=${c} class=${`ci-wd ${c===o?"sel":""} ${u?"has":""}`} style=${u?`--c:${N[u-1]}`:""}
          onClick=${()=>{v(),e(c)}} aria-label=${`${T(c,{weekday:"long",day:"numeric",month:"long"})}${u?`, ${F[u-1].l}`:", no check-in"}`}>
          <small>${T(c,{weekday:"short"}).slice(0,1)}</small>
          <i>${u?F[u-1].e:""}</i>
          <b>${W(c).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${s===7?"Every day this week. Brilliant.":`${s} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Ne(t,o,e){j(i=>n`<${z} title="Your check-ins" right=${n`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body"><${Oe} s=${C()} day=${o} onPick=${l=>{i(),e(l)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var Le=["January","February","March","April","May","June","July","August","September","October","November","December"];function Oe({s:t,day:o,onPick:e}){let i=k(),[l,s]=y(o.slice(0,7));f(()=>{s(o.slice(0,7))},[o.slice(0,7)]);let[c,u]=l.split("-").map(Number),p=(new Date(c,u-1,1).getDay()+6)%7,m=new Date(c,u,0).getDate(),r=d=>{let h=new Date(c,u-1+d,1),g=`${h.getFullYear()}-${X(h.getMonth()+1)}`;g<=i.slice(0,7)&&(v(),s(g))},a=Object.keys(t.checkins).filter(d=>d.startsWith(l)&&t.checkins[d].mood).length;return n`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>r(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${Le[u-1]} ${c}</b><span>${a} check-in${a===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>r(1)} disabled=${l>=i.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((d,h)=>n`<span class="cal-wd" key=${"w"+h}>${d}</span>`)}
      ${Array.from({length:p},(d,h)=>n`<span key=${"b"+h}></span>`)}
      ${Array.from({length:m},(d,h)=>{let g=`${l}-${X(h+1)}`,w=t.checkins[g],x=w?.mood,G=g>i;return n`<button key=${g} class="cal-d ${x?"has":""} ${g===i?"today":""} ${g===o?"sel":""}" disabled=${G}
          style=${x?`--mc:${N[x-1]}`:""} aria-label=${`${T(g,{weekday:"long",day:"numeric",month:"long"})}${x?`, ${F[x-1].l}`:""}`}
          onClick=${()=>{v(),e(g)}}>${h+1}${w?.note?n`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${F.map((d,h)=>n`<span key=${d.v}><i style="background:${N[h]}"></i>${d.l}</span>`)}</div>
  </div>`}var $e=80,Ie=20,be=1500,rt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],lt=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],He=t=>rt.find(o=>o.id===t)||rt[0],Re=t=>lt.find(o=>o.id===t)||lt[0],Ke=["❤️","👍","😂","🙌","🔥","🤔"];function E({look:t,size:o=72,thinking:e=!1}){let i=He(t);return n`<span class="bot-av ${e?"thinking":""}" style=${`--a:${i.a};--b:${i.b};--c:${i.c};--size:${o}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40"><ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" />
      <path d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" /></svg>
  </span>`}var B=864e5;function je(t,o=Date.now()){let e=[],i=J(t.profile);i&&e.push(`Age: ${i}`);for(let r of t.quits){let a=Math.floor(L(r,o)/B),d=Math.floor(yt(r,o)/B),h=vt(r,o);e.push(`Quitting ${r.label}: ${a} days free now (best run ${d} days, ${r.resets?.length||0} restarts)${h>=1?`, about ${ht(h,0)} saved`:""}`)}t.quits.length||e.push("Not quitting anything in Novum (here for fitness and habits).");let l=t.cravings.filter(r=>o-r.t<7*B);if(l.length){let r={};l.forEach(d=>(d.triggers||[]).forEach(h=>{r[h]=(r[h]||0)+1}));let a=Object.entries(r).sort((d,h)=>h[1]-d[1]).slice(0,3).map(([d])=>d);e.push(`Cravings in the last 7 days: ${l.length}, ${l.filter(d=>d.beaten).length} beaten${a.length?`; common triggers: ${a.join(", ")}`:""}`)}let c=[...Array(7)].map((r,a)=>k(new Date(o-a*B))).map(r=>t.checkins[r]).filter(r=>r?.mood);if(c.length){let r=c.map(d=>F[d.mood-1]?.l).filter(Boolean),a=c.map(d=>d.sleep).filter(Boolean);e.push(`Check-ins in the last 7 days: ${c.length}; moods (newest first): ${r.join(", ")}${a.length?`; average sleep ${(a.reduce((d,h)=>d+h,0)/a.length).toFixed(1)} out of 5`:""}`),t.checkins[k(new Date(o))]?.mood||e.push("Hasn’t checked in today yet.")}let u=(t.fitness?.workouts||[]).filter(r=>r.end&&o-new Date(r.end).getTime()<28*B);if(u.length){let r=u.reduce((d,h)=>new Date(d.end)>new Date(h.end)?d:h),a=Math.floor((o-new Date(r.end).getTime())/B);e.push(`Workouts in the last 4 weeks: ${u.length}; last one "${r.name||"Workout"}" ${a===0?"today":a===1?"yesterday":`${a} days ago`}`)}else t.fitness?.workouts?.length&&e.push("No workouts logged in the last 4 weeks.");t.fitness?.routines?.length&&e.push(`Saved routines: ${t.fitness.routines.slice(0,5).map(r=>r.name).join(", ")}`);let p=(t.goals||[]).filter(r=>!kt(r,t)).slice(0,5);p.length&&e.push(`Goals: ${p.map(r=>r.name).join("; ")}`),t.reasons?.length&&e.push(`Their reasons for quitting: ${t.reasons.slice(0,5).map(r=>typeof r=="string"?r:r.text).filter(Boolean).join("; ")}`);let m=(t.events||[]).filter(r=>!r.outcome&&r.date>=k(new Date(o))).slice(0,2);return m.length&&e.push(`Tough days coming up: ${m.map(r=>`${r.title} on ${T(r.date,{day:"numeric",month:"short"})}`).join("; ")}`),e.join(`
`).slice(0,3e3)}var O=!1;async function ze(t,o){let e=t.trim().slice(0,be);if(!e||O)return;O=!0,o({thinking:!0,error:""});let i=V();S(l=>{l.bot.chat.push({id:i,role:"me",text:e,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-$e)}),await fe(i,o)}async function fe(t,o){let e=C(),i=e.bot.chat.findIndex(s=>s.id===t),l=e.bot.chat.slice(0,i+1).filter(s=>!s.failed||s.id===t).slice(-Ie).map(s=>({role:s.role,text:s.text}));try{let s=await wt("POST","/bot/chat",{messages:l,context:e.bot.useData?je(e):"",botName:e.bot.name});S(c=>{let u=c.bot.chat.find(p=>p.id===t);u&&(delete u.failed,s.reaction&&(u.react=s.reaction)),c.bot.chat.push({id:V(),role:"bot",text:s.reply,t:Date.now(),...s.help&&s.help!=="none"?{help:s.help}:{},...s.suggestions?.length?{sug:s.suggestions}:{}}),c.bot.chat=c.bot.chat.slice(-$e)}),s.reaction&&v(10),o({thinking:!1,error:"",left:s.left})}catch(s){s.data?.tooYoung&&S(c=>{c.bot.blocked=!0}),S(c=>{let u=c.bot.chat.find(p=>p.id===t);u&&(u.failed=!0)}),o({thinking:!1,error:s.message})}finally{O=!1}}var nt=t=>`tel:${t.replace(/\s/g,"")}`;function Ye({kind:t}){return t==="crisis"?n`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${nt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:t==="support"?n`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${nt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${nt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:n`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Bot wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var it=t=>t.split(/\*\*(.+?)\*\*/g).map((o,e)=>e%2?n`<b>${o}</b>`:o);function _e({text:t}){let o=[],e=null;for(let i of String(t).split(`
`)){let l=i.trim(),s=l.match(/^[-•*]\s+(.+)/),c=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||c){let u=s?"ul":"ol";(!e||e.type!==u)&&(e={type:u,items:[]},o.push(e)),e.items.push(s?s[1]:c[2])}else e=null,l&&o.push({type:"p",text:l})}return o.map(i=>i.type==="p"?n`<p>${it(i.text)}</p>`:i.type==="ul"?n`<ul class="rt-ul">${i.items.map(l=>n`<li><i class="rt-dot"></i><span>${it(l)}</span></li>`)}</ul>`:n`<ol class="rt-ol">${i.items.map((l,s)=>n`<li><span class="rt-n">${s+1}</span><span>${it(l)}</span></li>`)}</ol>`)}function Ue({m:t,onRetry:o,look:e,last:i,onSuggest:l}){let[s,c]=y(!1),u=p=>{v(8),S(m=>{let r=m.bot.chat.find(a=>a.id===t.id);r&&(r.react=r.react===p?void 0:p)}),c(!1)};return t.role==="me"?n`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&n`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&n`<button class="bot-retry" onClick=${()=>o(t.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:n`<div class="bot-msg bot">
    <${E} look=${e} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${_e} text=${t.text} /></div>
      ${t.help&&n`<${Ye} kind=${t.help} />`}
      <div class="bot-acts">
        ${t.react&&!s&&n`<button class="bot-mine" onClick=${()=>c(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${s?n`<div class="bot-pick" role="group" aria-label="React">${Ke.map(p=>n`<button class=${t.react===p?"on":""} onClick=${()=>u(p)} aria-label=${`React ${p}`}>${p}</button>`)}</div>`:!t.react&&n`<button class="bot-react-btn" onClick=${()=>c(!0)} aria-label="Add a reaction"><${Ge} /> React</button>`}
      </div>
      ${i&&t.sug?.length>0&&n`<div class="bot-sugs">${t.sug.map(p=>n`<button class="bot-sug" onClick=${()=>l(p)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Ge=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,We=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function qe(){j(t=>n`<${Ve} close=${t} />`,{tall:!0})}function Ve({close:t}){let[o,e]=y(C());f(()=>K(e),[]);let i=o.bot,l=s=>{v(6),S(c=>Object.assign(c.bot,s))};return n`<${z} title=${`Customise ${i.name}`} right=${n`<button class="link" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${ge(i.bg)}><${E} look=${i.look} size=${84} /><b>${i.name}</b></div>
      <div class="card bot-name-card"><${Z} label="Name"><input maxlength="20" autocapitalize="words" value=${i.name}
        onChange=${s=>l({name:s.target.value.trim().slice(0,20)||"Bot"})} /></${Z}></div>
      <${D} header="Look">
        <div class="bot-looks">${rt.map(s=>n`<button class="bot-look ${i.look===s.id?"on":""}" onClick=${()=>l({look:s.id})} aria-pressed=${i.look===s.id}>
          <${E} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${D}>
      <${D} header="Background">
        <div class="bot-looks">${lt.map(s=>n`<button class="bot-bgopt ${i.bg===s.id?"on":""}" onClick=${()=>l({bg:s.id})} aria-pressed=${i.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${D}>
      <${D} header="Personal" footer=${`${i.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${Y} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${Tt} on=${i.useData} onChange=${s=>l({useData:s})} label="Use my Novum data" /></${Y}>
      </${D}>
      <${D}>
        <${Y} icon=${$.trash()} danger title="Clear chat" onClick=${()=>Mt({title:"Clear chat?",text:`This deletes your messages with ${i.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{S(s=>{s.bot.chat=[]}),_("Chat cleared")}})} />
      </${D}>
    </div>`}var ge=t=>{let o=Re(t);return`background:radial-gradient(120% 70% at 50% 0%, ${o.top}, ${o.bottom} 75%)`};function Je(){let[t,o]=y(0);return f(()=>{let e=window.visualViewport;if(!e)return;let i=()=>o(Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop)));return e.addEventListener("resize",i),e.addEventListener("scroll",i),()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i)}},[]),f(()=>(document.documentElement.classList.toggle("kb-open",t>80),()=>document.documentElement.classList.remove("kb-open")),[t>80]),t>80?t:0}function Ze(t,o,e=new Date){if(o)return"Thinking…";if(!navigator.onLine)return"Offline";let i=k(e);if((t.fitness?.workouts||[]).some(c=>c.end&&k(new Date(c.end))===i))return"Nice workout today";if(e.getHours()>=18&&!t.checkins[i]?.mood)return"You haven’t checked in today";let s=Math.max(0,...t.quits.map(c=>Math.floor(L(c)/B)));return s>=1?`Proud of your ${s} ${s===1?"day":"days"} free`:"Here for you"}var Qe=[{q:"I’m craving right now",t:"I’m craving",sub:"Get through it",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>n`<${We} />`,c:"#A26BFF"}];function Xe({s:t,name:o,onAsk:e}){let i=I()?.user?.firstName,l=[...t.quits].sort((m,r)=>L(r)-L(m))[0],s=l?Math.floor(L(l)/B):null,c=!!t.checkins[k()]?.mood,u=pt(new Date).getTime(),p=(t.fitness?.workouts||[]).filter(m=>m.end&&new Date(m.end).getTime()>=u).length;return n`<div class="bot-welcome">
    <h2>Hi${i?` ${i}`:""}</h2>
    <p>I’m ${o}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&n`<div><b>${s}</b><small>${s===1?"day":"days"} ${l.label.toLowerCase()} free</small></div>`}
      <div><b class=${c?"ok":""}>${c?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${p}</b><small>${p===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Qe.map(m=>n`<button class="bot-start" style=${`--c:${m.c}`} onClick=${()=>e(m.q)}>
      <span class="bs-ic">${m.icon()}</span><b>${m.t}</b><small>${m.sub}</small></button>`)}</div>
  </div>`}function ve({s:t}){let o=t.bot,[e,i]=y({thinking:O,error:"",left:null}),[l,s]=y(""),c=Je(),u=M(null),p=M(null),m=J(t.profile),r=o.blocked||m!=null&&m<18,a=o.chat.length,d=b=>i(A=>({...A,...b})),h=M(!0);R(()=>{a&&u.current?.scrollIntoView({block:"end",behavior:h.current?"auto":"smooth"}),h.current=!1},[a,e.thinking,c]);let g=a>0&&!r&&!!o.agreedAt,w=b=>ze(b,d),x=()=>{let b=l;s(""),p.current&&(p.current.style.height=""),w(b)},G=b=>{O||(d({thinking:!0,error:""}),O=!0,fe(b,d))},Ae=Ze(t,e.thinking),Ce=n`<header class="bot-head ${g?"small":""}">
    <button class="bot-gear" onClick=${qe} aria-label=${`Customise ${o.name}`}>${$.sliders()}</button>
    <span class="bot-aura ${e.thinking?"busy":""}"><${E} look=${o.look} size=${72} thinking=${e.thinking} /></span>
    <div class="bot-who">
      <div class="bot-name">${o.name}</div>
      <div class="bot-status ${e.thinking?"busy":""}" role="status"><i></i>${Ae}</div>
    </div>
  </header>`,H;if(r)H=n`<div class="bot-intro"><h2>${o.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(o.agreedAt){let b=o.chat[o.chat.length-1]?.id;H=n`<div class="bot-chat">
      ${a?n`<div class="bot-hero">
        <span class="bot-aura"><${E} look=${o.look} size=${64} /></span>
        <b>${o.name}</b><small>Your AI coach. Not a doctor: in an emergency, call 999.</small>
      </div>`:n`<${Xe} s=${t} name=${o.name} onAsk=${w} />`}
      ${o.chat.map(A=>n`<${Ue} key=${A.id} m=${A} look=${o.look} onRetry=${G} last=${A.id===b&&!e.thinking} onSuggest=${w} />`)}
      ${e.thinking&&n`<div class="bot-msg bot"><${E} look=${o.look} size=${30} thinking /><div class="bot-col"><div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div></div></div>`}
      ${e.error&&n`<p class="bot-err">${e.error}</p>`}
      ${e.left!=null&&e.left<=10&&n`<p class="bot-note">${e.left} ${e.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end"></div>
    </div>`}else{let b=(A,xe,Fe,Te)=>n`<div class="bot-point"><span class="bp-ic" style=${`--c:${xe}`}>${A}</span><div><b>${Fe}</b><small>${Te}</small></div></div>`;H=n`<div class="bot-intro">
      <h2>Meet ${o.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${o.name} knows your Novum progress, so answers fit you.</p>
      ${b($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${b($.check(),"#3B9BFF","Honest when unsure",`If ${o.name} isn’t certain, it says so and points you to the right people.`)}
      ${b($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{v(10),S(A=>{A.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let De=!r&&!!o.agreedAt;return n`<div class="bot-page">
    <div class="bot-bg" style=${ge(o.bg)} aria-hidden="true"></div>
    ${Ce}
    ${H}
    ${De&&n`<form class="bot-compose" style=${c?`bottom:${c}px`:""} onSubmit=${b=>{b.preventDefault(),x()}}>
      <div class="bot-field">
        <textarea ref=${p} rows="1" maxlength=${be} placeholder=${`Message ${o.name}`} value=${l} aria-label=${`Message ${o.name}`}
          onInput=${b=>{s(b.target.value),b.target.style.height="",b.target.style.height=Math.min(120,b.target.scrollHeight)+"px"}}
          onKeyDown=${b=>{b.key==="Enter"&&!b.shiftKey&&!("ontouchstart"in window)&&(b.preventDefault(),x())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!l.trim()||e.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}var ye=Q(()=>import("./c-UZ2SQB3X.js"),"openRecap");et();var ke=()=>n`<div class="boot">NOVUM</div>`,to=U(()=>import("./c-JNZQNHS7.js"),"AuthScreen",ke),eo=U(()=>import("./c-JNZQNHS7.js"),"DayZero",ke),oo=U(()=>import("./c-H7ZZ2OQ7.js"),"Fitness",()=>n`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),so=Q(()=>import("./c-WBRA6EAY.js"),"openLogger");try{Object.keys(localStorage).filter(t=>t.startsWith("novum.cardio.live.")).forEach(t=>localStorage.removeItem(t))}catch{}var P=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Bot",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"progress",label:"Progress",icon:$.progress},{id:"profile",label:"Profile",icon:$.profile}];function ao({tab:t,go:o,dot:e,unread:i,bot:l}){let s=u=>n`<button data-tab=${u.id} class="tab ${t===u.id?"on":""}" aria-current=${t===u.id?"page":void 0} onClick=${()=>o(u.id)}
      aria-label=${u.id==="home"&&i?`Home, ${i} new in Activity`:void 0}>
      <span class="tab-ic">${u.icon()}${u.id==="checkin"&&e&&n`<i class="tab-dot"></i>`}${u.id==="home"&&i>0&&n`<i class="tab-count">${i>9?"9+":i}</i>`}</span><span class="tab-l">${u.label}</span></button>`,c=P.findIndex(u=>u.raised);return n`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${P.slice(0,c).map(s)}</div>
    <button data-tab="bot" class="tab tab-raised ${t==="bot"?"on":""}" aria-current=${t==="bot"?"page":void 0} onClick=${()=>o("bot")} aria-label=${l.name}>
      <span class="tab-orb"><${E} look=${l.look} size=${46} /></span><span class="tab-l">${l.name}</span></button>
    <div class="tab-side">${P.slice(c+1).map(s)}</div>
  </div></nav>`}var ct=document.documentElement;function Se(){let t=window.scrollY;ct.style.setProperty("--st",Math.max(0,Math.min(1,(t-10)/30)).toFixed(3)),ct.style.setProperty("--ov",(1+Math.max(0,-t)*.0016).toFixed(4)),ct.classList.toggle("scrolled",t>30)}window.addEventListener("scroll",Se,{passive:!0});var dt=new Set;function we(t,o,e){!o||dt.size>=5||dt.has(o)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(o)||/-extension:\/\//i.test(e||"")||(dt.add(o),Dt(t,o,e))}window.addEventListener("error",t=>we(`${(t.filename||"").split("/").slice(-2).join("/")}:${t.lineno||0}`,t.message,t.error?.stack));window.addEventListener("unhandledrejection",t=>we("promise",t.reason?.message||String(t.reason||""),t.reason?.stack));function no({s:t}){let o=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash.slice(1),[e,i]=y(P.some(r=>r.id===o)?o:"home");f(()=>{o==="activity"&&(history.replaceState(null,"","#home"),setTimeout(ot,400)),o==="sos"&&(history.replaceState(null,"","#home"),setTimeout(at,400)),o==="plan"&&(history.replaceState(null,"","#home"),setTimeout(st,400)),o==="letters"&&(history.replaceState(null,"","#home"),setTimeout(tt,400)),o==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ye,400))},[]);let l=M({}),s=(r,{quiet:a}={})=>{if(r===e){a||window.scrollTo({top:0,behavior:"smooth"});return}if(l.current[e]=window.scrollY,a||v(),history.replaceState(null,"","#"+r),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){i(r);return}let d=P.map(w=>w.id);document.documentElement.dataset.tabDir=d.indexOf(r)>d.indexOf(e)?"fwd":"back";let h=document.startViewTransition(()=>(i(r),new Promise(w=>setTimeout(w,0)))),g=()=>{};h.ready.catch(g),h.finished.catch(g),h.updateCallbackDone.catch(g)};R(()=>{window.scrollTo(0,l.current[e]||0),Se()},[e]),f(()=>{let r=()=>{let a=location.hash.slice(1);if(a==="activity"){i("home"),history.replaceState(null,"","#home"),ot();return}if(a==="sos"){i("home"),history.replaceState(null,"","#home"),at();return}if(a==="plan"){i("home"),history.replaceState(null,"","#home"),st();return}if(a==="letters"){i("home"),history.replaceState(null,"","#home"),tt();return}if(a==="recap"){i("home"),history.replaceState(null,"","#home"),ye();return}if(a==="goals"){i("fitness"),history.replaceState(null,"","#fitness");return}P.some(d=>d.id===a)&&i(a)};return window.addEventListener("hashchange",r),()=>window.removeEventListener("hashchange",r)},[]),f(()=>{let r=setTimeout(zt,700);return()=>clearTimeout(r)},[]),f(()=>{let r=()=>{let h=Gt();if(h){if(Wt(),h.toLowerCase()===(I()?.user?.username||"").toLowerCase()){_("That’s your own code. Show it to a friend to scan");return}Zt(h)}};if(!t.tourDone)return;let a=setTimeout(r,900),d=()=>{et(),r()};return window.addEventListener("hashchange",d),()=>{clearTimeout(a),window.removeEventListener("hashchange",d)}},[t.tourDone]);let c={home:pe,checkin:me,bot:ve,fitness:oo,progress:ce,profile:ue}[e],u=!t.checkins[k()]?.mood;f(()=>{let r=()=>{_t(Yt()),qt()},a=setTimeout(r,1200),d=setInterval(r,6e4);return()=>{clearTimeout(a),clearInterval(d)}},[]);let p=ne(),m=(p.unread||0)+(u?1:0);return f(()=>{try{"setAppBadge"in navigator&&(m?navigator.setAppBadge(m):navigator.clearAppBadge()).catch(()=>{})}catch{}},[m]),n`<div class="app">
    <main class="screen ${e==="bot"?"screen-bot":""}" key=${e}><${c} s=${t} go=${s} /></main>
    ${t.fitness?.active&&n`<button class="fx-bar" onClick=${so}><span class="fx-live-dot"></span><span>${t.fitness.active.name}</span><b>Resume</b></button>`}
    <${ao} tab=${e} go=${s} dot=${u} unread=${p.unread||0} bot=${t.bot} />
    <${ie} />
    <${re} s=${t} go=${s} />
  </div>`}function io(){let[t,o]=y(!!window.__novumUpdate);return f(()=>{let e=()=>o(!0);return window.addEventListener("novum-update",e),()=>window.removeEventListener("novum-update",e)},[]),t?n`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{v(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>o(!1)}>${$.plus()}</button>
  </div>`:null}function ro(){let[t,o]=y(I()),[e,i]=y(C()),[l,s]=y(!1);f(()=>St(o),[]),f(()=>K(p=>i(p)),[]),f(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let c=t?.user?.id;f(()=>{if(!c){Kt(),Ht(),te(),Jt(),Qt(),se(),$t({wipe:!1}),s(!0);return}if(mt(c),ae(),jt()){let p=ft();p&&(bt({...p,setupDone:!1}),Pt(p.notify),gt())}s(C().setupDone),Promise.resolve(Rt(c)).finally(()=>s(!0)),It(),Xt(),Vt(),At().then(p=>{let m=C().profile.dob;p&&!p.dob&&m&&Ct({dob:m}).catch(()=>{})}).catch(()=>{})},[c]);let u;return t?l?e.setupDone?u=n`<${no} s=${e} />`:u=n`<${eo} user=${t.user} />`:u=n`<div class="boot">NOVUM</div>`:u=n`<${to} />`,n`${u}<${Ut} /><${le} /><${xt} /><${io} />`}ut(n`<${ro} />`,document.getElementById("app"));window.__novumBooted=!0;
