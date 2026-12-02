/*r1*/
import{i as ve,q as ke}from"./c-XNALPN63.js";import{a as me,b as fe,d as ge,g as ye,m as ct}from"./c-APB5HJHP.js";import{aa as ue,c as mt,f as ft,g as de,ga as pe,ha as Rt}from"./c-RS3LBM5N.js";import{c as Lt}from"./c-YJZN7WQY.js";import{Ba as g,Ca as he,D as vt,Da as v,E as se,H as T,Ha as P,I as it,Ka as q,L as K,M as ne,Ma as $e,N as Ft,Na as lt,O as Mt,Oa as S,P as kt,Pa as B,Q as L,S as I,T as wt,Ta as be,Ua as C,W as k,aa as It,b as y,ba as _,c as M,d as yt,e as H,f as s,ga as ae,i as bt,ia as ie,ka as re,la as le,pa as rt,s as Q,t as te,u as ee,v as oe,y as Et,ya as ce}from"./c-SD3PW4FJ.js";var Wt=864e5,Ot=40,Bt=2,St=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function we(e,t=I()){if(e.unlock?.type==="date")return it(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let n=t.quits.find(o=>o.id===e.unlock.quitId)||t.quits[0];return n?It(n).getTime()+e.unlock.days*Wt:null}return null}var xe=(e,t,n=Date.now())=>e.unlock?.type==="sos"||we(e,t)!=null&&n>=we(e,t);function Se(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${St(it(e.unlock.date))}`;let n=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],o=bt.find(l=>l.days===e.unlock?.days);return`Opens at ${o?o.label:`${e.unlock?.days} days`}${n?` ${n.label} free`:""}`}function ls({s:e}){let t=Date.now(),n=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&xe(l,e,t));if(!n.length)return null;let o=n[0];return s`<section class="group">
    <button class="card letter-card tap" onClick=${()=>Ct(o.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${St(o.at)}. It just unlocked.${n.length>1?` (${n.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function Ae(e){let t=e.letters.filter(n=>n.unlock?.type==="sos");return t.length?t.find(n=>!n.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function cs(){g(),P(e=>s`<${He} close=${e} />`,{tall:!0})}function He({close:e}){let[t,n]=y(I());M(()=>wt(a=>n(a)),[]);let o=Date.now(),l=[...t.letters].sort((a,d)=>d.at-a.at);return s`
    <${q} title="Letters to future you" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?s`<${be} icon=${v.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>qt()} />`:s`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>qt()}>${v.pencil()} Write a Letter</button>`}
      ${l.length>0&&s`<${S} header="Your letters">
        ${l.map(a=>{let d=xe(a,t,o);return s`<${B} key=${a.id} icon=${d?a.openedAt?"📖":"💌":"🔒"} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${St(a.at)}${a.audio?" · 🎙️":""}`} sub=${d&&a.unlock?.type!=="sos"?a.openedAt?"Opened":"Ready to open":Se(a,t)}
            chevron=${d} onClick=${d?()=>Ct(a.id):()=>C(`${Se(a,t)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}var je=e=>!!mt()?.user?.isAdmin&&!e.bot?.blocked&&!(rt(e.profile)!=null&&rt(e.profile)<18)&&!!e.bot?.agreedAt,Ye=[{k:"why",q:"Why did you start?",ideas:["My health","My family","The money","To feel in control"]},{k:"hard",q:"What’s been hardest?",ideas:["Evenings","Stress at work","Friends who still use","Boredom"]},{k:"remember",q:"What should future you remember?",ideas:["You can do hard things","Cravings pass","Why you started","How far you’ve come"]}],Ke=[{mode:"warmer",l:"Warmer"},{mode:"shorter",l:"Shorter"},{mode:"spelling",l:"Fix Spelling"}];function _e({text:e,setText:t,when:n}){let[o,l]=y({why:"",hard:"",remember:""}),[a,d]=y(""),[c,r]=y(null),u=async i=>{if(!a){g(10),d(i);try{let p=await ft("POST","/bot/letter",i==="write"?{mode:i,answers:o,when:n}:{mode:i,text:e,when:n});r(e),t(p.text),g([15,30,15]),C(i==="write"?"Renu wrote a draft. Make it yours":"Done. Undo if you liked it before")}catch(p){C(p.message||"Renu couldn’t help with that. Try again")}finally{d("")}}},h=Object.values(o).some(i=>i.trim());return s`<div class=${`card ai-card lw ${a?"busy":""}`}>
    <div class="rb-k">${v.sparkle()} Write with Renu</div>
    ${e.trim()?s`<p class="lw-sub">Want Renu to touch it up?</p>
      <div class="lw-polish">${Ke.map(i=>s`<button key=${i.mode} class="btn sm lw-p" disabled=${!!a} onClick=${()=>u(i.mode)}>${a===i.mode?"…":i.l}</button>`)}
        ${c!=null&&s`<button class="btn sm lw-p undo" disabled=${!!a} onClick=${()=>{g(),t(c),r(null)}}>${v.undo()} Undo</button>`}</div>`:s`
      ${Ye.map(i=>s`<div class="lw-q" key=${i.k}>
        <label class="lw-l" for=${`lw-${i.k}`}>${i.q}</label>
        <input id=${`lw-${i.k}`} class="rb-in" maxlength="300" placeholder="A few words is enough" value=${o[i.k]} disabled=${!!a}
          onInput=${p=>l(b=>({...b,[i.k]:p.target.value}))} />
        <div class="rb-ideas">${i.ideas.map(p=>s`<button key=${p} type="button" disabled=${!!a} onClick=${()=>{g(4),l(b=>({...b,[i.k]:b[i.k].trim()?`${b[i.k].trim()}, ${p.toLowerCase()}`:p}))}}>${p}</button>`)}</div>
      </div>`)}
      <button class="btn block rb-go lw-go" disabled=${!h||!!a} onClick=${()=>u("write")}>${a==="write"?"Writing…":"Write My Letter"}</button>`}
  </div>`}function qt(){P(e=>s`<${ze} close=${e} />`,{tall:!0})}function ze({close:e}){let t=I(),o=t.quits.filter(w=>It(w).getTime()<=Date.now()).sort((w,j)=>_(j)-_(w))[0]||t.quits[0],l=o?_(o)/Wt:0,a=bt.filter(w=>w.days>l&&w.days>=7),[d,c]=y(o&&a.length?"days":"sos"),[r,u]=y(a[0]?.days||30),[h,i]=y(T(K(new Date,30))),[p,b]=y(""),[$,D]=y(null),E=t.letters.filter(w=>w.audio).length,x=(p.trim()||$)&&(d!=="date"||h>T()),O=()=>{if(!x)return;g(20);let w=d==="days"?{type:d,days:r,quitId:o?.id}:d==="date"?{type:d,date:h}:{type:"sos"};k(j=>{j.letters=[...j.letters,{id:L(),at:Date.now(),text:p.trim().slice(0,2e3),audio:$||null,unlock:w,openedAt:null}]}),C("Sealed 💌 Future you will thank you"),e()};return s`
    <${q} title="Write to future you" left=${s`<button class="link" onClick=${e}>Cancel</button>`} right=${s`<button class="link b" disabled=${!x} onClick=${O}>Seal</button>`} />
    <div class="sheet-body">
      ${je(t)&&s`<${_e} text=${p} setText=${b}
        when=${d==="days"?`when they reach ${bt.find(w=>w.days===r)?.label||`${r} days`} free`:d==="date"?`on ${h}`:"in the middle of a craving, from Craving SOS"} />`}
      <${S} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${p} onInput=${w=>b(w.target.value)}></textarea>
      <//>
      <${S} header="Or record your voice" footer=${E>=Bt&&!$?`You’ve kept ${Bt} voice letters already. Delete one to record another.`:`Up to ${Ot} seconds. Hearing your own voice hits differently.`}>
        <${Ge} value=${$} onChange=${D} disabled=${E>=Bt&&!$} />
      <//>
      <${S} header="When should it open?">
        <div class="pad"><${$e} options=${[...o&&a.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${c} /></div>
        ${d==="days"&&s`<div class="chip-row pad-chips">${a.map(w=>s`<button key=${w.days} class="chip ${r===w.days?"on":""}" style="--c:#FF375F" onClick=${()=>{g(),u(w.days)}}>${w.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${bt.find(w=>w.days===r)?.label} ${o.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&s`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${T(K(new Date,1))} value=${h} onInput=${w=>i(w.target.value)} /></span></label>`}
        ${d==="sos"&&s`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function Ge({value:e,onChange:t,disabled:n}){let[o,l]=y(null),[a,d]=y(0),c=H();M(()=>()=>{clearInterval(c.current),o?.stream.getTracks().forEach(h=>h.stop())},[o]);let r=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){C("Recording isn’t supported on this phone. Write it instead.");return}try{let h=await navigator.mediaDevices.getUserMedia({audio:!0}),i=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(D=>MediaRecorder.isTypeSupported?.(D))||"",p=new MediaRecorder(h,{...i?{mimeType:i}:{},audioBitsPerSecond:24e3}),b=[];p.ondataavailable=D=>D.data.size&&b.push(D.data),p.onstop=()=>{h.getTracks().forEach(x=>x.stop());let D=new Blob(b,{type:p.mimeType||i||"audio/webm"}),E=new FileReader;E.onload=()=>{t(E.result),l(null)},E.readAsDataURL(D)},p.start(),g(15),d(0),l({mr:p,stream:h});let $=Date.now();c.current=setInterval(()=>{let D=Math.floor((Date.now()-$)/1e3);d(D),D>=Ot&&(clearInterval(c.current),p.state==="recording"&&p.stop())},250)}catch{C("Allow the microphone for Renuvia to record a voice letter.")}},u=()=>{g(10),clearInterval(c.current),o?.mr.state==="recording"&&o.mr.stop()};return e?s`<div class="rec-row"><audio controls src=${e} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>t(null)}>${v.trash()}</button></div>`:s`<div class="rec-row">
    <button class="rec-btn ${o?"on":""}" disabled=${n} onClick=${o?u:r} aria-label=${o?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${o?s`Recording… <b>0:${String(a).padStart(2,"0")}</b> / 0:${Ot}`:"Tap to record"}</span>
  </div>`}function Ct(e){P(t=>s`<${Ue} id=${e} close=${t} />`,{tall:!0})}function Ue({id:e,close:t}){let o=I().letters.find(r=>r.id===e),[l,a]=y(!1);if(M(()=>{if(!o)return;let r=setTimeout(()=>{a(!0),g(20)},650);return o.openedAt||k(u=>{u.letters=u.letters.map(h=>h.id===e?{...h,openedAt:Date.now()}:h)}),()=>clearTimeout(r)},[]),!o)return s`<${q} title="Letter" right=${s`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-o.at)/Wt);return s`
    <${q} title="From past you" left=${s`<button class="link danger" onClick=${()=>ct({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{k(r=>{r.letters=r.letters.filter(u=>u.id!==e)}),t()}})}>Delete</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${St(o.at)}${d>0?` · ${d} day${d===1?"":"s"} ago`:""}</div>
          ${o.audio&&s`<audio controls autoplay src=${o.audio} preload="auto"></audio>`}
          ${o.text&&s`<p class="lp-text">${o.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(qt,350)}}>Write the Next One</button>
    </div>`}var De=e=>it(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ve(){g(),P(e=>s`<${Xe} close=${e} />`,{tall:!0})}function Xe({close:e}){let[t,n]=y(I()),o=()=>n(I()),l=T(),a=t.events.filter(c=>c.date>=l&&!c.outcome).sort((c,r)=>c.date.localeCompare(r.date)),d=Q.filter(c=>t.plans[c]);return s`
    <${q} title="Plan ahead" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${S} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${a.map(c=>s`<${B} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===l?"Today":De(c.date)} chevron
          onClick=${()=>dt(c,o)} />`)}
        <${B} icon=${v.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>dt(null,o)} />
      <//>
      <${S} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(c=>s`<${B} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${t.plans[c]}`} chevron onClick=${()=>Nt(c,o)} />`)}
        ${Q.filter(c=>!t.plans[c]).length>0&&s`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${Q.filter(c=>!t.plans[c]).map(c=>s`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>Nt(c,o)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Nt(e,t){P(n=>s`<${Qe} trigger=${e} close=${()=>{n(),t?.()}} />`)}function Qe({trigger:e,close:t}){let[n,o]=y(I().plans[e]||""),l=()=>{g(12),k(a=>{a.plans={...a.plans},n.trim()?a.plans[e]=n.trim().slice(0,120):delete a.plans[e]}),C(n.trim()?"Plan saved 🧭":"Plan removed"),t()};return s`
    <${q} title=${`If: ${e.toLowerCase()}`} left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${a=>o(a.target.value)}></textarea>
      <//>
      <${S} header="Ideas">
        <div class="chip-row">${(vt[e]||vt.Other).map(a=>s`<button key=${a} class="chip ${n===a?"on":""}" style="--c:#5E5CE6" onClick=${()=>{g(),o(a)}}>${a}</button>`)}</div>
      <//>
      ${I().plans[e]&&s`<button class="btn btn-plain danger block" onClick=${()=>{o(""),k(a=>{a.plans={...a.plans},delete a.plans[e]}),C("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function dt(e,t){P(n=>s`<${Je} ev=${e} close=${()=>{n(),t?.()}} />`,{tall:!0})}function Je({ev:e,close:t}){let n=!!e?.id,[o,l]=y(e||{title:"",emoji:"🎉",date:T(K(new Date,1)),trigger:"",plan:""}),a=h=>i=>l({...o,[h]:i.target.value}),d=o.title.trim()&&o.date,c=()=>{if(!d)return;g(12);let h={...o,title:o.title.trim().slice(0,40),plan:(o.plan||"").trim().slice(0,160)};k(i=>{n?i.events=i.events.map(p=>p.id===e.id?{...p,...h}:p):i.events=[...i.events,{...h,id:L(),outcome:null}]}),C(n?"Saved":"Added. You’ll get a reminder the evening before 📅"),t()},r=o.trigger?vt[o.trigger]||[]:[],u=o.trigger&&I().plans[o.trigger];return s`
    <${q} title=${n?"Tough day":"Add a tough day"} left=${s`<button class="link" onClick=${t}>Cancel</button>`} right=${s`<button class="link b" disabled=${!d} onClick=${c}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${o.emoji} onInput=${a("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${o.title} onInput=${a("title")} /></div>
        <div class="emoji-strip">${se.map(h=>s`<button key=${h} class=${o.emoji===h?"on":""} onClick=${()=>l({...o,emoji:h})}>${h}</button>`)}</div>
      <//>
      <${S} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${T()} value=${o.date} onInput=${a("date")} /></span></label>
      <//>
      <${S} header="What might set you off?">
        <div class="chip-row">${Q.map(h=>s`<button key=${h} class="chip ${o.trigger===h?"on":""}" style="--c:#FF9F0A" onClick=${()=>{g(),l({...o,trigger:o.trigger===h?"":h})}}>${h}</button>`)}</div>
      <//>
      <${S} header="My plan" footer=${u&&!o.plan?s`Your if-then plan for ${o.trigger.toLowerCase()}: <b>${u}</b>. <button class="link sm" onClick=${()=>l({...o,plan:u})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${o.plan} onInput=${a("plan")}></textarea>
        ${r.length>0&&s`<div class="chip-row pad-chips">${r.map(h=>s`<button key=${h} class="chip" style="--c:#FF9F0A" onClick=${()=>{g(),l({...o,plan:o.plan?`${o.plan.replace(/[.\s]*$/,"")}. ${h}`:h})}}>＋ ${h}</button>`)}</div>`}
      <//>
      ${n&&s`<button class="btn btn-plain danger block" onClick=${()=>{k(h=>{h.events=h.events.filter(i=>i.id!==e.id)}),C("Removed"),t()}}>Delete</button>`}
    </div>`}function $s({s:e}){let t=T(),n=T(K(new Date,-3)),o=T(K(new Date,14)),l=e.events.filter(r=>!r.outcome&&r.date<t&&r.date>=n),a=e.events.filter(r=>!r.outcome&&r.date===t),d=e.events.filter(r=>!r.outcome&&r.date>t&&r.date<=o).sort((r,u)=>r.date.localeCompare(u.date));if(!l.length&&!a.length&&!d.length)return null;let c=(r,u)=>{g(u==="quit"?20:10),k(h=>{h.events=h.events.map(i=>i.id===r.id?{...i,outcome:u}:i)}),C(u==="quit"?`You got through ${r.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return s`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ve}>See all</button></div>
    <div class="stack">
      ${l.map(r=>s`<div class="card ev-card ask" key=${r.id}>
        <div class="ev-top"><span class="ev-e">${r.emoji}</span><span class="row-main"><b>How did ${r.title} go?</b><small>${De(r.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(r,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>c(r,"slip")}>I Slipped</button></div>
      </div>`)}
      ${a.map(r=>s`<button class="card ev-card today tap" key=${r.id} onClick=${()=>dt(r)}>
        <div class="ev-top"><span class="ev-e">${r.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${r.title}</b></span></div>
        ${r.plan?s`<p class="ev-plan"><span>Your plan</span>${r.plan}</p>`:s`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&s`<div class="card list">${d.map(r=>{let u=ne(new Date,it(r.date));return s`<${B} key=${r.id} icon=${r.emoji} iconBg="#FF9F0A" title=${r.title} detail=${u===1?"Tomorrow":`in ${u} days`} chevron onClick=${()=>dt(r)} />`})}</div>`}
    </div>
  </section>`}function Te({s:e,picked:t,onPick:n}){let o=t.map(a=>e.plans[a]&&{t:a,p:e.plans[a]}).filter(Boolean)[0],l=[...Q].sort((a,d)=>(e.plans[d]?1:0)-(e.plans[a]?1:0));return s`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(a=>s`<button key=${a} class="chip sm ${t.includes(a)?"on":""} ${e.plans[a]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{g(),n(a)}}>${e.plans[a]?"🧭 ":""}${a}</button>`)}</div>
    ${o?s`<div class="card sos-plan-card" key=${o.t}><span class="spc-k">Your plan for ${o.t.toLowerCase()}</span><b>${o.p}</b></div>`:t.length>0?s`<button class="link sm sos-plan-add" onClick=${()=>Nt(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Ze=300,to=["Breathe in","Hold","Breathe out"];function Ht(){P(e=>s`<${eo} close=${e} />`,{tall:!0})}function eo({close:e}){let t=I(),[n]=y(Date.now()),o=he(250),[l,a]=y("ride"),[d,c]=y("breathe"),[r,u]=y(!0),[h,i]=y(t.quits.map(m=>m.id)),[p,b]=y([]),[$,D]=y([]),[E,x]=y(0),O=(o-n)/1e3,w=Math.max(0,Ze-Math.floor(O)),j=O%14,Y=j<4?0:j<8?1:2,gt=H(Y);M(()=>{l==="ride"&&gt.current!==Y&&(gt.current=Y,g(Y===0?12:6))},[Y]);let[pt]=y(()=>{let m=t.quits,A=m.reduce((R,at)=>R+ae(at,_(at)),0),N=[...te].sort(()=>Math.random()-.5).slice(0,4),U=t.reasons.map(R=>({k:"Your reason",e:"💙",t:R.text})),Z=[{k:"Money saved",e:"💷",t:`${kt(A)} so far. This craving wants to take that back.`}];m.forEach(R=>{let at=_(R)/me,Tt=ye(at);Z.push({k:`${R.label} free`,e:R.emoji,t:`${Math.floor(at)} days in.${Tt.next?` ${Tt.next.label} in ${ge(Tt.next.days-at)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),N.forEach(R=>Z.push({k:"Try this now",e:R.e,t:R.t}));let Dt=[];for(let R=0;R<Math.max(U.length,Z.length);R++)U[R]&&Dt.push(U[R]),Z[R]&&Dt.push(Z[R]);return Dt}),et=pt[Math.floor(O/9)%pt.length],[z,ot]=y(null);M(()=>{Rt("open").then(ot).catch(()=>{})},[]);let[st,nt]=y(""),[J]=y(()=>Ae(t)),F=no(),ht=m=>{g(15),u(m),x(Math.round(O)),a("log"),m&&Rt("beaten").catch(()=>{})},$t=(m,A,N)=>{g(),A(m.includes(N)?m.filter(U=>U!==N):[...m,N])},G=()=>{let m=t.cravings.filter(A=>A.beaten).length+(r?1:0);k(A=>A.cravings.push({id:L(),t:Date.now(),quitIds:h,triggers:p,beaten:r,secs:E})),$.forEach(A=>ie(A)),e(),C(r?`Craving beaten. That’s ${m} 🛡️`:$.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return s`
      <${q} title=${r?"Craving beaten":"That’s okay"} right=${s`<button class="link b" onClick=${G}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${r?"🛡️":"🤝"}</div>
          <h2>${r?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${r?`${E<60?"Under a minute":`${Math.round(E/60)} minute${Math.round(E/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${S} header="Which craving?">
          <div class="chip-row">${t.quits.map(m=>s`<button class="chip big ${h.includes(m.id)?"on":""}" style="--c:${m.color}" onClick=${()=>$t(h,i,m.id)}>${m.emoji} ${m.label}</button>`)}</div>
        <//>
        <${S} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${Q.map(m=>s`<button class="chip big ${p.includes(m)?"on":""}" style="--c:#3B9BFF" onClick=${()=>$t(p,b,m)}>${m}</button>`)}</div>
        <//>
        ${!r&&s`<${S} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(m=>h.includes(m.id)).map(m=>s`<div class="row" key=${m.id}>
            <span class="row-ic tint-ic" style="--c:${m.color}">${m.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${m.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${lt} on=${$.includes(m.id)} label=${`Restart ${m.label}`} onChange=${()=>$t($,D,m.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${G}>Save</button>
      </div>`;let At=Math.floor(w/60),f=fe(w%60);return s`
    <${q} title="Craving SOS" left=${s`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?s`<${FlowGame} onExit=${()=>{g(),c("breathe")}} />`:s`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${to[Y]}</div>
      </div>
      <div class="sos-timer">${w>0?s`<b>${At}:${f}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:s`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${et.t}>
        <span class="sos-card-e">${et.e}</span>
        <div><div class="sos-card-k">${et.k}</div><div class="sos-card-t">${et.t}</div></div>
      </div>
      <div class="sos-tools">
        <${xt} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${J&&s`<${xt} ic="💌" c="#FF375F" label="Letter" dot=${!J.openedAt} onClick=${()=>Ct(J.id)} />`}
        <${xt} ic="🧭" c="#5E5CE6" label="My plan" on=${st==="plan"} onClick=${()=>nt(st==="plan"?"":"plan")} />
        ${F.can&&s`<${xt} ic="🤝" c="#30D158" label=${F.asked?"Asked":F.busy?"Asking…":"Buddies"} on=${!!F.asked} onClick=${F.go} />`}
      </div>
      ${st==="plan"&&s`<${Te} s=${t} picked=${p} onPick=${m=>b(p.includes(m)?p.filter(A=>A!==m):[...p,m])} />`}
      ${!!F.asked&&s`<${ao} ask=${F} />`}
      <details class="sos-more">
        <summary>Need more help?${v.chevron()}</summary>
        <div class="sos-more-b">
          ${z&&s`<p class="sos-pulse">🌍 ${z.now>0?s`<b>${z.now===1?"Someone else is":`${z.now} others are`}</b> riding one out right now. `:""}${z.beaten>0?s`<b>${z.beaten}</b> craving${z.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&s`<button class="link sm center-link" onClick=${oo}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${w===0?"glow":""}" onClick=${()=>ht(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>ht(!1)}>I Gave In</button>
      </div>
    </div>`}function oo(){P(e=>s`<${so} close=${e} />`,{tall:!0})}function so({close:e}){let t=I(),[n,o]=y(""),l=d=>{d=d.trim(),d&&(g(10),k(c=>c.reasons.push({id:L(),text:d})),o(""))},a=new Set(t.reasons.map(d=>d.text));return s`
    <${q} title="My reasons" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${d=>o(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>l(n)}>Add</button>
      </div>
      ${t.reasons.length>0&&s`<${S} header="Your reasons">
        ${t.reasons.map(d=>s`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>k(c=>{c.reasons=c.reasons.filter(r=>r.id!==d.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}
      <${S} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${ee.filter(d=>!a.has(d)).map(d=>s`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>
    </div>`}function xt({ic:e,c:t,label:n,on:o,dot:l,onClick:a}){return s`<button class="sos-tool ${o?"on":""}" style=${`--c:${t}`} aria-pressed=${o?"true":void 0} onClick=${()=>{g(),a()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&s`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function no(){let e=ke(),[t,n]=y(0),[o,l]=y(0),[a,d]=y([]),[c,r]=y(!1),u=H(0);M(()=>{if(!t)return;let i=async()=>{try{let $=(await ue()).items.filter(D=>D.kind==="cheer"&&D.at>=t-2e3).reverse();$.length>u.current&&g([12,40,12]),u.current=$.length,d($)}catch{}};i();let p=setInterval(i,6e3);return()=>clearInterval(p)},[t]);let h=async()=>{if(!(c||t)){r(!0),g(12);try{let i=await pe();l(i.sent),n(i.at||Date.now())}catch(i){C(i.message)}r(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:o,cheers:a,busy:c,go:h}}function ao({ask:e}){let{sent:t,cheers:n}=e;return s`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${v.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&s`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&s`<div class="sos-cheer-list">${[...n].reverse().map(o=>{let l=Et.find(a=>a.kind===o.data?.kind)||Et[0];return s`<div class="sos-cheer" key=${o.id}>
        <${ve} a=${o.who.avatar} name=${o.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${o.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${l.e}</span>
      </div>`})}</div>`}
  </div>`}var Vt=()=>import("./c-KELVPCWE.js").then(e=>e.openCravingMode()).catch(()=>C("Couldn’t open craving mode. Check your connection.")),_t=80,io=20,Oe=1500,zt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],Ee=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],ro=e=>zt.find(t=>t.id===e)||zt[0],lo=e=>Ee.find(t=>t.id===e)||Ee[0],co=["❤️","👍","😂","🙌","🔥","🤔"],W="#0b1020",Fe={coach:s`<path d="M11.5 13l5 1.2M28.5 13l-5 1.2" stroke=${W} stroke-width="1.8" stroke-linecap="round" /><ellipse cx="14.5" cy="18.5" rx="2.3" ry="2.6" fill=${W} /><ellipse cx="25.5" cy="18.5" rx="2.3" ry="2.6" fill=${W} /><path d="M15 26q5 2 10 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,friend:s`<ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill=${W} /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill=${W} /><path d="M13 24.5q7 6.5 14 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,mentor:s`<path d="M11.8 18.6q2.7-2.6 5.4 0M22.8 18.6q2.7-2.6 5.4 0" stroke=${W} stroke-width="2" fill="none" stroke-linecap="round" /><path d="M15.5 26q4.5 2.8 9 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,cheer:s`<ellipse cx="14.5" cy="17" rx="2.4" ry="3.2" fill=${W} /><ellipse cx="25.5" cy="17" rx="2.4" ry="3.2" fill=${W} /><path d="M14 23.5h12q-.8 6.5-6 6.5t-6-6.5z" fill=${W} />`};function tt({look:e,size:t=72,thinking:n=!1,alive:o=!1,face:l=""}){let a=ro(e);return l&&Fe[l]&&!n?s`<span class="bot-av" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true"><svg viewBox="0 0 40 40">${Fe[l]}</svg></span>`:s`<span class="bot-av ${n?"thinking":""} ${o?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var V=864e5;function uo(e,t,n){let o=t.history(e).filter(c=>c.end);if(!o.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let c of o.slice(0,3)){let r=Math.floor((n-new Date(c.end).getTime())/V),u=c.ex.slice(0,8).map(h=>{let i=t.exById(h.x,e),p=h.sets.filter(b=>b.d&&!b.w);return p.length?`${i.n} ${p.slice(0,5).map(b=>t.setText(b,i.t)).join(", ")}`:""}).filter(Boolean);u.length&&l.push(`- ${c.name||"Workout"}, ${r===0?"today":r===1?"yesterday":`${r} days ago`}: ${u.join("; ")}`)}let a={};for(let c of o.slice(0,30))for(let r of c.ex)a[r.x]=(a[r.x]||0)+1;let d=Object.entries(a).sort((c,r)=>r[1]-c[1]).slice(0,6).map(([c])=>{let r=t.bestSet(e,c),u=t.exById(c,e);return r?`${u.n} ${t.setText(r.set,u.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function po(e,t=Date.now(),n=null){let o=[],l=rt(e.profile);l&&o.push(`Age: ${l}`);for(let i of e.quits){let p=Math.floor(_(i,t)/V),b=Math.floor(le(i,t)/V),$=re(i,t);o.push(`Quitting ${i.label}: ${p} days free now (best run ${b} days, ${i.resets?.length||0} restarts)${$>=1?`, about ${kt($,0)} saved`:""}`)}e.quits.length||o.push("Not quitting anything in Renuvia (here for fitness and habits).");let a=e.cravings.filter(i=>t-i.t<7*V);if(a.length){let i={};a.forEach(b=>(b.triggers||[]).forEach($=>{i[$]=(i[$]||0)+1}));let p=Object.entries(i).sort((b,$)=>$[1]-b[1]).slice(0,3).map(([b])=>b);o.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(b=>b.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let c=[...Array(7)].map((i,p)=>T(new Date(t-p*V))).map(i=>e.checkins[i]).filter(i=>i?.mood);if(c.length){let i=c.map(b=>oe[b.mood-1]?.l).filter(Boolean),p=c.map(b=>b.sleep).filter(Boolean);o.push(`Check-ins in the last 7 days: ${c.length}; moods (newest first): ${i.join(", ")}${p.length?`; average sleep ${(p.reduce((b,$)=>b+$,0)/p.length).toFixed(1)} out of 5`:""}`),e.checkins[T(new Date(t))]?.mood||o.push("Hasn’t checked in today yet.")}let r=(e.fitness?.workouts||[]).filter(i=>i.end&&t-new Date(i.end).getTime()<28*V);if(r.length){let i=r.reduce((b,$)=>new Date(b.end)>new Date($.end)?b:$),p=Math.floor((t-new Date(i.end).getTime())/V);o.push(`Workouts in the last 4 weeks: ${r.length}; last one "${i.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else e.fitness?.workouts?.length&&o.push("No workouts logged in the last 4 weeks.");n&&o.push(...uo(e,n,t)),e.fitness?.routines?.length&&o.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(i=>i.name).join(", ")}`);let u=(e.goals||[]).filter(i=>!ce(i,e)).slice(0,5);u.length&&o.push(`Goals: ${u.map(i=>i.name).join("; ")}`),e.reasons?.length&&o.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(i=>typeof i=="string"?i:i.text).filter(Boolean).join("; ")}`);let h=(e.events||[]).filter(i=>!i.outcome&&i.date>=T(new Date(t))).slice(0,2);return h.length&&o.push(`Tough days coming up: ${h.map(i=>`${i.title} on ${Mt(i.date,{day:"numeric",month:"short"})}`).join("; ")}`),o.join(`
`).slice(0,4500)}var ho=()=>!!mt()?.user?.isAdmin,$o=10*60*1e3,bo=30,mo=2e5,fo=e=>Math.max(e.chat[e.chat.length-1]?.t||0,e.activeAt||0),go=e=>(e.find(t=>t.role==="me")?.text||e[0]?.text||"Chat").replace(/\s+/g," ").trim().slice(0,90);function Xt(e){let t=e.bot.chat.filter(n=>!n.failed).map(({sug:n,...o})=>o);if(t.length){let n={id:L(),start:t[0].t,end:t[t.length-1].t,title:go(t),chat:t,...e.bot.summary?{summary:e.bot.summary}:{}},o=0;e.bot.history=[n,...e.bot.history||[]].slice(0,bo).filter(l=>l===n||(o+=JSON.stringify(l).length)<=mo)}e.bot.chat=[],delete e.bot.summary,e.bot.activeAt=Date.now()}function Gt(){let e=I().bot;return X||!e?.chat?.length||Date.now()-fo(e)<$o?!1:(k(Xt),!0)}var yo=()=>{X||k(Xt)};function vo(e){X||k(t=>{let n=(t.bot.history||[]).findIndex(l=>l.id===e);if(n<0)return;let[o]=t.bot.history.splice(n,1);Xt(t),t.bot.chat=o.chat,o.summary&&(t.bot.summary=o.summary)})}var ko=e=>k(t=>{t.bot.history=(t.bot.history||[]).filter(n=>n.id!==e)}),X=!1;async function wo(e,t){let n=e.trim().slice(0,Oe);if(!n||X)return;Gt(),X=!0,t({thinking:!0,error:""});let o=L();k(l=>{l.bot.chat.push({id:o,role:"me",text:n,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-_t)}),await Qt(o,t)}var So=14,Me=6,Co=12;function xo(e,t,n){let o=e.findIndex(c=>c.id===n),l=t?.upto?e.findIndex(c=>c.id===t.upto)+1:0,a=e.slice(Math.max(0,l),o+1).filter(c=>!c.failed||c.id===n).slice(-io),d=a.length>=So?a[a.length-Me]:null;return{list:a,roll:d,rollUpto:d?a[a.length-Me-1].id:null}}async function Qt(e,t,n=!1){let o=I(),{list:l,roll:a,rollUpto:d}=xo(o.bot.chat,o.bot.summary,e),c=(o.bot.memory||[]).filter(i=>i.auto),r=o.bot.learn!==!1&&(o.bot.memory||[]).length>=Co&&c.length>=4&&!(Date.now()-(o.bot.tidyAt||0)<V),u="",h=new AbortController;ut={id:e,ctrl:h};try{let i=null,p=null,b=!1;if(await de("/bot/stream",{reqId:e,messages:l.map($=>({role:$.role,text:$.text})),context:o.bot.useData?po(o,Date.now(),await Jt().catch(()=>null)):"",botName:o.bot.name,library:await Do(),role:o.bot.role||"",touches:o.bot.touches||[],focus:o.bot.focus||[],memory:(o.bot.memory||[]).map($=>$.text),learn:o.bot.learn!==!1,summary:o.bot.summary?.text||"",...a?{rollBefore:a.text.slice(0,80)}:{},...r?{tidy:c.map($=>$.text)}:{}},$=>{$.t==="d"?(u+=$.x,t({live:u})):$.t==="reset"?(u="",t({live:u})):$.t==="done"?i=$:$.t==="error"&&(p=new Error($.error))},h.signal).catch($=>{if($.stopped||!$.offline||n||!navigator.onLine)throw $;b=!0}),!i&&!p&&!n&&(b||u))return t({live:""}),await new Promise($=>setTimeout($,1500)),await Qt(e,t,!0);if(!i)throw p||new Error(`${o.bot.name} couldn’t answer that. Try again.`);k($=>{let D=$.bot.chat.find(x=>x.id===e);D&&(delete D.failed,i.reaction&&(D.react=i.reaction)),i.summary&&d&&($.bot.summary={text:i.summary,upto:d}),r&&($.bot.tidyAt=Date.now()),i.tidy?.length&&$.bot.learn!==!1&&($.bot.memory=[...($.bot.memory||[]).filter(x=>!x.auto),...i.tidy.map(x=>({id:L(),text:x,auto:!0}))]);let E=$.bot.learn===!1?[]:(i.remember||[]).map(x=>({id:L(),text:x,auto:!0}));if(E.length){let x=[...$.bot.memory||[],...E];for(;x.length>12;){let O=x.findIndex(w=>w.auto&&!E.includes(w));x.splice(O>=0?O:0,1)}$.bot.memory=x}$.bot.chat.push({id:L(),rid:e,role:"bot",text:i.reply,t:Date.now(),...i.help&&i.help!=="none"?{help:i.help}:{},...i.suggestions?.length?{sug:i.suggestions}:{},...i.actions?.length?{acts:i.actions}:{},...E.length?{learned:E.map(x=>({id:x.id,text:x.text}))}:{}}),$.bot.chat=$.bot.chat.slice(-_t)}),i.reaction&&g(10),t({thinking:!1,live:"",error:"",left:i.left})}catch(i){if(i.stopped){k(p=>{let b=p.bot.chat.find($=>$.id===e);b&&delete b.failed,u.trim()&&p.bot.chat.push({id:L(),rid:e,role:"bot",text:u.trim(),t:Date.now(),stopped:!0}),p.bot.chat=p.bot.chat.slice(-_t)}),t({thinking:!1,live:"",error:""});return}i.data?.tooYoung&&k(p=>{p.bot.blocked=!0}),k(p=>{let b=p.bot.chat.find($=>$.id===e);b&&(b.failed=!0)}),t({thinking:!1,live:"",error:i.message})}finally{X=!1,ut?.id===e&&(ut=null)}}var ut=null;function Ao(){ut&&(g(10),ft("POST","/bot/stop",{reqId:ut.id}).catch(()=>{}),ut.ctrl.abort())}var Ie="",Jt=()=>import("./c-KV5WZGGY.js"),qe=e=>import("./c-DBV7Q6XL.js").then(t=>t.startWorkout(e)),Do=async()=>Ie||(Ie=(await Jt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Pe=(e,t,n={})=>k(o=>{let l=o.bot.chat.find(a=>a.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},n)}),We=(e,t)=>e.fitness.routines.find(n=>n.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Re={craving_mode:{icon:()=>s`<${Lt} g=${{icon:"waves"}} />`,c:"#5AC8FA",label:"Ride it out"},breathe:{icon:()=>s`<${Io} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>v.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>v.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>v.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>v.calendar(),c:"#5E5CE6",label:"Plan for it"}};function To(e,t,n,o){if(g(10),n.type==="craving_mode")Vt();else if(n.type==="breathe")Ht();else if(n.type==="check_in")location.hash="#checkin";else if(n.type==="start_routine"){let l=We(e,n.name);l?qe(l):C("That routine isn’t saved any more")}else if(n.type==="plan_ahead")dt({title:n.name,emoji:"📅",date:n.date&&n.date>=T()?n.date:T(K(new Date,1)),trigger:"",plan:n.note||""});else if(n.type==="log_craving"){let l=e.cravings.filter(a=>a.beaten).length+1;k(a=>a.cravings.push({id:L(),t:Date.now(),quitIds:a.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Pe(t.id,o),C(`Craving beaten. That’s ${l} 🛡️`)}}function Eo({s:e,m:t}){let n=(t.acts||[]).map((a,d)=>({a,i:d})),o=n.filter(({a})=>a.type!=="save_routine"&&Re[a.type]&&(a.type!=="start_routine"||We(e,a.name))),l=n.filter(({a})=>a.type==="save_routine"&&a.exercises?.length);return!o.length&&!l.length?null:s`
    ${l.map(({a,i:d})=>s`<${Mo} key=${d} s=${e} m=${t} a=${a} i=${d} />`)}
    ${o.length>0&&s`<div class="bot-btns">${o.map(({a,i:d})=>{let c=Re[a.type];return s`<button key=${d} class="bot-btn ${a.done?"done":""}" style=${`--c:${c.c}`} disabled=${a.done} onClick=${()=>To(e,t,a,d)}>
        <span class="bb-ic">${a.done?v.check():c.icon()}</span>${a.done?c.done||"Done":a.label||c.label}</button>`})}</div>`}`}var Fo=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Mo({s:e,m:t,a:n,i:o}){let[l,a]=y(null);M(()=>{Jt().then(a).catch(()=>{})},[]);let d=i=>l?l.exById(i,e).n:"…",c=n.rid&&e.fitness.routines.find(i=>i.id===n.rid),r=n.exercises.reduce((i,p)=>i+p.sets,0),u=()=>c||{name:n.name,ex:n.exercises.map(i=>({x:i.id,sets:i.sets,reps:i.reps}))},h=()=>{g(15);let i=L();k(p=>{p.fitness.routines.push({id:i,name:n.name,ex:n.exercises.map(b=>({x:b.id,sets:b.sets,reps:b.reps}))})}),Pe(t.id,o,{rid:i}),C("Saved to your routines in Fitness")};return s`<div class="bot-wo ai-card">
    <div class="bwo-head"><span class="bwo-ic">${v.dumbbell()}</span>
      <div><b>${n.name}</b><small>${n.exercises.length} ${n.exercises.length===1?"exercise":"exercises"} · ${r} sets</small></div></div>
    <ol class="bwo-list">${n.exercises.map((i,p)=>s`<li key=${p}><span class="bwo-n">${p+1}</span><span class="bwo-name">${d(i.id)}</span><span class="bwo-sets">${i.sets} × ${Fo(i.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${c?s`<span class="bwo-saved">${v.check()} Saved</span>`:s`<button class="bwo-save" onClick=${h}>Save as Routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{g(12),qe(u())}}>Start Now</button>
    </div>
  </div>`}var Io=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,jt=e=>`tel:${e.replace(/\s/g,"")}`;function Ro({kind:e}){return e==="crisis"?s`<div class="bot-help crisis" role="note">
      <b>${v.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${jt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?s`<div class="bot-help" role="note">
      <b>${v.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${jt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${jt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:s`<div class="bot-help soft" role="note">
    <b>${v.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Yt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,n)=>n%2?s`<b>${t}</b>`:t);function Zt({text:e}){let t=[],n=null;for(let o of String(e).split(`
`)){let l=o.trim(),a=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let c=a?"ul":"ol";(!n||n.type!==c)&&(n={type:c,items:[]},t.push(n)),n.items.push(a?a[1]:d[2])}else n=null,l&&t.push({type:"p",text:l})}return t.map(o=>o.type==="p"?s`<p>${Yt(o.text)}</p>`:o.type==="ul"?s`<ul class="rt-ul">${o.items.map(l=>s`<li><i class="rt-dot"></i><span>${Yt(l)}</span></li>`)}</ul>`:s`<ol class="rt-ol">${o.items.map((l,a)=>s`<li><span class="rt-n">${a+1}</span><span>${Yt(l)}</span></li>`)}</ol>`)}function Lo({s:e,m:t,onRetry:n,look:o,last:l,editable:a,onEdit:d}){let[c,r]=y(!1),u=H(null);M(()=>{if(!c)return;let i=p=>{u.current?.contains(p.target)||r(!1)};return document.addEventListener("pointerdown",i,!0),()=>document.removeEventListener("pointerdown",i,!0)},[c]);let h=i=>{g(8),k(p=>{let b=p.bot.chat.find($=>$.id===t.id);b&&(b.react=b.react===i?void 0:i)}),r(!1)};return t.role==="me"?s`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&s`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&s`<button class="bot-retry" onClick=${()=>n(t.id)}>${v.refresh()} Not sent. Tap to try again</button>`}
        ${a&&!t.failed&&s`<button class="bot-edit" onClick=${()=>d(t)}><${Wo} /> Edit</button>`}
      </div>
    </div>`:s`<div class="bot-msg bot">
    <${tt} look=${o} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${Zt} text=${t.text} />${t.stopped&&s`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&s`<${Ro} kind=${t.help} />`}
      ${t.acts?.length>0&&s`<${Eo} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(i=>(e.bot.memory||[]).some(p=>p.id===i.id)).map(i=>s`<div class="bot-learned" key=${i.id}>
        <span>${v.check()} Remembered: ${i.text}</span>
        <button class="link sm" onClick=${()=>{g(),k(p=>{p.bot.memory=(p.bot.memory||[]).filter(b=>b.id!==i.id)}),C("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!c&&s`<button class="bot-mine" onClick=${()=>r(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${c?s`<div class="bot-pick" role="group" aria-label="React">${co.map(i=>s`<button class=${t.react===i?"on":""} onClick=${()=>h(i)} aria-label=${`React ${i}`}>${i}</button>`)}</div>`:!t.react&&s`<button class="bot-react-btn" onClick=${()=>r(!0)} aria-label="Add a reaction"><${Ne} /> React</button>`}
        ${!c&&t.rid&&(l||t.vote)&&s`<${Oo} m=${t} />`}
        ${!c&&s`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>qo(t.text)}><${Po} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&s`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Bo.map(([i,p])=>s`<button key=${i} onClick=${()=>Ut(t,-1,i)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Bo=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function Ut(e,t,n){g(8);let o=n?t:e.vote===t?0:t;k(l=>{let a=l.bot.chat.find(d=>d.id===e.id);a&&(a.vote=o||void 0,a.why=n||void 0)}),n?C("Thanks. That helps Renu get better"):o===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),ft("POST","/bot/feedback",{reqId:e.rid,vote:o,...n?{reason:n}:{}}).catch(()=>{})}function Oo({m:e}){let t=n=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${n?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return s`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>Ut(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>Ut(e,-1)}>${t(!0)}</button>
  </span>`}async function qo(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{let o=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});o.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(o),o.select(),o.setSelectionRange(0,t.length);try{n=document.execCommand("copy")}catch{n=!1}o.remove()}n?(g(8),C("Copied")):C("Couldn’t copy on this phone")}var Po=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,Wo=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,No=()=>s`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,Ne=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Ho=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,jo=[{id:"coach",l:"Coach",d:"Practical, next steps"},{id:"friend",l:"Friend",d:"Warm and on your side"},{id:"mentor",l:"Mentor",d:"Calm, big-picture"},{id:"cheer",l:"Cheerleader",d:"Upbeat, celebrates wins"}],Yo=[{id:"funny",l:"Funny",d:"Light, kind humour",icon:()=>Ne()},{id:"short",l:"Short Answers",d:"A few sentences",icon:()=>Ko()},{id:"tough",l:"Tough Love",d:"Holds you to your goals",icon:()=>v.medal()},{id:"science",l:"Science-Backed",d:"The why behind the advice",icon:()=>_o()}],Kt=2,Ko=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h9M5 16h6"/></svg>`,_o=()=>s`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a2 2 0 0 0 1.8 2.8h9.4a2 2 0 0 0 1.8-2.8l-5-9V3.5"/><path d="M8 15h8"/></svg>`,zo=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Go(e,t){let n=c=>t.includes(c),o={coach:"Right, let’s handle this. Ten slow breaths, then a glass of water.",friend:"Ah, I get it, these are rough. Let’s breathe through it together.",mentor:"This feeling is a wave. Breathe slowly and watch it rise and fall.",cheer:"You’ve beaten every one so far, and you’ll beat this one too! Ten slow breaths."}[e]||"Let’s ride this out. Try ten slow breaths.";if(n("short"))return o;let l=n("science")?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",a=n("tough")?" You made a promise to yourself. Keep it.":"",d=n("funny")?" Your lungs are already writing you a thank-you note.":"";return`${o}${l}${a}${d}`}function Le(){g(),P(e=>s`<${Uo} close=${e} />`,{tall:!0})}function Uo({close:e}){let[t,n]=y(I());return M(()=>wt(n),[]),s`<${q} title="Personality" right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body bot-psheet"><${Vo} s=${t} /></div>`}function Vo({s:e}){let[t,n]=y(""),o=e.bot,l=o.touches||[],a=r=>{g(6),k(u=>Object.assign(u.bot,r))},d=r=>{let u=l.includes(r);if(!u&&l.length>=Kt){C(`Pick up to ${Kt}. Turn one off first.`);return}a({touches:u?l.filter(h=>h!==r):[...l,r]})},c=()=>{let r=t.trim().slice(0,120);r&&(g(10),k(u=>{u.bot.memory=[...u.bot.memory||[],{id:L(),text:r}].slice(-12)}),n(""))};return s`<div class="bot-personality">
      <section class="group">
        <h2 class="group-h">Who ${o.name} is</h2>
        <div class="role-grid" role="radiogroup" aria-label=${`Who ${o.name} is`}>
          ${jo.map(r=>{let u=o.role===r.id;return s`<button key=${r.id} class="role-card ${u?"on":""}" role="radio" aria-checked=${u}
            onClick=${()=>a({role:u?"":r.id})}>
            <${tt} look=${o.look} size=${46} face=${r.id} />
            <b>${r.l}</b><small>${r.d}</small>
            ${u&&s`<span class="role-tick">${v.check()}</span>`}
          </button>`})}
        </div>
        <p class="group-f">Pick one, or none for ${o.name}’s usual self.</p>
      </section>

      <${S} header="Touches" footer=${`Up to ${Kt}. Safety and accuracy always come first, whatever you pick.`}>
        ${Yo.map(r=>s`<${B} key=${r.id} icon=${r.icon()} tint="#AEB6C6" title=${r.l} sub=${r.d}>
          <${lt} on=${l.includes(r.id)} onChange=${()=>d(r.id)} label=${r.l} /></${B}>`)}
        <div class="pad coach-example"><${tt} look=${o.look} size=${26} face=${o.role||""} /><p>${Go(o.role,l)}</p></div>
      </${S}>

      <${S} header="Focus on" footer=${`${o.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${zo.map(r=>{let u=(o.focus||[]).includes(r.id);return s`<button key=${r.id} class="chip big ${u?"on":""}" style="--c:#30D158"
          onClick=${()=>{g(),k(h=>{let i=h.bot.focus||[];h.bot.focus=u?i.filter(p=>p!==r.id):[...i,r.id]})}}>${r.l}</button>`})}</div>
      </${S}>

      <${S} header=${`Things ${o.name} remembers`} footer=${`${o.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(o.memory||[]).map(r=>s`<div class="row coach-mem" key=${r.id}><span class="row-main"><span class="row-title">${r.text}</span>${r.auto&&s`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${r.text}”`} onClick=${()=>{g(),k(u=>{u.bot.memory=(u.bot.memory||[]).filter(h=>h.id!==r.id)})}}>${v.trash()}</button></div>`)}
        ${(o.memory||[]).length<12&&s`<form class="row coach-add" onSubmit=${r=>{r.preventDefault(),c()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${r=>n(r.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${B} icon=${v.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${o.name} saves useful things you tell it`}><${lt} on=${o.learn!==!1} onChange=${r=>a({learn:r})} label="Learn from our chats" /></${B}>
      </${S}>
      <${S} header="Look">
        <div class="bot-looks">${zt.map(r=>s`<button class="bot-look ${o.look===r.id?"on":""}" onClick=${()=>a({look:r.id})} aria-pressed=${o.look===r.id}>
          <${tt} look=${r.id} size=${48} /><small>${r.name}</small></button>`)}</div>
      </${S}>

      <${S} header="Personal" footer=${`${o.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${B} icon=${v.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${lt} on=${o.useData} onChange=${r=>a({useData:r})} label="Use my Renuvia data" /></${B}>
      </${S}>
      <${S}>
        <${B} icon=${v.trash()} danger title="Clear chat" onClick=${()=>ct({title:"Clear chat?",text:`This deletes your messages with ${o.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{k(r=>{r.bot.chat=[],delete r.bot.summary}),C("Chat cleared")}})} />
        ${(o.history||[]).length>0&&s`<${B} icon=${v.trash()} danger title="Delete chat history" onClick=${()=>ct({title:"Delete chat history?",text:`This deletes all ${o.history.length} past chats on all your devices. Your current chat and the things ${o.name} remembers stay.`,confirm:"Delete History",onConfirm:()=>{k(r=>{r.bot.history=[]}),C("History deleted")}})} />`}
      </${S}>
    </div>`}var Xo=e=>{let t=lo(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function Qo(){let[e,t]=y(!0);return M(()=>{let n=0,o=()=>{n=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{n||(n=requestAnimationFrame(o))};window.addEventListener("scroll",l,{passive:!0});let a=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),n&&cancelAnimationFrame(n)}},[]),e}function Jo(){let[e,t]=y({kb:0,vb:0});M(()=>{let o=window.visualViewport;if(!o)return;let l=()=>t(r=>{let u=Math.max(0,Math.round(window.innerHeight-o.height-o.offsetTop)),h=Math.round(o.offsetTop+o.height);return r.kb===u&&r.vb===h?r:{kb:u,vb:h}}),a,d,c=()=>{l(),clearTimeout(a),clearTimeout(d),a=setTimeout(l,120),d=setTimeout(l,450)};return o.addEventListener("resize",c),o.addEventListener("scroll",c),window.addEventListener("resize",c),window.addEventListener("focusin",c),window.addEventListener("focusout",c),l(),()=>{clearTimeout(a),clearTimeout(d),o.removeEventListener("resize",c),o.removeEventListener("scroll",c),window.removeEventListener("resize",c),window.removeEventListener("focusin",c),window.removeEventListener("focusout",c)}},[]);let n=e.kb>80?e.kb:0;return M(()=>(document.documentElement.classList.toggle("kb-open",n>0),()=>document.documentElement.classList.remove("kb-open")),[n>0]),{kb:n,vb:e.vb}}var Zo=e=>e?"Thinking…":navigator.onLine?"":"Offline";function ts(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>Vt():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Ht():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var es=[{open:()=>Vt(),t:"I’m craving",sub:"Ride it out together",icon:()=>s`<${Lt} g=${{icon:"waves"}} />`,c:"#5AC8FA"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>v.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>v.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>s`<${Ho} />`,c:"#A26BFF"}];function os({s:e,name:t,onAsk:n}){let o=mt()?.user?.firstName,l=e.quits[0],a=l?Math.floor(_(l)/V):null,d=!!e.checkins[T()]?.mood,c=Ft(new Date).getTime(),r=(e.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=c).length;return s`<div class="bot-welcome">
    <h2>Hi${o?` ${o}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&s`<div><b>${a}</b><small>${a===1?"Day":"Days"} ${l.label} Free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${r}</b><small>${r===1?"Workout":"Workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${es.map(u=>s`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():n(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}var Be=e=>{let t=new Date(e),n=T(new Date),o=T(t),l=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return o===n?`Today, ${l}`:o===T(K(new Date,-1))?`Yesterday, ${l}`:`${Mt(t,{weekday:"short",day:"numeric",month:"short"})}, ${l}`};function ss({s:e,onBack:t}){let n=e.bot,[o,l]=y(null),a=n.history||[],d=o&&a.find(c=>c.id===o);if(d){let c=()=>{g(10),vo(d.id),t()},r=()=>ct({title:"Delete this chat?",text:`It comes out of your history on all your devices. Things ${n.name} remembers stay.`,confirm:"Delete Chat",onConfirm:()=>{ko(d.id),l(null),C("Chat deleted")}});return s`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${()=>{g(),l(null)}}>${v.chevron()} All chats</button>
      <p class="bot-hist-when">${Be(d.start)}</p>
      <div class="bot-chat read">
        ${d.chat.map(u=>u.role==="me"?s`<div class="bot-msg me" key=${u.id}><div class="bot-col"><div class="bot-bubble">${u.text}</div></div></div>`:s`<div class="bot-msg bot" key=${u.id}><${tt} look=${n.look} size=${30} /><div class="bot-col"><div class="bot-text"><${Zt} text=${u.text} /></div></div></div>`)}
      </div>
      <button class="btn block big bot-hist-go" onClick=${c}>Continue This Chat</button>
      <button class="fx-discard" onClick=${r}>Delete Chat</button>
    </div>`}return s`<div class="bot-hist">
    ${n.chat.length>0&&s`<button class="btn block bot-hist-go" onClick=${()=>{g(10),yo(),t()}}>${v.plus()} New Chat</button>`}
    ${a.length?s`<${S} footer=${`A new chat starts after 10 minutes away. ${n.name} still remembers what’s in Personality, in every chat.`}>
      ${a.map(c=>s`<button class="row tap bot-hist-row" key=${c.id} onClick=${()=>{g(),l(c.id),window.scrollTo(0,0)}}>
        <span class="row-main"><span class="row-title">${c.title}</span><span class="row-sub">${Be(c.start)} · ${c.chat.length} ${c.chat.length===1?"message":"messages"}</span></span>
        <span class="row-chev">${v.chevron()}</span></button>`)}
    <//>`:s`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${n.name} starts a new chat and the old one is kept here.</p>`}
  </div>`}function Bs({s:e}){let t=e.bot,[n,o]=y({thinking:X,error:"",left:null}),[l,a]=y(""),{kb:d,vb:c}=Jo(),[r,u]=y(!1);M(()=>{document.documentElement.classList.toggle("typing",r)},[r]),M(()=>()=>document.documentElement.classList.remove("typing"),[]);let h=H(null),[i,p]=y("chat"),b=H(null),$=H(null),D=rt(e.profile),E=!ho(),x=E||t.blocked||D!=null&&D<18,O=t.chat.length,w=f=>o(m=>({...m,...f}));M(()=>{Gt();let f=()=>{document.visibilityState==="visible"&&Gt()};return document.addEventListener("visibilitychange",f),()=>document.removeEventListener("visibilitychange",f)},[]);let j=H(!0);yt(()=>{O&&j.current?requestAnimationFrame(()=>b.current?.scrollIntoView({block:"end"})):O&&b.current?.scrollIntoView({block:"end",behavior:"smooth"}),j.current=!1},[O,n.thinking]),yt(()=>{n.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&b.current?.scrollIntoView({block:"end"})},[n.live]),yt(()=>{O&&b.current?.scrollIntoView({block:"end"});let f=$.current;if(!f||document.activeElement!==f)return;let m=()=>{if(document.activeElement===f){let U=f.selectionStart,Z=f.selectionEnd;f.setSelectionRange(U,Z)}},A=requestAnimationFrame(m),N=setTimeout(m,320);return()=>{cancelAnimationFrame(A),clearTimeout(N)}},[d,r]);let Y=f=>wo(f,w),gt=f=>{let m=ts(f);m?(g(10),m()):Y(f)},pt=()=>{if(n.thinking||!l.trim())return;let f=l;a(""),$.current&&($.current.style.height=""),Y(f)},et=f=>{g(8),k(m=>{let A=m.bot.chat.findIndex(N=>N.id===f.id);A>=0&&m.bot.chat.splice(A)}),a(f.text),requestAnimationFrame(()=>{let m=$.current;m&&(m.focus(),m.style.height="",m.style.height=Math.min(120,m.scrollHeight)+"px",m.setSelectionRange(m.value.length,m.value.length))})},z=f=>{X||(w({thinking:!0,error:""}),X=!0,Qt(f,w))},ot=Zo(n.thinking),st=Qo(),nt=t.chat[t.chat.length-1],J=!n.thinking&&!x&&t.agreedAt&&nt?.role==="bot"&&nt.sug?.length?nt.sug:[],F=!x&&!!t.agreedAt,ht=f=>{f!==i&&(g(),p(f),window.scrollTo(0,0))},$t=s`<header class="bot-head">
    <span class="bot-aura float ${n.thinking?"busy":""}" role=${F?"button":void 0} tabindex=${F?0:void 0} aria-label=${F?`Customise ${t.name}'s personality`:void 0} onClick=${()=>F&&Le()}><${tt} look=${t.look} size=${64} thinking=${n.thinking} alive />${F&&s`<span class="bot-face-edit" aria-hidden="true">${v.pencil()}</span>`}</span>
    <div class="bot-who island ${n.thinking?"busy":""} ${F?"tappable":""}" key=${ot} role=${F?"button":void 0} tabindex=${F?0:void 0} onClick=${()=>F&&Le()}>
      <div class="bot-name">${t.name}</div>
      ${ot&&s`<div class="bot-status ${n.thinking?"busy":ot==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${ot}</div>`}
    </div>
    ${F&&s`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["history","History"]].map(([f,m])=>s`<button key=${f} role="tab" aria-selected=${i===f} class=${i===f?"on":""} onClick=${()=>ht(f)}>${m}</button>`)}
    </div>`}
  </header>`,G;if(E)G=s`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(x)G=s`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(i==="history")G=s`<${ss} s=${e} onBack=${()=>ht("chat")} />`;else{let f=t.chat[t.chat.length-1]?.id,m=[...t.chat].reverse().find(A=>A.role==="me")?.id;G=s`<div class="bot-chat">
      ${!O&&s`<${os} s=${e} name=${t.name} onAsk=${Y} />`}
      ${t.chat.map(A=>s`<${Lo} key=${A.id} s=${e} m=${A} look=${t.look} onRetry=${z} last=${A.id===f&&!n.thinking}
        editable=${A.id===m&&!n.thinking} onEdit=${et} />`)}
      ${n.thinking&&s`<div class="bot-msg bot"><${tt} look=${t.look} size=${30} thinking /><div class="bot-col">${n.live?s`<div class="bot-text live" aria-live="polite"><${Zt} text=${n.live} /></div>`:s`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${n.error&&s`<p class="bot-err">${n.error}</p>`}
      ${n.left!=null&&n.left<=10&&s`<p class="bot-note">${n.left} ${n.left===1?"message":"messages"} left today</p>`}
      <div ref=${b} class="bot-end ${J.length?"with-sugs":""}"></div>
    </div>`}else{let f=(m,A,N,U)=>s`<div class="bot-point"><span class="bp-ic" style=${`--c:${A}`}>${m}</span><div><b>${N}</b><small>${U}</small></div></div>`;G=s`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${f(v.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${f(v.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${f(v.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{g(10),k(m=>{m.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let At=!x&&!!t.agreedAt&&i==="chat";return s`<div class=${`bot-page ${n.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Xo("night")} aria-hidden="true"><i class="glow g1"></i><i class="glow g2"></i><i class="glow g3"></i><i class="glow g4"></i></div>
    ${$t}
    ${G}
    ${At&&s`<form ref=${h} class=${`bot-compose ${n.thinking?"thinking":""}`} style=${(r||d)&&c?`top:${Math.max(8,c-(h.current?.offsetHeight||64)-8)}px;bottom:auto`:""} onSubmit=${f=>{f.preventDefault(),pt()}}>
      ${J.length>0&&s`<div class=${`bot-sugs dock ${st?"":"away"}`} key=${nt.id} aria-hidden=${!st}>${J.map(f=>s`<button type="button" class="bot-sug" onClick=${()=>gt(f)}>${f}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${$} rows="1" onFocus=${()=>{u(!0),setTimeout(()=>b.current?.scrollIntoView({block:"end"}),350)}} onBlur=${()=>u(!1)} maxlength=${Oe} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${f=>{a(f.target.value),f.target.style.height="",f.target.style.height=Math.min(120,f.target.scrollHeight)+"px"}}
          onKeyDown=${f=>{f.key==="Enter"&&!f.shiftKey&&!("ontouchstart"in window)&&(f.preventDefault(),pt())}}></textarea>
        ${n.thinking?s`<button class="bot-send stop" type="button" onClick=${Ao} aria-label="Stop">${No()}</button>`:s`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{we as a,ls as b,cs as c,Ve as d,$s as e,Ht as f,oo as g,tt as h,po as i,ho as j,Xo as k,Bs as l};
