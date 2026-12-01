import{i as me,q as fe}from"./c-5XTJ6DVP.js";import{a as pe,b as he,d as $e,g as be,m as ft}from"./c-QCCIST7R.js";import{aa as re,c as Ft,f as Et,g as ie,ga as le,ha as Tt}from"./c-HMICKZE2.js";import{Ba as f,Ca as ce,D as bt,Da as k,E as Xt,H as E,Ha as Y,I as st,Ka as L,L as U,M as Jt,Ma as de,N as xt,Na as ut,O as Zt,Oa as y,P as mt,Pa as O,Q as M,S as B,T as te,Ta as ue,Ua as D,W as w,aa as At,b as g,ba as P,c as R,d as ht,e as H,f as o,ga as ee,i as $t,ia as se,ka as ne,la as oe,pa as Dt,s as X,t as Ut,u as Vt,v as Qt,y as Ct,ya as ae}from"./c-P3O3F2EQ.js";var Lt=864e5,Mt=40,It=2,gt=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function ge(e,t=B()){if(e.unlock?.type==="date")return st(e.unlock.date).getTime()+9*36e5;if(e.unlock?.type==="days"){let n=t.quits.find(s=>s.id===e.unlock.quitId)||t.quits[0];return n?At(n).getTime()+e.unlock.days*Lt:null}return null}var ye=(e,t,n=Date.now())=>e.unlock?.type==="sos"||ge(e,t)!=null&&n>=ge(e,t);function ve(e,t){if(e.unlock?.type==="sos")return"Opens from Craving SOS";if(e.unlock?.type==="date")return`Opens ${gt(st(e.unlock.date))}`;let n=t.quits.find(l=>l.id===e.unlock?.quitId)||t.quits[0],s=$t.find(l=>l.days===e.unlock?.days);return`Opens at ${s?s.label:`${e.unlock?.days} days`}${n?` ${n.label} free`:""}`}function qs({s:e}){let t=Date.now(),n=e.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&ye(l,e,t));if(!n.length)return null;let s=n[0];return o`<section class="group">
    <button class="card letter-card tap" onClick=${()=>vt(s.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${gt(s.at)}. It just unlocked.${n.length>1?` (${n.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function ke(e){let t=e.letters.filter(n=>n.unlock?.type==="sos");return t.length?t.find(n=>!n.openedAt)||t[Math.floor(Date.now()/6e4)%t.length]:null}function js(){f(),Y(e=>o`<${Me} close=${e} />`,{tall:!0})}function Me({close:e}){let[t,n]=g(B());R(()=>te(i=>n(i)),[]);let s=Date.now(),l=[...t.letters].sort((i,d)=>d.at-i.at);return o`
    <${L} title="Letters to future you" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?o`<${ue} icon=${k.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>Bt()} />`:o`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>Bt()}>${k.pencil()} Write a Letter</button>`}
      ${l.length>0&&o`<${y} header="Your letters">
        ${l.map(i=>{let d=ye(i,t,s);return o`<${O} key=${i.id} icon=${d?i.openedAt?"📖":"💌":"🔒"} iconBg=${d?"#FF375F":"#8E8E93"}
            title=${`Written ${gt(i.at)}${i.audio?" · 🎙️":""}`} sub=${d&&i.unlock?.type!=="sos"?i.openedAt?"Opened":"Ready to open":ve(i,t)}
            chevron=${d} onClick=${d?()=>vt(i.id):()=>D(`${ve(i,t)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}function Bt(){Y(e=>o`<${Be} close=${e} />`,{tall:!0})}function Be({close:e}){let t=B(),s=t.quits.filter(S=>At(S).getTime()<=Date.now()).sort((S,_)=>P(_)-P(S))[0]||t.quits[0],l=s?P(s)/Lt:0,i=$t.filter(S=>S.days>l&&S.days>=7),[d,a]=g(s&&i.length?"days":"sos"),[c,h]=g(i[0]?.days||30),[$,r]=g(E(U(new Date,30))),[u,b]=g(""),[p,A]=g(null),F=t.letters.filter(S=>S.audio).length,x=(u.trim()||p)&&(d!=="date"||$>E()),q=()=>{if(!x)return;f(20);let S=d==="days"?{type:d,days:c,quitId:s?.id}:d==="date"?{type:d,date:$}:{type:"sos"};w(_=>{_.letters=[..._.letters,{id:M(),at:Date.now(),text:u.trim().slice(0,2e3),audio:p||null,unlock:S,openedAt:null}]}),D("Sealed 💌 Future you will thank you"),e()};return o`
    <${L} title="Write to future you" left=${o`<button class="link" onClick=${e}>Cancel</button>`} right=${o`<button class="link b" disabled=${!x} onClick=${q}>Seal</button>`} />
    <div class="sheet-body">
      <${y} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${u} onInput=${S=>b(S.target.value)}></textarea>
      <//>
      <${y} header="Or record your voice" footer=${F>=It&&!p?`You’ve kept ${It} voice letters already. Delete one to record another.`:`Up to ${Mt} seconds. Hearing your own voice hits differently.`}>
        <${Re} value=${p} onChange=${A} disabled=${F>=It&&!p} />
      <//>
      <${y} header="When should it open?">
        <div class="pad"><${de} options=${[...s&&i.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${d} onChange=${a} /></div>
        ${d==="days"&&o`<div class="chip-row pad-chips">${i.map(S=>o`<button key=${S.days} class="chip ${c===S.days?"on":""}" style="--c:#FF375F" onClick=${()=>{f(),h(S.days)}}>${S.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${$t.find(S=>S.days===c)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${d==="date"&&o`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${E(U(new Date,1))} value=${$} onInput=${S=>r(S.target.value)} /></span></label>`}
        ${d==="sos"&&o`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function Re({value:e,onChange:t,disabled:n}){let[s,l]=g(null),[i,d]=g(0),a=H();R(()=>()=>{clearInterval(a.current),s?.stream.getTracks().forEach($=>$.stop())},[s]);let c=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){D("Recording isn’t supported on this phone. Write it instead.");return}try{let $=await navigator.mediaDevices.getUserMedia({audio:!0}),r=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(A=>MediaRecorder.isTypeSupported?.(A))||"",u=new MediaRecorder($,{...r?{mimeType:r}:{},audioBitsPerSecond:24e3}),b=[];u.ondataavailable=A=>A.data.size&&b.push(A.data),u.onstop=()=>{$.getTracks().forEach(x=>x.stop());let A=new Blob(b,{type:u.mimeType||r||"audio/webm"}),F=new FileReader;F.onload=()=>{t(F.result),l(null)},F.readAsDataURL(A)},u.start(),f(15),d(0),l({mr:u,stream:$});let p=Date.now();a.current=setInterval(()=>{let A=Math.floor((Date.now()-p)/1e3);d(A),A>=Mt&&(clearInterval(a.current),u.state==="recording"&&u.stop())},250)}catch{D("Allow the microphone for Renuvia to record a voice letter.")}},h=()=>{f(10),clearInterval(a.current),s?.mr.state==="recording"&&s.mr.stop()};return e?o`<div class="rec-row"><audio controls src=${e} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>t(null)}>${k.trash()}</button></div>`:o`<div class="rec-row">
    <button class="rec-btn ${s?"on":""}" disabled=${n} onClick=${s?h:c} aria-label=${s?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${s?o`Recording… <b>0:${String(i).padStart(2,"0")}</b> / 0:${Mt}`:"Tap to record"}</span>
  </div>`}function vt(e){Y(t=>o`<${Le} id=${e} close=${t} />`,{tall:!0})}function Le({id:e,close:t}){let s=B().letters.find(c=>c.id===e),[l,i]=g(!1);if(R(()=>{if(!s)return;let c=setTimeout(()=>{i(!0),f(20)},650);return s.openedAt||w(h=>{h.letters=h.letters.map($=>$.id===e?{...$,openedAt:Date.now()}:$)}),()=>clearTimeout(c)},[]),!s)return o`<${L} title="Letter" right=${o`<button class="link b" onClick=${t}>Done</button>`} />`;let d=Math.floor((Date.now()-s.at)/Lt);return o`
    <${L} title="From past you" left=${o`<button class="link danger" onClick=${()=>ft({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{w(c=>{c.letters=c.letters.filter(h=>h.id!==e)}),t()}})}>Delete</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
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
      <button class="btn btn-tinted block mt12" onClick=${()=>{t(),setTimeout(Bt,350)}}>Write the Next One</button>
    </div>`}var we=e=>st(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Oe(){f(),Y(e=>o`<${Pe} close=${e} />`,{tall:!0})}function Pe({close:e}){let[t,n]=g(B()),s=()=>n(B()),l=E(),i=t.events.filter(a=>a.date>=l&&!a.outcome).sort((a,c)=>a.date.localeCompare(c.date)),d=X.filter(a=>t.plans[a]);return o`
    <${L} title="Plan ahead" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${y} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(a=>o`<${O} key=${a.id} icon=${a.emoji} iconBg="#FF9F0A" title=${a.title} detail=${a.date===l?"Today":we(a.date)} chevron
          onClick=${()=>nt(a,s)} />`)}
        <${O} icon=${k.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>nt(null,s)} />
      <//>
      <${y} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${d.map(a=>o`<${O} key=${a} icon="🧭" iconBg="#5E5CE6" title=${`If: ${a.toLowerCase()}`} sub=${`Then: ${t.plans[a]}`} chevron onClick=${()=>Ot(a,s)} />`)}
        ${X.filter(a=>!t.plans[a]).length>0&&o`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${X.filter(a=>!t.plans[a]).map(a=>o`<button key=${a} class="chip" style="--c:#5E5CE6" onClick=${()=>Ot(a,s)}>${a}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Ot(e,t){Y(n=>o`<${qe} trigger=${e} close=${()=>{n(),t?.()}} />`)}function qe({trigger:e,close:t}){let[n,s]=g(B().plans[e]||""),l=()=>{f(12),w(i=>{i.plans={...i.plans},n.trim()?i.plans[e]=n.trim().slice(0,120):delete i.plans[e]}),D(n.trim()?"Plan saved 🧭":"Plan removed"),t()};return o`
    <${L} title=${`If: ${e.toLowerCase()}`} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${y} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${y} header="Ideas">
        <div class="chip-row">${(bt[e]||bt.Other).map(i=>o`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{f(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${B().plans[e]&&o`<button class="btn btn-plain danger block" onClick=${()=>{s(""),w(i=>{i.plans={...i.plans},delete i.plans[e]}),D("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function nt(e,t){Y(n=>o`<${je} ev=${e} close=${()=>{n(),t?.()}} />`,{tall:!0})}function je({ev:e,close:t}){let n=!!e?.id,[s,l]=g(e||{title:"",emoji:"🎉",date:E(U(new Date,1)),trigger:"",plan:""}),i=$=>r=>l({...s,[$]:r.target.value}),d=s.title.trim()&&s.date,a=()=>{if(!d)return;f(12);let $={...s,title:s.title.trim().slice(0,40),plan:(s.plan||"").trim().slice(0,160)};w(r=>{n?r.events=r.events.map(u=>u.id===e.id?{...u,...$}:u):r.events=[...r.events,{...$,id:M(),outcome:null}]}),D(n?"Saved":"Added. You’ll get a reminder the evening before 📅"),t()},c=s.trigger?bt[s.trigger]||[]:[],h=s.trigger&&B().plans[s.trigger];return o`
    <${L} title=${n?"Tough day":"Add a tough day"} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!d} onClick=${a}>Save</button>`} />
    <div class="sheet-body">
      <${y} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${s.emoji} onInput=${i("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${s.title} onInput=${i("title")} /></div>
        <div class="emoji-strip">${Xt.map($=>o`<button key=${$} class=${s.emoji===$?"on":""} onClick=${()=>l({...s,emoji:$})}>${$}</button>`)}</div>
      <//>
      <${y} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${E()} value=${s.date} onInput=${i("date")} /></span></label>
      <//>
      <${y} header="What might set you off?">
        <div class="chip-row">${X.map($=>o`<button key=${$} class="chip ${s.trigger===$?"on":""}" style="--c:#FF9F0A" onClick=${()=>{f(),l({...s,trigger:s.trigger===$?"":$})}}>${$}</button>`)}</div>
      <//>
      <${y} header="My plan" footer=${h&&!s.plan?o`Your if-then plan for ${s.trigger.toLowerCase()}: <b>${h}</b>. <button class="link sm" onClick=${()=>l({...s,plan:h})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${s.plan} onInput=${i("plan")}></textarea>
        ${c.length>0&&o`<div class="chip-row pad-chips">${c.map($=>o`<button key=${$} class="chip" style="--c:#FF9F0A" onClick=${()=>{f(),l({...s,plan:s.plan?`${s.plan.replace(/[.\s]*$/,"")}. ${$}`:$})}}>＋ ${$}</button>`)}</div>`}
      <//>
      ${n&&o`<button class="btn btn-plain danger block" onClick=${()=>{w($=>{$.events=$.events.filter(r=>r.id!==e.id)}),D("Removed"),t()}}>Delete</button>`}
    </div>`}function Hs({s:e}){let t=E(),n=E(U(new Date,-3)),s=E(U(new Date,14)),l=e.events.filter(c=>!c.outcome&&c.date<t&&c.date>=n),i=e.events.filter(c=>!c.outcome&&c.date===t),d=e.events.filter(c=>!c.outcome&&c.date>t&&c.date<=s).sort((c,h)=>c.date.localeCompare(h.date));if(!l.length&&!i.length&&!d.length)return null;let a=(c,h)=>{f(h==="quit"?20:10),w($=>{$.events=$.events.map(r=>r.id===c.id?{...r,outcome:h}:r)}),D(h==="quit"?`You got through ${c.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return o`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Oe}>See all</button></div>
    <div class="stack">
      ${l.map(c=>o`<div class="card ev-card ask" key=${c.id}>
        <div class="ev-top"><span class="ev-e">${c.emoji}</span><span class="row-main"><b>How did ${c.title} go?</b><small>${we(c.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>a(c,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>a(c,"slip")}>I Slipped</button></div>
      </div>`)}
      ${i.map(c=>o`<button class="card ev-card today tap" key=${c.id} onClick=${()=>nt(c)}>
        <div class="ev-top"><span class="ev-e">${c.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${c.title}</b></span></div>
        ${c.plan?o`<p class="ev-plan"><span>Your plan</span>${c.plan}</p>`:o`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${d.length>0&&o`<div class="card list">${d.map(c=>{let h=Jt(new Date,st(c.date));return o`<${O} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${h===1?"Tomorrow":`in ${h} days`} chevron onClick=${()=>nt(c)} />`})}</div>`}
    </div>
  </section>`}function Se({s:e,picked:t,onPick:n}){let s=t.map(i=>e.plans[i]&&{t:i,p:e.plans[i]}).filter(Boolean)[0],l=[...X].sort((i,d)=>(e.plans[d]?1:0)-(e.plans[i]?1:0));return o`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${l.map(i=>o`<button key=${i} class="chip sm ${t.includes(i)?"on":""} ${e.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{f(),n(i)}}>${e.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?o`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:t.length>0?o`<button class="link sm sos-plan-add" onClick=${()=>Ot(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var We=300,Ye=["Breathe in","Hold","Breathe out"];function Pt(){Y(e=>o`<${Ke} close=${e} />`,{tall:!0})}function Ke({close:e}){let t=B(),[n]=g(Date.now()),s=ce(250),[l,i]=g("ride"),[d,a]=g("breathe"),[c,h]=g(!0),[$,r]=g(t.quits.map(v=>v.id)),[u,b]=g([]),[p,A]=g([]),[F,x]=g(0),q=(s-n)/1e3,S=Math.max(0,We-Math.floor(q)),_=q%14,Q=_<4?0:_<8?1:2,J=H(Q);R(()=>{l==="ride"&&J.current!==Q&&(J.current=Q,f(Q===0?12:6))},[Q]);let[it]=g(()=>{let v=t.quits,W=v.reduce((T,et)=>T+ee(et,P(et)),0),lt=[...Ut].sort(()=>Math.random()-.5).slice(0,4),ct=t.reasons.map(T=>({k:"Your reason",e:"💙",t:T.text})),dt=[{k:"Money saved",e:"💷",t:`${mt(W)} so far. This craving wants to take that back.`}];v.forEach(T=>{let et=P(T)/pe,St=be(et);dt.push({k:`${T.label} free`,e:T.emoji,t:`${Math.floor(et)} days in.${St.next?` ${St.next.label} in ${$e(St.next.days-et)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),lt.forEach(T=>dt.push({k:"Try this now",e:T.e,t:T.t}));let wt=[];for(let T=0;T<Math.max(ct.length,dt.length);T++)ct[T]&&wt.push(ct[T]),dt[T]&&wt.push(dt[T]);return wt}),G=it[Math.floor(q/9)%it.length],[j,N]=g(null);R(()=>{Tt("open").then(N).catch(()=>{})},[]);let[Z,kt]=g(""),[K]=g(()=>ke(t)),z=Ge(),m=v=>{f(15),h(v),x(Math.round(q)),i("log"),v&&Tt("beaten").catch(()=>{})},C=(v,W,lt)=>{f(),W(v.includes(lt)?v.filter(ct=>ct!==lt):[...v,lt])},I=()=>{let v=t.cravings.filter(W=>W.beaten).length+(c?1:0);w(W=>W.cravings.push({id:M(),t:Date.now(),quitIds:$,triggers:u,beaten:c,secs:F})),p.forEach(W=>se(W)),e(),D(c?`Craving beaten. That’s ${v} 🛡️`:p.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(l==="log")return o`
      <${L} title=${c?"Craving beaten":"That’s okay"} right=${o`<button class="link b" onClick=${I}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${c?"🛡️":"🤝"}</div>
          <h2>${c?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${c?`${F<60?"Under a minute":`${Math.round(F/60)} minute${Math.round(F/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${y} header="Which craving?">
          <div class="chip-row">${t.quits.map(v=>o`<button class="chip big ${$.includes(v.id)?"on":""}" style="--c:${v.color}" onClick=${()=>C($,r,v.id)}>${v.emoji} ${v.label}</button>`)}</div>
        <//>
        <${y} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${X.map(v=>o`<button class="chip big ${u.includes(v)?"on":""}" style="--c:#3B9BFF" onClick=${()=>C(u,b,v)}>${v}</button>`)}</div>
        <//>
        ${!c&&o`<${y} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(v=>$.includes(v.id)).map(v=>o`<div class="row" key=${v.id}>
            <span class="row-ic tint-ic" style="--c:${v.color}">${v.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${v.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${ut} on=${p.includes(v.id)} label=${`Restart ${v.label}`} onChange=${()=>C(p,A,v.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${I}>Save</button>
      </div>`;let tt=Math.floor(S/60),rt=he(S%60);return o`
    <${L} title="Craving SOS" left=${o`<button class="link" onClick=${e}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${d==="game"?o`<${FlowGame} onExit=${()=>{f(),a("breathe")}} />`:o`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ye[Q]}</div>
      </div>
      <div class="sos-timer">${S>0?o`<b>${tt}:${rt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:o`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${G.t}>
        <span class="sos-card-e">${G.e}</span>
        <div><div class="sos-card-k">${G.k}</div><div class="sos-card-t">${G.t}</div></div>
      </div>
      <div class="sos-tools">
        <${yt} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>a("game")} />
        ${K&&o`<${yt} ic="💌" c="#FF375F" label="Letter" dot=${!K.openedAt} onClick=${()=>vt(K.id)} />`}
        <${yt} ic="🧭" c="#5E5CE6" label="My plan" on=${Z==="plan"} onClick=${()=>kt(Z==="plan"?"":"plan")} />
        ${z.can&&o`<${yt} ic="🤝" c="#30D158" label=${z.asked?"Asked":z.busy?"Asking…":"Buddies"} on=${!!z.asked} onClick=${z.go} />`}
      </div>
      ${Z==="plan"&&o`<${Se} s=${t} picked=${u} onPick=${v=>b(u.includes(v)?u.filter(W=>W!==v):[...u,v])} />`}
      ${!!z.asked&&o`<${ze} ask=${z} />`}
      <details class="sos-more">
        <summary>Need more help?${k.chevron()}</summary>
        <div class="sos-more-b">
          ${j&&o`<p class="sos-pulse">🌍 ${j.now>0?o`<b>${j.now===1?"Someone else is":`${j.now} others are`}</b> riding one out right now. `:""}${j.beaten>0?o`<b>${j.beaten}</b> craving${j.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&o`<button class="link sm center-link" onClick=${He}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${S===0?"glow":""}" onClick=${()=>m(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>m(!1)}>I Gave In</button>
      </div>
    </div>`}function He(){Y(e=>o`<${_e} close=${e} />`,{tall:!0})}function _e({close:e}){let t=B(),[n,s]=g(""),l=d=>{d=d.trim(),d&&(f(10),w(a=>a.reasons.push({id:M(),text:d})),s(""))},i=new Set(t.reasons.map(d=>d.text));return o`
    <${L} title="My reasons" right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&l(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>l(n)}>Add</button>
      </div>
      ${t.reasons.length>0&&o`<${y} header="Your reasons">
        ${t.reasons.map(d=>o`<div class="row" key=${d.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${d.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>w(a=>{a.reasons=a.reasons.filter(c=>c.id!==d.id)})}>${k.trash()}</button>
        </div>`)}
      <//>`}
      <${y} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${Vt.filter(d=>!i.has(d)).map(d=>o`<button class="row tap" key=${d} onClick=${()=>l(d)}>
          <span class="row-main"><span class="row-title">${d}</span></span>
          <span class="add-pill">${k.plus()}</span>
        </button>`)}
      <//>
    </div>`}function yt({ic:e,c:t,label:n,on:s,dot:l,onClick:i}){return o`<button class="sos-tool ${s?"on":""}" style=${`--c:${t}`} aria-pressed=${s?"true":void 0} onClick=${()=>{f(),i()}}>
    <span class="sos-tool-ic" aria-hidden="true">${e}${l&&o`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function Ge(){let e=fe(),[t,n]=g(0),[s,l]=g(0),[i,d]=g([]),[a,c]=g(!1),h=H(0);R(()=>{if(!t)return;let r=async()=>{try{let p=(await re()).items.filter(A=>A.kind==="cheer"&&A.at>=t-2e3).reverse();p.length>h.current&&f([12,40,12]),h.current=p.length,d(p)}catch{}};r();let u=setInterval(r,6e3);return()=>clearInterval(u)},[t]);let $=async()=>{if(!(a||t)){c(!0),f(12);try{let r=await le();l(r.sent),n(r.at||Date.now())}catch(r){D(r.message)}c(!1)}};return{can:e.loaded&&e.buddies.length>0,asked:t,sent:s,cheers:i,busy:a,go:$}}function ze({ask:e}){let{sent:t,cheers:n}=e;return o`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${k.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&o`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&o`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let l=Ct.find(i=>i.kind===s.data?.kind)||Ct[0];return o`<div class="sos-cheer" key=${s.id}>
        <${me} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${l.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${l.e}</span>
      </div>`})}</div>`}
  </div>`}var _t=()=>import("./c-O6O7R475.js").then(e=>e.openCravingMode()).catch(()=>D("Couldn’t open craving mode. Check your connection.")),Wt=80,Ue=20,De=1500,Yt=[{id:"blue",name:"Blue",a:"#5AC8FA",b:"#3B9BFF",c:"#1F4FD8"},{id:"mint",name:"Mint",a:"#7CF2C8",b:"#30D158",c:"#0E8A5F"},{id:"sunset",name:"Sunset",a:"#FFD27A",b:"#FF9F0A",c:"#E0533D"},{id:"violet",name:"Violet",a:"#D7B2FF",b:"#A26BFF",c:"#5B33D6"},{id:"rose",name:"Rose",a:"#FFB3C7",b:"#FF6B95",c:"#C23A6B"},{id:"moon",name:"Moon",a:"#F2F5FA",b:"#AEB8CC",c:"#5D6880"}],Kt=[{id:"night",name:"Night",top:"#0d1a33",bottom:"#04060b"},{id:"ocean",name:"Ocean",top:"#06303f",bottom:"#03080d"},{id:"forest",name:"Forest",top:"#0b2a1c",bottom:"#030805"},{id:"plum",name:"Plum",top:"#2a1238",bottom:"#07040b"},{id:"ember",name:"Ember",top:"#36170c",bottom:"#0a0504"},{id:"graphite",name:"Graphite",top:"#1c1f26",bottom:"#050506"}],Ve=e=>Yt.find(t=>t.id===e)||Yt[0],Qe=e=>Kt.find(t=>t.id===e)||Kt[0],Xe=["❤️","👍","😂","🙌","🔥","🤔"];function pt({look:e,size:t=72,thinking:n=!1,alive:s=!1}){let l=Ve(e);return o`<span class="bot-av ${n?"thinking":""} ${s?"alive":""}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${t}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`}var V=864e5;function Je(e,t,n){let s=t.history(e).filter(a=>a.end);if(!s.length)return[];let l=["Their last workouts (newest first, working sets as kg × reps):"];for(let a of s.slice(0,3)){let c=Math.floor((n-new Date(a.end).getTime())/V),h=a.ex.slice(0,8).map($=>{let r=t.exById($.x,e),u=$.sets.filter(b=>b.d&&!b.w);return u.length?`${r.n} ${u.slice(0,5).map(b=>t.setText(b,r.t)).join(", ")}`:""}).filter(Boolean);h.length&&l.push(`- ${a.name||"Workout"}, ${c===0?"today":c===1?"yesterday":`${c} days ago`}: ${h.join("; ")}`)}let i={};for(let a of s.slice(0,30))for(let c of a.ex)i[c.x]=(i[c.x]||0)+1;let d=Object.entries(i).sort((a,c)=>c[1]-a[1]).slice(0,6).map(([a])=>{let c=t.bestSet(e,a),h=t.exById(a,e);return c?`${h.n} ${t.setText(c.set,h.t)}`:""}).filter(Boolean);return d.length&&l.push(`Best sets ever: ${d.join("; ")}`),l.length>1?l:[]}function Ze(e,t=Date.now(),n=null){let s=[],l=Dt(e.profile);l&&s.push(`Age: ${l}`);for(let r of e.quits){let u=Math.floor(P(r,t)/V),b=Math.floor(oe(r,t)/V),p=ne(r,t);s.push(`Quitting ${r.label}: ${u} days free now (best run ${b} days, ${r.resets?.length||0} restarts)${p>=1?`, about ${mt(p,0)} saved`:""}`)}e.quits.length||s.push("Not quitting anything in Renuvia (here for fitness and habits).");let i=e.cravings.filter(r=>t-r.t<7*V);if(i.length){let r={};i.forEach(b=>(b.triggers||[]).forEach(p=>{r[p]=(r[p]||0)+1}));let u=Object.entries(r).sort((b,p)=>p[1]-b[1]).slice(0,3).map(([b])=>b);s.push(`Cravings in the last 7 days: ${i.length}, ${i.filter(b=>b.beaten).length} beaten${u.length?`; common triggers: ${u.join(", ")}`:""}`)}let a=[...Array(7)].map((r,u)=>E(new Date(t-u*V))).map(r=>e.checkins[r]).filter(r=>r?.mood);if(a.length){let r=a.map(b=>Qt[b.mood-1]?.l).filter(Boolean),u=a.map(b=>b.sleep).filter(Boolean);s.push(`Check-ins in the last 7 days: ${a.length}; moods (newest first): ${r.join(", ")}${u.length?`; average sleep ${(u.reduce((b,p)=>b+p,0)/u.length).toFixed(1)} out of 5`:""}`),e.checkins[E(new Date(t))]?.mood||s.push("Hasn’t checked in today yet.")}let c=(e.fitness?.workouts||[]).filter(r=>r.end&&t-new Date(r.end).getTime()<28*V);if(c.length){let r=c.reduce((b,p)=>new Date(b.end)>new Date(p.end)?b:p),u=Math.floor((t-new Date(r.end).getTime())/V);s.push(`Workouts in the last 4 weeks: ${c.length}; last one "${r.name||"Workout"}" ${u===0?"today":u===1?"yesterday":`${u} days ago`}`)}else e.fitness?.workouts?.length&&s.push("No workouts logged in the last 4 weeks.");n&&s.push(...Je(e,n,t)),e.fitness?.routines?.length&&s.push(`Saved routines: ${e.fitness.routines.slice(0,10).map(r=>r.name).join(", ")}`);let h=(e.goals||[]).filter(r=>!ae(r,e)).slice(0,5);h.length&&s.push(`Goals: ${h.map(r=>r.name).join("; ")}`),e.reasons?.length&&s.push(`Their reasons for quitting: ${e.reasons.slice(0,5).map(r=>typeof r=="string"?r:r.text).filter(Boolean).join("; ")}`);let $=(e.events||[]).filter(r=>!r.outcome&&r.date>=E(new Date(t))).slice(0,2);return $.length&&s.push(`Tough days coming up: ${$.map(r=>`${r.title} on ${Zt(r.date,{day:"numeric",month:"short"})}`).join("; ")}`),s.join(`
`).slice(0,4500)}var ts=()=>!!Ft()?.user?.isAdmin,ot=!1;async function es(e,t){let n=e.trim().slice(0,De);if(!n||ot)return;ot=!0,t({thinking:!0,error:""});let s=M();w(l=>{l.bot.chat.push({id:s,role:"me",text:n,t:Date.now()}),l.bot.chat=l.bot.chat.slice(-Wt)}),await Gt(s,t)}var ss=14,Ce=6,ns=12;function os(e,t,n){let s=e.findIndex(a=>a.id===n),l=t?.upto?e.findIndex(a=>a.id===t.upto)+1:0,i=e.slice(Math.max(0,l),s+1).filter(a=>!a.failed||a.id===n).slice(-Ue),d=i.length>=ss?i[i.length-Ce]:null;return{list:i,roll:d,rollUpto:d?i[i.length-Ce-1].id:null}}async function Gt(e,t,n=!1){let s=B(),{list:l,roll:i,rollUpto:d}=os(s.bot.chat,s.bot.summary,e),a=(s.bot.memory||[]).filter(r=>r.auto),c=s.bot.learn!==!1&&(s.bot.memory||[]).length>=ns&&a.length>=4&&!(Date.now()-(s.bot.tidyAt||0)<V),h="",$=new AbortController;at={id:e,ctrl:$};try{let r=null,u=null,b=!1;if(await ie("/bot/stream",{reqId:e,messages:l.map(p=>({role:p.role,text:p.text})),context:s.bot.useData?Ze(s,Date.now(),await zt().catch(()=>null)):"",botName:s.bot.name,library:await is(),style:s.bot.style,focus:s.bot.focus||[],memory:(s.bot.memory||[]).map(p=>p.text),learn:s.bot.learn!==!1,summary:s.bot.summary?.text||"",...i?{rollBefore:i.text.slice(0,80)}:{},...c?{tidy:a.map(p=>p.text)}:{}},p=>{p.t==="d"?(h+=p.x,t({live:h})):p.t==="reset"?(h="",t({live:h})):p.t==="done"?r=p:p.t==="error"&&(u=new Error(p.error))},$.signal).catch(p=>{if(p.stopped||!p.offline||n||!navigator.onLine)throw p;b=!0}),!r&&!u&&!n&&(b||h))return t({live:""}),await new Promise(p=>setTimeout(p,1500)),await Gt(e,t,!0);if(!r)throw u||new Error(`${s.bot.name} couldn’t answer that. Try again.`);w(p=>{let A=p.bot.chat.find(x=>x.id===e);A&&(delete A.failed,r.reaction&&(A.react=r.reaction)),r.summary&&d&&(p.bot.summary={text:r.summary,upto:d}),c&&(p.bot.tidyAt=Date.now()),r.tidy?.length&&p.bot.learn!==!1&&(p.bot.memory=[...(p.bot.memory||[]).filter(x=>!x.auto),...r.tidy.map(x=>({id:M(),text:x,auto:!0}))]);let F=p.bot.learn===!1?[]:(r.remember||[]).map(x=>({id:M(),text:x,auto:!0}));if(F.length){let x=[...p.bot.memory||[],...F];for(;x.length>12;){let q=x.findIndex(S=>S.auto&&!F.includes(S));x.splice(q>=0?q:0,1)}p.bot.memory=x}p.bot.chat.push({id:M(),rid:e,role:"bot",text:r.reply,t:Date.now(),...r.help&&r.help!=="none"?{help:r.help}:{},...r.suggestions?.length?{sug:r.suggestions}:{},...r.actions?.length?{acts:r.actions}:{},...F.length?{learned:F.map(x=>({id:x.id,text:x.text}))}:{}}),p.bot.chat=p.bot.chat.slice(-Wt)}),r.reaction&&f(10),t({thinking:!1,live:"",error:"",left:r.left})}catch(r){if(r.stopped){w(u=>{let b=u.bot.chat.find(p=>p.id===e);b&&delete b.failed,h.trim()&&u.bot.chat.push({id:M(),rid:e,role:"bot",text:h.trim(),t:Date.now(),stopped:!0}),u.bot.chat=u.bot.chat.slice(-Wt)}),t({thinking:!1,live:"",error:""});return}r.data?.tooYoung&&w(u=>{u.bot.blocked=!0}),w(u=>{let b=u.bot.chat.find(p=>p.id===e);b&&(b.failed=!0)}),t({thinking:!1,live:"",error:r.message})}finally{ot=!1,at?.id===e&&(at=null)}}var at=null;function as(){at&&(f(10),Et("POST","/bot/stop",{reqId:at.id}).catch(()=>{}),at.ctrl.abort())}var xe="",zt=()=>import("./c-7DCZTMZ4.js"),Fe=e=>import("./c-2MRD76VF.js").then(t=>t.startWorkout(e)),is=async()=>xe||(xe=(await zt()).EXERCISES.map(e=>`${e.id}: ${e.n}`).join(`
`)),Ee=(e,t,n={})=>w(s=>{let l=s.bot.chat.find(i=>i.id===e)?.acts?.[t];l&&Object.assign(l,{done:!0},n)}),Te=(e,t)=>e.fitness.routines.find(n=>n.name.trim().toLowerCase()===String(t).trim().toLowerCase()),Ae={craving_mode:{icon:()=>k.lifebuoy(),c:"#FF9F0A",label:"Ride it out"},breathe:{icon:()=>o`<${us} />`,c:"#5AC8FA",label:"Start breathing"},log_craving:{icon:()=>k.shield(),c:"#30D158",label:"Log craving beaten",done:"Logged"},check_in:{icon:()=>k.checkin(),c:"#A26BFF",label:"Check in now"},start_routine:{icon:()=>k.dumbbell(),c:"#30D158",label:"Start workout"},plan_ahead:{icon:()=>k.calendar(),c:"#5E5CE6",label:"Plan for it"}};function rs(e,t,n,s){if(f(10),n.type==="craving_mode")_t();else if(n.type==="breathe")Pt();else if(n.type==="check_in")location.hash="#checkin";else if(n.type==="start_routine"){let l=Te(e,n.name);l?Fe(l):D("That routine isn’t saved any more")}else if(n.type==="plan_ahead")nt({title:n.name,emoji:"📅",date:n.date&&n.date>=E()?n.date:E(U(new Date,1)),trigger:"",plan:n.note||""});else if(n.type==="log_craving"){let l=e.cravings.filter(i=>i.beaten).length+1;w(i=>i.cravings.push({id:M(),t:Date.now(),quitIds:i.quits.map(d=>d.id),triggers:[],beaten:!0,secs:0})),Ee(t.id,s),D(`Craving beaten. That’s ${l} 🛡️`)}}function ls({s:e,m:t}){let n=(t.acts||[]).map((i,d)=>({a:i,i:d})),s=n.filter(({a:i})=>i.type!=="save_routine"&&Ae[i.type]&&(i.type!=="start_routine"||Te(e,i.name))),l=n.filter(({a:i})=>i.type==="save_routine"&&i.exercises?.length);return!s.length&&!l.length?null:o`
    ${l.map(({a:i,i:d})=>o`<${ds} key=${d} s=${e} m=${t} a=${i} i=${d} />`)}
    ${s.length>0&&o`<div class="bot-btns">${s.map(({a:i,i:d})=>{let a=Ae[i.type];return o`<button key=${d} class="bot-btn ${i.done?"done":""}" style=${`--c:${a.c}`} disabled=${i.done} onClick=${()=>rs(e,t,i,d)}>
        <span class="bb-ic">${i.done?k.check():a.icon()}</span>${i.done?a.done||"Done":i.label||a.label}</button>`})}</div>`}`}var cs=e=>String(e||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2");function ds({s:e,m:t,a:n,i:s}){let[l,i]=g(null);R(()=>{zt().then(i).catch(()=>{})},[]);let d=r=>l?l.exById(r,e).n:"…",a=n.rid&&e.fitness.routines.find(r=>r.id===n.rid),c=n.exercises.reduce((r,u)=>r+u.sets,0),h=()=>a||{name:n.name,ex:n.exercises.map(r=>({x:r.id,sets:r.sets,reps:r.reps}))},$=()=>{f(15);let r=M();w(u=>{u.fitness.routines.push({id:r,name:n.name,ex:n.exercises.map(b=>({x:b.id,sets:b.sets,reps:b.reps}))})}),Ee(t.id,s,{rid:r}),D("Saved to your routines in Fitness")};return o`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${k.dumbbell()}</span>
      <div><b>${n.name}</b><small>${n.exercises.length} ${n.exercises.length===1?"exercise":"exercises"} · ${c} sets</small></div></div>
    <ol class="bwo-list">${n.exercises.map((r,u)=>o`<li key=${u}><span class="bwo-n">${u+1}</span><span class="bwo-name">${d(r.id)}</span><span class="bwo-sets">${r.sets} × ${cs(r.reps)||"—"}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${a?o`<span class="bwo-saved">${k.check()} Saved</span>`:o`<button class="bwo-save" onClick=${$}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!e.fitness.active} onClick=${()=>{f(12),Fe(h())}}>Start now</button>
    </div>
  </div>`}var us=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`,qt=e=>`tel:${e.replace(/\s/g,"")}`;function ps({kind:e}){return e==="crisis"?o`<div class="bot-help crisis" role="note">
      <b>${k.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${qt("116 123")}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`:e==="support"?o`<div class="bot-help" role="note">
      <b>${k.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${qt("0300 123 6600")}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${qt("116 123")}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`:o`<div class="bot-help soft" role="note">
    <b>${k.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`}var jt=e=>e.split(/\*\*(.+?)\*\*/g).map((t,n)=>n%2?o`<b>${t}</b>`:t);function Ie({text:e}){let t=[],n=null;for(let s of String(e).split(`
`)){let l=s.trim(),i=l.match(/^[-•*]\s+(.+)/),d=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(i||d){let a=i?"ul":"ol";(!n||n.type!==a)&&(n={type:a,items:[]},t.push(n)),n.items.push(i?i[1]:d[2])}else n=null,l&&t.push({type:"p",text:l})}return t.map(s=>s.type==="p"?o`<p>${jt(s.text)}</p>`:s.type==="ul"?o`<ul class="rt-ul">${s.items.map(l=>o`<li><i class="rt-dot"></i><span>${jt(l)}</span></li>`)}</ul>`:o`<ol class="rt-ol">${s.items.map((l,i)=>o`<li><span class="rt-n">${i+1}</span><span>${jt(l)}</span></li>`)}</ol>`)}function hs({s:e,m:t,onRetry:n,look:s,last:l,editable:i,onEdit:d}){let[a,c]=g(!1),h=H(null);R(()=>{if(!a)return;let r=u=>{h.current?.contains(u.target)||c(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[a]);let $=r=>{f(8),w(u=>{let b=u.bot.chat.find(p=>p.id===t.id);b&&(b.react=b.react===r?void 0:r)}),c(!1)};return t.role==="me"?o`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${t.failed?"failed":""} ${t.react?"reacted":""}">${t.text}
          ${t.react&&o`<span class="bot-react" aria-label=${`Reaction ${t.react}`}>${t.react}</span>`}
        </div>
        ${t.failed&&o`<button class="bot-retry" onClick=${()=>n(t.id)}>${k.refresh()} Not sent. Tap to try again</button>`}
        ${i&&!t.failed&&o`<button class="bot-edit" onClick=${()=>d(t)}><${gs} /> Edit</button>`}
      </div>
    </div>`:o`<div class="bot-msg bot">
    <${pt} look=${s} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now()-(t.t||0)<4e3?"fresh":""}`}><${Ie} text=${t.text} />${t.stopped&&o`<span class="bot-stopped">Stopped</span>`}</div>
      ${t.help&&o`<${ps} kind=${t.help} />`}
      ${t.acts?.length>0&&o`<${ls} s=${e} m=${t} />`}
      ${(t.learned||[]).filter(r=>(e.bot.memory||[]).some(u=>u.id===r.id)).map(r=>o`<div class="bot-learned" key=${r.id}>
        <span>${k.check()} Remembered: ${r.text}</span>
        <button class="link sm" onClick=${()=>{f(),w(u=>{u.bot.memory=(u.bot.memory||[]).filter(b=>b.id!==r.id)}),D("Forgotten")}}>Forget</button></div>`)}
      <div class="bot-acts" ref=${h}>
        ${t.react&&!a&&o`<button class="bot-mine" onClick=${()=>c(!0)} aria-label=${`Your reaction ${t.react}. Change it`}>${t.react}</button>`}
        ${a?o`<div class="bot-pick" role="group" aria-label="React">${Xe.map(r=>o`<button class=${t.react===r?"on":""} onClick=${()=>$(r)} aria-label=${`React ${r}`}>${r}</button>`)}</div>`:!t.react&&o`<button class="bot-react-btn" onClick=${()=>c(!0)} aria-label="Add a reaction"><${ys} /> React</button>`}
        ${!a&&t.rid&&(l||t.vote)&&o`<${bs} m=${t} />`}
        ${!a&&o`<button class="bot-copy" aria-label="Copy reply" onClick=${()=>ms(t.text)}><${fs} /></button>`}
      </div>
      ${t.vote===-1&&!t.why&&o`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${$s.map(([r,u])=>o`<button key=${r} onClick=${()=>Ht(t,-1,r)}>${u}</button>`)}</div>`}
    </div>
  </div>`}var $s=[["unhelpful","Not helpful"],["wrong","Wrong"],["long","Too long"],["style","Not my style"]];function Ht(e,t,n){f(8);let s=n?t:e.vote===t?0:t;w(l=>{let i=l.bot.chat.find(d=>d.id===e.id);i&&(i.vote=s||void 0,i.why=n||void 0)}),n?D("Thanks. That helps Renu get better"):s===-1&&requestAnimationFrame(()=>document.querySelector(".bot-end")?.scrollIntoView({block:"end",behavior:"smooth"})),Et("POST","/bot/feedback",{reqId:e.rid,vote:s,...n?{reason:n}:{}}).catch(()=>{})}function bs({m:e}){let t=n=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${n?"transform:rotate(180deg)":""}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;return o`<span class="bot-vote">
    <button class=${e.vote===1?"on":""} aria-pressed=${e.vote===1} aria-label="Good reply" onClick=${()=>Ht(e,1)}>${t(!1)}</button>
    <button class=${e.vote===-1?"on":""} aria-pressed=${e.vote===-1} aria-label="Not a good reply" onClick=${()=>Ht(e,-1)}>${t(!0)}</button>
  </span>`}async function ms(e){let t=String(e).replace(/\*\*(.+?)\*\*/g,"$1"),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{let s=Object.assign(document.createElement("textarea"),{value:t,readOnly:!0});s.style.cssText="position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.appendChild(s),s.select(),s.setSelectionRange(0,t.length);try{n=document.execCommand("copy")}catch{n=!1}s.remove()}n?(f(8),D("Copied")):D("Couldn’t copy on this phone")}var fs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`,gs=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,vs=()=>o`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`,ys=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`,ks=()=>o`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,Nt={tone:2,length:2,energy:2,push:2},ws=[{k:"tone",a:"Gentle",b:"Direct"},{k:"length",a:"Short",b:"Detailed"},{k:"energy",a:"Calm",b:"Upbeat"},{k:"push",a:"Supportive",b:"Challenging"}],Ss=[{id:"coach",l:"Coach",style:{tone:3,length:2,energy:3,push:3}},{id:"friend",l:"Friend",style:{tone:1,length:1,energy:3,push:1}},{id:"calm",l:"Calm guide",style:{tone:0,length:2,energy:0,push:0}},{id:"straight",l:"Straight talker",style:{tone:4,length:0,energy:2,push:3}}],Cs=[{id:"quitting",l:"Quitting"},{id:"fitness",l:"Fitness"},{id:"sleep",l:"Sleep"},{id:"mood",l:"Mood"},{id:"money",l:"Money"}];function xs(e){let t=e.tone>=3?"Breathe. Ten slow breaths, right now.":e.tone<=1?"No pressure. Maybe try a few slow breaths and see how you feel?":"Let’s ride this out. Try ten slow breaths.",n=e.length>=3?" Cravings usually peak within a few minutes, so slowing down gives this one time to pass.":"",s=e.push>=3?" Then a five-minute walk.":e.push<=1?" I’m here if it gets hard.":"",l=e.energy>=3?" You’ve got this!":e.energy<=1?"":" You can do this.";return e.length===0?t:`${t}${n}${s}${l}`}function As({s:e}){let[t,n]=g(""),s=e.bot,l={...Nt,...s.style||{}},i=a=>{f(6),w(c=>Object.assign(c.bot,a))},d=()=>{let a=t.trim().slice(0,120);a&&(f(10),w(c=>{c.bot.memory=[...c.bot.memory||[],{id:M(),text:a}].slice(-12)}),n(""))};return o`<div class="bot-personality">
      <${y} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${Ss.map(a=>o`<button key=${a.id} class="chip big ${s.preset===a.id?"on":""}" style="--c:#3B9BFF"
          onClick=${()=>i({preset:s.preset===a.id?"":a.id,style:s.preset===a.id?{...Nt}:{...a.style}})}>${a.l}</button>`)}</div>
      </${y}>

      <${y} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${ws.map(a=>{let c=l[a.k];return o`<div class="coach-slider" key=${a.k}>
            <div class="coach-ends"><span class=${c<2?"on":""}>${a.a}</span><span class=${c>2?"on":""}>${a.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${c} aria-label=${`${a.a} to ${a.b}`} style=${`--c:#3B9BFF;--p:${c*25}%`}
              onInput=${h=>{let $=+h.target.value;$!==c&&(f(4),w(r=>{r.bot.style={...Nt,...r.bot.style,[a.k]:$},r.bot.preset=""}))}} />
          </div>`})}
          <div class="coach-example"><${pt} look=${s.look} size=${26} /><p>${xs(l)}</p></div>
        </div>
      </${y}>

      <${y} header="Focus on" footer=${`${s.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${Cs.map(a=>{let c=(s.focus||[]).includes(a.id);return o`<button key=${a.id} class="chip big ${c?"on":""}" style="--c:#30D158"
          onClick=${()=>{f(),w(h=>{let $=h.bot.focus||[];h.bot.focus=c?$.filter(r=>r!==a.id):[...$,a.id]})}}>${a.l}</button>`})}</div>
      </${y}>

      <${y} header=${`Things ${s.name} remembers`} footer=${`${s.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(s.memory||[]).map(a=>o`<div class="row coach-mem" key=${a.id}><span class="row-main"><span class="row-title">${a.text}</span>${a.auto&&o`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${a.text}”`} onClick=${()=>{f(),w(c=>{c.bot.memory=(c.bot.memory||[]).filter(h=>h.id!==a.id)})}}>${k.trash()}</button></div>`)}
        ${(s.memory||[]).length<12&&o`<form class="row coach-add" onSubmit=${a=>{a.preventDefault(),d()}}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${t} onInput=${a=>n(a.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!t.trim()}>Add</button></form>`}
        <${O} icon=${k.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${s.name} saves useful things you tell it`}><${ut} on=${s.learn!==!1} onChange=${a=>i({learn:a})} label="Learn from our chats" /></${O}>
      </${y}>
      <${y} header="Look">
        <div class="bot-looks">${Yt.map(a=>o`<button class="bot-look ${s.look===a.id?"on":""}" onClick=${()=>i({look:a.id})} aria-pressed=${s.look===a.id}>
          <${pt} look=${a.id} size=${48} /><small>${a.name}</small></button>`)}</div>
      </${y}>
      <${y} header="Background">
        <div class="bot-looks">${Kt.map(a=>o`<button class="bot-bgopt ${s.bg===a.id?"on":""}" onClick=${()=>i({bg:a.id})} aria-pressed=${s.bg===a.id}>
          <span style=${`background:linear-gradient(${a.top}, ${a.bottom})`}></span><small>${a.name}</small></button>`)}</div>
      </${y}>

      <${y} header="Personal" footer=${`${s.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${O} icon=${k.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${ut} on=${s.useData} onChange=${a=>i({useData:a})} label="Use my Renuvia data" /></${O}>
      </${y}>
      <${y}>
        <${O} icon=${k.trash()} danger title="Clear chat" onClick=${()=>ft({title:"Clear chat?",text:`This deletes your messages with ${s.name} on all your devices.`,confirm:"Clear Chat",onConfirm:()=>{w(a=>{a.bot.chat=[],delete a.bot.summary}),D("Chat cleared")}})} />
      </${y}>
    </div>`}var Ds=e=>{let t=Qe(e);return`background:radial-gradient(120% 70% at 50% 0%, ${t.top}, ${t.bottom} 75%)`};function Fs(){let[e,t]=g(!0);return R(()=>{let n=0,s=()=>{n=0,t(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-140)},l=()=>{n||(n=requestAnimationFrame(s))};window.addEventListener("scroll",l,{passive:!0});let i=setTimeout(l,120);return window.addEventListener("resize",l),()=>{clearTimeout(i),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),n&&cancelAnimationFrame(n)}},[]),e}function Es(){let[e,t]=g(0);return R(()=>{let n=window.visualViewport;if(!n)return;let s=()=>t(Math.max(0,Math.round(window.innerHeight-n.height-n.offsetTop)));return n.addEventListener("resize",s),n.addEventListener("scroll",s),()=>{n.removeEventListener("resize",s),n.removeEventListener("scroll",s)}},[]),R(()=>(document.documentElement.classList.toggle("kb-open",e>80),()=>document.documentElement.classList.remove("kb-open")),[e>80]),e>80?e:0}var Ts=e=>e?"Thinking…":navigator.onLine?"":"Offline";function Is(e){let t=String(e).toLowerCase().replace(/[’']/g,"");return/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)?()=>{location.hash="#checkin"}:/^(start|open)\s+craving mode$/.test(t)?()=>_t():/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)?()=>Pt():/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)?()=>{location.hash="#fitness"}:null}var Ms=[{open:()=>_t(),t:"I’m craving",sub:"Ride it out together",icon:()=>k.lifebuoy(),c:"#FF9F0A"},{q:"Plan a workout for me",t:"Plan a workout",sub:"Fits your routines",icon:()=>k.dumbbell(),c:"#30D158"},{q:"How am I doing?",t:"How am I doing?",sub:"A look at your week",icon:()=>k.progress(),c:"#3B9BFF"},{q:"Tips for sleeping better",t:"Sleep better",sub:"Simple tips tonight",icon:()=>o`<${ks} />`,c:"#A26BFF"}];function Bs({s:e,name:t,onAsk:n}){let s=Ft()?.user?.firstName,l=[...e.quits].sort((h,$)=>P($)-P(h))[0],i=l?Math.floor(P(l)/V):null,d=!!e.checkins[E()]?.mood,a=xt(new Date).getTime(),c=(e.fitness?.workouts||[]).filter(h=>h.end&&new Date(h.end).getTime()>=a).length;return o`<div class="bot-welcome">
    <h2>Hi${s?` ${s}`:""}</h2>
    <p>I’m ${t}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${l&&o`<div><b>${i}</b><small>${i===1?"day":"days"} ${l.label} free</small></div>`}
      <div><b class=${d?"ok":""}>${d?"Done":"Not yet"}</b><small>Check-in today</small></div>
      <div><b>${c}</b><small>${c===1?"workout":"workouts"} this week</small></div>
    </div>
    <div class="bot-starts">${Ms.map(h=>o`<button class="bot-start" style=${`--c:${h.c}`} onClick=${()=>h.open?h.open():n(h.q)}>
      <span class="bs-ic">${h.icon()}</span><b>${h.t}</b><small>${h.sub}</small></button>`)}</div>
  </div>`}function hn({s:e}){let t=e.bot,[n,s]=g({thinking:ot,error:"",left:null}),[l,i]=g(""),d=Es(),[a,c]=g("chat"),h=H(null),$=H(null),r=Dt(e.profile),u=!ts(),b=u||t.blocked||r!=null&&r<18,p=t.chat.length,A=m=>s(C=>({...C,...m})),F=H(!0);ht(()=>{p&&F.current?requestAnimationFrame(()=>h.current?.scrollIntoView({block:"end"})):p&&h.current?.scrollIntoView({block:"end",behavior:"smooth"}),F.current=!1},[p,n.thinking]),ht(()=>{n.live&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-220&&h.current?.scrollIntoView({block:"end"})},[n.live]),ht(()=>{p&&h.current?.scrollIntoView({block:"end"});let m=$.current;if(!m||document.activeElement!==m)return;let C=()=>{if(document.activeElement===m){let rt=m.selectionStart,v=m.selectionEnd;m.setSelectionRange(rt,v)}},I=requestAnimationFrame(C),tt=setTimeout(C,320);return()=>{cancelAnimationFrame(I),clearTimeout(tt)}},[d]);let x=m=>es(m,A),q=m=>{let C=Is(m);C?(f(10),C()):x(m)},S=()=>{if(n.thinking||!l.trim())return;let m=l;i(""),$.current&&($.current.style.height=""),x(m)},_=m=>{f(8),w(C=>{let I=C.bot.chat.findIndex(tt=>tt.id===m.id);I>=0&&C.bot.chat.splice(I)}),i(m.text),requestAnimationFrame(()=>{let C=$.current;C&&(C.focus(),C.style.height="",C.style.height=Math.min(120,C.scrollHeight)+"px",C.setSelectionRange(C.value.length,C.value.length))})},Q=m=>{ot||(A({thinking:!0,error:""}),ot=!0,Gt(m,A))},J=Ts(n.thinking),it=Fs(),G=t.chat[t.chat.length-1],j=!n.thinking&&!b&&t.agreedAt&&G?.role==="bot"&&G.sug?.length?G.sug:[],N=!b&&!!t.agreedAt,Z=m=>{m!==a&&(f(),c(m),window.scrollTo(0,0))},kt=o`<header class="bot-head">
    <span class="bot-aura float ${n.thinking?"busy":""}" role=${N?"button":void 0} tabindex=${N?0:void 0} aria-label=${N?`${t.name}: personality`:void 0} onClick=${()=>N&&Z("personality")}><${pt} look=${t.look} size=${64} thinking=${n.thinking} alive /></span>
    <div class="bot-who island ${n.thinking?"busy":""} ${N?"tappable":""}" key=${J} role=${N?"button":void 0} tabindex=${N?0:void 0} onClick=${()=>N&&Z("personality")}>
      <div class="bot-name">${t.name}</div>
      ${J&&o`<div class="bot-status ${n.thinking?"busy":J==="Offline"?"off":""}" role="status"><i class="island-dot" aria-hidden="true"></i>${J}</div>`}
    </div>
    ${N&&o`<div class="bot-pages" role="tablist" aria-label=${`${t.name} pages`}>
      ${[["chat","Chat"],["personality","Personality"]].map(([m,C])=>o`<button key=${m} role="tab" aria-selected=${a===m} class=${a===m?"on":""} onClick=${()=>Z(m)}>${C}</button>`)}
    </div>`}
  </header>`,K;if(u)K=o`<div class="bot-intro bot-soon"><h2>${t.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;else if(b)K=o`<div class="bot-intro"><h2>${t.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;else if(t.agreedAt)if(a==="personality")K=o`<${As} s=${e} />`;else{let m=t.chat[t.chat.length-1]?.id,C=[...t.chat].reverse().find(I=>I.role==="me")?.id;K=o`<div class="bot-chat">
      ${!p&&o`<${Bs} s=${e} name=${t.name} onAsk=${x} />`}
      ${t.chat.map(I=>o`<${hs} key=${I.id} s=${e} m=${I} look=${t.look} onRetry=${Q} last=${I.id===m&&!n.thinking}
        editable=${I.id===C&&!n.thinking} onEdit=${_} />`)}
      ${n.thinking&&o`<div class="bot-msg bot"><${pt} look=${t.look} size=${30} thinking /><div class="bot-col">${n.live?o`<div class="bot-text live" aria-live="polite"><${Ie} text=${n.live} /></div>`:o`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${n.error&&o`<p class="bot-err">${n.error}</p>`}
      ${n.left!=null&&n.left<=10&&o`<p class="bot-note">${n.left} ${n.left===1?"message":"messages"} left today</p>`}
      <div ref=${h} class="bot-end ${j.length?"with-sugs":""}"></div>
    </div>`}else{let m=(C,I,tt,rt)=>o`<div class="bot-point"><span class="bp-ic" style=${`--c:${I}`}>${C}</span><div><b>${tt}</b><small>${rt}</small></div></div>`;K=o`<div class="bot-intro">
      <h2>Meet ${t.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${t.name} knows your Renuvia progress, so answers fit you.</p>
      ${m(k.shield(),"#30D158","A coach, not a doctor","For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.")}
      ${m(k.check(),"#3B9BFF","Honest when unsure",`If ${t.name} isn’t certain, it says so and points you to the right people.`)}
      ${m(k.lock(),"#A26BFF","Private","Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.")}
      <button class="btn btn-primary block big" onClick=${()=>{f(10),w(C=>{C.bot.agreedAt=Date.now()})}}>Start Chatting</button>
    </div>`}let z=!b&&!!t.agreedAt&&a==="chat";return o`<div class=${`bot-page ${n.thinking?"thinking":""}`}>
    <div class="bot-bg" style=${Ds(t.bg)} aria-hidden="true"></div>
    ${kt}
    ${K}
    ${z&&o`<form class=${`bot-compose ${n.thinking?"thinking":""}`} style=${d?`bottom:${d}px`:""} onSubmit=${m=>{m.preventDefault(),S()}}>
      ${j.length>0&&o`<div class=${`bot-sugs dock ${it?"":"away"}`} key=${G.id} aria-hidden=${!it}>${j.map(m=>o`<button type="button" class="bot-sug" onClick=${()=>q(m)}>${m}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${$} rows="1" maxlength=${De} placeholder=${`Talk to ${t.name}`} value=${l} aria-label=${`Talk to ${t.name}`}
          onInput=${m=>{i(m.target.value),m.target.style.height="",m.target.style.height=Math.min(120,m.target.scrollHeight)+"px"}}
          onKeyDown=${m=>{m.key==="Enter"&&!m.shiftKey&&!("ontouchstart"in window)&&(m.preventDefault(),S())}}></textarea>
        ${n.thinking?o`<button class="bot-send stop" type="button" onClick=${as} aria-label="Stop">${vs()}</button>`:o`<button class="bot-send" type="submit" disabled=${!l.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`}export{ge as a,qs as b,js as c,Oe as d,Hs as e,Pt as f,He as g,pt as h,Ze as i,ts as j,Ds as k,hn as l};
