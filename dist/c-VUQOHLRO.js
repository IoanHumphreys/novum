import{i as ve,q as ke}from"./c-TLVHUIAG.js";import{a as me,b as fe,d as ge,g as ye,m as ot}from"./c-3LCR4PUA.js";import{aa as ue,c as Ft,f as Et,g as de,ga as pe,ha as It}from"./c-HMICKZE2.js";import{c as Mt}from"./c-2F5Z6RVO.js";import{Ba as f,Ca as he,D as mt,Da as k,E as se,H as T,Ha as H,I as nt,Ka as O,L as _,M as ne,Ma as $e,N as xt,Na as ht,O as Dt,Oa as w,P as ft,Pa as L,Q as I,S as M,T as oe,Ta as be,Ua as D,W as v,aa as At,b as g,ba as q,c as B,d as $t,e as K,f as o,ga as ae,i as bt,ia as ie,ka as re,la as le,pa as Tt,s as Z,t as Zt,u as te,v as ee,y as Ct,ya as ce}from"./c-WPSOKJKU.js";var Pt=864e5,Bt=40,Rt=2,gt=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function we(e,t=M()){if(e.unlock?.type==="date")return nt(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let n=t.quits.find(s=>s.id===e.unlock.quitId)||t.quits[0];return n?At(n).getTime()+e.unlock.days*Pt:null}return null}var Ce=(e,t,n=Date.now())=>e.unlock?.type==="sos"||we(e,t)!=null&&n>=we(e,t);function Se(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${gt(nt(e.unlock.date))}`;let n=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],s=bt.find(l=>l.days===e.unlock?.days);return`Opens at ${s?s.label:`${e.unlock?.days} days`}${n?` ${n.label} free`:""}`}function Qs({s:e}){let t=Date.now(),n=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&Ce(l,e,t));if(!n.length)return null;let s=n[0];return o`<section class="group">
    <button class="card letter-card tap" onClick=${()=>yt(s.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${gt(s.at)}. It just unlocked.${n.length>1?` (${n.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function xe(e){let t=e.letters.filter(n=>n.unlock?.type==="sos");return t.length?t.find(n=>!n.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function Js(){f(),H(e=>o`<${Oe} close=${e} />`,{tall:!0})}function Oe({close:e}){let[t,n]=g(M());B(()=>oe(i=>n(i)),[]);let s=Date.now(),l=[...t.letters].sort((i,d)=>d.at-i.at);return o`
    <${O} title="Letters to future you" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?o`<${be} icon=${k.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>Lt()} />`:o`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>Lt()}>${k.pencil()} Write a Letter</button>`}
      ${l.length>0&&o`<${w} header="Your letters">
        ${l.map(i=>{let d=Ce(i,t,s);return o`<${L} key=${i.id} icon=${d?i.openedAt?"📖":"💌":"🔒"} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${gt(i.at)}${i.audio?" · 🎙️":""}`} sub=${d&&i.unlock?.type!=="sos"?i.openedAt?"Opened":"Ready to open":Se(i,t)}
            chevron=${d} onClick=${d?()=>yt(i.id):()=>D(`${Se(i,t)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}function Lt(){H(e=>o`<${Pe} close=${e} />`,{tall:!0})}function Pe({close:e}){let t=M(),s=t.quits.filter(S=>At(S).getTime()<=Date.now()).sort((S,G)=>q(G)-q(S))[0]||t.quits[0],l=s?q(s)/Pt:0,i=bt.filter(S=>S.days>l&&S.days>=7),[d,a]=g(s&&i.length?"days":"sos"),[c,u]=g(i[0]?.days||30),[$,r]=g(T(_(new Date,30))),[p,b]=g(""),[h,A]=g(null),F=t.letters.filter(S=>S.audio).length,x=(p.trim()||h)&&(d!=="date"||$>T()),N=()=>{if(!x)return;f(20);let S=d==="days"?{type:d,days:c,quitId:s?.id}:d==="date"?{type:d,date:$}:{type:"sos"};v(G=>{G.letters=[...G.letters,{id:I(),at:Date.now(),text:p.trim().slice(0,2e3),audio:h||null,unlock:S,openedAt:null}]}),D("Sealed 💌 Future you will thank you"),e()};return o`
    <${O} title="Write to future you" left=${o`<button class="link" onClick=${e}>Cancel</button>`} right=${o`<button class="link b" disabled=${!x} onClick=${N}>Seal</button>`} />
    <div class="sheet-body">
      <${w} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${p} onInput=${S=>b(S.target.value)}></textarea>
      <//>
      <${w} header="Or record your voice" footer=${F>=Rt&&!h?`You’ve kept ${Rt} voice letters already. Delete one to record another.`:`Up to ${Bt} seconds. Hearing your own voice hits differently.`}>
        <${qe} value=${h} onChange=${A} disabled=${F>=Rt&&!h} />
      <//>
      <${w} header="When should it open?">
        <div class="pad"><${$e} options=${[...s&&i.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${a} /></div>
        ${d==="days"&&o`<div class="chip-row pad-chips">${i.map(S=>o`<button key=${S.days} class="chip ${c===S.days?"on":""}" style="--c:#FF375F" onClick=${()=>{f(),u(S.days)}}>${S.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${bt.find(S=>S.days===c)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&o`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${T(_(new Date,1))} value=${$} onInput=${S=>r(S.target.value)} /></span></label>`}
        ${d==="sos"&&o`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function qe({value:e,onChange:t,disabled:n}){let[s,l]=g(null),[i,d]=g(0),a=K();B(()=>()=>{clearInterval(a.current),s?.stream.getTracks().forEach($=>$.stop())},[s]);let c=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){D("Recording isn’t supported on this phone. Write it instead.");return}try{let $=await navigator.mediaDevices.getUserMedia({audio:!0}),r=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(A=>MediaRecorder.isTypeSupported?.(A))||"",p=new MediaRecorder($,{...r?{mimeType:r}:{},audioBitsPerSecond:24e3}),b=[];p.ondataavailable=A=>A.data.size&&b.push(A.data),p.onstop=()=>{$.getTracks().forEach(x=>x.stop());let A=new Blob(b,{type:p.mimeType||r||"audio/webm"}),F=new FileReader;F.onload=()=>{t(F.result),l(null)},F.readAsDataURL(A)},p.start(),f(15),d(0),l({mr:p,stream:$});let h=Date.now();a.current=setInterval(()=>{let A=Math.floor((Date.now()-h)/1e3);d(A),A>=Bt&&(clearInterval(a.current),p.state==="recording"&&p.stop())},250)}catch{D("Allow the microphone for Renuvia to record a voice letter.")}},u=()=>{f(10),clearInterval(a.current),s?.mr.state==="recording"&&s.mr.stop()};return e?o`<div class="rec-row"><audio controls src=${e} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>t(null)}>${k.trash()}</button></div>`:o`<div class="rec-row">
    <button class="rec-btn ${s?"on":""}" disabled=${n} onClick=${s?u:c} aria-label=${s?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${s?o`Recording… <b>0:${String(i).padStart(2,"0")}</b> / 0:${Bt}`:"Tap to record"}</span>
  </div>`}function yt(e){H(t=>o`<${Ne} id=${e} close=${t} />`,{tall:!0})}function Ne({id:e,close:t}){let s=M().letters.find(c=>c.id===e),[l,i]=g(!1);if(B(()=>{if(!s)return;let c=setTimeout(()=>{i(!0),f(20)},650);return s.openedAt||v(u=>{u.letters=u.letters.map($=>$.id===e?{...$,openedAt:Date.now()}:$)}),()=>clearTimeout(c)},[]),!s)return o`<${O} title="Letter" right=${o`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-s.at)/Pt);return o`
    <${O} title="From past you" left=${o`<button class="link danger" onClick=${()=>ot({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{v(c=>{c.letters=c.letters.filter(u=>u.id!==e)}),t()}})}>Delete</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${gt(s.at)}${d>0?` · ${d} day${d===1?"":"s"} ago`:""}</div>
          ${s.audio&&o`<audio controls autoplay src=${s.audio} preload="auto"></audio>`}
          ${s.text&&o`<p class="lp-text">${s.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(Lt,350)}}>Write the Next One</button>
    </div>`}var De=e=>nt(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function je(){f(),H(e=>o`<${We} close=${e} />`,{tall:!0})}function We({close:e}){let[t,n]=g(M()),s=()=>n(M()),l=T(),i=t.events.filter(a=>a.date>=l&&!a.outcome).sort((a,c)=>a.date.localeCompare(c.date)),d=Z.filter(a=>t.plans[a]);return o`
    <${O} title="Plan ahead" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${w} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(a=>o`<${L} key=${a.id} icon=${a.emoji} iconBg="#FF9F0A" title=${a.title} detail=${a.date===l?"Today":De(a.date)} chevron
          onClick=${()=>at(a,s)} />`)}
        <${L} icon=${k.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>at(null,s)} />
      <//>
      <${w} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(a=>o`<${L} key=${a} icon="🧭" iconBg="#5E5CE6" title=${`If: ${a.toLowerCase()}`} sub=${`Then: ${t.plans[a]}`} chevron onClick=${()=>qt(a,s)} />`)}
        ${Z.filter(a=>!t.plans[a]).length>0&&o`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${Z.filter(a=>!t.plans[a]).map(a=>o`<button key=${a} class="chip" style="--c:#5E5CE6" onClick=${()=>qt(a,s)}>${a}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function qt(e,t){H(n=>o`<${Ye} trigger=${e} close=${()=>{n(),t?.()}} />`)}function Ye({trigger:e,close:t}){let[n,s]=g(M().plans[e]||""),l=()=>{f(12),v(i=>{i.plans={...i.plans},n.trim()?i.plans[e]=n.trim().slice(0,120):delete i.plans[e]}),D(n.trim()?"Plan saved 🧭":"Plan removed"),t()};return o`
    <${O} title=${`If: ${e.toLowerCase()}`} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${w} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${w} header="Ideas">
        <div class="chip-row">${(mt[e]||mt.Other).map(i=>o`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{f(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${M().plans[e]&&o`<button class="btn btn-plain danger block" onClick=${()=>{s(""),v(i=>{i.plans={...i.plans},delete i.plans[e]}),D("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function at(e,t){H(n=>o`<${He} ev=${e} close=${()=>{n(),t?.()}} />`,{tall:!0})}function He({ev:e,close:t}){let n=!!e?.id,[s,l]=g(e||{title:"",emoji:"🎉",date:T(_(new Date,1)),trigger:"",plan:""}),i=$=>r=>l({...s,[$]:r.target.value}),d=s.title.trim()&&s.date,a=()=>{if(!d)return;f(12);let $={...s,title:s.title.trim().slice(0,40),plan:(s.plan||"").trim().slice(0,160)};v(r=>{n?r.events=r.events.map(p=>p.id===e.id?{...p,...$}:p):r.events=[...r.events,{...$,id:I(),outcome:null}]}),D(n?"Saved":"Added. You’ll get a reminder the evening before 📅"),t()},c=s.trigger?mt[s.trigger]||[]:[],u=s.trigger&&M().plans[s.trigger];return o`
    <${O} title=${n?"Tough day":"Add a tough day"} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!d} onClick=${a}>Save</button>`} />
    <div class="sheet-body">
      <${w} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${s.emoji} onInput=${i("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${s.title} onInput=${i("title")} /></div>
        <div class="emoji-strip">${se.map($=>o`<button key=${$} class=${s.emoji===$?"on":""} onClick=${()=>l({...s,emoji:$})}>${$}</button>`)}</div>
      <//>
      <${w} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${T()} value=${s.date} onInput=${i("date")} /></span></label>
      <//>
      <${w} header="What might set you off?">
        <div class="chip-row">${Z.map($=>o`<button key=${$} class="chip ${s.trigger===$?"on":""}" style="--c:#FF9F0A" onClick=${()=>{f(),l({...s,trigger:s.trigger===$?"":$})}}>${$}</button>`)}</div>
      <//>
      <${w} header="My plan" footer=${u&&!s.plan?o`Your if-then plan for ${s.trigger.toLowerCase()}: <b>${u}</b>. <button class="link sm" onClick=${()=>l({...s,plan:u})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${s.plan} onInput=${i("plan")}></textarea>
        ${c.length>0&&o`<div class="chip-row pad-chips">${c.map($=>o`<button key=${$} class="chip" style="--c:#FF9F0A" onClick=${()=>{f(),l({...s,plan:s.plan?`${s.plan.replace(/[.\s]*$/,"")}. ${$}`:$})}}>＋ ${$}</button>`)}</div>`}
      <//>
      ${n&&o`<button class="btn btn-plain danger block" onClick=${()=>{v($=>{$.events=$.events.filter(r=>r.id!==e.id)}),D("Removed"),t()}}>Delete</button>`}
    </div>`}function nn({s:e}){let t=T(),n=T(_(new Date,-3)),s=T(_(new Date,14)),l=e.events.filter(c=>!c.outcome&&c.date<t&&c.date>=n),i=e.events.filter(c=>!c.outcome&&c.date===t),d=e.events.filter(c=>!c.outcome&&c.date>t&&c.date<=s).sort((c,u)=>c.date.localeCompare(u.date));if(!l.length&&!i.length&&!d.length)return null;let a=(c,u)=>{f(u==="quit"?20:10),v($=>{$.events=$.events.map(r=>r.id===c.id?{...r,outcome:u}:r)}),D(u==="quit"?`You got through ${c.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return o`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${je}>See all</button></div>
    <div class="stack">
      ${l.map(c=>o`<div class="card ev-card ask" key=${c.id}>
        <div class="ev-top"><span class="ev-e">${c.emoji}</span><span class="row-main"><b>How did ${c.title} go?</b><small>${De(c.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>a(c,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>a(c,"slip")}>I Slipped</button></div>
      </div>`)}
      ${i.map(c=>o`<button class="card ev-card today tap" key=${c.id} onClick=${()=>at(c)}>
        <div class="ev-top"><span class="ev-e">${c.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${c.title}</b></span></div>
        ${c.plan?o`<p class="ev-plan"><span>Your plan</span>${c.plan}</p>`:o`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&o`<div class="card list">${d.map(c=>{let u=ne(new Date,nt(c.date));return o`<${L} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${u===1?"Tomorrow":`in ${u} days`} chevron onClick=${()=>at(c)} />`})}</div>`}
    </div>
  </section>`}function Ae({s:e,picked:t,onPick:n}){let s=t.map(i=>e.plans[i]&&{t:i,p:e.plans[i]}).filter(Boolean)[0],l=[...Z].sort((i,d)=>(e.plans[d]?1:0)-(e.plans[i]?1:0));return o`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(i=>o`<button key=${i} class="chip sm ${t.includes(i)?"on":""} ${e.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{f(),n(i)}}>${e.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?o`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:t.length>0?o`<button class="link sm sos-plan-add" onClick=${()=>qt(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var _e=300,Ge=["Breathe in","Hold","Breathe out"];function Nt(){H(e=>o`<${ze} close=${e} />`,{tall:!0})}function ze({close:e}){let t=M(),[n]=g(Date.now()),s=he(250),[l,i]=g("ride"),[d,a]=g("breathe"),[c,u]=g(!0),[$,r]=g(t.quits.map(y=>y.id)),[p,b]=g([]),[h,A]=g([]),[F,x]=g(0),N=(s-n)/1e3,S=Math.max(0,_e-Math.floor(N)),G=N%14,Q=G<4?0:G<8?1:2,tt=K(Q);B(()=>{l==="ride"&&tt.current!==Q&&(tt.current=Q,f(Q===0?12:6))},[Q]);let[lt]=g(()=>{let y=t.quits,Y=y.reduce((E,st)=>E+ae(st,q(st)),0),dt=[...Zt].sort(()=>Math.random()-.5).slice(0,4),ut=t.reasons.map(E=>({k:"Your reason",e:"💙",t:E.text})),pt=[{k:"Money saved",e:"💷",t:`${ft(Y)} so far. This craving wants to take that back.`}];y.forEach(E=>{let st=q(E)/me,St=ye(st);pt.push({k:`${E.label} free`,e:E.emoji,t:`${Math.floor(st)} days in.${St.next?` ${St.next.label} in ${ge(St.next.days-st)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),dt.forEach(E=>pt.push({k:"Try this now",e:E.e,t:E.t}));let wt=[];for(let E=0;E<Math.max(ut.length,pt.length);E++)ut[E]&&wt.push(ut[E]),pt[E]&&wt.push(pt[E]);return wt}),z=lt[Math.floor(N/9)%lt.length],[j,P]=g(null);B(()=>{It("open").then(P).catch(()=>{})},[]);let[J,kt]=g(""),[W]=g(()=>xe(t)),U=Xe(),m=y=>{f(15),u(y),x(Math.round(N)),i("log"),y&&It("beaten").catch(()=>{})},C=(y,Y,dt)=>{f(),Y(y.includes(dt)?y.filter(ut=>ut!==dt):[...y,dt])},R=()=>{let y=t.cravings.filter(Y=>Y.beaten).length+(c?1:0);v(Y=>Y.cravings.push({id:I(),t:Date.now(),quitIds:$,triggers:p,beaten:c,secs:F})),h.forEach(Y=>ie(Y)),e(),D(c?`Craving beaten. That’s ${y} 🛡️`:h.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return o`
      <${O} title=${c?"Craving beaten":"That’s okay"} right=${o`<button class="link b" onClick=${R}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${c?"🛡️":"🤝"}</div>
          <h2>${c?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${c?`${F<60?"Under a minute":`${Math.round(F/60)} minute${Math.round(F/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${w} header="Which craving?">
          <div class="chip-row">${t.quits.map(y=>o`<button class="chip big ${$.includes(y.id)?"on":""}" style="--c:${y.color}" onClick=${()=>C($,r,y.id)}>${y.emoji} ${y.label}</button>`)}</div>
        <//>
        <${w} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${Z.map(y=>o`<button class="chip big ${p.includes(y)?"on":""}" style="--c:#3B9BFF" onClick=${()=>C(p,b,y)}>${y}</button>`)}</div>
        <//>
        ${!c&&o`<${w} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(y=>$.includes(y.id)).map(y=>o`<div class="row" key=${y.id}>
            <span class="row-ic tint-ic" style="--c:${y.color}">${y.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${y.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${ht} on=${h.includes(y.id)} label=${`Restart ${y.label}`} onChange=${()=>C(h,A,y.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${R}>Save</button>
      </div>`;let et=Math.floor(S/60),ct=fe(S%60);return o`
    <${O} title="Craving SOS" left=${o`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?o`<${FlowGame} onExit=${()=>{f(),a("breathe")}} />`:o`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ge[Q]}</div>
      </div>
      <div class="sos-timer">${S>0?o`<b>${et}:${ct}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:o`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${z.t}>
        <span class="sos-card-e">${z.e}</span>
        <div><div class="sos-card-k">${z.k}</div><div class="sos-card-t">${z.t}</div></div>
      </div>
      <div class="sos-tools">
        <${vt} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>a("game")} />
        ${W&&o`<${vt} ic="💌" c="#FF375F" label="Letter" dot=${!W.openedAt} onClick=${()=>yt(W.id)} />`}
        <${vt} ic="🧭" c="#5E5CE6" label="My plan" on=${J==="plan"} onClick=${()=>kt(J==="plan"?"":"plan")} />
        ${U.can&&o`<${vt} ic="🤝" c="#30D158" label=${U.asked?"Asked":U.busy?"Asking…":"Buddies"} on=${!!U.asked} onClick=${U.go} />`}
      </div>
      ${J==="plan"&&o`<${Ae} s=${t} picked=${p} onPick=${y=>b(p.includes(y)?p.filter(Y=>Y!==y):[...p,y])} />`}
      ${!!U.asked&&o`<${Qe} ask=${U} />`}
      <details class="sos-more">
        <summary>Need more help?${k.chevron()}</summary>
        <div class="sos-more-b">
          ${j&&o`<p class="sos-pulse">🌍 ${j.now>0?o`<b>${j.now===1?"Someone else is":`${j.now} others are`}</b> riding one out right now. `:""}${j.beaten>0?o`<b>${j.beaten}</b> craving${j.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&o`<button class="link sm center-link" onClick=${Ue}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${S===0?"glow":""}" onClick=${()=>m(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>m(!1)}>I Gave In</button>
      </div>
    </div>`}function Ue(){H(e=>o`<${Ve} close=${e} />`,{tall:!0})}function Ve({close:e}){let t=M(),[n,s]=g(""),l=d=>{d=d.trim(),d&&(f(10),v(a=>a.reasons.push({id:I(),text:d})),s(""))},i=new Set(t.reasons.map(d=>d.text));return o`
    <${O} title="My reasons" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>l(n)}>Add</button>
      </div>
      ${t.reasons.length>0&&o`<${w} header="Your reasons">
        ${t.reasons.map(d=>o`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>v(a=>{a.reasons=a.reasons.filter(c=>c.id!==d.id)})}>${k.trash()}</button>
        </div>`)}
      <//>`}
      <${w} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${te.filter(d=>!i.has(d)).map(d=>o`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${k.plus()}</span>
        </button>`)}
      <//>
    </div>`}function vt({ic:e,c:t,label:n,on:s,dot:l,onClick:i}){return o`<button class="sos-tool ${s?"on":""}" style=${`--c:${t}`} aria-pressed=${s?"true":void 0} onClick=${()=>{f(),i()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&o`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function Xe(){let e=ke(),[t,n]=g(0),[s,l]=g(0),[i,d]=g([]),[a,c]=g(!1),u=K(0);B(()=>{if(!t)return;let r=async()=>{try{let h=(await ue()).items.filter(A=>A.kind==="cheer"&&A.at>=t-2e3).reverse();h.length>u.current&&f([12,40,12]),u.current=h.length,d(h)}catch{}};r();let p=setInterval(r,6e3);return()=>clearInterval(p)},[t]);let $=async()=>{if(!(a||t)){c(!0),f(12);try{let r=await pe();l(r.sent),n(r.at||Date.now())}catch(r){D(r.message)}c(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:s,cheers:i,busy:a,go:$}}function Qe({ask:e}){let{sent:t,cheers:n}=e;return o`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${k.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&o`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&o`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let l=Ct.find(i=>i.kind===s.data?.kind)||Ct[0];return o`<div class="sos-cheer" key=${s.id}>
        <${ve} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${l.e}</span>
      </div>`})}</div>`}
  </div>`}var Ut=()=>import("./c-7CQ75EVY.js").then(e=>e.openCravingMode()).catch(()=>D("Couldn’t open craving mode. Check your connection.")),Ht=80,Je=20,Me=1500,Kt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],_t=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Ze=e=>Kt.find(t=>t.id===e)||Kt[0],ts=e=>_t.find(t=>t.id===e)||_t[0],es=["❤️","👍","😂","🙌","🔥","🤔"];function rt({look:e,size:t=72,thinking:n=!1,alive:s=!1}){let l=Ze(e);return o`<span class="bot-av ${n?"thinking":""} ${s?"alive":""}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var V=864e5;function ss(e,t,n){let s=t.history(e).filter(a=>a.end);if(!s.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let a of s.slice(0,3)){let c=Math.floor((n-new Date(a.end).getTime())/V),u=a.ex.slice(0,8).map($=>{let r=t.exById($.x,e),p=$.sets.filter(b=>b.d&&!b.w);return p.length?`${r.n} ${p.slice(0,5).map(b=>t.setText(b,r.t)).join(", ")}`:""}).filter(Boolean);u.length&&l.push(`- ${a.name||"Workout"}, ${c===0?"today":c===1?"yesterday":`${c} days ago`}: ${u.join("; ")}`)}let i={};for(let a of s.slice(0,30))for(let c of a.ex)i[c.x]=(i[c.x]||0)+1;let d=Object.entries(i).sort((a,c)=>c[1]-a[1]).slice(0,6).map(([a])=>{let c=t.bestSet(e,a),u=t.exById(a,e);return c?`${u.n} ${t.setText(c.set,u.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function ns(e,t=Date.now(),n=null){let s=[],l=Tt(e.profile);l&&s.push(`Age: ${l}`);for(let r of e.quits){let p=Math.floor(q(r,t)/V),b=Math.floor(le(r,t)/V),h=re(r,t);s.push(`Quitting ${r.label}: ${p} days free now (best run ${b} days, ${r.resets?.length||0} restarts)${h>=1?`, about ${ft(h,0)} saved`:""}`)}e.quits.length||s.push("Not quitting anything in Renuvia (here for fitness and habits).");let i=e.cravings.filter(r=>t-r.t<7*V);if(i.length){let r={};i.forEach(b=>(b.triggers||[]).forEach(h=>{r[h]=(r[h]||0)+1}));let p=Object.entries(r).sort((b,h)=>h[1]-b[1]).slice(0,3).map(([b])=>b);s.push(`Cravings in the last 7 days: ${i.length}, ${i.filter(b=>b.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let a=[...Array(7)].map((r,p)=>T(new Date(t-p*V))).map(r=>e.checkins[r]).filter(r=>r?.mood);if(a.length){let r=a.map(b=>ee[b.mood-1]?.l).filter(Boolean),p=a.map(b=>b.sleep).filter(Boolean);s.push(`Check-ins in the last 7 days: ${a.length}; moods (newest first): ${r.join(", ")}${p.length?`; average sleep ${(p.reduce((b,h)=>b+h,0)/p.length).toFixed(1)} out of 5`:""}`),e.checkins[T(new Date(t))]?.mood||s.push("Hasn’t checked in today yet.")}let c=(e.fitness?.workouts||[]).filter(r=>r.end&&t-new Date(r.end).getTime()<28*V);if(c.length){let r=c.reduce((b,h)=>new Date(b.end)>new Date(h.end)?b:h),p=Math.floor((t-new Date(r.end).getTime())/V);s.push(`Workouts in the last 4 weeks: ${c.length}; last one "${r.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else e.fitness?.workouts?.length&&s.push("No workouts logged in the last 4 weeks.");n&&s.push(...ss(e,n,t)),e.fitness?.routines?.length&&s.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(r=>r.name).join(", ")}`);let u=(e.goals||[]).filter(r=>!ce(r,e)).slice(0,5);u.length&&s.push(`Goals: ${u.map(r=>r.name).join("; ")}`),e.reasons?.length&&s.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(r=>typeof r=="string"?r:r.text).filter(Boolean).join("; ")}`);let $=(e.events||[]).filter(r=>!r.outcome&&r.date>=T(new Date(t))).slice(0,2);return $.length&&s.push(`Tough days coming up: ${$.map(r=>`${r.title} on ${Dt(r.date,{day:"numeric",month:"short"})}`).join("; ")}`),s.join(`
`).slice(0,4500)}var os=()=>!!Ft()?.user?.isAdmin,as=10*60*1e3,is=30,rs=2e5,ls=e=>Math.max(e.chat[e.chat.length-1]?.t||0,e.activeAt||0),cs=e=>(e.find(t=>t.role==="me")?.text||e[0]?.text||"Chat").replace(/\s+/g," ").trim().slice(0,90);function Vt(e){let t=e.bot.chat.filter(n=>!n.failed).map(({sug:n,...s})=>s);if(t.length){let n={id:I(),start:t[0].t,end:t[t.length-1].t,title:cs(t),chat:t,...e.bot.summary?{summary:e.bot.summary}:{}},s=0;e.bot.history=[n,...e.bot.history||[]].slice(0,is).filter(l=>l===n||(s+=JSON.stringify(l).length)<=rs)}e.bot.chat=[],delete e.bot.summary,e.bot.activeAt=Date.now()}function Gt(){let e=M().bot;return X||!e?.chat?.length||Date.now()-ls(e)<as?!1:(v(Vt),!0)}var ds=()=>{X||v(Vt)};function us(e){X||v(t=>{let n=(t.bot.history||[]).findIndex(l=>l.id===e);if(n<0)return;let[s]=t.bot.history.splice(n,1);Vt(t),t.bot.chat=s.chat,s.summary&&(t.bot.summary=s.summary)})}var ps=e=>v(t=>{t.bot.history=(t.bot.history||[]).filter(n=>n.id!==e)}),X=!1;async function hs(e,t){let n=e.trim().slice(0,Me);if(!n||X)return;Gt(),X=!0,t({thinking:!0,error:""});let s=I();v(l=>{l.bot.chat.push({id:s,role:"me",text:n,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-Ht)}),await Xt(s,t)}var $s=14,Te=6,bs=12;function ms(e,t,n){let s=e.findIndex(a=>a.id===n),l=t?.upto?e.findIndex(a=>a.id===t.upto)+1:0,i=e.slice(Math.max(0,l),s+1).filter(a=>!a.failed||a.id===n).slice(-Je),d=i.length>=$s?i[i.length-Te]:null;return{list:i,roll:d,rollUpto:d?i[i.length-Te-1].id:null}}async function Xt(e,t,n=!1){let s=M(),{list:l,roll:i,rollUpto:d}=ms(s.bot.chat,s.bot.summary,e),a=(s.bot.memory||[]).filter(r=>r.auto),c=s.bot.learn!==!1&&(s.bot.memory||[]).length>=bs&&a.length>=4&&!(Date.now()-(s.bot.tidyAt||0)<V),u="",$=new AbortController;it={id:e,ctrl:$};try{let r=null,p=null,b=!1;if(await de("/bot/stream",{reqId:e,messages:l.map(h=>({role:h.role,text:h.text})),context:s.bot.useData?ns(s,Date.now(),await Qt().catch(()=>null)):"",botName:s.bot.name,library:await gs(),style:s.bot.style,focus:s.bot.focus||[],memory:(s.bot.memory||[]).map(h=>h.text),learn:s.bot.learn!==!1,summary:s.bot.summary?.text||"",...i?{rollBefore:i.text.slice(0,80)}:{},...c?{tidy:a.map(h=>h.text)}:{}},h=>{h.t==="d"?(u+=h.x,t({live:u})):h.t==="reset"?(u="",t({live:u})):h.t==="done"?r=h:h.t==="error"&&(p=new Error(h.error))},$.signal).catch(h=>{if(h.stopped||!h.offline||n||!navigator.onLine)throw h;b=!0}),!r&&!p&&!n&&(b||u))return t({live:""}),await new Promise(h=>setTimeout(h,1500)),await Xt(e,t,!0);if(!r)throw p||new Error(`${s.bot.name} couldn’t answer that. Try again.`);v(h=>{let A=h.bot.chat.find(x=>x.id===e);A&&(delete A.failed,r.reaction&&(A.react=r.reaction)),r.summary&&d&&(h.bot.summary={text:r.summary,upto:d}),c&&(h.bot.tidyAt=Date.now()),r.tidy?.length&&h.bot.learn!==!1&&(h.bot.memory=[...(h.bot.memory||[]).filter(x=>!x.auto),...r.tidy.map(x=>({id:I(),text:x,auto:!0}))]);let F=h.bot.learn===!1?[]:(r.remember||[]).map(x=>({id:I(),text:x,auto:!0}));if(F.length){let x=[...h.bot.memory||[],...F];for(;x.length>12;){let N=x.findIndex(S=>S.auto&&!F.includes(S));x.splice(N>=0?N:0,1)}h.bot.memory=x}h.bot.chat.push({id:I(),rid:e,role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{},...F.length?{learned:F.map(x=>({id:x.id,text:x.text}))}:{}}),h.bot.chat=h.bot.chat.slice(-Ht)}),r.reaction&&f(10),t({thinking:!1,live:"",error:"",left:r.left})}catch(r){if(r.stopped){v(p=>{let b=p.bot.chat.find(h=>h.id===e);b&&delete b.failed,u.trim()&&p.bot.chat.push({id:I(),rid:e,role:"bot",text:u.trim(),t:Date.now(),stopped:!0}),p.bot.chat=p.bot.chat.slice(-Ht)}),t({thinking:!1,live:"",error:""});return}r.data?.tooYoung&&v(p=>{p.bot.blocked=!0}),v(p=>{let b=p.bot.chat.find(h=>h.id===e);b&&(b.failed=!0)}),t({thinking:!1,live:"",error:r.message})}finally{X=!1,it?.id===e&&(it=null)}}var it=null;function fs(){it&&(f(10),Et("POST","/bot/stop",{reqId:it.id}).catch(()=>{}),it.ctrl.abort())}var Fe="",Qt=()=>import("./c-7DCZTMZ4.js"),Re=e=>import("./c-H6F5JDQ2.js").then(t=>t.startWorkout(e)),gs=async()=>Fe||(Fe=(await Qt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Be=(e,t,n={})=>v(s=>{let l=s.bot.chat.find(i=>i.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},n)}),Le=(e,t)=>e.fitness.routines.find(n=>n.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Ee={craving_mode:{icon:()=>o`<${Mt} g=${{icon:"waves"}} />`,c:"#5AC8FA",label:"Ride it out"},breathe:{icon:()=>o`<${Ss} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>k.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>k.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>k.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>k.calendar(),c:"#5E5CE6",label:"Plan for it"}};function ys(e,t,n,s){if(f(10),n.type==="craving_mode")Ut();else if(n.type==="breathe")Nt();else if(n.type==="check_in")location.hash="#checkin";else if(n.type==="start_routine"){let l=Le(e,n.name);l?Re(l):D("That routine isn’t saved any more")}else if(n.type==="plan_ahead")at({title:n.name,emoji:"📅",date:n.date&&n.date>=T()?n.date:T(_(new Date,1)),trigger:"",plan:n.note||""});else if(n.type==="log_craving"){let l=e.cravings.filter(i=>i.beaten).length+1;v(i=>i.cravings.push({id:I(),t:Date.now(),quitIds:i.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Be(t.id,s),D(`Craving beaten. That’s ${l} 🛡️`)}}function vs({s:e,m:t}){let n=(t.acts||[]).map((i,d)=>({a:i,i:d})),s=n.filter(({a:i})=>i.type!=="save_routine"&&Ee[i.type]&&(i.type!=="start_routine"||Le(e,i.name))),l=n.filter(({a:i})=>i.type==="save_routine"&&i.exercises?.length);return!s.length&&!l.length?null:o`
    ${l.map(({a:i,i:d})=>o`<${ws} key=${d} s=${e} m=${t} a=${i} i=${d} />`)}
    ${s.length>0&&o`<div class="bot-btns">${s.map(({a:i,i:d})=>{let a=Ee[i.type];return o`<button key=${d} class="bot-btn ${i.done?"done":""}" style=${`--c:${a.c}`} disabled=${i.done} onClick=${()=>ys(e,t,i,d)}>
        <span class="bb-ic">${i.done?k.check():a.icon()}</span>${i.done?a.done||"Done":i.label||a.label}</button>`})}</div>`}`}var ks=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function ws({s:e,m:t,a:n,i:s}){let[l,i]=g(null);B(()=>{Qt().then(i).catch(()=>{})},[]);let d=r=>l?l.exById(r,e).n:"…",a=n.rid&&e.fitness.routines.find(r=>r.id===n.rid),c=n.exercises.reduce((r,p)=>r+p.sets,0),u=()=>a||{name:n.name,ex:n.exercises.map(r=>({x:r.id,sets:r.sets,reps:r.reps}))},$=()=>{f(15);let r=I();v(p=>{p.fitness.routines.push({id:r,name:n.name,ex:n.exercises.map(b=>({x:b.id,sets:b.sets,reps:b.reps}))})}),Be(t.id,s,{rid:r}),D("Saved to your routines in Fitness")};return o`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${k.dumbbell()}</span>
      <div><b>${n.name}</b><small>${n.exercises.length} ${n.exercises.length===1?"exercise":"exercises"} · ${c} sets</small></div></div>
    <ol class="bwo-list">${n.exercises.map((r,p)=>o`<li key=${p}><span class="bwo-n">${p+1}</span><span class="bwo-name">${d(r.id)}</span><span class="bwo-sets">${r.sets} × ${ks(r.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${a?o`<span class="bwo-saved">${k.check()} Saved</span>`:o`<button class="bwo-save" onClick=${$}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{f(12),Re(u())}}>Start now</button>
    </div>
  </div>`}var Ss=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,jt=e=>`tel:${e.replace(/\s/g,"")}`;function Cs({kind:e}){return e==="crisis"?o`<div class="bot-help crisis" role="note">
      <b>${k.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${jt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?o`<div class="bot-help" role="note">
      <b>${k.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${jt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${jt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:o`<div class="bot-help soft" role="note">
    <b>${k.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Wt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,n)=>n%2?o`<b>${t}</b>`:t);function Jt({text:e}){let t=[],n=null;for(let s of String(e).split(`
`)){let l=s.trim(),i=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(i||d){let a=i?"ul":"ol";(!n||n.type!==a)&&(n={type:a,items:[]},t.push(n)),n.items.push(i?i[1]:d[2])}else n=null,l&&t.push({type:"p",text:l})}return t.map(s=>s.type==="p"?o`<p>${Wt(s.text)}</p>`:s.type==="ul"?o`<ul class="rt-ul">${s.items.map(l=>o`<li><i class="rt-dot"></i><span>${Wt(l)}</span></li>`)}</ul>`:o`<ol class="rt-ol">${s.items.map((l,i)=>o`<li><span class="rt-n">${i+1}</span><span>${Wt(l)}</span></li>`)}</ol>`)}function xs({s:e,m:t,onRetry:n,look:s,last:l,editable:i,onEdit:d}){let[a,c]=g(!1),u=K(null);B(()=>{if(!a)return;let r=p=>{u.current?.contains(p.target)||c(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[a]);let $=r=>{f(8),v(p=>{let b=p.bot.chat.find(h=>h.id===t.id);b&&(b.react=b.react===r?void 0:r)}),c(!1)};return t.role==="me"?o`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&o`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&o`<button class="bot-retry" onClick=${()=>n(t.id)}>${k.refresh()} Not sent. Tap to try again</button>`}
        ${i&&!t.failed&&o`<button class="bot-edit" onClick=${()=>d(t)}><${Es} /> Edit</button>`}
      </div>
    </div>`:o`<div class="bot-msg bot">
    <${rt} look=${s} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${Jt} text=${t.text} />${t.stopped&&o`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&o`<${Cs} kind=${t.help} />`}
      ${t.acts?.length>0&&o`<${vs} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(r=>(e.bot.memory||[]).some(p=>p.id===r.id)).map(r=>o`<div class="bot-learned" key=${r.id}>
        <span>${k.check()} Remembered: ${r.text}</span>
        <button class="link sm" onClick=${()=>{f(),v(p=>{p.bot.memory=(p.bot.memory||[]).filter(b=>b.id!==r.id)}),D("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!a&&o`<button class="bot-mine" onClick=${()=>c(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${a?o`<div class="bot-pick" role="group" aria-label="React">${es.map(r=>o`<button class=${t.react===r?"on":""} onClick=${()=>$(r)} aria-label=${`React ${r}`}>${r}</button>`)}</div>`:!t.react&&o`<button class="bot-react-btn" onClick=${()=>c(!0)} aria-label="Add a reaction"><${Ms} /> React</button>`}
        ${!a&&t.rid&&(l||t.vote)&&o`<${As} m=${t} />`}
        ${!a&&o`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>Ts(t.text)}><${Fs} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&o`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Ds.map(([r,p])=>o`<button key=${r} onClick=${()=>zt(t,-1,r)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Ds=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function zt(e,t,n){f(8);let s=n?t:e.vote===t?0:t;v(l=>{let i=l.bot.chat.find(d=>d.id===e.id);i&&(i.vote=s||void 0,i.why=n||void 0)}),n?D("Thanks. That helps Renu get better"):s===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),Et("POST","/bot/feedback",{reqId:e.rid,vote:s,...n?{reason:n}:{}}).catch(()=>{})}function As({m:e}){let t=n=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${n?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return o`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>zt(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>zt(e,-1)}>${t(!0)}</button>
  </span>`}async function Ts(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{let s=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});s.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(s),s.select(),s.setSelectionRange(0,t.length);try{n=document.execCommand("copy")}catch{n=!1}s.remove()}n?(f(8),D("Copied")):D("Couldn’t copy on this phone")}var Fs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,Es=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,Is=()=>o`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,Ms=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Rs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,Yt={tone:2,length:2,energy:2,push:2},Bs=[{k:"tone",a:"Gentle",b:"Direct"},{k:"length",a:"Short",b:"Detailed"},{k:"energy",a:"Calm",b:"Upbeat"},{k:"push",a:"Supportive",b:"Challenging"}],Ls=[{id:"coach",l:"Coach",style:{tone:3,length:2,energy:3,push:3}},{id:"friend",l:"Friend",style:{tone:1,length:1,energy:3,push:1}},{id:"calm",l:"Calm guide",style:{tone:0,length:2,energy:0,push:0}},{id:"straight",l:"Straight talker",style:{tone:4,length:0,energy:2,push:3}}],Os=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Ps(e){let t=e.tone>=3?"Breathe. Ten slow breaths, right now.":e.tone<=1?"No pressure. Maybe try a few slow breaths and see how you feel?":"Let’s ride this out. Try ten slow breaths.",n=e.length>=3?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",s=e.push>=3?" Then a five-minute walk.":e.push<=1?" I’m here if it gets hard.":"",l=e.energy>=3?" You’ve got this!":e.energy<=1?"":" You can do this.";return e.length===0?t:`${t}${n}${s}${l}`}function qs({s:e}){let[t,n]=g(""),s=e.bot,l={...Yt,...s.style||{}},i=a=>{f(6),v(c=>Object.assign(c.bot,a))},d=()=>{let a=t.trim().slice(0,120);a&&(f(10),v(c=>{c.bot.memory=[...c.bot.memory||[],{id:I(),text:a}].slice(-12)}),n(""))};return o`<div class="bot-personality">
      <${w} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${Ls.map(a=>o`<button key=${a.id} class="chip big ${s.preset===a.id?"on":""}" style="--c:#3B9BFF"
          onClick=${()=>i({preset:s.preset===a.id?"":a.id,style:s.preset===a.id?{...Yt}:{...a.style}})}>${a.l}</button>`)}</div>
      </${w}>

      <${w} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${Bs.map(a=>{let c=l[a.k];return o`<div class="coach-slider" key=${a.k}>
            <div class="coach-ends"><span class=${c<2?"on":""}>${a.a}</span><span class=${c>2?"on":""}>${a.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${c} aria-label=${`${a.a} to ${a.b}`} style=${`--c:#3B9BFF;--p:${c*25}%`}
              onInput=${u=>{let $=+u.target.value;$!==c&&(f(4),v(r=>{r.bot.style={...Yt,...r.bot.style,[a.k]:$},r.bot.preset=""}))}} />
          </div>`})}
          <div class="coach-example"><${rt} look=${s.look} size=${26} /><p>${Ps(l)}</p></div>
        </div>
      </${w}>

      <${w} header="Focus on" footer=${`${s.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Os.map(a=>{let c=(s.focus||[]).includes(a.id);return o`<button key=${a.id} class="chip big ${c?"on":""}" style="--c:#30D158"
          onClick=${()=>{f(),v(u=>{let $=u.bot.focus||[];u.bot.focus=c?$.filter(r=>r!==a.id):[...$,a.id]})}}>${a.l}</button>`})}</div>
      </${w}>

      <${w} header=${`Things ${s.name} remembers`} footer=${`${s.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(s.memory||[]).map(a=>o`<div class="row coach-mem" key=${a.id}><span class="row-main"><span class="row-title">${a.text}</span>${a.auto&&o`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${a.text}”`} onClick=${()=>{f(),v(c=>{c.bot.memory=(c.bot.memory||[]).filter(u=>u.id!==a.id)})}}>${k.trash()}</button></div>`)}
        ${(s.memory||[]).length<12&&o`<form class="row coach-add" onSubmit=${a=>{a.preventDefault(),d()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${a=>n(a.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${L} icon=${k.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${s.name} saves useful things you tell it`}><${ht} on=${s.learn!==!1} onChange=${a=>i({learn:a})} label="Learn from our chats" /></${L}>
      </${w}>
      <${w} header="Look">
        <div class="bot-looks">${Kt.map(a=>o`<button class="bot-look ${s.look===a.id?"on":""}" onClick=${()=>i({look:a.id})} aria-pressed=${s.look===a.id}>
          <${rt} look=${a.id} size=${48} /><small>${a.name}</small></button>`)}</div>
      </${w}>
      <${w} header="Background">
        <div class="bot-looks">${_t.map(a=>o`<button class="bot-bgopt ${s.bg===a.id?"on":""}" onClick=${()=>i({bg:a.id})} aria-pressed=${s.bg===a.id}>
          <span style=${`background:linear-gradient(${a.top}, ${a.bottom})`}></span><small>${a.name}</small></button>`)}</div>
      </${w}>

      <${w} header="Personal" footer=${`${s.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${L} icon=${k.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${ht} on=${s.useData} onChange=${a=>i({useData:a})} label="Use my Renuvia data" /></${L}>
      </${w}>
      <${w}>
        <${L} icon=${k.trash()} danger title="Clear chat" onClick=${()=>ot({title:"Clear chat?",text:`This deletes your messages with ${s.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{v(a=>{a.bot.chat=[],delete a.bot.summary}),D("Chat cleared")}})} />
        ${(s.history||[]).length>0&&o`<${L} icon=${k.trash()} danger title="Delete chat history" onClick=${()=>ot({title:"Delete chat history?",text:`This deletes all ${s.history.length} past chats on all your devices. Your current chat and the things ${s.name} remembers stay.`,confirm:"Delete History",onConfirm:()=>{v(a=>{a.bot.history=[]}),D("History deleted")}})} />`}
      </${w}>
    </div>`}var Ns=e=>{let t=ts(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function js(){let[e,t]=g(!0);return B(()=>{let n=0,s=()=>{n=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{n||(n=requestAnimationFrame(s))};window.addEventListener("scroll",l,{passive:!0});let i=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(i),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),n&&cancelAnimationFrame(n)}},[]),e}function Ws(){let[e,t]=g(0);return B(()=>{let n=window.visualViewport;if(!n)return;let s=()=>t(Math.max(0,Math.round(window.innerHeight-n.height-n.offsetTop)));return n.addEventListener("resize",s),n.addEventListener("scroll",s),()=>{n.removeEventListener("resize",s),n.removeEventListener("scroll",s)}},[]),B(()=>(document.documentElement.classList.toggle("kb-open",e>80),()=>document.documentElement.classList.remove("kb-open")),[e>80]),e>80?e:0}var Ys=e=>e?"Thinking…":navigator.onLine?"":"Offline";function Hs(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>Ut():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Nt():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var Ks=[{open:()=>Ut(),t:"I’m craving",sub:"Ride it out together",icon:()=>o`<${Mt} g=${{icon:"waves"}} />`,c:"#5AC8FA"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>k.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>k.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>o`<${Rs} />`,c:"#A26BFF"}];function _s({s:e,name:t,onAsk:n}){let s=Ft()?.user?.firstName,l=[...e.quits].sort((u,$)=>q($)-q(u))[0],i=l?Math.floor(q(l)/V):null,d=!!e.checkins[T()]?.mood,a=xt(new Date).getTime(),c=(e.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=a).length;return o`<div class="bot-welcome">
    <h2>Hi${s?` ${s}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&o`<div><b>${i}</b><small>${i===1?"day":"days"} ${l.label} free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${c}</b><small>${c===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Ks.map(u=>o`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():n(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}var Ie=e=>{let t=new Date(e),n=T(new Date),s=T(t),l=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return s===n?`Today, ${l}`:s===T(_(new Date,-1))?`Yesterday, ${l}`:`${Dt(t,{weekday:"short",day:"numeric",month:"short"})}, ${l}`};function Gs({s:e,onBack:t}){let n=e.bot,[s,l]=g(null),i=n.history||[],d=s&&i.find(a=>a.id===s);if(d){let a=()=>{f(10),us(d.id),t()},c=()=>ot({title:"Delete this chat?",text:`It comes out of your history on all your devices. Things ${n.name} remembers stay.`,confirm:"Delete Chat",onConfirm:()=>{ps(d.id),l(null),D("Chat deleted")}});return o`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${()=>{f(),l(null)}}>${k.chevron()} All chats</button>
      <p class="bot-hist-when">${Ie(d.start)}</p>
      <div class="bot-chat read">
        ${d.chat.map(u=>u.role==="me"?o`<div class="bot-msg me" key=${u.id}><div class="bot-col"><div class="bot-bubble">${u.text}</div></div></div>`:o`<div class="bot-msg bot" key=${u.id}><${rt} look=${n.look} size=${30} /><div class="bot-col"><div class="bot-text"><${Jt} text=${u.text} /></div></div></div>`)}
      </div>
      <button class="btn block big bot-hist-go" onClick=${a}>Continue This Chat</button>
      <button class="fx-discard" onClick=${c}>Delete Chat</button>
    </div>`}return o`<div class="bot-hist">
    ${n.chat.length>0&&o`<button class="btn block bot-hist-go" onClick=${()=>{f(10),ds(),t()}}>${k.plus()} New Chat</button>`}
    ${i.length?o`<${w} footer=${`A new chat starts after 10 minutes away. ${n.name} still remembers what’s in Personality, in every chat.`}>
      ${i.map(a=>o`<button class="row tap bot-hist-row" key=${a.id} onClick=${()=>{f(),l(a.id),window.scrollTo(0,0)}}>
        <span class="row-main"><span class="row-title">${a.title}</span><span class="row-sub">${Ie(a.start)} · ${a.chat.length} ${a.chat.length===1?"message":"messages"}</span></span>
        <span class="row-chev">${k.chevron()}</span></button>`)}
    <//>`:o`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${n.name} starts a new chat and the old one is kept here.</p>`}
  </div>`}function An({s:e}){let t=e.bot,[n,s]=g({thinking:X,error:"",left:null}),[l,i]=g(""),d=Ws(),[a,c]=g("chat"),u=K(null),$=K(null),r=Tt(e.profile),p=!os(),b=p||t.blocked||r!=null&&r<18,h=t.chat.length,A=m=>s(C=>({...C,...m}));B(()=>{Gt();let m=()=>{document.visibilityState==="visible"&&Gt()};return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);let F=K(!0);$t(()=>{h&&F.current?requestAnimationFrame(()=>u.current?.scrollIntoView({block:"end"})):h&&u.current?.scrollIntoView({block:"end",behavior:"smooth"}),F.current=!1},[h,n.thinking]),$t(()=>{n.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[n.live]),$t(()=>{h&&u.current?.scrollIntoView({block:"end"});let m=$.current;if(!m||document.activeElement!==m)return;let C=()=>{if(document.activeElement===m){let ct=m.selectionStart,y=m.selectionEnd;m.setSelectionRange(ct,y)}},R=requestAnimationFrame(C),et=setTimeout(C,320);return()=>{cancelAnimationFrame(R),clearTimeout(et)}},[d]);let x=m=>hs(m,A),N=m=>{let C=Hs(m);C?(f(10),C()):x(m)},S=()=>{if(n.thinking||!l.trim())return;let m=l;i(""),$.current&&($.current.style.height=""),x(m)},G=m=>{f(8),v(C=>{let R=C.bot.chat.findIndex(et=>et.id===m.id);R>=0&&C.bot.chat.splice(R)}),i(m.text),requestAnimationFrame(()=>{let C=$.current;C&&(C.focus(),C.style.height="",C.style.height=Math.min(120,C.scrollHeight)+"px",C.setSelectionRange(C.value.length,C.value.length))})},Q=m=>{X||(A({thinking:!0,error:""}),X=!0,Xt(m,A))},tt=Ys(n.thinking),lt=js(),z=t.chat[t.chat.length-1],j=!n.thinking&&!b&&t.agreedAt&&z?.role==="bot"&&z.sug?.length?z.sug:[],P=!b&&!!t.agreedAt,J=m=>{m!==a&&(f(),c(m),window.scrollTo(0,0))},kt=o`<header class="bot-head">
    <span class="bot-aura float ${n.thinking?"busy":""}" role=${P?"button":void 0} tabindex=${P?0:void 0} aria-label=${P?`Customise ${t.name}'s personality`:void 0} onClick=${()=>P&&J("personality")}><${rt} look=${t.look} size=${64} thinking=${n.thinking} alive />${P&&o`<span class="bot-face-edit" aria-hidden="true">${k.pencil()}</span>`}</span>
    <div class="bot-who island ${n.thinking?"busy":""} ${P?"tappable":""}" key=${tt} role=${P?"button":void 0} tabindex=${P?0:void 0} onClick=${()=>P&&J("personality")}>
      <div class="bot-name">${t.name}</div>
      ${tt&&o`<div class="bot-status ${n.thinking?"busy":tt==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${tt}</div>`}
    </div>
    ${P&&o`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["history","History"],["personality","Personality"]].map(([m,C])=>o`<button key=${m} role="tab" aria-selected=${a===m} class=${a===m?"on":""} onClick=${()=>J(m)}>${C}</button>`)}
    </div>`}
  </header>`,W;if(p)W=o`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(b)W=o`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(a==="history")W=o`<${Gs} s=${e} onBack=${()=>J("chat")} />`;else if(a==="personality")W=o`<${qs} s=${e} />`;else{let m=t.chat[t.chat.length-1]?.id,C=[...t.chat].reverse().find(R=>R.role==="me")?.id;W=o`<div class="bot-chat">
      ${!h&&o`<${_s} s=${e} name=${t.name} onAsk=${x} />`}
      ${t.chat.map(R=>o`<${xs} key=${R.id} s=${e} m=${R} look=${t.look} onRetry=${Q} last=${R.id===m&&!n.thinking}
        editable=${R.id===C&&!n.thinking} onEdit=${G} />`)}
      ${n.thinking&&o`<div class="bot-msg bot"><${rt} look=${t.look} size=${30} thinking /><div class="bot-col">${n.live?o`<div class="bot-text live" aria-live="polite"><${Jt} text=${n.live} /></div>`:o`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${n.error&&o`<p class="bot-err">${n.error}</p>`}
      ${n.left!=null&&n.left<=10&&o`<p class="bot-note">${n.left} ${n.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end ${j.length?"with-sugs":""}"></div>
    </div>`}else{let m=(C,R,et,ct)=>o`<div class="bot-point"><span class="bp-ic" style=${`--c:${R}`}>${C}</span><div><b>${et}</b><small>${ct}</small></div></div>`;W=o`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${m(k.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${m(k.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${m(k.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{f(10),v(C=>{C.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let U=!b&&!!t.agreedAt&&a==="chat";return o`<div class=${`bot-page ${n.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Ns(t.bg)} aria-hidden="true"></div>
    ${kt}
    ${W}
    ${U&&o`<form class=${`bot-compose ${n.thinking?"thinking":""}`} style=${d?`bottom:${d}px`:""} onSubmit=${m=>{m.preventDefault(),S()}}>
      ${j.length>0&&o`<div class=${`bot-sugs dock ${lt?"":"away"}`} key=${z.id} aria-hidden=${!lt}>${j.map(m=>o`<button type="button" class="bot-sug" onClick=${()=>N(m)}>${m}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${$} rows="1" maxlength=${Me} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${m=>{i(m.target.value),m.target.style.height="",m.target.style.height=Math.min(120,m.target.scrollHeight)+"px"}}
          onKeyDown=${m=>{m.key==="Enter"&&!m.shiftKey&&!("ontouchstart"in window)&&(m.preventDefault(),S())}}></textarea>
        ${n.thinking?o`<button class="bot-send stop" type="button" onClick=${fs} aria-label="Stop">${Is()}</button>`:o`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{we as a,Qs as b,Js as c,je as d,nn as e,Nt as f,Ue as g,rt as h,ns as i,os as j,Ns as k,An as l};
