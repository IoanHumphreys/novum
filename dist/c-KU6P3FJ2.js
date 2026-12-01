import{c as Bt,e as Mt}from"./c-RWSITPUQ.js";import{b as lt,d as Lt,f as rt,g as Ot,h as ct,k as jt}from"./c-G3RPJA6C.js";import{i as Pt,q as Rt}from"./c-SIV2EWS6.js";import{a as Tt,b as At,d as Dt,g as Ft}from"./c-5SFIYHNO.js";import{aa as wt,ga as Ct,ha as it}from"./c-HMICKZE2.js";import{Ba as h,Ca as Et,D as Q,Da as E,E as gt,H as A,Ha as D,I as at,Ka as I,L as U,M as ft,Na as It,Oa as b,P as yt,Pa as N,Q as Y,S as k,Ua as S,W as y,Wa as xt,b as u,ba as ot,c as M,e as V,f as t,ga as kt,ia as St,s as C,t as vt,u as bt,y as nt}from"./c-ODXY7OLM.js";var Yt=s=>at(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function Ut(){h(),D(s=>t`<${Jt} close=${s} />`,{tall:!0})}function Jt({close:s}){let[n,l]=u(k()),e=()=>l(k()),d=A(),o=n.events.filter(i=>i.date>=d&&!i.outcome).sort((i,a)=>i.date.localeCompare(a.date)),c=C.filter(i=>n.plans[i]);return t`
    <${I} title="Plan ahead" right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${b} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${o.map(i=>t`<${N} key=${i.id} icon=${i.emoji} iconBg="#FF9F0A" title=${i.title} detail=${i.date===d?"Today":Yt(i.date)} chevron
          onClick=${()=>J(i,e)} />`)}
        <${N} icon=${E.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>J(null,e)} />
      <//>
      <${b} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${c.map(i=>t`<${N} key=${i} icon="🧭" iconBg="#5E5CE6" title=${`If: ${i.toLowerCase()}`} sub=${`Then: ${n.plans[i]}`} chevron onClick=${()=>dt(i,e)} />`)}
        ${C.filter(i=>!n.plans[i]).length>0&&t`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${C.filter(i=>!n.plans[i]).map(i=>t`<button key=${i} class="chip" style="--c:#5E5CE6" onClick=${()=>dt(i,e)}>${i}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function dt(s,n){D(l=>t`<${qt} trigger=${s} close=${()=>{l(),n?.()}} />`)}function qt({trigger:s,close:n}){let[l,e]=u(k().plans[s]||""),d=()=>{h(12),y(o=>{o.plans={...o.plans},l.trim()?o.plans[s]=l.trim().slice(0,120):delete o.plans[s]}),S(l.trim()?"Plan saved 🧭":"Plan removed"),n()};return t`
    <${I} title=${`If: ${s.toLowerCase()}`} left=${t`<button class="link" onClick=${n}>Cancel</button>`} right=${t`<button class="link b" onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${b} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${l} onInput=${o=>e(o.target.value)}></textarea>
      <//>
      <${b} header="Ideas">
        <div class="chip-row">${(Q[s]||Q.Other).map(o=>t`<button key=${o} class="chip ${l===o?"on":""}" style="--c:#5E5CE6" onClick=${()=>{h(),e(o)}}>${o}</button>`)}</div>
      <//>
      ${k().plans[s]&&t`<button class="btn btn-plain danger block" onClick=${()=>{e(""),y(o=>{o.plans={...o.plans},delete o.plans[s]}),S("Plan removed"),n()}}>Remove This Plan</button>`}
    </div>`}function J(s,n){D(l=>t`<${Xt} ev=${s} close=${()=>{l(),n?.()}} />`,{tall:!0})}function Xt({ev:s,close:n}){let l=!!s?.id,[e,d]=u(s||{title:"",emoji:"🎉",date:A(U(new Date,1)),trigger:"",plan:""}),o=p=>$=>d({...e,[p]:$.target.value}),c=e.title.trim()&&e.date,i=()=>{if(!c)return;h(12);let p={...e,title:e.title.trim().slice(0,40),plan:(e.plan||"").trim().slice(0,160)};y($=>{l?$.events=$.events.map(g=>g.id===s.id?{...g,...p}:g):$.events=[...$.events,{...p,id:Y(),outcome:null}]}),S(l?"Saved":"Added. You’ll get a reminder the evening before 📅"),n()},a=e.trigger?Q[e.trigger]||[]:[],m=e.trigger&&k().plans[e.trigger];return t`
    <${I} title=${l?"Tough day":"Add a tough day"} left=${t`<button class="link" onClick=${n}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c} onClick=${i}>Save</button>`} />
    <div class="sheet-body">
      <${b} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${e.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${e.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${gt.map(p=>t`<button key=${p} class=${e.emoji===p?"on":""} onClick=${()=>d({...e,emoji:p})}>${p}</button>`)}</div>
      <//>
      <${b} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${A()} value=${e.date} onInput=${o("date")} /></span></label>
      <//>
      <${b} header="What might set you off?">
        <div class="chip-row">${C.map(p=>t`<button key=${p} class="chip ${e.trigger===p?"on":""}" style="--c:#FF9F0A" onClick=${()=>{h(),d({...e,trigger:e.trigger===p?"":p})}}>${p}</button>`)}</div>
      <//>
      <${b} header="My plan" footer=${m&&!e.plan?t`Your if-then plan for ${e.trigger.toLowerCase()}: <b>${m}</b>. <button class="link sm" onClick=${()=>d({...e,plan:m})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${e.plan} onInput=${o("plan")}></textarea>
        ${a.length>0&&t`<div class="chip-row pad-chips">${a.map(p=>t`<button key=${p} class="chip" style="--c:#FF9F0A" onClick=${()=>{h(),d({...e,plan:e.plan?`${e.plan.replace(/[.\s]*$/,"")}. ${p}`:p})}}>＋ ${p}</button>`)}</div>`}
      <//>
      ${l&&t`<button class="btn btn-plain danger block" onClick=${()=>{y(p=>{p.events=p.events.filter($=>$.id!==s.id)}),S("Removed"),n()}}>Delete</button>`}
    </div>`}function $e({s}){let n=A(),l=A(U(new Date,-3)),e=A(U(new Date,14)),d=s.events.filter(a=>!a.outcome&&a.date<n&&a.date>=l),o=s.events.filter(a=>!a.outcome&&a.date===n),c=s.events.filter(a=>!a.outcome&&a.date>n&&a.date<=e).sort((a,m)=>a.date.localeCompare(m.date));if(!d.length&&!o.length&&!c.length)return null;let i=(a,m)=>{h(m==="quit"?20:10),y(p=>{p.events=p.events.map($=>$.id===a.id?{...$,outcome:m}:$)}),S(m==="quit"?`You got through ${a.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${Ut}>See all</button></div>
    <div class="stack">
      ${d.map(a=>t`<div class="card ev-card ask" key=${a.id}>
        <div class="ev-top"><span class="ev-e">${a.emoji}</span><span class="row-main"><b>How did ${a.title} go?</b><small>${Yt(a.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>i(a,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>i(a,"slip")}>I Slipped</button></div>
      </div>`)}
      ${o.map(a=>t`<button class="card ev-card today tap" key=${a.id} onClick=${()=>J(a)}>
        <div class="ev-top"><span class="ev-e">${a.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${a.title}</b></span></div>
        ${a.plan?t`<p class="ev-plan"><span>Your plan</span>${a.plan}</p>`:t`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${c.length>0&&t`<div class="card list">${c.map(a=>{let m=ft(new Date,at(a.date));return t`<${N} key=${a.id} icon=${a.emoji} iconBg="#FF9F0A" title=${a.title} detail=${m===1?"Tomorrow":`in ${m} days`} chevron onClick=${()=>J(a)} />`})}</div>`}
    </div>
  </section>`}function Nt({s,picked:n,onPick:l}){let e=n.map(o=>s.plans[o]&&{t:o,p:s.plans[o]}).filter(Boolean)[0],d=[...C].sort((o,c)=>(s.plans[c]?1:0)-(s.plans[o]?1:0));return t`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${d.map(o=>t`<button key=${o} class="chip sm ${n.includes(o)?"on":""} ${s.plans[o]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{h(),l(o)}}>${s.plans[o]?"🧭 ":""}${o}</button>`)}</div>
    ${e?t`<div class="card sos-plan-card" key=${e.t}><span class="spc-k">Your plan for ${e.t.toLowerCase()}</span><b>${e.p}</b></div>`:n.length>0?t`<button class="link sm sos-plan-add" onClick=${()=>dt(n[0])}>No plan for ${n[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var G="renuvia.breathVoice",Zt=()=>{try{return localStorage.getItem(G)==="1"||sessionStorage.getItem(G)==="1"}catch{return!1}};function Ie(){try{sessionStorage.setItem(G,"1")}catch{}}function te(s,n){let l=V(-1),e=Math.floor(n);M(()=>{if(!s||e===l.current)return;l.current=e;let d=jt(e);d&&Ot(d,{interrupt:!0,rate:d.length>12?.95:.9})},[s,e]),M(()=>{if(s)return rt(!0),()=>{ct(),rt(!1)}},[s])}var ee=xt(()=>import("./c-GTLTDLQ7.js"),"FlowGame",()=>t`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),se=300,ne=["Breathe in","Hold","Breathe out"];function xe(){D(s=>t`<${ae} close=${s} />`,{tall:!0})}function ae({close:s}){let n=k(),[l]=u(Date.now()),e=Et(250),[d,o]=u("ride"),[c,i]=u("breathe"),[a,m]=u(!0),[p,$]=u(n.quits.map(r=>r.id)),[g,q]=u([]),[w,W]=u([]),[z,Kt]=u(0),[_,Gt]=u(()=>lt()&&Zt()),P=(e-l)/1e3,R=Math.max(0,se-Math.floor(P)),pt=P%14,F=pt<4?0:pt<8?1:2,ut=V(F);M(()=>{d==="ride"&&ut.current!==F&&(ut.current=F,h(F===0?12:6))},[F]),te(_&&d==="ride"&&c==="breathe"&&R>0,P);let Wt=()=>{let r=!_;r?Lt():ct();try{localStorage.setItem(G,r?"1":"0"),sessionStorage.removeItem(G)}catch{}Gt(r)},[$t]=u(()=>{let r=n.quits,f=r.reduce((v,B)=>v+kt(B,ot(B)),0),L=[...vt].sort(()=>Math.random()-.5).slice(0,4),O=n.reasons.map(v=>({k:"Your reason",e:"💙",t:v.text})),j=[{k:"Money saved",e:"💷",t:`${yt(f)} so far. This craving wants to take that back.`}];r.forEach(v=>{let B=ot(v)/Tt,st=Ft(B);j.push({k:`${v.label} free`,e:v.emoji,t:`${Math.floor(B)} days in.${st.next?` ${st.next.label} in ${Dt(st.next.days-B)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),L.forEach(v=>j.push({k:"Try this now",e:v.e,t:v.t}));let et=[];for(let v=0;v<Math.max(O.length,j.length);v++)O[v]&&et.push(O[v]),j[v]&&et.push(j[v]);return et}),H=$t[Math.floor(P/9)%$t.length],[x,zt]=u(null);M(()=>{it("open").then(zt).catch(()=>{})},[]);let[X,_t]=u(""),[Z]=u(()=>Bt(n)),T=le(),ht=r=>{h(15),m(r),Kt(Math.round(P)),o("log"),r&&it("beaten").catch(()=>{})},tt=(r,f,L)=>{h(),f(r.includes(L)?r.filter(O=>O!==L):[...r,L])},mt=()=>{let r=n.cravings.filter(f=>f.beaten).length+(a?1:0);y(f=>f.cravings.push({id:Y(),t:Date.now(),quitIds:p,triggers:g,beaten:a,secs:z})),w.forEach(f=>St(f)),s(),S(a?`Craving beaten. That’s ${r} 🛡️`:w.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(d==="log")return t`
      <${I} title=${a?"Craving beaten":"That’s okay"} right=${t`<button class="link b" onClick=${mt}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${a?"🛡️":"🤝"}</div>
          <h2>${a?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${a?`${z<60?"Under a minute":`${Math.round(z/60)} minute${Math.round(z/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${b} header="Which craving?">
          <div class="chip-row">${n.quits.map(r=>t`<button class="chip big ${p.includes(r.id)?"on":""}" style="--c:${r.color}" onClick=${()=>tt(p,$,r.id)}>${r.emoji} ${r.label}</button>`)}</div>
        <//>
        <${b} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${C.map(r=>t`<button class="chip big ${g.includes(r)?"on":""}" style="--c:#3B9BFF" onClick=${()=>tt(g,q,r)}>${r}</button>`)}</div>
        <//>
        ${!a&&t`<${b} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${n.quits.filter(r=>p.includes(r.id)).map(r=>t`<div class="row" key=${r.id}>
            <span class="row-ic tint-ic" style="--c:${r.color}">${r.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${r.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${It} on=${w.includes(r.id)} label=${`Restart ${r.label}`} onChange=${()=>tt(w,W,r.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${mt}>Save</button>
      </div>`;let Ht=Math.floor(R/60),Vt=At(R%60);return t`
    <${I} title="Craving SOS" left=${t`<button class="link" onClick=${s}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${c==="game"?t`<${ee} onExit=${()=>{h(),i("breathe")}} />`:t`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${ne[F]}</div>
      </div>
      <div class="sos-timer">${R>0?t`<b>${Ht}:${Vt}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:t`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${H.t}>
        <span class="sos-card-e">${H.e}</span>
        <div><div class="sos-card-k">${H.k}</div><div class="sos-card-t">${H.t}</div></div>
      </div>
      <div class="sos-tools">
        ${lt()&&t`<${K} ic=${E.headphones()} c="#5AC8FA" label=${_?"Voice on":"Talk me through"} on=${_} onClick=${Wt} />`}
        <${K} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>i("game")} />
        ${Z&&t`<${K} ic="💌" c="#FF375F" label="Letter" dot=${!Z.openedAt} onClick=${()=>Mt(Z.id)} />`}
        <${K} ic="🧭" c="#5E5CE6" label="My plan" on=${X==="plan"} onClick=${()=>_t(X==="plan"?"":"plan")} />
        ${T.can&&t`<${K} ic="🤝" c="#30D158" label=${T.asked?"Asked":T.busy?"Asking…":"Buddies"} on=${!!T.asked} onClick=${T.go} />`}
      </div>
      ${X==="plan"&&t`<${Nt} s=${n} picked=${g} onPick=${r=>q(g.includes(r)?g.filter(f=>f!==r):[...g,r])} />`}
      ${!!T.asked&&t`<${re} ask=${T} />`}
      <details class="sos-more">
        <summary>Need more help?${E.chevron()}</summary>
        <div class="sos-more-b">
          ${x&&t`<p class="sos-pulse">🌍 ${x.now>0?t`<b>${x.now===1?"Someone else is":`${x.now} others are`}</b> riding one out right now. `:""}${x.beaten>0?t`<b>${x.beaten}</b> craving${x.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${n.reasons.length===0&&t`<button class="link sm center-link" onClick=${oe}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${R===0?"glow":""}" onClick=${()=>ht(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>ht(!1)}>I Gave In</button>
      </div>
    </div>`}function oe(){D(s=>t`<${ie} close=${s} />`,{tall:!0})}function ie({close:s}){let n=k(),[l,e]=u(""),d=c=>{c=c.trim(),c&&(h(10),y(i=>i.reasons.push({id:Y(),text:c})),e(""))},o=new Set(n.reasons.map(c=>c.text));return t`
    <${I} title="My reasons" right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${l} maxlength="140" onInput=${c=>e(c.target.value)} onKeyDown=${c=>c.key==="Enter"&&d(l)} />
        <button class="btn btn-primary sm" disabled=${!l.trim()} onClick=${()=>d(l)}>Add</button>
      </div>
      ${n.reasons.length>0&&t`<${b} header="Your reasons">
        ${n.reasons.map(c=>t`<div class="row" key=${c.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${c.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>y(i=>{i.reasons=i.reasons.filter(a=>a.id!==c.id)})}>${E.trash()}</button>
        </div>`)}
      <//>`}
      <${b} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${bt.filter(c=>!o.has(c)).map(c=>t`<button class="row tap" key=${c} onClick=${()=>d(c)}>
          <span class="row-main"><span class="row-title">${c}</span></span>
          <span class="add-pill">${E.plus()}</span>
        </button>`)}
      <//>
    </div>`}function K({ic:s,c:n,label:l,on:e,dot:d,onClick:o}){return t`<button class="sos-tool ${e?"on":""}" style=${`--c:${n}`} aria-pressed=${e?"true":void 0} onClick=${()=>{h(),o()}}>
    <span class="sos-tool-ic" aria-hidden="true">${s}${d&&t`<i></i>`}</span><span class="sos-tool-l">${l}</span>
  </button>`}function le(){let s=Rt(),[n,l]=u(0),[e,d]=u(0),[o,c]=u([]),[i,a]=u(!1),m=V(0);M(()=>{if(!n)return;let $=async()=>{try{let w=(await wt()).items.filter(W=>W.kind==="cheer"&&W.at>=n-2e3).reverse();w.length>m.current&&h([12,40,12]),m.current=w.length,c(w)}catch{}};$();let g=setInterval($,6e3);return()=>clearInterval(g)},[n]);let p=async()=>{if(!(i||n)){a(!0),h(12);try{let $=await Ct();d($.sent),l($.at||Date.now())}catch($){S($.message)}a(!1)}};return{can:s.loaded&&s.buddies.length>0,asked:n,sent:e,cheers:o,busy:i,go:p}}function re({ask:s}){let{sent:n,cheers:l}=s;return t`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${E.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${n} bud${n===1?"dy":"dies"}</b>
        <small>${l.length?`${l.length} ${l.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!l.length&&t`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${l.length>0&&t`<div class="sos-cheer-list">${[...l].reverse().map(e=>{let d=nt.find(o=>o.kind===e.data?.kind)||nt[0];return t`<div class="sos-cheer" key=${e.id}>
        <${Pt} a=${e.who.avatar} name=${e.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${e.who.firstName}</b><small>${d.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${d.e}</span>
      </div>`})}</div>`}
  </div>`}export{Ut as a,J as b,$e as c,Zt as d,Ie as e,te as f,xe as g,oe as h};
