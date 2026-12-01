import{b as ut,e as bt}from"./c-OI4ULWRX.js";import{n as dt}from"./c-YTNWWML2.js";import{c as at,g as it}from"./c-SJ7VJMHM.js";import{Ba as k,Da as $,H as w,Ha as lt,Ka as rt,L as Q,N as J,Na as ct,O as Z,Oa as v,P as tt,Pa as R,Q as A,Qa as j,S as _,T as et,Ua as F,W as g,b as y,ba as E,c as x,d as N,e as I,f as a,ka as ot,la as st,pa as K,v as X,ya as nt}from"./c-FEBJF6YK.js";var $t=()=>import("./c-33ZTUEMU.js").then(o=>o.openCravingMode()).catch(()=>F("Couldn’t open craving mode. Check your connection.")),mt=80,Dt=20,ft=1500,G=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],V=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Bt=o=>G.find(e=>e.id===o)||G[0],Tt=o=>V.find(e=>e.id===o)||V[0],Mt=["❤️","👍","😂","🙌","🔥","🤔"];function D({look:o,size:e=72,thinking:t=!1,alive:i=!1}){let n=Bt(o);return a`<span class="bot-av ${t?"thinking":""} ${i?"alive":""}" style=${`--a:${n.a};--b:${n.b};--c:${n.c};--size:${e}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var S=864e5;function Nt(o,e=Date.now()){let t=[],i=K(o.profile);i&&t.push(`Age: ${i}`);for(let l of o.quits){let c=Math.floor(E(l,e)/S),h=Math.floor(st(l,e)/S),m=ot(l,e);t.push(`Quitting ${l.label}: ${c} days free now (best run ${h} days, ${l.resets?.length||0} restarts)${m>=1?`, about ${tt(m,0)} saved`:""}`)}o.quits.length||t.push("Not quitting anything in Novum (here for fitness and habits).");let n=o.cravings.filter(l=>e-l.t<7*S);if(n.length){let l={};n.forEach(h=>(h.triggers||[]).forEach(m=>{l[m]=(l[m]||0)+1}));let c=Object.entries(l).sort((h,m)=>m[1]-h[1]).slice(0,3).map(([h])=>h);t.push(`Cravings in the last 7 days: ${n.length}, ${n.filter(h=>h.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let r=[...Array(7)].map((l,c)=>w(new Date(e-c*S))).map(l=>o.checkins[l]).filter(l=>l?.mood);if(r.length){let l=r.map(h=>X[h.mood-1]?.l).filter(Boolean),c=r.map(h=>h.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${r.length}; moods (newest first): ${l.join(", ")}${c.length?`; average sleep ${(c.reduce((h,m)=>h+m,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[w(new Date(e))]?.mood||t.push("Hasn’t checked in today yet.")}let u=(o.fitness?.workouts||[]).filter(l=>l.end&&e-new Date(l.end).getTime()<28*S);if(u.length){let l=u.reduce((h,m)=>new Date(h.end)>new Date(m.end)?h:m),c=Math.floor((e-new Date(l.end).getTime())/S);t.push(`Workouts in the last 4 weeks: ${u.length}; last one "${l.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&t.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(l=>l.name).join(", ")}`);let p=(o.goals||[]).filter(l=>!nt(l,o)).slice(0,5);p.length&&t.push(`Goals: ${p.map(l=>l.name).join("; ")}`),o.reasons?.length&&t.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(l=>typeof l=="string"?l:l.text).filter(Boolean).join("; ")}`);let b=(o.events||[]).filter(l=>!l.outcome&&l.date>=w(new Date(e))).slice(0,2);return b.length&&t.push(`Tough days coming up: ${b.map(l=>`${l.title} on ${Z(l.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var C=!1;async function It(o,e){let t=o.trim().slice(0,ft);if(!t||C)return;C=!0,e({thinking:!0,error:""});let i=A();g(n=>{n.bot.chat.push({id:i,role:"me",text:t,t:Date.now()}),n.bot.chat=n.bot.chat.slice(-mt)}),await gt(i,e)}async function gt(o,e){let t=_(),i=t.bot.chat.findIndex(s=>s.id===o),n=t.bot.chat.slice(0,i+1).filter(s=>!s.failed||s.id===o).slice(-Dt).map(s=>({role:s.role,text:s.text}));try{let s="",r=null,u=null;if(await it("/bot/stream",{messages:n,context:t.bot.useData?Nt(t):"",botName:t.bot.name,library:await Rt()},p=>{p.t==="d"?(s+=p.x,e({live:s})):p.t==="reset"?(s="",e({live:s})):p.t==="done"?r=p:p.t==="error"&&(u=new Error(p.error))}),!r)throw u||new Error(`${t.bot.name} couldn’t answer that. Try again.`);g(p=>{let b=p.bot.chat.find(l=>l.id===o);b&&(delete b.failed,r.reaction&&(b.react=r.reaction)),p.bot.chat.push({id:A(),role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{}}),p.bot.chat=p.bot.chat.slice(-mt)}),r.reaction&&k(10),e({thinking:!1,live:"",error:"",left:r.left})}catch(s){s.data?.tooYoung&&g(r=>{r.bot.blocked=!0}),g(r=>{let u=r.bot.chat.find(p=>p.id===o);u&&(u.failed=!0)}),e({thinking:!1,live:"",error:s.message})}finally{C=!1}}var ht="",vt=()=>import("./c-TPS7NS4Q.js"),yt=o=>import("./c-WZHVIYSV.js").then(e=>e.startWorkout(o)),Rt=async()=>ht||(ht=(await vt()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),kt=(o,e,t={})=>g(i=>{let n=i.bot.chat.find(s=>s.id===o)?.acts?.[e];n&&Object.assign(n,{done:!0},t)}),wt=(o,e)=>o.fitness.routines.find(t=>t.name.trim().toLowerCase()===String(e).trim().toLowerCase()),pt={craving_mode:{icon:()=>$.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>a`<${_t} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>$.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>$.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>$.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>$.calendar(),c:"#5E5CE6",label:"Plan for it"}};function qt(o,e,t,i){if(k(10),t.type==="craving_mode")$t();else if(t.type==="breathe")bt();else if(t.type==="check_in")location.hash="#checkin";else if(t.type==="start_routine"){let n=wt(o,t.name);n?yt(n):F("That routine isn’t saved any more")}else if(t.type==="plan_ahead")ut({title:t.name,emoji:"📅",date:t.date&&t.date>=w()?t.date:w(Q(new Date,1)),trigger:"",plan:t.note||""});else if(t.type==="log_craving"){let n=o.cravings.filter(s=>s.beaten).length+1;g(s=>s.cravings.push({id:A(),t:Date.now(),quitIds:s.quits.map(r=>r.id),triggers:[],beaten:!0,secs:0})),kt(e.id,i),F(`Craving beaten. That’s ${n} 🛡️`)}}function Lt({s:o,m:e}){let t=(e.acts||[]).map((s,r)=>({a:s,i:r})),i=t.filter(({a:s})=>s.type!=="save_routine"&&pt[s.type]&&(s.type!=="start_routine"||wt(o,s.name))),n=t.filter(({a:s})=>s.type==="save_routine"&&s.exercises?.length);return!i.length&&!n.length?null:a`
    ${n.map(({a:s,i:r})=>a`<${Ht} key=${r} s=${o} m=${e} a=${s} i=${r} />`)}
    ${i.length>0&&a`<div class="bot-btns">${i.map(({a:s,i:r})=>{let u=pt[s.type];return a`<button key=${r} class="bot-btn ${s.done?"done":""}" style=${`--c:${u.c}`} disabled=${s.done} onClick=${()=>qt(o,e,s,r)}>
        <span class="bb-ic">${s.done?$.check():u.icon()}</span>${s.done?u.done||"Done":s.label||u.label}</button>`})}</div>`}`}var Ot=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ht({s:o,m:e,a:t,i}){let[n,s]=y(null);x(()=>{vt().then(s).catch(()=>{})},[]);let r=c=>n?n.exById(c,o).n:"…",u=t.rid&&o.fitness.routines.find(c=>c.id===t.rid),p=t.exercises.reduce((c,h)=>c+h.sets,0),b=()=>u||{name:t.name,ex:t.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},l=()=>{k(15);let c=A();g(h=>{h.fitness.routines.push({id:c,name:t.name,ex:t.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),kt(e.id,i,{rid:c}),F("Saved to your routines in Fitness")};return a`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${$.dumbbell()}</span>
      <div><b>${t.name}</b><small>${t.exercises.length} ${t.exercises.length===1?"exercise":"exercises"} · ${p} sets</small></div></div>
    <ol class="bwo-list">${t.exercises.map((c,h)=>a`<li key=${h}><span class="bwo-n">${h+1}</span><span class="bwo-name">${r(c.id)}</span><span class="bwo-sets">${c.sets} × ${Ot(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${u?a`<span class="bwo-saved">${$.check()} Saved</span>`:a`<button class="bwo-save" onClick=${l}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{k(12),yt(b())}}>Start now</button>
    </div>
  </div>`}var _t=()=>a`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,z=o=>`tel:${o.replace(/\s/g,"")}`;function Kt({kind:o}){return o==="crisis"?a`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?a`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${z("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${z("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:a`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var P=o=>o.split(/\*\*(.+?)\*\*/g).map((e,t)=>t%2?a`<b>${e}</b>`:e);function St({text:o}){let e=[],t=null;for(let i of String(o).split(`
`)){let n=i.trim(),s=n.match(/^[-•*]\s+(.+)/),r=n.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||r){let u=s?"ul":"ol";(!t||t.type!==u)&&(t={type:u,items:[]},e.push(t)),t.items.push(s?s[1]:r[2])}else t=null,n&&e.push({type:"p",text:n})}return e.map(i=>i.type==="p"?a`<p>${P(i.text)}</p>`:i.type==="ul"?a`<ul class="rt-ul">${i.items.map(n=>a`<li><i class="rt-dot"></i><span>${P(n)}</span></li>`)}</ul>`:a`<ol class="rt-ol">${i.items.map((n,s)=>a`<li><span class="rt-n">${s+1}</span><span>${P(n)}</span></li>`)}</ol>`)}function jt({s:o,m:e,onRetry:t,look:i,last:n,onSuggest:s}){let[r,u]=y(!1),p=b=>{k(8),g(l=>{let c=l.bot.chat.find(h=>h.id===e.id);c&&(c.react=c.react===b?void 0:b)}),u(!1)};return e.role==="me"?a`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
          ${e.react&&a`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
        </div>
        ${e.failed&&a`<button class="bot-retry" onClick=${()=>t(e.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:a`<div class="bot-msg bot">
    <${D} look=${i} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${St} text=${e.text} /></div>
      ${e.help&&a`<${Kt} kind=${e.help} />`}
      ${e.acts?.length>0&&a`<${Lt} s=${o} m=${e} />`}
      <div class="bot-acts">
        ${e.react&&!r&&a`<button class="bot-mine" onClick=${()=>u(!0)} aria-label=${`Your reaction ${e.react}. Change it`}>${e.react}</button>`}
        ${r?a`<div class="bot-pick" role="group" aria-label="React">${Mt.map(b=>a`<button class=${e.react===b?"on":""} onClick=${()=>p(b)} aria-label=${`React ${b}`}>${b}</button>`)}</div>`:!e.react&&a`<button class="bot-react-btn" onClick=${()=>u(!0)} aria-label="Add a reaction"><${zt} /> React</button>`}
      </div>
    </div>
  </div>`}var zt=()=>a`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Pt=()=>a`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function Gt(){lt(o=>a`<${Vt} close=${o} />`,{tall:!0})}function Vt({close:o}){let[e,t]=y(_());x(()=>et(t),[]);let i=e.bot,n=s=>{k(6),g(r=>Object.assign(r.bot,s))};return a`<${rt} title=${`Customise ${i.name}`} right=${a`<button class="link" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${xt(i.bg)}><${D} look=${i.look} size=${84} /><b>${i.name}</b></div>
      <div class="card bot-name-card"><${j} label="Name"><input maxlength="20" autocapitalize="words" value=${i.name}
        onChange=${s=>n({name:s.target.value.trim().slice(0,20)||"Nova"})} /></${j}></div>
      <${v} header="Look">
        <div class="bot-looks">${G.map(s=>a`<button class="bot-look ${i.look===s.id?"on":""}" onClick=${()=>n({look:s.id})} aria-pressed=${i.look===s.id}>
          <${D} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Background">
        <div class="bot-looks">${V.map(s=>a`<button class="bot-bgopt ${i.bg===s.id?"on":""}" onClick=${()=>n({bg:s.id})} aria-pressed=${i.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Personal" footer=${`${i.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${R} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${ct} on=${i.useData} onChange=${s=>n({useData:s})} label="Use my Novum data" /></${R}>
      </${v}>
      <${v}>
        <${R} icon=${$.trash()} danger title="Clear chat" onClick=${()=>dt({title:"Clear chat?",text:`This deletes your messages with ${i.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{g(s=>{s.bot.chat=[]}),F("Chat cleared")}})} />
      </${v}>
    </div>`}var xt=o=>{let e=Tt(o);return`background:radial-gradient(120% 70% at 50% 0%, ${e.top}, ${e.bottom} 75%)`};function Yt(){let[o,e]=y(!0);return x(()=>{let t=0,i=()=>{t=0,e(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},n=()=>{t||(t=requestAnimationFrame(i))};window.addEventListener("scroll",n,{passive:!0});let s=setTimeout(n,120);return window.addEventListener("resize",n),()=>{clearTimeout(s),window.removeEventListener("scroll",n),window.removeEventListener("resize",n),t&&cancelAnimationFrame(t)}},[]),o}function Wt(){let[o,e]=y(0);return x(()=>{let t=window.visualViewport;if(!t)return;let i=()=>e(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",i),t.addEventListener("scroll",i),()=>{t.removeEventListener("resize",i),t.removeEventListener("scroll",i)}},[]),x(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var Ut=o=>o?"Thinking…":navigator.onLine?"Here for you":"Offline",Xt=[{open:()=>$t(),t:"I’m craving",sub:"Ride it out together",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>a`<${Pt} />`,c:"#A26BFF"}];function Qt({s:o,name:e,onAsk:t}){let i=at()?.user?.firstName,n=[...o.quits].sort((b,l)=>E(l)-E(b))[0],s=n?Math.floor(E(n)/S):null,r=!!o.checkins[w()]?.mood,u=J(new Date).getTime(),p=(o.fitness?.workouts||[]).filter(b=>b.end&&new Date(b.end).getTime()>=u).length;return a`<div class="bot-welcome">
    <h2>Hi${i?` ${i}`:""}</h2>
    <p>I’m ${e}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${n&&a`<div><b>${s}</b><small>${s===1?"day":"days"} ${n.label} free</small></div>`}
      <div><b class=${r?"ok":""}>${r?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${p}</b><small>${p===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Xt.map(b=>a`<button class="bot-start" style=${`--c:${b.c}`} onClick=${()=>b.open?b.open():t(b.q)}>
      <span class="bs-ic">${b.icon()}</span><b>${b.t}</b><small>${b.sub}</small></button>`)}</div>
  </div>`}function ie({s:o}){let e=o.bot,[t,i]=y({thinking:C,error:"",left:null}),[n,s]=y(""),r=Wt(),u=I(null),p=I(null),b=K(o.profile),l=e.blocked||b!=null&&b<18,c=e.chat.length,h=d=>i(f=>({...f,...d})),m=I(!0);N(()=>{c&&m.current?requestAnimationFrame(()=>u.current?.scrollIntoView({block:"end"})):c&&u.current?.scrollIntoView({block:"end",behavior:"smooth"}),m.current=!1},[c,t.thinking]),N(()=>{t.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[t.live]),N(()=>{c&&u.current?.scrollIntoView({block:"end"});let d=p.current;if(!d||document.activeElement!==d)return;let f=()=>{if(document.activeElement===d){let H=d.selectionStart,Et=d.selectionEnd;d.setSelectionRange(H,Et)}},L=requestAnimationFrame(f),O=setTimeout(f,320);return()=>{cancelAnimationFrame(L),clearTimeout(O)}},[r]);let B=d=>It(d,h),Y=()=>{let d=n;s(""),p.current&&(p.current.style.height=""),B(d)},Ft=d=>{C||(h({thinking:!0,error:""}),C=!0,gt(d,h))},W=Ut(t.thinking),U=Yt(),T=e.chat[e.chat.length-1],q=!t.thinking&&!l&&e.agreedAt&&T?.role==="bot"&&T.sug?.length?T.sug:[],Ct=a`<header class="bot-head">
    <button class="bot-gear" onClick=${Gt} aria-label=${`Customise ${e.name}`}>${$.sliders()}</button>
    <span class="bot-aura float ${t.thinking?"busy":""}"><${D} look=${e.look} size=${64} thinking=${t.thinking} alive /></span>
    <div class="bot-who">
      <div class="bot-name">${e.name}</div>
      <div class="bot-status ${t.thinking?"busy":W==="Offline"?"off":""}" role="status">${W}</div>
    </div>
  </header>`,M;if(l)M=a`<div class="bot-intro"><h2>${e.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(e.agreedAt){let d=e.chat[e.chat.length-1]?.id;M=a`<div class="bot-chat">
      ${!c&&a`<${Qt} s=${o} name=${e.name} onAsk=${B} />`}
      ${e.chat.map(f=>a`<${jt} key=${f.id} s=${o} m=${f} look=${e.look} onRetry=${Ft} last=${f.id===d&&!t.thinking} onSuggest=${B} />`)}
      ${t.thinking&&a`<div class="bot-msg bot"><${D} look=${e.look} size=${30} thinking /><div class="bot-col">${t.live?a`<div class="bot-text live" aria-live="polite"><${St} text=${t.live} /></div>`:a`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${t.error&&a`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&a`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end ${q.length?"with-sugs":""}"></div>
    </div>`}else{let d=(f,L,O,H)=>a`<div class="bot-point"><span class="bp-ic" style=${`--c:${L}`}>${f}</span><div><b>${O}</b><small>${H}</small></div></div>`;M=a`<div class="bot-intro">
      <h2>Meet ${e.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${e.name} knows your Novum progress, so answers fit you.</p>
      ${d($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${d($.check(),"#3B9BFF","Honest when unsure",`If ${e.name} isn’t certain, it says so and points you to the right people.`)}
      ${d($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{k(10),g(f=>{f.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let At=!l&&!!e.agreedAt;return a`<div class="bot-page">
    <div class="bot-bg" style=${xt(e.bg)} aria-hidden="true"></div>
    ${Ct}
    ${M}
    ${At&&a`<form class="bot-compose" style=${r?`bottom:${r}px`:""} onSubmit=${d=>{d.preventDefault(),Y()}}>
      ${q.length>0&&a`<div class=${`bot-sugs dock ${U?"":"away"}`} key=${T.id} aria-hidden=${!U}>${q.map(d=>a`<button type="button" class="bot-sug" onClick=${()=>B(d)}>${d}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${p} rows="1" maxlength=${ft} placeholder=${`Talk to ${e.name}`} value=${n} aria-label=${`Talk to ${e.name}`}
          onInput=${d=>{s(d.target.value),d.target.style.height="",d.target.style.height=Math.min(120,d.target.scrollHeight)+"px"}}
          onKeyDown=${d=>{d.key==="Enter"&&!d.shiftKey&&!("ontouchstart"in window)&&(d.preventDefault(),Y())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!n.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{D as a,xt as b,ie as c};
