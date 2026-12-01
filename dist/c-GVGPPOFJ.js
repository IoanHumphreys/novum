import{b as dt,e as ut}from"./c-OI4ULWRX.js";import{n as ct}from"./c-YTNWWML2.js";import{c as nt,g as at}from"./c-SJ7VJMHM.js";import{Ba as y,Da as $,H as w,Ha as it,Ka as lt,L as X,N as Q,Na as rt,O as J,Oa as v,P as Z,Pa as R,Q as A,Qa as j,S as _,T as tt,Ua as x,W as g,b as k,ba as D,c as F,d as N,e as I,f as n,ka as et,la as ot,pa as K,v as U,ya as st}from"./c-FEBJF6YK.js";var pt=()=>import("./c-K6NKW4DK.js").then(o=>o.openCravingMode()).catch(()=>x("Couldn’t open craving mode. Check your connection.")),$t=80,Dt=20,mt=1500,G=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],V=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Et=o=>G.find(e=>e.id===o)||G[0],Bt=o=>V.find(e=>e.id===o)||V[0],Tt=["❤️","👍","😂","🙌","🔥","🤔"];function E({look:o,size:e=72,thinking:t=!1,alive:a=!1}){let i=Et(o);return n`<span class="bot-av ${t?"thinking":""} ${a?"alive":""}" style=${`--a:${i.a};--b:${i.b};--c:${i.c};--size:${e}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var S=864e5;function Mt(o,e=Date.now()){let t=[],a=K(o.profile);a&&t.push(`Age: ${a}`);for(let l of o.quits){let c=Math.floor(D(l,e)/S),h=Math.floor(ot(l,e)/S),m=et(l,e);t.push(`Quitting ${l.label}: ${c} days free now (best run ${h} days, ${l.resets?.length||0} restarts)${m>=1?`, about ${Z(m,0)} saved`:""}`)}o.quits.length||t.push("Not quitting anything in Novum (here for fitness and habits).");let i=o.cravings.filter(l=>e-l.t<7*S);if(i.length){let l={};i.forEach(h=>(h.triggers||[]).forEach(m=>{l[m]=(l[m]||0)+1}));let c=Object.entries(l).sort((h,m)=>m[1]-h[1]).slice(0,3).map(([h])=>h);t.push(`Cravings in the last 7 days: ${i.length}, ${i.filter(h=>h.beaten).length} beaten${c.length?`; common triggers: ${c.join(", ")}`:""}`)}let r=[...Array(7)].map((l,c)=>w(new Date(e-c*S))).map(l=>o.checkins[l]).filter(l=>l?.mood);if(r.length){let l=r.map(h=>U[h.mood-1]?.l).filter(Boolean),c=r.map(h=>h.sleep).filter(Boolean);t.push(`Check-ins in the last 7 days: ${r.length}; moods (newest first): ${l.join(", ")}${c.length?`; average sleep ${(c.reduce((h,m)=>h+m,0)/c.length).toFixed(1)} out of 5`:""}`),o.checkins[w(new Date(e))]?.mood||t.push("Hasn’t checked in today yet.")}let b=(o.fitness?.workouts||[]).filter(l=>l.end&&e-new Date(l.end).getTime()<28*S);if(b.length){let l=b.reduce((h,m)=>new Date(h.end)>new Date(m.end)?h:m),c=Math.floor((e-new Date(l.end).getTime())/S);t.push(`Workouts in the last 4 weeks: ${b.length}; last one "${l.name||"Workout"}" ${c===0?"today":c===1?"yesterday":`${c} days ago`}`)}else o.fitness?.workouts?.length&&t.push("No workouts logged in the last 4 weeks.");o.fitness?.routines?.length&&t.push(`Saved routines: ${o.fitness.routines.slice(0,10).map(l=>l.name).join(", ")}`);let p=(o.goals||[]).filter(l=>!st(l,o)).slice(0,5);p.length&&t.push(`Goals: ${p.map(l=>l.name).join("; ")}`),o.reasons?.length&&t.push(`Their reasons for quitting: ${o.reasons.slice(0,5).map(l=>typeof l=="string"?l:l.text).filter(Boolean).join("; ")}`);let u=(o.events||[]).filter(l=>!l.outcome&&l.date>=w(new Date(e))).slice(0,2);return u.length&&t.push(`Tough days coming up: ${u.map(l=>`${l.title} on ${J(l.date,{day:"numeric",month:"short"})}`).join("; ")}`),t.join(`
`).slice(0,3e3)}var C=!1;async function Nt(o,e){let t=o.trim().slice(0,mt);if(!t||C)return;C=!0,e({thinking:!0,error:""});let a=A();g(i=>{i.bot.chat.push({id:a,role:"me",text:t,t:Date.now()}),i.bot.chat=i.bot.chat.slice(-$t)}),await ft(a,e)}async function ft(o,e){let t=_(),a=t.bot.chat.findIndex(s=>s.id===o),i=t.bot.chat.slice(0,a+1).filter(s=>!s.failed||s.id===o).slice(-Dt).map(s=>({role:s.role,text:s.text}));try{let s="",r=null,b=null;if(await at("/bot/stream",{messages:i,context:t.bot.useData?Mt(t):"",botName:t.bot.name,library:await It()},p=>{p.t==="d"?(s+=p.x,e({live:s})):p.t==="reset"?(s="",e({live:s})):p.t==="done"?r=p:p.t==="error"&&(b=new Error(p.error))}),!r)throw b||new Error(`${t.bot.name} couldn’t answer that. Try again.`);g(p=>{let u=p.bot.chat.find(l=>l.id===o);u&&(delete u.failed,r.reaction&&(u.react=r.reaction)),p.bot.chat.push({id:A(),role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{}}),p.bot.chat=p.bot.chat.slice(-$t)}),r.reaction&&y(10),e({thinking:!1,live:"",error:"",left:r.left})}catch(s){s.data?.tooYoung&&g(r=>{r.bot.blocked=!0}),g(r=>{let b=r.bot.chat.find(p=>p.id===o);b&&(b.failed=!0)}),e({thinking:!1,live:"",error:s.message})}finally{C=!1}}var bt="",gt=()=>import("./c-TPS7NS4Q.js"),vt=o=>import("./c-WZHVIYSV.js").then(e=>e.startWorkout(o)),It=async()=>bt||(bt=(await gt()).EXERCISES.map(o=>`${o.id}: ${o.n}`).join(`
`)),yt=(o,e,t={})=>g(a=>{let i=a.bot.chat.find(s=>s.id===o)?.acts?.[e];i&&Object.assign(i,{done:!0},t)}),kt=(o,e)=>o.fitness.routines.find(t=>t.name.trim().toLowerCase()===String(e).trim().toLowerCase()),ht={craving_mode:{icon:()=>$.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>n`<${Lt} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>$.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>$.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>$.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>$.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Rt(o,e,t,a){if(y(10),t.type==="craving_mode")pt();else if(t.type==="breathe")ut();else if(t.type==="check_in")location.hash="#checkin";else if(t.type==="start_routine"){let i=kt(o,t.name);i?vt(i):x("That routine isn’t saved any more")}else if(t.type==="plan_ahead")dt({title:t.name,emoji:"📅",date:t.date&&t.date>=w()?t.date:w(X(new Date,1)),trigger:"",plan:t.note||""});else if(t.type==="log_craving"){let i=o.cravings.filter(s=>s.beaten).length+1;g(s=>s.cravings.push({id:A(),t:Date.now(),quitIds:s.quits.map(r=>r.id),triggers:[],beaten:!0,secs:0})),yt(e.id,a),x(`Craving beaten. That’s ${i} 🛡️`)}}function Ot({s:o,m:e}){let t=(e.acts||[]).map((s,r)=>({a:s,i:r})),a=t.filter(({a:s})=>s.type!=="save_routine"&&ht[s.type]&&(s.type!=="start_routine"||kt(o,s.name))),i=t.filter(({a:s})=>s.type==="save_routine"&&s.exercises?.length);return!a.length&&!i.length?null:n`
    ${i.map(({a:s,i:r})=>n`<${Ht} key=${r} s=${o} m=${e} a=${s} i=${r} />`)}
    ${a.length>0&&n`<div class="bot-btns">${a.map(({a:s,i:r})=>{let b=ht[s.type];return n`<button key=${r} class="bot-btn ${s.done?"done":""}" style=${`--c:${b.c}`} disabled=${s.done} onClick=${()=>Rt(o,e,s,r)}>
        <span class="bb-ic">${s.done?$.check():b.icon()}</span>${s.done?b.done||"Done":s.label||b.label}</button>`})}</div>`}`}var qt=o=>String(o||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ht({s:o,m:e,a:t,i:a}){let[i,s]=k(null);F(()=>{gt().then(s).catch(()=>{})},[]);let r=c=>i?i.exById(c,o).n:"…",b=t.rid&&o.fitness.routines.find(c=>c.id===t.rid),p=t.exercises.reduce((c,h)=>c+h.sets,0),u=()=>b||{name:t.name,ex:t.exercises.map(c=>({x:c.id,sets:c.sets,reps:c.reps}))},l=()=>{y(15);let c=A();g(h=>{h.fitness.routines.push({id:c,name:t.name,ex:t.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),yt(e.id,a,{rid:c}),x("Saved to your routines in Fitness")};return n`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${$.dumbbell()}</span>
      <div><b>${t.name}</b><small>${t.exercises.length} ${t.exercises.length===1?"exercise":"exercises"} · ${p} sets</small></div></div>
    <ol class="bwo-list">${t.exercises.map((c,h)=>n`<li key=${h}><span class="bwo-n">${h+1}</span><span class="bwo-name">${r(c.id)}</span><span class="bwo-sets">${c.sets} × ${qt(c.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${b?n`<span class="bwo-saved">${$.check()} Saved</span>`:n`<button class="bwo-save" onClick=${l}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!o.fitness.active} onClick=${()=>{y(12),vt(u())}}>Start now</button>
    </div>
  </div>`}var Lt=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,P=o=>`tel:${o.replace(/\s/g,"")}`;function _t({kind:o}){return o==="crisis"?n`<div class="bot-help crisis" role="note">
      <b>${$.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${P("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:o==="support"?n`<div class="bot-help" role="note">
      <b>${$.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${P("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${P("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:n`<div class="bot-help soft" role="note">
    <b>${$.alert()} Worth checking</b>
    <small>Nova wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var z=o=>o.split(/\*\*(.+?)\*\*/g).map((e,t)=>t%2?n`<b>${e}</b>`:e);function wt({text:o}){let e=[],t=null;for(let a of String(o).split(`
`)){let i=a.trim(),s=i.match(/^[-•*]\s+(.+)/),r=i.match(/^(\d{1,2})[.)]\s+(.+)/);if(s||r){let b=s?"ul":"ol";(!t||t.type!==b)&&(t={type:b,items:[]},e.push(t)),t.items.push(s?s[1]:r[2])}else t=null,i&&e.push({type:"p",text:i})}return e.map(a=>a.type==="p"?n`<p>${z(a.text)}</p>`:a.type==="ul"?n`<ul class="rt-ul">${a.items.map(i=>n`<li><i class="rt-dot"></i><span>${z(i)}</span></li>`)}</ul>`:n`<ol class="rt-ol">${a.items.map((i,s)=>n`<li><span class="rt-n">${s+1}</span><span>${z(i)}</span></li>`)}</ol>`)}function Kt({s:o,m:e,onRetry:t,look:a,last:i,onSuggest:s}){let[r,b]=k(!1),p=u=>{y(8),g(l=>{let c=l.bot.chat.find(h=>h.id===e.id);c&&(c.react=c.react===u?void 0:u)}),b(!1)};return e.role==="me"?n`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${e.failed?"failed":""} ${e.react?"reacted":""}">${e.text}
          ${e.react&&n`<span class="bot-react" aria-label=${`Reaction ${e.react}`}>${e.react}</span>`}
        </div>
        ${e.failed&&n`<button class="bot-retry" onClick=${()=>t(e.id)}>${$.refresh()} Not sent. Tap to try again</button>`}
      </div>
    </div>`:n`<div class="bot-msg bot">
    <${E} look=${a} size=${30} />
    <div class="bot-col">
      <div class="bot-text"><${wt} text=${e.text} /></div>
      ${e.help&&n`<${_t} kind=${e.help} />`}
      ${e.acts?.length>0&&n`<${Ot} s=${o} m=${e} />`}
      <div class="bot-acts">
        ${e.react&&!r&&n`<button class="bot-mine" onClick=${()=>b(!0)} aria-label=${`Your reaction ${e.react}. Change it`}>${e.react}</button>`}
        ${r?n`<div class="bot-pick" role="group" aria-label="React">${Tt.map(u=>n`<button class=${e.react===u?"on":""} onClick=${()=>p(u)} aria-label=${`React ${u}`}>${u}</button>`)}</div>`:!e.react&&n`<button class="bot-react-btn" onClick=${()=>b(!0)} aria-label="Add a reaction"><${jt} /> React</button>`}
      </div>
    </div>
  </div>`}var jt=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Pt=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;function zt(){it(o=>n`<${Gt} close=${o} />`,{tall:!0})}function Gt({close:o}){let[e,t]=k(_());F(()=>tt(t),[]);let a=e.bot,i=s=>{y(6),g(r=>Object.assign(r.bot,s))};return n`<${lt} title=${`Customise ${a.name}`} right=${n`<button class="link" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="bot-set-hero" style=${St(a.bg)}><${E} look=${a.look} size=${84} /><b>${a.name}</b></div>
      <div class="card bot-name-card"><${j} label="Name"><input maxlength="20" autocapitalize="words" value=${a.name}
        onChange=${s=>i({name:s.target.value.trim().slice(0,20)||"Nova"})} /></${j}></div>
      <${v} header="Look">
        <div class="bot-looks">${G.map(s=>n`<button class="bot-look ${a.look===s.id?"on":""}" onClick=${()=>i({look:s.id})} aria-pressed=${a.look===s.id}>
          <${E} look=${s.id} size=${48} /><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Background">
        <div class="bot-looks">${V.map(s=>n`<button class="bot-bgopt ${a.bg===s.id?"on":""}" onClick=${()=>i({bg:s.id})} aria-pressed=${a.bg===s.id}>
          <span style=${`background:linear-gradient(${s.top}, ${s.bottom})`}></span><small>${s.name}</small></button>`)}</div>
      </${v}>
      <${v} header="Personal" footer=${`${a.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${R} icon=${$.sliders()} tint="#3B9BFF" title="Use my Novum data"><${rt} on=${a.useData} onChange=${s=>i({useData:s})} label="Use my Novum data" /></${R}>
      </${v}>
      <${v}>
        <${R} icon=${$.trash()} danger title="Clear chat" onClick=${()=>ct({title:"Clear chat?",text:`This deletes your messages with ${a.name} on all your devices.`,confirm:"Clear chat",onConfirm:()=>{g(s=>{s.bot.chat=[]}),x("Chat cleared")}})} />
      </${v}>
    </div>`}var St=o=>{let e=Bt(o);return`background:radial-gradient(120% 70% at 50% 0%, ${e.top}, ${e.bottom} 75%)`};function Vt(){let[o,e]=k(0);return F(()=>{let t=window.visualViewport;if(!t)return;let a=()=>e(Math.max(0,Math.round(window.innerHeight-t.height-t.offsetTop)));return t.addEventListener("resize",a),t.addEventListener("scroll",a),()=>{t.removeEventListener("resize",a),t.removeEventListener("scroll",a)}},[]),F(()=>(document.documentElement.classList.toggle("kb-open",o>80),()=>document.documentElement.classList.remove("kb-open")),[o>80]),o>80?o:0}var Yt=o=>o?"Thinking…":navigator.onLine?"Here for you":"Offline",Wt=[{open:()=>pt(),t:"I’m craving",sub:"Ride it out together",icon:()=>$.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>$.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>$.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>n`<${Pt} />`,c:"#A26BFF"}];function Ut({s:o,name:e,onAsk:t}){let a=nt()?.user?.firstName,i=[...o.quits].sort((u,l)=>D(l)-D(u))[0],s=i?Math.floor(D(i)/S):null,r=!!o.checkins[w()]?.mood,b=Q(new Date).getTime(),p=(o.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=b).length;return n`<div class="bot-welcome">
    <h2>Hi${a?` ${a}`:""}</h2>
    <p>I’m ${e}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${i&&n`<div><b>${s}</b><small>${s===1?"day":"days"} ${i.label} free</small></div>`}
      <div><b class=${r?"ok":""}>${r?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${p}</b><small>${p===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Wt.map(u=>n`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():t(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}function ne({s:o}){let e=o.bot,[t,a]=k({thinking:C,error:"",left:null}),[i,s]=k(""),r=Vt(),b=I(null),p=I(null),u=K(o.profile),l=e.blocked||u!=null&&u<18,c=e.chat.length,h=d=>a(f=>({...f,...d})),m=I(!0);N(()=>{c&&b.current?.scrollIntoView({block:"end",behavior:m.current?"auto":"smooth"}),m.current=!1},[c,t.thinking]),N(()=>{t.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&b.current?.scrollIntoView({block:"end"})},[t.live]),N(()=>{c&&b.current?.scrollIntoView({block:"end"});let d=p.current;if(!d||document.activeElement!==d)return;let f=()=>{if(document.activeElement===d){let L=d.selectionStart,At=d.selectionEnd;d.setSelectionRange(L,At)}},q=requestAnimationFrame(f),H=setTimeout(f,320);return()=>{cancelAnimationFrame(q),clearTimeout(H)}},[r]);let B=d=>Nt(d,h),Y=()=>{let d=i;s(""),p.current&&(p.current.style.height=""),B(d)},xt=d=>{C||(h({thinking:!0,error:""}),C=!0,ft(d,h))},W=Yt(t.thinking),T=e.chat[e.chat.length-1],O=!t.thinking&&!l&&e.agreedAt&&T?.role==="bot"&&T.sug?.length?T.sug:[],Ct=n`<header class="bot-head">
    <button class="bot-gear" onClick=${zt} aria-label=${`Customise ${e.name}`}>${$.sliders()}</button>
    <span class="bot-aura float ${t.thinking?"busy":""}"><${E} look=${e.look} size=${64} thinking=${t.thinking} alive /></span>
    <div class="bot-who">
      <div class="bot-name">${e.name}</div>
      <div class="bot-status ${t.thinking?"busy":W==="Offline"?"off":""}" role="status">${W}</div>
    </div>
  </header>`,M;if(l)M=n`<div class="bot-intro"><h2>${e.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Novum is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(e.agreedAt){let d=e.chat[e.chat.length-1]?.id;M=n`<div class="bot-chat">
      ${!c&&n`<${Ut} s=${o} name=${e.name} onAsk=${B} />`}
      ${e.chat.map(f=>n`<${Kt} key=${f.id} s=${o} m=${f} look=${e.look} onRetry=${xt} last=${f.id===d&&!t.thinking} onSuggest=${B} />`)}
      ${t.thinking&&n`<div class="bot-msg bot"><${E} look=${e.look} size=${30} thinking /><div class="bot-col">${t.live?n`<div class="bot-text live" aria-live="polite"><${wt} text=${t.live} /></div>`:n`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${t.error&&n`<p class="bot-err">${t.error}</p>`}
      ${t.left!=null&&t.left<=10&&n`<p class="bot-note">${t.left} ${t.left===1?"message":"messages"} left today</p>`}
      <div ref=${b} class="bot-end ${O.length?"with-sugs":""}"></div>
    </div>`}else{let d=(f,q,H,L)=>n`<div class="bot-point"><span class="bp-ic" style=${`--c:${q}`}>${f}</span><div><b>${H}</b><small>${L}</small></div></div>`;M=n`<div class="bot-intro">
      <h2>Meet ${e.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${e.name} knows your Novum progress, so answers fit you.</p>
      ${d($.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${d($.check(),"#3B9BFF","Honest when unsure",`If ${e.name} isn’t certain, it says so and points you to the right people.`)}
      ${d($.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Novum data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{y(10),g(f=>{f.bot.agreedAt=Date.now()})}}>Start chatting</button>
    </div>`}let Ft=!l&&!!e.agreedAt;return n`<div class="bot-page">
    <div class="bot-bg" style=${St(e.bg)} aria-hidden="true"></div>
    ${Ct}
    ${M}
    ${Ft&&n`<form class="bot-compose" style=${r?`bottom:${r}px`:""} onSubmit=${d=>{d.preventDefault(),Y()}}>
      ${O.length>0&&n`<div class="bot-sugs dock" key=${T.id}>${O.map(d=>n`<button type="button" class="bot-sug" onClick=${()=>B(d)}>${d}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${p} rows="1" maxlength=${mt} placeholder=${`Talk to ${e.name}`} value=${i} aria-label=${`Talk to ${e.name}`}
          onInput=${d=>{s(d.target.value),d.target.style.height="",d.target.style.height=Math.min(120,d.target.scrollHeight)+"px"}}
          onKeyDown=${d=>{d.key==="Enter"&&!d.shiftKey&&!("ontouchstart"in window)&&(d.preventDefault(),Y())}}></textarea>
        <button class="bot-send" type="submit" disabled=${!i.trim()||t.thinking} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>`}
  </div>`}export{E as a,St as b,ne as c};
