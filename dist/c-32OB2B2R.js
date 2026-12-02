/*r1*/
import{i as ve,q as ke}from"./c-I4D3LNZ2.js";import{a as be,b as me,d as fe,g as ge,m as ct,t as ye}from"./c-G7TYAF55.js";import{aa as de,c as ft,f as gt,g as ce,ga as ue,ha as Bt}from"./c-IJ7JMKLI.js";import{c as Rt,d as L,e as Ot}from"./c-J4PUPDJO.js";import{$ as Lt,Aa as g,Ba as pe,Ca as v,D as kt,G as T,Ga as P,H as it,Ja as R,K,L as oe,La as he,M as It,Ma as lt,N as Mt,Na as S,O as wt,Oa as B,P as M,R as E,S as St,Sa as $e,Ta as x,V as k,aa as j,b as y,c as I,d as vt,e as U,f as o,fa as ne,ha as ae,i as mt,ja as ie,ka as re,oa as rt,s as X,t as te,u as ee,v as se,xa as le,y as Ft}from"./c-JOKUTVVZ.js";var Wt=864e5,Ct=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function we(e,t=E()){if(e.unlock?.type==="date")return it(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let n=t.quits.find(s=>s.id===e.unlock.quitId)||t.quits[0];return n?Lt(n).getTime()+e.unlock.days*Wt:null}return null}var xe=(e,t,n=Date.now())=>e.unlock?.type==="sos"||we(e,t)!=null&&n>=we(e,t);function Se(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${Ct(it(e.unlock.date))}`;let n=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],s=mt.find(l=>l.days===e.unlock?.days);return`Opens at ${s?s.label:`${e.unlock?.days} days`}${n?` ${n.label} free`:""}`}function lo({s:e}){let t=Date.now(),n=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&xe(l,e,t));if(!n.length)return null;let s=n[0];return o`<section class="group">
    <button class="card letter-card tap" onClick=${()=>xt(s.id)}>
      <span class="lc-env" aria-hidden="true">${L("ui:mail")}</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${Ct(s.at)}. It just unlocked.${n.length>1?` (${n.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function Ae(e){let t=e.letters.filter(n=>n.unlock?.type==="sos");return t.length?t.find(n=>!n.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function co(){g(),P(e=>o`<${He} close=${e} />`,{tall:!0})}function He({close:e}){let[t,n]=y(E());I(()=>St(a=>n(a)),[]);let s=Date.now(),l=[...t.letters].sort((a,d)=>d.at-a.at);return o`
    <${R} title="Letters to future you" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?o`<${$e} icon=${v.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>qt()} />`:o`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>qt()}>${v.pencil()} Write a Letter</button>`}
      ${l.length>0&&o`<${S} header="Your letters">
        ${l.map(a=>{let d=xe(a,t,s);return o`<${B} key=${a.id} icon=${L(d?a.openedAt?"book-open":"ui:mail":"ui:lock")} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${Ct(a.at)}${a.audio?" · voice":""}`} sub=${d&&a.unlock?.type!=="sos"?a.openedAt?"Opened":"Ready to open":Se(a,t)}
            chevron=${d} onClick=${d?()=>xt(a.id):()=>x(`${Se(a,t)}. No peeking.`)} />`})}
      <//>`}
    </div>`}var Ye=e=>!!ft()?.user?.isAdmin&&!e.bot?.blocked&&!(rt(e.profile)!=null&&rt(e.profile)<18)&&!!e.bot?.agreedAt,Ke=[{k:"why",q:"Why did you start?",ideas:["My health","My family","The money","To feel in control"]},{k:"hard",q:"What’s been hardest?",ideas:["Evenings","Stress at work","Friends who still use","Boredom"]},{k:"remember",q:"What should future you remember?",ideas:["You can do hard things","Cravings pass","Why you started","How far you’ve come"]}],je=[{mode:"warmer",l:"Warmer"},{mode:"shorter",l:"Shorter"},{mode:"spelling",l:"Fix Spelling"}];function _e({text:e,setText:t,when:n}){let[s,l]=y({why:"",hard:"",remember:""}),[a,d]=y(""),[c,r]=y(null),u=async i=>{if(!a){g(10),d(i);try{let p=await gt("POST","/bot/letter",i==="write"?{mode:i,answers:s,when:n}:{mode:i,text:e,when:n});r(e),t(p.text),g([15,30,15]),x(i==="write"?"Renu wrote a draft. Make it yours":"Done. Undo if you liked it before")}catch(p){x(p.message||"Renu couldn’t help with that. Try again")}finally{d("")}}},$=Object.values(s).some(i=>i.trim());return o`<div class=${`card ai-card lw ${a?"busy":""}`}>
    <div class="rb-k">${v.sparkle()} Write with Renu</div>
    ${e.trim()?o`<p class="lw-sub">Want Renu to touch it up?</p>
      <div class="lw-polish">${je.map(i=>o`<button key=${i.mode} class="btn sm lw-p" disabled=${!!a} onClick=${()=>u(i.mode)}>${a===i.mode?"…":i.l}</button>`)}
        ${c!=null&&o`<button class="btn sm lw-p undo" disabled=${!!a} onClick=${()=>{g(),t(c),r(null)}}>${v.undo()} Undo</button>`}</div>`:o`
      ${Ke.map(i=>o`<div class="lw-q" key=${i.k}>
        <label class="lw-l" for=${`lw-${i.k}`}>${i.q}</label>
        <input id=${`lw-${i.k}`} class="rb-in" maxlength="300" placeholder="A few words is enough" value=${s[i.k]} disabled=${!!a}
          onInput=${p=>l(m=>({...m,[i.k]:p.target.value}))} />
        <div class="rb-ideas">${i.ideas.map(p=>o`<button key=${p} type="button" disabled=${!!a} onClick=${()=>{g(4),l(m=>({...m,[i.k]:m[i.k].trim()?`${m[i.k].trim()}, ${p.toLowerCase()}`:p}))}}>${p}</button>`)}</div>
      </div>`)}
      <button class="btn block rb-go lw-go" disabled=${!$||!!a} onClick=${()=>u("write")}>${a==="write"?"Writing…":"Write My Letter"}</button>`}
  </div>`}function qt(){P(e=>o`<${Ge} close=${e} />`,{tall:!0})}function Ge({close:e}){let t=E(),s=t.quits.filter(w=>Lt(w).getTime()<=Date.now()).sort((w,C)=>j(C)-j(w))[0]||t.quits[0],l=s?j(s)/Wt:0,a=mt.filter(w=>w.days>l&&w.days>=7),[d,c]=y(s&&a.length?"days":"sos"),[r,u]=y(a[0]?.days||30),[$,i]=y(T(K(new Date,30))),[p,m]=y(""),h=p.trim()&&(d!=="date"||$>T()),O=()=>{if(!h)return;g(20);let w=d==="days"?{type:d,days:r,quitId:s?.id}:d==="date"?{type:d,date:$}:{type:"sos"};k(C=>{C.letters=[...C.letters,{id:M(),at:Date.now(),text:p.trim().slice(0,2e3),audio:null,unlock:w,openedAt:null}]}),x("Sealed. Future you will thank you"),e()};return o`
    <${R} title="Write to future you" left=${o`<button class="link" onClick=${e}>Cancel</button>`} right=${o`<button class="link b" disabled=${!h} onClick=${O}>Seal</button>`} />
    <div class="sheet-body">
      ${Ye(t)&&o`<${_e} text=${p} setText=${m}
        when=${d==="days"?`when they reach ${mt.find(w=>w.days===r)?.label||`${r} days`} free`:d==="date"?`on ${$}`:"in the middle of a craving, from Craving SOS"} />`}
      <${S} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${p} onInput=${w=>m(w.target.value)}></textarea>
      <//>
      <${S} header="When should it open?">
        <div class="pad"><${he} options=${[...s&&a.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${c} /></div>
        ${d==="days"&&o`<div class="chip-row pad-chips">${a.map(w=>o`<button key=${w.days} class="chip ${r===w.days?"on":""}" style="--c:#FF375F" onClick=${()=>{g(),u(w.days)}}>${w.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${mt.find(w=>w.days===r)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&o`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${T(K(new Date,1))} value=${$} onInput=${w=>i(w.target.value)} /></span></label>`}
        ${d==="sos"&&o`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function xt(e){P(t=>o`<${ze} id=${e} close=${t} />`,{tall:!0})}function ze({id:e,close:t}){let s=E().letters.find(r=>r.id===e),[l,a]=y(!1);if(I(()=>{if(!s)return;let r=setTimeout(()=>{a(!0),g(20)},650);return s.openedAt||k(u=>{u.letters=u.letters.map($=>$.id===e?{...$,openedAt:Date.now()}:$)}),()=>clearTimeout(r)},[]),!s)return o`<${R} title="Letter" right=${o`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-s.at)/Wt);return o`
    <${R} title="From past you" left=${o`<button class="link danger" onClick=${()=>ct({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{k(r=>{r.letters=r.letters.filter(u=>u.id!==e)}),t()}})}>Delete</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">${L("ui:mail")}</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${Ct(s.at)}${d>0?` · ${d} day${d===1?"":"s"} ago`:""}</div>
          ${s.audio&&o`<audio controls autoplay src=${s.audio} preload="auto"></audio>`}
          ${s.text&&o`<p class="lp-text">${s.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(qt,350)}}>Write the Next One</button>
    </div>`}var Te=e=>it(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ue(){g(),P(e=>o`<${Ve} close=${e} />`,{tall:!0})}function Ve({close:e}){let[t,n]=y(E()),s=()=>n(E()),l=T(),a=t.events.filter(c=>c.date>=l&&!c.outcome).sort((c,r)=>c.date.localeCompare(r.date)),d=X.filter(c=>t.plans[c]);return o`
    <${R} title="Plan ahead" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${S} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${a.map(c=>o`<${B} key=${c.id} icon=${L("ui:calendar")} iconBg="#FF9F0A" title=${c.title} detail=${c.date===l?"Today":Te(c.date)} chevron
          onClick=${()=>dt(c,s)} />`)}
        <${B} icon=${v.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>dt(null,s)} />
      <//>
      <${S} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(c=>o`<${B} key=${c} icon=${L("ui:compass")} iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${t.plans[c]}`} chevron onClick=${()=>Nt(c,s)} />`)}
        ${X.filter(c=>!t.plans[c]).length>0&&o`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${X.filter(c=>!t.plans[c]).map(c=>o`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>Nt(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Nt(e,t){P(n=>o`<${Qe} trigger=${e} close=${()=>{n(),t?.()}} />`)}function Qe({trigger:e,close:t}){let[n,s]=y(E().plans[e]||""),l=()=>{g(12),k(a=>{a.plans={...a.plans},n.trim()?a.plans[e]=n.trim().slice(0,120):delete a.plans[e]}),x(n.trim()?"Plan saved":"Plan removed"),t()};return o`
    <${R} title=${`If: ${e.toLowerCase()}`} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${a=>s(a.target.value)}></textarea>
      <//>
      <${S} header="Ideas">
        <div class="chip-row">${(kt[e]||kt.Other).map(a=>o`<button key=${a} class="chip ${n===a?"on":""}" style="--c:#5E5CE6" onClick=${()=>{g(),s(a)}}>${a}</button>`)}</div>
      <//>
      ${E().plans[e]&&o`<button class="btn btn-plain danger block" onClick=${()=>{s(""),k(a=>{a.plans={...a.plans},delete a.plans[e]}),x("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function dt(e,t){P(n=>o`<${Xe} ev=${e} close=${()=>{n(),t?.()}} />`,{tall:!0})}function Xe({ev:e,close:t}){let n=!!e?.id,[s,l]=y(e||{title:"",emoji:"🎉",date:T(K(new Date,1)),trigger:"",plan:""}),a=$=>i=>l({...s,[$]:i.target.value}),d=s.title.trim()&&s.date,c=()=>{if(!d)return;g(12);let $={...s,title:s.title.trim().slice(0,40),plan:(s.plan||"").trim().slice(0,160)};k(i=>{n?i.events=i.events.map(p=>p.id===e.id?{...p,...$}:p):i.events=[...i.events,{...$,id:M(),outcome:null}]}),x(n?"Saved":"Added. You’ll get a reminder the evening before"),t()},r=s.trigger?kt[s.trigger]||[]:[],u=s.trigger&&E().plans[s.trigger];return o`
    <${R} title=${n?"Tough day":"Add a tough day"} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!d} onClick=${c}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="What’s happening?">
        <div class="ev-title">
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${s.title} onInput=${a("title")} /></div>
      <//>
      <${S} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${T()} value=${s.date} onInput=${a("date")} /></span></label>
      <//>
      <${S} header="What might set you off?">
        <div class="chip-row">${X.map($=>o`<button key=${$} class="chip ${s.trigger===$?"on":""}" style="--c:#FF9F0A" onClick=${()=>{g(),l({...s,trigger:s.trigger===$?"":$})}}>${$}</button>`)}</div>
      <//>
      <${S} header="My plan" footer=${u&&!s.plan?o`Your if-then plan for ${s.trigger.toLowerCase()}: <b>${u}</b>. <button class="link sm" onClick=${()=>l({...s,plan:u})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${s.plan} onInput=${a("plan")}></textarea>
        ${r.length>0&&o`<div class="chip-row pad-chips">${r.map($=>o`<button key=${$} class="chip" style="--c:#FF9F0A" onClick=${()=>{g(),l({...s,plan:s.plan?`${s.plan.replace(/[.\s]*$/,"")}. ${$}`:$})}}>＋ ${$}</button>`)}</div>`}
      <//>
      ${n&&o`<button class="btn btn-plain danger block" onClick=${()=>{k($=>{$.events=$.events.filter(i=>i.id!==e.id)}),x("Removed"),t()}}>Delete</button>`}
    </div>`}function fo({s:e}){let t=T(),n=T(K(new Date,-3)),s=T(K(new Date,14)),l=e.events.filter(r=>!r.outcome&&r.date<t&&r.date>=n),a=e.events.filter(r=>!r.outcome&&r.date===t),d=e.events.filter(r=>!r.outcome&&r.date>t&&r.date<=s).sort((r,u)=>r.date.localeCompare(u.date));if(!l.length&&!a.length&&!d.length)return null;let c=(r,u)=>{g(u==="quit"?20:10),k($=>{$.events=$.events.map(i=>i.id===r.id?{...i,outcome:u}:i)}),x(u==="quit"?`You got through ${r.title}. That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return o`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ue}>See all</button></div>
    <div class="stack">
      ${l.map(r=>o`<div class="card ev-card ask" key=${r.id}>
        <div class="ev-top"><span class="ev-e">${L("ui:calendar")}</span><span class="row-main"><b>How did ${r.title} go?</b><small>${Te(r.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(r,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>c(r,"slip")}>I Slipped</button></div>
      </div>`)}
      ${a.map(r=>o`<button class="card ev-card today tap" key=${r.id} onClick=${()=>dt(r)}>
        <div class="ev-top"><span class="ev-e">${L("ui:calendar")}</span><span class="row-main"><span class="ev-k">Today</span><b>${r.title}</b></span></div>
        ${r.plan?o`<p class="ev-plan"><span>Your plan</span>${r.plan}</p>`:o`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&o`<div class="card list">${d.map(r=>{let u=oe(new Date,it(r.date));return o`<${B} key=${r.id} icon=${L("ui:calendar")} iconBg="#FF9F0A" title=${r.title} detail=${u===1?"Tomorrow":`in ${u} days`} chevron onClick=${()=>dt(r)} />`})}</div>`}
    </div>
  </section>`}function De({s:e,picked:t,onPick:n}){let s=t.map(a=>e.plans[a]&&{t:a,p:e.plans[a]}).filter(Boolean)[0],l=[...X].sort((a,d)=>(e.plans[d]?1:0)-(e.plans[a]?1:0));return o`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(a=>o`<button key=${a} class="chip sm ${t.includes(a)?"on":""} ${e.plans[a]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{g(),n(a)}}>${a}</button>`)}</div>
    ${s?o`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:t.length>0?o`<button class="link sm sos-plan-add" onClick=${()=>Nt(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Je=300,Ze=["Breathe in","Hold","Breathe out"];function Ht(){P(e=>o`<${ts} close=${e} />`,{tall:!0})}function ts({close:e}){let t=E(),[n]=y(Date.now()),s=pe(250),[l,a]=y("ride"),[d,c]=y("breathe"),[r,u]=y(!0),[$,i]=y(t.quits.map(b=>b.id)),[p,m]=y([]),[h,O]=y([]),[w,C]=y(0),q=(s-n)/1e3,N=Math.max(0,Je-Math.floor(q)),pt=q%14,Y=pt<4?0:pt<8?1:2,yt=U(Y);I(()=>{l==="ride"&&yt.current!==Y&&(yt.current=Y,g(Y===0?12:6))},[Y]);let[ht]=y(()=>{let b=t.quits,A=b.reduce((F,at)=>F+ne(at,j(at)),0),H=[...te].sort(()=>Math.random()-.5).slice(0,4),z=t.reasons.map(F=>({k:"Your reason",e:"💙",t:F.text})),Z=[{k:"Money saved",e:"💷",t:`${wt(A)} so far. This craving wants to take that back.`}];b.forEach(F=>{let at=j(F)/be,Et=ge(at);Z.push({k:`${F.label} free`,e:F.emoji,t:`${Math.floor(at)} days in.${Et.next?` ${Et.next.label} in ${fe(Et.next.days-at)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),H.forEach(F=>Z.push({k:"Try this now",e:F.e,t:F.t}));let Dt=[];for(let F=0;F<Math.max(z.length,Z.length);F++)z[F]&&Dt.push(z[F]),Z[F]&&Dt.push(Z[F]);return Dt}),et=ht[Math.floor(q/9)%ht.length],[_,st]=y(null);I(()=>{Bt("open").then(st).catch(()=>{})},[]);let[ot,nt]=y(""),[J]=y(()=>Ae(t)),D=os(),$t=b=>{g(15),u(b),C(Math.round(q)),a("log"),b&&Bt("beaten").catch(()=>{})},bt=(b,A,H)=>{g(),A(b.includes(H)?b.filter(z=>z!==H):[...b,H])},G=()=>{let b=t.cravings.filter(A=>A.beaten).length+(r?1:0);k(A=>A.cravings.push({id:M(),t:Date.now(),quitIds:$,triggers:p,beaten:r,secs:w})),h.forEach(A=>ae(A)),e(),x(r?`Craving beaten. That’s ${b}.`:h.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return o`
      <${R} title=${r?"Craving beaten":"That’s okay"} right=${o`<button class="link b" onClick=${G}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${L(r?"ui:shield":"users")}</div>
          <h2>${r?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${r?`${w<60?"Under a minute":`${Math.round(w/60)} minute${Math.round(w/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${S} header="Which craving?">
          <div class="chip-row">${t.quits.map(b=>o`<button class="chip big ${$.includes(b.id)?"on":""}" style="--c:${b.color}" onClick=${()=>bt($,i,b.id)}>${b.label}</button>`)}</div>
        <//>
        <${S} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${X.map(b=>o`<button class="chip big ${p.includes(b)?"on":""}" style="--c:#3B9BFF" onClick=${()=>bt(p,m,b)}>${b}</button>`)}</div>
        <//>
        ${!r&&o`<${S} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(b=>$.includes(b.id)).map(b=>o`<div class="row" key=${b.id}>
            <span class="row-ic tint-ic" style="--c:${b.color}"><${ye} q=${b} /></span>
            <span class="row-main"><span class="row-title">Restart ${b.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${lt} on=${h.includes(b.id)} label=${`Restart ${b.label}`} onChange=${()=>bt(h,O,b.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${G}>Save</button>
      </div>`;let Tt=Math.floor(N/60),f=me(N%60);return o`
    <${R} title="Craving SOS" left=${o`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?o`<${FlowGame} onExit=${()=>{g(),c("breathe")}} />`:o`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ze[Y]}</div>
      </div>
      <div class="sos-timer">${N>0?o`<b>${Tt}:${f}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:o`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${et.t}>
        <span class="sos-card-e">${Ot(et.e)}</span>
        <div><div class="sos-card-k">${et.k}</div><div class="sos-card-t">${et.t}</div></div>
      </div>
      <div class="sos-tools">
        <${At} ic=${L("gamepad-2")} c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${J&&o`<${At} ic=${L("ui:mail")} c="#FF375F" label="Letter" dot=${!J.openedAt} onClick=${()=>xt(J.id)} />`}
        <${At} ic=${L("ui:compass")} c="#5E5CE6" label="My plan" on=${ot==="plan"} onClick=${()=>nt(ot==="plan"?"":"plan")} />
        ${D.can&&o`<${At} ic=${L("users")} c="#30D158" label=${D.asked?"Asked":D.busy?"Asking…":"Buddies"} on=${!!D.asked} onClick=${D.go} />`}
      </div>
      ${ot==="plan"&&o`<${De} s=${t} picked=${p} onPick=${b=>m(p.includes(b)?p.filter(A=>A!==b):[...p,b])} />`}
      ${!!D.asked&&o`<${ns} ask=${D} />`}
      <details class="sos-more">
        <summary>Need more help?${v.chevron()}</summary>
        <div class="sos-more-b">
          ${_&&o`<p class="sos-pulse">${_.now>0?o`<b>${_.now===1?"Someone else is":`${_.now} others are`}</b> riding one out right now. `:""}${_.beaten>0?o`<b>${_.beaten}</b> craving${_.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&o`<button class="link sm center-link" onClick=${es}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${N===0?"glow":""}" onClick=${()=>$t(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>$t(!1)}>I Gave In</button>
      </div>
    </div>`}function es(){P(e=>o`<${ss} close=${e} />`,{tall:!0})}function ss({close:e}){let t=E(),[n,s]=y(""),l=d=>{d=d.trim(),d&&(g(10),k(c=>c.reasons.push({id:M(),text:d})),s(""))},a=new Set(t.reasons.map(d=>d.text));return o`
    <${R} title="My reasons" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>l(n)}>Add</button>
      </div>
      ${t.reasons.length>0&&o`<${S} header="Your reasons">
        ${t.reasons.map(d=>o`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">${L("heart")}</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>k(c=>{c.reasons=c.reasons.filter(r=>r.id!==d.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}
      <${S} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${ee.filter(d=>!a.has(d)).map(d=>o`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>
    </div>`}function At({ic:e,c:t,label:n,on:s,dot:l,onClick:a}){return o`<button class="sos-tool ${s?"on":""}" style=${`--c:${t}`} aria-pressed=${s?"true":void 0} onClick=${()=>{g(),a()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&o`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function os(){let e=ke(),[t,n]=y(0),[s,l]=y(0),[a,d]=y([]),[c,r]=y(!1),u=U(0);I(()=>{if(!t)return;let i=async()=>{try{let h=(await de()).items.filter(O=>O.kind==="cheer"&&O.at>=t-2e3).reverse();h.length>u.current&&g([12,40,12]),u.current=h.length,d(h)}catch{}};i();let p=setInterval(i,6e3);return()=>clearInterval(p)},[t]);let $=async()=>{if(!(c||t)){r(!0),g(12);try{let i=await ue();l(i.sent),n(i.at||Date.now())}catch(i){x(i.message)}r(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:s,cheers:a,busy:c,go:$}}function ns({ask:e}){let{sent:t,cheers:n}=e;return o`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${v.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&o`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&o`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let l=Ft.find(a=>a.kind===s.data?.kind)||Ft[0];return o`<div class="sos-cheer" key=${s.id}>
        <${ve} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${Ot(l.e)}</span>
      </div>`})}</div>`}
  </div>`}var Vt=()=>import("./c-FQJJJF4B.js").then(e=>e.openCravingMode()).catch(()=>x("Couldn’t open craving mode. Check your connection.")),_t=80,as=20,Oe=1500,Gt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],Ee=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],is=e=>Gt.find(t=>t.id===e)||Gt[0],rs=e=>Ee.find(t=>t.id===e)||Ee[0],ls=["❤️","👍","😂","🙌","🔥","🤔"],W="#0b1020",Fe={coach:o`<path d="M11.5 13l5 1.2M28.5 13l-5 1.2" stroke=${W} stroke-width="1.8" stroke-linecap="round" /><ellipse cx="14.5" cy="18.5" rx="2.3" ry="2.6" fill=${W} /><ellipse cx="25.5" cy="18.5" rx="2.3" ry="2.6" fill=${W} /><path d="M15 26q5 2 10 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,friend:o`<ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill=${W} /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill=${W} /><path d="M13 24.5q7 6.5 14 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,mentor:o`<path d="M11.8 18.6q2.7-2.6 5.4 0M22.8 18.6q2.7-2.6 5.4 0" stroke=${W} stroke-width="2" fill="none" stroke-linecap="round" /><path d="M15.5 26q4.5 2.8 9 0" stroke=${W} stroke-width="2.2" fill="none" stroke-linecap="round" />`,cheer:o`<ellipse cx="14.5" cy="17" rx="2.4" ry="3.2" fill=${W} /><ellipse cx="25.5" cy="17" rx="2.4" ry="3.2" fill=${W} /><path d="M14 23.5h12q-.8 6.5-6 6.5t-6-6.5z" fill=${W} />`};function tt({look:e,size:t=72,thinking:n=!1,alive:s=!1,face:l=""}){let a=is(e);return l&&Fe[l]&&!n?o`<span class="bot-av" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true"><svg viewBox="0 0 40 40">${Fe[l]}</svg></span>`:o`<span class="bot-av ${n?"thinking":""} ${s?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var V=864e5;function cs(e,t,n){let s=t.history(e).filter(c=>c.end);if(!s.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let c of s.slice(0,3)){let r=Math.floor((n-new Date(c.end).getTime())/V),u=c.ex.slice(0,8).map($=>{let i=t.exById($.x,e),p=$.sets.filter(m=>m.d&&!m.w);return p.length?`${i.n} ${p.slice(0,5).map(m=>t.setText(m,i.t)).join(", ")}`:""}).filter(Boolean);u.length&&l.push(`- ${c.name||"Workout"}, ${r===0?"today":r===1?"yesterday":`${r} days ago`}: ${u.join("; ")}`)}let a={};for(let c of s.slice(0,30))for(let r of c.ex)a[r.x]=(a[r.x]||0)+1;let d=Object.entries(a).sort((c,r)=>r[1]-c[1]).slice(0,6).map(([c])=>{let r=t.bestSet(e,c),u=t.exById(c,e);return r?`${u.n} ${t.setText(r.set,u.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function ds(e,t=Date.now(),n=null){let s=[],l=rt(e.profile);l&&s.push(`Age: ${l}`);for(let i of e.quits){let p=Math.floor(j(i,t)/V),m=Math.floor(re(i,t)/V),h=ie(i,t);s.push(`Quitting ${i.label}: ${p} days free now (best run ${m} days, ${i.resets?.length||0} restarts)${h>=1?`, about ${wt(h,0)} saved`:""}`)}e.quits.length||s.push("Not quitting anything in Renuvia (here for fitness and habits).");let a=e.cravings.filter(i=>t-i.t<7*V);if(a.length){let i={};a.forEach(m=>(m.triggers||[]).forEach(h=>{i[h]=(i[h]||0)+1}));let p=Object.entries(i).sort((m,h)=>h[1]-m[1]).slice(0,3).map(([m])=>m);s.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(m=>m.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let c=[...Array(7)].map((i,p)=>T(new Date(t-p*V))).map(i=>e.checkins[i]).filter(i=>i?.mood);if(c.length){let i=c.map(m=>se[m.mood-1]?.l).filter(Boolean),p=c.map(m=>m.sleep).filter(Boolean);s.push(`Check-ins in the last 7 days: ${c.length}; moods (newest first): ${i.join(", ")}${p.length?`; average sleep ${(p.reduce((m,h)=>m+h,0)/p.length).toFixed(1)} out of 5`:""}`),e.checkins[T(new Date(t))]?.mood||s.push("Hasn’t checked in today yet.")}let r=(e.fitness?.workouts||[]).filter(i=>i.end&&t-new Date(i.end).getTime()<28*V);if(r.length){let i=r.reduce((m,h)=>new Date(m.end)>new Date(h.end)?m:h),p=Math.floor((t-new Date(i.end).getTime())/V);s.push(`Workouts in the last 4 weeks: ${r.length}; last one "${i.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else e.fitness?.workouts?.length&&s.push("No workouts logged in the last 4 weeks.");n&&s.push(...cs(e,n,t)),e.fitness?.routines?.length&&s.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(i=>i.name).join(", ")}`);let u=(e.goals||[]).filter(i=>!le(i,e)).slice(0,5);u.length&&s.push(`Goals: ${u.map(i=>i.name).join("; ")}`),e.reasons?.length&&s.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(i=>typeof i=="string"?i:i.text).filter(Boolean).join("; ")}`);let $=(e.events||[]).filter(i=>!i.outcome&&i.date>=T(new Date(t))).slice(0,2);return $.length&&s.push(`Tough days coming up: ${$.map(i=>`${i.title} on ${Mt(i.date,{day:"numeric",month:"short"})}`).join("; ")}`),s.join(`
`).slice(0,4500)}var us=()=>!!ft()?.user?.isAdmin,ps=10*60*1e3,hs=30,$s=2e5,bs=e=>Math.max(e.chat[e.chat.length-1]?.t||0,e.activeAt||0),ms=e=>(e.find(t=>t.role==="me")?.text||e[0]?.text||"Chat").replace(/\s+/g," ").trim().slice(0,90);function Qt(e){let t=e.bot.chat.filter(n=>!n.failed).map(({sug:n,...s})=>s);if(t.length){let n={id:M(),start:t[0].t,end:t[t.length-1].t,title:ms(t),chat:t,...e.bot.summary?{summary:e.bot.summary}:{}},s=0;e.bot.history=[n,...e.bot.history||[]].slice(0,hs).filter(l=>l===n||(s+=JSON.stringify(l).length)<=$s)}e.bot.chat=[],delete e.bot.summary,e.bot.activeAt=Date.now()}function zt(){let e=E().bot;return Q||!e?.chat?.length||Date.now()-bs(e)<ps?!1:(k(Qt),!0)}var fs=()=>{Q||k(Qt)};function gs(e){Q||k(t=>{let n=(t.bot.history||[]).findIndex(l=>l.id===e);if(n<0)return;let[s]=t.bot.history.splice(n,1);Qt(t),t.bot.chat=s.chat,s.summary&&(t.bot.summary=s.summary)})}var ys=e=>k(t=>{t.bot.history=(t.bot.history||[]).filter(n=>n.id!==e)}),Q=!1;async function vs(e,t){let n=e.trim().slice(0,Oe);if(!n||Q)return;zt(),Q=!0,t({thinking:!0,error:""});let s=M();k(l=>{l.bot.chat.push({id:s,role:"me",text:n,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-_t)}),await Xt(s,t)}var ks=14,Ie=6,ws=12;function Ss(e,t,n){let s=e.findIndex(c=>c.id===n),l=t?.upto?e.findIndex(c=>c.id===t.upto)+1:0,a=e.slice(Math.max(0,l),s+1).filter(c=>!c.failed||c.id===n).slice(-as),d=a.length>=ks?a[a.length-Ie]:null;return{list:a,roll:d,rollUpto:d?a[a.length-Ie-1].id:null}}async function Xt(e,t,n=!1){let s=E(),{list:l,roll:a,rollUpto:d}=Ss(s.bot.chat,s.bot.summary,e),c=(s.bot.memory||[]).filter(i=>i.auto),r=s.bot.learn!==!1&&(s.bot.memory||[]).length>=ws&&c.length>=4&&!(Date.now()-(s.bot.tidyAt||0)<V),u="",$=new AbortController;ut={id:e,ctrl:$};try{let i=null,p=null,m=!1;if(await ce("/bot/stream",{reqId:e,messages:l.map(h=>({role:h.role,text:h.text})),context:s.bot.useData?ds(s,Date.now(),await Jt().catch(()=>null)):"",botName:s.bot.name,library:await xs(),role:s.bot.role||"",touches:s.bot.touches||[],focus:s.bot.focus||[],memory:(s.bot.memory||[]).map(h=>h.text),learn:s.bot.learn!==!1,summary:s.bot.summary?.text||"",...a?{rollBefore:a.text.slice(0,80)}:{},...r?{tidy:c.map(h=>h.text)}:{}},h=>{h.t==="d"?(u+=h.x,t({live:u})):h.t==="reset"?(u="",t({live:u})):h.t==="done"?i=h:h.t==="error"&&(p=new Error(h.error))},$.signal).catch(h=>{if(h.stopped||!h.offline||n||!navigator.onLine)throw h;m=!0}),!i&&!p&&!n&&(m||u))return t({live:""}),await new Promise(h=>setTimeout(h,1500)),await Xt(e,t,!0);if(!i)throw p||new Error(`${s.bot.name} couldn’t answer that. Try again.`);k(h=>{let O=h.bot.chat.find(C=>C.id===e);O&&(delete O.failed,i.reaction&&(O.react=i.reaction)),i.summary&&d&&(h.bot.summary={text:i.summary,upto:d}),r&&(h.bot.tidyAt=Date.now()),i.tidy?.length&&h.bot.learn!==!1&&(h.bot.memory=[...(h.bot.memory||[]).filter(C=>!C.auto),...i.tidy.map(C=>({id:M(),text:C,auto:!0}))]);let w=h.bot.learn===!1?[]:(i.remember||[]).map(C=>({id:M(),text:C,auto:!0}));if(w.length){let C=[...h.bot.memory||[],...w];for(;C.length>12;){let q=C.findIndex(N=>N.auto&&!w.includes(N));C.splice(q>=0?q:0,1)}h.bot.memory=C}h.bot.chat.push({id:M(),rid:e,role:"bot",text:i.reply,t:Date.now(),...i.help&&i.help!=="none"?{help:i.help}:{},...i.suggestions?.length?{sug:i.suggestions}:{},...i.actions?.length?{acts:i.actions}:{},...w.length?{learned:w.map(C=>({id:C.id,text:C.text}))}:{}}),h.bot.chat=h.bot.chat.slice(-_t)}),i.reaction&&g(10),t({thinking:!1,live:"",error:"",left:i.left})}catch(i){if(i.stopped){k(p=>{let m=p.bot.chat.find(h=>h.id===e);m&&delete m.failed,u.trim()&&p.bot.chat.push({id:M(),rid:e,role:"bot",text:u.trim(),t:Date.now(),stopped:!0}),p.bot.chat=p.bot.chat.slice(-_t)}),t({thinking:!1,live:"",error:""});return}i.data?.tooYoung&&k(p=>{p.bot.blocked=!0}),k(p=>{let m=p.bot.chat.find(h=>h.id===e);m&&(m.failed=!0)}),t({thinking:!1,live:"",error:i.message})}finally{Q=!1,ut?.id===e&&(ut=null)}}var ut=null;function Cs(){ut&&(g(10),gt("POST","/bot/stop",{reqId:ut.id}).catch(()=>{}),ut.ctrl.abort())}var Me="",Jt=()=>import("./c-KV5WZGGY.js"),qe=e=>import("./c-XMY5HRBG.js").then(t=>t.startWorkout(e)),xs=async()=>Me||(Me=(await Jt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Pe=(e,t,n={})=>k(s=>{let l=s.bot.chat.find(a=>a.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},n)}),We=(e,t)=>e.fitness.routines.find(n=>n.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Le={craving_mode:{icon:()=>o`<${Rt} g=${{icon:"waves"}} />`,c:"#5AC8FA",label:"Ride it out"},breathe:{icon:()=>o`<${Fs} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>v.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>v.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>v.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>v.calendar(),c:"#5E5CE6",label:"Plan for it"}};function As(e,t,n,s){if(g(10),n.type==="craving_mode")Vt();else if(n.type==="breathe")Ht();else if(n.type==="check_in")location.hash="#checkin";else if(n.type==="start_routine"){let l=We(e,n.name);l?qe(l):x("That routine isn’t saved any more")}else if(n.type==="plan_ahead")dt({title:n.name,emoji:"📅",date:n.date&&n.date>=T()?n.date:T(K(new Date,1)),trigger:"",plan:n.note||""});else if(n.type==="log_craving"){let l=e.cravings.filter(a=>a.beaten).length+1;k(a=>a.cravings.push({id:M(),t:Date.now(),quitIds:a.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Pe(t.id,s),x(`Craving beaten. That’s ${l}.`)}}function Ts({s:e,m:t}){let n=(t.acts||[]).map((a,d)=>({a,i:d})),s=n.filter(({a})=>a.type!=="save_routine"&&Le[a.type]&&(a.type!=="start_routine"||We(e,a.name))),l=n.filter(({a})=>a.type==="save_routine"&&a.exercises?.length);return!s.length&&!l.length?null:o`
    ${l.map(({a,i:d})=>o`<${Es} key=${d} s=${e} m=${t} a=${a} i=${d} />`)}
    ${s.length>0&&o`<div class="bot-btns">${s.map(({a,i:d})=>{let c=Le[a.type];return o`<button key=${d} class="bot-btn ${a.done?"done":""}" style=${`--c:${c.c}`} disabled=${a.done} onClick=${()=>As(e,t,a,d)}>
        <span class="bb-ic">${a.done?v.check():c.icon()}</span>${a.done?c.done||"Done":a.label||c.label}</button>`})}</div>`}`}var Ds=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Es({s:e,m:t,a:n,i:s}){let[l,a]=y(null);I(()=>{Jt().then(a).catch(()=>{})},[]);let d=i=>l?l.exById(i,e).n:"…",c=n.rid&&e.fitness.routines.find(i=>i.id===n.rid),r=n.exercises.reduce((i,p)=>i+p.sets,0),u=()=>c||{name:n.name,ex:n.exercises.map(i=>({x:i.id,sets:i.sets,reps:i.reps}))},$=()=>{g(15);let i=M();k(p=>{p.fitness.routines.push({id:i,name:n.name,ex:n.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),Pe(t.id,s,{rid:i}),x("Saved to your routines in Fitness")};return o`<div class="bot-wo ai-card">
    <div class="bwo-head"><span class="bwo-ic">${v.dumbbell()}</span>
      <div><b>${n.name}</b><small>${n.exercises.length} ${n.exercises.length===1?"exercise":"exercises"} · ${r} sets</small></div></div>
    <ol class="bwo-list">${n.exercises.map((i,p)=>o`<li key=${p}><span class="bwo-n">${p+1}</span><span class="bwo-name">${d(i.id)}</span><span class="bwo-sets">${i.sets} × ${Ds(i.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${c?o`<span class="bwo-saved">${v.check()} Saved</span>`:o`<button class="bwo-save" onClick=${$}>Save as Routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{g(12),qe(u())}}>Start Now</button>
    </div>
  </div>`}var Fs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,Yt=e=>`tel:${e.replace(/\s/g,"")}`;function Is({kind:e}){return e==="crisis"?o`<div class="bot-help crisis" role="note">
      <b>${v.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${Yt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?o`<div class="bot-help" role="note">
      <b>${v.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${Yt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${Yt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:o`<div class="bot-help soft" role="note">
    <b>${v.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Kt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,n)=>n%2?o`<b>${t}</b>`:t);function Zt({text:e}){let t=[],n=null;for(let s of String(e).split(`
`)){let l=s.trim(),a=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let c=a?"ul":"ol";(!n||n.type!==c)&&(n={type:c,items:[]},t.push(n)),n.items.push(a?a[1]:d[2])}else n=null,l&&t.push({type:"p",text:l})}return t.map(s=>s.type==="p"?o`<p>${Kt(s.text)}</p>`:s.type==="ul"?o`<ul class="rt-ul">${s.items.map(l=>o`<li><i class="rt-dot"></i><span>${Kt(l)}</span></li>`)}</ul>`:o`<ol class="rt-ol">${s.items.map((l,a)=>o`<li><span class="rt-n">${a+1}</span><span>${Kt(l)}</span></li>`)}</ol>`)}function Ms({s:e,m:t,onRetry:n,look:s,last:l,editable:a,onEdit:d}){let[c,r]=y(!1),u=U(null);I(()=>{if(!c)return;let i=p=>{u.current?.contains(p.target)||r(!1)};return document.addEventListener("pointerdown",i,!0),()=>document.removeEventListener("pointerdown",i,!0)},[c]);let $=i=>{g(8),k(p=>{let m=p.bot.chat.find(h=>h.id===t.id);m&&(m.react=m.react===i?void 0:i)}),r(!1)};return t.role==="me"?o`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&o`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&o`<button class="bot-retry" onClick=${()=>n(t.id)}>${v.refresh()} Not sent. Tap to try again</button>`}
        ${a&&!t.failed&&o`<button class="bot-edit" onClick=${()=>d(t)}><${qs} /> Edit</button>`}
      </div>
    </div>`:o`<div class="bot-msg bot">
    <${tt} look=${s} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${Zt} text=${t.text} />${t.stopped&&o`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&o`<${Is} kind=${t.help} />`}
      ${t.acts?.length>0&&o`<${Ts} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(i=>(e.bot.memory||[]).some(p=>p.id===i.id)).map(i=>o`<div class="bot-learned" key=${i.id}>
        <span>${v.check()} Remembered: ${i.text}</span>
        <button class="link sm" onClick=${()=>{g(),k(p=>{p.bot.memory=(p.bot.memory||[]).filter(m=>m.id!==i.id)}),x("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!c&&o`<button class="bot-mine" onClick=${()=>r(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${c?o`<div class="bot-pick" role="group" aria-label="React">${ls.map(i=>o`<button class=${t.react===i?"on":""} onClick=${()=>$(i)} aria-label=${`React ${i}`}>${i}</button>`)}</div>`:!t.react&&o`<button class="bot-react-btn" onClick=${()=>r(!0)} aria-label="Add a reaction"><${Ne} /> React</button>`}
        ${!c&&t.rid&&(l||t.vote)&&o`<${Bs} m=${t} />`}
        ${!c&&o`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>Rs(t.text)}><${Os} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&o`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Ls.map(([i,p])=>o`<button key=${i} onClick=${()=>Ut(t,-1,i)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Ls=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function Ut(e,t,n){g(8);let s=n?t:e.vote===t?0:t;k(l=>{let a=l.bot.chat.find(d=>d.id===e.id);a&&(a.vote=s||void 0,a.why=n||void 0)}),n?x("Thanks. That helps Renu get better"):s===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),gt("POST","/bot/feedback",{reqId:e.rid,vote:s,...n?{reason:n}:{}}).catch(()=>{})}function Bs({m:e}){let t=n=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${n?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return o`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>Ut(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>Ut(e,-1)}>${t(!0)}</button>
  </span>`}async function Rs(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{let s=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});s.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(s),s.select(),s.setSelectionRange(0,t.length);try{n=document.execCommand("copy")}catch{n=!1}s.remove()}n?(g(8),x("Copied")):x("Couldn’t copy on this phone")}var Os=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,qs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,Ps=()=>o`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,Ne=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Ws=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,Ns=[{id:"coach",l:"Coach",d:"Practical, next steps"},{id:"friend",l:"Friend",d:"Warm and on your side"},{id:"mentor",l:"Mentor",d:"Calm, big-picture"},{id:"cheer",l:"Cheerleader",d:"Upbeat, celebrates wins"}],Hs=[{id:"funny",l:"Funny",d:"Light, kind humour",icon:()=>Ne()},{id:"short",l:"Short Answers",d:"A few sentences",icon:()=>Ys()},{id:"tough",l:"Tough Love",d:"Holds you to your goals",icon:()=>v.medal()},{id:"science",l:"Science-Backed",d:"The why behind the advice",icon:()=>Ks()}],jt=2,Ys=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h9M5 16h6"/></svg>`,Ks=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a2 2 0 0 0 1.8 2.8h9.4a2 2 0 0 0 1.8-2.8l-5-9V3.5"/><path d="M8 15h8"/></svg>`,js=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function _s(e,t){let n=c=>t.includes(c),s={coach:"Right, let’s handle this. Ten slow breaths, then a glass of water.",friend:"Ah, I get it, these are rough. Let’s breathe through it together.",mentor:"This feeling is a wave. Breathe slowly and watch it rise and fall.",cheer:"You’ve beaten every one so far, and you’ll beat this one too! Ten slow breaths."}[e]||"Let’s ride this out. Try ten slow breaths.";if(n("short"))return s;let l=n("science")?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",a=n("tough")?" You made a promise to yourself. Keep it.":"",d=n("funny")?" Your lungs are already writing you a thank-you note.":"";return`${s}${l}${a}${d}`}function Be(){g(),P(e=>o`<${Gs} close=${e} />`,{tall:!0})}function Gs({close:e}){let[t,n]=y(E());return I(()=>St(n),[]),o`<${R} title="Personality" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body bot-psheet"><${zs} s=${t} /></div>`}function zs({s:e}){let[t,n]=y(""),s=e.bot,l=s.touches||[],a=r=>{g(6),k(u=>Object.assign(u.bot,r))},d=r=>{let u=l.includes(r);if(!u&&l.length>=jt){x(`Pick up to ${jt}. Turn one off first.`);return}a({touches:u?l.filter($=>$!==r):[...l,r]})},c=()=>{let r=t.trim().slice(0,120);r&&(g(10),k(u=>{u.bot.memory=[...u.bot.memory||[],{id:M(),text:r}].slice(-12)}),n(""))};return o`<div class="bot-personality">
      <section class="group">
        <h2 class="group-h">Who ${s.name} is</h2>
        <div class="role-grid" role="radiogroup" aria-label=${`Who ${s.name} is`}>
          ${Ns.map(r=>{let u=s.role===r.id;return o`<button key=${r.id} class="role-card ${u?"on":""}" role="radio" aria-checked=${u}
            onClick=${()=>a({role:u?"":r.id})}>
            <${tt} look=${s.look} size=${46} face=${r.id} />
            <b>${r.l}</b><small>${r.d}</small>
            ${u&&o`<span class="role-tick">${v.check()}</span>`}
          </button>`})}
        </div>
        <p class="group-f">Pick one, or none for ${s.name}’s usual self.</p>
      </section>

      <${S} header="Touches" footer=${`Up to ${jt}. Safety and accuracy always come first, whatever you pick.`}>
        ${Hs.map(r=>o`<${B} key=${r.id} icon=${r.icon()} tint="#AEB6C6" title=${r.l} sub=${r.d}>
          <${lt} on=${l.includes(r.id)} onChange=${()=>d(r.id)} label=${r.l} /></${B}>`)}
        <div class="pad coach-example"><${tt} look=${s.look} size=${26} face=${s.role||""} /><p>${_s(s.role,l)}</p></div>
      </${S}>

      <${S} header="Focus on" footer=${`${s.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${js.map(r=>{let u=(s.focus||[]).includes(r.id);return o`<button key=${r.id} class="chip big ${u?"on":""}" style="--c:#30D158"
          onClick=${()=>{g(),k($=>{let i=$.bot.focus||[];$.bot.focus=u?i.filter(p=>p!==r.id):[...i,r.id]})}}>${r.l}</button>`})}</div>
      </${S}>

      <${S} header=${`Things ${s.name} remembers`} footer=${`${s.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(s.memory||[]).map(r=>o`<div class="row coach-mem" key=${r.id}><span class="row-main"><span class="row-title">${r.text}</span>${r.auto&&o`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${r.text}”`} onClick=${()=>{g(),k(u=>{u.bot.memory=(u.bot.memory||[]).filter($=>$.id!==r.id)})}}>${v.trash()}</button></div>`)}
        ${(s.memory||[]).length<12&&o`<form class="row coach-add" onSubmit=${r=>{r.preventDefault(),c()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${r=>n(r.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${B} icon=${v.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${s.name} saves useful things you tell it`}><${lt} on=${s.learn!==!1} onChange=${r=>a({learn:r})} label="Learn from our chats" /></${B}>
      </${S}>
      <${S} header="Look">
        <div class="bot-looks">${Gt.map(r=>o`<button class="bot-look ${s.look===r.id?"on":""}" onClick=${()=>a({look:r.id})} aria-pressed=${s.look===r.id}>
          <${tt} look=${r.id} size=${48} /><small>${r.name}</small></button>`)}</div>
      </${S}>

      <${S} header="Personal" footer=${`${s.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${B} icon=${v.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${lt} on=${s.useData} onChange=${r=>a({useData:r})} label="Use my Renuvia data" /></${B}>
      </${S}>
      <${S}>
        <${B} icon=${v.trash()} danger title="Clear chat" onClick=${()=>ct({title:"Clear chat?",text:`This deletes your messages with ${s.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{k(r=>{r.bot.chat=[],delete r.bot.summary}),x("Chat cleared")}})} />
        ${(s.history||[]).length>0&&o`<${B} icon=${v.trash()} danger title="Delete chat history" onClick=${()=>ct({title:"Delete chat history?",text:`This deletes all ${s.history.length} past chats on all your devices. Your current chat and the things ${s.name} remembers stay.`,confirm:"Delete History",onConfirm:()=>{k(r=>{r.bot.history=[]}),x("History deleted")}})} />`}
      </${S}>
    </div>`}var Us=e=>{let t=rs(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function Vs(){let[e,t]=y(!0);return I(()=>{let n=0,s=()=>{n=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{n||(n=requestAnimationFrame(s))};window.addEventListener("scroll",l,{passive:!0});let a=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),n&&cancelAnimationFrame(n)}},[]),e}function Qs(){let[e,t]=y({kb:0,vb:0});I(()=>{let s=window.visualViewport;if(!s)return;let l=()=>t(r=>{let u=Math.max(0,Math.round(window.innerHeight-s.height-s.offsetTop)),$=Math.round(s.offsetTop+s.height);return r.kb===u&&r.vb===$?r:{kb:u,vb:$}}),a,d,c=()=>{l(),clearTimeout(a),clearTimeout(d),a=setTimeout(l,120),d=setTimeout(l,450)};return s.addEventListener("resize",c),s.addEventListener("scroll",c),window.addEventListener("resize",c),window.addEventListener("focusin",c),window.addEventListener("focusout",c),l(),()=>{clearTimeout(a),clearTimeout(d),s.removeEventListener("resize",c),s.removeEventListener("scroll",c),window.removeEventListener("resize",c),window.removeEventListener("focusin",c),window.removeEventListener("focusout",c)}},[]);let n=e.kb>80?e.kb:0;return I(()=>(document.documentElement.classList.toggle("kb-open",n>0),()=>document.documentElement.classList.remove("kb-open")),[n>0]),{kb:n,vb:e.vb}}var Xs=e=>e?"Thinking…":navigator.onLine?"":"Offline";function Js(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>Vt():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Ht():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var Zs=[{open:()=>Vt(),t:"I’m craving",sub:"Ride it out together",icon:()=>o`<${Rt} g=${{icon:"waves"}} />`,c:"#5AC8FA"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>v.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>v.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>o`<${Ws} />`,c:"#A26BFF"}];function to({s:e,name:t,onAsk:n}){let s=ft()?.user?.firstName,l=e.quits[0],a=l?Math.floor(j(l)/V):null,d=!!e.checkins[T()]?.mood,c=It(new Date).getTime(),r=(e.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=c).length;return o`<div class="bot-welcome">
    <h2>Hi${s?` ${s}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&o`<div><b>${a}</b><small>${a===1?"Day":"Days"} ${l.label} Free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${r}</b><small>${r===1?"Workout":"Workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Zs.map(u=>o`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():n(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}var Re=e=>{let t=new Date(e),n=T(new Date),s=T(t),l=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return s===n?`Today, ${l}`:s===T(K(new Date,-1))?`Yesterday, ${l}`:`${Mt(t,{weekday:"short",day:"numeric",month:"short"})}, ${l}`};function eo({s:e,onBack:t}){let n=e.bot,[s,l]=y(null),a=n.history||[],d=s&&a.find(c=>c.id===s);if(d){let c=()=>{g(10),gs(d.id),t()},r=()=>ct({title:"Delete this chat?",text:`It comes out of your history on all your devices. Things ${n.name} remembers stay.`,confirm:"Delete Chat",onConfirm:()=>{ys(d.id),l(null),x("Chat deleted")}});return o`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${()=>{g(),l(null)}}>${v.chevron()} All chats</button>
      <p class="bot-hist-when">${Re(d.start)}</p>
      <div class="bot-chat read">
        ${d.chat.map(u=>u.role==="me"?o`<div class="bot-msg me" key=${u.id}><div class="bot-col"><div class="bot-bubble">${u.text}</div></div></div>`:o`<div class="bot-msg bot" key=${u.id}><${tt} look=${n.look} size=${30} /><div class="bot-col"><div class="bot-text"><${Zt} text=${u.text} /></div></div></div>`)}
      </div>
      <button class="btn block big bot-hist-go" onClick=${c}>Continue This Chat</button>
      <button class="fx-discard" onClick=${r}>Delete Chat</button>
    </div>`}return o`<div class="bot-hist">
    ${n.chat.length>0&&o`<button class="btn block bot-hist-go" onClick=${()=>{g(10),fs(),t()}}>${v.plus()} New Chat</button>`}
    ${a.length?o`<${S} footer=${`A new chat starts after 10 minutes away. ${n.name} still remembers what’s in Personality, in every chat.`}>
      ${a.map(c=>o`<button class="row tap bot-hist-row" key=${c.id} onClick=${()=>{g(),l(c.id),window.scrollTo(0,0)}}>
        <span class="row-main"><span class="row-title">${c.title}</span><span class="row-sub">${Re(c.start)} · ${c.chat.length} ${c.chat.length===1?"message":"messages"}</span></span>
        <span class="row-chev">${v.chevron()}</span></button>`)}
    <//>`:o`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${n.name} starts a new chat and the old one is kept here.</p>`}
  </div>`}function Wo({s:e}){let t=e.bot,[n,s]=y({thinking:Q,error:"",left:null}),[l,a]=y(""),{kb:d,vb:c}=Qs(),[r,u]=y(!1);I(()=>{document.documentElement.classList.toggle("typing",r)},[r]),I(()=>()=>document.documentElement.classList.remove("typing"),[]);let $=U(null),[i,p]=y(()=>{let f="";try{f=sessionStorage.getItem("renuPage")||"",sessionStorage.removeItem("renuPage")}catch{}return f==="history"?"history":"chat"}),m=U(null),h=U(null),O=rt(e.profile),w=!us(),C=w||t.blocked||O!=null&&O<18,q=t.chat.length,N=f=>s(b=>({...b,...f}));I(()=>{zt();let f=()=>{document.visibilityState==="visible"&&zt()};return document.addEventListener("visibilitychange",f),()=>document.removeEventListener("visibilitychange",f)},[]);let pt=U(!0);vt(()=>{q&&pt.current?requestAnimationFrame(()=>m.current?.scrollIntoView({block:"end"})):q&&m.current?.scrollIntoView({block:"end",behavior:"smooth"}),pt.current=!1},[q,n.thinking]),vt(()=>{n.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&m.current?.scrollIntoView({block:"end"})},[n.live]),vt(()=>{q&&m.current?.scrollIntoView({block:"end"});let f=h.current;if(!f||document.activeElement!==f)return;let b=()=>{if(document.activeElement===f){let z=f.selectionStart,Z=f.selectionEnd;f.setSelectionRange(z,Z)}},A=requestAnimationFrame(b),H=setTimeout(b,320);return()=>{cancelAnimationFrame(A),clearTimeout(H)}},[d,r]);let Y=f=>vs(f,N),yt=f=>{let b=Js(f);b?(g(10),b()):Y(f)},ht=()=>{if(n.thinking||!l.trim())return;let f=l;a(""),h.current&&(h.current.style.height=""),Y(f)},et=f=>{g(8),k(b=>{let A=b.bot.chat.findIndex(H=>H.id===f.id);A>=0&&b.bot.chat.splice(A)}),a(f.text),requestAnimationFrame(()=>{let b=h.current;b&&(b.focus(),b.style.height="",b.style.height=Math.min(120,b.scrollHeight)+"px",b.setSelectionRange(b.value.length,b.value.length))})},_=f=>{Q||(N({thinking:!0,error:""}),Q=!0,Xt(f,N))},st=Xs(n.thinking),ot=Vs(),nt=t.chat[t.chat.length-1],J=!n.thinking&&!C&&t.agreedAt&&nt?.role==="bot"&&nt.sug?.length?nt.sug:[],D=!C&&!!t.agreedAt,$t=f=>{f!==i&&(g(),p(f),window.scrollTo(0,0))},bt=o`<header class="bot-head">
    <span class="bot-aura float ${n.thinking?"busy":""}" role=${D?"button":void 0} tabindex=${D?0:void 0} aria-label=${D?`Customise ${t.name}'s personality`:void 0} onClick=${()=>D&&Be()}><${tt} look=${t.look} size=${64} thinking=${n.thinking} alive />${D&&o`<span class="bot-face-edit" aria-hidden="true">${v.pencil()}</span>`}</span>
    <div class="bot-who island ${n.thinking?"busy":""} ${D?"tappable":""}" key=${st} role=${D?"button":void 0} tabindex=${D?0:void 0} onClick=${()=>D&&Be()}>
      <div class="bot-name">${t.name}</div>
      ${st&&o`<div class="bot-status ${n.thinking?"busy":st==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${st}</div>`}
    </div>
    ${D&&o`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["history","History"]].map(([f,b])=>o`<button key=${f} role="tab" aria-selected=${i===f} class=${i===f?"on":""} onClick=${()=>$t(f)}>${b}</button>`)}
    </div>`}
  </header>`,G;if(w)G=o`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(C)G=o`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(i==="history")G=o`<${eo} s=${e} onBack=${()=>$t("chat")} />`;else{let f=t.chat[t.chat.length-1]?.id,b=[...t.chat].reverse().find(A=>A.role==="me")?.id;G=o`<div class="bot-chat">
      ${!q&&o`<${to} s=${e} name=${t.name} onAsk=${Y} />`}
      ${t.chat.map(A=>o`<${Ms} key=${A.id} s=${e} m=${A} look=${t.look} onRetry=${_} last=${A.id===f&&!n.thinking}
        editable=${A.id===b&&!n.thinking} onEdit=${et} />`)}
      ${n.thinking&&o`<div class="bot-msg bot"><${tt} look=${t.look} size=${30} thinking /><div class="bot-col">${n.live?o`<div class="bot-text live" aria-live="polite"><${Zt} text=${n.live} /></div>`:o`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${n.error&&o`<p class="bot-err">${n.error}</p>`}
      ${n.left!=null&&n.left<=10&&o`<p class="bot-note">${n.left} ${n.left===1?"message":"messages"} left today</p>`}
      <div ref=${m} class="bot-end ${J.length?"with-sugs":""}"></div>
    </div>`}else{let f=(b,A,H,z)=>o`<div class="bot-point"><span class="bp-ic" style=${`--c:${A}`}>${b}</span><div><b>${H}</b><small>${z}</small></div></div>`;G=o`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${f(v.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${f(v.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${f(v.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{g(10),k(b=>{b.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let Tt=!C&&!!t.agreedAt&&i==="chat";return o`<div class=${`bot-page ${n.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Us("night")} aria-hidden="true"><i class="glow g1"></i><i class="glow g2"></i><i class="glow g3"></i><i class="glow g4"></i></div>
    ${bt}
    ${G}
    ${Tt&&o`<form ref=${$} class=${`bot-compose ${n.thinking?"thinking":""}`} style=${(r||d)&&c?`top:${Math.max(8,c-($.current?.offsetHeight||64)-8)}px;bottom:auto`:""} onSubmit=${f=>{f.preventDefault(),ht()}}>
      ${J.length>0&&o`<div class=${`bot-sugs dock ${ot?"":"away"}`} key=${nt.id} aria-hidden=${!ot}>${J.map(f=>o`<button type="button" class="bot-sug" onClick=${()=>yt(f)}>${f}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${h} rows="1" onFocus=${()=>{u(!0),setTimeout(()=>m.current?.scrollIntoView({block:"end"}),350)}} onBlur=${()=>u(!1)} maxlength=${Oe} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${f=>{a(f.target.value),f.target.style.height="",f.target.style.height=Math.min(120,f.target.scrollHeight)+"px"}}
          onKeyDown=${f=>{f.key==="Enter"&&!f.shiftKey&&!("ontouchstart"in window)&&(f.preventDefault(),ht())}}></textarea>
        ${n.thinking?o`<button class="bot-send stop" type="button" onClick=${Cs} aria-label="Stop">${Ps()}</button>`:o`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{we as a,lo as b,co as c,Ue as d,fo as e,Ht as f,es as g,tt as h,ds as i,us as j,Us as k,Wo as l};
