/*r1*/
import{m as ws,u as Ss}from"./c-OVLXEAGG.js";import{d as ks,g as ys}from"./c-LPA3ULR5.js";import{a as bs,b as ms,d as vs,g as gs,t as fs}from"./c-HE4WK7UW.js";import{ba as us,ha as ps,ia as J}from"./c-T3QVEWKF.js";import{e as Cs}from"./c-IGJ3AENZ.js";import{d as g,e as Z}from"./c-UCHYTFER.js";import{Ca as m,Da as hs,Ea as C,Ia as V,La as L,O as ls,Oa as $s,P as j,Pa as I,R as U,V as N,Va as X,aa as q,b as a,c as P,e as Q,f as e,fa as cs,ha as ds,s as as,t as is,u as rs,y as _}from"./c-VZTQZ4NN.js";var Bs=300,Ms=["Breathe in","Hold","Breathe out"];function Vs({compact:o}){return e`<button class="sos tap ${o?"compact":""}" onClick=${Rs}>
    <span class="sos-ic">${g("wind")}</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!o&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${C.chevron()}</span>
  </button>`}function Rs(){V(o=>e`<${Ds} close=${o} />`,{tall:!0})}function Ds({close:o}){let t=U(),[i]=a(Date.now()),l=hs(250),[c,h]=a("ride"),[n,p]=a("breathe"),[d,T]=a(!0),[y,$]=a(t.quits.map(s=>s.id)),[b,G]=a([]),[v,B]=a([]),[M,Is]=a(0),R=(l-i)/1e3,D=Math.max(0,Bs-Math.floor(R)),ss=R%14,w=ss<4?0:ss<8?1:2,es=Q(w);P(()=>{c==="ride"&&es.current!==w&&(es.current=w,m(w===0?12:6))},[w]);let[ts]=a(()=>{let s=t.quits,u=s.reduce((r,S)=>r+cs(S,q(S)),0),x=[...is].sort(()=>Math.random()-.5).slice(0,4),E=t.reasons.map(r=>({k:"Your reason",e:"💙",t:r.text})),A=[{k:"Money saved",e:"💷",t:`${ls(u)} so far. This craving wants to take that back.`}];s.forEach(r=>{let S=q(r)/bs,K=gs(S);A.push({k:`${r.label} free`,e:r.emoji,t:`${Math.floor(S)} days in.${K.next?` ${K.next.label} in ${vs(K.next.days-S)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),x.forEach(r=>A.push({k:"Try this now",e:r.e,t:r.t}));let z=[];for(let r=0;r<Math.max(E.length,A.length);r++)E[r]&&z.push(E[r]),A[r]&&z.push(A[r]);return z}),F=ts[Math.floor(R/9)%ts.length],[f,xs]=a(null);P(()=>{J("open").then(xs).catch(()=>{})},[]);let[Y,Es]=a(""),[H]=a(()=>ks(t)),k=Ns(),ns=s=>{m(15),T(s),Is(Math.round(R)),h("log"),s&&J("beaten").catch(()=>{})},W=(s,u,x)=>{m(),u(s.includes(x)?s.filter(E=>E!==x):[...s,x])},os=()=>{let s=t.cravings.filter(u=>u.beaten).length+(d?1:0);N(u=>u.cravings.push({id:j(),t:Date.now(),quitIds:y,triggers:b,beaten:d,secs:M})),v.forEach(u=>ds(u)),o(),X(d?`Craving beaten. That’s ${s}.`:v.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(c==="log")return e`
      <${L} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${os}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${g(d?"ui:shield":"users")}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${M<60?"Under a minute":`${Math.round(M/60)} minute${Math.round(M/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${I} header="Which craving?">
          <div class="chip-row">${t.quits.map(s=>e`<button class="chip big ${y.includes(s.id)?"on":""}" style="--c:${s.color}" onClick=${()=>W(y,$,s.id)}>${s.label}</button>`)}</div>
        <//>
        <${I} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${as.map(s=>e`<button class="chip big ${b.includes(s)?"on":""}" style="--c:#3B9BFF" onClick=${()=>W(b,G,s)}>${s}</button>`)}</div>
        <//>
        ${!d&&e`<${I} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(s=>y.includes(s.id)).map(s=>e`<div class="row" key=${s.id}>
            <span class="row-ic tint-ic" style="--c:${s.color}"><${fs} q=${s} /></span>
            <span class="row-main"><span class="row-title">Restart ${s.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${$s} on=${v.includes(s.id)} label=${`Restart ${s.label}`} onChange=${()=>W(v,B,s.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${os}>Save</button>
      </div>`;let As=Math.floor(D/60),Ts=ms(D%60);return e`
    <${L} title="Craving SOS" left=${e`<button class="link" onClick=${o}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${n==="game"?e`<${FlowGame} onExit=${()=>{m(),p("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ms[w]}</div>
      </div>
      <div class="sos-timer">${D>0?e`<b>${As}:${Ts}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${F.t}>
        <span class="sos-card-e">${Z(F.e)}</span>
        <div><div class="sos-card-k">${F.k}</div><div class="sos-card-t">${F.t}</div></div>
      </div>
      <div class="sos-tools">
        <${O} ic=${g("gamepad-2")} c="#845EF7" label="Puzzle" onClick=${()=>p("game")} />
        ${H&&e`<${O} ic=${g("ui:mail")} c="#FF375F" label="Letter" dot=${!H.openedAt} onClick=${()=>ys(H.id)} />`}
        <${O} ic=${g("ui:compass")} c="#5E5CE6" label="My plan" on=${Y==="plan"} onClick=${()=>Es(Y==="plan"?"":"plan")} />
        ${k.can&&e`<${O} ic=${g("users")} c="#30D158" label=${k.asked?"Asked":k.busy?"Asking…":"Buddies"} on=${!!k.asked} onClick=${k.go} />`}
      </div>
      ${Y==="plan"&&e`<${Cs} s=${t} picked=${b} onPick=${s=>G(b.includes(s)?b.filter(u=>u!==s):[...b,s])} />`}
      ${!!k.asked&&e`<${Ls} ask=${k} />`}
      <details class="sos-more">
        <summary>Need more help?${C.chevron()}</summary>
        <div class="sos-more-b">
          ${f&&e`<p class="sos-pulse">${f.now>0?e`<b>${f.now===1?"Someone else is":`${f.now} others are`}</b> riding one out right now. `:""}${f.beaten>0?e`<b>${f.beaten}</b> craving${f.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&e`<button class="link sm center-link" onClick=${Fs}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${D===0?"glow":""}" onClick=${()=>ns(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>ns(!1)}>I Gave In</button>
      </div>
    </div>`}function Fs(){V(o=>e`<${Ps} close=${o} />`,{tall:!0})}function Ps({close:o}){let t=U(),[i,l]=a(""),c=n=>{n=n.trim(),n&&(m(10),N(p=>p.reasons.push({id:j(),text:n})),l(""))},h=new Set(t.reasons.map(n=>n.text));return e`
    <${L} title="My reasons" right=${e`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${i} maxlength="140" onInput=${n=>l(n.target.value)} onKeyDown=${n=>n.key==="Enter"&&c(i)} />
        <button class="btn btn-primary sm" disabled=${!i.trim()} onClick=${()=>c(i)}>Add</button>
      </div>
      ${t.reasons.length>0&&e`<${I} header="Your reasons">
        ${t.reasons.map(n=>e`<div class="row" key=${n.id}>
          <span class="row-ic" style="background:#3B9BFF">${g("heart")}</span>
          <span class="row-main"><span class="row-title">${n.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>N(p=>{p.reasons=p.reasons.filter(d=>d.id!==n.id)})}>${C.trash()}</button>
        </div>`)}
      <//>`}
      <${I} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${rs.filter(n=>!h.has(n)).map(n=>e`<button class="row tap" key=${n} onClick=${()=>c(n)}>
          <span class="row-main"><span class="row-title">${n}</span></span>
          <span class="add-pill">${C.plus()}</span>
        </button>`)}
      <//>
    </div>`}function O({ic:o,c:t,label:i,on:l,dot:c,onClick:h}){return e`<button class="sos-tool ${l?"on":""}" style=${`--c:${t}`} aria-pressed=${l?"true":void 0} onClick=${()=>{m(),h()}}>
    <span class="sos-tool-ic" aria-hidden="true">${o}${c&&e`<i></i>`}</span><span class="sos-tool-l">${i}</span>
  </button>`}function Ns(){let o=Ss(),[t,i]=a(0),[l,c]=a(0),[h,n]=a([]),[p,d]=a(!1),T=Q(0);P(()=>{if(!t)return;let $=async()=>{try{let v=(await us()).items.filter(B=>B.kind==="cheer"&&B.at>=t-2e3).reverse();v.length>T.current&&m([12,40,12]),T.current=v.length,n(v)}catch{}};$();let b=setInterval($,6e3);return()=>clearInterval(b)},[t]);let y=async()=>{if(!(p||t)){d(!0),m(12);try{let $=await ps();c($.sent),i($.at||Date.now())}catch($){X($.message)}d(!1)}};return{can:o.loaded&&o.buddies.length>0,asked:t,sent:l,cheers:h,busy:p,go:y}}function Ls({ask:o}){let{sent:t,cheers:i}=o;return e`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${C.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${i.length?`${i.length} ${i.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!i.length&&e`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${i.length>0&&e`<div class="sos-cheer-list">${[...i].reverse().map(l=>{let c=_.find(h=>h.kind===l.data?.kind)||_[0];return e`<div class="sos-cheer" key=${l.id}>
        <${ws} a=${l.who.avatar} name=${l.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${l.who.firstName}</b><small>${c.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${Z(c.e)}</span>
      </div>`})}</div>`}
  </div>`}export{Bs as a,Ms as b,Vs as c,Rs as d,Ds as e,Fs as f,Ps as g};
