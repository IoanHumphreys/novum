import{b as pe,d as $e}from"./c-V73LUHPJ.js";import{m as be}from"./c-KK2SSFYW.js";import{c as ue,g as he}from"./c-LJP6AXIJ.js";import{Ba as y,Da as m,H as C,L as ne,N as se,Na as V,O as ae,Oa as g,P as ie,Pa as T,Q as x,S as le,Ua as A,W as f,b as k,ba as q,c as F,d as _,e as L,f as i,ka as re,la as ce,pa as G,v as oe,ya as de}from"./c-Q3OO7M6L.js";var ge=()=>import("./c-MD66YNR4.js").then(o=>o.openCravingMode()).catch(()=>A("Couldn’t open craving mode. Check your connection.")),ve=80,Be=20,ye=1500,X=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],J=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Me=o=>X.find(t=>t.id===o)||X[0],Re=o=>J.find(t=>t.id===o)||J[0],Ie=["❤️","👍","😂","🙌","🔥","🤔"];function H({look:o,size:t=72,thinking:e=!1,alive:l=!1}){let c=Me(o);return i`<span class="bot-av ${e?"thinking":""} ${l?"alive":""}" style=${`--a:${c.a};--b:${c.b};--c:${c.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var E=864e5;function Le(o,t=Date.now()){let e=[],l=G(o.profile);l&&e.push(`Age: ${l}`);for(let s of o.quits){let r=Math.floor(q(s,t)/E),b=Math.floor(ce(s,t)/E),$=re(s,t);e.push(`Quitting ${s.label}: ${r} days free now (best run ${b} days, ${s.resets?.length||0} restarts)${$>=1?`, about ${ie($,0)} saved`:""}`)}o.quits.length||e.push("Not quitting anything in Renuvia (here for fitness and habits).");let c=o.cravings.filter(s=>t-s.t<7*E);if(c.length){let s={};c.forEach(b=>(b.triggers||[]).forEach($=>{s[$]=(s[$]||0)+1}));let r=Object.entries(s).sort((b,$)=>$[1]-b[1]).slice(0,3).map(([b])=>b);e.push(`Cravings in the last 7 days: ${c.length}, ${c.filter(b=>b.beaten).length} beaten${r.length?`; common triggers: ${r.join(", ")}`:""}`)}let d=[...Array(7)].map((s,r)=>C(new Date(t-r*E))).map(s=>o.checkins[s]).filter(s=>s?.mood);if(d.length){let s=d.map(b=>oe[b.mood-1]?.l).filter(Boolean),r=d.map(b=>b.sleep).filter(Boolean);e.push(`Check-ins in the last 7 days: ${d.length}; moods (newest first): ${s.join(", ")}${r.length?`; average sleep ${(r.reduce((b,$)=>b+$,0)/r.length).toFixed(1)} out of 5`:""}`),o.checkins[C(new Date(t))]?.mood||e.push("Hasn’t checked in today yet.")}let n=(o.fitness?.workouts||[]).filter(s=>s.end&&t-new Date(s.end).getTime()<28*E);if(n.length){let s=n.reduce((b,$)=>new Date(b.end)>new Date($.end)?b:$),r=Math.floor((t-new Date(s.end).getTime())/E);e.push(`Workouts in the last 4 weeks: ${n.length}; last one "${s.name||"Workout"}" ${r===0?"today":r===1?"yesterday":`${r} days ago`}`)}else o.fitness?.workouts?.length&&e.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&e.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(s=>s.name).join(", ")}`);let u=(o.goals||[]).filter(s=>!de(s,o)).slice(0,5);u.length&&e.push(`Goals: ${u.map(s=>s.name).join("; ")}`),o.reasons?.length&&e.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(s=>typeof s=="string"?s:s.text).filter(Boolean).join("; ")}`);let p=(o.events||[]).filter(s=>!s.outcome&&s.date>=C(new Date(t))).slice(0,2);return p.length&&e.push(`Tough days coming up: ${p.map(s=>`${s.title} on ${ae(s.date,{day:"numeric",month:"short"})}`).join("; ")}`),e.join(`
`).slice(0,3e3)}var B=!1;async function qe(o,t){let e=o.trim().slice(0,ye);if(!e||B)return;B=!0,t({thinking:!0,error:""});let l=x();f(c=>{c.bot.chat.push({id:l,role:"me",text:e,t:Date.now()}),c.bot.chat=c.bot.chat.slice(-ve)}),await ke(l,t)}async function ke(o,t){let e=le(),l=e.bot.chat.findIndex(a=>a.id===o),c=e.bot.chat.slice(0,l+1).filter(a=>!a.failed||a.id===o).slice(-Be).map(a=>({role:a.role,text:a.text}));try{let a="",d=null,n=null;if(await he("/bot/stream",{messages:c,context:e.bot.useData?Le(e):"",botName:e.bot.name,library:await He(),style:e.bot.style,focus:e.bot.focus||[],memory:(e.bot.memory||[]).map(u=>u.text),learn:e.bot.learn!==!1},u=>{u.t==="d"?(a+=u.x,t({live:a})):u.t==="reset"?(a="",t({live:a})):u.t==="done"?d=u:u.t==="error"&&(n=new Error(u.error))}),!d)throw n||new Error(`${e.bot.name} couldn’t answer that. Try again.`);f(u=>{let p=u.bot.chat.find(r=>r.id===o);p&&(delete p.failed,d.reaction&&(p.react=d.reaction));let s=u.bot.learn===!1?[]:(d.remember||[]).map(r=>({id:x(),text:r,auto:!0}));if(s.length){let r=[...u.bot.memory||[],...s];for(;r.length>12;){let b=r.findIndex($=>$.auto&&!s.includes($));r.splice(b>=0?b:0,1)}u.bot.memory=r}u.bot.chat.push({id:x(),role:"bot",text:d.reply,t:Date.now(),...d.help&&d.help!=="none"?{help:d.help}:{},...d.suggestions?.length?{sug:d.suggestions}:{},...d.actions?.length?{acts:d.actions}:{},...s.length?{learned:s.map(r=>({id:r.id,text:r.text}))}:{}}),u.bot.chat=u.bot.chat.slice(-ve)}),d.reaction&&y(10),t({thinking:!1,live:"",error:"",left:d.left})}catch(a){a.data?.tooYoung&&f(d=>{d.bot.blocked=!0}),f(d=>{let n=d.bot.chat.find(u=>u.id===o);n&&(n.failed=!0)}),t({thinking:!1,live:"",error:a.message})}finally{B=!1}}var me="",we=()=>import("./c-TPS7NS4Q.js"),Se=o=>import("./c-VGJ5ONQJ.js").then(t=>t.startWorkout(o)),He=async()=>me||(me=(await we()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),Fe=(o,t,e={})=>f(l=>{let c=l.bot.chat.find(a=>a.id===o)?.acts?.[t];c&&Object.assign(c,{done:!0},e)}),Ce=(o,t)=>o.fitness.routines.find(e=>e.name.trim().toLowerCase()===String(t).trim().toLowerCase()),fe={craving_mode:{icon:()=>m.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>i`<${Ke} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>m.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>m.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>m.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>m.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Oe(o,t,e,l){if(y(10),e.type==="craving_mode")ge();else if(e.type==="breathe")$e();else if(e.type==="check_in")location.hash="#checkin";else if(e.type==="start_routine"){let c=Ce(o,e.name);c?Se(c):A("That routine isn’t saved any more")}else if(e.type==="plan_ahead")pe({title:e.name,emoji:"📅",date:e.date&&e.date>=C()?e.date:C(ne(new Date,1)),trigger:"",plan:e.note||""});else if(e.type==="log_craving"){let c=o.cravings.filter(a=>a.beaten).length+1;f(a=>a.cravings.push({id:x(),t:Date.now(),quitIds:a.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Fe(t.id,l),A(`Craving beaten. That’s ${c} 🛡️`)}}function Pe({s:o,m:t}){let e=(t.acts||[]).map((a,d)=>({a,i:d})),l=e.filter(({a})=>a.type!=="save_routine"&&fe[a.type]&&(a.type!=="start_routine"||Ce(o,a.name))),c=e.filter(({a})=>a.type==="save_routine"&&a.exercises?.length);return!l.length&&!c.length?null:i`
    ${c.map(({a,i:d})=>i`<${_e} key=${d} s=${o} m=${t} a=${a} i=${d} />`)}
    ${l.length>0&&i`<div class="bot-btns">${l.map(({a,i:d})=>{let n=fe[a.type];return i`<button key=${d} class="bot-btn ${a.done?"done":""}" style=${`--c:${n.c}`} disabled=${a.done} onClick=${()=>Oe(o,t,a,d)}>
        <span class="bb-ic">${a.done?m.check():n.icon()}</span>${a.done?n.done||"Done":a.label||n.label}</button>`})}</div>`}`}var Ne=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function _e({s:o,m:t,a:e,i:l}){let[c,a]=k(null);F(()=>{we().then(a).catch(()=>{})},[]);let d=r=>c?c.exById(r,o).n:"…",n=e.rid&&o.fitness.routines.find(r=>r.id===e.rid),u=e.exercises.reduce((r,b)=>r+b.sets,0),p=()=>n||{name:e.name,ex:e.exercises.map(r=>({x:r.id,sets:r.sets,reps:r.reps}))},s=()=>{y(15);let r=x();f(b=>{b.fitness.routines.push({id:r,name:e.name,ex:e.exercises.map($=>({x:$.id,sets:$.sets,reps:$.reps}))})}),Fe(t.id,l,{rid:r}),A("Saved to your routines in Fitness")};return i`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${m.dumbbell()}</span>
      <div><b>${e.name}</b><small>${e.exercises.length} ${e.exercises.length===1?"exercise":"exercises"} · ${u} sets</small></div></div>
    <ol class="bwo-list">${e.exercises.map((r,b)=>i`<li key=${b}><span class="bwo-n">${b+1}</span><span class="bwo-name">${d(r.id)}</span><span class="bwo-sets">${r.sets} × ${Ne(r.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${n?i`<span class="bwo-saved">${m.check()} Saved</span>`:i`<button class="bwo-save" onClick=${s}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{y(12),Se(p())}}>Start now</button>
    </div>
  </div>`}var Ke=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,W=o=>`tel:${o.replace(/\s/g,"")}`;function je({kind:o}){return o==="crisis"?i`<div class="bot-help crisis" role="note">
      <b>${m.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${W("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?i`<div class="bot-help" role="note">
      <b>${m.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${W("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${W("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:i`<div class="bot-help soft" role="note">
    <b>${m.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var U=o=>o.split(/\*\*(.+?)\*\*/g).map((t,e)=>e%2?i`<b>${t}</b>`:t);function xe({text:o}){let t=[],e=null;for(let l of String(o).split(`
`)){let c=l.trim(),a=c.match(/^[-•*]\s+(.+)/),d=c.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let n=a?"ul":"ol";(!e||e.type!==n)&&(e={type:n,items:[]},t.push(e)),e.items.push(a?a[1]:d[2])}else e=null,c&&t.push({type:"p",text:c})}return t.map(l=>l.type==="p"?i`<p>${U(l.text)}</p>`:l.type==="ul"?i`<ul class="rt-ul">${l.items.map(c=>i`<li><i class="rt-dot"></i><span>${U(c)}</span></li>`)}</ul>`:i`<ol class="rt-ol">${l.items.map((c,a)=>i`<li><span class="rt-n">${a+1}</span><span>${U(c)}</span></li>`)}</ol>`)}function Ye({s:o,m:t,onRetry:e,look:l,last:c,onSuggest:a}){let[d,n]=k(!1),u=L(null);F(()=>{if(!d)return;let s=r=>{u.current?.contains(r.target)||n(!1)};return document.addEventListener("pointerdown",s,!0),()=>document.removeEventListener("pointerdown",s,!0)},[d]);let p=s=>{y(8),f(r=>{let b=r.bot.chat.find($=>$.id===t.id);b&&(b.react=b.react===s?void 0:s)}),n(!1)};return t.role==="me"?i`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&i`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&i`<button class="bot-retry" onClick=${()=>e(t.id)}>${m.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:i`<div class="bot-msg bot">
    <${H} look=${l} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${xe} text=${t.text} /></div>
      ${t.help&&i`<${je} kind=${t.help} />`}
      ${t.acts?.length>0&&i`<${Pe} s=${o} m=${t} />`}
      ${(t.learned||[]).filter(s=>(o.bot.memory||[]).some(r=>r.id===s.id)).map(s=>i`<div class="bot-learned" key=${s.id}>
        <span>${m.check()} Remembered: ${s.text}</span>
        <button class="link sm" onClick=${()=>{y(),f(r=>{r.bot.memory=(r.bot.memory||[]).filter(b=>b.id!==s.id)}),A("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!d&&i`<button class="bot-mine" onClick=${()=>n(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${d?i`<div class="bot-pick" role="group" aria-label="React">${Ie.map(s=>i`<button class=${t.react===s?"on":""} onClick=${()=>p(s)} aria-label=${`React ${s}`}>${s}</button>`)}</div>`:!t.react&&i`<button class="bot-react-btn" onClick=${()=>n(!0)} aria-label="Add a reaction"><${ze} /> React</button>`}
      </div>
    </div>
  </div>`}var ze=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Ge=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,Q={tone:2,length:2,energy:2,push:2},Ve=[{k:"tone",a:"Gentle",b:"Direct"},{k:"length",a:"Short",b:"Detailed"},{k:"energy",a:"Calm",b:"Upbeat"},{k:"push",a:"Supportive",b:"Challenging"}],We=[{id:"coach",l:"Coach",style:{tone:3,length:2,energy:3,push:3}},{id:"friend",l:"Friend",style:{tone:1,length:1,energy:3,push:1}},{id:"calm",l:"Calm guide",style:{tone:0,length:2,energy:0,push:0}},{id:"straight",l:"Straight talker",style:{tone:4,length:0,energy:2,push:3}}],Ue=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Qe(o){let t=o.tone>=3?"Breathe. Ten slow breaths, right now.":o.tone<=1?"No pressure. Maybe try a few slow breaths and see how you feel?":"Let’s ride this out. Try ten slow breaths.",e=o.length>=3?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",l=o.push>=3?" Then a five-minute walk.":o.push<=1?" I’m here if it gets hard.":"",c=o.energy>=3?" You’ve got this!":o.energy<=1?"":" You can do this.";return o.length===0?t:`${t}${e}${l}${c}`}function Xe({s:o}){let[t,e]=k(""),l=o.bot,c={...Q,...l.style||{}},a=n=>{y(6),f(u=>Object.assign(u.bot,n))},d=()=>{let n=t.trim().slice(0,120);n&&(y(10),f(u=>{u.bot.memory=[...u.bot.memory||[],{id:x(),text:n}].slice(-12)}),e(""))};return i`<div class="bot-personality">
      <${g} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${We.map(n=>i`<button key=${n.id} class="chip big ${l.preset===n.id?"on":""}" style="--c:#3B9BFF"
          onClick=${()=>a({preset:l.preset===n.id?"":n.id,style:l.preset===n.id?{...Q}:{...n.style}})}>${n.l}</button>`)}</div>
      </${g}>

      <${g} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${Ve.map(n=>{let u=c[n.k];return i`<div class="coach-slider" key=${n.k}>
            <div class="coach-ends"><span class=${u<2?"on":""}>${n.a}</span><span class=${u>2?"on":""}>${n.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${u} aria-label=${`${n.a} to ${n.b}`} style=${`--c:#3B9BFF;--p:${u*25}%`}
              onInput=${p=>{let s=+p.target.value;s!==u&&(y(4),f(r=>{r.bot.style={...Q,...r.bot.style,[n.k]:s},r.bot.preset=""}))}} />
          </div>`})}
          <div class="coach-example"><${H} look=${l.look} size=${26} /><p>${Qe(c)}</p></div>
        </div>
      </${g}>

      <${g} header="Focus on" footer=${`${l.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Ue.map(n=>{let u=(l.focus||[]).includes(n.id);return i`<button key=${n.id} class="chip big ${u?"on":""}" style="--c:#30D158"
          onClick=${()=>{y(),f(p=>{let s=p.bot.focus||[];p.bot.focus=u?s.filter(r=>r!==n.id):[...s,n.id]})}}>${n.l}</button>`})}</div>
      </${g}>

      <${g} header=${`Things ${l.name} remembers`} footer=${`${l.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(l.memory||[]).map(n=>i`<div class="row coach-mem" key=${n.id}><span class="row-main"><span class="row-title">${n.text}</span>${n.auto&&i`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${n.text}”`} onClick=${()=>{y(),f(u=>{u.bot.memory=(u.bot.memory||[]).filter(p=>p.id!==n.id)})}}>${m.trash()}</button></div>`)}
        ${(l.memory||[]).length<12&&i`<form class="row coach-add" onSubmit=${n=>{n.preventDefault(),d()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${n=>e(n.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${T} icon=${m.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${l.name} saves useful things you tell it`}><${V} on=${l.learn!==!1} onChange=${n=>a({learn:n})} label="Learn from our chats" /></${T}>
      </${g}>
      <${g} header="Look">
        <div class="bot-looks">${X.map(n=>i`<button class="bot-look ${l.look===n.id?"on":""}" onClick=${()=>a({look:n.id})} aria-pressed=${l.look===n.id}>
          <${H} look=${n.id} size=${48} /><small>${n.name}</small></button>`)}</div>
      </${g}>
      <${g} header="Background">
        <div class="bot-looks">${J.map(n=>i`<button class="bot-bgopt ${l.bg===n.id?"on":""}" onClick=${()=>a({bg:n.id})} aria-pressed=${l.bg===n.id}>
          <span style=${`background:linear-gradient(${n.top}, ${n.bottom})`}></span><small>${n.name}</small></button>`)}</div>
      </${g}>

      <${g} header="Personal" footer=${`${l.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${T} icon=${m.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${V} on=${l.useData} onChange=${n=>a({useData:n})} label="Use my Renuvia data" /></${T}>
      </${g}>
      <${g}>
        <${T} icon=${m.trash()} danger title="Clear chat" onClick=${()=>be({title:"Clear chat?",text:`This deletes your messages with ${l.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{f(n=>{n.bot.chat=[]}),A("Chat cleared")}})} />
      </${g}>
    </div>`}var Je=o=>{let t=Re(o);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function Ze(){let[o,t]=k(!0);return F(()=>{let e=0,l=()=>{e=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},c=()=>{e||(e=requestAnimationFrame(l))};window.addEventListener("scroll",c,{passive:!0});let a=setTimeout(c,120);return window.addEventListener("resize",c),()=>{clearTimeout(a),window.removeEventListener("scroll",c),window.removeEventListener("resize",c),e&&cancelAnimationFrame(e)}},[]),o}function et(){let[o,t]=k(0);return F(()=>{let e=window.visualViewport;if(!e)return;let l=()=>t(Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop)));return e.addEventListener("resize",l),e.addEventListener("scroll",l),()=>{e.removeEventListener("resize",l),e.removeEventListener("scroll",l)}},[]),F(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var tt=o=>o?"Thinking…":navigator.onLine?"Progress over Perfection":"Offline",ot=[{open:()=>ge(),t:"I’m craving",sub:"Ride it out together",icon:()=>m.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>m.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>m.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>i`<${Ge} />`,c:"#A26BFF"}];function nt({s:o,name:t,onAsk:e}){let l=ue()?.user?.firstName,c=[...o.quits].sort((p,s)=>q(s)-q(p))[0],a=c?Math.floor(q(c)/E):null,d=!!o.checkins[C()]?.mood,n=se(new Date).getTime(),u=(o.fitness?.workouts||[]).filter(p=>p.end&&new Date(p.end).getTime()>=n).length;return i`<div class="bot-welcome">
    <h2>Hi${l?` ${l}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${c&&i`<div><b>${a}</b><small>${a===1?"day":"days"} ${c.label} free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${u}</b><small>${u===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${ot.map(p=>i`<button class="bot-start" style=${`--c:${p.c}`} onClick=${()=>p.open?p.open():e(p.q)}>
      <span class="bs-ic">${p.icon()}</span><b>${p.t}</b><small>${p.sub}</small></button>`)}</div>
  </div>`}function $t({s:o}){let t=o.bot,[e,l]=k({thinking:B,error:"",left:null}),[c,a]=k(""),d=et(),[n,u]=k("chat"),[p,s]=k(!1);F(()=>{let h=window.scrollY,v=Date.now(),D=()=>{let S=window.scrollY,I=window.innerHeight+S>=document.documentElement.scrollHeight-140;Date.now()-v<1e3||S<80||I?s(!1):S<h-4?s(!0):S>h+4&&s(!1),h=S};return addEventListener("scroll",D,{passive:!0}),()=>removeEventListener("scroll",D)},[]);let r=L(null),b=L(null),$=G(o.profile),O=t.blocked||$!=null&&$<18,M=t.chat.length,K=h=>l(v=>({...v,...h})),Z=L(!0);_(()=>{M&&Z.current?requestAnimationFrame(()=>r.current?.scrollIntoView({block:"end"})):M&&r.current?.scrollIntoView({block:"end",behavior:"smooth"}),Z.current=!1},[M,e.thinking]),_(()=>{e.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&r.current?.scrollIntoView({block:"end"})},[e.live]),_(()=>{M&&r.current?.scrollIntoView({block:"end"});let h=b.current;if(!h||document.activeElement!==h)return;let v=()=>{if(document.activeElement===h){let I=h.selectionStart,Te=h.selectionEnd;h.setSelectionRange(I,Te)}},D=requestAnimationFrame(v),S=setTimeout(v,320);return()=>{cancelAnimationFrame(D),clearTimeout(S)}},[d]);let P=h=>qe(h,K),ee=()=>{let h=c;a(""),b.current&&(b.current.style.height=""),P(h)},Ae=h=>{B||(K({thinking:!0,error:""}),B=!0,ke(h,K))},j=tt(e.thinking),te=Ze(),N=t.chat[t.chat.length-1],Y=!e.thinking&&!O&&t.agreedAt&&N?.role==="bot"&&N.sug?.length?N.sug:[],w=!O&&!!t.agreedAt,z=h=>{h!==n&&(y(),u(h),window.scrollTo(0,0))},Ee=i`<header class=${`bot-head ${p?"away":""}`}>
    <span class="bot-aura float ${e.thinking?"busy":""}" role=${w?"button":void 0} tabindex=${w?0:void 0} aria-label=${w?`${t.name}: personality`:void 0} onClick=${()=>w&&z("personality")}><${H} look=${t.look} size=${64} thinking=${e.thinking} alive /></span>
    <div class="bot-who island ${e.thinking?"busy":""} ${w?"tappable":""}" key=${j} role=${w?"button":void 0} tabindex=${w?0:void 0} onClick=${()=>w&&z("personality")}>
      <div class="bot-name">${t.name}</div>
      <div class="bot-status ${e.thinking?"busy":j==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${j}</div>
    </div>
    ${w&&i`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["personality","Personality"]].map(([h,v])=>i`<button key=${h} role="tab" aria-selected=${n===h} class=${n===h?"on":""} onClick=${()=>z(h)}>${v}</button>`)}
    </div>`}
  </header>`,R;if(O)R=i`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(n==="personality")R=i`<${Xe} s=${o} />`;else{let h=t.chat[t.chat.length-1]?.id;R=i`<div class="bot-chat">
      ${!M&&i`<${nt} s=${o} name=${t.name} onAsk=${P} />`}
      ${t.chat.map(v=>i`<${Ye} key=${v.id} s=${o} m=${v} look=${t.look} onRetry=${Ae} last=${v.id===h&&!e.thinking} onSuggest=${P} />`)}
      ${e.thinking&&i`<div class="bot-msg bot"><${H} look=${t.look} size=${30} thinking /><div class="bot-col">${e.live?i`<div class="bot-text live" aria-live="polite"><${xe} text=${e.live} /></div>`:i`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${e.error&&i`<p class="bot-err">${e.error}</p>`}
      ${e.left!=null&&e.left<=10&&i`<p class="bot-note">${e.left} ${e.left===1?"message":"messages"} left today</p>`}
      <div ref=${r} class="bot-end ${Y.length?"with-sugs":""}"></div>
    </div>`}else{let h=(v,D,S,I)=>i`<div class="bot-point"><span class="bp-ic" style=${`--c:${D}`}>${v}</span><div><b>${S}</b><small>${I}</small></div></div>`;R=i`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${h(m.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${h(m.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${h(m.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{y(10),f(v=>{v.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let De=!O&&!!t.agreedAt&&n==="chat";return i`<div class=${`bot-page ${e.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Je(t.bg)} aria-hidden="true"></div>
    ${Ee}
    ${R}
    ${De&&i`<form class=${`bot-compose ${e.thinking?"thinking":""}`} style=${d?`bottom:${d}px`:""} onSubmit=${h=>{h.preventDefault(),ee()}}>
      ${Y.length>0&&i`<div class=${`bot-sugs dock ${te?"":"away"}`} key=${N.id} aria-hidden=${!te}>${Y.map(h=>i`<button type="button" class="bot-sug" onClick=${()=>P(h)}>${h}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${b} rows="1" maxlength=${ye} placeholder=${`Talk to ${t.name}`} value=${c} aria-label=${`Talk to ${t.name}`}
          onInput=${h=>{a(h.target.value),h.target.style.height="",h.target.style.height=Math.min(120,h.target.scrollHeight)+"px"}}
          onKeyDown=${h=>{h.key==="Enter"&&!h.shiftKey&&!("ontouchstart"in window)&&(h.preventDefault(),ee())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!c.trim()||e.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{H as a,Je as b,$t as c};
