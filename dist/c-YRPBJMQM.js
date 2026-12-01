import{b as ve,d as U}from"./c-V73LUHPJ.js";import{m as ge}from"./c-KK2SSFYW.js";import{c as $e,f as me,g as fe}from"./c-LJP6AXIJ.js";import{Ba as k,Da as m,H as M,L as re,N as le,Na as W,O as ce,Oa as y,P as de,Pa as I,Q as A,S as ue,Ua as E,W as v,b as S,ba as N,c as B,d as j,e as P,f as i,ka as he,la as be,pa as G,v as ie,ya as pe}from"./c-Q3OO7M6L.js";var oe=()=>import("./c-ADNP2ZBP.js").then(o=>o.openCravingMode()).catch(()=>E("Couldn’t open craving mode. Check your connection.")),Se=80,Le=20,xe=1500,Z=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],ee=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],qe=o=>Z.find(e=>e.id===o)||Z[0],He=o=>ee.find(e=>e.id===o)||ee[0],Oe=["❤️","👍","😂","🙌","🔥","🤔"];function _({look:o,size:e=72,thinking:t=!1,alive:a=!1}){let l=qe(o);return i`<span class="bot-av ${t?"thinking":""} ${a?"alive":""}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${e}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var D=864e5;function Pe(o,e=Date.now()){let t=[],a=G(o.profile);a&&t.push(`Age: ${a}`);for(let n of o.quits){let c=Math.floor(N(n,e)/D),b=Math.floor(be(n,e)/D),d=he(n,e);t.push(`Quitting ${n.label}: ${c} days free now (best run ${b} days, ${n.resets?.length||0} restarts)${d>=1?`, about ${de(d,0)} saved`:""}`)}o.quits.length||t.push("Not quitting anything in Renuvia (here for fitness and habits).");let l=o.cravings.filter(n=>e-n.t<7*D);if(l.length){let n={};l.forEach(b=>(b.triggers||[]).forEach(d=>{n[d]=(n[d]||0)+1}));let c=Object.entries(n).sort((b,d)=>d[1]-b[1]).slice(0,3).map(([b])=>b);t.push(`Cravings in the last 7 days: ${l.length}, ${l.filter(b=>b.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let h=[...Array(7)].map((n,c)=>M(new Date(e-c*D))).map(n=>o.checkins[n]).filter(n=>n?.mood);if(h.length){let n=h.map(b=>ie[b.mood-1]?.l).filter(Boolean),c=h.map(b=>b.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${h.length}; moods (newest first): ${n.join(", ")}${c.length?`; average sleep ${(c.reduce((b,d)=>b+d,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[M(new Date(e))]?.mood||t.push("Hasn’t checked in today yet.")}let s=(o.fitness?.workouts||[]).filter(n=>n.end&&e-new Date(n.end).getTime()<28*D);if(s.length){let n=s.reduce((b,d)=>new Date(b.end)>new Date(d.end)?b:d),c=Math.floor((e-new Date(n.end).getTime())/D);t.push(`Workouts in the last 4 weeks: ${s.length}; last one "${n.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&t.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(n=>n.name).join(", ")}`);let $=(o.goals||[]).filter(n=>!pe(n,o)).slice(0,5);$.length&&t.push(`Goals: ${$.map(n=>n.name).join("; ")}`),o.reasons?.length&&t.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(n=>typeof n=="string"?n:n.text).filter(Boolean).join("; ")}`);let p=(o.events||[]).filter(n=>!n.outcome&&n.date>=M(new Date(e))).slice(0,2);return p.length&&t.push(`Tough days coming up: ${p.map(n=>`${n.title} on ${ce(n.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var L=!1;async function Ne(o,e){let t=o.trim().slice(0,xe);if(!t||L)return;L=!0,e({thinking:!0,error:""});let a=A();v(l=>{l.bot.chat.push({id:a,role:"me",text:t,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-Se)}),await ne(a,e)}var _e=14,ye=6,Ke=12;function je(o,e,t){let a=o.findIndex(s=>s.id===t),l=e?.upto?o.findIndex(s=>s.id===e.upto)+1:0,r=o.slice(Math.max(0,l),a+1).filter(s=>!s.failed||s.id===t).slice(-Le),h=r.length>=_e?r[r.length-ye]:null;return{list:r,roll:h,rollUpto:h?r[r.length-ye-1].id:null}}async function ne(o,e,t=!1){let a=ue(),{list:l,roll:r,rollUpto:h}=je(a.bot.chat,a.bot.summary,o),s=(a.bot.memory||[]).filter(p=>p.auto),$=a.bot.learn!==!1&&(a.bot.memory||[]).length>=Ke&&s.length>=4&&!(Date.now()-(a.bot.tidyAt||0)<D);try{let p="",n=null,c=null,b=!1;if(await fe("/bot/stream",{reqId:o,messages:l.map(d=>({role:d.role,text:d.text})),context:a.bot.useData?Pe(a):"",botName:a.bot.name,library:await Ye(),style:a.bot.style,focus:a.bot.focus||[],memory:(a.bot.memory||[]).map(d=>d.text),learn:a.bot.learn!==!1,summary:a.bot.summary?.text||"",...r?{rollBefore:r.text.slice(0,80)}:{},...$?{tidy:s.map(d=>d.text)}:{}},d=>{d.t==="d"?(p+=d.x,e({live:p})):d.t==="reset"?(p="",e({live:p})):d.t==="done"?n=d:d.t==="error"&&(c=new Error(d.error))}).catch(d=>{if(!d.offline||t||!navigator.onLine)throw d;b=!0}),!n&&!c&&!t&&(b||p))return e({live:""}),await new Promise(d=>setTimeout(d,1500)),await ne(o,e,!0);if(!n)throw c||new Error(`${a.bot.name} couldn’t answer that. Try again.`);v(d=>{let C=d.bot.chat.find(f=>f.id===o);C&&(delete C.failed,n.reaction&&(C.react=n.reaction)),n.summary&&h&&(d.bot.summary={text:n.summary,upto:h}),$&&(d.bot.tidyAt=Date.now()),n.tidy?.length&&d.bot.learn!==!1&&(d.bot.memory=[...(d.bot.memory||[]).filter(f=>!f.auto),...n.tidy.map(f=>({id:A(),text:f,auto:!0}))]);let w=d.bot.learn===!1?[]:(n.remember||[]).map(f=>({id:A(),text:f,auto:!0}));if(w.length){let f=[...d.bot.memory||[],...w];for(;f.length>12;){let q=f.findIndex(T=>T.auto&&!w.includes(T));f.splice(q>=0?q:0,1)}d.bot.memory=f}d.bot.chat.push({id:A(),rid:o,role:"bot",text:n.reply,t:Date.now(),...n.help&&n.help!=="none"?{help:n.help}:{},...n.suggestions?.length?{sug:n.suggestions}:{},...n.actions?.length?{acts:n.actions}:{},...w.length?{learned:w.map(f=>({id:f.id,text:f.text}))}:{}}),d.bot.chat=d.bot.chat.slice(-Se)}),n.reaction&&k(10),e({thinking:!1,live:"",error:"",left:n.left})}catch(p){p.data?.tooYoung&&v(n=>{n.bot.blocked=!0}),v(n=>{let c=n.bot.chat.find(b=>b.id===o);c&&(c.failed=!0)}),e({thinking:!1,live:"",error:p.message})}finally{L=!1}}var ke="",Fe=()=>import("./c-TPS7NS4Q.js"),Ce=o=>import("./c-VGJ5ONQJ.js").then(e=>e.startWorkout(o)),Ye=async()=>ke||(ke=(await Fe()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),Ae=(o,e,t={})=>v(a=>{let l=a.bot.chat.find(r=>r.id===o)?.acts?.[e];l&&Object.assign(l,{done:!0},t)}),Ee=(o,e)=>o.fitness.routines.find(t=>t.name.trim().toLowerCase()===String(e).trim().toLowerCase()),we={craving_mode:{icon:()=>m.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>i`<${Ue} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>m.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>m.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>m.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>m.calendar(),c:"#5E5CE6",label:"Plan for it"}};function ze(o,e,t,a){if(k(10),t.type==="craving_mode")oe();else if(t.type==="breathe")U();else if(t.type==="check_in")location.hash="#checkin";else if(t.type==="start_routine"){let l=Ee(o,t.name);l?Ce(l):E("That routine isn’t saved any more")}else if(t.type==="plan_ahead")ve({title:t.name,emoji:"📅",date:t.date&&t.date>=M()?t.date:M(re(new Date,1)),trigger:"",plan:t.note||""});else if(t.type==="log_craving"){let l=o.cravings.filter(r=>r.beaten).length+1;v(r=>r.cravings.push({id:A(),t:Date.now(),quitIds:r.quits.map(h=>h.id),triggers:[],beaten:!0,secs:0})),Ae(e.id,a),E(`Craving beaten. That’s ${l} 🛡️`)}}function Ve({s:o,m:e}){let t=(e.acts||[]).map((r,h)=>({a:r,i:h})),a=t.filter(({a:r})=>r.type!=="save_routine"&&we[r.type]&&(r.type!=="start_routine"||Ee(o,r.name))),l=t.filter(({a:r})=>r.type==="save_routine"&&r.exercises?.length);return!a.length&&!l.length?null:i`
    ${l.map(({a:r,i:h})=>i`<${We} key=${h} s=${o} m=${e} a=${r} i=${h} />`)}
    ${a.length>0&&i`<div class="bot-btns">${a.map(({a:r,i:h})=>{let s=we[r.type];return i`<button key=${h} class="bot-btn ${r.done?"done":""}" style=${`--c:${s.c}`} disabled=${r.done} onClick=${()=>ze(o,e,r,h)}>
        <span class="bb-ic">${r.done?m.check():s.icon()}</span>${r.done?s.done||"Done":r.label||s.label}</button>`})}</div>`}`}var Ge=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function We({s:o,m:e,a:t,i:a}){let[l,r]=S(null);B(()=>{Fe().then(r).catch(()=>{})},[]);let h=c=>l?l.exById(c,o).n:"…",s=t.rid&&o.fitness.routines.find(c=>c.id===t.rid),$=t.exercises.reduce((c,b)=>c+b.sets,0),p=()=>s||{name:t.name,ex:t.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},n=()=>{k(15);let c=A();v(b=>{b.fitness.routines.push({id:c,name:t.name,ex:t.exercises.map(d=>({x:d.id,sets:d.sets,reps:d.reps}))})}),Ae(e.id,a,{rid:c}),E("Saved to your routines in Fitness")};return i`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${m.dumbbell()}</span>
      <div><b>${t.name}</b><small>${t.exercises.length} ${t.exercises.length===1?"exercise":"exercises"} · ${$} sets</small></div></div>
    <ol class="bwo-list">${t.exercises.map((c,b)=>i`<li key=${b}><span class="bwo-n">${b+1}</span><span class="bwo-name">${h(c.id)}</span><span class="bwo-sets">${c.sets} × ${Ge(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${s?i`<span class="bwo-saved">${m.check()} Saved</span>`:i`<button class="bwo-save" onClick=${n}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{k(12),Ce(p())}}>Start now</button>
    </div>
  </div>`}var Ue=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,X=o=>`tel:${o.replace(/\s/g,"")}`;function Xe({kind:o}){return o==="crisis"?i`<div class="bot-help crisis" role="note">
      <b>${m.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${X("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?i`<div class="bot-help" role="note">
      <b>${m.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${X("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${X("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:i`<div class="bot-help soft" role="note">
    <b>${m.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Q=o=>o.split(/\*\*(.+?)\*\*/g).map((e,t)=>t%2?i`<b>${e}</b>`:e);function De({text:o}){let e=[],t=null;for(let a of String(o).split(`
`)){let l=a.trim(),r=l.match(/^[-•*]\s+(.+)/),h=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(r||h){let s=r?"ul":"ol";(!t||t.type!==s)&&(t={type:s,items:[]},e.push(t)),t.items.push(r?r[1]:h[2])}else t=null,l&&e.push({type:"p",text:l})}return e.map(a=>a.type==="p"?i`<p>${Q(a.text)}</p>`:a.type==="ul"?i`<ul class="rt-ul">${a.items.map(l=>i`<li><i class="rt-dot"></i><span>${Q(l)}</span></li>`)}</ul>`:i`<ol class="rt-ol">${a.items.map((l,r)=>i`<li><span class="rt-n">${r+1}</span><span>${Q(l)}</span></li>`)}</ol>`)}function Qe({s:o,m:e,onRetry:t,look:a,last:l,onSuggest:r}){let[h,s]=S(!1),$=P(null);B(()=>{if(!h)return;let n=c=>{$.current?.contains(c.target)||s(!1)};return document.addEventListener("pointerdown",n,!0),()=>document.removeEventListener("pointerdown",n,!0)},[h]);let p=n=>{k(8),v(c=>{let b=c.bot.chat.find(d=>d.id===e.id);b&&(b.react=b.react===n?void 0:n)}),s(!1)};return e.role==="me"?i`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
          ${e.react&&i`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
        </div>
        ${e.failed&&i`<button class="bot-retry" onClick=${()=>t(e.id)}>${m.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:i`<div class="bot-msg bot">
    <${_} look=${a} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(e.t||0)<4e3?"fresh":""}`}><${De} text=${e.text} /></div>
      ${e.help&&i`<${Xe} kind=${e.help} />`}
      ${e.acts?.length>0&&i`<${Ve} s=${o} m=${e} />`}
      ${(e.learned||[]).filter(n=>(o.bot.memory||[]).some(c=>c.id===n.id)).map(n=>i`<div class="bot-learned" key=${n.id}>
        <span>${m.check()} Remembered: ${n.text}</span>
        <button class="link sm" onClick=${()=>{k(),v(c=>{c.bot.memory=(c.bot.memory||[]).filter(b=>b.id!==n.id)}),E("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${$}>
        ${e.react&&!h&&i`<button class="bot-mine" onClick=${()=>s(!0)} aria-label=${`Your reaction ${e.react}. Change it`}>${e.react}</button>`}
        ${h?i`<div class="bot-pick" role="group" aria-label="React">${Oe.map(n=>i`<button class=${e.react===n?"on":""} onClick=${()=>p(n)} aria-label=${`React ${n}`}>${n}</button>`)}</div>`:!e.react&&i`<button class="bot-react-btn" onClick=${()=>s(!0)} aria-label="Add a reaction"><${et} /> React</button>`}
        ${!h&&e.rid&&(l||e.vote)&&i`<${Ze} m=${e} />`}
      </div>
      ${e.vote===-1&&!e.why&&i`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Je.map(([n,c])=>i`<button key=${n} onClick=${()=>te(e,-1,n)}>${c}</button>`)}</div>`}
    </div>
  </div>`}var Je=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function te(o,e,t){k(8);let a=t?e:o.vote===e?0:e;v(l=>{let r=l.bot.chat.find(h=>h.id===o.id);r&&(r.vote=a||void 0,r.why=t||void 0)}),t?E("Thanks. That helps Renu get better"):a===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),me("POST","/bot/feedback",{reqId:o.rid,vote:a,...t?{reason:t}:{}}).catch(()=>{})}function Ze({m:o}){let e=t=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${t?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return i`<span class="bot-vote">
    <button class=${o.vote===1?"on":""} aria-pressed=${o.vote===1} aria-label="Good reply" onClick=${()=>te(o,1)}>${e(!1)}</button>
    <button class=${o.vote===-1?"on":""} aria-pressed=${o.vote===-1} aria-label="Not a good reply" onClick=${()=>te(o,-1)}>${e(!0)}</button>
  </span>`}var et=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,tt=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,J={tone:2,length:2,energy:2,push:2},ot=[{k:"tone",a:"Gentle",b:"Direct"},{k:"length",a:"Short",b:"Detailed"},{k:"energy",a:"Calm",b:"Upbeat"},{k:"push",a:"Supportive",b:"Challenging"}],nt=[{id:"coach",l:"Coach",style:{tone:3,length:2,energy:3,push:3}},{id:"friend",l:"Friend",style:{tone:1,length:1,energy:3,push:1}},{id:"calm",l:"Calm guide",style:{tone:0,length:2,energy:0,push:0}},{id:"straight",l:"Straight talker",style:{tone:4,length:0,energy:2,push:3}}],st=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function at(o){let e=o.tone>=3?"Breathe. Ten slow breaths, right now.":o.tone<=1?"No pressure. Maybe try a few slow breaths and see how you feel?":"Let’s ride this out. Try ten slow breaths.",t=o.length>=3?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",a=o.push>=3?" Then a five-minute walk.":o.push<=1?" I’m here if it gets hard.":"",l=o.energy>=3?" You’ve got this!":o.energy<=1?"":" You can do this.";return o.length===0?e:`${e}${t}${a}${l}`}function it({s:o}){let[e,t]=S(""),a=o.bot,l={...J,...a.style||{}},r=s=>{k(6),v($=>Object.assign($.bot,s))},h=()=>{let s=e.trim().slice(0,120);s&&(k(10),v($=>{$.bot.memory=[...$.bot.memory||[],{id:A(),text:s}].slice(-12)}),t(""))};return i`<div class="bot-personality">
      <${y} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${nt.map(s=>i`<button key=${s.id} class="chip big ${a.preset===s.id?"on":""}" style="--c:#3B9BFF"
          onClick=${()=>r({preset:a.preset===s.id?"":s.id,style:a.preset===s.id?{...J}:{...s.style}})}>${s.l}</button>`)}</div>
      </${y}>

      <${y} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${ot.map(s=>{let $=l[s.k];return i`<div class="coach-slider" key=${s.k}>
            <div class="coach-ends"><span class=${$<2?"on":""}>${s.a}</span><span class=${$>2?"on":""}>${s.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${$} aria-label=${`${s.a} to ${s.b}`} style=${`--c:#3B9BFF;--p:${$*25}%`}
              onInput=${p=>{let n=+p.target.value;n!==$&&(k(4),v(c=>{c.bot.style={...J,...c.bot.style,[s.k]:n},c.bot.preset=""}))}} />
          </div>`})}
          <div class="coach-example"><${_} look=${a.look} size=${26} /><p>${at(l)}</p></div>
        </div>
      </${y}>

      <${y} header="Focus on" footer=${`${a.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${st.map(s=>{let $=(a.focus||[]).includes(s.id);return i`<button key=${s.id} class="chip big ${$?"on":""}" style="--c:#30D158"
          onClick=${()=>{k(),v(p=>{let n=p.bot.focus||[];p.bot.focus=$?n.filter(c=>c!==s.id):[...n,s.id]})}}>${s.l}</button>`})}</div>
      </${y}>

      <${y} header=${`Things ${a.name} remembers`} footer=${`${a.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(a.memory||[]).map(s=>i`<div class="row coach-mem" key=${s.id}><span class="row-main"><span class="row-title">${s.text}</span>${s.auto&&i`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${s.text}”`} onClick=${()=>{k(),v($=>{$.bot.memory=($.bot.memory||[]).filter(p=>p.id!==s.id)})}}>${m.trash()}</button></div>`)}
        ${(a.memory||[]).length<12&&i`<form class="row coach-add" onSubmit=${s=>{s.preventDefault(),h()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${e} onInput=${s=>t(s.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!e.trim()}>Add</button></form>`}
        <${I} icon=${m.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${a.name} saves useful things you tell it`}><${W} on=${a.learn!==!1} onChange=${s=>r({learn:s})} label="Learn from our chats" /></${I}>
      </${y}>
      <${y} header="Look">
        <div class="bot-looks">${Z.map(s=>i`<button class="bot-look ${a.look===s.id?"on":""}" onClick=${()=>r({look:s.id})} aria-pressed=${a.look===s.id}>
          <${_} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${y}>
      <${y} header="Background">
        <div class="bot-looks">${ee.map(s=>i`<button class="bot-bgopt ${a.bg===s.id?"on":""}" onClick=${()=>r({bg:s.id})} aria-pressed=${a.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${y}>

      <${y} header="Personal" footer=${`${a.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${I} icon=${m.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${W} on=${a.useData} onChange=${s=>r({useData:s})} label="Use my Renuvia data" /></${I}>
      </${y}>
      <${y}>
        <${I} icon=${m.trash()} danger title="Clear chat" onClick=${()=>ge({title:"Clear chat?",text:`This deletes your messages with ${a.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{v(s=>{s.bot.chat=[],delete s.bot.summary}),E("Chat cleared")}})} />
      </${y}>
    </div>`}var rt=o=>{let e=He(o);return`background:radial-gradient(120% 70% at 50% 0%, ${e.top}, ${e.bottom} 75%)`};function lt(){let[o,e]=S(!0);return B(()=>{let t=0,a=()=>{t=0,e(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{t||(t=requestAnimationFrame(a))};window.addEventListener("scroll",l,{passive:!0});let r=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(r),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),t&&cancelAnimationFrame(t)}},[]),o}function ct(){let[o,e]=S(0);return B(()=>{let t=window.visualViewport;if(!t)return;let a=()=>e(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",a),t.addEventListener("scroll",a),()=>{t.removeEventListener("resize",a),t.removeEventListener("scroll",a)}},[]),B(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var dt=o=>o?"Thinking…":navigator.onLine?"Progress over Perfection":"Offline";function ut(o){let e=String(o).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(e)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(e)?()=>oe():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(e)?()=>U():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(e)?()=>{location.hash="#fitness"}:null}var ht=[{open:()=>oe(),t:"I’m craving",sub:"Ride it out together",icon:()=>m.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>m.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>m.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>i`<${tt} />`,c:"#A26BFF"}];function bt({s:o,name:e,onAsk:t}){let a=$e()?.user?.firstName,l=[...o.quits].sort((p,n)=>N(n)-N(p))[0],r=l?Math.floor(N(l)/D):null,h=!!o.checkins[M()]?.mood,s=le(new Date).getTime(),$=(o.fitness?.workouts||[]).filter(p=>p.end&&new Date(p.end).getTime()>=s).length;return i`<div class="bot-welcome">
    <h2>Hi${a?` ${a}`:""}</h2>
    <p>I’m ${e}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&i`<div><b>${r}</b><small>${r===1?"day":"days"} ${l.label} free</small></div>`}
      <div><b class=${h?"ok":""}>${h?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${$}</b><small>${$===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${ht.map(p=>i`<button class="bot-start" style=${`--c:${p.c}`} onClick=${()=>p.open?p.open():t(p.q)}>
      <span class="bs-ic">${p.icon()}</span><b>${p.t}</b><small>${p.sub}</small></button>`)}</div>
  </div>`}function Ft({s:o}){let e=o.bot,[t,a]=S({thinking:L,error:"",left:null}),[l,r]=S(""),h=ct(),[s,$]=S("chat"),[p,n]=S(!1);B(()=>{let u=window.scrollY,g=Date.now(),R=()=>{let F=window.scrollY,O=window.innerHeight+F>=document.documentElement.scrollHeight-140;Date.now()-g<1e3||F<80||O?n(!1):F<u-4?n(!0):F>u+4&&n(!1),u=F};return addEventListener("scroll",R,{passive:!0}),()=>removeEventListener("scroll",R)},[]);let c=P(null),b=P(null),d=G(o.profile),C=e.blocked||d!=null&&d<18,w=e.chat.length,f=u=>a(g=>({...g,...u})),q=P(!0);j(()=>{w&&q.current?requestAnimationFrame(()=>c.current?.scrollIntoView({block:"end"})):w&&c.current?.scrollIntoView({block:"end",behavior:"smooth"}),q.current=!1},[w,t.thinking]),j(()=>{t.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&c.current?.scrollIntoView({block:"end"})},[t.live]),j(()=>{w&&c.current?.scrollIntoView({block:"end"});let u=b.current;if(!u||document.activeElement!==u)return;let g=()=>{if(document.activeElement===u){let O=u.selectionStart,Ie=u.selectionEnd;u.setSelectionRange(O,Ie)}},R=requestAnimationFrame(g),F=setTimeout(g,320);return()=>{cancelAnimationFrame(R),clearTimeout(F)}},[h]);let T=u=>Ne(u,f),Te=u=>{let g=ut(u);g?(k(10),g()):T(u)},se=()=>{let u=l;r(""),b.current&&(b.current.style.height=""),T(u)},Be=u=>{L||(f({thinking:!0,error:""}),L=!0,ne(u,f))},Y=dt(t.thinking),ae=lt(),K=e.chat[e.chat.length-1],z=!t.thinking&&!C&&e.agreedAt&&K?.role==="bot"&&K.sug?.length?K.sug:[],x=!C&&!!e.agreedAt,V=u=>{u!==s&&(k(),$(u),window.scrollTo(0,0))},Me=i`<header class=${`bot-head ${p?"away":""}`}>
    <span class="bot-aura float ${t.thinking?"busy":""}" role=${x?"button":void 0} tabindex=${x?0:void 0} aria-label=${x?`${e.name}: personality`:void 0} onClick=${()=>x&&V("personality")}><${_} look=${e.look} size=${64} thinking=${t.thinking} alive /></span>
    <div class="bot-who island ${t.thinking?"busy":""} ${x?"tappable":""}" key=${Y} role=${x?"button":void 0} tabindex=${x?0:void 0} onClick=${()=>x&&V("personality")}>
      <div class="bot-name">${e.name}</div>
      <div class="bot-status ${t.thinking?"busy":Y==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${Y}</div>
    </div>
    ${x&&i`<div class="bot-pages" role="tablist" aria-label=${`${e.name} pages`}>
      ${[["chat","Chat"],["personality","Personality"]].map(([u,g])=>i`<button key=${u} role="tab" aria-selected=${s===u} class=${s===u?"on":""} onClick=${()=>V(u)}>${g}</button>`)}
    </div>`}
  </header>`,H;if(C)H=i`<div class="bot-intro"><h2>${e.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(e.agreedAt)if(s==="personality")H=i`<${it} s=${o} />`;else{let u=e.chat[e.chat.length-1]?.id;H=i`<div class="bot-chat">
      ${!w&&i`<${bt} s=${o} name=${e.name} onAsk=${T} />`}
      ${e.chat.map(g=>i`<${Qe} key=${g.id} s=${o} m=${g} look=${e.look} onRetry=${Be} last=${g.id===u&&!t.thinking} onSuggest=${T} />`)}
      ${t.thinking&&i`<div class="bot-msg bot"><${_} look=${e.look} size=${30} thinking /><div class="bot-col">${t.live?i`<div class="bot-text live" aria-live="polite"><${De} text=${t.live} /></div>`:i`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${t.error&&i`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&i`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${c} class="bot-end ${z.length?"with-sugs":""}"></div>
    </div>`}else{let u=(g,R,F,O)=>i`<div class="bot-point"><span class="bp-ic" style=${`--c:${R}`}>${g}</span><div><b>${F}</b><small>${O}</small></div></div>`;H=i`<div class="bot-intro">
      <h2>Meet ${e.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${e.name} knows your Renuvia progress, so answers fit you.</p>
      ${u(m.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${u(m.check(),"#3B9BFF","Honest when unsure",`If ${e.name} isn’t certain, it says so and points you to the right people.`)}
      ${u(m.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{k(10),v(g=>{g.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let Re=!C&&!!e.agreedAt&&s==="chat";return i`<div class=${`bot-page ${t.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${rt(e.bg)} aria-hidden="true"></div>
    ${Me}
    ${H}
    ${Re&&i`<form class=${`bot-compose ${t.thinking?"thinking":""}`} style=${h?`bottom:${h}px`:""} onSubmit=${u=>{u.preventDefault(),se()}}>
      ${z.length>0&&i`<div class=${`bot-sugs dock ${ae?"":"away"}`} key=${K.id} aria-hidden=${!ae}>${z.map(u=>i`<button type="button" class="bot-sug" onClick=${()=>Te(u)}>${u}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${b} rows="1" maxlength=${xe} placeholder=${`Talk to ${e.name}`} value=${l} aria-label=${`Talk to ${e.name}`}
          onInput=${u=>{r(u.target.value),u.target.style.height="",u.target.style.height=Math.min(120,u.target.scrollHeight)+"px"}}
          onKeyDown=${u=>{u.key==="Enter"&&!u.shiftKey&&!("ontouchstart"in window)&&(u.preventDefault(),se())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!l.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{_ as a,rt as b,Ft as c};
