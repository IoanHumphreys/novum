/* novum-v103 */
import{c as Dt,e as It}from"./c-B3KGIIPY.js";import{i as Tt,q as At}from"./c-YDH3VYNO.js";import{a as wt,b as Ct,d as Et,g as xt}from"./c-DVYATTLG.js";import{aa as gt,ga as ft,ha as at}from"./c-2W4QR3YS.js";import{Ba as h,Ca as yt,D as z,Da as T,E as $t,H as I,Ha as A,I as st,Ka as E,L as H,M as ht,Na as kt,Oa as b,P as mt,Pa as j,Q as L,S as k,Ua as S,W as y,Wa as St,b as $,ba as nt,c as W,e as tt,f as t,ga as vt,ia as bt,s as C,t as pt,u as ut,y as et}from"./c-4BVFBXAY.js";var Ft=a=>st(a).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ot(){h(),A(a=>t`<${Yt} close=${a} />`,{tall:!0})}function Yt({close:a}){let[n,l]=$(k()),e=()=>l(k()),p=I(),o=n.events.filter(i=>i.date>=p&&!i.outcome).sort((i,s)=>i.date.localeCompare(s.date)),c=C.filter(i=>n.plans[i]);return t`
    <${E} title="Plan ahead" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${b} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${o.map(i=>t`<${j} key=${i.id} icon=${i.emoji} iconBg="#FF9F0A" title=${i.title} detail=${i.date===p?"Today":Ft(i.date)} chevron
          onClick=${()=>_(i,e)} />`)}
        <${j} icon=${T.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>_(null,e)} />
      <//>
      <${b} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${c.map(i=>t`<${j} key=${i} icon="🧭" iconBg="#5E5CE6" title=${`If: ${i.toLowerCase()}`} sub=${`Then: ${n.plans[i]}`} chevron onClick=${()=>ot(i,e)} />`)}
        ${C.filter(i=>!n.plans[i]).length>0&&t`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${C.filter(i=>!n.plans[i]).map(i=>t`<button key=${i} class="chip" style="--c:#5E5CE6" onClick=${()=>ot(i,e)}>${i}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function ot(a,n){A(l=>t`<${Gt} trigger=${a} close=${()=>{l(),n?.()}} />`)}function Gt({trigger:a,close:n}){let[l,e]=$(k().plans[a]||""),p=()=>{h(12),y(o=>{o.plans={...o.plans},l.trim()?o.plans[a]=l.trim().slice(0,120):delete o.plans[a]}),S(l.trim()?"Plan saved 🧭":"Plan removed"),n()};return t`
    <${E} title=${`If: ${a.toLowerCase()}`} left=${t`<button class="link" onClick=${n}>Cancel</button>`} right=${t`<button class="link b" onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${b} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${l} onInput=${o=>e(o.target.value)}></textarea>
      <//>
      <${b} header="Ideas">
        <div class="chip-row">${(z[a]||z.Other).map(o=>t`<button key=${o} class="chip ${l===o?"on":""}" style="--c:#5E5CE6" onClick=${()=>{h(),e(o)}}>${o}</button>`)}</div>
      <//>
      ${k().plans[a]&&t`<button class="btn btn-plain danger block" onClick=${()=>{e(""),y(o=>{o.plans={...o.plans},delete o.plans[a]}),S("Plan removed"),n()}}>Remove this plan</button>`}
    </div>`}function _(a,n){A(l=>t`<${Kt} ev=${a} close=${()=>{l(),n?.()}} />`,{tall:!0})}function Kt({ev:a,close:n}){let l=!!a?.id,[e,p]=$(a||{title:"",emoji:"🎉",date:I(H(new Date,1)),trigger:"",plan:""}),o=d=>u=>p({...e,[d]:u.target.value}),c=e.title.trim()&&e.date,i=()=>{if(!c)return;h(12);let d={...e,title:e.title.trim().slice(0,40),plan:(e.plan||"").trim().slice(0,160)};y(u=>{l?u.events=u.events.map(g=>g.id===a.id?{...g,...d}:g):u.events=[...u.events,{...d,id:L(),outcome:null}]}),S(l?"Saved":"Added. You’ll get a reminder the evening before 📅"),n()},s=e.trigger?z[e.trigger]||[]:[],m=e.trigger&&k().plans[e.trigger];return t`
    <${E} title=${l?"Tough day":"Add a tough day"} left=${t`<button class="link" onClick=${n}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c} onClick=${i}>Save</button>`} />
    <div class="sheet-body">
      <${b} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${e.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${e.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${$t.map(d=>t`<button key=${d} class=${e.emoji===d?"on":""} onClick=${()=>p({...e,emoji:d})}>${d}</button>`)}</div>
      <//>
      <${b} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${I()} value=${e.date} onInput=${o("date")} /></span></label>
      <//>
      <${b} header="What might set you off?">
        <div class="chip-row">${C.map(d=>t`<button key=${d} class="chip ${e.trigger===d?"on":""}" style="--c:#FF9F0A" onClick=${()=>{h(),p({...e,trigger:e.trigger===d?"":d})}}>${d}</button>`)}</div>
      <//>
      <${b} header="My plan" footer=${m&&!e.plan?t`Your if-then plan for ${e.trigger.toLowerCase()}: <b>${m}</b>. <button class="link sm" onClick=${()=>p({...e,plan:m})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${e.plan} onInput=${o("plan")}></textarea>
        ${s.length>0&&t`<div class="chip-row pad-chips">${s.map(d=>t`<button key=${d} class="chip" style="--c:#FF9F0A" onClick=${()=>{h(),p({...e,plan:e.plan?`${e.plan.replace(/[.\s]*$/,"")}. ${d}`:d})}}>＋ ${d}</button>`)}</div>`}
      <//>
      ${l&&t`<button class="btn btn-plain danger block" onClick=${()=>{y(d=>{d.events=d.events.filter(u=>u.id!==a.id)}),S("Removed"),n()}}>Delete</button>`}
    </div>`}function ee({s:a}){let n=I(),l=I(H(new Date,-3)),e=I(H(new Date,14)),p=a.events.filter(s=>!s.outcome&&s.date<n&&s.date>=l),o=a.events.filter(s=>!s.outcome&&s.date===n),c=a.events.filter(s=>!s.outcome&&s.date>n&&s.date<=e).sort((s,m)=>s.date.localeCompare(m.date));if(!p.length&&!o.length&&!c.length)return null;let i=(s,m)=>{h(m==="quit"?20:10),y(d=>{d.events=d.events.map(u=>u.id===s.id?{...u,outcome:m}:u)}),S(m==="quit"?`You got through ${s.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ot}>See all</button></div>
    <div class="stack">
      ${p.map(s=>t`<div class="card ev-card ask" key=${s.id}>
        <div class="ev-top"><span class="ev-e">${s.emoji}</span><span class="row-main"><b>How did ${s.title} go?</b><small>${Ft(s.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>i(s,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>i(s,"slip")}>I slipped</button></div>
      </div>`)}
      ${o.map(s=>t`<button class="card ev-card today tap" key=${s.id} onClick=${()=>_(s)}>
        <div class="ev-top"><span class="ev-e">${s.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${s.title}</b></span></div>
        ${s.plan?t`<p class="ev-plan"><span>Your plan</span>${s.plan}</p>`:t`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${c.length>0&&t`<div class="card list">${c.map(s=>{let m=ht(new Date,st(s.date));return t`<${j} key=${s.id} icon=${s.emoji} iconBg="#FF9F0A" title=${s.title} detail=${m===1?"Tomorrow":`in ${m} days`} chevron onClick=${()=>_(s)} />`})}</div>`}
    </div>
  </section>`}function Mt({s:a,picked:n,onPick:l}){let e=n.map(o=>a.plans[o]&&{t:o,p:a.plans[o]}).filter(Boolean)[0],p=[...C].sort((o,c)=>(a.plans[c]?1:0)-(a.plans[o]?1:0));return t`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${p.map(o=>t`<button key=${o} class="chip sm ${n.includes(o)?"on":""} ${a.plans[o]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{h(),l(o)}}>${a.plans[o]?"🧭 ":""}${o}</button>`)}</div>
    ${e?t`<div class="card sos-plan-card" key=${e.t}><span class="spc-k">Your plan for ${e.t.toLowerCase()}</span><b>${e.p}</b></div>`:n.length>0?t`<button class="link sm sos-plan-add" onClick=${()=>ot(n[0])}>No plan for ${n[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var Wt=St(()=>import("./c-TEYWZSGQ.js"),"FlowGame",()=>t`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),zt=300,Ht=["Breathe in","Hold","Breathe out"];function $e(){A(a=>t`<${_t} close=${a} />`,{tall:!0})}function _t({close:a}){let n=k(),[l]=$(Date.now()),e=yt(250),[p,o]=$("ride"),[c,i]=$("breathe"),[s,m]=$(!0),[d,u]=$(n.quits.map(r=>r.id)),[g,q]=$([]),[w,N]=$([]),[O,Bt]=$(0),Y=(e-l)/1e3,G=Math.max(0,zt-Math.floor(Y)),it=Y%14,F=it<4?0:it<8?1:2,lt=tt(F);W(()=>{p==="ride"&&lt.current!==F&&(lt.current=F,h(F===0?12:6))},[F]);let[rt]=$(()=>{let r=n.quits,f=r.reduce((v,M)=>v+vt(M,nt(M)),0),B=[...pt].sort(()=>Math.random()-.5).slice(0,4),P=n.reasons.map(v=>({k:"Your reason",e:"💙",t:v.text})),R=[{k:"Money saved",e:"💷",t:`${mt(f)} so far. This craving wants to take that back.`}];r.forEach(v=>{let M=nt(v)/wt,Z=xt(M);R.push({k:`${v.label} free`,e:v.emoji,t:`${Math.floor(M)} days in.${Z.next?` ${Z.next.label} in ${Et(Z.next.days-M)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),B.forEach(v=>R.push({k:"Try this now",e:v.e,t:v.t}));let X=[];for(let v=0;v<Math.max(P.length,R.length);v++)P[v]&&X.push(P[v]),R[v]&&X.push(R[v]);return X}),K=rt[Math.floor(Y/9)%rt.length],[x,Pt]=$(null);W(()=>{at("open").then(Pt).catch(()=>{})},[]);let[J,Rt]=$(""),[Q]=$(()=>Dt(n)),D=Jt(),ct=r=>{h(15),m(r),Bt(Math.round(Y)),o("log"),r&&at("beaten").catch(()=>{})},V=(r,f,B)=>{h(),f(r.includes(B)?r.filter(P=>P!==B):[...r,B])},dt=()=>{let r=n.cravings.filter(f=>f.beaten).length+(s?1:0);y(f=>f.cravings.push({id:L(),t:Date.now(),quitIds:d,triggers:g,beaten:s,secs:O})),w.forEach(f=>bt(f)),a(),S(s?`Craving beaten. That’s ${r} 🛡️`:w.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(p==="log")return t`
      <${E} title=${s?"Craving beaten":"That’s okay"} right=${t`<button class="link b" onClick=${dt}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${s?"🛡️":"🤝"}</div>
          <h2>${s?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${s?`${O<60?"Under a minute":`${Math.round(O/60)} minute${Math.round(O/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${b} header="Which craving?">
          <div class="chip-row">${n.quits.map(r=>t`<button class="chip big ${d.includes(r.id)?"on":""}" style="--c:${r.color}" onClick=${()=>V(d,u,r.id)}>${r.emoji} ${r.label}</button>`)}</div>
        <//>
        <${b} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${C.map(r=>t`<button class="chip big ${g.includes(r)?"on":""}" style="--c:#3B9BFF" onClick=${()=>V(g,q,r)}>${r}</button>`)}</div>
        <//>
        ${!s&&t`<${b} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${n.quits.filter(r=>d.includes(r.id)).map(r=>t`<div class="row" key=${r.id}>
            <span class="row-ic tint-ic" style="--c:${r.color}">${r.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${r.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${kt} on=${w.includes(r.id)} label=${`Restart ${r.label}`} onChange=${()=>V(w,N,r.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${dt}>Save</button>
      </div>`;let Lt=Math.floor(G/60),jt=Ct(G%60);return t`
    <${E} title="Craving SOS" left=${t`<button class="link" onClick=${a}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${c==="game"?t`<${Wt} onExit=${()=>{h(),i("breathe")}} />`:t`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ht[F]}</div>
      </div>
      <div class="sos-timer">${G>0?t`<b>${Lt}:${jt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:t`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${K.t}>
        <span class="sos-card-e">${K.e}</span>
        <div><div class="sos-card-k">${K.k}</div><div class="sos-card-t">${K.t}</div></div>
      </div>
      <div class="sos-tools">
        <${U} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>i("game")} />
        ${Q&&t`<${U} ic="💌" c="#FF375F" label="Letter" dot=${!Q.openedAt} onClick=${()=>It(Q.id)} />`}
        <${U} ic="🧭" c="#5E5CE6" label="My plan" on=${J==="plan"} onClick=${()=>Rt(J==="plan"?"":"plan")} />
        ${D.can&&t`<${U} ic="🤝" c="#30D158" label=${D.asked?"Asked":D.busy?"Asking…":"Buddies"} on=${!!D.asked} onClick=${D.go} />`}
      </div>
      ${J==="plan"&&t`<${Mt} s=${n} picked=${g} onPick=${r=>q(g.includes(r)?g.filter(f=>f!==r):[...g,r])} />`}
      ${!!D.asked&&t`<${Qt} ask=${D} />`}
      <details class="sos-more">
        <summary>Need more help?${T.chevron()}</summary>
        <div class="sos-more-b">
          ${x&&t`<p class="sos-pulse">🌍 ${x.now>0?t`<b>${x.now===1?"Someone else is":`${x.now} others are`}</b> riding one out right now. `:""}${x.beaten>0?t`<b>${x.beaten}</b> craving${x.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${n.reasons.length===0&&t`<button class="link sm center-link" onClick=${Ut}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${G===0?"glow":""}" onClick=${()=>ct(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>ct(!1)}>I gave in</button>
      </div>
    </div>`}function Ut(){A(a=>t`<${qt} close=${a} />`,{tall:!0})}function qt({close:a}){let n=k(),[l,e]=$(""),p=c=>{c=c.trim(),c&&(h(10),y(i=>i.reasons.push({id:L(),text:c})),e(""))},o=new Set(n.reasons.map(c=>c.text));return t`
    <${E} title="My reasons" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${l} maxlength="140" onInput=${c=>e(c.target.value)} onKeyDown=${c=>c.key==="Enter"&&p(l)} />
        <button class="btn btn-primary sm" disabled=${!l.trim()} onClick=${()=>p(l)}>Add</button>
      </div>
      ${n.reasons.length>0&&t`<${b} header="Your reasons">
        ${n.reasons.map(c=>t`<div class="row" key=${c.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${c.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>y(i=>{i.reasons=i.reasons.filter(s=>s.id!==c.id)})}>${T.trash()}</button>
        </div>`)}
      <//>`}
      <${b} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${ut.filter(c=>!o.has(c)).map(c=>t`<button class="row tap" key=${c} onClick=${()=>p(c)}>
          <span class="row-main"><span class="row-title">${c}</span></span>
          <span class="add-pill">${T.plus()}</span>
        </button>`)}
      <//>
    </div>`}function U({ic:a,c:n,label:l,on:e,dot:p,onClick:o}){return t`<button class="sos-tool ${e?"on":""}" style=${`--c:${n}`} aria-pressed=${e?"true":void 0} onClick=${()=>{h(),o()}}>
    <span class="sos-tool-ic" aria-hidden="true">${a}${p&&t`<i></i>`}</span><span class="sos-tool-l">${l}</span>
  </button>`}function Jt(){let a=At(),[n,l]=$(0),[e,p]=$(0),[o,c]=$([]),[i,s]=$(!1),m=tt(0);W(()=>{if(!n)return;let u=async()=>{try{let w=(await gt()).items.filter(N=>N.kind==="cheer"&&N.at>=n-2e3).reverse();w.length>m.current&&h([12,40,12]),m.current=w.length,c(w)}catch{}};u();let g=setInterval(u,6e3);return()=>clearInterval(g)},[n]);let d=async()=>{if(!(i||n)){s(!0),h(12);try{let u=await ft();p(u.sent),l(u.at||Date.now())}catch(u){S(u.message)}s(!1)}};return{can:a.loaded&&a.buddies.length>0,asked:n,sent:e,cheers:o,busy:i,go:d}}function Qt({ask:a}){let{sent:n,cheers:l}=a;return t`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${T.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${n} bud${n===1?"dy":"dies"}</b>
        <small>${l.length?`${l.length} ${l.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!l.length&&t`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${l.length>0&&t`<div class="sos-cheer-list">${[...l].reverse().map(e=>{let p=et.find(o=>o.kind===e.data?.kind)||et[0];return t`<div class="sos-cheer" key=${e.id}>
        <${Tt} a=${e.who.avatar} name=${e.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${e.who.firstName}</b><small>${p.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${p.e}</span>
      </div>`})}</div>`}
  </div>`}export{Ot as a,_ as b,ee as c,$e as d,Ut as e};
