import{b as rt,e as ct}from"./c-OI4ULWRX.js";import{n as lt}from"./c-YTNWWML2.js";import{c as ot,g as st}from"./c-SJ7VJMHM.js";import{Ba as y,Da as $,H as w,Ha as nt,Ka as at,L as W,N as U,Na as it,O as X,Oa as v,P as Q,Pa as N,Q as A,Qa as _,S as H,T as J,Ua as x,W as g,b as k,ba as D,c as F,d as M,e as T,f as n,ka as Z,la as tt,pa as L,v as Y,ya as et}from"./c-FEBJF6YK.js";var bt=()=>import("./c-P4F4HC2E.js").then(o=>o.openCravingMode()).catch(()=>x("Couldn’t open craving mode. Check your connection.")),ht=80,Ft=20,pt=1500,P=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],z=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],At=o=>P.find(e=>e.id===o)||P[0],Dt=o=>z.find(e=>e.id===o)||z[0],Et=["❤️","👍","😂","🙌","🔥","🤔"];function E({look:o,size:e=72,thinking:t=!1,alive:i=!1}){let a=At(o);return n`<span class="bot-av ${t?"thinking":""} ${i?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${e}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var S=864e5;function Bt(o,e=Date.now()){let t=[],i=L(o.profile);i&&t.push(`Age: ${i}`);for(let l of o.quits){let c=Math.floor(D(l,e)/S),b=Math.floor(tt(l,e)/S),m=Z(l,e);t.push(`Quitting ${l.label}: ${c} days free now (best run ${b} days, ${l.resets?.length||0} restarts)${m>=1?`, about ${Q(m,0)} saved`:""}`)}o.quits.length||t.push("Not quitting anything in Novum (here for fitness and habits).");let a=o.cravings.filter(l=>e-l.t<7*S);if(a.length){let l={};a.forEach(b=>(b.triggers||[]).forEach(m=>{l[m]=(l[m]||0)+1}));let c=Object.entries(l).sort((b,m)=>m[1]-b[1]).slice(0,3).map(([b])=>b);t.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(b=>b.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let r=[...Array(7)].map((l,c)=>w(new Date(e-c*S))).map(l=>o.checkins[l]).filter(l=>l?.mood);if(r.length){let l=r.map(b=>Y[b.mood-1]?.l).filter(Boolean),c=r.map(b=>b.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${r.length}; moods (newest first): ${l.join(", ")}${c.length?`; average sleep ${(c.reduce((b,m)=>b+m,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[w(new Date(e))]?.mood||t.push("Hasn’t checked in today yet.")}let u=(o.fitness?.workouts||[]).filter(l=>l.end&&e-new Date(l.end).getTime()<28*S);if(u.length){let l=u.reduce((b,m)=>new Date(b.end)>new Date(m.end)?b:m),c=Math.floor((e-new Date(l.end).getTime())/S);t.push(`Workouts in the last 4 weeks: ${u.length}; last one "${l.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&t.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(l=>l.name).join(", ")}`);let p=(o.goals||[]).filter(l=>!et(l,o)).slice(0,5);p.length&&t.push(`Goals: ${p.map(l=>l.name).join("; ")}`),o.reasons?.length&&t.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(l=>typeof l=="string"?l:l.text).filter(Boolean).join("; ")}`);let d=(o.events||[]).filter(l=>!l.outcome&&l.date>=w(new Date(e))).slice(0,2);return d.length&&t.push(`Tough days coming up: ${d.map(l=>`${l.title} on ${X(l.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var C=!1;async function Mt(o,e){let t=o.trim().slice(0,pt);if(!t||C)return;C=!0,e({thinking:!0,error:""});let i=A();g(a=>{a.bot.chat.push({id:i,role:"me",text:t,t:Date.now()}),a.bot.chat=a.bot.chat.slice(-ht)}),await $t(i,e)}async function $t(o,e){let t=H(),i=t.bot.chat.findIndex(s=>s.id===o),a=t.bot.chat.slice(0,i+1).filter(s=>!s.failed||s.id===o).slice(-Ft).map(s=>({role:s.role,text:s.text}));try{let s="",r=null,u=null;if(await st("/bot/stream",{messages:a,context:t.bot.useData?Bt(t):"",botName:t.bot.name,library:await Tt()},p=>{p.t==="d"?(s+=p.x,e({live:s})):p.t==="reset"?(s="",e({live:s})):p.t==="done"?r=p:p.t==="error"&&(u=new Error(p.error))}),!r)throw u||new Error(`${t.bot.name} couldn’t answer that. Try again.`);g(p=>{let d=p.bot.chat.find(l=>l.id===o);d&&(delete d.failed,r.reaction&&(d.react=r.reaction)),p.bot.chat.push({id:A(),role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{}}),p.bot.chat=p.bot.chat.slice(-ht)}),r.reaction&&y(10),e({thinking:!1,live:"",error:"",left:r.left})}catch(s){s.data?.tooYoung&&g(r=>{r.bot.blocked=!0}),g(r=>{let u=r.bot.chat.find(p=>p.id===o);u&&(u.failed=!0)}),e({thinking:!1,live:"",error:s.message})}finally{C=!1}}var dt="",mt=()=>import("./c-TPS7NS4Q.js"),ft=o=>import("./c-WZHVIYSV.js").then(e=>e.startWorkout(o)),Tt=async()=>dt||(dt=(await mt()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),gt=(o,e,t={})=>g(i=>{let a=i.bot.chat.find(s=>s.id===o)?.acts?.[e];a&&Object.assign(a,{done:!0},t)}),vt=(o,e)=>o.fitness.routines.find(t=>t.name.trim().toLowerCase()===String(e).trim().toLowerCase()),ut={craving_mode:{icon:()=>$.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>n`<${qt} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>$.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>$.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>$.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>$.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Nt(o,e,t,i){if(y(10),t.type==="craving_mode")bt();else if(t.type==="breathe")ct();else if(t.type==="check_in")location.hash="#checkin";else if(t.type==="start_routine"){let a=vt(o,t.name);a?ft(a):x("That routine isn’t saved any more")}else if(t.type==="plan_ahead")rt({title:t.name,emoji:"📅",date:t.date&&t.date>=w()?t.date:w(W(new Date,1)),trigger:"",plan:t.note||""});else if(t.type==="log_craving"){let a=o.cravings.filter(s=>s.beaten).length+1;g(s=>s.cravings.push({id:A(),t:Date.now(),quitIds:s.quits.map(r=>r.id),triggers:[],beaten:!0,secs:0})),gt(e.id,i),x(`Craving beaten. That’s ${a} 🛡️`)}}function It({s:o,m:e}){let t=(e.acts||[]).map((s,r)=>({a:s,i:r})),i=t.filter(({a:s})=>s.type!=="save_routine"&&ut[s.type]&&(s.type!=="start_routine"||vt(o,s.name))),a=t.filter(({a:s})=>s.type==="save_routine"&&s.exercises?.length);return!i.length&&!a.length?null:n`
    ${a.map(({a:s,i:r})=>n`<${Ot} key=${r} s=${o} m=${e} a=${s} i=${r} />`)}
    ${i.length>0&&n`<div class="bot-btns">${i.map(({a:s,i:r})=>{let u=ut[s.type];return n`<button key=${r} class="bot-btn ${s.done?"done":""}" style=${`--c:${u.c}`} disabled=${s.done} onClick=${()=>Nt(o,e,s,r)}>
        <span class="bb-ic">${s.done?$.check():u.icon()}</span>${s.done?u.done||"Done":s.label||u.label}</button>`})}</div>`}`}var Rt=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ot({s:o,m:e,a:t,i}){let[a,s]=k(null);F(()=>{mt().then(s).catch(()=>{})},[]);let r=c=>a?a.exById(c,o).n:"…",u=t.rid&&o.fitness.routines.find(c=>c.id===t.rid),p=t.exercises.reduce((c,b)=>c+b.sets,0),d=()=>u||{name:t.name,ex:t.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},l=()=>{y(15);let c=A();g(b=>{b.fitness.routines.push({id:c,name:t.name,ex:t.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),gt(e.id,i,{rid:c}),x("Saved to your routines in Fitness")};return n`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${$.dumbbell()}</span>
      <div><b>${t.name}</b><small>${t.exercises.length} ${t.exercises.length===1?"exercise":"exercises"} · ${p} sets</small></div></div>
    <ol class="bwo-list">${t.exercises.map((c,b)=>n`<li key=${b}><span class="bwo-n">${b+1}</span><span class="bwo-name">${r(c.id)}</span><span class="bwo-sets">${c.sets} × ${Rt(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${u?n`<span class="bwo-saved">${$.check()} Saved</span>`:n`<button class="bwo-save" onClick=${l}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{y(12),ft(d())}}>Start now</button>
    </div>
  </div>`}var qt=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,K=o=>`tel:${o.replace(/\s/g,"")}`;function Ht({kind:o}){return o==="crisis"?n`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${K("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?n`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${K("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${K("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:n`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var j=o=>o.split(/\*\*(.+?)\*\*/g).map((e,t)=>t%2?n`<b>${e}</b>`:e);function yt({text:o}){let e=[],t=null;for(let i of String(o).split(`
`)){let a=i.trim(),s=a.match(/^[-•*]\s+(.+)/),r=a.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||r){let u=s?"ul":"ol";(!t||t.type!==u)&&(t={type:u,items:[]},e.push(t)),t.items.push(s?s[1]:r[2])}else t=null,a&&e.push({type:"p",text:a})}return e.map(i=>i.type==="p"?n`<p>${j(i.text)}</p>`:i.type==="ul"?n`<ul class="rt-ul">${i.items.map(a=>n`<li><i class="rt-dot"></i><span>${j(a)}</span></li>`)}</ul>`:n`<ol class="rt-ol">${i.items.map((a,s)=>n`<li><span class="rt-n">${s+1}</span><span>${j(a)}</span></li>`)}</ol>`)}function Lt({s:o,m:e,onRetry:t,look:i,last:a,onSuggest:s}){let[r,u]=k(!1),p=d=>{y(8),g(l=>{let c=l.bot.chat.find(b=>b.id===e.id);c&&(c.react=c.react===d?void 0:d)}),u(!1)};return e.role==="me"?n`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
          ${e.react&&n`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
        </div>
        ${e.failed&&n`<button class="bot-retry" onClick=${()=>t(e.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:n`<div class="bot-msg bot">
    <${E} look=${i} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${yt} text=${e.text} /></div>
      ${e.help&&n`<${Ht} kind=${e.help} />`}
      ${e.acts?.length>0&&n`<${It} s=${o} m=${e} />`}
      <div class="bot-acts">
        ${e.react&&!r&&n`<button class="bot-mine" onClick=${()=>u(!0)} aria-label=${`Your reaction ${e.react}. Change it`}>${e.react}</button>`}
        ${r?n`<div class="bot-pick" role="group" aria-label="React">${Et.map(d=>n`<button class=${e.react===d?"on":""} onClick=${()=>p(d)} aria-label=${`React ${d}`}>${d}</button>`)}</div>`:!e.react&&n`<button class="bot-react-btn" onClick=${()=>u(!0)} aria-label="Add a reaction"><${_t} /> React</button>`}
      </div>
      ${a&&e.sug?.length>0&&n`<div class="bot-sugs">${e.sug.map(d=>n`<button class="bot-sug" onClick=${()=>s(d)}>${d}</button>`)}</div>`}
    </div>
  </div>`}var _t=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Kt=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function jt(){nt(o=>n`<${Pt} close=${o} />`,{tall:!0})}function Pt({close:o}){let[e,t]=k(H());F(()=>J(t),[]);let i=e.bot,a=s=>{y(6),g(r=>Object.assign(r.bot,s))};return n`<${at} title=${`Customise ${i.name}`} right=${n`<button class="link" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${kt(i.bg)}><${E} look=${i.look} size=${84} /><b>${i.name}</b></div>
      <div class="card bot-name-card"><${_} label="Name"><input maxlength="20" autocapitalize="words" value=${i.name}
        onChange=${s=>a({name:s.target.value.trim().slice(0,20)||"Nova"})} /></${_}></div>
      <${v} header="Look">
        <div class="bot-looks">${P.map(s=>n`<button class="bot-look ${i.look===s.id?"on":""}" onClick=${()=>a({look:s.id})} aria-pressed=${i.look===s.id}>
          <${E} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Background">
        <div class="bot-looks">${z.map(s=>n`<button class="bot-bgopt ${i.bg===s.id?"on":""}" onClick=${()=>a({bg:s.id})} aria-pressed=${i.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Personal" footer=${`${i.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${N} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${it} on=${i.useData} onChange=${s=>a({useData:s})} label="Use my Novum data" /></${N}>
      </${v}>
      <${v}>
        <${N} icon=${$.trash()} danger title="Clear chat" onClick=${()=>lt({title:"Clear chat?",text:`This deletes your messages with ${i.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{g(s=>{s.bot.chat=[]}),x("Chat cleared")}})} />
      </${v}>
    </div>`}var kt=o=>{let e=Dt(o);return`background:radial-gradient(120% 70% at 50% 0%, ${e.top}, ${e.bottom} 75%)`};function zt(){let[o,e]=k(0);return F(()=>{let t=window.visualViewport;if(!t)return;let i=()=>e(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",i),t.addEventListener("scroll",i),()=>{t.removeEventListener("resize",i),t.removeEventListener("scroll",i)}},[]),F(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var Gt=o=>o?"Thinking…":navigator.onLine?"Here for you":"Offline",Vt=[{open:()=>bt(),t:"I’m craving",sub:"Ride it out together",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>n`<${Kt} />`,c:"#A26BFF"}];function Yt({s:o,name:e,onAsk:t}){let i=ot()?.user?.firstName,a=[...o.quits].sort((d,l)=>D(l)-D(d))[0],s=a?Math.floor(D(a)/S):null,r=!!o.checkins[w()]?.mood,u=U(new Date).getTime(),p=(o.fitness?.workouts||[]).filter(d=>d.end&&new Date(d.end).getTime()>=u).length;return n`<div class="bot-welcome">
    <h2>Hi${i?` ${i}`:""}</h2>
    <p>I’m ${e}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${a&&n`<div><b>${s}</b><small>${s===1?"day":"days"} ${a.label} free</small></div>`}
      <div><b class=${r?"ok":""}>${r?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${p}</b><small>${p===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Vt.map(d=>n`<button class="bot-start" style=${`--c:${d.c}`} onClick=${()=>d.open?d.open():t(d.q)}>
      <span class="bs-ic">${d.icon()}</span><b>${d.t}</b><small>${d.sub}</small></button>`)}</div>
  </div>`}function oe({s:o}){let e=o.bot,[t,i]=k({thinking:C,error:"",left:null}),[a,s]=k(""),r=zt(),u=T(null),p=T(null),d=L(o.profile),l=e.blocked||d!=null&&d<18,c=e.chat.length,b=h=>i(f=>({...f,...h})),m=T(!0);M(()=>{c&&u.current?.scrollIntoView({block:"end",behavior:m.current?"auto":"smooth"}),m.current=!1},[c,t.thinking]),M(()=>{t.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[t.live]),M(()=>{c&&u.current?.scrollIntoView({block:"end"});let h=p.current;if(!h||document.activeElement!==h)return;let f=()=>{if(document.activeElement===h){let q=h.selectionStart,Ct=h.selectionEnd;h.setSelectionRange(q,Ct)}},R=requestAnimationFrame(f),O=setTimeout(f,320);return()=>{cancelAnimationFrame(R),clearTimeout(O)}},[r]);let I=h=>Mt(h,b),G=()=>{let h=a;s(""),p.current&&(p.current.style.height=""),I(h)},wt=h=>{C||(b({thinking:!0,error:""}),C=!0,$t(h,b))},V=Gt(t.thinking),St=n`<header class="bot-head">
    <button class="bot-gear" onClick=${jt} aria-label=${`Customise ${e.name}`}>${$.sliders()}</button>
    <span class="bot-aura float ${t.thinking?"busy":""}"><${E} look=${e.look} size=${64} thinking=${t.thinking} alive /></span>
    <div class="bot-who"><div class="bot-name">${e.name}</div></div>
    <div class="bot-status ${t.thinking?"busy":V==="Offline"?"off":""}" role="status"><i class="bs-dot"></i>${V}</div>
  </header>`,B;if(l)B=n`<div class="bot-intro"><h2>${e.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(e.agreedAt){let h=e.chat[e.chat.length-1]?.id;B=n`<div class="bot-chat">
      ${!c&&n`<${Yt} s=${o} name=${e.name} onAsk=${I} />`}
      ${e.chat.map(f=>n`<${Lt} key=${f.id} s=${o} m=${f} look=${e.look} onRetry=${wt} last=${f.id===h&&!t.thinking} onSuggest=${I} />`)}
      ${t.thinking&&n`<div class="bot-msg bot"><${E} look=${e.look} size=${30} thinking /><div class="bot-col">${t.live?n`<div class="bot-text live" aria-live="polite"><${yt} text=${t.live} /></div>`:n`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${t.error&&n`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&n`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end"></div>
    </div>`}else{let h=(f,R,O,q)=>n`<div class="bot-point"><span class="bp-ic" style=${`--c:${R}`}>${f}</span><div><b>${O}</b><small>${q}</small></div></div>`;B=n`<div class="bot-intro">
      <h2>Meet ${e.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${e.name} knows your Novum progress, so answers fit you.</p>
      ${h($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${h($.check(),"#3B9BFF","Honest when unsure",`If ${e.name} isn’t certain, it says so and points you to the right people.`)}
      ${h($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{y(10),g(f=>{f.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let xt=!l&&!!e.agreedAt;return n`<div class="bot-page">
    <div class="bot-bg" style=${kt(e.bg)} aria-hidden="true"></div>
    ${St}
    ${B}
    ${xt&&n`<form class="bot-compose" style=${r?`bottom:${r}px`:""} onSubmit=${h=>{h.preventDefault(),G()}}>
      <div class="bot-field">
        <textarea ref=${p} rows="1" maxlength=${pt} placeholder=${`Message ${e.name}`} value=${a} aria-label=${`Message ${e.name}`}
          onInput=${h=>{s(h.target.value),h.target.style.height="",h.target.style.height=Math.min(120,h.target.scrollHeight)+"px"}}
          onKeyDown=${h=>{h.key==="Enter"&&!h.shiftKey&&!("ontouchstart"in window)&&(h.preventDefault(),G())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!a.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{E as a,kt as b,oe as c};
