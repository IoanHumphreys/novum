/*r1*/
import{i as ge,q as ye}from"./c-XNALPN63.js";import{a as $e,b as be,d as me,g as fe,m as lt}from"./c-APB5HJHP.js";import{aa as ce,c as mt,f as ft,g as le,ga as de,ha as Lt}from"./c-RS3LBM5N.js";import{c as Bt}from"./c-YJZN7WQY.js";import{Ba as g,Ca as ue,D as vt,Da as v,E as ee,H as T,Ha as P,I as at,Ka as B,L as H,M as se,Ma as pe,N as Ft,Na as rt,O as It,Oa as S,P as kt,Pa as L,Q as M,S as E,T as wt,Ta as he,Ua as x,W as k,aa as Mt,b as y,ba as Y,c as I,d as yt,e as z,f as o,ga as oe,i as bt,ia as ne,ka as ae,la as ie,pa as it,s as Q,t as Jt,u as Zt,v as te,y as Et,ya as re}from"./c-SD3PW4FJ.js";var Pt=864e5,St=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function ve(e,t=E()){if(e.unlock?.type==="date")return at(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let n=t.quits.find(s=>s.id===e.unlock.quitId)||t.quits[0];return n?Mt(n).getTime()+e.unlock.days*Pt:null}return null}var Se=(e,t,n=Date.now())=>e.unlock?.type==="sos"||ve(e,t)!=null&&n>=ve(e,t);function ke(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${St(at(e.unlock.date))}`;let n=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],s=bt.find(l=>l.days===e.unlock?.days);return`Opens at ${s?s.label:`${e.unlock?.days} days`}${n?` ${n.label} free`:""}`}function ao({s:e}){let t=Date.now(),n=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&Se(l,e,t));if(!n.length)return null;let s=n[0];return o`<section class="group">
    <button class="card letter-card tap" onClick=${()=>Ct(s.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${St(s.at)}. It just unlocked.${n.length>1?` (${n.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function Ce(e){let t=e.letters.filter(n=>n.unlock?.type==="sos");return t.length?t.find(n=>!n.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function io(){g(),P(e=>o`<${We} close=${e} />`,{tall:!0})}function We({close:e}){let[t,n]=y(E());I(()=>wt(a=>n(a)),[]);let s=Date.now(),l=[...t.letters].sort((a,d)=>d.at-a.at);return o`
    <${B} title="Letters to future you" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?o`<${he} icon=${v.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>Rt()} />`:o`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>Rt()}>${v.pencil()} Write a Letter</button>`}
      ${l.length>0&&o`<${S} header="Your letters">
        ${l.map(a=>{let d=Se(a,t,s);return o`<${L} key=${a.id} icon=${d?a.openedAt?"📖":"💌":"🔒"} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${St(a.at)}${a.audio?" · voice":""}`} sub=${d&&a.unlock?.type!=="sos"?a.openedAt?"Opened":"Ready to open":ke(a,t)}
            chevron=${d} onClick=${d?()=>Ct(a.id):()=>x(`${ke(a,t)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}var Ne=e=>!!mt()?.user?.isAdmin&&!e.bot?.blocked&&!(it(e.profile)!=null&&it(e.profile)<18)&&!!e.bot?.agreedAt,je=[{k:"why",q:"Why did you start?",ideas:["My health","My family","The money","To feel in control"]},{k:"hard",q:"What’s been hardest?",ideas:["Evenings","Stress at work","Friends who still use","Boredom"]},{k:"remember",q:"What should future you remember?",ideas:["You can do hard things","Cravings pass","Why you started","How far you’ve come"]}],He=[{mode:"warmer",l:"Warmer"},{mode:"shorter",l:"Shorter"},{mode:"spelling",l:"Fix Spelling"}];function Ye({text:e,setText:t,when:n}){let[s,l]=y({why:"",hard:"",remember:""}),[a,d]=y(""),[c,i]=y(null),u=async r=>{if(!a){g(10),d(r);try{let p=await ft("POST","/bot/letter",r==="write"?{mode:r,answers:s,when:n}:{mode:r,text:e,when:n});i(e),t(p.text),g([15,30,15]),x(r==="write"?"Renu wrote a draft. Make it yours":"Done. Undo if you liked it before")}catch(p){x(p.message||"Renu couldn’t help with that. Try again")}finally{d("")}}},h=Object.values(s).some(r=>r.trim());return o`<div class=${`card ai-card lw ${a?"busy":""}`}>
    <div class="rb-k">${v.sparkle()} Write with Renu</div>
    ${e.trim()?o`<p class="lw-sub">Want Renu to touch it up?</p>
      <div class="lw-polish">${He.map(r=>o`<button key=${r.mode} class="btn sm lw-p" disabled=${!!a} onClick=${()=>u(r.mode)}>${a===r.mode?"…":r.l}</button>`)}
        ${c!=null&&o`<button class="btn sm lw-p undo" disabled=${!!a} onClick=${()=>{g(),t(c),i(null)}}>${v.undo()} Undo</button>`}</div>`:o`
      ${je.map(r=>o`<div class="lw-q" key=${r.k}>
        <label class="lw-l" for=${`lw-${r.k}`}>${r.q}</label>
        <input id=${`lw-${r.k}`} class="rb-in" maxlength="300" placeholder="A few words is enough" value=${s[r.k]} disabled=${!!a}
          onInput=${p=>l(m=>({...m,[r.k]:p.target.value}))} />
        <div class="rb-ideas">${r.ideas.map(p=>o`<button key=${p} type="button" disabled=${!!a} onClick=${()=>{g(4),l(m=>({...m,[r.k]:m[r.k].trim()?`${m[r.k].trim()}, ${p.toLowerCase()}`:p}))}}>${p}</button>`)}</div>
      </div>`)}
      <button class="btn block rb-go lw-go" disabled=${!h||!!a} onClick=${()=>u("write")}>${a==="write"?"Writing…":"Write My Letter"}</button>`}
  </div>`}function Rt(){P(e=>o`<${Ke} close=${e} />`,{tall:!0})}function Ke({close:e}){let t=E(),s=t.quits.filter(w=>Mt(w).getTime()<=Date.now()).sort((w,C)=>Y(C)-Y(w))[0]||t.quits[0],l=s?Y(s)/Pt:0,a=bt.filter(w=>w.days>l&&w.days>=7),[d,c]=y(s&&a.length?"days":"sos"),[i,u]=y(a[0]?.days||30),[h,r]=y(T(H(new Date,30))),[p,m]=y(""),$=p.trim()&&(d!=="date"||h>T()),R=()=>{if(!$)return;g(20);let w=d==="days"?{type:d,days:i,quitId:s?.id}:d==="date"?{type:d,date:h}:{type:"sos"};k(C=>{C.letters=[...C.letters,{id:M(),at:Date.now(),text:p.trim().slice(0,2e3),audio:null,unlock:w,openedAt:null}]}),x("Sealed 💌 Future you will thank you"),e()};return o`
    <${B} title="Write to future you" left=${o`<button class="link" onClick=${e}>Cancel</button>`} right=${o`<button class="link b" disabled=${!$} onClick=${R}>Seal</button>`} />
    <div class="sheet-body">
      ${Ne(t)&&o`<${Ye} text=${p} setText=${m}
        when=${d==="days"?`when they reach ${bt.find(w=>w.days===i)?.label||`${i} days`} free`:d==="date"?`on ${h}`:"in the middle of a craving, from Craving SOS"} />`}
      <${S} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${p} onInput=${w=>m(w.target.value)}></textarea>
      <//>
      <${S} header="When should it open?">
        <div class="pad"><${pe} options=${[...s&&a.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${c} /></div>
        ${d==="days"&&o`<div class="chip-row pad-chips">${a.map(w=>o`<button key=${w.days} class="chip ${i===w.days?"on":""}" style="--c:#FF375F" onClick=${()=>{g(),u(w.days)}}>${w.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${bt.find(w=>w.days===i)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&o`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${T(H(new Date,1))} value=${h} onInput=${w=>r(w.target.value)} /></span></label>`}
        ${d==="sos"&&o`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function Ct(e){P(t=>o`<${_e} id=${e} close=${t} />`,{tall:!0})}function _e({id:e,close:t}){let s=E().letters.find(i=>i.id===e),[l,a]=y(!1);if(I(()=>{if(!s)return;let i=setTimeout(()=>{a(!0),g(20)},650);return s.openedAt||k(u=>{u.letters=u.letters.map(h=>h.id===e?{...h,openedAt:Date.now()}:h)}),()=>clearTimeout(i)},[]),!s)return o`<${B} title="Letter" right=${o`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-s.at)/Pt);return o`
    <${B} title="From past you" left=${o`<button class="link danger" onClick=${()=>lt({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{k(i=>{i.letters=i.letters.filter(u=>u.id!==e)}),t()}})}>Delete</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${St(s.at)}${d>0?` · ${d} day${d===1?"":"s"} ago`:""}</div>
          ${s.audio&&o`<audio controls autoplay src=${s.audio} preload="auto"></audio>`}
          ${s.text&&o`<p class="lp-text">${s.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(Rt,350)}}>Write the Next One</button>
    </div>`}var xe=e=>at(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ge(){g(),P(e=>o`<${ze} close=${e} />`,{tall:!0})}function ze({close:e}){let[t,n]=y(E()),s=()=>n(E()),l=T(),a=t.events.filter(c=>c.date>=l&&!c.outcome).sort((c,i)=>c.date.localeCompare(i.date)),d=Q.filter(c=>t.plans[c]);return o`
    <${B} title="Plan ahead" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${S} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${a.map(c=>o`<${L} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===l?"Today":xe(c.date)} chevron
          onClick=${()=>ct(c,s)} />`)}
        <${L} icon=${v.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>ct(null,s)} />
      <//>
      <${S} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(c=>o`<${L} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${t.plans[c]}`} chevron onClick=${()=>qt(c,s)} />`)}
        ${Q.filter(c=>!t.plans[c]).length>0&&o`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${Q.filter(c=>!t.plans[c]).map(c=>o`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>qt(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function qt(e,t){P(n=>o`<${Ue} trigger=${e} close=${()=>{n(),t?.()}} />`)}function Ue({trigger:e,close:t}){let[n,s]=y(E().plans[e]||""),l=()=>{g(12),k(a=>{a.plans={...a.plans},n.trim()?a.plans[e]=n.trim().slice(0,120):delete a.plans[e]}),x(n.trim()?"Plan saved 🧭":"Plan removed"),t()};return o`
    <${B} title=${`If: ${e.toLowerCase()}`} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${a=>s(a.target.value)}></textarea>
      <//>
      <${S} header="Ideas">
        <div class="chip-row">${(vt[e]||vt.Other).map(a=>o`<button key=${a} class="chip ${n===a?"on":""}" style="--c:#5E5CE6" onClick=${()=>{g(),s(a)}}>${a}</button>`)}</div>
      <//>
      ${E().plans[e]&&o`<button class="btn btn-plain danger block" onClick=${()=>{s(""),k(a=>{a.plans={...a.plans},delete a.plans[e]}),x("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function ct(e,t){P(n=>o`<${Ve} ev=${e} close=${()=>{n(),t?.()}} />`,{tall:!0})}function Ve({ev:e,close:t}){let n=!!e?.id,[s,l]=y(e||{title:"",emoji:"🎉",date:T(H(new Date,1)),trigger:"",plan:""}),a=h=>r=>l({...s,[h]:r.target.value}),d=s.title.trim()&&s.date,c=()=>{if(!d)return;g(12);let h={...s,title:s.title.trim().slice(0,40),plan:(s.plan||"").trim().slice(0,160)};k(r=>{n?r.events=r.events.map(p=>p.id===e.id?{...p,...h}:p):r.events=[...r.events,{...h,id:M(),outcome:null}]}),x(n?"Saved":"Added. You’ll get a reminder the evening before 📅"),t()},i=s.trigger?vt[s.trigger]||[]:[],u=s.trigger&&E().plans[s.trigger];return o`
    <${B} title=${n?"Tough day":"Add a tough day"} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!d} onClick=${c}>Save</button>`} />
    <div class="sheet-body">
      <${S} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${s.emoji} onInput=${a("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${s.title} onInput=${a("title")} /></div>
        <div class="emoji-strip">${ee.map(h=>o`<button key=${h} class=${s.emoji===h?"on":""} onClick=${()=>l({...s,emoji:h})}>${h}</button>`)}</div>
      <//>
      <${S} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${T()} value=${s.date} onInput=${a("date")} /></span></label>
      <//>
      <${S} header="What might set you off?">
        <div class="chip-row">${Q.map(h=>o`<button key=${h} class="chip ${s.trigger===h?"on":""}" style="--c:#FF9F0A" onClick=${()=>{g(),l({...s,trigger:s.trigger===h?"":h})}}>${h}</button>`)}</div>
      <//>
      <${S} header="My plan" footer=${u&&!s.plan?o`Your if-then plan for ${s.trigger.toLowerCase()}: <b>${u}</b>. <button class="link sm" onClick=${()=>l({...s,plan:u})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${s.plan} onInput=${a("plan")}></textarea>
        ${i.length>0&&o`<div class="chip-row pad-chips">${i.map(h=>o`<button key=${h} class="chip" style="--c:#FF9F0A" onClick=${()=>{g(),l({...s,plan:s.plan?`${s.plan.replace(/[.\s]*$/,"")}. ${h}`:h})}}>＋ ${h}</button>`)}</div>`}
      <//>
      ${n&&o`<button class="btn btn-plain danger block" onClick=${()=>{k(h=>{h.events=h.events.filter(r=>r.id!==e.id)}),x("Removed"),t()}}>Delete</button>`}
    </div>`}function po({s:e}){let t=T(),n=T(H(new Date,-3)),s=T(H(new Date,14)),l=e.events.filter(i=>!i.outcome&&i.date<t&&i.date>=n),a=e.events.filter(i=>!i.outcome&&i.date===t),d=e.events.filter(i=>!i.outcome&&i.date>t&&i.date<=s).sort((i,u)=>i.date.localeCompare(u.date));if(!l.length&&!a.length&&!d.length)return null;let c=(i,u)=>{g(u==="quit"?20:10),k(h=>{h.events=h.events.map(r=>r.id===i.id?{...r,outcome:u}:r)}),x(u==="quit"?`You got through ${i.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return o`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ge}>See all</button></div>
    <div class="stack">
      ${l.map(i=>o`<div class="card ev-card ask" key=${i.id}>
        <div class="ev-top"><span class="ev-e">${i.emoji}</span><span class="row-main"><b>How did ${i.title} go?</b><small>${xe(i.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(i,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>c(i,"slip")}>I Slipped</button></div>
      </div>`)}
      ${a.map(i=>o`<button class="card ev-card today tap" key=${i.id} onClick=${()=>ct(i)}>
        <div class="ev-top"><span class="ev-e">${i.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${i.title}</b></span></div>
        ${i.plan?o`<p class="ev-plan"><span>Your plan</span>${i.plan}</p>`:o`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&o`<div class="card list">${d.map(i=>{let u=se(new Date,at(i.date));return o`<${L} key=${i.id} icon=${i.emoji} iconBg="#FF9F0A" title=${i.title} detail=${u===1?"Tomorrow":`in ${u} days`} chevron onClick=${()=>ct(i)} />`})}</div>`}
    </div>
  </section>`}function Ae({s:e,picked:t,onPick:n}){let s=t.map(a=>e.plans[a]&&{t:a,p:e.plans[a]}).filter(Boolean)[0],l=[...Q].sort((a,d)=>(e.plans[d]?1:0)-(e.plans[a]?1:0));return o`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(a=>o`<button key=${a} class="chip sm ${t.includes(a)?"on":""} ${e.plans[a]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{g(),n(a)}}>${e.plans[a]?"🧭 ":""}${a}</button>`)}</div>
    ${s?o`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:t.length>0?o`<button class="link sm sos-plan-add" onClick=${()=>qt(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Qe=300,Xe=["Breathe in","Hold","Breathe out"];function Wt(){P(e=>o`<${Je} close=${e} />`,{tall:!0})}function Je({close:e}){let t=E(),[n]=y(Date.now()),s=ue(250),[l,a]=y("ride"),[d,c]=y("breathe"),[i,u]=y(!0),[h,r]=y(t.quits.map(b=>b.id)),[p,m]=y([]),[$,R]=y([]),[w,C]=y(0),O=(s-n)/1e3,W=Math.max(0,Qe-Math.floor(O)),ut=O%14,j=ut<4?0:ut<8?1:2,gt=z(j);I(()=>{l==="ride"&&gt.current!==j&&(gt.current=j,g(j===0?12:6))},[j]);let[pt]=y(()=>{let b=t.quits,A=b.reduce((F,nt)=>F+oe(nt,Y(nt)),0),N=[...Jt].sort(()=>Math.random()-.5).slice(0,4),G=t.reasons.map(F=>({k:"Your reason",e:"💙",t:F.text})),J=[{k:"Money saved",e:"💷",t:`${kt(A)} so far. This craving wants to take that back.`}];b.forEach(F=>{let nt=Y(F)/$e,Dt=fe(nt);J.push({k:`${F.label} free`,e:F.emoji,t:`${Math.floor(nt)} days in.${Dt.next?` ${Dt.next.label} in ${me(Dt.next.days-nt)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),N.forEach(F=>J.push({k:"Try this now",e:F.e,t:F.t}));let Tt=[];for(let F=0;F<Math.max(G.length,J.length);F++)G[F]&&Tt.push(G[F]),J[F]&&Tt.push(J[F]);return Tt}),tt=pt[Math.floor(O/9)%pt.length],[K,et]=y(null);I(()=>{Lt("open").then(et).catch(()=>{})},[]);let[st,ot]=y(""),[X]=y(()=>Ce(t)),D=es(),ht=b=>{g(15),u(b),C(Math.round(O)),a("log"),b&&Lt("beaten").catch(()=>{})},$t=(b,A,N)=>{g(),A(b.includes(N)?b.filter(G=>G!==N):[...b,N])},_=()=>{let b=t.cravings.filter(A=>A.beaten).length+(i?1:0);k(A=>A.cravings.push({id:M(),t:Date.now(),quitIds:h,triggers:p,beaten:i,secs:w})),$.forEach(A=>ne(A)),e(),x(i?`Craving beaten. That’s ${b} 🛡️`:$.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return o`
      <${B} title=${i?"Craving beaten":"That’s okay"} right=${o`<button class="link b" onClick=${_}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${i?"🛡️":"🤝"}</div>
          <h2>${i?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${i?`${w<60?"Under a minute":`${Math.round(w/60)} minute${Math.round(w/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${S} header="Which craving?">
          <div class="chip-row">${t.quits.map(b=>o`<button class="chip big ${h.includes(b.id)?"on":""}" style="--c:${b.color}" onClick=${()=>$t(h,r,b.id)}>${b.emoji} ${b.label}</button>`)}</div>
        <//>
        <${S} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${Q.map(b=>o`<button class="chip big ${p.includes(b)?"on":""}" style="--c:#3B9BFF" onClick=${()=>$t(p,m,b)}>${b}</button>`)}</div>
        <//>
        ${!i&&o`<${S} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(b=>h.includes(b.id)).map(b=>o`<div class="row" key=${b.id}>
            <span class="row-ic tint-ic" style="--c:${b.color}">${b.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${b.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${rt} on=${$.includes(b.id)} label=${`Restart ${b.label}`} onChange=${()=>$t($,R,b.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${_}>Save</button>
      </div>`;let At=Math.floor(W/60),f=be(W%60);return o`
    <${B} title="Craving SOS" left=${o`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?o`<${FlowGame} onExit=${()=>{g(),c("breathe")}} />`:o`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Xe[j]}</div>
      </div>
      <div class="sos-timer">${W>0?o`<b>${At}:${f}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:o`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${tt.t}>
        <span class="sos-card-e">${tt.e}</span>
        <div><div class="sos-card-k">${tt.k}</div><div class="sos-card-t">${tt.t}</div></div>
      </div>
      <div class="sos-tools">
        <${xt} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${X&&o`<${xt} ic="💌" c="#FF375F" label="Letter" dot=${!X.openedAt} onClick=${()=>Ct(X.id)} />`}
        <${xt} ic="🧭" c="#5E5CE6" label="My plan" on=${st==="plan"} onClick=${()=>ot(st==="plan"?"":"plan")} />
        ${D.can&&o`<${xt} ic="🤝" c="#30D158" label=${D.asked?"Asked":D.busy?"Asking…":"Buddies"} on=${!!D.asked} onClick=${D.go} />`}
      </div>
      ${st==="plan"&&o`<${Ae} s=${t} picked=${p} onPick=${b=>m(p.includes(b)?p.filter(A=>A!==b):[...p,b])} />`}
      ${!!D.asked&&o`<${ss} ask=${D} />`}
      <details class="sos-more">
        <summary>Need more help?${v.chevron()}</summary>
        <div class="sos-more-b">
          ${K&&o`<p class="sos-pulse">🌍 ${K.now>0?o`<b>${K.now===1?"Someone else is":`${K.now} others are`}</b> riding one out right now. `:""}${K.beaten>0?o`<b>${K.beaten}</b> craving${K.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&o`<button class="link sm center-link" onClick=${Ze}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${W===0?"glow":""}" onClick=${()=>ht(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>ht(!1)}>I Gave In</button>
      </div>
    </div>`}function Ze(){P(e=>o`<${ts} close=${e} />`,{tall:!0})}function ts({close:e}){let t=E(),[n,s]=y(""),l=d=>{d=d.trim(),d&&(g(10),k(c=>c.reasons.push({id:M(),text:d})),s(""))},a=new Set(t.reasons.map(d=>d.text));return o`
    <${B} title="My reasons" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>l(n)}>Add</button>
      </div>
      ${t.reasons.length>0&&o`<${S} header="Your reasons">
        ${t.reasons.map(d=>o`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>k(c=>{c.reasons=c.reasons.filter(i=>i.id!==d.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}
      <${S} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${Zt.filter(d=>!a.has(d)).map(d=>o`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>
    </div>`}function xt({ic:e,c:t,label:n,on:s,dot:l,onClick:a}){return o`<button class="sos-tool ${s?"on":""}" style=${`--c:${t}`} aria-pressed=${s?"true":void 0} onClick=${()=>{g(),a()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&o`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function es(){let e=ye(),[t,n]=y(0),[s,l]=y(0),[a,d]=y([]),[c,i]=y(!1),u=z(0);I(()=>{if(!t)return;let r=async()=>{try{let $=(await ce()).items.filter(R=>R.kind==="cheer"&&R.at>=t-2e3).reverse();$.length>u.current&&g([12,40,12]),u.current=$.length,d($)}catch{}};r();let p=setInterval(r,6e3);return()=>clearInterval(p)},[t]);let h=async()=>{if(!(c||t)){i(!0),g(12);try{let r=await de();l(r.sent),n(r.at||Date.now())}catch(r){x(r.message)}i(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:s,cheers:a,busy:c,go:h}}function ss({ask:e}){let{sent:t,cheers:n}=e;return o`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${v.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&o`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&o`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let l=Et.find(a=>a.kind===s.data?.kind)||Et[0];return o`<div class="sos-cheer" key=${s.id}>
        <${ge} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${l.e}</span>
      </div>`})}</div>`}
  </div>`}var zt=()=>import("./c-PDMLJB53.js").then(e=>e.openCravingMode()).catch(()=>x("Couldn’t open craving mode. Check your connection.")),Yt=80,os=20,Be=1500,Kt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],Te=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],ns=e=>Kt.find(t=>t.id===e)||Kt[0],as=e=>Te.find(t=>t.id===e)||Te[0],is=["❤️","👍","😂","🙌","🔥","🤔"],q="#0b1020",De={coach:o`<path d="M11.5 13l5 1.2M28.5 13l-5 1.2" stroke=${q} stroke-width="1.8" stroke-linecap="round" /><ellipse cx="14.5" cy="18.5" rx="2.3" ry="2.6" fill=${q} /><ellipse cx="25.5" cy="18.5" rx="2.3" ry="2.6" fill=${q} /><path d="M15 26q5 2 10 0" stroke=${q} stroke-width="2.2" fill="none" stroke-linecap="round" />`,friend:o`<ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill=${q} /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill=${q} /><path d="M13 24.5q7 6.5 14 0" stroke=${q} stroke-width="2.2" fill="none" stroke-linecap="round" />`,mentor:o`<path d="M11.8 18.6q2.7-2.6 5.4 0M22.8 18.6q2.7-2.6 5.4 0" stroke=${q} stroke-width="2" fill="none" stroke-linecap="round" /><path d="M15.5 26q4.5 2.8 9 0" stroke=${q} stroke-width="2.2" fill="none" stroke-linecap="round" />`,cheer:o`<ellipse cx="14.5" cy="17" rx="2.4" ry="3.2" fill=${q} /><ellipse cx="25.5" cy="17" rx="2.4" ry="3.2" fill=${q} /><path d="M14 23.5h12q-.8 6.5-6 6.5t-6-6.5z" fill=${q} />`};function Z({look:e,size:t=72,thinking:n=!1,alive:s=!1,face:l=""}){let a=ns(e);return l&&De[l]&&!n?o`<span class="bot-av" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true"><svg viewBox="0 0 40 40">${De[l]}</svg></span>`:o`<span class="bot-av ${n?"thinking":""} ${s?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var U=864e5;function rs(e,t,n){let s=t.history(e).filter(c=>c.end);if(!s.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let c of s.slice(0,3)){let i=Math.floor((n-new Date(c.end).getTime())/U),u=c.ex.slice(0,8).map(h=>{let r=t.exById(h.x,e),p=h.sets.filter(m=>m.d&&!m.w);return p.length?`${r.n} ${p.slice(0,5).map(m=>t.setText(m,r.t)).join(", ")}`:""}).filter(Boolean);u.length&&l.push(`- ${c.name||"Workout"}, ${i===0?"today":i===1?"yesterday":`${i} days ago`}: ${u.join("; ")}`)}let a={};for(let c of s.slice(0,30))for(let i of c.ex)a[i.x]=(a[i.x]||0)+1;let d=Object.entries(a).sort((c,i)=>i[1]-c[1]).slice(0,6).map(([c])=>{let i=t.bestSet(e,c),u=t.exById(c,e);return i?`${u.n} ${t.setText(i.set,u.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function ls(e,t=Date.now(),n=null){let s=[],l=it(e.profile);l&&s.push(`Age: ${l}`);for(let r of e.quits){let p=Math.floor(Y(r,t)/U),m=Math.floor(ie(r,t)/U),$=ae(r,t);s.push(`Quitting ${r.label}: ${p} days free now (best run ${m} days, ${r.resets?.length||0} restarts)${$>=1?`, about ${kt($,0)} saved`:""}`)}e.quits.length||s.push("Not quitting anything in Renuvia (here for fitness and habits).");let a=e.cravings.filter(r=>t-r.t<7*U);if(a.length){let r={};a.forEach(m=>(m.triggers||[]).forEach($=>{r[$]=(r[$]||0)+1}));let p=Object.entries(r).sort((m,$)=>$[1]-m[1]).slice(0,3).map(([m])=>m);s.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(m=>m.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let c=[...Array(7)].map((r,p)=>T(new Date(t-p*U))).map(r=>e.checkins[r]).filter(r=>r?.mood);if(c.length){let r=c.map(m=>te[m.mood-1]?.l).filter(Boolean),p=c.map(m=>m.sleep).filter(Boolean);s.push(`Check-ins in the last 7 days: ${c.length}; moods (newest first): ${r.join(", ")}${p.length?`; average sleep ${(p.reduce((m,$)=>m+$,0)/p.length).toFixed(1)} out of 5`:""}`),e.checkins[T(new Date(t))]?.mood||s.push("Hasn’t checked in today yet.")}let i=(e.fitness?.workouts||[]).filter(r=>r.end&&t-new Date(r.end).getTime()<28*U);if(i.length){let r=i.reduce((m,$)=>new Date(m.end)>new Date($.end)?m:$),p=Math.floor((t-new Date(r.end).getTime())/U);s.push(`Workouts in the last 4 weeks: ${i.length}; last one "${r.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else e.fitness?.workouts?.length&&s.push("No workouts logged in the last 4 weeks.");n&&s.push(...rs(e,n,t)),e.fitness?.routines?.length&&s.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(r=>r.name).join(", ")}`);let u=(e.goals||[]).filter(r=>!re(r,e)).slice(0,5);u.length&&s.push(`Goals: ${u.map(r=>r.name).join("; ")}`),e.reasons?.length&&s.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(r=>typeof r=="string"?r:r.text).filter(Boolean).join("; ")}`);let h=(e.events||[]).filter(r=>!r.outcome&&r.date>=T(new Date(t))).slice(0,2);return h.length&&s.push(`Tough days coming up: ${h.map(r=>`${r.title} on ${It(r.date,{day:"numeric",month:"short"})}`).join("; ")}`),s.join(`
`).slice(0,4500)}var cs=()=>!!mt()?.user?.isAdmin,ds=10*60*1e3,us=30,ps=2e5,hs=e=>Math.max(e.chat[e.chat.length-1]?.t||0,e.activeAt||0),$s=e=>(e.find(t=>t.role==="me")?.text||e[0]?.text||"Chat").replace(/\s+/g," ").trim().slice(0,90);function Ut(e){let t=e.bot.chat.filter(n=>!n.failed).map(({sug:n,...s})=>s);if(t.length){let n={id:M(),start:t[0].t,end:t[t.length-1].t,title:$s(t),chat:t,...e.bot.summary?{summary:e.bot.summary}:{}},s=0;e.bot.history=[n,...e.bot.history||[]].slice(0,us).filter(l=>l===n||(s+=JSON.stringify(l).length)<=ps)}e.bot.chat=[],delete e.bot.summary,e.bot.activeAt=Date.now()}function _t(){let e=E().bot;return V||!e?.chat?.length||Date.now()-hs(e)<ds?!1:(k(Ut),!0)}var bs=()=>{V||k(Ut)};function ms(e){V||k(t=>{let n=(t.bot.history||[]).findIndex(l=>l.id===e);if(n<0)return;let[s]=t.bot.history.splice(n,1);Ut(t),t.bot.chat=s.chat,s.summary&&(t.bot.summary=s.summary)})}var fs=e=>k(t=>{t.bot.history=(t.bot.history||[]).filter(n=>n.id!==e)}),V=!1;async function gs(e,t){let n=e.trim().slice(0,Be);if(!n||V)return;_t(),V=!0,t({thinking:!0,error:""});let s=M();k(l=>{l.bot.chat.push({id:s,role:"me",text:n,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-Yt)}),await Vt(s,t)}var ys=14,Ee=6,vs=12;function ks(e,t,n){let s=e.findIndex(c=>c.id===n),l=t?.upto?e.findIndex(c=>c.id===t.upto)+1:0,a=e.slice(Math.max(0,l),s+1).filter(c=>!c.failed||c.id===n).slice(-os),d=a.length>=ys?a[a.length-Ee]:null;return{list:a,roll:d,rollUpto:d?a[a.length-Ee-1].id:null}}async function Vt(e,t,n=!1){let s=E(),{list:l,roll:a,rollUpto:d}=ks(s.bot.chat,s.bot.summary,e),c=(s.bot.memory||[]).filter(r=>r.auto),i=s.bot.learn!==!1&&(s.bot.memory||[]).length>=vs&&c.length>=4&&!(Date.now()-(s.bot.tidyAt||0)<U),u="",h=new AbortController;dt={id:e,ctrl:h};try{let r=null,p=null,m=!1;if(await le("/bot/stream",{reqId:e,messages:l.map($=>({role:$.role,text:$.text})),context:s.bot.useData?ls(s,Date.now(),await Qt().catch(()=>null)):"",botName:s.bot.name,library:await Ss(),role:s.bot.role||"",touches:s.bot.touches||[],focus:s.bot.focus||[],memory:(s.bot.memory||[]).map($=>$.text),learn:s.bot.learn!==!1,summary:s.bot.summary?.text||"",...a?{rollBefore:a.text.slice(0,80)}:{},...i?{tidy:c.map($=>$.text)}:{}},$=>{$.t==="d"?(u+=$.x,t({live:u})):$.t==="reset"?(u="",t({live:u})):$.t==="done"?r=$:$.t==="error"&&(p=new Error($.error))},h.signal).catch($=>{if($.stopped||!$.offline||n||!navigator.onLine)throw $;m=!0}),!r&&!p&&!n&&(m||u))return t({live:""}),await new Promise($=>setTimeout($,1500)),await Vt(e,t,!0);if(!r)throw p||new Error(`${s.bot.name} couldn’t answer that. Try again.`);k($=>{let R=$.bot.chat.find(C=>C.id===e);R&&(delete R.failed,r.reaction&&(R.react=r.reaction)),r.summary&&d&&($.bot.summary={text:r.summary,upto:d}),i&&($.bot.tidyAt=Date.now()),r.tidy?.length&&$.bot.learn!==!1&&($.bot.memory=[...($.bot.memory||[]).filter(C=>!C.auto),...r.tidy.map(C=>({id:M(),text:C,auto:!0}))]);let w=$.bot.learn===!1?[]:(r.remember||[]).map(C=>({id:M(),text:C,auto:!0}));if(w.length){let C=[...$.bot.memory||[],...w];for(;C.length>12;){let O=C.findIndex(W=>W.auto&&!w.includes(W));C.splice(O>=0?O:0,1)}$.bot.memory=C}$.bot.chat.push({id:M(),rid:e,role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{},...w.length?{learned:w.map(C=>({id:C.id,text:C.text}))}:{}}),$.bot.chat=$.bot.chat.slice(-Yt)}),r.reaction&&g(10),t({thinking:!1,live:"",error:"",left:r.left})}catch(r){if(r.stopped){k(p=>{let m=p.bot.chat.find($=>$.id===e);m&&delete m.failed,u.trim()&&p.bot.chat.push({id:M(),rid:e,role:"bot",text:u.trim(),t:Date.now(),stopped:!0}),p.bot.chat=p.bot.chat.slice(-Yt)}),t({thinking:!1,live:"",error:""});return}r.data?.tooYoung&&k(p=>{p.bot.blocked=!0}),k(p=>{let m=p.bot.chat.find($=>$.id===e);m&&(m.failed=!0)}),t({thinking:!1,live:"",error:r.message})}finally{V=!1,dt?.id===e&&(dt=null)}}var dt=null;function ws(){dt&&(g(10),ft("POST","/bot/stop",{reqId:dt.id}).catch(()=>{}),dt.ctrl.abort())}var Fe="",Qt=()=>import("./c-KV5WZGGY.js"),Re=e=>import("./c-DBV7Q6XL.js").then(t=>t.startWorkout(e)),Ss=async()=>Fe||(Fe=(await Qt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Oe=(e,t,n={})=>k(s=>{let l=s.bot.chat.find(a=>a.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},n)}),Pe=(e,t)=>e.fitness.routines.find(n=>n.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Ie={craving_mode:{icon:()=>o`<${Bt} g=${{icon:"waves"}} />`,c:"#5AC8FA",label:"Ride it out"},breathe:{icon:()=>o`<${Ds} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>v.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>v.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>v.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>v.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Cs(e,t,n,s){if(g(10),n.type==="craving_mode")zt();else if(n.type==="breathe")Wt();else if(n.type==="check_in")location.hash="#checkin";else if(n.type==="start_routine"){let l=Pe(e,n.name);l?Re(l):x("That routine isn’t saved any more")}else if(n.type==="plan_ahead")ct({title:n.name,emoji:"📅",date:n.date&&n.date>=T()?n.date:T(H(new Date,1)),trigger:"",plan:n.note||""});else if(n.type==="log_craving"){let l=e.cravings.filter(a=>a.beaten).length+1;k(a=>a.cravings.push({id:M(),t:Date.now(),quitIds:a.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Oe(t.id,s),x(`Craving beaten. That’s ${l} 🛡️`)}}function xs({s:e,m:t}){let n=(t.acts||[]).map((a,d)=>({a,i:d})),s=n.filter(({a})=>a.type!=="save_routine"&&Ie[a.type]&&(a.type!=="start_routine"||Pe(e,a.name))),l=n.filter(({a})=>a.type==="save_routine"&&a.exercises?.length);return!s.length&&!l.length?null:o`
    ${l.map(({a,i:d})=>o`<${Ts} key=${d} s=${e} m=${t} a=${a} i=${d} />`)}
    ${s.length>0&&o`<div class="bot-btns">${s.map(({a,i:d})=>{let c=Ie[a.type];return o`<button key=${d} class="bot-btn ${a.done?"done":""}" style=${`--c:${c.c}`} disabled=${a.done} onClick=${()=>Cs(e,t,a,d)}>
        <span class="bb-ic">${a.done?v.check():c.icon()}</span>${a.done?c.done||"Done":a.label||c.label}</button>`})}</div>`}`}var As=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Ts({s:e,m:t,a:n,i:s}){let[l,a]=y(null);I(()=>{Qt().then(a).catch(()=>{})},[]);let d=r=>l?l.exById(r,e).n:"…",c=n.rid&&e.fitness.routines.find(r=>r.id===n.rid),i=n.exercises.reduce((r,p)=>r+p.sets,0),u=()=>c||{name:n.name,ex:n.exercises.map(r=>({x:r.id,sets:r.sets,reps:r.reps}))},h=()=>{g(15);let r=M();k(p=>{p.fitness.routines.push({id:r,name:n.name,ex:n.exercises.map(m=>({x:m.id,sets:m.sets,reps:m.reps}))})}),Oe(t.id,s,{rid:r}),x("Saved to your routines in Fitness")};return o`<div class="bot-wo ai-card">
    <div class="bwo-head"><span class="bwo-ic">${v.dumbbell()}</span>
      <div><b>${n.name}</b><small>${n.exercises.length} ${n.exercises.length===1?"exercise":"exercises"} · ${i} sets</small></div></div>
    <ol class="bwo-list">${n.exercises.map((r,p)=>o`<li key=${p}><span class="bwo-n">${p+1}</span><span class="bwo-name">${d(r.id)}</span><span class="bwo-sets">${r.sets} × ${As(r.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${c?o`<span class="bwo-saved">${v.check()} Saved</span>`:o`<button class="bwo-save" onClick=${h}>Save as Routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{g(12),Re(u())}}>Start Now</button>
    </div>
  </div>`}var Ds=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,Nt=e=>`tel:${e.replace(/\s/g,"")}`;function Es({kind:e}){return e==="crisis"?o`<div class="bot-help crisis" role="note">
      <b>${v.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${Nt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?o`<div class="bot-help" role="note">
      <b>${v.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${Nt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${Nt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:o`<div class="bot-help soft" role="note">
    <b>${v.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var jt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,n)=>n%2?o`<b>${t}</b>`:t);function Xt({text:e}){let t=[],n=null;for(let s of String(e).split(`
`)){let l=s.trim(),a=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let c=a?"ul":"ol";(!n||n.type!==c)&&(n={type:c,items:[]},t.push(n)),n.items.push(a?a[1]:d[2])}else n=null,l&&t.push({type:"p",text:l})}return t.map(s=>s.type==="p"?o`<p>${jt(s.text)}</p>`:s.type==="ul"?o`<ul class="rt-ul">${s.items.map(l=>o`<li><i class="rt-dot"></i><span>${jt(l)}</span></li>`)}</ul>`:o`<ol class="rt-ol">${s.items.map((l,a)=>o`<li><span class="rt-n">${a+1}</span><span>${jt(l)}</span></li>`)}</ol>`)}function Fs({s:e,m:t,onRetry:n,look:s,last:l,editable:a,onEdit:d}){let[c,i]=y(!1),u=z(null);I(()=>{if(!c)return;let r=p=>{u.current?.contains(p.target)||i(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[c]);let h=r=>{g(8),k(p=>{let m=p.bot.chat.find($=>$.id===t.id);m&&(m.react=m.react===r?void 0:r)}),i(!1)};return t.role==="me"?o`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&o`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&o`<button class="bot-retry" onClick=${()=>n(t.id)}>${v.refresh()} Not sent. Tap to try again</button>`}
        ${a&&!t.failed&&o`<button class="bot-edit" onClick=${()=>d(t)}><${Rs} /> Edit</button>`}
      </div>
    </div>`:o`<div class="bot-msg bot">
    <${Z} look=${s} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${Xt} text=${t.text} />${t.stopped&&o`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&o`<${Es} kind=${t.help} />`}
      ${t.acts?.length>0&&o`<${xs} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(r=>(e.bot.memory||[]).some(p=>p.id===r.id)).map(r=>o`<div class="bot-learned" key=${r.id}>
        <span>${v.check()} Remembered: ${r.text}</span>
        <button class="link sm" onClick=${()=>{g(),k(p=>{p.bot.memory=(p.bot.memory||[]).filter(m=>m.id!==r.id)}),x("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!c&&o`<button class="bot-mine" onClick=${()=>i(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${c?o`<div class="bot-pick" role="group" aria-label="React">${is.map(r=>o`<button class=${t.react===r?"on":""} onClick=${()=>h(r)} aria-label=${`React ${r}`}>${r}</button>`)}</div>`:!t.react&&o`<button class="bot-react-btn" onClick=${()=>i(!0)} aria-label="Add a reaction"><${qe} /> React</button>`}
        ${!c&&t.rid&&(l||t.vote)&&o`<${Ms} m=${t} />`}
        ${!c&&o`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>Ls(t.text)}><${Bs} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&o`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Is.map(([r,p])=>o`<button key=${r} onClick=${()=>Gt(t,-1,r)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Is=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function Gt(e,t,n){g(8);let s=n?t:e.vote===t?0:t;k(l=>{let a=l.bot.chat.find(d=>d.id===e.id);a&&(a.vote=s||void 0,a.why=n||void 0)}),n?x("Thanks. That helps Renu get better"):s===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),ft("POST","/bot/feedback",{reqId:e.rid,vote:s,...n?{reason:n}:{}}).catch(()=>{})}function Ms({m:e}){let t=n=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${n?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return o`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>Gt(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>Gt(e,-1)}>${t(!0)}</button>
  </span>`}async function Ls(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{let s=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});s.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(s),s.select(),s.setSelectionRange(0,t.length);try{n=document.execCommand("copy")}catch{n=!1}s.remove()}n?(g(8),x("Copied")):x("Couldn’t copy on this phone")}var Bs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,Rs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,Os=()=>o`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,qe=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Ps=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,qs=[{id:"coach",l:"Coach",d:"Practical, next steps"},{id:"friend",l:"Friend",d:"Warm and on your side"},{id:"mentor",l:"Mentor",d:"Calm, big-picture"},{id:"cheer",l:"Cheerleader",d:"Upbeat, celebrates wins"}],Ws=[{id:"funny",l:"Funny",d:"Light, kind humour",icon:()=>qe()},{id:"short",l:"Short Answers",d:"A few sentences",icon:()=>Ns()},{id:"tough",l:"Tough Love",d:"Holds you to your goals",icon:()=>v.medal()},{id:"science",l:"Science-Backed",d:"The why behind the advice",icon:()=>js()}],Ht=2,Ns=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h9M5 16h6"/></svg>`,js=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a2 2 0 0 0 1.8 2.8h9.4a2 2 0 0 0 1.8-2.8l-5-9V3.5"/><path d="M8 15h8"/></svg>`,Hs=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Ys(e,t){let n=c=>t.includes(c),s={coach:"Right, let’s handle this. Ten slow breaths, then a glass of water.",friend:"Ah, I get it, these are rough. Let’s breathe through it together.",mentor:"This feeling is a wave. Breathe slowly and watch it rise and fall.",cheer:"You’ve beaten every one so far, and you’ll beat this one too! Ten slow breaths."}[e]||"Let’s ride this out. Try ten slow breaths.";if(n("short"))return s;let l=n("science")?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",a=n("tough")?" You made a promise to yourself. Keep it.":"",d=n("funny")?" Your lungs are already writing you a thank-you note.":"";return`${s}${l}${a}${d}`}function Me(){g(),P(e=>o`<${Ks} close=${e} />`,{tall:!0})}function Ks({close:e}){let[t,n]=y(E());return I(()=>wt(n),[]),o`<${B} title="Personality" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body bot-psheet"><${_s} s=${t} /></div>`}function _s({s:e}){let[t,n]=y(""),s=e.bot,l=s.touches||[],a=i=>{g(6),k(u=>Object.assign(u.bot,i))},d=i=>{let u=l.includes(i);if(!u&&l.length>=Ht){x(`Pick up to ${Ht}. Turn one off first.`);return}a({touches:u?l.filter(h=>h!==i):[...l,i]})},c=()=>{let i=t.trim().slice(0,120);i&&(g(10),k(u=>{u.bot.memory=[...u.bot.memory||[],{id:M(),text:i}].slice(-12)}),n(""))};return o`<div class="bot-personality">
      <section class="group">
        <h2 class="group-h">Who ${s.name} is</h2>
        <div class="role-grid" role="radiogroup" aria-label=${`Who ${s.name} is`}>
          ${qs.map(i=>{let u=s.role===i.id;return o`<button key=${i.id} class="role-card ${u?"on":""}" role="radio" aria-checked=${u}
            onClick=${()=>a({role:u?"":i.id})}>
            <${Z} look=${s.look} size=${46} face=${i.id} />
            <b>${i.l}</b><small>${i.d}</small>
            ${u&&o`<span class="role-tick">${v.check()}</span>`}
          </button>`})}
        </div>
        <p class="group-f">Pick one, or none for ${s.name}’s usual self.</p>
      </section>

      <${S} header="Touches" footer=${`Up to ${Ht}. Safety and accuracy always come first, whatever you pick.`}>
        ${Ws.map(i=>o`<${L} key=${i.id} icon=${i.icon()} tint="#AEB6C6" title=${i.l} sub=${i.d}>
          <${rt} on=${l.includes(i.id)} onChange=${()=>d(i.id)} label=${i.l} /></${L}>`)}
        <div class="pad coach-example"><${Z} look=${s.look} size=${26} face=${s.role||""} /><p>${Ys(s.role,l)}</p></div>
      </${S}>

      <${S} header="Focus on" footer=${`${s.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Hs.map(i=>{let u=(s.focus||[]).includes(i.id);return o`<button key=${i.id} class="chip big ${u?"on":""}" style="--c:#30D158"
          onClick=${()=>{g(),k(h=>{let r=h.bot.focus||[];h.bot.focus=u?r.filter(p=>p!==i.id):[...r,i.id]})}}>${i.l}</button>`})}</div>
      </${S}>

      <${S} header=${`Things ${s.name} remembers`} footer=${`${s.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(s.memory||[]).map(i=>o`<div class="row coach-mem" key=${i.id}><span class="row-main"><span class="row-title">${i.text}</span>${i.auto&&o`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${i.text}”`} onClick=${()=>{g(),k(u=>{u.bot.memory=(u.bot.memory||[]).filter(h=>h.id!==i.id)})}}>${v.trash()}</button></div>`)}
        ${(s.memory||[]).length<12&&o`<form class="row coach-add" onSubmit=${i=>{i.preventDefault(),c()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${i=>n(i.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${L} icon=${v.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${s.name} saves useful things you tell it`}><${rt} on=${s.learn!==!1} onChange=${i=>a({learn:i})} label="Learn from our chats" /></${L}>
      </${S}>
      <${S} header="Look">
        <div class="bot-looks">${Kt.map(i=>o`<button class="bot-look ${s.look===i.id?"on":""}" onClick=${()=>a({look:i.id})} aria-pressed=${s.look===i.id}>
          <${Z} look=${i.id} size=${48} /><small>${i.name}</small></button>`)}</div>
      </${S}>

      <${S} header="Personal" footer=${`${s.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${L} icon=${v.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${rt} on=${s.useData} onChange=${i=>a({useData:i})} label="Use my Renuvia data" /></${L}>
      </${S}>
      <${S}>
        <${L} icon=${v.trash()} danger title="Clear chat" onClick=${()=>lt({title:"Clear chat?",text:`This deletes your messages with ${s.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{k(i=>{i.bot.chat=[],delete i.bot.summary}),x("Chat cleared")}})} />
        ${(s.history||[]).length>0&&o`<${L} icon=${v.trash()} danger title="Delete chat history" onClick=${()=>lt({title:"Delete chat history?",text:`This deletes all ${s.history.length} past chats on all your devices. Your current chat and the things ${s.name} remembers stay.`,confirm:"Delete History",onConfirm:()=>{k(i=>{i.bot.history=[]}),x("History deleted")}})} />`}
      </${S}>
    </div>`}var Gs=e=>{let t=as(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function zs(){let[e,t]=y(!0);return I(()=>{let n=0,s=()=>{n=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{n||(n=requestAnimationFrame(s))};window.addEventListener("scroll",l,{passive:!0});let a=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),n&&cancelAnimationFrame(n)}},[]),e}function Us(){let[e,t]=y({kb:0,vb:0});I(()=>{let s=window.visualViewport;if(!s)return;let l=()=>t(i=>{let u=Math.max(0,Math.round(window.innerHeight-s.height-s.offsetTop)),h=Math.round(s.offsetTop+s.height);return i.kb===u&&i.vb===h?i:{kb:u,vb:h}}),a,d,c=()=>{l(),clearTimeout(a),clearTimeout(d),a=setTimeout(l,120),d=setTimeout(l,450)};return s.addEventListener("resize",c),s.addEventListener("scroll",c),window.addEventListener("resize",c),window.addEventListener("focusin",c),window.addEventListener("focusout",c),l(),()=>{clearTimeout(a),clearTimeout(d),s.removeEventListener("resize",c),s.removeEventListener("scroll",c),window.removeEventListener("resize",c),window.removeEventListener("focusin",c),window.removeEventListener("focusout",c)}},[]);let n=e.kb>80?e.kb:0;return I(()=>(document.documentElement.classList.toggle("kb-open",n>0),()=>document.documentElement.classList.remove("kb-open")),[n>0]),{kb:n,vb:e.vb}}var Vs=e=>e?"Thinking…":navigator.onLine?"":"Offline";function Qs(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>zt():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Wt():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var Xs=[{open:()=>zt(),t:"I’m craving",sub:"Ride it out together",icon:()=>o`<${Bt} g=${{icon:"waves"}} />`,c:"#5AC8FA"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>v.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>v.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>o`<${Ps} />`,c:"#A26BFF"}];function Js({s:e,name:t,onAsk:n}){let s=mt()?.user?.firstName,l=e.quits[0],a=l?Math.floor(Y(l)/U):null,d=!!e.checkins[T()]?.mood,c=Ft(new Date).getTime(),i=(e.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=c).length;return o`<div class="bot-welcome">
    <h2>Hi${s?` ${s}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&o`<div><b>${a}</b><small>${a===1?"Day":"Days"} ${l.label} Free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${i}</b><small>${i===1?"Workout":"Workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Xs.map(u=>o`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():n(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}var Le=e=>{let t=new Date(e),n=T(new Date),s=T(t),l=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return s===n?`Today, ${l}`:s===T(H(new Date,-1))?`Yesterday, ${l}`:`${It(t,{weekday:"short",day:"numeric",month:"short"})}, ${l}`};function Zs({s:e,onBack:t}){let n=e.bot,[s,l]=y(null),a=n.history||[],d=s&&a.find(c=>c.id===s);if(d){let c=()=>{g(10),ms(d.id),t()},i=()=>lt({title:"Delete this chat?",text:`It comes out of your history on all your devices. Things ${n.name} remembers stay.`,confirm:"Delete Chat",onConfirm:()=>{fs(d.id),l(null),x("Chat deleted")}});return o`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${()=>{g(),l(null)}}>${v.chevron()} All chats</button>
      <p class="bot-hist-when">${Le(d.start)}</p>
      <div class="bot-chat read">
        ${d.chat.map(u=>u.role==="me"?o`<div class="bot-msg me" key=${u.id}><div class="bot-col"><div class="bot-bubble">${u.text}</div></div></div>`:o`<div class="bot-msg bot" key=${u.id}><${Z} look=${n.look} size=${30} /><div class="bot-col"><div class="bot-text"><${Xt} text=${u.text} /></div></div></div>`)}
      </div>
      <button class="btn block big bot-hist-go" onClick=${c}>Continue This Chat</button>
      <button class="fx-discard" onClick=${i}>Delete Chat</button>
    </div>`}return o`<div class="bot-hist">
    ${n.chat.length>0&&o`<button class="btn block bot-hist-go" onClick=${()=>{g(10),bs(),t()}}>${v.plus()} New Chat</button>`}
    ${a.length?o`<${S} footer=${`A new chat starts after 10 minutes away. ${n.name} still remembers what’s in Personality, in every chat.`}>
      ${a.map(c=>o`<button class="row tap bot-hist-row" key=${c.id} onClick=${()=>{g(),l(c.id),window.scrollTo(0,0)}}>
        <span class="row-main"><span class="row-title">${c.title}</span><span class="row-sub">${Le(c.start)} · ${c.chat.length} ${c.chat.length===1?"message":"messages"}</span></span>
        <span class="row-chev">${v.chevron()}</span></button>`)}
    <//>`:o`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${n.name} starts a new chat and the old one is kept here.</p>`}
  </div>`}function Lo({s:e}){let t=e.bot,[n,s]=y({thinking:V,error:"",left:null}),[l,a]=y(""),{kb:d,vb:c}=Us(),[i,u]=y(!1);I(()=>{document.documentElement.classList.toggle("typing",i)},[i]),I(()=>()=>document.documentElement.classList.remove("typing"),[]);let h=z(null),[r,p]=y(()=>{let f="";try{f=sessionStorage.getItem("renuPage")||"",sessionStorage.removeItem("renuPage")}catch{}return f==="history"?"history":"chat"}),m=z(null),$=z(null),R=it(e.profile),w=!cs(),C=w||t.blocked||R!=null&&R<18,O=t.chat.length,W=f=>s(b=>({...b,...f}));I(()=>{_t();let f=()=>{document.visibilityState==="visible"&&_t()};return document.addEventListener("visibilitychange",f),()=>document.removeEventListener("visibilitychange",f)},[]);let ut=z(!0);yt(()=>{O&&ut.current?requestAnimationFrame(()=>m.current?.scrollIntoView({block:"end"})):O&&m.current?.scrollIntoView({block:"end",behavior:"smooth"}),ut.current=!1},[O,n.thinking]),yt(()=>{n.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&m.current?.scrollIntoView({block:"end"})},[n.live]),yt(()=>{O&&m.current?.scrollIntoView({block:"end"});let f=$.current;if(!f||document.activeElement!==f)return;let b=()=>{if(document.activeElement===f){let G=f.selectionStart,J=f.selectionEnd;f.setSelectionRange(G,J)}},A=requestAnimationFrame(b),N=setTimeout(b,320);return()=>{cancelAnimationFrame(A),clearTimeout(N)}},[d,i]);let j=f=>gs(f,W),gt=f=>{let b=Qs(f);b?(g(10),b()):j(f)},pt=()=>{if(n.thinking||!l.trim())return;let f=l;a(""),$.current&&($.current.style.height=""),j(f)},tt=f=>{g(8),k(b=>{let A=b.bot.chat.findIndex(N=>N.id===f.id);A>=0&&b.bot.chat.splice(A)}),a(f.text),requestAnimationFrame(()=>{let b=$.current;b&&(b.focus(),b.style.height="",b.style.height=Math.min(120,b.scrollHeight)+"px",b.setSelectionRange(b.value.length,b.value.length))})},K=f=>{V||(W({thinking:!0,error:""}),V=!0,Vt(f,W))},et=Vs(n.thinking),st=zs(),ot=t.chat[t.chat.length-1],X=!n.thinking&&!C&&t.agreedAt&&ot?.role==="bot"&&ot.sug?.length?ot.sug:[],D=!C&&!!t.agreedAt,ht=f=>{f!==r&&(g(),p(f),window.scrollTo(0,0))},$t=o`<header class="bot-head">
    <span class="bot-aura float ${n.thinking?"busy":""}" role=${D?"button":void 0} tabindex=${D?0:void 0} aria-label=${D?`Customise ${t.name}'s personality`:void 0} onClick=${()=>D&&Me()}><${Z} look=${t.look} size=${64} thinking=${n.thinking} alive />${D&&o`<span class="bot-face-edit" aria-hidden="true">${v.pencil()}</span>`}</span>
    <div class="bot-who island ${n.thinking?"busy":""} ${D?"tappable":""}" key=${et} role=${D?"button":void 0} tabindex=${D?0:void 0} onClick=${()=>D&&Me()}>
      <div class="bot-name">${t.name}</div>
      ${et&&o`<div class="bot-status ${n.thinking?"busy":et==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${et}</div>`}
    </div>
    ${D&&o`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["history","History"]].map(([f,b])=>o`<button key=${f} role="tab" aria-selected=${r===f} class=${r===f?"on":""} onClick=${()=>ht(f)}>${b}</button>`)}
    </div>`}
  </header>`,_;if(w)_=o`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(C)_=o`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(r==="history")_=o`<${Zs} s=${e} onBack=${()=>ht("chat")} />`;else{let f=t.chat[t.chat.length-1]?.id,b=[...t.chat].reverse().find(A=>A.role==="me")?.id;_=o`<div class="bot-chat">
      ${!O&&o`<${Js} s=${e} name=${t.name} onAsk=${j} />`}
      ${t.chat.map(A=>o`<${Fs} key=${A.id} s=${e} m=${A} look=${t.look} onRetry=${K} last=${A.id===f&&!n.thinking}
        editable=${A.id===b&&!n.thinking} onEdit=${tt} />`)}
      ${n.thinking&&o`<div class="bot-msg bot"><${Z} look=${t.look} size=${30} thinking /><div class="bot-col">${n.live?o`<div class="bot-text live" aria-live="polite"><${Xt} text=${n.live} /></div>`:o`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${n.error&&o`<p class="bot-err">${n.error}</p>`}
      ${n.left!=null&&n.left<=10&&o`<p class="bot-note">${n.left} ${n.left===1?"message":"messages"} left today</p>`}
      <div ref=${m} class="bot-end ${X.length?"with-sugs":""}"></div>
    </div>`}else{let f=(b,A,N,G)=>o`<div class="bot-point"><span class="bp-ic" style=${`--c:${A}`}>${b}</span><div><b>${N}</b><small>${G}</small></div></div>`;_=o`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${f(v.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${f(v.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${f(v.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{g(10),k(b=>{b.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let At=!C&&!!t.agreedAt&&r==="chat";return o`<div class=${`bot-page ${n.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Gs("night")} aria-hidden="true"><i class="glow g1"></i><i class="glow g2"></i><i class="glow g3"></i><i class="glow g4"></i></div>
    ${$t}
    ${_}
    ${At&&o`<form ref=${h} class=${`bot-compose ${n.thinking?"thinking":""}`} style=${(i||d)&&c?`top:${Math.max(8,c-(h.current?.offsetHeight||64)-8)}px;bottom:auto`:""} onSubmit=${f=>{f.preventDefault(),pt()}}>
      ${X.length>0&&o`<div class=${`bot-sugs dock ${st?"":"away"}`} key=${ot.id} aria-hidden=${!st}>${X.map(f=>o`<button type="button" class="bot-sug" onClick=${()=>gt(f)}>${f}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${$} rows="1" onFocus=${()=>{u(!0),setTimeout(()=>m.current?.scrollIntoView({block:"end"}),350)}} onBlur=${()=>u(!1)} maxlength=${Be} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${f=>{a(f.target.value),f.target.style.height="",f.target.style.height=Math.min(120,f.target.scrollHeight)+"px"}}
          onKeyDown=${f=>{f.key==="Enter"&&!f.shiftKey&&!("ontouchstart"in window)&&(f.preventDefault(),pt())}}></textarea>
        ${n.thinking?o`<button class="bot-send stop" type="button" onClick=${ws} aria-label="Stop">${Os()}</button>`:o`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{ve as a,ao as b,io as c,Ge as d,po as e,Wt as f,Ze as g,Z as h,ls as i,cs as j,Gs as k,Lo as l};
