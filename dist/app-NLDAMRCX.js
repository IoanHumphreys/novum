import{a as Kt,b as jt,c as ot,d as ne,e as ie,f as re,g as le,h as st,i as ce,j as at,k as de,l as nt,m as ue,p as pe}from"./c-7HR3UHHH.js";import{c as tt,l as It,o as Ht,p as Rt,z as _t}from"./c-OZUMLP5L.js";import"./c-BYYYVQWO.js";import{b as oe,c as se}from"./c-C3NRXORV.js";import{c as ae}from"./c-NTI4RQ7U.js";import{b as et,c as Yt,d as Vt,f as qt,k as Jt,l as Zt,o as Qt,r as Xt,s as te,t as ee}from"./c-SBUO3ATK.js";import{a as Ut,b as Gt,c as Wt}from"./c-7KFL7F3K.js";import"./c-RT5M243I.js";import{b as X,l as Bt,m as Mt,n as Nt,p as Lt,q as Ot,r as Pt}from"./c-Y5ZXJNSZ.js";import{b as zt}from"./c-UDYEAPRN.js";import{c as I,e as wt,f as At,ia as xt,q as Ct,r as Dt}from"./c-YJQ2UKYE.js";import{Ba as v,Da as $,H as k,Ha as z,I as Y,Ja as Ft,Ka as _,L as V,La as Tt,N as ht,Na as Et,O as T,Oa as x,P as mt,Pa as U,Q as q,Qa as Z,S as D,T as j,U as $t,Ua as G,V as bt,W as w,Wa as W,X as ft,Xa as Q,Y as gt,Z as vt,a as pt,b as y,ba as P,c as g,d as K,e as M,f as a,ka as yt,la as kt,pa as J,v as F,x as N,ya as St}from"./c-X2F2EE7I.js";var Te=t=>t==null?"Not logged":t===0?"None":t<=3?"Mild":t<=6?"Noticeable":t<=8?"Strong":"Intense",Ee=()=>oe({icon:"moon"})?.s();function me({s:t}){let o=k(),[e,i]=y(o),r=t.checkins[e]||{},n=s=>w(l=>{l.checkins[e]={...l.checkins[e]||{},...s,t:Date.now()}}),d=s=>{let l=k(V(Y(e),s));l<=o&&(v(),i(l))},c=e===o,p=t.goals.filter(s=>s.type==="habit"),m=r.mood,u=s=>{i(s),window.scrollTo({top:0,behavior:"smooth"})};return a`<${Tt} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>d(-1)} aria-label="Previous day">${$.left()}</button>
      <div class="ci-day-t"><b>${c?"Today":T(e,{weekday:"long"})}</b><span>${T(e,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>d(1)} disabled=${c} aria-label="Next day">${$.chevron()}</button>
    </div>

    <div class="card ci-mood ${m?"set":""}" style=${m?`--mc:${N[m-1]}`:""}>
      <div class="ci-h"><span>${c?"How are you feeling?":"How were you feeling?"}</span>
        ${m&&a`<span class="ci-done">${$.check()} ${c?"Checked in":"Logged"}</span>`}</div>
      <div class="ci-moods">
        ${F.map((s,l)=>a`<button key=${s.v} class="ci-m ${m===s.v?"on":""}" style=${`--c:${N[l]}`} onClick=${()=>{v(10),n({mood:s.v})}} aria-pressed=${m===s.v}>
          <span class="ci-m-e">${s.e}</span><span class="ci-m-l">${s.l}</span></button>`)}
      </div>
    </div>

    ${t.quits.length>0&&a`<div class="ci-sos"><${de} compact /></div>`}

    ${t.quits.length>0&&a`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${t.quits.map(s=>a`<div class="slider-row ci-slider" key=${s.id}>
        <div class="slider-top"><span>${s.emoji} ${s.label}</span><span class="slider-v" style=${`--c:${s.color}`}><b>${r[s.id]??"–"}</b> ${Te(r[s.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${r[s.id]??0} style="--c:${s.color};--p:${(r[s.id]??0)/10*100}%"
          class=${r[s.id]==null?"unset":""} aria-label=${`${s.label} craving`}
          onInput=${l=>{let h=+l.target.value;h!==r[s.id]&&(v(4),n({[s.id]:h}))}} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${Ot.map((s,l)=>a`<button key=${s} class="ci-s ${r.sleep===l+1?"on":""}" style=${`--c:${Pt[l]}`} aria-pressed=${r.sleep===l+1}
          onClick=${()=>{v(8),n({sleep:r.sleep===l+1?void 0:l+1})}}><span class="ci-s-ic"><${Ee} /></span><small>${s}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${Lt} key=${e} value=${r.note||""} onSave=${s=>n({note:s})} />
    </div>

    ${p.length>0&&a`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${c?"Habits today":"Habits that day"}</span></div>
      ${p.map(s=>{let l=(s.ticks||[]).includes(e);return a`<div class="row" key=${s.id}>
          <span class="row-ic tinted" style=${`--c:${s.color}`}><${se} g=${s} /></span>
          <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">${Bt(s)}</span></span>
          <button class="tick ${l?"on":""}" style="--c:${s.color}" aria-pressed=${l} onClick=${()=>Mt(s.id,e)}>${$.check()}</button>
        </div>`})}
    </div>`}

    <${Be} s=${t} day=${e} onPick=${u} />
  <//>`}function Be({s:t,day:o,onPick:e}){let i=new Date,r=Array.from({length:7},(d,c)=>k(V(i,c-6))),n=r.filter(d=>t.checkins[d]?.mood).length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Me(t,o,e)}>See month ${$.chevron()}</button></div>
    <div class="card ci-week">
      ${r.map(d=>{let c=t.checkins[d]?.mood;return a`<button key=${d} class=${`ci-wd ${d===o?"sel":""} ${c?"has":""}`} style=${c?`--c:${N[c-1]}`:""}
          onClick=${()=>{v(),e(d)}} aria-label=${`${T(d,{weekday:"long",day:"numeric",month:"long"})}${c?`, ${F[c-1].l}`:", no check-in"}`}>
          <small>${T(d,{weekday:"short"}).slice(0,1)}</small>
          <i>${c?F[c-1].e:""}</i>
          <b>${Y(d).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${n===7?"Every day this week. Brilliant.":`${n} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Me(t,o,e){z(i=>a`<${_} title="Your check-ins" right=${a`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body"><${Le} s=${D()} day=${o} onPick=${r=>{i(),e(r)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var Ne=["January","February","March","April","May","June","July","August","September","October","November","December"];function Le({s:t,day:o,onPick:e}){let i=k(),[r,n]=y(o.slice(0,7));g(()=>{n(o.slice(0,7))},[o.slice(0,7)]);let[d,c]=r.split("-").map(Number),p=(new Date(d,c-1,1).getDay()+6)%7,m=new Date(d,c,0).getDate(),u=l=>{let h=new Date(d,c-1+l,1),f=`${h.getFullYear()}-${X(h.getMonth()+1)}`;f<=i.slice(0,7)&&(v(),n(f))},s=Object.keys(t.checkins).filter(l=>l.startsWith(r)&&t.checkins[l].mood).length;return a`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>u(-1)} aria-label="Previous month">${$.left()}</button>
      <div class="cal-t"><b>${Ne[c-1]} ${d}</b><span>${s} check-in${s===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>u(1)} disabled=${r>=i.slice(0,7)} aria-label="Next month">${$.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((l,h)=>a`<span class="cal-wd" key=${"w"+h}>${l}</span>`)}
      ${Array.from({length:p},(l,h)=>a`<span key=${"b"+h}></span>`)}
      ${Array.from({length:m},(l,h)=>{let f=`${r}-${X(h+1)}`,A=t.checkins[f],S=A?.mood,H=f>i;return a`<button key=${f} class="cal-d ${S?"has":""} ${f===i?"today":""} ${f===o?"sel":""}" disabled=${H}
          style=${S?`--mc:${N[S-1]}`:""} aria-label=${`${T(f,{weekday:"long",day:"numeric",month:"long"})}${S?`, ${F[S-1].l}`:""}`}
          onClick=${()=>{v(),e(f)}}>${h+1}${A?.note?a`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${F.map((l,h)=>a`<span key=${l.v}><i style="background:${N[h]}"></i>${l.l}</span>`)}</div>
  </div>`}var $e=80,Pe=20,be=1500,lt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],ct=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Ie=t=>lt.find(o=>o.id===t)||lt[0],He=t=>ct.find(o=>o.id===t)||ct[0],Re=["❤️","👍","😂","🙌","🔥","🤔"];function B({look:t,size:o=72,thinking:e=!1}){let i=Ie(t);return a`<span class="bot-av ${e?"thinking":""}" style=${`--a:${i.a};--b:${i.b};--c:${i.c};--size:${o}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40"><ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" />
      <path d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" /></svg>
  </span>`}var E=864e5;function Ke(t,o=Date.now()){let e=[],i=J(t.profile);i&&e.push(`Age: ${i}`);for(let u of t.quits){let s=Math.floor(P(u,o)/E),l=Math.floor(kt(u,o)/E),h=yt(u,o);e.push(`Quitting ${u.label}: ${s} days free now (best run ${l} days, ${u.resets?.length||0} restarts)${h>=1?`, about ${mt(h,0)} saved`:""}`)}t.quits.length||e.push("Not quitting anything in Novum (here for fitness and habits).");let r=t.cravings.filter(u=>o-u.t<7*E);if(r.length){let u={};r.forEach(l=>(l.triggers||[]).forEach(h=>{u[h]=(u[h]||0)+1}));let s=Object.entries(u).sort((l,h)=>h[1]-l[1]).slice(0,3).map(([l])=>l);e.push(`Cravings in the last 7 days: ${r.length}, ${r.filter(l=>l.beaten).length} beaten${s.length?`; common triggers: ${s.join(", ")}`:""}`)}let d=[...Array(7)].map((u,s)=>k(new Date(o-s*E))).map(u=>t.checkins[u]).filter(u=>u?.mood);if(d.length){let u=d.map(l=>F[l.mood-1]?.l).filter(Boolean),s=d.map(l=>l.sleep).filter(Boolean);e.push(`Check-ins in the last 7 days: ${d.length}; moods (newest first): ${u.join(", ")}${s.length?`; average sleep ${(s.reduce((l,h)=>l+h,0)/s.length).toFixed(1)} out of 5`:""}`),t.checkins[k(new Date(o))]?.mood||e.push("Hasn’t checked in today yet.")}let c=(t.fitness?.workouts||[]).filter(u=>u.end&&o-new Date(u.end).getTime()<28*E);if(c.length){let u=c.reduce((l,h)=>new Date(l.end)>new Date(h.end)?l:h),s=Math.floor((o-new Date(u.end).getTime())/E);e.push(`Workouts in the last 4 weeks: ${c.length}; last one "${u.name||"Workout"}" ${s===0?"today":s===1?"yesterday":`${s} days ago`}`)}else t.fitness?.workouts?.length&&e.push("No workouts logged in the last 4 weeks.");t.fitness?.routines?.length&&e.push(`Saved routines: ${t.fitness.routines.slice(0,5).map(u=>u.name).join(", ")}`);let p=(t.goals||[]).filter(u=>!St(u,t)).slice(0,5);p.length&&e.push(`Goals: ${p.map(u=>u.name).join("; ")}`),t.reasons?.length&&e.push(`Their reasons for quitting: ${t.reasons.slice(0,5).map(u=>typeof u=="string"?u:u.text).filter(Boolean).join("; ")}`);let m=(t.events||[]).filter(u=>!u.outcome&&u.date>=k(new Date(o))).slice(0,2);return m.length&&e.push(`Tough days coming up: ${m.map(u=>`${u.title} on ${T(u.date,{day:"numeric",month:"short"})}`).join("; ")}`),e.join(`
`).slice(0,3e3)}var L=!1;async function je(t,o){let e=t.trim().slice(0,be);if(!e||L)return;L=!0,o({thinking:!0,error:""});let i=q();w(r=>{r.bot.chat.push({id:i,role:"me",text:e,t:Date.now()}),r.bot.chat=r.bot.chat.slice(-$e)}),await fe(i,o)}async function fe(t,o){let e=D(),i=e.bot.chat.findIndex(n=>n.id===t),r=e.bot.chat.slice(0,i+1).filter(n=>!n.failed||n.id===t).slice(-Pe).map(n=>({role:n.role,text:n.text}));try{let n=await At("POST","/bot/chat",{messages:r,context:e.bot.useData?Ke(e):"",botName:e.bot.name});w(d=>{let c=d.bot.chat.find(p=>p.id===t);c&&(delete c.failed,n.reaction&&(c.react=n.reaction)),d.bot.chat.push({id:q(),role:"bot",text:n.reply,t:Date.now(),...n.help&&n.help!=="none"?{help:n.help}:{},...n.suggestions?.length?{sug:n.suggestions}:{}}),d.bot.chat=d.bot.chat.slice(-$e)}),n.reaction&&v(10),o({thinking:!1,error:"",left:n.left})}catch(n){n.data?.tooYoung&&w(d=>{d.bot.blocked=!0}),w(d=>{let c=d.bot.chat.find(p=>p.id===t);c&&(c.failed=!0)}),o({thinking:!1,error:n.message})}finally{L=!1}}var it=t=>`tel:${t.replace(/\s/g,"")}`;function ze({kind:t}){return t==="crisis"?a`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${it("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:t==="support"?a`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${it("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${it("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:a`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var rt=t=>t.split(/\*\*(.+?)\*\*/g).map((o,e)=>e%2?a`<b>${o}</b>`:o);function _e({text:t}){let o=[],e=null;for(let i of String(t).split(`
`)){let r=i.trim(),n=r.match(/^[-•*]\s+(.+)/),d=r.match(/^(\d{1,2})[.)]\s+(.+)/);if(n||d){let c=n?"ul":"ol";(!e||e.type!==c)&&(e={type:c,items:[]},o.push(e)),e.items.push(n?n[1]:d[2])}else e=null,r&&o.push({type:"p",text:r})}return o.map(i=>i.type==="p"?a`<p>${rt(i.text)}</p>`:i.type==="ul"?a`<ul class="rt-ul">${i.items.map(r=>a`<li><i class="rt-dot"></i><span>${rt(r)}</span></li>`)}</ul>`:a`<ol class="rt-ol">${i.items.map((r,n)=>a`<li><span class="rt-n">${n+1}</span><span>${rt(r)}</span></li>`)}</ol>`)}function Ue({m:t,onRetry:o,look:e,last:i,onSuggest:r}){let[n,d]=y(!1),c=p=>{v(8),w(m=>{let u=m.bot.chat.find(s=>s.id===t.id);u&&(u.react=u.react===p?void 0:p)}),d(!1)};return t.role==="me"?a`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&a`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&a`<button class="bot-retry" onClick=${()=>o(t.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:a`<div class="bot-msg bot">
    <${B} look=${e} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${_e} text=${t.text} /></div>
      ${t.help&&a`<${ze} kind=${t.help} />`}
      <div class="bot-acts">
        ${t.react&&!n&&a`<button class="bot-mine" onClick=${()=>d(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${n?a`<div class="bot-pick" role="group" aria-label="React">${Re.map(p=>a`<button class=${t.react===p?"on":""} onClick=${()=>c(p)} aria-label=${`React ${p}`}>${p}</button>`)}</div>`:!t.react&&a`<button class="bot-react-btn" onClick=${()=>d(!0)} aria-label="Add a reaction"><${Ge} /> React</button>`}
      </div>
      ${i&&t.sug?.length>0&&a`<div class="bot-sugs">${t.sug.map(p=>a`<button class="bot-sug" onClick=${()=>r(p)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Ge=()=>a`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,We=()=>a`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function Ye(){z(t=>a`<${Ve} close=${t} />`,{tall:!0})}function Ve({close:t}){let[o,e]=y(D());g(()=>j(e),[]);let i=o.bot,r=n=>{v(6),w(d=>Object.assign(d.bot,n))};return a`<${_} title=${`Customise ${i.name}`} right=${a`<button class="link" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${ge(i.bg)}><${B} look=${i.look} size=${84} /><b>${i.name}</b></div>
      <div class="card bot-name-card"><${Z} label="Name"><input maxlength="20" autocapitalize="words" value=${i.name}
        onChange=${n=>r({name:n.target.value.trim().slice(0,20)||"Nova"})} /></${Z}></div>
      <${x} header="Look">
        <div class="bot-looks">${lt.map(n=>a`<button class="bot-look ${i.look===n.id?"on":""}" onClick=${()=>r({look:n.id})} aria-pressed=${i.look===n.id}>
          <${B} look=${n.id} size=${48} /><small>${n.name}</small></button>`)}</div>
      </${x}>
      <${x} header="Background">
        <div class="bot-looks">${ct.map(n=>a`<button class="bot-bgopt ${i.bg===n.id?"on":""}" onClick=${()=>r({bg:n.id})} aria-pressed=${i.bg===n.id}>
          <span style=${`background:linear-gradient(${n.top}, ${n.bottom})`}></span><small>${n.name}</small></button>`)}</div>
      </${x}>
      <${x} header="Personal" footer=${`${i.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${U} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${Et} on=${i.useData} onChange=${n=>r({useData:n})} label="Use my Novum data" /></${U}>
      </${x}>
      <${x}>
        <${U} icon=${$.trash()} danger title="Clear chat" onClick=${()=>Nt({title:"Clear chat?",text:`This deletes your messages with ${i.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{w(n=>{n.bot.chat=[]}),G("Chat cleared")}})} />
      </${x}>
    </div>`}var ge=t=>{let o=He(t);return`background:radial-gradient(120% 70% at 50% 0%, ${o.top}, ${o.bottom} 75%)`};function qe(){let[t,o]=y(0);return g(()=>{let e=window.visualViewport;if(!e)return;let i=()=>o(Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop)));return e.addEventListener("resize",i),e.addEventListener("scroll",i),()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i)}},[]),g(()=>(document.documentElement.classList.toggle("kb-open",t>80),()=>document.documentElement.classList.remove("kb-open")),[t>80]),t>80?t:0}var Je=t=>t?"Thinking…":navigator.onLine?"Here for you":"Offline",Ze=[{q:"I’m craving right now",t:"I’m craving",sub:"Get through it",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>a`<${We} />`,c:"#A26BFF"}];function Qe({s:t,name:o,onAsk:e}){let i=I()?.user?.firstName,r=[...t.quits].sort((m,u)=>P(u)-P(m))[0],n=r?Math.floor(P(r)/E):null,d=!!t.checkins[k()]?.mood,c=ht(new Date).getTime(),p=(t.fitness?.workouts||[]).filter(m=>m.end&&new Date(m.end).getTime()>=c).length;return a`<div class="bot-welcome">
    <h2>Hi${i?` ${i}`:""}</h2>
    <p>I’m ${o}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${r&&a`<div><b>${n}</b><small>${n===1?"day":"days"} ${r.label} free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${p}</b><small>${p===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Ze.map(m=>a`<button class="bot-start" style=${`--c:${m.c}`} onClick=${()=>e(m.q)}>
      <span class="bs-ic">${m.icon()}</span><b>${m.t}</b><small>${m.sub}</small></button>`)}</div>
  </div>`}function ve({s:t}){let o=t.bot,[e,i]=y({thinking:L,error:"",left:null}),[r,n]=y(""),d=qe(),c=M(null),p=M(null),m=J(t.profile),u=o.blocked||m!=null&&m<18,s=o.chat.length,l=b=>i(C=>({...C,...b})),h=M(!0);K(()=>{s&&c.current?.scrollIntoView({block:"end",behavior:h.current?"auto":"smooth"}),h.current=!1},[s,e.thinking,d]);let f=b=>je(b,l),A=()=>{let b=r;n(""),p.current&&(p.current.style.height=""),f(b)},S=b=>{L||(l({thinking:!0,error:""}),L=!0,fe(b,l))},H=Je(e.thinking),Ae=a`<header class="bot-head">
    <button class="bot-gear" onClick=${Ye} aria-label=${`Customise ${o.name}`}>${$.sliders()}</button>
    <span class="bot-aura ${e.thinking?"busy":""}"><${B} look=${o.look} size=${64} thinking=${e.thinking} /></span>
    <div class="bot-who">
      <div class="bot-name">${o.name}</div>
      <div class="bot-status ${e.thinking?"busy":H==="Offline"?"off":""}" role="status">${H}</div>
    </div>
  </header>`,R;if(u)R=a`<div class="bot-intro"><h2>${o.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(o.agreedAt){let b=o.chat[o.chat.length-1]?.id;R=a`<div class="bot-chat">
      ${!s&&a`<${Qe} s=${t} name=${o.name} onAsk=${f} />`}
      ${o.chat.map(C=>a`<${Ue} key=${C.id} m=${C} look=${o.look} onRetry=${S} last=${C.id===b&&!e.thinking} onSuggest=${f} />`)}
      ${e.thinking&&a`<div class="bot-msg bot"><${B} look=${o.look} size=${30} thinking /><div class="bot-col"><div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div></div></div>`}
      ${e.error&&a`<p class="bot-err">${e.error}</p>`}
      ${e.left!=null&&e.left<=10&&a`<p class="bot-note">${e.left} ${e.left===1?"message":"messages"} left today</p>`}
      <div ref=${c} class="bot-end"></div>
    </div>`}else{let b=(C,De,xe,Fe)=>a`<div class="bot-point"><span class="bp-ic" style=${`--c:${De}`}>${C}</span><div><b>${xe}</b><small>${Fe}</small></div></div>`;R=a`<div class="bot-intro">
      <h2>Meet ${o.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${o.name} knows your Novum progress, so answers fit you.</p>
      ${b($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${b($.check(),"#3B9BFF","Honest when unsure",`If ${o.name} isn’t certain, it says so and points you to the right people.`)}
      ${b($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{v(10),w(C=>{C.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let Ce=!u&&!!o.agreedAt;return a`<div class="bot-page">
    <div class="bot-bg" style=${ge(o.bg)} aria-hidden="true"></div>
    ${Ae}
    ${R}
    ${Ce&&a`<form class="bot-compose" style=${d?`bottom:${d}px`:""} onSubmit=${b=>{b.preventDefault(),A()}}>
      <div class="bot-field">
        <textarea ref=${p} rows="1" maxlength=${be} placeholder=${`Message ${o.name}`} value=${r} aria-label=${`Message ${o.name}`}
          onInput=${b=>{n(b.target.value),b.target.style.height="",b.target.style.height=Math.min(120,b.target.scrollHeight)+"px"}}
          onKeyDown=${b=>{b.key==="Enter"&&!b.shiftKey&&!("ontouchstart"in window)&&(b.preventDefault(),A())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!r.trim()||e.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}var ye=Q(()=>import("./c-4LYKO3WH.js"),"openRecap");et();var ke=()=>a`<div class="boot">NOVUM</div>`,Xe=W(()=>import("./c-WBJLDYXZ.js"),"AuthScreen",ke),to=W(()=>import("./c-WBJLDYXZ.js"),"DayZero",ke),eo=W(()=>import("./c-MVB5MN67.js"),"Fitness",()=>a`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`),oo=Q(()=>import("./c-B5ZJXMIJ.js"),"openLogger");try{Object.keys(localStorage).filter(t=>t.startsWith("novum.cardio.live.")).forEach(t=>localStorage.removeItem(t))}catch{}var O=[{id:"home",label:"Home",icon:$.home},{id:"checkin",label:"Check-in",icon:$.checkin},{id:"bot",label:"Nova",raised:!0},{id:"fitness",label:"Fitness",icon:$.dumbbell},{id:"profile",label:"Profile",icon:$.profile}];function so({tab:t,go:o,dot:e,unread:i,bot:r}){let n=c=>a`<button data-tab=${c.id} class="tab ${t===c.id?"on":""}" aria-current=${t===c.id?"page":void 0} onClick=${()=>o(c.id)}
      aria-label=${c.id==="home"&&i?`Home, ${i} new in Activity`:void 0}>
      <span class="tab-ic">${c.icon()}${c.id==="checkin"&&e&&a`<i class="tab-dot"></i>`}${c.id==="home"&&i>0&&a`<i class="tab-count">${i>9?"9+":i}</i>`}</span><span class="tab-l">${c.label}</span></button>`,d=O.findIndex(c=>c.raised);return a`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${O.slice(0,d).map(n)}</div>
    <button data-tab="bot" class="tab tab-raised ${t==="bot"?"on":""}" aria-current=${t==="bot"?"page":void 0} onClick=${()=>o("bot")} aria-label=${r.name}>
      <span class="tab-orb"><${B} look=${r.look} size=${46} /></span><span class="tab-l">${r.name}</span></button>
    <div class="tab-side">${O.slice(d+1).map(n)}</div>
  </div></nav>`}var dt=document.documentElement;function Se(){let t=window.scrollY;dt.style.setProperty("--st",Math.max(0,Math.min(1,(t-10)/30)).toFixed(3)),dt.style.setProperty("--ov",(1+Math.max(0,-t)*.0016).toFixed(4)),dt.classList.toggle("scrolled",t>30)}window.addEventListener("scroll",Se,{passive:!0});var ut=new Set;function we(t,o,e){!o||ut.size>=5||ut.has(o)||/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(o)||/-extension:\/\//i.test(e||"")||(ut.add(o),xt(t,o,e))}window.addEventListener("error",t=>we(`${(t.filename||"").split("/").slice(-2).join("/")}:${t.lineno||0}`,t.message,t.error?.stack));window.addEventListener("unhandledrejection",t=>we("promise",t.reason?.message||String(t.reason||""),t.reason?.stack));function ao({s:t}){let o=location.hash==="#progress",e=location.hash==="#reset"?"profile":location.hash==="#goals"?"fitness":location.hash==="#progress"?"profile":location.hash.slice(1),[i,r]=y(O.some(s=>s.id===e)?e:"home");g(()=>{e==="activity"&&(history.replaceState(null,"","#home"),setTimeout(st,400)),e==="sos"&&(history.replaceState(null,"","#home"),setTimeout(nt,400)),e==="plan"&&(history.replaceState(null,"","#home"),setTimeout(at,400)),e==="letters"&&(history.replaceState(null,"","#home"),setTimeout(tt,400)),o&&(history.replaceState(null,"","#profile"),setTimeout(ot,400)),e==="recap"&&(history.replaceState(null,"","#home"),setTimeout(ye,400))},[]);let n=M({}),d=(s,{quiet:l}={})=>{if(s===i){l||window.scrollTo({top:0,behavior:"smooth"});return}if(n.current[i]=window.scrollY,l||v(),history.replaceState(null,"","#"+s),!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){r(s);return}let h=O.map(S=>S.id);document.documentElement.dataset.tabDir=h.indexOf(s)>h.indexOf(i)?"fwd":"back";let f=document.startViewTransition(()=>(r(s),new Promise(S=>setTimeout(S,0)))),A=()=>{};f.ready.catch(A),f.finished.catch(A),f.updateCallbackDone.catch(A)};K(()=>{window.scrollTo(0,n.current[i]||0),Se()},[i]),g(()=>{let s=()=>{let l=location.hash.slice(1);if(l==="activity"){r("home"),history.replaceState(null,"","#home"),st();return}if(l==="sos"){r("home"),history.replaceState(null,"","#home"),nt();return}if(l==="plan"){r("home"),history.replaceState(null,"","#home"),at();return}if(l==="letters"){r("home"),history.replaceState(null,"","#home"),tt();return}if(l==="recap"){r("home"),history.replaceState(null,"","#home"),ye();return}if(l==="progress"){r("profile"),history.replaceState(null,"","#profile"),ot();return}if(l==="goals"){r("fitness"),history.replaceState(null,"","#fitness");return}O.some(h=>h.id===l)&&r(l)};return window.addEventListener("hashchange",s),()=>window.removeEventListener("hashchange",s)},[]),g(()=>{let s=setTimeout(_t,700);return()=>clearTimeout(s)},[]),g(()=>{let s=()=>{let f=Yt();if(f){if(Vt(),f.toLowerCase()===(I()?.user?.username||"").toLowerCase()){G("That’s your own code. Show it to a friend to scan");return}Qt(f)}};if(!t.tourDone)return;let l=setTimeout(s,900),h=()=>{et(),s()};return window.addEventListener("hashchange",h),()=>{clearTimeout(l),window.removeEventListener("hashchange",h)}},[t.tourDone]);let c={home:pe,checkin:me,bot:ve,fitness:eo,profile:ue}[i],p=!t.checkins[k()]?.mood;g(()=>{let s=()=>{Gt(Ut()),qt()},l=setTimeout(s,1200),h=setInterval(s,6e4);return()=>{clearTimeout(l),clearInterval(h)}},[]);let m=re(),u=(m.unread||0)+(p?1:0);return g(()=>{try{"setAppBadge"in navigator&&(u?navigator.setAppBadge(u):navigator.clearAppBadge()).catch(()=>{})}catch{}},[u]),a`<div class="app">
    <main class="screen ${i==="bot"?"screen-bot":""}" key=${i}><${c} s=${t} go=${d} /></main>
    ${t.fitness?.active&&a`<button class="fx-bar" onClick=${oo}><span class="fx-live-dot"></span><span>${t.fitness.active.name}</span><b>Resume</b></button>`}
    <${so} tab=${i} go=${d} dot=${p} unread=${m.unread||0} bot=${t.bot} />
    <${le} />
    <${ce} s=${t} go=${d} />
  </div>`}function no(){let[t,o]=y(!!window.__novumUpdate);return g(()=>{let e=()=>o(!0);return window.addEventListener("novum-update",e),()=>window.removeEventListener("novum-update",e)},[]),t?a`<div class="update-bar" role="status">
    <img src="icons/icon-192-v3.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Novum is waiting</small></span>
    <button class="ub-go" onClick=${()=>{v(10),location.reload()}}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${()=>o(!1)}>${$.plus()}</button>
  </div>`:null}function io(){let[t,o]=y(I()),[e,i]=y(D()),[r,n]=y(!1);g(()=>wt(o),[]),g(()=>j(p=>i(p)),[]),g(()=>{try{navigator.storage?.persist?.()}catch{}},[]);let d=t?.user?.id;g(()=>{if(!d){jt(),Rt(),ee(),Zt(),Xt(),ne(),bt({wipe:!1}),n(!0);return}if($t(d),ie(),zt()){let p=gt();p&&(ft({...p,setupDone:!1}),It(p.notify),vt())}n(D().setupDone),Promise.resolve(Kt(d)).finally(()=>n(!0)),Ht(),te(),Jt(),Ct().then(p=>{let m=D().profile.dob;p&&!p.dob&&m&&Dt({dob:m}).catch(()=>{})}).catch(()=>{})},[d]);let c;return t?r?e.setupDone?c=a`<${ao} s=${e} />`:c=a`<${to} user=${t.user} />`:c=a`<div class="boot">NOVUM</div>`:c=a`<${Xe} />`,a`${c}<${Wt} /><${ae} /><${Ft} /><${no} />`}pt(a`<${io} />`,document.getElementById("app"));window.__novumBooted=!0;
