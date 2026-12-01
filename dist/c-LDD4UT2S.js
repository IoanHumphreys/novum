import{b as he,d as be}from"./c-N5HN3AI4.js";import{m as ue}from"./c-7AKS6A2W.js";import{c as ie,g as le}from"./c-LJP6AXIJ.js";import{Ba as v,Da as m,H as S,Ha as re,Ka as ce,L as J,N as Z,Na as de,O as ee,Oa as g,P as te,Pa as L,Q as x,Qa as j,S as K,T as oe,Ua as C,W as f,b as k,ba as T,c as w,d as I,e as D,f as i,ka as se,la as ne,pa as P,v as X,ya as ae}from"./c-OUIL5P4I.js";var ge=()=>import("./c-XI7AJRGW.js").then(o=>o.openCravingMode()).catch(()=>C("Couldn’t open craving mode. Check your connection.")),fe=80,Be=20,ve=1500,V=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],W=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Me=o=>V.find(t=>t.id===o)||V[0],Re=o=>W.find(t=>t.id===o)||W[0],Ie=["❤️","👍","😂","🙌","🔥","🤔"];function A({look:o,size:t=72,thinking:e=!1,alive:d=!1}){let l=Me(o);return i`<span class="bot-av ${e?"thinking":""} ${d?"alive":""}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var F=864e5;function Le(o,t=Date.now()){let e=[],d=P(o.profile);d&&e.push(`Age: ${d}`);for(let a of o.quits){let c=Math.floor(T(a,t)/F),h=Math.floor(ne(a,t)/F),$=se(a,t);e.push(`Quitting ${a.label}: ${c} days free now (best run ${h} days, ${a.resets?.length||0} restarts)${$>=1?`, about ${te($,0)} saved`:""}`)}o.quits.length||e.push("Not quitting anything in Renuvia (here for fitness and habits).");let l=o.cravings.filter(a=>t-a.t<7*F);if(l.length){let a={};l.forEach(h=>(h.triggers||[]).forEach($=>{a[$]=(a[$]||0)+1}));let c=Object.entries(a).sort((h,$)=>$[1]-h[1]).slice(0,3).map(([h])=>h);e.push(`Cravings in the last 7 days: ${l.length}, ${l.filter(h=>h.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let r=[...Array(7)].map((a,c)=>S(new Date(t-c*F))).map(a=>o.checkins[a]).filter(a=>a?.mood);if(r.length){let a=r.map(h=>X[h.mood-1]?.l).filter(Boolean),c=r.map(h=>h.sleep).filter(Boolean);e.push(`Check-ins in the last 7 days: ${r.length}; moods (newest first): ${a.join(", ")}${c.length?`; average sleep ${(c.reduce((h,$)=>h+$,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[S(new Date(t))]?.mood||e.push("Hasn’t checked in today yet.")}let u=(o.fitness?.workouts||[]).filter(a=>a.end&&t-new Date(a.end).getTime()<28*F);if(u.length){let a=u.reduce((h,$)=>new Date(h.end)>new Date($.end)?h:$),c=Math.floor((t-new Date(a.end).getTime())/F);e.push(`Workouts in the last 4 weeks: ${u.length}; last one "${a.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&e.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&e.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(a=>a.name).join(", ")}`);let b=(o.goals||[]).filter(a=>!ae(a,o)).slice(0,5);b.length&&e.push(`Goals: ${b.map(a=>a.name).join("; ")}`),o.reasons?.length&&e.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(a=>typeof a=="string"?a:a.text).filter(Boolean).join("; ")}`);let n=(o.events||[]).filter(a=>!a.outcome&&a.date>=S(new Date(t))).slice(0,2);return n.length&&e.push(`Tough days coming up: ${n.map(a=>`${a.title} on ${ee(a.date,{day:"numeric",month:"short"})}`).join("; ")}`),e.join(`
`).slice(0,3e3)}var E=!1;async function qe(o,t){let e=o.trim().slice(0,ve);if(!e||E)return;E=!0,t({thinking:!0,error:""});let d=x();f(l=>{l.bot.chat.push({id:d,role:"me",text:e,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-fe)}),await ye(d,t)}async function ye(o,t){let e=K(),d=e.bot.chat.findIndex(s=>s.id===o),l=e.bot.chat.slice(0,d+1).filter(s=>!s.failed||s.id===o).slice(-Be).map(s=>({role:s.role,text:s.text}));try{let s="",r=null,u=null;if(await le("/bot/stream",{messages:l,context:e.bot.useData?Le(e):"",botName:e.bot.name,library:await Oe(),style:e.bot.style,focus:e.bot.focus||[],memory:(e.bot.memory||[]).map(b=>b.text)},b=>{b.t==="d"?(s+=b.x,t({live:s})):b.t==="reset"?(s="",t({live:s})):b.t==="done"?r=b:b.t==="error"&&(u=new Error(b.error))}),!r)throw u||new Error(`${e.bot.name} couldn’t answer that. Try again.`);f(b=>{let n=b.bot.chat.find(a=>a.id===o);n&&(delete n.failed,r.reaction&&(n.react=r.reaction)),b.bot.chat.push({id:x(),role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{}}),b.bot.chat=b.bot.chat.slice(-fe)}),r.reaction&&v(10),t({thinking:!1,live:"",error:"",left:r.left})}catch(s){s.data?.tooYoung&&f(r=>{r.bot.blocked=!0}),f(r=>{let u=r.bot.chat.find(b=>b.id===o);u&&(u.failed=!0)}),t({thinking:!1,live:"",error:s.message})}finally{E=!1}}var pe="",ke=()=>import("./c-TPS7NS4Q.js"),we=o=>import("./c-IN5LEOC7.js").then(t=>t.startWorkout(o)),Oe=async()=>pe||(pe=(await ke()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),Se=(o,t,e={})=>f(d=>{let l=d.bot.chat.find(s=>s.id===o)?.acts?.[t];l&&Object.assign(l,{done:!0},e)}),Fe=(o,t)=>o.fitness.routines.find(e=>e.name.trim().toLowerCase()===String(t).trim().toLowerCase()),$e={craving_mode:{icon:()=>m.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>i`<${Pe} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>m.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>m.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>m.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>m.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Ne(o,t,e,d){if(v(10),e.type==="craving_mode")ge();else if(e.type==="breathe")be();else if(e.type==="check_in")location.hash="#checkin";else if(e.type==="start_routine"){let l=Fe(o,e.name);l?we(l):C("That routine isn’t saved any more")}else if(e.type==="plan_ahead")he({title:e.name,emoji:"📅",date:e.date&&e.date>=S()?e.date:S(J(new Date,1)),trigger:"",plan:e.note||""});else if(e.type==="log_craving"){let l=o.cravings.filter(s=>s.beaten).length+1;f(s=>s.cravings.push({id:x(),t:Date.now(),quitIds:s.quits.map(r=>r.id),triggers:[],beaten:!0,secs:0})),Se(t.id,d),C(`Craving beaten. That’s ${l} 🛡️`)}}function He({s:o,m:t}){let e=(t.acts||[]).map((s,r)=>({a:s,i:r})),d=e.filter(({a:s})=>s.type!=="save_routine"&&$e[s.type]&&(s.type!=="start_routine"||Fe(o,s.name))),l=e.filter(({a:s})=>s.type==="save_routine"&&s.exercises?.length);return!d.length&&!l.length?null:i`
    ${l.map(({a:s,i:r})=>i`<${Ke} key=${r} s=${o} m=${t} a=${s} i=${r} />`)}
    ${d.length>0&&i`<div class="bot-btns">${d.map(({a:s,i:r})=>{let u=$e[s.type];return i`<button key=${r} class="bot-btn ${s.done?"done":""}" style=${`--c:${u.c}`} disabled=${s.done} onClick=${()=>Ne(o,t,s,r)}>
        <span class="bb-ic">${s.done?m.check():u.icon()}</span>${s.done?u.done||"Done":s.label||u.label}</button>`})}</div>`}`}var _e=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ke({s:o,m:t,a:e,i:d}){let[l,s]=k(null);w(()=>{ke().then(s).catch(()=>{})},[]);let r=c=>l?l.exById(c,o).n:"…",u=e.rid&&o.fitness.routines.find(c=>c.id===e.rid),b=e.exercises.reduce((c,h)=>c+h.sets,0),n=()=>u||{name:e.name,ex:e.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},a=()=>{v(15);let c=x();f(h=>{h.fitness.routines.push({id:c,name:e.name,ex:e.exercises.map($=>({x:$.id,sets:$.sets,reps:$.reps}))})}),Se(t.id,d,{rid:c}),C("Saved to your routines in Fitness")};return i`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${m.dumbbell()}</span>
      <div><b>${e.name}</b><small>${e.exercises.length} ${e.exercises.length===1?"exercise":"exercises"} · ${b} sets</small></div></div>
    <ol class="bwo-list">${e.exercises.map((c,h)=>i`<li key=${h}><span class="bwo-n">${h+1}</span><span class="bwo-name">${r(c.id)}</span><span class="bwo-sets">${c.sets} × ${_e(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${u?i`<span class="bwo-saved">${m.check()} Saved</span>`:i`<button class="bwo-save" onClick=${a}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{v(12),we(n())}}>Start now</button>
    </div>
  </div>`}var Pe=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,z=o=>`tel:${o.replace(/\s/g,"")}`;function je({kind:o}){return o==="crisis"?i`<div class="bot-help crisis" role="note">
      <b>${m.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?i`<div class="bot-help" role="note">
      <b>${m.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${z("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:i`<div class="bot-help soft" role="note">
    <b>${m.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Y=o=>o.split(/\*\*(.+?)\*\*/g).map((t,e)=>e%2?i`<b>${t}</b>`:t);function xe({text:o}){let t=[],e=null;for(let d of String(o).split(`
`)){let l=d.trim(),s=l.match(/^[-•*]\s+(.+)/),r=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||r){let u=s?"ul":"ol";(!e||e.type!==u)&&(e={type:u,items:[]},t.push(e)),e.items.push(s?s[1]:r[2])}else e=null,l&&t.push({type:"p",text:l})}return t.map(d=>d.type==="p"?i`<p>${Y(d.text)}</p>`:d.type==="ul"?i`<ul class="rt-ul">${d.items.map(l=>i`<li><i class="rt-dot"></i><span>${Y(l)}</span></li>`)}</ul>`:i`<ol class="rt-ol">${d.items.map((l,s)=>i`<li><span class="rt-n">${s+1}</span><span>${Y(l)}</span></li>`)}</ol>`)}function ze({s:o,m:t,onRetry:e,look:d,last:l,onSuggest:s}){let[r,u]=k(!1),b=D(null);w(()=>{if(!r)return;let a=c=>{b.current?.contains(c.target)||u(!1)};return document.addEventListener("pointerdown",a,!0),()=>document.removeEventListener("pointerdown",a,!0)},[r]);let n=a=>{v(8),f(c=>{let h=c.bot.chat.find($=>$.id===t.id);h&&(h.react=h.react===a?void 0:a)}),u(!1)};return t.role==="me"?i`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&i`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&i`<button class="bot-retry" onClick=${()=>e(t.id)}>${m.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:i`<div class="bot-msg bot">
    <${A} look=${d} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${xe} text=${t.text} /></div>
      ${t.help&&i`<${je} kind=${t.help} />`}
      ${t.acts?.length>0&&i`<${He} s=${o} m=${t} />`}
      <div class="bot-acts" ref=${b}>
        ${t.react&&!r&&i`<button class="bot-mine" onClick=${()=>u(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${r?i`<div class="bot-pick" role="group" aria-label="React">${Ie.map(a=>i`<button class=${t.react===a?"on":""} onClick=${()=>n(a)} aria-label=${`React ${a}`}>${a}</button>`)}</div>`:!t.react&&i`<button class="bot-react-btn" onClick=${()=>u(!0)} aria-label="Add a reaction"><${Ye} /> React</button>`}
      </div>
    </div>
  </div>`}var Ye=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Ge=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function me(){re(o=>i`<${Xe} close=${o} />`,{tall:!0})}var G={tone:2,length:2,energy:2,push:2},Ve=[{k:"tone",a:"Gentle",b:"Direct"},{k:"length",a:"Short",b:"Detailed"},{k:"energy",a:"Calm",b:"Upbeat"},{k:"push",a:"Supportive",b:"Challenging"}],We=[{id:"coach",l:"Coach",style:{tone:3,length:2,energy:3,push:3}},{id:"friend",l:"Friend",style:{tone:1,length:1,energy:3,push:1}},{id:"calm",l:"Calm guide",style:{tone:0,length:2,energy:0,push:0}},{id:"straight",l:"Straight talker",style:{tone:4,length:0,energy:2,push:3}}],Ue=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Qe(o){let t=o.tone>=3?"Breathe. Ten slow breaths, right now.":o.tone<=1?"No pressure. Maybe try a few slow breaths and see how you feel?":"Let’s ride this out. Try ten slow breaths.",e=o.length>=3?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",d=o.push>=3?" Then a five-minute walk.":o.push<=1?" I’m here if it gets hard.":"",l=o.energy>=3?" You’ve got this!":o.energy<=1?"":" You can do this.";return o.length===0?t:`${t}${e}${d}${l}`}function Xe({close:o}){let[t,e]=k(K());w(()=>oe(e),[]);let[d,l]=k(""),s=t.bot,r={...G,...s.style||{}},u=n=>{v(6),f(a=>Object.assign(a.bot,n))},b=()=>{let n=d.trim().slice(0,120);n&&(v(10),f(a=>{a.bot.memory=[...a.bot.memory||[],{id:x(),text:n}].slice(-12)}),l(""))};return i`<${ce} title="Your coach" right=${i`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${Ce(s.bg)}><${A} look=${s.look} size=${84} /><b>${s.name}</b></div>
      <div class="card bot-name-card"><${j} label="Name"><input maxlength="20" autocapitalize="words" value=${s.name}
        onChange=${n=>u({name:n.target.value.trim().slice(0,20)||"Renu"})} /></${j}></div>
      <${g} header="Look">
        <div class="bot-looks">${V.map(n=>i`<button class="bot-look ${s.look===n.id?"on":""}" onClick=${()=>u({look:n.id})} aria-pressed=${s.look===n.id}>
          <${A} look=${n.id} size=${48} /><small>${n.name}</small></button>`)}</div>
      </${g}>
      <${g} header="Background">
        <div class="bot-looks">${W.map(n=>i`<button class="bot-bgopt ${s.bg===n.id?"on":""}" onClick=${()=>u({bg:n.id})} aria-pressed=${s.bg===n.id}>
          <span style=${`background:linear-gradient(${n.top}, ${n.bottom})`}></span><small>${n.name}</small></button>`)}</div>
      </${g}>

      <${g} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${We.map(n=>i`<button key=${n.id} class="chip big ${s.preset===n.id?"on":""}" style="--c:#3B9BFF"
          onClick=${()=>u({preset:s.preset===n.id?"":n.id,style:s.preset===n.id?{...G}:{...n.style}})}>${n.l}</button>`)}</div>
      </${g}>

      <${g} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${Ve.map(n=>{let a=r[n.k];return i`<div class="coach-slider" key=${n.k}>
            <div class="coach-ends"><span class=${a<2?"on":""}>${n.a}</span><span class=${a>2?"on":""}>${n.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${a} aria-label=${`${n.a} to ${n.b}`} style=${`--c:#3B9BFF;--p:${a*25}%`}
              onInput=${c=>{let h=+c.target.value;h!==a&&(v(4),f($=>{$.bot.style={...G,...$.bot.style,[n.k]:h},$.bot.preset=""}))}} />
          </div>`})}
          <div class="coach-example"><${A} look=${s.look} size=${26} /><p>${Qe(r)}</p></div>
        </div>
      </${g}>

      <${g} header="Focus on" footer=${`${s.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Ue.map(n=>{let a=(s.focus||[]).includes(n.id);return i`<button key=${n.id} class="chip big ${a?"on":""}" style="--c:#30D158"
          onClick=${()=>{v(),f(c=>{let h=c.bot.focus||[];c.bot.focus=a?h.filter($=>$!==n.id):[...h,n.id]})}}>${n.l}</button>`})}</div>
      </${g}>

      <${g} header=${`Things ${s.name} remembers`} footer=${`${s.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(s.memory||[]).map(n=>i`<div class="row coach-mem" key=${n.id}><span class="row-main"><span class="row-title">${n.text}</span></span>
          <button class="icon-btn muted" aria-label=${`Forget “${n.text}”`} onClick=${()=>{v(),f(a=>{a.bot.memory=(a.bot.memory||[]).filter(c=>c.id!==n.id)})}}>${m.trash()}</button></div>`)}
        ${(s.memory||[]).length<12&&i`<form class="row coach-add" onSubmit=${n=>{n.preventDefault(),b()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${d} onInput=${n=>l(n.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!d.trim()}>Add</button></form>`}
      </${g}>
      <${g} header="Personal" footer=${`${s.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${L} icon=${m.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${de} on=${s.useData} onChange=${n=>u({useData:n})} label="Use my Renuvia data" /></${L}>
      </${g}>
      <${g}>
        <${L} icon=${m.trash()} danger title="Clear chat" onClick=${()=>ue({title:"Clear chat?",text:`This deletes your messages with ${s.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{f(n=>{n.bot.chat=[]}),C("Chat cleared")}})} />
      </${g}>
    </div>`}var Ce=o=>{let t=Re(o);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function Je(){let[o,t]=k(!0);return w(()=>{let e=0,d=()=>{e=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{e||(e=requestAnimationFrame(d))};window.addEventListener("scroll",l,{passive:!0});let s=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(s),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),e&&cancelAnimationFrame(e)}},[]),o}function Ze(){let[o,t]=k(0);return w(()=>{let e=window.visualViewport;if(!e)return;let d=()=>t(Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop)));return e.addEventListener("resize",d),e.addEventListener("scroll",d),()=>{e.removeEventListener("resize",d),e.removeEventListener("scroll",d)}},[]),w(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var et=o=>o?"Thinking…":navigator.onLine?"Progress over Perfection":"Offline",tt=[{open:()=>ge(),t:"I’m craving",sub:"Ride it out together",icon:()=>m.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>m.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>m.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>i`<${Ge} />`,c:"#A26BFF"}];function ot({s:o,name:t,onAsk:e}){let d=ie()?.user?.firstName,l=[...o.quits].sort((n,a)=>T(a)-T(n))[0],s=l?Math.floor(T(l)/F):null,r=!!o.checkins[S()]?.mood,u=Z(new Date).getTime(),b=(o.fitness?.workouts||[]).filter(n=>n.end&&new Date(n.end).getTime()>=u).length;return i`<div class="bot-welcome">
    <h2>Hi${d?` ${d}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&i`<div><b>${s}</b><small>${s===1?"day":"days"} ${l.label} free</small></div>`}
      <div><b class=${r?"ok":""}>${r?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${b}</b><small>${b===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${tt.map(n=>i`<button class="bot-start" style=${`--c:${n.c}`} onClick=${()=>n.open?n.open():e(n.q)}>
      <span class="bs-ic">${n.icon()}</span><b>${n.t}</b><small>${n.sub}</small></button>`)}</div>
  </div>`}function ut({s:o}){let t=o.bot,[e,d]=k({thinking:E,error:"",left:null}),[l,s]=k(""),r=Ze(),u=D(null),b=D(null),n=P(o.profile),a=t.blocked||n!=null&&n<18,c=t.chat.length,h=p=>d(y=>({...y,...p})),$=D(!0);I(()=>{c&&$.current?requestAnimationFrame(()=>u.current?.scrollIntoView({block:"end"})):c&&u.current?.scrollIntoView({block:"end",behavior:"smooth"}),$.current=!1},[c,e.thinking]),I(()=>{e.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[e.live]),I(()=>{c&&u.current?.scrollIntoView({block:"end"});let p=b.current;if(!p||document.activeElement!==p)return;let y=()=>{if(document.activeElement===p){let _=p.selectionStart,Te=p.selectionEnd;p.setSelectionRange(_,Te)}},N=requestAnimationFrame(y),H=setTimeout(y,320);return()=>{cancelAnimationFrame(N),clearTimeout(H)}},[r]);let B=p=>qe(p,h),U=()=>{let p=l;s(""),b.current&&(b.current.style.height=""),B(p)},Ae=p=>{E||(h({thinking:!0,error:""}),E=!0,ye(p,h))},q=et(e.thinking),Q=Je(),M=t.chat[t.chat.length-1],O=!e.thinking&&!a&&t.agreedAt&&M?.role==="bot"&&M.sug?.length?M.sug:[],Ee=i`<header class="bot-head">
    <button class="bot-gear" onClick=${me} aria-label=${`Customise ${t.name}`}>${m.sliders()}</button>
    <span class="bot-aura float ${e.thinking?"busy":""}" role="button" tabindex="0" aria-label=${`${t.name}: your coach settings`} onClick=${()=>{v(),me()}}><${A} look=${t.look} size=${64} thinking=${e.thinking} alive /></span>
    <div class="bot-who island ${e.thinking?"busy":""}" key=${q}>
      <div class="bot-name">${t.name}</div>
      <div class="bot-status ${e.thinking?"busy":q==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${q}</div>
    </div>
  </header>`,R;if(a)R=i`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt){let p=t.chat[t.chat.length-1]?.id;R=i`<div class="bot-chat">
      ${!c&&i`<${ot} s=${o} name=${t.name} onAsk=${B} />`}
      ${t.chat.map(y=>i`<${ze} key=${y.id} s=${o} m=${y} look=${t.look} onRetry=${Ae} last=${y.id===p&&!e.thinking} onSuggest=${B} />`)}
      ${e.thinking&&i`<div class="bot-msg bot"><${A} look=${t.look} size=${30} thinking /><div class="bot-col">${e.live?i`<div class="bot-text live" aria-live="polite"><${xe} text=${e.live} /></div>`:i`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${e.error&&i`<p class="bot-err">${e.error}</p>`}
      ${e.left!=null&&e.left<=10&&i`<p class="bot-note">${e.left} ${e.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end ${O.length?"with-sugs":""}"></div>
    </div>`}else{let p=(y,N,H,_)=>i`<div class="bot-point"><span class="bp-ic" style=${`--c:${N}`}>${y}</span><div><b>${H}</b><small>${_}</small></div></div>`;R=i`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${p(m.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${p(m.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${p(m.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{v(10),f(y=>{y.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let De=!a&&!!t.agreedAt;return i`<div class="bot-page">
    <div class="bot-bg" style=${Ce(t.bg)} aria-hidden="true"></div>
    ${Ee}
    ${R}
    ${De&&i`<form class="bot-compose" style=${r?`bottom:${r}px`:""} onSubmit=${p=>{p.preventDefault(),U()}}>
      ${O.length>0&&i`<div class=${`bot-sugs dock ${Q?"":"away"}`} key=${M.id} aria-hidden=${!Q}>${O.map(p=>i`<button type="button" class="bot-sug" onClick=${()=>B(p)}>${p}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${b} rows="1" maxlength=${ve} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${p=>{s(p.target.value),p.target.style.height="",p.target.style.height=Math.min(120,p.target.scrollHeight)+"px"}}
          onKeyDown=${p=>{p.key==="Enter"&&!p.shiftKey&&!("ontouchstart"in window)&&(p.preventDefault(),U())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!l.trim()||e.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{A as a,Ce as b,ut as c};
