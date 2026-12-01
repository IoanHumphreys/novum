import{b as ut,d as bt}from"./c-WS5OUI4P.js";import{m as dt}from"./c-NVQREL4S.js";import{c as at,g as it}from"./c-LJP6AXIJ.js";import{Ba as y,Da as $,H as S,Ha as rt,Ka as lt,L as Q,N as J,Na as ct,O as Z,Oa as v,P as tt,Pa as L,Q as E,Qa as P,S as K,T as et,Ua as F,W as g,b as k,ba as D,c as w,d as I,e as A,f as i,ka as ot,la as st,pa as j,v as X,ya as nt}from"./c-MRJ3ZIKL.js";var $t=()=>import("./c-BJQBNLWJ.js").then(o=>o.openCravingMode()).catch(()=>F("Couldn’t open craving mode. Check your connection.")),mt=80,Dt=20,ft=1500,V=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],Y=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Bt=o=>V.find(e=>e.id===o)||V[0],Tt=o=>Y.find(e=>e.id===o)||Y[0],Mt=["❤️","👍","😂","🙌","🔥","🤔"];function B({look:o,size:e=72,thinking:t=!1,alive:r=!1}){let a=Bt(o);return i`<span class="bot-av ${t?"thinking":""} ${r?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${e}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var x=864e5;function Rt(o,e=Date.now()){let t=[],r=j(o.profile);r&&t.push(`Age: ${r}`);for(let n of o.quits){let c=Math.floor(D(n,e)/x),b=Math.floor(st(n,e)/x),m=ot(n,e);t.push(`Quitting ${n.label}: ${c} days free now (best run ${b} days, ${n.resets?.length||0} restarts)${m>=1?`, about ${tt(m,0)} saved`:""}`)}o.quits.length||t.push("Not quitting anything in Renuvia (here for fitness and habits).");let a=o.cravings.filter(n=>e-n.t<7*x);if(a.length){let n={};a.forEach(b=>(b.triggers||[]).forEach(m=>{n[m]=(n[m]||0)+1}));let c=Object.entries(n).sort((b,m)=>m[1]-b[1]).slice(0,3).map(([b])=>b);t.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(b=>b.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let l=[...Array(7)].map((n,c)=>S(new Date(e-c*x))).map(n=>o.checkins[n]).filter(n=>n?.mood);if(l.length){let n=l.map(b=>X[b.mood-1]?.l).filter(Boolean),c=l.map(b=>b.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${l.length}; moods (newest first): ${n.join(", ")}${c.length?`; average sleep ${(c.reduce((b,m)=>b+m,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[S(new Date(e))]?.mood||t.push("Hasn’t checked in today yet.")}let u=(o.fitness?.workouts||[]).filter(n=>n.end&&e-new Date(n.end).getTime()<28*x);if(u.length){let n=u.reduce((b,m)=>new Date(b.end)>new Date(m.end)?b:m),c=Math.floor((e-new Date(n.end).getTime())/x);t.push(`Workouts in the last 4 weeks: ${u.length}; last one "${n.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&t.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(n=>n.name).join(", ")}`);let h=(o.goals||[]).filter(n=>!nt(n,o)).slice(0,5);h.length&&t.push(`Goals: ${h.map(n=>n.name).join("; ")}`),o.reasons?.length&&t.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(n=>typeof n=="string"?n:n.text).filter(Boolean).join("; ")}`);let p=(o.events||[]).filter(n=>!n.outcome&&n.date>=S(new Date(e))).slice(0,2);return p.length&&t.push(`Tough days coming up: ${p.map(n=>`${n.title} on ${Z(n.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var C=!1;async function It(o,e){let t=o.trim().slice(0,ft);if(!t||C)return;C=!0,e({thinking:!0,error:""});let r=E();g(a=>{a.bot.chat.push({id:r,role:"me",text:t,t:Date.now()}),a.bot.chat=a.bot.chat.slice(-mt)}),await gt(r,e)}async function gt(o,e){let t=K(),r=t.bot.chat.findIndex(s=>s.id===o),a=t.bot.chat.slice(0,r+1).filter(s=>!s.failed||s.id===o).slice(-Dt).map(s=>({role:s.role,text:s.text}));try{let s="",l=null,u=null;if(await it("/bot/stream",{messages:a,context:t.bot.useData?Rt(t):"",botName:t.bot.name,library:await Lt()},h=>{h.t==="d"?(s+=h.x,e({live:s})):h.t==="reset"?(s="",e({live:s})):h.t==="done"?l=h:h.t==="error"&&(u=new Error(h.error))}),!l)throw u||new Error(`${t.bot.name} couldn’t answer that. Try again.`);g(h=>{let p=h.bot.chat.find(n=>n.id===o);p&&(delete p.failed,l.reaction&&(p.react=l.reaction)),h.bot.chat.push({id:E(),role:"bot",text:l.reply,t:Date.now(),...l.help&&l.help!=="none"?{help:l.help}:{},...l.suggestions?.length?{sug:l.suggestions}:{},...l.actions?.length?{acts:l.actions}:{}}),h.bot.chat=h.bot.chat.slice(-mt)}),l.reaction&&y(10),e({thinking:!1,live:"",error:"",left:l.left})}catch(s){s.data?.tooYoung&&g(l=>{l.bot.blocked=!0}),g(l=>{let u=l.bot.chat.find(h=>h.id===o);u&&(u.failed=!0)}),e({thinking:!1,live:"",error:s.message})}finally{C=!1}}var ht="",vt=()=>import("./c-TPS7NS4Q.js"),kt=o=>import("./c-HXLMZYYV.js").then(e=>e.startWorkout(o)),Lt=async()=>ht||(ht=(await vt()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),yt=(o,e,t={})=>g(r=>{let a=r.bot.chat.find(s=>s.id===o)?.acts?.[e];a&&Object.assign(a,{done:!0},t)}),wt=(o,e)=>o.fitness.routines.find(t=>t.name.trim().toLowerCase()===String(e).trim().toLowerCase()),pt={craving_mode:{icon:()=>$.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>i`<${_t} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>$.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>$.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>$.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>$.calendar(),c:"#5E5CE6",label:"Plan for it"}};function qt(o,e,t,r){if(y(10),t.type==="craving_mode")$t();else if(t.type==="breathe")bt();else if(t.type==="check_in")location.hash="#checkin";else if(t.type==="start_routine"){let a=wt(o,t.name);a?kt(a):F("That routine isn’t saved any more")}else if(t.type==="plan_ahead")ut({title:t.name,emoji:"📅",date:t.date&&t.date>=S()?t.date:S(Q(new Date,1)),trigger:"",plan:t.note||""});else if(t.type==="log_craving"){let a=o.cravings.filter(s=>s.beaten).length+1;g(s=>s.cravings.push({id:E(),t:Date.now(),quitIds:s.quits.map(l=>l.id),triggers:[],beaten:!0,secs:0})),yt(e.id,r),F(`Craving beaten. That’s ${a} 🛡️`)}}function Nt({s:o,m:e}){let t=(e.acts||[]).map((s,l)=>({a:s,i:l})),r=t.filter(({a:s})=>s.type!=="save_routine"&&pt[s.type]&&(s.type!=="start_routine"||wt(o,s.name))),a=t.filter(({a:s})=>s.type==="save_routine"&&s.exercises?.length);return!r.length&&!a.length?null:i`
    ${a.map(({a:s,i:l})=>i`<${Ht} key=${l} s=${o} m=${e} a=${s} i=${l} />`)}
    ${r.length>0&&i`<div class="bot-btns">${r.map(({a:s,i:l})=>{let u=pt[s.type];return i`<button key=${l} class="bot-btn ${s.done?"done":""}" style=${`--c:${u.c}`} disabled=${s.done} onClick=${()=>qt(o,e,s,l)}>
        <span class="bb-ic">${s.done?$.check():u.icon()}</span>${s.done?u.done||"Done":s.label||u.label}</button>`})}</div>`}`}var Ot=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ht({s:o,m:e,a:t,i:r}){let[a,s]=k(null);w(()=>{vt().then(s).catch(()=>{})},[]);let l=c=>a?a.exById(c,o).n:"…",u=t.rid&&o.fitness.routines.find(c=>c.id===t.rid),h=t.exercises.reduce((c,b)=>c+b.sets,0),p=()=>u||{name:t.name,ex:t.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},n=()=>{y(15);let c=E();g(b=>{b.fitness.routines.push({id:c,name:t.name,ex:t.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),yt(e.id,r,{rid:c}),F("Saved to your routines in Fitness")};return i`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${$.dumbbell()}</span>
      <div><b>${t.name}</b><small>${t.exercises.length} ${t.exercises.length===1?"exercise":"exercises"} · ${h} sets</small></div></div>
    <ol class="bwo-list">${t.exercises.map((c,b)=>i`<li key=${b}><span class="bwo-n">${b+1}</span><span class="bwo-name">${l(c.id)}</span><span class="bwo-sets">${c.sets} × ${Ot(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${u?i`<span class="bwo-saved">${$.check()} Saved</span>`:i`<button class="bwo-save" onClick=${n}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{y(12),kt(p())}}>Start now</button>
    </div>
  </div>`}var _t=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,z=o=>`tel:${o.replace(/\s/g,"")}`;function Kt({kind:o}){return o==="crisis"?i`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?i`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${z("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:i`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var G=o=>o.split(/\*\*(.+?)\*\*/g).map((e,t)=>t%2?i`<b>${e}</b>`:e);function St({text:o}){let e=[],t=null;for(let r of String(o).split(`
`)){let a=r.trim(),s=a.match(/^[-•*]\s+(.+)/),l=a.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||l){let u=s?"ul":"ol";(!t||t.type!==u)&&(t={type:u,items:[]},e.push(t)),t.items.push(s?s[1]:l[2])}else t=null,a&&e.push({type:"p",text:a})}return e.map(r=>r.type==="p"?i`<p>${G(r.text)}</p>`:r.type==="ul"?i`<ul class="rt-ul">${r.items.map(a=>i`<li><i class="rt-dot"></i><span>${G(a)}</span></li>`)}</ul>`:i`<ol class="rt-ol">${r.items.map((a,s)=>i`<li><span class="rt-n">${s+1}</span><span>${G(a)}</span></li>`)}</ol>`)}function jt({s:o,m:e,onRetry:t,look:r,last:a,onSuggest:s}){let[l,u]=k(!1),h=A(null);w(()=>{if(!l)return;let n=c=>{h.current?.contains(c.target)||u(!1)};return document.addEventListener("pointerdown",n,!0),()=>document.removeEventListener("pointerdown",n,!0)},[l]);let p=n=>{y(8),g(c=>{let b=c.bot.chat.find(m=>m.id===e.id);b&&(b.react=b.react===n?void 0:n)}),u(!1)};return e.role==="me"?i`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
          ${e.react&&i`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
        </div>
        ${e.failed&&i`<button class="bot-retry" onClick=${()=>t(e.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:i`<div class="bot-msg bot">
    <${B} look=${r} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${St} text=${e.text} /></div>
      ${e.help&&i`<${Kt} kind=${e.help} />`}
      ${e.acts?.length>0&&i`<${Nt} s=${o} m=${e} />`}
      <div class="bot-acts" ref=${h}>
        ${e.react&&!l&&i`<button class="bot-mine" onClick=${()=>u(!0)} aria-label=${`Your reaction ${e.react}. Change it`}>${e.react}</button>`}
        ${l?i`<div class="bot-pick" role="group" aria-label="React">${Mt.map(n=>i`<button class=${e.react===n?"on":""} onClick=${()=>p(n)} aria-label=${`React ${n}`}>${n}</button>`)}</div>`:!e.react&&i`<button class="bot-react-btn" onClick=${()=>u(!0)} aria-label="Add a reaction"><${Pt} /> React</button>`}
      </div>
    </div>
  </div>`}var Pt=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,zt=()=>i`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function Gt(){rt(o=>i`<${Vt} close=${o} />`,{tall:!0})}function Vt({close:o}){let[e,t]=k(K());w(()=>et(t),[]);let r=e.bot,a=s=>{y(6),g(l=>Object.assign(l.bot,s))};return i`<${lt} title=${`Customise ${r.name}`} right=${i`<button class="link" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${xt(r.bg)}><${B} look=${r.look} size=${84} /><b>${r.name}</b></div>
      <div class="card bot-name-card"><${P} label="Name"><input maxlength="20" autocapitalize="words" value=${r.name}
        onChange=${s=>a({name:s.target.value.trim().slice(0,20)||"Nova"})} /></${P}></div>
      <${v} header="Look">
        <div class="bot-looks">${V.map(s=>i`<button class="bot-look ${r.look===s.id?"on":""}" onClick=${()=>a({look:s.id})} aria-pressed=${r.look===s.id}>
          <${B} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Background">
        <div class="bot-looks">${Y.map(s=>i`<button class="bot-bgopt ${r.bg===s.id?"on":""}" onClick=${()=>a({bg:s.id})} aria-pressed=${r.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Personal" footer=${`${r.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${L} icon=${$.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${ct} on=${r.useData} onChange=${s=>a({useData:s})} label="Use my Renuvia data" /></${L}>
      </${v}>
      <${v}>
        <${L} icon=${$.trash()} danger title="Clear chat" onClick=${()=>dt({title:"Clear chat?",text:`This deletes your messages with ${r.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{g(s=>{s.bot.chat=[]}),F("Chat cleared")}})} />
      </${v}>
    </div>`}var xt=o=>{let e=Tt(o);return`background:radial-gradient(120% 70% at 50% 0%, ${e.top}, ${e.bottom} 75%)`};function Yt(){let[o,e]=k(!0);return w(()=>{let t=0,r=()=>{t=0,e(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},a=()=>{t||(t=requestAnimationFrame(r))};window.addEventListener("scroll",a,{passive:!0});let s=setTimeout(a,120);return window.addEventListener("resize",a),()=>{clearTimeout(s),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),t&&cancelAnimationFrame(t)}},[]),o}function Wt(){let[o,e]=k(0);return w(()=>{let t=window.visualViewport;if(!t)return;let r=()=>e(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",r),t.addEventListener("scroll",r),()=>{t.removeEventListener("resize",r),t.removeEventListener("scroll",r)}},[]),w(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var Ut=o=>o?"Thinking…":navigator.onLine?"Progress over Perfection":"Offline",Xt=[{open:()=>$t(),t:"I’m craving",sub:"Ride it out together",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>i`<${zt} />`,c:"#A26BFF"}];function Qt({s:o,name:e,onAsk:t}){let r=at()?.user?.firstName,a=[...o.quits].sort((p,n)=>D(n)-D(p))[0],s=a?Math.floor(D(a)/x):null,l=!!o.checkins[S()]?.mood,u=J(new Date).getTime(),h=(o.fitness?.workouts||[]).filter(p=>p.end&&new Date(p.end).getTime()>=u).length;return i`<div class="bot-welcome">
    <h2>Hi${r?` ${r}`:""}</h2>
    <p>I’m ${e}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${a&&i`<div><b>${s}</b><small>${s===1?"day":"days"} ${a.label} free</small></div>`}
      <div><b class=${l?"ok":""}>${l?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${h}</b><small>${h===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Xt.map(p=>i`<button class="bot-start" style=${`--c:${p.c}`} onClick=${()=>p.open?p.open():t(p.q)}>
      <span class="bs-ic">${p.icon()}</span><b>${p.t}</b><small>${p.sub}</small></button>`)}</div>
  </div>`}function ie({s:o}){let e=o.bot,[t,r]=k({thinking:C,error:"",left:null}),[a,s]=k(""),l=Wt(),u=A(null),h=A(null),p=j(o.profile),n=e.blocked||p!=null&&p<18,c=e.chat.length,b=d=>r(f=>({...f,...d})),m=A(!0);I(()=>{c&&m.current?requestAnimationFrame(()=>u.current?.scrollIntoView({block:"end"})):c&&u.current?.scrollIntoView({block:"end",behavior:"smooth"}),m.current=!1},[c,t.thinking]),I(()=>{t.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[t.live]),I(()=>{c&&u.current?.scrollIntoView({block:"end"});let d=h.current;if(!d||document.activeElement!==d)return;let f=()=>{if(document.activeElement===d){let _=d.selectionStart,Et=d.selectionEnd;d.setSelectionRange(_,Et)}},O=requestAnimationFrame(f),H=setTimeout(f,320);return()=>{cancelAnimationFrame(O),clearTimeout(H)}},[l]);let T=d=>It(d,b),W=()=>{let d=a;s(""),h.current&&(h.current.style.height=""),T(d)},Ft=d=>{C||(b({thinking:!0,error:""}),C=!0,gt(d,b))},q=Ut(t.thinking),U=Yt(),M=e.chat[e.chat.length-1],N=!t.thinking&&!n&&e.agreedAt&&M?.role==="bot"&&M.sug?.length?M.sug:[],Ct=i`<header class="bot-head">
    <button class="bot-gear" onClick=${Gt} aria-label=${`Customise ${e.name}`}>${$.sliders()}</button>
    <span class="bot-aura float ${t.thinking?"busy":""}"><${B} look=${e.look} size=${64} thinking=${t.thinking} alive /></span>
    <div class="bot-who island ${t.thinking?"busy":""}" key=${q}>
      <div class="bot-name">${e.name}</div>
      <div class="bot-status ${t.thinking?"busy":q==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${q}</div>
    </div>
  </header>`,R;if(n)R=i`<div class="bot-intro"><h2>${e.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(e.agreedAt){let d=e.chat[e.chat.length-1]?.id;R=i`<div class="bot-chat">
      ${!c&&i`<${Qt} s=${o} name=${e.name} onAsk=${T} />`}
      ${e.chat.map(f=>i`<${jt} key=${f.id} s=${o} m=${f} look=${e.look} onRetry=${Ft} last=${f.id===d&&!t.thinking} onSuggest=${T} />`)}
      ${t.thinking&&i`<div class="bot-msg bot"><${B} look=${e.look} size=${30} thinking /><div class="bot-col">${t.live?i`<div class="bot-text live" aria-live="polite"><${St} text=${t.live} /></div>`:i`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${t.error&&i`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&i`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end ${N.length?"with-sugs":""}"></div>
    </div>`}else{let d=(f,O,H,_)=>i`<div class="bot-point"><span class="bp-ic" style=${`--c:${O}`}>${f}</span><div><b>${H}</b><small>${_}</small></div></div>`;R=i`<div class="bot-intro">
      <h2>Meet ${e.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${e.name} knows your Renuvia progress, so answers fit you.</p>
      ${d($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${d($.check(),"#3B9BFF","Honest when unsure",`If ${e.name} isn’t certain, it says so and points you to the right people.`)}
      ${d($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{y(10),g(f=>{f.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let At=!n&&!!e.agreedAt;return i`<div class="bot-page">
    <div class="bot-bg" style=${xt(e.bg)} aria-hidden="true"></div>
    ${Ct}
    ${R}
    ${At&&i`<form class="bot-compose" style=${l?`bottom:${l}px`:""} onSubmit=${d=>{d.preventDefault(),W()}}>
      ${N.length>0&&i`<div class=${`bot-sugs dock ${U?"":"away"}`} key=${M.id} aria-hidden=${!U}>${N.map(d=>i`<button type="button" class="bot-sug" onClick=${()=>T(d)}>${d}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${h} rows="1" maxlength=${ft} placeholder=${`Talk to ${e.name}`} value=${a} aria-label=${`Talk to ${e.name}`}
          onInput=${d=>{s(d.target.value),d.target.style.height="",d.target.style.height=Math.min(120,d.target.scrollHeight)+"px"}}
          onKeyDown=${d=>{d.key==="Enter"&&!d.shiftKey&&!("ontouchstart"in window)&&(d.preventDefault(),W())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!a.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{B as a,xt as b,ie as c};
