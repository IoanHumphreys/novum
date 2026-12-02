import{i as ke,q as we}from"./c-VUKBBFZP.js";import{a as fe,b as ge,d as ve,g as ye,m as rt}from"./c-ZXSQT3XL.js";import{aa as pe,c as Mt,f as It,g as ue,ga as he,ha as Rt}from"./c-HMICKZE2.js";import{c as Bt}from"./c-6NDI6SG3.js";import{Ba as f,Ca as $e,D as ft,Da as v,E as ne,H as T,Ha as P,I as at,Ka as O,L as _,M as ae,Ma as be,N as Dt,Na as it,O as Tt,Oa as w,P as gt,Pa as L,Q as I,S as E,T as vt,Ta as me,Ua as x,W as k,aa as Ft,b as g,ba as G,c as B,d as bt,e as K,f as n,ga as ie,i as mt,ia as re,ka as le,la as ce,pa as Et,s as Z,t as ee,u as oe,v as se,y as At,ya as de}from"./c-2FKUUUJQ.js";var Nt=864e5,Ot=40,Lt=2,yt=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function Se(e,t=E()){if(e.unlock?.type==="date")return at(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let s=t.quits.find(o=>o.id===e.unlock.quitId)||t.quits[0];return s?Ft(s).getTime()+e.unlock.days*Nt:null}return null}var xe=(e,t,s=Date.now())=>e.unlock?.type==="sos"||Se(e,t)!=null&&s>=Se(e,t);function Ce(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${yt(at(e.unlock.date))}`;let s=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],o=mt.find(l=>l.days===e.unlock?.days);return`Opens at ${o?o.label:`${e.unlock?.days} days`}${s?` ${s.label} free`:""}`}function ns({s:e}){let t=Date.now(),s=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&xe(l,e,t));if(!s.length)return null;let o=s[0];return n`<section class="group">
    <button class="card letter-card tap" onClick=${()=>kt(o.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${yt(o.at)}. It just unlocked.${s.length>1?` (${s.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function Ae(e){let t=e.letters.filter(s=>s.unlock?.type==="sos");return t.length?t.find(s=>!s.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function as(){f(),P(e=>n`<${je} close=${e} />`,{tall:!0})}function je({close:e}){let[t,s]=g(E());B(()=>vt(a=>s(a)),[]);let o=Date.now(),l=[...t.letters].sort((a,d)=>d.at-a.at);return n`
    <${O} title="Letters to future you" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?n`<${me} icon=${v.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>Pt()} />`:n`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>Pt()}>${v.pencil()} Write a Letter</button>`}
      ${l.length>0&&n`<${w} header="Your letters">
        ${l.map(a=>{let d=xe(a,t,o);return n`<${L} key=${a.id} icon=${d?a.openedAt?"📖":"💌":"🔒"} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${yt(a.at)}${a.audio?" · 🎙️":""}`} sub=${d&&a.unlock?.type!=="sos"?a.openedAt?"Opened":"Ready to open":Ce(a,t)}
            chevron=${d} onClick=${d?()=>kt(a.id):()=>x(`${Ce(a,t)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}function Pt(){P(e=>n`<${We} close=${e} />`,{tall:!0})}function We({close:e}){let t=E(),o=t.quits.filter(S=>Ft(S).getTime()<=Date.now()).sort((S,z)=>G(z)-G(S))[0]||t.quits[0],l=o?G(o)/Nt:0,a=mt.filter(S=>S.days>l&&S.days>=7),[d,c]=g(o&&a.length?"days":"sos"),[i,u]=g(a[0]?.days||30),[$,r]=g(T(_(new Date,30))),[p,b]=g(""),[h,D]=g(null),F=t.letters.filter(S=>S.audio).length,A=(p.trim()||h)&&(d!=="date"||$>T()),j=()=>{if(!A)return;f(20);let S=d==="days"?{type:d,days:i,quitId:o?.id}:d==="date"?{type:d,date:$}:{type:"sos"};k(z=>{z.letters=[...z.letters,{id:I(),at:Date.now(),text:p.trim().slice(0,2e3),audio:h||null,unlock:S,openedAt:null}]}),x("Sealed 💌 Future you will thank you"),e()};return n`
    <${O} title="Write to future you" left=${n`<button class="link" onClick=${e}>Cancel</button>`} right=${n`<button class="link b" disabled=${!A} onClick=${j}>Seal</button>`} />
    <div class="sheet-body">
      <${w} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${p} onInput=${S=>b(S.target.value)}></textarea>
      <//>
      <${w} header="Or record your voice" footer=${F>=Lt&&!h?`You’ve kept ${Lt} voice letters already. Delete one to record another.`:`Up to ${Ot} seconds. Hearing your own voice hits differently.`}>
        <${He} value=${h} onChange=${D} disabled=${F>=Lt&&!h} />
      <//>
      <${w} header="When should it open?">
        <div class="pad"><${be} options=${[...o&&a.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${c} /></div>
        ${d==="days"&&n`<div class="chip-row pad-chips">${a.map(S=>n`<button key=${S.days} class="chip ${i===S.days?"on":""}" style="--c:#FF375F" onClick=${()=>{f(),u(S.days)}}>${S.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${mt.find(S=>S.days===i)?.label} ${o.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&n`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${T(_(new Date,1))} value=${$} onInput=${S=>r(S.target.value)} /></span></label>`}
        ${d==="sos"&&n`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function He({value:e,onChange:t,disabled:s}){let[o,l]=g(null),[a,d]=g(0),c=K();B(()=>()=>{clearInterval(c.current),o?.stream.getTracks().forEach($=>$.stop())},[o]);let i=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){x("Recording isn’t supported on this phone. Write it instead.");return}try{let $=await navigator.mediaDevices.getUserMedia({audio:!0}),r=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(D=>MediaRecorder.isTypeSupported?.(D))||"",p=new MediaRecorder($,{...r?{mimeType:r}:{},audioBitsPerSecond:24e3}),b=[];p.ondataavailable=D=>D.data.size&&b.push(D.data),p.onstop=()=>{$.getTracks().forEach(A=>A.stop());let D=new Blob(b,{type:p.mimeType||r||"audio/webm"}),F=new FileReader;F.onload=()=>{t(F.result),l(null)},F.readAsDataURL(D)},p.start(),f(15),d(0),l({mr:p,stream:$});let h=Date.now();c.current=setInterval(()=>{let D=Math.floor((Date.now()-h)/1e3);d(D),D>=Ot&&(clearInterval(c.current),p.state==="recording"&&p.stop())},250)}catch{x("Allow the microphone for Renuvia to record a voice letter.")}},u=()=>{f(10),clearInterval(c.current),o?.mr.state==="recording"&&o.mr.stop()};return e?n`<div class="rec-row"><audio controls src=${e} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>t(null)}>${v.trash()}</button></div>`:n`<div class="rec-row">
    <button class="rec-btn ${o?"on":""}" disabled=${s} onClick=${o?u:i} aria-label=${o?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${o?n`Recording… <b>0:${String(a).padStart(2,"0")}</b> / 0:${Ot}`:"Tap to record"}</span>
  </div>`}function kt(e){P(t=>n`<${Ye} id=${e} close=${t} />`,{tall:!0})}function Ye({id:e,close:t}){let o=E().letters.find(i=>i.id===e),[l,a]=g(!1);if(B(()=>{if(!o)return;let i=setTimeout(()=>{a(!0),f(20)},650);return o.openedAt||k(u=>{u.letters=u.letters.map($=>$.id===e?{...$,openedAt:Date.now()}:$)}),()=>clearTimeout(i)},[]),!o)return n`<${O} title="Letter" right=${n`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-o.at)/Nt);return n`
    <${O} title="From past you" left=${n`<button class="link danger" onClick=${()=>rt({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{k(i=>{i.letters=i.letters.filter(u=>u.id!==e)}),t()}})}>Delete</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${yt(o.at)}${d>0?` · ${d} day${d===1?"":"s"} ago`:""}</div>
          ${o.audio&&n`<audio controls autoplay src=${o.audio} preload="auto"></audio>`}
          ${o.text&&n`<p class="lp-text">${o.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(Pt,350)}}>Write the Next One</button>
    </div>`}var De=e=>at(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ke(){f(),P(e=>n`<${_e} close=${e} />`,{tall:!0})}function _e({close:e}){let[t,s]=g(E()),o=()=>s(E()),l=T(),a=t.events.filter(c=>c.date>=l&&!c.outcome).sort((c,i)=>c.date.localeCompare(i.date)),d=Z.filter(c=>t.plans[c]);return n`
    <${O} title="Plan ahead" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${w} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${a.map(c=>n`<${L} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===l?"Today":De(c.date)} chevron
          onClick=${()=>lt(c,o)} />`)}
        <${L} icon=${v.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>lt(null,o)} />
      <//>
      <${w} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(c=>n`<${L} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${t.plans[c]}`} chevron onClick=${()=>jt(c,o)} />`)}
        ${Z.filter(c=>!t.plans[c]).length>0&&n`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${Z.filter(c=>!t.plans[c]).map(c=>n`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>jt(c,o)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function jt(e,t){P(s=>n`<${Ge} trigger=${e} close=${()=>{s(),t?.()}} />`)}function Ge({trigger:e,close:t}){let[s,o]=g(E().plans[e]||""),l=()=>{f(12),k(a=>{a.plans={...a.plans},s.trim()?a.plans[e]=s.trim().slice(0,120):delete a.plans[e]}),x(s.trim()?"Plan saved 🧭":"Plan removed"),t()};return n`
    <${O} title=${`If: ${e.toLowerCase()}`} left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${w} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${s} onInput=${a=>o(a.target.value)}></textarea>
      <//>
      <${w} header="Ideas">
        <div class="chip-row">${(ft[e]||ft.Other).map(a=>n`<button key=${a} class="chip ${s===a?"on":""}" style="--c:#5E5CE6" onClick=${()=>{f(),o(a)}}>${a}</button>`)}</div>
      <//>
      ${E().plans[e]&&n`<button class="btn btn-plain danger block" onClick=${()=>{o(""),k(a=>{a.plans={...a.plans},delete a.plans[e]}),x("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function lt(e,t){P(s=>n`<${ze} ev=${e} close=${()=>{s(),t?.()}} />`,{tall:!0})}function ze({ev:e,close:t}){let s=!!e?.id,[o,l]=g(e||{title:"",emoji:"🎉",date:T(_(new Date,1)),trigger:"",plan:""}),a=$=>r=>l({...o,[$]:r.target.value}),d=o.title.trim()&&o.date,c=()=>{if(!d)return;f(12);let $={...o,title:o.title.trim().slice(0,40),plan:(o.plan||"").trim().slice(0,160)};k(r=>{s?r.events=r.events.map(p=>p.id===e.id?{...p,...$}:p):r.events=[...r.events,{...$,id:I(),outcome:null}]}),x(s?"Saved":"Added. You’ll get a reminder the evening before 📅"),t()},i=o.trigger?ft[o.trigger]||[]:[],u=o.trigger&&E().plans[o.trigger];return n`
    <${O} title=${s?"Tough day":"Add a tough day"} left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!d} onClick=${c}>Save</button>`} />
    <div class="sheet-body">
      <${w} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${o.emoji} onInput=${a("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${o.title} onInput=${a("title")} /></div>
        <div class="emoji-strip">${ne.map($=>n`<button key=${$} class=${o.emoji===$?"on":""} onClick=${()=>l({...o,emoji:$})}>${$}</button>`)}</div>
      <//>
      <${w} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${T()} value=${o.date} onInput=${a("date")} /></span></label>
      <//>
      <${w} header="What might set you off?">
        <div class="chip-row">${Z.map($=>n`<button key=${$} class="chip ${o.trigger===$?"on":""}" style="--c:#FF9F0A" onClick=${()=>{f(),l({...o,trigger:o.trigger===$?"":$})}}>${$}</button>`)}</div>
      <//>
      <${w} header="My plan" footer=${u&&!o.plan?n`Your if-then plan for ${o.trigger.toLowerCase()}: <b>${u}</b>. <button class="link sm" onClick=${()=>l({...o,plan:u})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${o.plan} onInput=${a("plan")}></textarea>
        ${i.length>0&&n`<div class="chip-row pad-chips">${i.map($=>n`<button key=${$} class="chip" style="--c:#FF9F0A" onClick=${()=>{f(),l({...o,plan:o.plan?`${o.plan.replace(/[.\s]*$/,"")}. ${$}`:$})}}>＋ ${$}</button>`)}</div>`}
      <//>
      ${s&&n`<button class="btn btn-plain danger block" onClick=${()=>{k($=>{$.events=$.events.filter(r=>r.id!==e.id)}),x("Removed"),t()}}>Delete</button>`}
    </div>`}function ds({s:e}){let t=T(),s=T(_(new Date,-3)),o=T(_(new Date,14)),l=e.events.filter(i=>!i.outcome&&i.date<t&&i.date>=s),a=e.events.filter(i=>!i.outcome&&i.date===t),d=e.events.filter(i=>!i.outcome&&i.date>t&&i.date<=o).sort((i,u)=>i.date.localeCompare(u.date));if(!l.length&&!a.length&&!d.length)return null;let c=(i,u)=>{f(u==="quit"?20:10),k($=>{$.events=$.events.map(r=>r.id===i.id?{...r,outcome:u}:r)}),x(u==="quit"?`You got through ${i.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return n`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ke}>See all</button></div>
    <div class="stack">
      ${l.map(i=>n`<div class="card ev-card ask" key=${i.id}>
        <div class="ev-top"><span class="ev-e">${i.emoji}</span><span class="row-main"><b>How did ${i.title} go?</b><small>${De(i.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(i,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>c(i,"slip")}>I Slipped</button></div>
      </div>`)}
      ${a.map(i=>n`<button class="card ev-card today tap" key=${i.id} onClick=${()=>lt(i)}>
        <div class="ev-top"><span class="ev-e">${i.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${i.title}</b></span></div>
        ${i.plan?n`<p class="ev-plan"><span>Your plan</span>${i.plan}</p>`:n`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&n`<div class="card list">${d.map(i=>{let u=ae(new Date,at(i.date));return n`<${L} key=${i.id} icon=${i.emoji} iconBg="#FF9F0A" title=${i.title} detail=${u===1?"Tomorrow":`in ${u} days`} chevron onClick=${()=>lt(i)} />`})}</div>`}
    </div>
  </section>`}function Te({s:e,picked:t,onPick:s}){let o=t.map(a=>e.plans[a]&&{t:a,p:e.plans[a]}).filter(Boolean)[0],l=[...Z].sort((a,d)=>(e.plans[d]?1:0)-(e.plans[a]?1:0));return n`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(a=>n`<button key=${a} class="chip sm ${t.includes(a)?"on":""} ${e.plans[a]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{f(),s(a)}}>${e.plans[a]?"🧭 ":""}${a}</button>`)}</div>
    ${o?n`<div class="card sos-plan-card" key=${o.t}><span class="spc-k">Your plan for ${o.t.toLowerCase()}</span><b>${o.p}</b></div>`:t.length>0?n`<button class="link sm sos-plan-add" onClick=${()=>jt(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Ve=300,Xe=["Breathe in","Hold","Breathe out"];function Wt(){P(e=>n`<${Qe} close=${e} />`,{tall:!0})}function Qe({close:e}){let t=E(),[s]=g(Date.now()),o=$e(250),[l,a]=g("ride"),[d,c]=g("breathe"),[i,u]=g(!0),[$,r]=g(t.quits.map(y=>y.id)),[p,b]=g([]),[h,D]=g([]),[F,A]=g(0),j=(o-s)/1e3,S=Math.max(0,Ve-Math.floor(j)),z=j%14,J=z<4?0:z<8?1:2,tt=K(J);B(()=>{l==="ride"&&tt.current!==J&&(tt.current=J,f(J===0?12:6))},[J]);let[dt]=g(()=>{let y=t.quits,H=y.reduce((M,nt)=>M+ie(nt,G(nt)),0),pt=[...ee].sort(()=>Math.random()-.5).slice(0,4),ht=t.reasons.map(M=>({k:"Your reason",e:"💙",t:M.text})),$t=[{k:"Money saved",e:"💷",t:`${gt(H)} so far. This craving wants to take that back.`}];y.forEach(M=>{let nt=G(M)/fe,xt=ye(nt);$t.push({k:`${M.label} free`,e:M.emoji,t:`${Math.floor(nt)} days in.${xt.next?` ${xt.next.label} in ${ve(xt.next.days-nt)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),pt.forEach(M=>$t.push({k:"Try this now",e:M.e,t:M.t}));let Ct=[];for(let M=0;M<Math.max(ht.length,$t.length);M++)ht[M]&&Ct.push(ht[M]),$t[M]&&Ct.push($t[M]);return Ct}),U=dt[Math.floor(j/9)%dt.length],[W,q]=g(null);B(()=>{Rt("open").then(q).catch(()=>{})},[]);let[st,St]=g(""),[Y]=g(()=>Ae(t)),V=to(),m=y=>{f(15),u(y),A(Math.round(j)),a("log"),y&&Rt("beaten").catch(()=>{})},C=(y,H,pt)=>{f(),H(y.includes(pt)?y.filter(ht=>ht!==pt):[...y,pt])},R=()=>{let y=t.cravings.filter(H=>H.beaten).length+(i?1:0);k(H=>H.cravings.push({id:I(),t:Date.now(),quitIds:$,triggers:p,beaten:i,secs:F})),h.forEach(H=>re(H)),e(),x(i?`Craving beaten. That’s ${y} 🛡️`:h.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return n`
      <${O} title=${i?"Craving beaten":"That’s okay"} right=${n`<button class="link b" onClick=${R}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${i?"🛡️":"🤝"}</div>
          <h2>${i?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${i?`${F<60?"Under a minute":`${Math.round(F/60)} minute${Math.round(F/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${w} header="Which craving?">
          <div class="chip-row">${t.quits.map(y=>n`<button class="chip big ${$.includes(y.id)?"on":""}" style="--c:${y.color}" onClick=${()=>C($,r,y.id)}>${y.emoji} ${y.label}</button>`)}</div>
        <//>
        <${w} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${Z.map(y=>n`<button class="chip big ${p.includes(y)?"on":""}" style="--c:#3B9BFF" onClick=${()=>C(p,b,y)}>${y}</button>`)}</div>
        <//>
        ${!i&&n`<${w} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(y=>$.includes(y.id)).map(y=>n`<div class="row" key=${y.id}>
            <span class="row-ic tint-ic" style="--c:${y.color}">${y.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${y.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${it} on=${h.includes(y.id)} label=${`Restart ${y.label}`} onChange=${()=>C(h,D,y.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${R}>Save</button>
      </div>`;let et=Math.floor(S/60),ut=ge(S%60);return n`
    <${O} title="Craving SOS" left=${n`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?n`<${FlowGame} onExit=${()=>{f(),c("breathe")}} />`:n`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Xe[J]}</div>
      </div>
      <div class="sos-timer">${S>0?n`<b>${et}:${ut}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:n`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${U.t}>
        <span class="sos-card-e">${U.e}</span>
        <div><div class="sos-card-k">${U.k}</div><div class="sos-card-t">${U.t}</div></div>
      </div>
      <div class="sos-tools">
        <${wt} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${Y&&n`<${wt} ic="💌" c="#FF375F" label="Letter" dot=${!Y.openedAt} onClick=${()=>kt(Y.id)} />`}
        <${wt} ic="🧭" c="#5E5CE6" label="My plan" on=${st==="plan"} onClick=${()=>St(st==="plan"?"":"plan")} />
        ${V.can&&n`<${wt} ic="🤝" c="#30D158" label=${V.asked?"Asked":V.busy?"Asking…":"Buddies"} on=${!!V.asked} onClick=${V.go} />`}
      </div>
      ${st==="plan"&&n`<${Te} s=${t} picked=${p} onPick=${y=>b(p.includes(y)?p.filter(H=>H!==y):[...p,y])} />`}
      ${!!V.asked&&n`<${eo} ask=${V} />`}
      <details class="sos-more">
        <summary>Need more help?${v.chevron()}</summary>
        <div class="sos-more-b">
          ${W&&n`<p class="sos-pulse">🌍 ${W.now>0?n`<b>${W.now===1?"Someone else is":`${W.now} others are`}</b> riding one out right now. `:""}${W.beaten>0?n`<b>${W.beaten}</b> craving${W.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&n`<button class="link sm center-link" onClick=${Je}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${S===0?"glow":""}" onClick=${()=>m(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>m(!1)}>I Gave In</button>
      </div>
    </div>`}function Je(){P(e=>n`<${Ze} close=${e} />`,{tall:!0})}function Ze({close:e}){let t=E(),[s,o]=g(""),l=d=>{d=d.trim(),d&&(f(10),k(c=>c.reasons.push({id:I(),text:d})),o(""))},a=new Set(t.reasons.map(d=>d.text));return n`
    <${O} title="My reasons" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${s} maxlength="140" onInput=${d=>o(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(s)} />
        <button class="btn btn-primary sm" disabled=${!s.trim()} onClick=${()=>l(s)}>Add</button>
      </div>
      ${t.reasons.length>0&&n`<${w} header="Your reasons">
        ${t.reasons.map(d=>n`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>k(c=>{c.reasons=c.reasons.filter(i=>i.id!==d.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}
      <${w} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${oe.filter(d=>!a.has(d)).map(d=>n`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>
    </div>`}function wt({ic:e,c:t,label:s,on:o,dot:l,onClick:a}){return n`<button class="sos-tool ${o?"on":""}" style=${`--c:${t}`} aria-pressed=${o?"true":void 0} onClick=${()=>{f(),a()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&n`<i></i>`}</span><span class="sos-tool-l">${s}</span>
  </button>`}function to(){let e=we(),[t,s]=g(0),[o,l]=g(0),[a,d]=g([]),[c,i]=g(!1),u=K(0);B(()=>{if(!t)return;let r=async()=>{try{let h=(await pe()).items.filter(D=>D.kind==="cheer"&&D.at>=t-2e3).reverse();h.length>u.current&&f([12,40,12]),u.current=h.length,d(h)}catch{}};r();let p=setInterval(r,6e3);return()=>clearInterval(p)},[t]);let $=async()=>{if(!(c||t)){i(!0),f(12);try{let r=await he();l(r.sent),s(r.at||Date.now())}catch(r){x(r.message)}i(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:o,cheers:a,busy:c,go:$}}function eo({ask:e}){let{sent:t,cheers:s}=e;return n`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${v.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${s.length?`${s.length} ${s.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!s.length&&n`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${s.length>0&&n`<div class="sos-cheer-list">${[...s].reverse().map(o=>{let l=At.find(a=>a.kind===o.data?.kind)||At[0];return n`<div class="sos-cheer" key=${o.id}>
        <${ke} a=${o.who.avatar} name=${o.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${o.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${l.e}</span>
      </div>`})}</div>`}
  </div>`}var Xt=()=>import("./c-PY6GM24U.js").then(e=>e.openCravingMode()).catch(()=>x("Couldn’t open craving mode. Check your connection.")),_t=80,oo=20,Le=1500,Gt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],zt=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],so=e=>Gt.find(t=>t.id===e)||Gt[0],no=e=>zt.find(t=>t.id===e)||zt[0],ao=["❤️","👍","😂","🙌","🔥","🤔"],N="#0b1020",Fe={coach:n`<path d="M11.5 13l5 1.2M28.5 13l-5 1.2" stroke=${N} stroke-width="1.8" stroke-linecap="round" /><ellipse cx="14.5" cy="18.5" rx="2.3" ry="2.6" fill=${N} /><ellipse cx="25.5" cy="18.5" rx="2.3" ry="2.6" fill=${N} /><path d="M15 26q5 2 10 0" stroke=${N} stroke-width="2.2" fill="none" stroke-linecap="round" />`,friend:n`<ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill=${N} /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill=${N} /><path d="M13 24.5q7 6.5 14 0" stroke=${N} stroke-width="2.2" fill="none" stroke-linecap="round" />`,mentor:n`<path d="M11.8 18.6q2.7-2.6 5.4 0M22.8 18.6q2.7-2.6 5.4 0" stroke=${N} stroke-width="2" fill="none" stroke-linecap="round" /><path d="M15.5 26q4.5 2.8 9 0" stroke=${N} stroke-width="2.2" fill="none" stroke-linecap="round" />`,cheer:n`<ellipse cx="14.5" cy="17" rx="2.4" ry="3.2" fill=${N} /><ellipse cx="25.5" cy="17" rx="2.4" ry="3.2" fill=${N} /><path d="M14 23.5h12q-.8 6.5-6 6.5t-6-6.5z" fill=${N} />`};function ot({look:e,size:t=72,thinking:s=!1,alive:o=!1,face:l=""}){let a=so(e);return l&&Fe[l]&&!s?n`<span class="bot-av" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true"><svg viewBox="0 0 40 40">${Fe[l]}</svg></span>`:n`<span class="bot-av ${s?"thinking":""} ${o?"alive":""}" style=${`--a:${a.a};--b:${a.b};--c:${a.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var X=864e5;function io(e,t,s){let o=t.history(e).filter(c=>c.end);if(!o.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let c of o.slice(0,3)){let i=Math.floor((s-new Date(c.end).getTime())/X),u=c.ex.slice(0,8).map($=>{let r=t.exById($.x,e),p=$.sets.filter(b=>b.d&&!b.w);return p.length?`${r.n} ${p.slice(0,5).map(b=>t.setText(b,r.t)).join(", ")}`:""}).filter(Boolean);u.length&&l.push(`- ${c.name||"Workout"}, ${i===0?"today":i===1?"yesterday":`${i} days ago`}: ${u.join("; ")}`)}let a={};for(let c of o.slice(0,30))for(let i of c.ex)a[i.x]=(a[i.x]||0)+1;let d=Object.entries(a).sort((c,i)=>i[1]-c[1]).slice(0,6).map(([c])=>{let i=t.bestSet(e,c),u=t.exById(c,e);return i?`${u.n} ${t.setText(i.set,u.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function ro(e,t=Date.now(),s=null){let o=[],l=Et(e.profile);l&&o.push(`Age: ${l}`);for(let r of e.quits){let p=Math.floor(G(r,t)/X),b=Math.floor(ce(r,t)/X),h=le(r,t);o.push(`Quitting ${r.label}: ${p} days free now (best run ${b} days, ${r.resets?.length||0} restarts)${h>=1?`, about ${gt(h,0)} saved`:""}`)}e.quits.length||o.push("Not quitting anything in Renuvia (here for fitness and habits).");let a=e.cravings.filter(r=>t-r.t<7*X);if(a.length){let r={};a.forEach(b=>(b.triggers||[]).forEach(h=>{r[h]=(r[h]||0)+1}));let p=Object.entries(r).sort((b,h)=>h[1]-b[1]).slice(0,3).map(([b])=>b);o.push(`Cravings in the last 7 days: ${a.length}, ${a.filter(b=>b.beaten).length} beaten${p.length?`; common triggers: ${p.join(", ")}`:""}`)}let c=[...Array(7)].map((r,p)=>T(new Date(t-p*X))).map(r=>e.checkins[r]).filter(r=>r?.mood);if(c.length){let r=c.map(b=>se[b.mood-1]?.l).filter(Boolean),p=c.map(b=>b.sleep).filter(Boolean);o.push(`Check-ins in the last 7 days: ${c.length}; moods (newest first): ${r.join(", ")}${p.length?`; average sleep ${(p.reduce((b,h)=>b+h,0)/p.length).toFixed(1)} out of 5`:""}`),e.checkins[T(new Date(t))]?.mood||o.push("Hasn’t checked in today yet.")}let i=(e.fitness?.workouts||[]).filter(r=>r.end&&t-new Date(r.end).getTime()<28*X);if(i.length){let r=i.reduce((b,h)=>new Date(b.end)>new Date(h.end)?b:h),p=Math.floor((t-new Date(r.end).getTime())/X);o.push(`Workouts in the last 4 weeks: ${i.length}; last one "${r.name||"Workout"}" ${p===0?"today":p===1?"yesterday":`${p} days ago`}`)}else e.fitness?.workouts?.length&&o.push("No workouts logged in the last 4 weeks.");s&&o.push(...io(e,s,t)),e.fitness?.routines?.length&&o.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(r=>r.name).join(", ")}`);let u=(e.goals||[]).filter(r=>!de(r,e)).slice(0,5);u.length&&o.push(`Goals: ${u.map(r=>r.name).join("; ")}`),e.reasons?.length&&o.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(r=>typeof r=="string"?r:r.text).filter(Boolean).join("; ")}`);let $=(e.events||[]).filter(r=>!r.outcome&&r.date>=T(new Date(t))).slice(0,2);return $.length&&o.push(`Tough days coming up: ${$.map(r=>`${r.title} on ${Tt(r.date,{day:"numeric",month:"short"})}`).join("; ")}`),o.join(`
`).slice(0,4500)}var lo=()=>!!Mt()?.user?.isAdmin,co=10*60*1e3,uo=30,po=2e5,ho=e=>Math.max(e.chat[e.chat.length-1]?.t||0,e.activeAt||0),$o=e=>(e.find(t=>t.role==="me")?.text||e[0]?.text||"Chat").replace(/\s+/g," ").trim().slice(0,90);function Qt(e){let t=e.bot.chat.filter(s=>!s.failed).map(({sug:s,...o})=>o);if(t.length){let s={id:I(),start:t[0].t,end:t[t.length-1].t,title:$o(t),chat:t,...e.bot.summary?{summary:e.bot.summary}:{}},o=0;e.bot.history=[s,...e.bot.history||[]].slice(0,uo).filter(l=>l===s||(o+=JSON.stringify(l).length)<=po)}e.bot.chat=[],delete e.bot.summary,e.bot.activeAt=Date.now()}function Ut(){let e=E().bot;return Q||!e?.chat?.length||Date.now()-ho(e)<co?!1:(k(Qt),!0)}var bo=()=>{Q||k(Qt)};function mo(e){Q||k(t=>{let s=(t.bot.history||[]).findIndex(l=>l.id===e);if(s<0)return;let[o]=t.bot.history.splice(s,1);Qt(t),t.bot.chat=o.chat,o.summary&&(t.bot.summary=o.summary)})}var fo=e=>k(t=>{t.bot.history=(t.bot.history||[]).filter(s=>s.id!==e)}),Q=!1;async function go(e,t){let s=e.trim().slice(0,Le);if(!s||Q)return;Ut(),Q=!0,t({thinking:!0,error:""});let o=I();k(l=>{l.bot.chat.push({id:o,role:"me",text:s,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-_t)}),await Jt(o,t)}var vo=14,Ee=6,yo=12;function ko(e,t,s){let o=e.findIndex(c=>c.id===s),l=t?.upto?e.findIndex(c=>c.id===t.upto)+1:0,a=e.slice(Math.max(0,l),o+1).filter(c=>!c.failed||c.id===s).slice(-oo),d=a.length>=vo?a[a.length-Ee]:null;return{list:a,roll:d,rollUpto:d?a[a.length-Ee-1].id:null}}async function Jt(e,t,s=!1){let o=E(),{list:l,roll:a,rollUpto:d}=ko(o.bot.chat,o.bot.summary,e),c=(o.bot.memory||[]).filter(r=>r.auto),i=o.bot.learn!==!1&&(o.bot.memory||[]).length>=yo&&c.length>=4&&!(Date.now()-(o.bot.tidyAt||0)<X),u="",$=new AbortController;ct={id:e,ctrl:$};try{let r=null,p=null,b=!1;if(await ue("/bot/stream",{reqId:e,messages:l.map(h=>({role:h.role,text:h.text})),context:o.bot.useData?ro(o,Date.now(),await Zt().catch(()=>null)):"",botName:o.bot.name,library:await So(),role:o.bot.role||"",touches:o.bot.touches||[],focus:o.bot.focus||[],memory:(o.bot.memory||[]).map(h=>h.text),learn:o.bot.learn!==!1,summary:o.bot.summary?.text||"",...a?{rollBefore:a.text.slice(0,80)}:{},...i?{tidy:c.map(h=>h.text)}:{}},h=>{h.t==="d"?(u+=h.x,t({live:u})):h.t==="reset"?(u="",t({live:u})):h.t==="done"?r=h:h.t==="error"&&(p=new Error(h.error))},$.signal).catch(h=>{if(h.stopped||!h.offline||s||!navigator.onLine)throw h;b=!0}),!r&&!p&&!s&&(b||u))return t({live:""}),await new Promise(h=>setTimeout(h,1500)),await Jt(e,t,!0);if(!r)throw p||new Error(`${o.bot.name} couldn’t answer that. Try again.`);k(h=>{let D=h.bot.chat.find(A=>A.id===e);D&&(delete D.failed,r.reaction&&(D.react=r.reaction)),r.summary&&d&&(h.bot.summary={text:r.summary,upto:d}),i&&(h.bot.tidyAt=Date.now()),r.tidy?.length&&h.bot.learn!==!1&&(h.bot.memory=[...(h.bot.memory||[]).filter(A=>!A.auto),...r.tidy.map(A=>({id:I(),text:A,auto:!0}))]);let F=h.bot.learn===!1?[]:(r.remember||[]).map(A=>({id:I(),text:A,auto:!0}));if(F.length){let A=[...h.bot.memory||[],...F];for(;A.length>12;){let j=A.findIndex(S=>S.auto&&!F.includes(S));A.splice(j>=0?j:0,1)}h.bot.memory=A}h.bot.chat.push({id:I(),rid:e,role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{},...F.length?{learned:F.map(A=>({id:A.id,text:A.text}))}:{}}),h.bot.chat=h.bot.chat.slice(-_t)}),r.reaction&&f(10),t({thinking:!1,live:"",error:"",left:r.left})}catch(r){if(r.stopped){k(p=>{let b=p.bot.chat.find(h=>h.id===e);b&&delete b.failed,u.trim()&&p.bot.chat.push({id:I(),rid:e,role:"bot",text:u.trim(),t:Date.now(),stopped:!0}),p.bot.chat=p.bot.chat.slice(-_t)}),t({thinking:!1,live:"",error:""});return}r.data?.tooYoung&&k(p=>{p.bot.blocked=!0}),k(p=>{let b=p.bot.chat.find(h=>h.id===e);b&&(b.failed=!0)}),t({thinking:!1,live:"",error:r.message})}finally{Q=!1,ct?.id===e&&(ct=null)}}var ct=null;function wo(){ct&&(f(10),It("POST","/bot/stop",{reqId:ct.id}).catch(()=>{}),ct.ctrl.abort())}var Me="",Zt=()=>import("./c-7DCZTMZ4.js"),Oe=e=>import("./c-6L4U2E5L.js").then(t=>t.startWorkout(e)),So=async()=>Me||(Me=(await Zt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Pe=(e,t,s={})=>k(o=>{let l=o.bot.chat.find(a=>a.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},s)}),qe=(e,t)=>e.fitness.routines.find(s=>s.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Ie={craving_mode:{icon:()=>n`<${Bt} g=${{icon:"waves"}} />`,c:"#5AC8FA",label:"Ride it out"},breathe:{icon:()=>n`<${To} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>v.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>v.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>v.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>v.calendar(),c:"#5E5CE6",label:"Plan for it"}};function Co(e,t,s,o){if(f(10),s.type==="craving_mode")Xt();else if(s.type==="breathe")Wt();else if(s.type==="check_in")location.hash="#checkin";else if(s.type==="start_routine"){let l=qe(e,s.name);l?Oe(l):x("That routine isn’t saved any more")}else if(s.type==="plan_ahead")lt({title:s.name,emoji:"📅",date:s.date&&s.date>=T()?s.date:T(_(new Date,1)),trigger:"",plan:s.note||""});else if(s.type==="log_craving"){let l=e.cravings.filter(a=>a.beaten).length+1;k(a=>a.cravings.push({id:I(),t:Date.now(),quitIds:a.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Pe(t.id,o),x(`Craving beaten. That’s ${l} 🛡️`)}}function xo({s:e,m:t}){let s=(t.acts||[]).map((a,d)=>({a,i:d})),o=s.filter(({a})=>a.type!=="save_routine"&&Ie[a.type]&&(a.type!=="start_routine"||qe(e,a.name))),l=s.filter(({a})=>a.type==="save_routine"&&a.exercises?.length);return!o.length&&!l.length?null:n`
    ${l.map(({a,i:d})=>n`<${Do} key=${d} s=${e} m=${t} a=${a} i=${d} />`)}
    ${o.length>0&&n`<div class="bot-btns">${o.map(({a,i:d})=>{let c=Ie[a.type];return n`<button key=${d} class="bot-btn ${a.done?"done":""}" style=${`--c:${c.c}`} disabled=${a.done} onClick=${()=>Co(e,t,a,d)}>
        <span class="bb-ic">${a.done?v.check():c.icon()}</span>${a.done?c.done||"Done":a.label||c.label}</button>`})}</div>`}`}var Ao=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function Do({s:e,m:t,a:s,i:o}){let[l,a]=g(null);B(()=>{Zt().then(a).catch(()=>{})},[]);let d=r=>l?l.exById(r,e).n:"…",c=s.rid&&e.fitness.routines.find(r=>r.id===s.rid),i=s.exercises.reduce((r,p)=>r+p.sets,0),u=()=>c||{name:s.name,ex:s.exercises.map(r=>({x:r.id,sets:r.sets,reps:r.reps}))},$=()=>{f(15);let r=I();k(p=>{p.fitness.routines.push({id:r,name:s.name,ex:s.exercises.map(b=>({x:b.id,sets:b.sets,reps:b.reps}))})}),Pe(t.id,o,{rid:r}),x("Saved to your routines in Fitness")};return n`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${v.dumbbell()}</span>
      <div><b>${s.name}</b><small>${s.exercises.length} ${s.exercises.length===1?"exercise":"exercises"} · ${i} sets</small></div></div>
    <ol class="bwo-list">${s.exercises.map((r,p)=>n`<li key=${p}><span class="bwo-n">${p+1}</span><span class="bwo-name">${d(r.id)}</span><span class="bwo-sets">${r.sets} × ${Ao(r.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${c?n`<span class="bwo-saved">${v.check()} Saved</span>`:n`<button class="bwo-save" onClick=${$}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{f(12),Oe(u())}}>Start now</button>
    </div>
  </div>`}var To=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,Ht=e=>`tel:${e.replace(/\s/g,"")}`;function Fo({kind:e}){return e==="crisis"?n`<div class="bot-help crisis" role="note">
      <b>${v.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${Ht("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?n`<div class="bot-help" role="note">
      <b>${v.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${Ht("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${Ht("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:n`<div class="bot-help soft" role="note">
    <b>${v.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var Yt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,s)=>s%2?n`<b>${t}</b>`:t);function te({text:e}){let t=[],s=null;for(let o of String(e).split(`
`)){let l=o.trim(),a=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(a||d){let c=a?"ul":"ol";(!s||s.type!==c)&&(s={type:c,items:[]},t.push(s)),s.items.push(a?a[1]:d[2])}else s=null,l&&t.push({type:"p",text:l})}return t.map(o=>o.type==="p"?n`<p>${Yt(o.text)}</p>`:o.type==="ul"?n`<ul class="rt-ul">${o.items.map(l=>n`<li><i class="rt-dot"></i><span>${Yt(l)}</span></li>`)}</ul>`:n`<ol class="rt-ol">${o.items.map((l,a)=>n`<li><span class="rt-n">${a+1}</span><span>${Yt(l)}</span></li>`)}</ol>`)}function Eo({s:e,m:t,onRetry:s,look:o,last:l,editable:a,onEdit:d}){let[c,i]=g(!1),u=K(null);B(()=>{if(!c)return;let r=p=>{u.current?.contains(p.target)||i(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[c]);let $=r=>{f(8),k(p=>{let b=p.bot.chat.find(h=>h.id===t.id);b&&(b.react=b.react===r?void 0:r)}),i(!1)};return t.role==="me"?n`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&n`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&n`<button class="bot-retry" onClick=${()=>s(t.id)}>${v.refresh()} Not sent. Tap to try again</button>`}
        ${a&&!t.failed&&n`<button class="bot-edit" onClick=${()=>d(t)}><${Lo} /> Edit</button>`}
      </div>
    </div>`:n`<div class="bot-msg bot">
    <${ot} look=${o} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${te} text=${t.text} />${t.stopped&&n`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&n`<${Fo} kind=${t.help} />`}
      ${t.acts?.length>0&&n`<${xo} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(r=>(e.bot.memory||[]).some(p=>p.id===r.id)).map(r=>n`<div class="bot-learned" key=${r.id}>
        <span>${v.check()} Remembered: ${r.text}</span>
        <button class="link sm" onClick=${()=>{f(),k(p=>{p.bot.memory=(p.bot.memory||[]).filter(b=>b.id!==r.id)}),x("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${u}>
        ${t.react&&!c&&n`<button class="bot-mine" onClick=${()=>i(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${c?n`<div class="bot-pick" role="group" aria-label="React">${ao.map(r=>n`<button class=${t.react===r?"on":""} onClick=${()=>$(r)} aria-label=${`React ${r}`}>${r}</button>`)}</div>`:!t.react&&n`<button class="bot-react-btn" onClick=${()=>i(!0)} aria-label="Add a reaction"><${Ne} /> React</button>`}
        ${!c&&t.rid&&(l||t.vote)&&n`<${Io} m=${t} />`}
        ${!c&&n`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>Ro(t.text)}><${Bo} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&n`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${Mo.map(([r,p])=>n`<button key=${r} onClick=${()=>Vt(t,-1,r)}>${p}</button>`)}</div>`}
    </div>
  </div>`}var Mo=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function Vt(e,t,s){f(8);let o=s?t:e.vote===t?0:t;k(l=>{let a=l.bot.chat.find(d=>d.id===e.id);a&&(a.vote=o||void 0,a.why=s||void 0)}),s?x("Thanks. That helps Renu get better"):o===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),It("POST","/bot/feedback",{reqId:e.rid,vote:o,...s?{reason:s}:{}}).catch(()=>{})}function Io({m:e}){let t=s=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${s?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return n`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>Vt(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>Vt(e,-1)}>${t(!0)}</button>
  </span>`}async function Ro(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),s=!1;try{await navigator.clipboard.writeText(t),s=!0}catch{let o=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});o.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(o),o.select(),o.setSelectionRange(0,t.length);try{s=document.execCommand("copy")}catch{s=!1}o.remove()}s?(f(8),x("Copied")):x("Couldn’t copy on this phone")}var Bo=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,Lo=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,Oo=()=>n`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,Ne=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,Po=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,qo=[{id:"coach",l:"Coach",d:"Practical, next steps"},{id:"friend",l:"Friend",d:"Warm and on your side"},{id:"mentor",l:"Mentor",d:"Calm, big-picture"},{id:"cheer",l:"Cheerleader",d:"Upbeat, celebrates wins"}],No=[{id:"funny",l:"Funny",d:"Light, kind humour",icon:()=>Ne()},{id:"short",l:"Short Answers",d:"A few sentences",icon:()=>jo()},{id:"tough",l:"Tough Love",d:"Holds you to your goals",icon:()=>v.medal()},{id:"science",l:"Science-Backed",d:"The why behind the advice",icon:()=>Wo()}],Kt=2,jo=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h9M5 16h6"/></svg>`,Wo=()=>n`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a2 2 0 0 0 1.8 2.8h9.4a2 2 0 0 0 1.8-2.8l-5-9V3.5"/><path d="M8 15h8"/></svg>`,Ho=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function Yo(e,t){let s=c=>t.includes(c),o={coach:"Right, let’s handle this. Ten slow breaths, then a glass of water.",friend:"Ah, I get it, these are rough. Let’s breathe through it together.",mentor:"This feeling is a wave. Breathe slowly and watch it rise and fall.",cheer:"You’ve beaten every one so far, and you’ll beat this one too! Ten slow breaths."}[e]||"Let’s ride this out. Try ten slow breaths.";if(s("short"))return o;let l=s("science")?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",a=s("tough")?" You made a promise to yourself. Keep it.":"",d=s("funny")?" Your lungs are already writing you a thank-you note.":"";return`${o}${l}${a}${d}`}function Re(){f(),P(e=>n`<${Ko} close=${e} />`,{tall:!0})}function Ko({close:e}){let[t,s]=g(E());return B(()=>vt(s),[]),n`<${O} title="Personality" right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body bot-psheet"><${_o} s=${t} /></div>`}function _o({s:e}){let[t,s]=g(""),o=e.bot,l=o.touches||[],a=i=>{f(6),k(u=>Object.assign(u.bot,i))},d=i=>{let u=l.includes(i);if(!u&&l.length>=Kt){x(`Pick up to ${Kt}. Turn one off first.`);return}a({touches:u?l.filter($=>$!==i):[...l,i]})},c=()=>{let i=t.trim().slice(0,120);i&&(f(10),k(u=>{u.bot.memory=[...u.bot.memory||[],{id:I(),text:i}].slice(-12)}),s(""))};return n`<div class="bot-personality">
      <section class="group">
        <h2 class="group-h">Who ${o.name} is</h2>
        <div class="role-grid" role="radiogroup" aria-label=${`Who ${o.name} is`}>
          ${qo.map(i=>{let u=o.role===i.id;return n`<button key=${i.id} class="role-card ${u?"on":""}" role="radio" aria-checked=${u}
            onClick=${()=>a({role:u?"":i.id})}>
            <${ot} look=${o.look} size=${46} face=${i.id} />
            <b>${i.l}</b><small>${i.d}</small>
            ${u&&n`<span class="role-tick">${v.check()}</span>`}
          </button>`})}
        </div>
        <p class="group-f">Pick one, or none for ${o.name}’s usual self.</p>
      </section>

      <${w} header="Touches" footer=${`Up to ${Kt}. Safety and accuracy always come first, whatever you pick.`}>
        ${No.map(i=>n`<${L} key=${i.id} icon=${i.icon()} tint="#AEB6C6" title=${i.l} sub=${i.d}>
          <${it} on=${l.includes(i.id)} onChange=${()=>d(i.id)} label=${i.l} /></${L}>`)}
        <div class="pad coach-example"><${ot} look=${o.look} size=${26} face=${o.role||""} /><p>${Yo(o.role,l)}</p></div>
      </${w}>

      <${w} header="Focus on" footer=${`${o.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Ho.map(i=>{let u=(o.focus||[]).includes(i.id);return n`<button key=${i.id} class="chip big ${u?"on":""}" style="--c:#30D158"
          onClick=${()=>{f(),k($=>{let r=$.bot.focus||[];$.bot.focus=u?r.filter(p=>p!==i.id):[...r,i.id]})}}>${i.l}</button>`})}</div>
      </${w}>

      <${w} header=${`Things ${o.name} remembers`} footer=${`${o.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(o.memory||[]).map(i=>n`<div class="row coach-mem" key=${i.id}><span class="row-main"><span class="row-title">${i.text}</span>${i.auto&&n`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${i.text}”`} onClick=${()=>{f(),k(u=>{u.bot.memory=(u.bot.memory||[]).filter($=>$.id!==i.id)})}}>${v.trash()}</button></div>`)}
        ${(o.memory||[]).length<12&&n`<form class="row coach-add" onSubmit=${i=>{i.preventDefault(),c()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${i=>s(i.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${L} icon=${v.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${o.name} saves useful things you tell it`}><${it} on=${o.learn!==!1} onChange=${i=>a({learn:i})} label="Learn from our chats" /></${L}>
      </${w}>
      <${w} header="Look">
        <div class="bot-looks">${Gt.map(i=>n`<button class="bot-look ${o.look===i.id?"on":""}" onClick=${()=>a({look:i.id})} aria-pressed=${o.look===i.id}>
          <${ot} look=${i.id} size=${48} /><small>${i.name}</small></button>`)}</div>
      </${w}>
      <${w} header="Background">
        <div class="bot-looks">${zt.map(i=>n`<button class="bot-bgopt ${o.bg===i.id?"on":""}" onClick=${()=>a({bg:i.id})} aria-pressed=${o.bg===i.id}>
          <span style=${`background:linear-gradient(${i.top}, ${i.bottom})`}></span><small>${i.name}</small></button>`)}</div>
      </${w}>

      <${w} header="Personal" footer=${`${o.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${L} icon=${v.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${it} on=${o.useData} onChange=${i=>a({useData:i})} label="Use my Renuvia data" /></${L}>
      </${w}>
      <${w}>
        <${L} icon=${v.trash()} danger title="Clear chat" onClick=${()=>rt({title:"Clear chat?",text:`This deletes your messages with ${o.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{k(i=>{i.bot.chat=[],delete i.bot.summary}),x("Chat cleared")}})} />
        ${(o.history||[]).length>0&&n`<${L} icon=${v.trash()} danger title="Delete chat history" onClick=${()=>rt({title:"Delete chat history?",text:`This deletes all ${o.history.length} past chats on all your devices. Your current chat and the things ${o.name} remembers stay.`,confirm:"Delete History",onConfirm:()=>{k(i=>{i.bot.history=[]}),x("History deleted")}})} />`}
      </${w}>
    </div>`}var Go=e=>{let t=no(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function zo(){let[e,t]=g(!0);return B(()=>{let s=0,o=()=>{s=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{s||(s=requestAnimationFrame(o))};window.addEventListener("scroll",l,{passive:!0});let a=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),s&&cancelAnimationFrame(s)}},[]),e}function Uo(){let[e,t]=g(0);return B(()=>{let s=window.visualViewport;if(!s)return;let o=()=>t(Math.max(0,Math.round(window.innerHeight-s.height-s.offsetTop)));return s.addEventListener("resize",o),s.addEventListener("scroll",o),()=>{s.removeEventListener("resize",o),s.removeEventListener("scroll",o)}},[]),B(()=>(document.documentElement.classList.toggle("kb-open",e>80),()=>document.documentElement.classList.remove("kb-open")),[e>80]),e>80?e:0}var Vo=e=>e?"Thinking…":navigator.onLine?"":"Offline";function Xo(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>Xt():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Wt():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var Qo=[{open:()=>Xt(),t:"I’m craving",sub:"Ride it out together",icon:()=>n`<${Bt} g=${{icon:"waves"}} />`,c:"#5AC8FA"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>v.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>v.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>n`<${Po} />`,c:"#A26BFF"}];function Jo({s:e,name:t,onAsk:s}){let o=Mt()?.user?.firstName,l=e.quits[0],a=l?Math.floor(G(l)/X):null,d=!!e.checkins[T()]?.mood,c=Dt(new Date).getTime(),i=(e.fitness?.workouts||[]).filter(u=>u.end&&new Date(u.end).getTime()>=c).length;return n`<div class="bot-welcome">
    <h2>Hi${o?` ${o}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&n`<div><b>${a}</b><small>${a===1?"Day":"Days"} ${l.label} Free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${i}</b><small>${i===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Qo.map(u=>n`<button class="bot-start" style=${`--c:${u.c}`} onClick=${()=>u.open?u.open():s(u.q)}>
      <span class="bs-ic">${u.icon()}</span><b>${u.t}</b><small>${u.sub}</small></button>`)}</div>
  </div>`}var Be=e=>{let t=new Date(e),s=T(new Date),o=T(t),l=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return o===s?`Today, ${l}`:o===T(_(new Date,-1))?`Yesterday, ${l}`:`${Tt(t,{weekday:"short",day:"numeric",month:"short"})}, ${l}`};function Zo({s:e,onBack:t}){let s=e.bot,[o,l]=g(null),a=s.history||[],d=o&&a.find(c=>c.id===o);if(d){let c=()=>{f(10),mo(d.id),t()},i=()=>rt({title:"Delete this chat?",text:`It comes out of your history on all your devices. Things ${s.name} remembers stay.`,confirm:"Delete Chat",onConfirm:()=>{fo(d.id),l(null),x("Chat deleted")}});return n`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${()=>{f(),l(null)}}>${v.chevron()} All chats</button>
      <p class="bot-hist-when">${Be(d.start)}</p>
      <div class="bot-chat read">
        ${d.chat.map(u=>u.role==="me"?n`<div class="bot-msg me" key=${u.id}><div class="bot-col"><div class="bot-bubble">${u.text}</div></div></div>`:n`<div class="bot-msg bot" key=${u.id}><${ot} look=${s.look} size=${30} /><div class="bot-col"><div class="bot-text"><${te} text=${u.text} /></div></div></div>`)}
      </div>
      <button class="btn block big bot-hist-go" onClick=${c}>Continue This Chat</button>
      <button class="fx-discard" onClick=${i}>Delete Chat</button>
    </div>`}return n`<div class="bot-hist">
    ${s.chat.length>0&&n`<button class="btn block bot-hist-go" onClick=${()=>{f(10),bo(),t()}}>${v.plus()} New Chat</button>`}
    ${a.length?n`<${w} footer=${`A new chat starts after 10 minutes away. ${s.name} still remembers what’s in Personality, in every chat.`}>
      ${a.map(c=>n`<button class="row tap bot-hist-row" key=${c.id} onClick=${()=>{f(),l(c.id),window.scrollTo(0,0)}}>
        <span class="row-main"><span class="row-title">${c.title}</span><span class="row-sub">${Be(c.start)} · ${c.chat.length} ${c.chat.length===1?"message":"messages"}</span></span>
        <span class="row-chev">${v.chevron()}</span></button>`)}
    <//>`:n`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${s.name} starts a new chat and the old one is kept here.</p>`}
  </div>`}function Ms({s:e}){let t=e.bot,[s,o]=g({thinking:Q,error:"",left:null}),[l,a]=g(""),d=Uo(),[c,i]=g("chat"),u=K(null),$=K(null),r=Et(e.profile),p=!lo(),b=p||t.blocked||r!=null&&r<18,h=t.chat.length,D=m=>o(C=>({...C,...m}));B(()=>{Ut();let m=()=>{document.visibilityState==="visible"&&Ut()};return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);let F=K(!0);bt(()=>{h&&F.current?requestAnimationFrame(()=>u.current?.scrollIntoView({block:"end"})):h&&u.current?.scrollIntoView({block:"end",behavior:"smooth"}),F.current=!1},[h,s.thinking]),bt(()=>{s.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&u.current?.scrollIntoView({block:"end"})},[s.live]),bt(()=>{h&&u.current?.scrollIntoView({block:"end"});let m=$.current;if(!m||document.activeElement!==m)return;let C=()=>{if(document.activeElement===m){let ut=m.selectionStart,y=m.selectionEnd;m.setSelectionRange(ut,y)}},R=requestAnimationFrame(C),et=setTimeout(C,320);return()=>{cancelAnimationFrame(R),clearTimeout(et)}},[d]);let A=m=>go(m,D),j=m=>{let C=Xo(m);C?(f(10),C()):A(m)},S=()=>{if(s.thinking||!l.trim())return;let m=l;a(""),$.current&&($.current.style.height=""),A(m)},z=m=>{f(8),k(C=>{let R=C.bot.chat.findIndex(et=>et.id===m.id);R>=0&&C.bot.chat.splice(R)}),a(m.text),requestAnimationFrame(()=>{let C=$.current;C&&(C.focus(),C.style.height="",C.style.height=Math.min(120,C.scrollHeight)+"px",C.setSelectionRange(C.value.length,C.value.length))})},J=m=>{Q||(D({thinking:!0,error:""}),Q=!0,Jt(m,D))},tt=Vo(s.thinking),dt=zo(),U=t.chat[t.chat.length-1],W=!s.thinking&&!b&&t.agreedAt&&U?.role==="bot"&&U.sug?.length?U.sug:[],q=!b&&!!t.agreedAt,st=m=>{m!==c&&(f(),i(m),window.scrollTo(0,0))},St=n`<header class="bot-head">
    <span class="bot-aura float ${s.thinking?"busy":""}" role=${q?"button":void 0} tabindex=${q?0:void 0} aria-label=${q?`Customise ${t.name}'s personality`:void 0} onClick=${()=>q&&Re()}><${ot} look=${t.look} size=${64} thinking=${s.thinking} alive />${q&&n`<span class="bot-face-edit" aria-hidden="true">${v.pencil()}</span>`}</span>
    <div class="bot-who island ${s.thinking?"busy":""} ${q?"tappable":""}" key=${tt} role=${q?"button":void 0} tabindex=${q?0:void 0} onClick=${()=>q&&Re()}>
      <div class="bot-name">${t.name}</div>
      ${tt&&n`<div class="bot-status ${s.thinking?"busy":tt==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${tt}</div>`}
    </div>
    ${q&&n`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["history","History"]].map(([m,C])=>n`<button key=${m} role="tab" aria-selected=${c===m} class=${c===m?"on":""} onClick=${()=>st(m)}>${C}</button>`)}
    </div>`}
  </header>`,Y;if(p)Y=n`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(b)Y=n`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(c==="history")Y=n`<${Zo} s=${e} onBack=${()=>st("chat")} />`;else{let m=t.chat[t.chat.length-1]?.id,C=[...t.chat].reverse().find(R=>R.role==="me")?.id;Y=n`<div class="bot-chat">
      ${!h&&n`<${Jo} s=${e} name=${t.name} onAsk=${A} />`}
      ${t.chat.map(R=>n`<${Eo} key=${R.id} s=${e} m=${R} look=${t.look} onRetry=${J} last=${R.id===m&&!s.thinking}
        editable=${R.id===C&&!s.thinking} onEdit=${z} />`)}
      ${s.thinking&&n`<div class="bot-msg bot"><${ot} look=${t.look} size=${30} thinking /><div class="bot-col">${s.live?n`<div class="bot-text live" aria-live="polite"><${te} text=${s.live} /></div>`:n`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${s.error&&n`<p class="bot-err">${s.error}</p>`}
      ${s.left!=null&&s.left<=10&&n`<p class="bot-note">${s.left} ${s.left===1?"message":"messages"} left today</p>`}
      <div ref=${u} class="bot-end ${W.length?"with-sugs":""}"></div>
    </div>`}else{let m=(C,R,et,ut)=>n`<div class="bot-point"><span class="bp-ic" style=${`--c:${R}`}>${C}</span><div><b>${et}</b><small>${ut}</small></div></div>`;Y=n`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${m(v.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${m(v.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${m(v.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{f(10),k(C=>{C.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let V=!b&&!!t.agreedAt&&c==="chat";return n`<div class=${`bot-page ${s.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Go(t.bg)} aria-hidden="true"></div>
    ${St}
    ${Y}
    ${V&&n`<form class=${`bot-compose ${s.thinking?"thinking":""}`} style=${d?`bottom:${d}px`:""} onSubmit=${m=>{m.preventDefault(),S()}}>
      ${W.length>0&&n`<div class=${`bot-sugs dock ${dt?"":"away"}`} key=${U.id} aria-hidden=${!dt}>${W.map(m=>n`<button type="button" class="bot-sug" onClick=${()=>j(m)}>${m}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${$} rows="1" maxlength=${Le} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${m=>{a(m.target.value),m.target.style.height="",m.target.style.height=Math.min(120,m.target.scrollHeight)+"px"}}
          onKeyDown=${m=>{m.key==="Enter"&&!m.shiftKey&&!("ontouchstart"in window)&&(m.preventDefault(),S())}}></textarea>
        ${s.thinking?n`<button class="bot-send stop" type="button" onClick=${wo} aria-label="Stop">${Oo()}</button>`:n`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{Se as a,ns as b,as as c,Ke as d,ds as e,Wt as f,Je as g,ot as h,ro as i,lo as j,Go as k,Ms as l};
